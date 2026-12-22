import {createControlIcon} from "./control-icons.mjs";
/**
 * GM-controlled positioning and global dismissal for shared TOTM Popouts.
 * Per-client minimize/maximize continues to use Foundry's ApplicationV2 API.
 */
const MODULE_ID = "totm";
const CHANNEL = `module.${MODULE_ID}`;
const MOVE_INTERVAL_MS = 50;
const DRAG_THRESHOLD_PX = 4;
const ZOOM_STEP = 1.1;
export const POPOUT_ZOOM_MIN = 0.25;
export const POPOUT_ZOOM_MAX = 3;


const clamp = (value, lower, upper) => Math.max(lower, Math.min(upper, value));

// Store the window's center in viewport-relative coordinates, so participants
// with different display sizes see the image in the same relative location.
export function positionToRatios(rect, viewportWidth, viewportHeight) {
  return {
    x: clamp((rect.left + rect.width / 2) / Math.max(1, viewportWidth), 0, 1),
    y: clamp((rect.top + rect.height / 2) / Math.max(1, viewportHeight), 0, 1)
  };
}

export function ratiosToPosition(ratios, viewportWidth, viewportHeight, width, height) {
  return {
    left: clamp(ratios.x * viewportWidth - width / 2, 0, Math.max(0, viewportWidth - width)),
    top: clamp(ratios.y * viewportHeight - height / 2, 0, Math.max(0, viewportHeight - height))
  };
}

// The GM sends one scale factor, not pixel sizes. Each recipient applies it to
// the media dimensions established on their own screen. The effective size is
// capped locally to keep both controls and the image reachable.
export function popoutScaledSize(base, scale, viewportWidth, viewportHeight) {
  const factor = clamp(Number.isFinite(scale) ? scale : 1, POPOUT_ZOOM_MIN, POPOUT_ZOOM_MAX);
  const maxWidth = Math.max(1, viewportWidth - 24 - base.extraWidth);
  const maxHeight = Math.max(1, viewportHeight - 48 - base.extraHeight);
  const fit = Math.min(factor, maxWidth / base.width, maxHeight / base.height);
  return {
    width: base.width * Math.max(0.01, fit),
    height: base.height * Math.max(0.01, fit),
    outerWidth: base.width * Math.max(0.01, fit) + base.extraWidth,
    outerHeight: base.height * Math.max(0.01, fit) + base.extraHeight
  };
}

// A module socket payload is not an authenticated transport; this rejects
// unknown/non-GM IDs, but cannot prove which client emitted the packet.
export function isAuthorizedPopoutMessage(message, users) {
  if (!message || !["popout-move", "popout-dismiss"].includes(message.type)) return false;
  if (typeof message.sessionId !== "string" || !message.sessionId) return false;
  if (typeof message.userId !== "string") return false;
  return Boolean(users.get(message.userId)?.isGM);
}

function validMove(message) {
  return Number.isFinite(message.x) && message.x >= 0 && message.x <= 1 &&
    Number.isFinite(message.y) && message.y >= 0 && message.y <= 1 &&
    Number.isSafeInteger(message.sequence) && message.sequence > 0 &&
    (message.scale === undefined || (Number.isFinite(message.scale) &&
      message.scale >= POPOUT_ZOOM_MIN && message.scale <= POPOUT_ZOOM_MAX));
}

export class PopoutPresentationController {
  static instances = new Map();
  static pendingMoves = new Map();
  static dismissed = new Set();

  constructor(application) {
    this.application = application;
    this.sessionId = application.options.interactionId ?? null;
    this.shared = Boolean(this.sessionId);
    this.frame = null;
    this.controls = null;
    this.pointerDown = null;
    this.lastPosition = null;
    this.scale = 1;
    this.baseSize = null;
    this.lastMoveSent = 0;
    this.moveTimer = null;
    this.sequence = 0;
    this.lastSequences = new Map();
    this.dismissSent = false;
    this.remoteDismiss = false;
    this._onDown = this.onPointerDown.bind(this);
    this._onMove = this.onPointerMove.bind(this);
    this._onUp = this.onPointerUp.bind(this);
    this._onResize = this.onResize.bind(this);
    this._onWheel = this.onWheel.bind(this);
  }

