import assert from "node:assert/strict";

const readyHooks = [];
globalThis.Hooks = {once: (hook, listener) => { if (hook === "ready") readyHooks.push(listener); }};
globalThis.window = {addEventListener() {}, removeEventListener() {}};
globalThis.document = {baseURI: "https://vtt.example/"};
globalThis.innerWidth = 1280;
globalThis.innerHeight = 800;
const sent = [];
const socketHandlers = new Map();
globalThis.game = {
  userId: "gm", user: {isGM: true},
  modules: {get() {return {active: false};}},
  users: {get(id) {return id === "gm" || id === "otherGM" ? {isGM: true} : id === "player" ? {isGM: false} : null;}},
  socket: {on(channel, handler) {socketHandlers.set(channel, handler);}, emit(channel, message) {sent.push({channel, message});}}
};

const {positionToRatios, ratiosToPosition, popoutScaledSize, POPOUT_ZOOM_MIN,
  POPOUT_ZOOM_MAX, isAuthorizedPopoutMessage, PopoutPresentationController} = await import("../scripts/popout-presentation.mjs");
const {selectActorPortrait} = await import("../scripts/actor-portrait-actions.mjs");
assert.equal(readyHooks.length, 1);
readyHooks[0]();
const receiveSocket = socketHandlers.get("module.totm");
assert.equal(typeof receiveSocket, "function");

for (const rect of [
  {left: 0, top: 0, width: 300, height: 200},
  {left: 100, top: 225, width: 400, height: 300},
  {left: 980, top: 600, width: 300, height: 200}
]) {
  const ratios = positionToRatios(rect, 1280, 800);
  assert.deepEqual(ratiosToPosition(ratios, 1280, 800, rect.width, rect.height), {left: rect.left, top: rect.top});
}
assert.deepEqual(ratiosToPosition({x: 1, y: 1}, 600, 350, 200, 100), {left: 400, top: 250});
assert.deepEqual(ratiosToPosition({x: 0.5, y: 0.5}, 200, 100, 400, 300), {left: 0, top: 0});
assert.deepEqual(popoutScaledSize({width: 400, height: 200, extraWidth: 0, extraHeight: 40}, 1.1, 1200, 800),
  {width: 440.00000000000006, height: 220.00000000000003, outerWidth: 440.00000000000006,
   outerHeight: 260});
const fit = popoutScaledSize({width: 600, height: 400, extraWidth: 0, extraHeight: 40}, 3, 640, 480);
assert.ok(fit.outerWidth <= 640 && fit.outerHeight <= 480, "scaled media is clamped to the client viewport");
assert.ok(fit.width / fit.height === 1.5, "proportional scaling never stretches image");
assert.equal(isAuthorizedPopoutMessage({type: "popout-dismiss", sessionId: "t", userId: "gm"}, game.users), true);
assert.equal(isAuthorizedPopoutMessage({type: "popout-dismiss", sessionId: "t", userId: "player"}, game.users), false);
assert.equal(isAuthorizedPopoutMessage({type: "popout-move", sessionId: "t", userId: "unknown"}, game.users), false);
assert.equal(isAuthorizedPopoutMessage({type: "portrait-move", sessionId: "t", userId: "gm"}, game.users), false);

const image = {getAttribute: () => "art/token.webp", currentSrc: "", closest: selector => selector.includes(".portrait") ? {} : null, matches: () => false};
const root = {querySelectorAll: () => [image]};
assert.equal(selectActorPortrait(root, "art/actor.webp"), image, "use visible D&D5e token portrait if toggled");
const other = {getAttribute: () => "art/actor.webp", closest: () => null, matches: selector => selector.includes("data-edit")};
assert.equal(selectActorPortrait({querySelectorAll: () => [other]}, "art/actor.webp"), other, "legacy profile image");
assert.equal(selectActorPortrait({querySelectorAll: () => [other]}, "art/unrelated.webp"), null, "don't share unrelated images");

