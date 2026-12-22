/** Visual-novel portrait presentation. The legacy `chat` key is a compatibility alias. */
const ID = "totm";
const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

export const fields = [
  ["height", "Высота зоны портрета, % экрана", 67, 10, 90],
  ["bottom", "Линия основания: отступ снизу, % экрана", 0, 0, 60],
  ["margin", "Отступ от боковых краёв, % ширины экрана", 30, 0, 45],
  ["visible", "Видимая доля полного арта, % (меньше — крупнее)", 75, 30, 100],
  ["width", "Максимальная ширина портрета, % экрана", 30, 5, 80],
  ["fadeStart", "Начало исчезновения снизу, % высоты арта от верха", 55, 0, 99],
  ["fadeEnd", "Полная прозрачность снизу, % высоты арта от верха", 75, 1, 100],
  ["edge", "Мягкие боковые края арта, % его ширины", 8, 0, 49],
  ["outlineInnerTransparency", "Прозрачность внутренней стороны outline, %", 5, 0, 100],
  ["outlineSpread", "Ширина затухания outline наружу, px", 36, 2, 160],
  ["duration", "Длительность появления и исчезновения, мс", 500, 0, 3000],
  ["tokenSize", "Размер токена, % короткой стороны изображения", 15, 2, 60, "tokens"],
  ["tokenCore", "Плотная область маски токена, % радиуса", 60, 0, 99, "tokens"],
  ["tokenOpacity", "Непрозрачность токенов, %", 100, 10, 100, "tokens"]
];

export function normalizeSettings(raw = {}) {
  const result = Object.fromEntries(fields.map(([key, , fallback, min, max]) => {
    const number = Number(raw[key] ?? fallback);
    return [key, Math.min(max, Math.max(min, Number.isFinite(number) ? number : fallback))];
  }));
  result.fadeEnd = Math.max(result.fadeStart + 1, result.fadeEnd);
  result.height = Math.min(result.height, 100 - result.bottom);
  result.backgroundColor = /^#[0-9a-f]{6}$/i.test(raw.backgroundColor ?? "") ? raw.backgroundColor : "#171421";
  return result;
}

export function getPresentationSettings() {
  return normalizeSettings(game.settings.get(ID, "portraitSettings"));
}

export class PortraitSettings extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: "totm-portrait-settings",
    tag: "form",
    window: { title: "TOTM — Портреты и токены", contentClasses: ["standard-form"] },
    position: { width: 620, height: 760 },
    form: { handler: PortraitSettings.submit, closeOnSubmit: true }
  };
  static PARTS = { form: { template: "modules/totm/templates/settings/portrait-settings.hbs" } };

  async _prepareContext(options) {
    const values = getPresentationSettings();
    const rows = fields.map(([key, label, , min, max, group]) => ({key, label, min, max, value: values[key], group}));
    return {
      ...await super._prepareContext(options),
      portraits: rows.filter(row => !row.group),
      tokens: rows.filter(row => row.group),
      color: values.backgroundColor
    };
  }

  static async submit(_event, _form, data) {
    await game.settings.set(ID, "portraitSettings", normalizeSettings(data.object));
  }
}

export function portraitPosition(settings, aspect, random = 0.5, viewport = {width: innerWidth, height: innerHeight}) {
  const s = normalizeSettings(settings);
  const zoneHeight = viewport.height * s.height / 100;
  const availableWidth = viewport.width * Math.min(s.width, 100 - 2 * s.margin) / 100;
  const artHeight = Math.min(zoneHeight / (s.visible / 100), availableWidth / aspect);
  const width = artHeight * aspect;
  const low = viewport.width * s.margin / 100 + width / 2;
  const high = viewport.width * (1 - s.margin / 100) - width / 2;
  return {
    height: Math.min(zoneHeight, artHeight * s.visible / 100), artHeight, width,
    x: low + (high - low) * Math.min(1, Math.max(0, random))
  };
}

