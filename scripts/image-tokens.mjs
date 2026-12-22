/** Token-like objects on the shared image's own canvas; no Scene TokenDocuments are created. */
import { getPresentationSettings, normalizeSettings } from "./portrait-mode.mjs";

const CHANNEL = "module.totm";
const MAX_OBJECTS = 100;
const controllers = new Map();

function validVersion(version) {
  return version && Number.isSafeInteger(version.counter) && version.counter >= 0 &&
    typeof version.userId === "string" && version.userId.length <= 64;
}

export function validateToken(record) {
  return record && typeof record.id === "string" && record.id.length <= 64 &&
    typeof record.uuid === "string" && record.uuid.length <= 512 &&
    typeof record.src === "string" && record.src.length <= 8192 &&
    !/^\s*(?:javascript|data|vbscript):/i.test(record.src) &&
    ["x", "y", "size"].every(key => Number.isFinite(record[key])) &&
    record.x >= 0 && record.x <= 1 && record.y >= 0 && record.y <= 1 &&
    record.size >= 0.02 && record.size <= 0.6 &&
    typeof record.deleted === "boolean" && validVersion(record.version);
}

function versionAfter(a, b) {
  if (!b) return true;
  if (a.counter !== b.counter) return a.counter > b.counter;
  return a.userId.localeCompare(b.userId) > 0;
}

export function constrainToken(record, width, height) {
  const diameter = Math.min(width, height) * record.size;
  const halfX = width ? diameter / width / 2 : 0;
  const halfY = height ? diameter / height / 2 : 0;
  return {
    ...record,
    x: Math.max(halfX, Math.min(1 - halfX, record.x)),
    y: Math.max(halfY, Math.min(1 - halfY, record.y))
  };
}

/** A synthetic token object rendered and hit-tested by ImageTokenController. */
export class OverlayToken {
  constructor(record) {
    this.record = { ...record, version: { ...record.version } };
    this.image = new Image();
    this.image.decoding = "async";
    this.loaded = false;
    this.failed = false;
    this.image.addEventListener("load", () => {
      this.loaded = true;
      this.onTextureChange?.();
    });
    this.image.addEventListener("error", () => {
      this.failed = true;
      this.onTextureChange?.();
    });
    this.image.src = record.src;
  }

  update(record) {
    if (record.src !== this.record.src) {
      this.loaded = false;
      this.failed = false;
      this.image.src = record.src;
    }
    this.record = { ...record, version: { ...record.version } };
  }

  geometry(width, height) {
    const diameter = Math.min(width, height) * this.record.size;
    return { x: this.record.x * width, y: this.record.y * height, diameter, radius: diameter / 2 };
  }

  contains(x, y, width, height) {
    const geometry = this.geometry(width, height);
    return Math.hypot(x - geometry.x, y - geometry.y) <= geometry.radius;
  }

  draw(context, width, height, settings, selected, devicePixelRatio = 1) {
    if (!this.loaded || this.failed || this.record.deleted) return;
    const { x, y, diameter, radius } = this.geometry(width, height);
    const pixelSize = Math.max(2, Math.ceil(diameter * devicePixelRatio));
    const buffer = document.createElement("canvas");
    buffer.width = pixelSize;
    buffer.height = pixelSize;
    const bufferContext = buffer.getContext("2d");
    const imageWidth = this.image.naturalWidth || 1;
    const imageHeight = this.image.naturalHeight || 1;
    const scale = Math.max(pixelSize / imageWidth, pixelSize / imageHeight);
    const sourceWidth = pixelSize / scale;
    const sourceHeight = pixelSize / scale;
    const sourceX = (imageWidth - sourceWidth) / 2;
    const sourceY = (imageHeight - sourceHeight) / 2;
    bufferContext.drawImage(this.image, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, pixelSize, pixelSize);
    bufferContext.globalCompositeOperation = "destination-in";
    const core = settings.tokenCore / 100;
    const gradient = bufferContext.createRadialGradient(
      pixelSize / 2, pixelSize / 2, pixelSize * core / 2,
      pixelSize / 2, pixelSize / 2, pixelSize / 2
    );
    gradient.addColorStop(0, `rgba(0,0,0,${settings.tokenOpacity / 100})`);
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    bufferContext.fillStyle = gradient;
    bufferContext.fillRect(0, 0, pixelSize, pixelSize);
    context.drawImage(buffer, x - radius, y - radius, diameter, diameter);

    if (selected) {
      context.save();
      context.beginPath();
      context.arc(x, y, Math.max(1, radius - 1), 0, Math.PI * 2);
      context.setLineDash([6, 4]);
      context.lineWidth = 2;
      context.strokeStyle = game.user.color ?? "#ffffff";
      context.shadowColor = "#000000";
      context.shadowBlur = 3;
      context.stroke();
      context.restore();
    }
  }
}

