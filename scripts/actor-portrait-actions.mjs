import {createControlIcon} from "./control-icons.mjs";
/** Share an Actor's portrait directly from the portrait area of its sheet. */
const ID = "totm";
const registered = new WeakSet();
let current = null;

function mediaSource(element) {
  return element.getAttribute("src") || element.currentSrc || element.getAttribute("poster") || "";
}

function normalizedUrl(value) {
  try { return new URL(value, document.baseURI).href; }
  catch { return value; }
}

export function selectActorPortrait(root, actorImage) {
  if (!root?.querySelectorAll || !actorImage) return null;
  const candidates = [...root.querySelectorAll("img, video")].filter(element =>
    element.closest(".portrait, .sheet-header, .profile, .actor-portrait, .character-portrait") ||
    element.matches('[data-edit="img"], [data-field="img"], .profile-img, .profile-image, .portrait-image')
  );
  const expected = normalizedUrl(actorImage);
  // Standard D&D5e v6 sheets have a dedicated portrait area; it may show the
  // token's texture instead of actor.img when that sheet toggle is enabled.
  // Otherwise identify the Actor image by source to avoid embedded artwork.
  return candidates.find(element => element.closest(".sheet-header .portrait, .sidebar > .card > .portrait")) ??
    candidates.find(element => normalizedUrl(mediaSource(element)) === expected) ??
    candidates.find(element => element.closest(".portrait")) ?? null;
}

function hide() {
  if (!current) return;
  window.removeEventListener("scroll", current.reposition, true);
  window.removeEventListener("resize", current.reposition);
  current.sizeObserver?.disconnect();
  current.menu.remove();
  current = null;
}

function show(image, actor, application) {
  if (current?.image === image) return;
  hide();
  if (!image.isConnected) return;
  const menu = document.createElement("div");
  menu.className = "totm-actor-portrait-actions";
  menu.setAttribute("role", "group");
  const commands = [
    {mode: "popout", icon: "popout", text: "totm.actorPortrait.popout", method: "popoutToAllUsers"},
    {mode: "portrait", icon: "portrait", text: "totm.actorPortrait.portrait", method: "chatToAllUsers"}
  ];
  for (const {icon, text, method} of commands) {
    if (method === "chatToAllUsers" && image.tagName === "VIDEO") continue;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "totm-actor-portrait-button";
    button.append(createControlIcon(icon));
    button.title = game.i18n.localize(text);
    button.setAttribute("aria-label", button.title);
    button.addEventListener("pointerdown", event => event.stopPropagation());
    button.addEventListener("click", async event => {
      event.preventDefault();
      event.stopPropagation();
      if (!game.user.isGM) return;
      const src = mediaSource(image) || actor.img;
      if (!src) return;
      hide();
      await game.modules.get(ID)?.api?.[method]?.({src, caption: actor.name});
    });
    menu.append(button);
  }
  document.body.append(menu);
  const reposition = () => {
    if (!image.isConnected) { hide(); return; }
    const rect = image.getBoundingClientRect();
    if (!rect.width || !rect.height || rect.bottom <= 0 || rect.top >= innerHeight || rect.right <= 0 || rect.left >= innerWidth) { hide(); return; }
    menu.style.top = `${Math.max(2, Math.min(innerHeight - menu.offsetHeight - 2, rect.top + 5))}px`;
    menu.style.left = `${Math.max(2, Math.min(innerWidth - menu.offsetWidth - 2, rect.right - menu.offsetWidth - 5))}px`;
  };
  const sizeObserver = new ResizeObserver(reposition);
  current = {image, menu, reposition, application, sizeObserver};
  sizeObserver.observe(image);
  reposition();
  if (current?.menu !== menu) return;
  window.addEventListener("scroll", reposition, true);
  window.addEventListener("resize", reposition);
  menu.addEventListener("pointerleave", event => { if (event.relatedTarget !== image) hide(); });
}

function bindActorSheet(application, html) {
  if (!game.user.isGM) return;
  const actor = application.document ?? application.actor ?? application.object;
  if (actor?.documentName !== "Actor" || !actor.img) return;
  const root = html instanceof HTMLElement ? html : (html?.[0] ?? application.element);
  if (!root) return;
  if (current && !current.image.isConnected) hide();
  const image = selectActorPortrait(root, actor.img);
  if (!image) return;
  const hoverArea = image.closest(".portrait") ?? image;
  if (registered.has(hoverArea)) return;
  registered.add(hoverArea);
  // Rerenders may preserve the container but replace its media node.
  hoverArea.addEventListener("pointerenter", () => {
    const displayedImage = hoverArea.querySelector?.("img, video") ?? image;
    show(displayedImage, actor, application);
  });
  hoverArea.addEventListener("pointerleave", event => {
    if (current && (hoverArea === current.image || hoverArea.contains(current.image)) &&
        !current.menu.contains(event.relatedTarget)) hide();
  });
}

Hooks.once("init", () => {
  if (game.modules.get("share-media")?.active) return;
  const closeMenu = app => { if (current?.application === app) hide(); };
  Hooks.on("closeApplicationV2", closeMenu);
  Hooks.on("closeActorSheet", closeMenu);
  Hooks.on("renderActorSheetV2", bindActorSheet);
  Hooks.on("renderActorSheet", bindActorSheet);
});
