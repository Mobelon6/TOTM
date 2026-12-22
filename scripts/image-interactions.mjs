import { ImageTokenController } from "./image-tokens.mjs";
/**
 * TOTM shared-image interactions.
 *
 * Adds synchronized remote cursors and image pings to Share Media-derived
 * Popout and Fullscreen image layers without touching the Foundry Canvas.
 */

const MODULE_ID = "totm";
const SOCKET_EVENT = `module.${MODULE_ID}`;
const PROTOCOL_VERSION = 1;
const CURSOR_INTERVAL_MS = 50;
const CURSOR_HEARTBEAT_MS = 4000;
const CURSOR_STALE_MS = 12000;
const POINTER_MOVE_TOLERANCE_PX = 10;
const LONG_PRESS_MS = foundry.canvas?.interaction?.MouseInteractionManager?.LONG_PRESS_DURATION_MS ?? 500;

const controllersByApplication = new Map();
const controllersBySession = new Map();

function isMigrationMode() {
  return Boolean(game.modules?.get?.("share-media")?.active);
}

function clamp01(value) {
  return Math.min(1, Math.max(0, Number(value) || 0));
}

function isFiniteCoordinate(value) {
  return Number.isFinite(value) && value >= 0 && value <= 1;
}

function canUserShowCursor(user) {
  try {
    return Boolean(user?.can?.("SHOW_CURSOR"));
  } catch (_error) {
    return false;
  }
}

function canUserPing(user) {
  try {
    return Boolean(user?.can?.("PING_CANVAS"));
  } catch (_error) {
    return false;
  }
}

function getSessionId(application) {
  return application?.options?.interactionId ?? null;
}

function getRenderedImageRect(image) {
  const rect = image.getBoundingClientRect();
  const naturalWidth = Number(image.naturalWidth) || 0;
  const naturalHeight = Number(image.naturalHeight) || 0;

  if (!rect.width || !rect.height || !naturalWidth || !naturalHeight) {
    return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
  }

  const style = getComputedStyle(image);
  const fit = style.objectFit || "fill";
  if (fit !== "contain" && fit !== "scale-down") {
    return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
  }

  const containScale = Math.min(rect.width / naturalWidth, rect.height / naturalHeight);
  let scale = containScale;
  if (fit === "scale-down") scale = Math.min(1, containScale);

  const width = naturalWidth * scale;
  const height = naturalHeight * scale;
  const position = (style.objectPosition || "50% 50%").split(/\s+/);

  // Share Media uses the browser default 50% 50%. If a theme overrides it
  // with a complex value, falling back to centered placement is safer than
  // pretending the full element is interactive.
  const percent = (part, fallback) => {
    if (!part?.endsWith("%")) return fallback;
    const parsed = Number.parseFloat(part);
    return Number.isFinite(parsed) ? parsed / 100 : fallback;
  };
  const px = percent(position[0], 0.5);
  const py = percent(position[1] ?? position[0], 0.5);

  return {
    left: rect.left + (rect.width - width) * px,
    top: rect.top + (rect.height - height) * py,
    width,
    height
  };
}

function emitSocket(message) {
  if (!game.socket || !game.userId) return;
  game.socket.emit(SOCKET_EVENT, {
    protocol: PROTOCOL_VERSION,
    userId: game.userId,
    ...message
  });
}

function getPingDuration(type) {
  const styles = CONFIG.Canvas?.pings?.styles;
  if (type === "alert") return Number(styles?.alert?.duration) || 1200;
  if (type === "pulse") return Number(styles?.pulse?.duration) || 1200;
  return 1400;
}

function getPingColor(type, user) {
  if (type === "alert") return CONFIG.Canvas?.pings?.styles?.alert?.color || "#ff3b30";
  return user?.color || "#ffffff";
}