export class ImageTokenController {
  constructor(parent) {
    this.parent = parent;
    this.id = parent.sessionId;
    this.settings = normalizeSettings(parent.application.options.portraitSettings ?? getPresentationSettings());
    this.records = new Map();
    this.objects = new Map();
    this.clock = 0;
    this.selected = null;
    this.drag = null;
    this.destroyed = false;
    this.paintRequested = false;
    this.lastBroadcast = 0;

    this.canvas = document.createElement("canvas");
    this.canvas.className = "totm-image-token-canvas";
    this.canvas.tabIndex = 0;
    this.canvas.setAttribute("aria-label", "Токены на показываемом изображении");
    parent.overlay.prepend(this.canvas);
    parent.overlay.removeAttribute("aria-hidden");
    this.context = this.canvas.getContext("2d");
    this.abort = new AbortController();
    const listener = { signal: this.abort.signal };

    this.canvas.addEventListener("pointerdown", event => this.pointerDown(event), listener);
    this.canvas.addEventListener("pointermove", event => this.pointerMove(event), listener);
    this.canvas.addEventListener("pointerup", event => this.pointerUp(event), listener);
    this.canvas.addEventListener("pointercancel", event => this.pointerUp(event), listener);
    this.canvas.addEventListener("lostpointercapture", event => this.pointerUp(event), listener);
    this.canvas.addEventListener("wheel", event => this.wheel(event), {...listener, passive: false});
    this.canvas.addEventListener("dblclick", event => this.openActor(event), listener);
    this.canvas.addEventListener("keydown", event => this.keyDown(event), listener);
    parent.frame.addEventListener("dragover", event => this.dragOver(event), listener);
    parent.frame.addEventListener("drop", event => this.drop(event), listener);

    controllers.set(this.id, this);
    this.emit({action: "request"});
  }

  emit(data) {
    game.socket.emit(CHANNEL, {type: "image-tokens", sessionId: this.id, userId: game.userId, ...data});
  }

  visibleRecords() {
    return [...this.records.values()].filter(record => !record.deleted);
  }

  nextVersion() {
    this.clock += 1;
    return {counter: this.clock, userId: game.userId};
  }

  localRecord(record, {broadcast = true} = {}) {
    const constrained = this.constrain({...record, deleted: false, version: this.nextVersion()});
    this.merge(constrained);
    if (broadcast) this.emit({action: "upsert", record: constrained});
    return constrained;
  }

  deleteRecord(record) {
    const tombstone = {...record, deleted: true, version: this.nextVersion()};
    this.merge(tombstone);
    this.emit({action: "delete", record: tombstone});
  }

  merge(record) {
    const previous = this.records.get(record.id);
    if (previous && !versionAfter(record.version, previous.version)) return false;
    this.clock = Math.max(this.clock, record.version.counter);
    const stored = {...record, version: {...record.version}};
    this.records.set(stored.id, stored);
    if (stored.deleted) {
      this.objects.delete(stored.id);
      if (this.selected === stored.id) this.selected = null;
    } else {
      let object = this.objects.get(stored.id);
      if (!object) {
        object = new OverlayToken(stored);
        object.onTextureChange = () => this.requestPaint();
        this.objects.set(stored.id, object);
      } else object.update(stored);
    }
    this.requestPaint();
    return true;
  }