  attach(replacePopout) {
    const element = this.application.element;
    if (!element) return;
    const frameless = replacePopout || this.shared;
    element.classList.toggle("shm-replace-popout", frameless);
    element.classList.toggle("totm-shared-popout", this.shared);
    element.classList.toggle("totm-gm-draggable-popout", this.shared && game.user.isGM);
    if (this.controls && !this.controls.isConnected) this.controls = null;
    if (!frameless) {
      this.controls?.remove();
      this.controls = null;
    } else if (!this.controls) {
      this.controls = document.createElement("div");
      this.controls.className = "shm-popout-actions flexrow";
      this.controls.append(this.createButton("minimize", game.i18n.localize("totm.popout.minimize"), () => this.application.minimize()));
      // Closing a shared image is a GM operation. Local-only popouts can be
      // closed by their own viewer, including a player.
      if (!this.shared || game.user.isGM) {
        this.controls.append(this.createButton("close", game.i18n.localize(this.shared ? "totm.popout.dismiss" : "totm.popout.close"), () => this.application.close()));
      }
    }

    const frame = element.querySelector("figure .media-frame");
    if (this.frame !== frame) {
      this.frame?.removeEventListener("pointerdown", this._onDown, true);
      this.frame?.removeEventListener("wheel", this._onWheel, true);
      this.frame = frame;
      if (this.shared && game.user.isGM) {
        this.frame?.addEventListener("pointerdown", this._onDown, true);
        this.frame?.addEventListener("wheel", this._onWheel, {capture: true, passive: false});
      }
    }
    if (frameless && this.controls) (frame ?? element).append(this.controls);
    if (!this.shared) return;
    PopoutPresentationController.instances.set(this.sessionId, this);
    window.removeEventListener("resize", this._onResize);
    window.addEventListener("resize", this._onResize);
    if (PopoutPresentationController.dismissed.has(this.sessionId)) {
      this.dismissRemotely();
      return;
    }
    const pending = PopoutPresentationController.pendingMoves.get(this.sessionId);
    if (pending) {
      PopoutPresentationController.pendingMoves.delete(this.sessionId);
      this.receiveMove(pending);
    }
    else if (this.lastPosition) this.applyPosition();
  }

  createButton(icon, title, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "totm-popout-control";
    button.append(createControlIcon(icon));
    button.title = title;
    button.setAttribute("aria-label", title);
    button.addEventListener("click", async event => {
      event.preventDefault();
      event.stopPropagation();
      await onClick();
    });
    return button;
  }