class SharedImageInteractionController {
  constructor(application, image, kind) {
    this.application = application;
    this.image = image;
    this.kind = kind;
    this.sessionId = getSessionId(application);
    this.frame = image.closest(".media-frame");
    this.overlay = null;
    this.cursorLayer = null;
    this.pingLayer = null;
    this.remoteCursors = new Map();
    this.remoteCursorTimers = new Map();
    this.resizeObserver = null;
    this.mutationObserver = null;
    this.pointerInside = false;
    this.lastPointer = null;
    this.lastCursorSentAt = 0;
    this.cursorHeartbeat = null;
    this.longPressTimer = null;
    this.pointerDown = null;
    this.longPressFired = false;
    this.active = false;
    this.destroyed = false;

    this._onPointerMove = this._onPointerMove.bind(this);
    this._onPointerEnter = this._onPointerEnter.bind(this);
    this._onPointerLeave = this._onPointerLeave.bind(this);
    this._onPointerDown = this._onPointerDown.bind(this);
    this._onPointerUp = this._onPointerUp.bind(this);
    this._onPointerCancel = this._onPointerCancel.bind(this);
    this._onWindowBlur = this._onWindowBlur.bind(this);
    this._onImageLoad = this._onImageLoad.bind(this);
    this.refresh = this.refresh.bind(this);
  }

  attach() {
    if (!this.sessionId || !this.frame || this.destroyed) return false;

    this.overlay = document.createElement("div");
    this.overlay.className = "totm-image-interaction";
    this.overlay.dataset.totmInteractionId = this.sessionId;
    this.overlay.setAttribute("aria-hidden", "true");

    this.cursorLayer = document.createElement("div");
    this.cursorLayer.className = "totm-image-cursors";
    this.pingLayer = document.createElement("div");
    this.pingLayer.className = "totm-image-pings";
    this.overlay.append(this.pingLayer, this.cursorLayer);
    this.frame.append(this.overlay);
    if (this.kind === "fullscreen") this.tokenController = new ImageTokenController(this);

    this.overlay.addEventListener("pointerenter", this._onPointerEnter);
    this.overlay.addEventListener("pointermove", this._onPointerMove);
    this.overlay.addEventListener("pointerleave", this._onPointerLeave);
    this.overlay.addEventListener("pointerdown", this._onPointerDown);
    this.overlay.addEventListener("pointerup", this._onPointerUp);
    this.overlay.addEventListener("pointercancel", this._onPointerCancel);
    this.image.addEventListener("load", this._onImageLoad);
    window.addEventListener("blur", this._onWindowBlur);
    window.addEventListener("resize", this.refresh);

    if (globalThis.ResizeObserver) {
      this.resizeObserver = new ResizeObserver(this.refresh);
      this.resizeObserver.observe(this.frame);
      this.resizeObserver.observe(this.image);
    }

    if (globalThis.MutationObserver && this.application.element) {
      this.mutationObserver = new MutationObserver(this.refresh);
      this.mutationObserver.observe(this.application.element, {
        attributes: true,
        attributeFilter: ["class", "style"]
      });
    }

    this.cursorHeartbeat = window.setInterval(() => {
      if (!this.active || !this.pointerInside || !this.lastPointer || !canUserShowCursor(game.user)) return;
      this._emitCursor(this.lastPointer.x, this.lastPointer.y, true, true);
    }, CURSOR_HEARTBEAT_MS);

    this.refresh();
    return true;
  }

  matches(image, sessionId) {
    return !this.destroyed && this.image === image && this.sessionId === sessionId;
  }

  isVisible() {
    const element = this.application?.element;
    if (!element?.isConnected || !this.image?.isConnected || !this.frame?.isConnected) return false;
    if (element.classList.contains("minimized") || element.classList.contains("folded")) return false;
    const style = getComputedStyle(this.image);
    if (style.display === "none" || style.visibility === "hidden") return false;
    const rect = getRenderedImageRect(this.image);
    return rect.width > 0 && rect.height > 0;
  }

  refresh() {
    if (this.destroyed || !this.overlay || !this.frame || !this.image) return;
    const wasActive = this.active;
    this.active = this.isVisible();

    if (!this.active) {
      this.overlay.hidden = true;
      if (wasActive) this._deactivateLocalPresence();
      this.clearRemoteCursors();
      this.pingLayer?.replaceChildren();
      this.tokenController?.refresh();
      return;
    }

    this.overlay.hidden = false;
    const frameRect = this.frame.getBoundingClientRect();
    const imageRect = getRenderedImageRect(this.image);
    Object.assign(this.overlay.style, {
      left: `${imageRect.left - frameRect.left}px`,
      top: `${imageRect.top - frameRect.top}px`,
      width: `${imageRect.width}px`,
      height: `${imageRect.height}px`
    });

    this.tokenController?.refresh();

    // Rendering/minimizing is asynchronous on different clients. When this
    // image becomes visible, ask peers for their current stationary cursor
    // instead of waiting for their next movement/heartbeat.
    if (!wasActive) {
      emitSocket({ type: "image-presence-request", sessionId: this.sessionId });
    }
  }