  receive(message) {
    if (message.userId === game.userId) return;
    if (message.action === "request") {
      this.emit({action: "snapshot", records: [...this.records.values()]});
      return;
    }
    if (message.action === "snapshot") {
      if (!Array.isArray(message.records) || message.records.length > MAX_OBJECTS * 2) return;
      for (const record of message.records) {
        if (!validateToken(record) || !game.users.get(record.version.userId)) continue;
        this.merge(record);
      }
      return;
    }
    if (!["upsert", "delete"].includes(message.action)) return;
    if (!validateToken(message.record) || message.record.version.userId !== message.userId) return;
    if (message.action === "delete" && !message.record.deleted) return;
    if (message.action === "upsert" && message.record.deleted) return;
    if (message.action === "upsert" && !this.records.has(message.record.id) && this.visibleRecords().length >= MAX_OBJECTS) return;
    this.merge(message.record);
  }

  rect() { return this.canvas.getBoundingClientRect(); }

  point(event) {
    const rect = this.rect();
    if (!rect.width || !rect.height) return null;
    return {x: event.clientX - rect.left, y: event.clientY - rect.top, width: rect.width, height: rect.height};
  }

  normalized(event) {
    const point = this.point(event);
    if (!point) return null;
    return {...point, nx: point.x / point.width, ny: point.y / point.height};
  }

  hit(point) {
    const objects = [...this.objects.values()];
    for (let index = objects.length - 1; index >= 0; index--) {
      if (objects[index].contains(point.x, point.y, point.width, point.height)) return objects[index];
    }
    return null;
  }

  constrain(record) {
    const rect = this.rect();
    return constrainToken(record, rect.width, rect.height);
  }