  onPointerDown(event) {
    if (!game.user.isGM || !this.shared || event.button !== 0 || !event.isPrimary) return;
    // Retain the existing Alt+click pings and Shift gestures.
    if (event.altKey || event.shiftKey || event.ctrlKey || event.metaKey) return;
    if (event.target.closest("button, a, input, textarea, select, .shm-popout-actions")) return;
    const rect = this.application.element?.getBoundingClientRect();
    if (!rect) return;
    this.pointerDown = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      left: rect.left,
      top: rect.top,
      dragging: false
    };
    window.addEventListener("pointermove", this._onMove, true);
    window.addEventListener("pointerup", this._onUp, true);
    window.addEventListener("pointercancel", this._onUp, true);
    window.addEventListener("blur", this._onUp);
  }

  onPointerMove(event) {
    const down = this.pointerDown;
    if (!down || down.id !== event.pointerId) return;
    const dx = event.clientX - down.x;
    const dy = event.clientY - down.y;
    if (!down.dragging && Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
    down.dragging = true;
    this.application.element?.classList.add("totm-popout-dragging");
    const element = this.application.element;
    if (!element) return;
    const width = element.getBoundingClientRect().width;
    const height = element.getBoundingClientRect().height;
    this.application.setPosition({
      left: clamp(down.left + dx, 0, Math.max(0, innerWidth - width)),
      top: clamp(down.top + dy, 0, Math.max(0, innerHeight - height))
    });
    this.lastPosition = positionToRatios(element.getBoundingClientRect(), innerWidth, innerHeight);
    this.scheduleBroadcast();
  }

  onPointerUp(event) {
    const down = this.pointerDown;
    if (!down || (event.pointerId !== undefined && down.id !== event.pointerId)) return;
    this.pointerDown = null;
    this.application.element?.classList.remove("totm-popout-dragging");
    window.removeEventListener("pointermove", this._onMove, true);
    window.removeEventListener("pointerup", this._onUp, true);
    window.removeEventListener("pointercancel", this._onUp, true);
    window.removeEventListener("blur", this._onUp);
    if (down.dragging) this.broadcastMove();
  }

  // Called after the Application has sized the image on its initial render.
  // Capture before applying a pending remote scale, once per window lifetime.
  onLayoutReady() {
    if (!this.shared || !this.frame || !this.application.rendered) return;
    if (!this.baseSize) {
      const mediaRect = this.frame.getBoundingClientRect();
      const outer = this.application.element.getBoundingClientRect();
      if (!mediaRect.width || !mediaRect.height || !outer.width || !outer.height) return;
      this.baseSize = {
        width: mediaRect.width, height: mediaRect.height,
        extraWidth: Math.max(0, outer.width - mediaRect.width),
        extraHeight: Math.max(0, outer.height - mediaRect.height)
      };
    }
    this.applyPosition();
  }

  onWheel(event) {
    if (!this.shared || !game.user.isGM || this.application.minimized || !this.baseSize || !event.deltaY) return;
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.target?.closest?.("button, a, input, textarea, select, .shm-popout-actions")) return;
    event.preventDefault();
    event.stopPropagation();
    const next = clamp(this.scale * (event.deltaY > 0 ? 1 / ZOOM_STEP : ZOOM_STEP), POPOUT_ZOOM_MIN, POPOUT_ZOOM_MAX);
    if (next === this.scale) return;
    this.lastPosition ??= positionToRatios(this.application.element.getBoundingClientRect(), innerWidth, innerHeight);
    this.scale = next;
    this.applyPosition();
    this.scheduleBroadcast();
  }

  scheduleBroadcast() {
    if (!game.user.isGM || !this.shared || this.dismissSent) return;
    if (this.moveTimer !== null) return; // queued trailing state wins
    const delay = Math.max(0, MOVE_INTERVAL_MS - (performance.now() - this.lastMoveSent));
    if (delay === 0) this.broadcastMove();
    else this.moveTimer = setTimeout(() => {
      this.moveTimer = null;
      this.broadcastMove();
    }, delay);
  }

  broadcastMove() {
    if (this.moveTimer !== null) {
      clearTimeout(this.moveTimer);
      this.moveTimer = null;
    }
    if (!game.user.isGM || !this.shared || !this.lastPosition || this.dismissSent) return;
    this.lastMoveSent = performance.now();
    game.socket.emit(CHANNEL, {
      type: "popout-move", sessionId: this.sessionId, userId: game.userId,
      x: this.lastPosition.x, y: this.lastPosition.y,
      scale: this.scale, sequence: ++this.sequence
    });
  }

  receiveMove(message) {
    if (!this.shared || !validMove(message)) return;
    if (message.sequence <= (this.lastSequences.get(message.userId) ?? 0)) return;
    this.lastSequences.set(message.userId, message.sequence);
    this.lastPosition = {x: message.x, y: message.y};
    if (message.scale !== undefined) this.scale = message.scale;
    this.applyPosition();
  }

  applyPosition() {
    if (!this.application.rendered || this.application.minimized) return;
    const element = this.application.element;
    const oldRect = element?.getBoundingClientRect();
    if (!oldRect) return;
    const position = this.lastPosition ?? positionToRatios(oldRect, innerWidth, innerHeight);
    if (this.baseSize && this.frame?.isConnected) {
      const scaled = popoutScaledSize(this.baseSize, this.scale, innerWidth, innerHeight);
      this.frame.style.width = `${scaled.width}px`;
      this.frame.style.height = `${scaled.height}px`;
      this.frame.style.boxSizing = "border-box";
      // Resize the actual Foundry window rather than applying a CSS transform:
      // media overlays, pings and tokens continue to use real DOM bounds.
      this.application.setPosition({width: scaled.outerWidth, height: scaled.outerHeight});
    }
    const rect = element.getBoundingClientRect();
    this.application.setPosition(ratiosToPosition(position, innerWidth, innerHeight, rect.width, rect.height));
  }

  onResize() {
    if (this.pointerDown) this.onPointerUp({pointerId: this.pointerDown.id});
    this.applyPosition();
  }

  broadcastClose() {
    if (!this.shared || !game.user.isGM || this.dismissSent || this.remoteDismiss) return;
    this.dismissSent = true;
    const dismissed = PopoutPresentationController.dismissed;
    dismissed.add(this.sessionId);
    if (dismissed.size > 250) dismissed.delete(dismissed.values().next().value);
    game.socket.emit(CHANNEL, {type: "popout-dismiss", sessionId: this.sessionId, userId: game.userId});
  }

  async dismissRemotely() {
    if (this.remoteDismiss) return;
    this.remoteDismiss = true;
    await this.application.close({animate: this.application.rendered});
  }

  destroy() {
    if (this.pointerDown) this.onPointerUp({pointerId: this.pointerDown.id});
    this.frame?.removeEventListener("pointerdown", this._onDown, true);
    this.frame?.removeEventListener("wheel", this._onWheel, true);
    this.frame = null;
    this.controls?.remove();
    this.controls = null;
    if (this.moveTimer !== null) clearTimeout(this.moveTimer);
    this.moveTimer = null;
    window.removeEventListener("resize", this._onResize);
    if (this.shared && PopoutPresentationController.instances.get(this.sessionId) === this) {
      PopoutPresentationController.instances.delete(this.sessionId);
    }
  }
}