let position = {left: 300, top: 180, width: 300, height: 200};
const element = {
  getBoundingClientRect: () => ({...position}),
  classList: {add() {}, remove() {}}
};
const app = {
  options: {interactionId: "p1"}, element, rendered: true, minimized: false, close: async () => {},
  setPosition(value) {position = {...position, ...value};},
};
const controller = new PopoutPresentationController(app);
const pointer = (clientX, clientY, id=1) => ({button: 0, isPrimary: true, pointerId: id, clientX, clientY, target: {closest: () => false}});
controller.onPointerDown(pointer(350, 200));
controller.onPointerMove(pointer(380, 240));
assert.equal(position.left, 330);
assert.equal(position.top, 220);
controller.onPointerUp(pointer(380, 240));
assert.equal(sent.at(-1).message.type, "popout-move");
assert.ok(Number.isFinite(sent.at(-1).message.x) && Number.isFinite(sent.at(-1).message.y));
const last = sent.at(-1).message;
controller.receiveMove({type: "popout-move", sessionId: "p1", userId: "otherGM", x: 0.8, y: 0.4, sequence: 3});
assert.deepEqual(position, {left: 0.8*1280-150, top: 0.4*800-100, width: 300, height: 200});
controller.receiveMove({type: "popout-move", sessionId: "p1", userId: "otherGM", x: 0.2, y: 0.3, sequence: 2});
assert.equal(position.left, 0.8*1280-150, "stale packet is rejected");
app.minimized = true;
controller.receiveMove({type: "popout-move", sessionId: "p1", userId: "otherGM", x: 0.3, y: 0.6, sequence: 4});
assert.equal(position.left, 0.8*1280-150, "local minimize remains local");
app.minimized = false;
controller.applyPosition();
assert.equal(position.left, 0.3*1280-150, "maximize reapplies latest remote coordinates");
// GM wheel scales the shared image without introducing a local-only layout.
controller.baseSize = {width: 300, height: 200, extraWidth: 0, extraHeight: 0};
controller.frame = {style: {}, isConnected: true};
let prevented = false;
const zoomEvent = {deltaY: -100, target: {closest: () => false},
  preventDefault() {prevented = true;}, stopPropagation() {}};
controller.onWheel(zoomEvent);
assert.ok(prevented && controller.scale > 1, "GM wheel zooms Popout");
assert.ok(position.width > 300 && position.height > 200, "zoom changes actual window size");
assert.ok(Number.parseFloat(controller.frame.style.width) > 300, "media content scales as well");
controller.broadcastMove();
assert.ok(sent.at(-1).message.scale > 1, "zoom is included in move packets");
controller.receiveMove({type: "popout-move", sessionId: "p1", userId: "otherGM", x: 0.5, y: 0.5, scale: 2,
  sequence: 5});
assert.equal(controller.scale, 2, "remote zoom is applied on the GM client too");
controller.receiveMove({type: "popout-move", sessionId: "p1", userId: "otherGM", x: 0.5, y: 0.5, scale: 900,
  sequence: 6});
assert.equal(controller.scale, 2, "invalid remote scale is rejected");
app.minimized = true;
const minimizedSize = position.width;
controller.receiveMove({type: "popout-move", sessionId: "p1", userId: "otherGM", x: 0.5, y: 0.5, scale: 0.8,
  sequence: 7});
assert.equal(position.width, minimizedSize, "remote zoom does not expand a locally minimized window");
app.minimized = false;
controller.applyPosition();
assert.ok(position.width < minimizedSize, "maximize applies the last received zoom");
assert.equal(controller.scale, 0.8);
controller.broadcastClose();
assert.equal(sent.at(-1).message.type, "popout-dismiss");
const count = sent.length;
controller.broadcastClose();
assert.equal(sent.length, count, "dismiss emitted at most once");
game.user.isGM = false;
controller.onWheel(zoomEvent);
assert.equal(controller.scale, 0.8, "player wheel cannot control shared zoom");
controller.onPointerDown(pointer(250, 250));
controller.onPointerMove(pointer(450, 450));
controller.onPointerUp(pointer(450, 450));
controller.broadcastMove();
assert.equal(sent.length, count, "player cannot move or broadcast shared Popout");
assert.equal(last.sessionId, "p1");
// Reject player-originated socket updates; accept the GM's active show only.
const former = position.left;
receiveSocket({type: "popout-move", sessionId: "p1", userId: "player", x: 0, y: 0, sequence: 100});
assert.equal(position.left, former);
const playerApp = {...app, options: {interactionId: "p2"}};
const playerController = new PopoutPresentationController(playerApp);
PopoutPresentationController.instances.set("p2", playerController);
game.userId = "player";
receiveSocket({type: "popout-move", sessionId: "p2", userId: "otherGM", x: 0.5, y: 0.5, sequence: 5});
assert.equal(position.left, 0.5 * innerWidth - position.width / 2, "position moved by another GM, on the player's display");
let closes = 0;
playerApp.close = async () => {closes++;playerController.broadcastClose();};
receiveSocket({type: "popout-dismiss", sessionId: "p2", userId: "otherGM"});
await Promise.resolve();
assert.equal(closes, 1, "global dismissal closes the received popup");
assert.equal(sent.length, count, "receiver does not broadcast dismissal back");
console.log("Popout 2D geometry, GM drag/zoom, ordered socket updates, local minimize and actor portrait selection passed.");

const early = {type:"popout-move",sessionId:"loading",userId:"otherGM",x:0.2,y:0.5,sequence:8};
receiveSocket(early);
receiveSocket({...early,x:0.6,sequence:7});
receiveSocket({...early,scale:999,sequence:9});
assert.equal(PopoutPresentationController.pendingMoves.get("loading").sequence,8);
receiveSocket({...early,sequence:10});
assert.equal(PopoutPresentationController.pendingMoves.get("loading").sequence,10);
receiveSocket({...early,type:"popout-dismiss"});
receiveSocket({...early,sequence:11});
assert.equal(PopoutPresentationController.pendingMoves.has("loading"),false);