  pointerDown(event) {
    if (!this.parent.active || event.button !== 0) return;
    const point = this.normalized(event);
    const object = point && this.hit(point);
    if (!object) {
      this.selected = null;
      this.requestPaint();
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    this.selected = object.record.id;
    this.canvas.focus({preventScroll: true});
    this.canvas.setPointerCapture(event.pointerId);
    this.drag = {
      pointerId: event.pointerId,
      id: object.record.id,
      dx: object.record.x - point.nx,
      dy: object.record.y - point.ny
    };
    this.requestPaint();
  }

  pointerMove(event) {
    if (!this.drag || this.drag.pointerId !== event.pointerId || !this.parent.active) return;
    event.preventDefault();
    event.stopPropagation();
    const point = this.normalized(event);
    const current = this.records.get(this.drag.id);
    if (!point || !current || current.deleted) return;
    const next = this.constrain({...current, x: point.nx + this.drag.dx, y: point.ny + this.drag.dy});
    const object = this.objects.get(next.id);
    this.records.set(next.id, next);
    object?.update(next);
    this.requestPaint();
    if (performance.now() - this.lastBroadcast >= 50) {
      this.lastBroadcast = performance.now();
      this.localRecord(next);
    }
  }

  pointerUp(event) {
    if (!this.drag || this.drag.pointerId !== event.pointerId) return;
    event.preventDefault();
    event.stopPropagation();
    const current = this.records.get(this.drag.id);
    this.drag = null;
    if (current && !current.deleted) this.localRecord(current);
  }

  wheel(event) {
    if (!this.parent.active) return;
    const point = this.normalized(event);
    const object = point && this.hit(point);
    if (!object) return;
    event.preventDefault();
    event.stopPropagation();
    this.selected = object.record.id;
    const factor = event.deltaY > 0 ? 0.9 : 1.1;
    this.localRecord({...object.record, size: Math.max(0.02, Math.min(0.6, object.record.size * factor))});
  }

  async openActor(event) {
    const point = this.normalized(event);
    const object = point && this.hit(point);
    if (!object) return;
    event.preventDefault();
    event.stopPropagation();
    try {
      const actor = await fromUuid(object.record.uuid);
      if (actor?.testUserPermission(game.user, "OBSERVER")) await actor.sheet.render({force: true});
    } catch (error) { console.warn("TOTM: actor sheet unavailable", error); }
  }

  keyDown(event) {
    if (!game.user.isGM || !["Delete", "Backspace"].includes(event.key) || !this.selected) return;
    const record = this.records.get(this.selected);
    if (!record || record.deleted) return;
    event.preventDefault();
    event.stopPropagation();
    this.deleteRecord(record);
  }

  dragOver(event) {
    if (!this.parent.active) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
  }

  async drop(event) {
    if (!this.parent.active) return;
    event.preventDefault();
    event.stopPropagation();
    const point = this.normalized(event);
    if (!point || point.nx < 0 || point.nx > 1 || point.ny < 0 || point.ny > 1) return;
    try {
      const data = JSON.parse(event.dataTransfer?.getData("text/plain") ?? "null");
      if (data?.type !== "Actor") return;
      const actor = typeof data.uuid === "string"
        ? await fromUuid(data.uuid)
        : await CONFIG.Actor.documentClass.fromDropData(data);
      if (this.destroyed || !this.parent.active || actor?.documentName !== "Actor" || !actor.img) return;
      if (!actor.testUserPermission(game.user, "LIMITED")) return;
      if (this.visibleRecords().length >= MAX_OBJECTS) {
        ui.notifications.warn(`TOTM: максимум ${MAX_OBJECTS} токенов на изображении.`);
        return;
      }
      this.localRecord({
        id: foundry.utils.randomID(), uuid: actor.uuid, src: actor.img,
        x: point.nx, y: point.ny, size: this.settings.tokenSize / 100,
        deleted: false, version: {counter: 0, userId: game.userId}
      });
    } catch (error) {
      console.warn("TOTM: actor drop failed", error);
      ui.notifications.warn("TOTM: не удалось создать объект из портрета актёра.");
    }
  }

  resize() {
    if (!this.parent.active) return;
    const rect = this.rect();
    const ratio = Math.max(1, window.devicePixelRatio || 1);
    const width = Math.max(1, Math.round(rect.width * ratio));
    const height = Math.max(1, Math.round(rect.height * ratio));
    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
    }
    this.ratio = ratio;
    this.requestPaint();
  }

  requestPaint() {
    if (this.paintRequested || this.destroyed) return;
    this.paintRequested = true;
    requestAnimationFrame(() => {
      this.paintRequested = false;
      this.paint();
    });
  }

  paint() {
    if (this.destroyed || !this.parent.active || !this.context) return;
    const rect = this.rect();
    const ratio = this.ratio || 1;
    this.context.setTransform(1, 0, 0, 1, 0, 0);
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
    for (const object of this.objects.values()) {
      object.draw(this.context, rect.width, rect.height, this.settings, object.record.id === this.selected, ratio);
    }
  }

  refresh() {
    if (!this.parent.active) {
      this.drag = null;
      if (document.activeElement === this.canvas) this.canvas.blur();
      return;
    }
    this.resize();
  }

  destroy() {
    this.destroyed = true;
    this.abort.abort();
    this.canvas.remove();
    if (controllers.get(this.id) === this) controllers.delete(this.id);
    this.records.clear();
    this.objects.clear();
  }
}

Hooks.once("ready", () => {
  if (game.modules.get("share-media")?.active) return;
  game.socket.on(CHANNEL, message => {
    if (message?.type !== "image-tokens" || typeof message.sessionId !== "string") return;
    if (typeof message.userId !== "string" || !game.users.get(message.userId)) return;
    controllers.get(message.sessionId)?.receive(message);
  });
});