// For commands that arrive while an ImagePopout is rendering, retain their
// final state until the first post-render. Limit history to avoid stale buildup.
Hooks.once("ready", () => {
  if (game.modules.get("share-media")?.active) return;
  game.socket.on(CHANNEL, message => {
    if (!isAuthorizedPopoutMessage(message, game.users) || message.userId === game.userId) return;
    const instance = PopoutPresentationController.instances.get(message.sessionId);
    if (message.type === "popout-dismiss") {
      PopoutPresentationController.dismissed.add(message.sessionId);
      PopoutPresentationController.pendingMoves.delete(message.sessionId);
      instance?.dismissRemotely();
    } else if (!PopoutPresentationController.dismissed.has(message.sessionId)) {
      if (instance) instance.receiveMove(message);
      else if (validMove(message)) {
        const queue = PopoutPresentationController.pendingMoves;
        const prior = queue.get(message.sessionId);
        if (!prior || prior.userId !== message.userId || message.sequence > prior.sequence) {
          queue.set(message.sessionId, message);
        }
      }
    }
    if (PopoutPresentationController.dismissed.size > 250) {
      PopoutPresentationController.dismissed.delete(PopoutPresentationController.dismissed.values().next().value);
    }
    if (PopoutPresentationController.pendingMoves.size > 250) {
      PopoutPresentationController.pendingMoves.delete(PopoutPresentationController.pendingMoves.keys().next().value);
    }
  });
});