/** Choose a random free center; fall back to the least-overlapping center. */
export function choosePortraitCenter({viewportWidth, width, margin, occupied = [], random = 0.5, gap = 12}) {
  const half = width / 2;
  const minimum = viewportWidth * margin / 100 + half;
  const maximum = viewportWidth * (1 - margin / 100) - half;
  if (maximum <= minimum) return (minimum + maximum) / 2;

  let ranges = [[minimum, maximum]];
  for (const rect of occupied) {
    const forbiddenStart = rect.left - gap - half;
    const forbiddenEnd = rect.right + gap + half;
    ranges = ranges.flatMap(([start, end]) => {
      if (forbiddenEnd <= start || forbiddenStart >= end) return [[start, end]];
      const parts = [];
      if (forbiddenStart > start) parts.push([start, Math.min(end, forbiddenStart)]);
      if (forbiddenEnd < end) parts.push([Math.max(start, forbiddenEnd), end]);
      return parts;
    });
  }

  const lengths = ranges.map(([start, end]) => Math.max(0, end - start));
  const total = lengths.reduce((sum, length) => sum + length, 0);
  const seed = Math.min(1, Math.max(0, Number(random) || 0));
  if (ranges.length && total > 0) {
    let target = seed * total;
    for (let index = 0; index < ranges.length; index++) {
      if (target <= lengths[index] || index === ranges.length - 1) return ranges[index][0] + Math.min(target, lengths[index]);
      target -= lengths[index];
    }
  }
  if (ranges.length) return ranges[0][0];

  const preferred = minimum + (maximum - minimum) * seed;
  let best = preferred;
  let bestOverlap = Infinity;
  let bestDistance = Infinity;
  for (let index = 0; index <= 80; index++) {
    const center = minimum + (maximum - minimum) * index / 80;
    const left = center - half;
    const right = center + half;
    const overlap = occupied.reduce((sum, rect) => sum + Math.max(0, Math.min(right, rect.right + gap) - Math.max(left, rect.left - gap)), 0);
    const distance = Math.abs(center - preferred);
    if (overlap < bestOverlap || (overlap === bestOverlap && distance < bestDistance)) {
      best = center;
      bestOverlap = overlap;
      bestDistance = distance;
    }
  }
  return best;
}

export function outlineCanvasMetrics({width, height, spread, devicePixelRatio = 1}) {
  const ratio = Math.max(1, Number(devicePixelRatio) || 1);
  const padding = Math.max(2, Number(spread) || 2);
  const cssWidth = Math.max(1, width + padding * 2);
  const cssHeight = Math.max(1, height + padding * 2);
  return {
    ratio, padding, cssWidth, cssHeight,
    pixelWidth: Math.max(1, Math.ceil(cssWidth * ratio)),
    pixelHeight: Math.max(1, Math.ceil(cssHeight * ratio))
  };
}

/** Alpha per blur pass so the half-covered inner edge approaches the requested opacity. */
export function outlinePassAlpha(innerTransparency, passCount = 6) {
  const transparency = Math.min(100, Math.max(0, Number(innerTransparency) || 0)) / 100;
  const targetOpacity = 1 - transparency;
  const passes = Math.max(1, Math.floor(passCount));
  return Math.min(1, 2 * (1 - Math.pow(1 - targetOpacity, 1 / passes)));
}

export function shouldClosePortrait(messageType, isGM) {
  return messageType === "portrait-dismiss" || (messageType === "portrait-dismiss-players" && !isGM);
}

/** A fixed overlay, deliberately not an ApplicationV2 window. */
export class PortraitLayer {
  static instances = new Map();
  static MEDIA_FLAG_KEY = "media";

  constructor(options = {}) {
    this.options = {...options};
    this.element = null;
    this.mediaElement = null;
    this.outlineCanvas = null;
    this.rendered = false;
    this._closing = null;
    this._animation = null;
    this._resize = this.layout.bind(this);
    this._drag = null;
    this._moveSequence = 0;
    this._lastRemoteMove = 0;
    this._lastMoveSent = 0;
    this.centerRatio = null;
    this._pointerDown = this.pointerDown.bind(this);
    this._pointerMove = this.pointerMove.bind(this);
    this._pointerUp = this.pointerUp.bind(this);
  }

  get sessionId() { return this.options.interactionId; }