  _normalizeEvent(event) {
    if (!this.overlay) return null;
    const rect = this.overlay.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    return {
      x: clamp01((event.clientX - rect.left) / rect.width),
      y: clamp01((event.clientY - rect.top) / rect.height)
    };
  }

  _onPointerEnter(event) {
    if (!this.active) return;
    this.pointerInside = true;
    const point = this._normalizeEvent(event);
    if (!point) return;
    this.lastPointer = point;
    this._sendCursorThrottled(point, true, true);
  }

  _onPointerMove(event) {
    if (!this.active) return;
    const point = this._normalizeEvent(event);
    if (!point) return;
    this.pointerInside = true;
    this.lastPointer = point;

    if (this.pointerDown && !this.longPressFired) {
      const distance = Math.hypot(event.clientX - this.pointerDown.clientX, event.clientY - this.pointerDown.clientY);
      if (distance > POINTER_MOVE_TOLERANCE_PX) this._cancelLongPress();
    }

    this._sendCursorThrottled(point, true, false);
  }

  _onPointerLeave() {
    this.pointerInside = false;
    this.lastPointer = null;
    this._cancelLongPress();
    this.pointerDown = null;
    this.longPressFired = false;
    this._emitCursor(null, null, false, true);
  }

  _onPointerDown(event) {
    if (!this.active || event.button !== 0) return;
    this._cancelLongPress();
    this.longPressFired = false;
    this.pointerDown = {
      pointerId: event.pointerId,
      clientX: event.clientX,
      clientY: event.clientY,
      altKey: event.altKey,
      shiftKey: event.shiftKey,
      startedAt: performance.now()
    };

    // The shared image itself has no click behavior. Preventing the native
    // image drag/select workflow keeps the 500ms Foundry-style long press stable.
    event.preventDefault();

    this.longPressTimer = window.setTimeout(() => {
      const down = this.pointerDown;
      if (!down || down.pointerId !== event.pointerId || !this.active || !this.pointerInside) return;
      if (down.shiftKey && !down.altKey) return;
      if (!canUserPing(game.user)) return;
      const point = this._normalizeEvent(event);
      if (!point) return;
      this.longPressFired = true;
      this._broadcastPing(down.altKey ? "alert" : "pulse", point);
    }, LONG_PRESS_MS);
  }

  _onPointerUp(event) {
    if (event.button !== 0) return;
    const down = this.pointerDown;
    this._cancelLongPress();
    this.pointerDown = null;
    if (!down || down.pointerId !== event.pointerId) {
      this.longPressFired = false;
      return;
    }

    const fired = this.longPressFired;
    this.longPressFired = false;
    if (fired || !this.active || !this.pointerInside) return;

    const elapsed = performance.now() - down.startedAt;
    const distance = Math.hypot(event.clientX - down.clientX, event.clientY - down.clientY);
    if (elapsed >= LONG_PRESS_MS || distance > POINTER_MOVE_TOLERANCE_PX) return;

    // Requested TOTM gesture: quick Alt+LMB places a short-lived cross.
    if (down.altKey && canUserPing(game.user)) {
      const point = this._normalizeEvent(event);
      if (point) this._broadcastPing("cross", point);
    }
  }

  _onPointerCancel() {
    this._cancelLongPress();
    this.pointerDown = null;
    this.longPressFired = false;
  }

  _onWindowBlur() {
    this._deactivateLocalPresence();
  }

  _onImageLoad() {
    this.refresh();
  }

  _cancelLongPress() {
    if (this.longPressTimer !== null) {
      clearTimeout(this.longPressTimer);
      this.longPressTimer = null;
    }
  }

  _deactivateLocalPresence() {
    this.pointerInside = false;
    this.lastPointer = null;
    this._cancelLongPress();
    this.pointerDown = null;
    this.longPressFired = false;
    this._emitCursor(null, null, false, true);
  }