  async render() {
    if (this.rendered) return this;
    if (!this.options.src || !this.sessionId) return null;

    const root = document.createElement("div");
    root.className = "totm-portrait-layer";
    root.dataset.sessionId = this.sessionId;
    root.setAttribute("role", "presentation");
    const outline = document.createElement("canvas");
    outline.className = "totm-portrait-outline";
    outline.setAttribute("aria-hidden", "true");
    const crop = document.createElement("div");
    crop.className = "totm-portrait-crop";
    const image = document.createElement("img");
    image.src = this.options.src;
    image.alt = this.options.caption ?? "";
    image.draggable = false;
    crop.append(image);
    if (game.user.isGM) {
      root.dataset.draggable = "true";
      crop.title = "Перетащить портрет по горизонтали";
      crop.addEventListener("pointerdown", this._pointerDown);
      crop.addEventListener("pointermove", this._pointerMove);
      crop.addEventListener("pointerup", this._pointerUp);
      crop.addEventListener("pointercancel", this._pointerUp);
      crop.addEventListener("lostpointercapture", this._pointerUp);
    }

    const actions = document.createElement("div");
    actions.className = "totm-portrait-actions";
    if (game.user.isGM) {
      actions.append(this._actionButton("fas fa-users-slash", "Убрать у игроков", () => this.dismissPlayers()));
      actions.append(this._actionButton("fas fa-times", "Убрать у всех", () => this.dismiss()));
    } else {
      actions.append(this._actionButton("fas fa-times", "Закрыть у себя", () => this.close()));
    }
    root.append(outline, crop, actions);
    document.body.append(root);
    this.element = root;
    this.mediaElement = image;
    this.outlineCanvas = outline;
    this.rendered = true;
    PortraitLayer.instances.set(this.sessionId, this);
    window.addEventListener("resize", this._resize);

    try { await image.decode(); }
    catch (_error) {
      if (!image.naturalWidth) {
        ui.notifications.warn("TOTM: не удалось загрузить портрет.");
        await this.close({animate: false});
        return null;
      }
    }
    if (!this.rendered) return null;
    this.layout();
    await this.fade(0, 1);
    return this;
  }

  _actionButton(icon, label, callback) {
    const button = document.createElement("button");
    button.type = "button";
    button.title = label;
    button.setAttribute("aria-label", label);
    button.innerHTML = `<i class="${icon}"></i>`;
    button.addEventListener("click", callback);
    return button;
  }

  layout() {
    if (!this.element || !this.mediaElement?.naturalWidth) return;
    const settings = normalizeSettings(this.options.portraitSettings ?? getPresentationSettings());
    const aspect = this.mediaElement.naturalWidth / this.mediaElement.naturalHeight;
    const position = portraitPosition(settings, aspect, 0.5);
    if (this.centerRatio === null) {
      const bottom = innerHeight - innerHeight * settings.bottom / 100;
      const top = bottom - position.height;
      const occupied = [...PortraitLayer.instances.values()]
        .filter(layer => layer !== this && layer.element?.isConnected)
        .map(layer => layer.element.getBoundingClientRect())
        .filter(rect => rect.bottom > top && rect.top < bottom)
        .map(rect => ({left: rect.left, right: rect.right}));
      const center = choosePortraitCenter({
        viewportWidth: innerWidth,
        width: position.width,
        margin: settings.margin,
        occupied,
        random: this.options.portraitRandom ?? Math.random()
      });
      this.centerRatio = center / innerWidth;
    }
    const minimum = innerWidth * settings.margin / 100 + position.width / 2;
    const maximum = innerWidth * (1 - settings.margin / 100) - position.width / 2;
    const center = Math.max(minimum, Math.min(maximum, this.centerRatio * innerWidth));
    this.centerRatio = center / innerWidth;
    Object.assign(this.element.style, {
      left: `${center}px`, bottom: `${settings.bottom}vh`,
      width: `${position.width}px`, height: `${position.height}px`
    });
    const values = {
      "art-height": `${position.artHeight}px`, "fade-start": `${settings.fadeStart}%`,
      "fade-end": `${settings.fadeEnd}%`, edge: `${settings.edge}%`
    };
    for (const [key, value] of Object.entries(values)) this.element.style.setProperty(`--totm-${key}`, String(value));
    this.drawOutline(position, settings);
  }