  _sendCursorThrottled(point, visible, force) {
    if (!canUserShowCursor(game.user)) return;
    const now = performance.now();
    if (!force && now - this.lastCursorSentAt < CURSOR_INTERVAL_MS) return;
    this._emitCursor(point.x, point.y, visible, force);
    this.lastCursorSentAt = now;
  }

  _emitCursor(x, y, visible, force = false) {
    if (!force && !canUserShowCursor(game.user)) return;
    emitSocket({
      type: "image-cursor",
      sessionId: this.sessionId,
      visible: Boolean(visible),
      ...(visible && { x: clamp01(x), y: clamp01(y) })
    });
  }

  _broadcastPing(pingType, point) {
    if (!this.active || !canUserPing(game.user)) return;
    this.drawPing(game.user, pingType, point.x, point.y);
    emitSocket({
      type: "image-ping",
      sessionId: this.sessionId,
      pingType,
      x: clamp01(point.x),
      y: clamp01(point.y)
    });
  }

  handleSocket(message) {
    if (!this.active || message.sessionId !== this.sessionId || message.userId === game.userId) return;
    const user = game.users.get(message.userId);
    if (!user?.active) return;

    if (message.type === "image-presence-request") {
      if (this.pointerInside && this.lastPointer && canUserShowCursor(game.user)) {
        this._emitCursor(this.lastPointer.x, this.lastPointer.y, true, true);
      }
      return;
    }

    if (message.type === "image-cursor") {
      if (!canUserShowCursor(user)) {
        this.removeRemoteCursor(user.id);
        return;
      }
      if (!message.visible) {
        this.removeRemoteCursor(user.id);
        return;
      }
      if (!isFiniteCoordinate(message.x) || !isFiniteCoordinate(message.y)) return;
      this.updateRemoteCursor(user, message.x, message.y);
      return;
    }

    if (message.type === "image-ping") {
      if (!canUserPing(user)) return;
      if (!isFiniteCoordinate(message.x) || !isFiniteCoordinate(message.y)) return;
      if (!["pulse", "alert", "cross"].includes(message.pingType)) return;
      this.drawPing(user, message.pingType, message.x, message.y);
    }
  }

  updateRemoteCursor(user, x, y) {
    let cursor = this.remoteCursors.get(user.id);
    if (!cursor) {
      cursor = document.createElement("div");
      cursor.className = "totm-remote-cursor";
      cursor.dataset.userId = user.id;
      cursor.style.setProperty("--totm-user-color", user.color || "#ffffff");

      const dot = document.createElement("span");
      dot.className = "totm-remote-cursor-dot";
      const label = document.createElement("span");
      label.className = "totm-remote-cursor-label";
      label.textContent = user.name;
      cursor.append(dot, label);
      this.cursorLayer.append(cursor);
      this.remoteCursors.set(user.id, cursor);
    }

    cursor.style.left = `${clamp01(x) * 100}%`;
    cursor.style.top = `${clamp01(y) * 100}%`;
    cursor.style.setProperty("--totm-user-color", user.color || "#ffffff");
    cursor.classList.remove("stale");

    const oldTimer = this.remoteCursorTimers.get(user.id);
    if (oldTimer) clearTimeout(oldTimer);
    const timer = window.setTimeout(() => this.removeRemoteCursor(user.id), CURSOR_STALE_MS);
    this.remoteCursorTimers.set(user.id, timer);
  }

  removeRemoteCursor(userId) {
    const timer = this.remoteCursorTimers.get(userId);
    if (timer) clearTimeout(timer);
    this.remoteCursorTimers.delete(userId);
    this.remoteCursors.get(userId)?.remove();
    this.remoteCursors.delete(userId);
  }

  clearRemoteCursors() {
    for (const userId of [...this.remoteCursors.keys()]) this.removeRemoteCursor(userId);
  }

  drawPing(user, type, x, y) {
    if (!this.active || !this.pingLayer) return;
    const ping = document.createElement("div");
    ping.className = `totm-image-ping totm-image-ping-${type}`;
    ping.style.left = `${clamp01(x) * 100}%`;
    ping.style.top = `${clamp01(y) * 100}%`;
    ping.style.setProperty("--totm-ping-color", getPingColor(type, user));
    ping.style.setProperty("--totm-ping-duration", `${getPingDuration(type)}ms`);

    if (type === "alert") {
      const icon = document.createElement("i");
      icon.className = "fa-solid fa-triangle-exclamation";
      ping.append(icon);
    }

    this.pingLayer.append(ping);
    const duration = getPingDuration(type);
    window.setTimeout(() => ping.remove(), duration + 150);
  }