  drawOutline(position, settings) {
    const canvas = this.outlineCanvas;
    const image = this.mediaElement;
    if (!canvas || !image?.naturalWidth) return;
    const metrics = outlineCanvasMetrics({
      width: position.width,
      height: position.height,
      spread: settings.outlineSpread,
      devicePixelRatio: window.devicePixelRatio
    });
    const {ratio, padding, cssWidth, cssHeight, pixelWidth, pixelHeight} = metrics;
    Object.assign(canvas.style, {
      left: `${-padding}px`, top: `${-padding}px`,
      width: `${cssWidth}px`, height: `${cssHeight}px`
    });
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
    canvas.hidden = false;

    try {
      const mask = document.createElement("canvas");
      mask.width = pixelWidth;
      mask.height = pixelHeight;
      const maskContext = mask.getContext("2d");
      const context = canvas.getContext("2d");
      if (!maskContext || !context) return;
      maskContext.setTransform(ratio, 0, 0, ratio, 0, 0);
      maskContext.drawImage(image, padding, padding, position.width, position.artHeight);

      maskContext.globalCompositeOperation = "destination-in";
      const vertical = maskContext.createLinearGradient(
        0, padding + position.artHeight * settings.fadeStart / 100,
        0, padding + position.artHeight * settings.fadeEnd / 100
      );
      vertical.addColorStop(0, "#000");
      vertical.addColorStop(1, "transparent");
      maskContext.fillStyle = vertical;
      maskContext.fillRect(0, 0, cssWidth, cssHeight);

      if (settings.edge > 0) {
        const horizontal = maskContext.createLinearGradient(padding, 0, padding + position.width, 0);
        horizontal.addColorStop(0, "transparent");
        horizontal.addColorStop(settings.edge / 100, "#000");
        horizontal.addColorStop(1 - settings.edge / 100, "#000");
        horizontal.addColorStop(1, "transparent");
        maskContext.fillStyle = horizontal;
        maskContext.fillRect(0, 0, cssWidth, cssHeight);
      }

      maskContext.globalCompositeOperation = "source-in";
      maskContext.fillStyle = settings.backgroundColor;
      maskContext.fillRect(0, 0, cssWidth, cssHeight);

      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, cssWidth, cssHeight);
      context.filter = `blur(${Math.max(1, padding / 2)}px)`;
      const passCount = 6;
      context.globalAlpha = outlinePassAlpha(settings.outlineInnerTransparency, passCount);
      for (let pass = 0; pass < passCount; pass++) context.drawImage(mask, 0, 0, cssWidth, cssHeight);
      context.filter = "none";
      context.globalAlpha = 1;
      context.globalCompositeOperation = "destination-out";
      context.drawImage(mask, 0, 0, cssWidth, cssHeight);
      context.globalCompositeOperation = "source-over";
    } catch (error) {
      canvas.hidden = true;
      console.warn("TOTM: portrait outline could not be rendered", error);
    }
  }

  pointerDown(event) {
    if (!game.user.isGM || event.button !== 0 || !this.element) return;
    event.preventDefault();
    event.stopPropagation();
    const rect = this.element.getBoundingClientRect();
    this._drag = {pointerId: event.pointerId, offsetX: event.clientX - (rect.left + rect.width / 2)};
    event.currentTarget.setPointerCapture(event.pointerId);
    this.element.classList.add("dragging");
  }

  pointerMove(event) {
    if (!game.user.isGM || !this._drag || this._drag.pointerId !== event.pointerId || !this.element) return;
    event.preventDefault();
    event.stopPropagation();
    const settings = normalizeSettings(this.options.portraitSettings ?? getPresentationSettings());
    const width = this.element.getBoundingClientRect().width;
    const minimum = innerWidth * settings.margin / 100 + width / 2;
    const maximum = innerWidth * (1 - settings.margin / 100) - width / 2;
    const center = Math.max(minimum, Math.min(maximum, event.clientX - this._drag.offsetX));
    this.centerRatio = center / innerWidth;
    this.element.style.left = `${center}px`;
    if (performance.now() - this._lastMoveSent >= 50) this.broadcastMove();
  }

  pointerUp(event) {
    if (!this._drag || this._drag.pointerId !== event.pointerId) return;
    event.preventDefault();
    event.stopPropagation();
    this._drag = null;
    this.element?.classList.remove("dragging");
    this.broadcastMove();
  }

  broadcastMove() {
    if (!game.user.isGM || !Number.isFinite(this.centerRatio)) return;
    this._lastMoveSent = performance.now();
    this._moveSequence += 1;
    game.socket.emit(`module.${ID}`, {
      type: "portrait-move",
      sessionId: this.sessionId,
      userId: game.userId,
      x: this.centerRatio,
      sequence: this._moveSequence
    });
  }

  receiveMove(message) {
    if (!Number.isFinite(message.x) || message.x < 0 || message.x > 1) return;
    if (!Number.isSafeInteger(message.sequence) || message.sequence <= this._lastRemoteMove) return;
    this._lastRemoteMove = message.sequence;
    this.centerRatio = message.x;
    this.layout();
  }

  async fade(from, to) {
    if (!this.element) return;
    this._animation?.cancel();
    const duration = normalizeSettings(this.options.portraitSettings ?? getPresentationSettings()).duration;
    const animation = this.element.animate([{opacity: from}, {opacity: to}], {duration, easing: "ease-in-out", fill: "forwards"});
    this._animation = animation;
    await animation.finished.catch(() => {});
    if (this._animation !== animation) return;
    if (this.element) this.element.style.opacity = String(to);
    animation.cancel();
    this._animation = null;
  }

  async dismissPlayers() {
    if (!game.user.isGM) return;
    game.socket.emit(`module.${ID}`, {type: "portrait-dismiss-players", sessionId: this.sessionId, userId: game.userId});
  }

  async dismiss() {
    if (!game.user.isGM) return;
    game.socket.emit(`module.${ID}`, {type: "portrait-dismiss", sessionId: this.sessionId, userId: game.userId});
    await this.close();
  }

  async close({animate = true} = {}) {
    if (this._closing) return this._closing;
    this._closing = (async () => {
      if (animate && this.element) {
        const opacity = Number.parseFloat(getComputedStyle(this.element).opacity);
        await this.fade(Number.isFinite(opacity) ? opacity : 1, 0);
      }
      window.removeEventListener("resize", this._resize);
      if (this.mediaElement?.parentElement) {
        const crop = this.mediaElement.parentElement;
        crop.removeEventListener("pointerdown", this._pointerDown);
        crop.removeEventListener("pointermove", this._pointerMove);
        crop.removeEventListener("pointerup", this._pointerUp);
        crop.removeEventListener("pointercancel", this._pointerUp);
        crop.removeEventListener("lostpointercapture", this._pointerUp);
      }
      this._animation?.cancel();
      this.element?.remove();
      this.element = null;
      this.mediaElement = null;
      this.outlineCanvas = null;
      this.rendered = false;
      PortraitLayer.instances.delete(this.sessionId);
      return this;
    })();
    return this._closing;
  }
}

Hooks.once("init", () => {
  if (game.modules.get("share-media")?.active) return;
  game.settings.register(ID, "portraitSettings", {scope: "world", config: false, type: Object, default: normalizeSettings()});
  game.settings.registerMenu(ID, "portraitSettingsMenu", {
    name: "Портреты и токены", label: "Настроить портреты и токены",
    hint: "Визуальная новелла: положение, маски и подложка. Токены на полноэкранном изображении.",
    icon: "fas fa-user", type: PortraitSettings, restricted: true
  });
});

Hooks.once("ready", () => {
  if (game.modules.get("share-media")?.active) return;
  game.socket.on(`module.${ID}`, message => {
    if (!message || typeof message.sessionId !== "string") return;
    const sender = game.users.get(message.userId);
    if (!sender?.isGM) return;
    const portrait = PortraitLayer.instances.get(message.sessionId);
    if (shouldClosePortrait(message.type, game.user.isGM)) portrait?.close();
    else if (message.type === "portrait-move" && message.userId !== game.userId) portrait?.receiveMove(message);
  });
});