  destroy({ broadcast = true } = {}) {
    if (this.destroyed) return;
    this.destroyed = true;
    if (broadcast) this._emitCursor(null, null, false, true);
    this._cancelLongPress();
    if (this.cursorHeartbeat) clearInterval(this.cursorHeartbeat);
    this.cursorHeartbeat = null;
    this.clearRemoteCursors();
    this.resizeObserver?.disconnect();
    this.mutationObserver?.disconnect();
    window.removeEventListener("blur", this._onWindowBlur);
    window.removeEventListener("resize", this.refresh);
    this.image?.removeEventListener("load", this._onImageLoad);
    this.overlay?.removeEventListener("pointerenter", this._onPointerEnter);
    this.overlay?.removeEventListener("pointermove", this._onPointerMove);
    this.overlay?.removeEventListener("pointerleave", this._onPointerLeave);
    this.overlay?.removeEventListener("pointerdown", this._onPointerDown);
    this.overlay?.removeEventListener("pointerup", this._onPointerUp);
    this.overlay?.removeEventListener("pointercancel", this._onPointerCancel);
    this.tokenController?.destroy();
    this.overlay?.remove();
    this.overlay = null;
    this.cursorLayer = null;
    this.pingLayer = null;
  }
}

function registerController(application, image, kind) {
  if (!(image instanceof HTMLImageElement)) return;
  const sessionId = getSessionId(application);
  if (!sessionId) return;

  const existing = controllersByApplication.get(application);
  if (existing?.matches(image, sessionId)) {
    existing.refresh();
    return;
  }
  if (existing) unregisterController(application);

  const controller = new SharedImageInteractionController(application, image, kind);
  if (!controller.attach()) return;
  controllersByApplication.set(application, controller);
  if (!controllersBySession.has(sessionId)) controllersBySession.set(sessionId, new Set());
  controllersBySession.get(sessionId).add(controller);
}

function unregisterController(application, { broadcast = true } = {}) {
  const controller = controllersByApplication.get(application);
  if (!controller) return;
  controllersByApplication.delete(application);
  const set = controllersBySession.get(controller.sessionId);
  set?.delete(controller);
  if (set && set.size === 0) controllersBySession.delete(controller.sessionId);
  controller.destroy({ broadcast });
}

function onSocketMessage(message) {
  if (!message || message.protocol !== PROTOCOL_VERSION || typeof message.sessionId !== "string") return;
  if (typeof message.userId !== "string" || !game.users.get(message.userId)) return;
  const controllers = controllersBySession.get(message.sessionId);
  if (!controllers) return;
  for (const controller of controllers) controller.handleSocket(message);
}

Hooks.on("shareMedia.renderPopout", (application, mediaElement) => {
  if (isMigrationMode() || application.isVideo) return;
  registerController(application, mediaElement, "popout");
});

Hooks.on("shareMedia.renderFullscreen", (application, mediaElement) => {
  if (isMigrationMode() || application.isVideo) return;
  registerController(application, mediaElement, "fullscreen");
});

Hooks.on("closeApplicationV2", (application) => {
  if (isMigrationMode()) return;
  unregisterController(application);
});

Hooks.on("userConnected", (user, connected) => {
  if (isMigrationMode() || connected) return;
  for (const controller of controllersByApplication.values()) controller.removeRemoteCursor(user.id);
});

Hooks.on("updateUser", (user) => {
  if (isMigrationMode() || canUserShowCursor(user)) return;
  for (const controller of controllersByApplication.values()) controller.removeRemoteCursor(user.id);
});

Hooks.once("ready", () => {
  if (isMigrationMode()) return;
  game.socket?.on(SOCKET_EVENT, onSocketMessage);
});

// Named exports are intentionally kept for automated regression tests. They do
// not alter runtime behavior when Foundry loads this ES module normally.
export {
  SharedImageInteractionController,
  clamp01,
  getRenderedImageRect,
  isFiniteCoordinate
};
