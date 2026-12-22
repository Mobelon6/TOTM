import assert from "node:assert/strict";

globalThis.foundry = {applications: {api: {ApplicationV2: class {}, HandlebarsApplicationMixin: Class => Class}}};
globalThis.Hooks = {once() {}};
const {normalizeSettings, portraitPosition, choosePortraitCenter, outlineCanvasMetrics, outlinePassAlpha, shouldClosePortrait, PortraitLayer} = await import("../scripts/portrait-mode.mjs");
const {validateToken, constrainToken, ImageTokenController} = await import("../scripts/image-tokens.mjs");

let positionCases = 0;
for (const width of [800, 1440, 2560]) {
  for (const aspect of [0.35, 0.5, 1, 2]) {
    for (const random of [0, 0.5, 1]) {
      const position = portraitPosition({}, aspect, random, {width, height: 900});
      assert.ok(position.x - position.width / 2 >= width * 0.3 - 1e-6);
      assert.ok(position.x + position.width / 2 <= width * 0.7 + 1e-6);
      assert.ok(position.height <= 603.00001);
      positionCases++;
    }
  }
}
assert.equal(normalizeSettings({height: 90, bottom: 60}).height, 40);
assert.equal(normalizeSettings({fadeStart: 99, fadeEnd: 1}).fadeEnd, 100);
assert.equal(normalizeSettings({height: "broken"}).height, 67);
assert.equal(normalizeSettings({}).outlineInnerTransparency, 5);
assert.equal(normalizeSettings({}).outlineOpacity, undefined);
assert.equal(normalizeSettings({}).outlineSpread, 36);
assert.equal(normalizeSettings({}).backgroundOpacity, undefined);
assert.deepEqual(
  outlineCanvasMetrics({width: 200, height: 300, spread: 36, devicePixelRatio: 2}),
  {ratio: 2, padding: 36, cssWidth: 272, cssHeight: 372, pixelWidth: 544, pixelHeight: 744}
);
const passAlpha = outlinePassAlpha(5, 6);
const resultingInnerOpacity = 1 - Math.pow(1 - passAlpha * 0.5, 6);
assert.ok(Math.abs(resultingInnerOpacity - 0.95) < 1e-12);
assert.equal(PortraitLayer.MEDIA_FLAG_KEY, "media");
assert.equal(PortraitLayer.prototype instanceof foundry.applications.api.ApplicationV2, false);
assert.equal(shouldClosePortrait("portrait-dismiss", true), true, "dismiss-all closes for GM");
assert.equal(shouldClosePortrait("portrait-dismiss", false), true, "dismiss-all closes for player");
assert.equal(shouldClosePortrait("portrait-dismiss-players", true), false, "players-only dismiss stays open for GM");
assert.equal(shouldClosePortrait("portrait-dismiss-players", false), true, "players-only dismiss closes for player");
assert.equal(shouldClosePortrait("portrait-move", false), false, "unrelated portrait messages do not close");
const freeCenter = choosePortraitCenter({
  viewportWidth: 1000, width: 200, margin: 10,
  occupied: [{left: 100, right: 300}, {left: 400, right: 600}], random: 0.25
});
assert.ok(freeCenter >= 712 && freeCenter <= 800, "new portrait uses a genuinely free interval");
const crowdedCenter = choosePortraitCenter({
  viewportWidth: 1000, width: 400, margin: 30,
  occupied: [{left: 250, right: 750}], random: 0.5
});
assert.ok(crowdedCenter >= 500 && crowdedCenter <= 500, "crowded fallback remains inside configured bounds");

const token = {
  id: "one", uuid: "Actor.1", src: "art/actor.png", x: 0.5, y: 0.5, size: 0.15,
  deleted: false, version: {counter: 2, userId: "gm"}
};
assert.ok(validateToken(token));
assert.ok(!validateToken({...token, x: Number.NaN}));
assert.ok(!validateToken({...token, src: "javascript:alert(1)"}));
assert.ok(!validateToken({...token, version: {counter: -1, userId: "gm"}}));
assert.deepEqual(
  constrainToken({...token, x: 0, y: 1}, 1000, 600),
  {...token, x: 0.045, y: 0.925}
);

globalThis.game = {
  userId: "local",
  user: {isGM: true, color: "#ffffff"},
  users: {get: id => ["gm", "player", "local"].includes(id) ? {id, isGM: id === "gm" || id === "local"} : null},
  socket: {emit() {}}
};
globalThis.innerWidth = 1000;
globalThis.innerHeight = 800;
globalThis.requestAnimationFrame = callback => { callback(); return 1; };

const portraitMessages = [];
game.socket.emit = (channel, payload) => portraitMessages.push({channel, payload});
const controlPortrait = Object.assign(Object.create(PortraitLayer.prototype), {
  options: {interactionId: "portrait-test"}
});
let localPortraitCloses = 0;
controlPortrait.close = async () => { localPortraitCloses += 1; };
await controlPortrait.dismissPlayers();
assert.equal(portraitMessages.at(-1).payload.type, "portrait-dismiss-players", "crossed-users sends players-only dismiss");
assert.equal(localPortraitCloses, 0, "players-only dismiss keeps GM portrait open");
await controlPortrait.dismiss();
assert.equal(portraitMessages.at(-1).payload.type, "portrait-dismiss", "GM X sends dismiss-all");
assert.equal(localPortraitCloses, 1, "dismiss-all also closes GM portrait locally");
const messageCountBeforePlayerAttempt = portraitMessages.length;
game.user.isGM = false;
await controlPortrait.dismissPlayers();
await controlPortrait.dismiss();
assert.equal(portraitMessages.length, messageCountBeforePlayerAttempt, "players cannot broadcast portrait dismissals");
game.user.isGM = true;
game.socket.emit = () => {};
const receiver = Object.assign(Object.create(ImageTokenController.prototype), {
  records: new Map([[token.id, token]]),
  objects: new Map([[token.id, {record: token, update(record) { this.record = record; }}]]), clock: 2,
  destroyed: false, paintRequested: false, selected: null,
  requestPaint() {}, emit() {}
});
receiver.receive({action: "upsert", userId: "player", record: {...token, x: 0.7, version: {counter: 3, userId: "player"}}});
assert.equal(receiver.records.get("one").x, 0.7, "player movement is accepted");
receiver.receive({action: "upsert", userId: "gm", record: {...token, x: 0.1, version: {counter: 2, userId: "gm"}}});
assert.equal(receiver.records.get("one").x, 0.7, "stale movement is rejected");
receiver.receive({action: "upsert", userId: "gm", record: {...token, x: 0.2, version: {counter: 4, userId: "player"}}});
assert.equal(receiver.records.get("one").x, 0.7, "forged author is rejected");
receiver.receive({action: "delete", userId: "gm", record: {...token, deleted: true, version: {counter: 5, userId: "gm"}}});
assert.equal(receiver.records.get("one").deleted, true);

const moved = [];
const movableRecord = {...token, x: 0.4, y: 0.4, version: {counter: 1, userId: "gm"}};
const movableObject = {
  record: movableRecord,
  contains() { return true; },
  update(record) { this.record = record; }
};
const mover = Object.assign(Object.create(ImageTokenController.prototype), {
  parent: {active: true}, selected: null, drag: null,
  canvas: {
    getBoundingClientRect: () => ({left: 0, top: 0, width: 1000, height: 500}),
    focus() {}, setPointerCapture() {}
  },
  records: new Map([["one", movableRecord]]), objects: new Map([["one", movableObject]]),
  lastBroadcast: performance.now(), requestPaint() {},
  localRecord(record) { moved.push(record); return record; }
});
game.userId = "player";
const event = (x, y) => ({button: 0, pointerId: 7, clientX: x, clientY: y, preventDefault() {}, stopPropagation() {}});
mover.pointerDown(event(400, 200));
assert.equal(mover.drag.id, "one", "player can select and begin dragging");
mover.pointerMove(event(700, 350));
assert.equal(mover.records.get("one").x, 0.7);
assert.equal(mover.records.get("one").y, 0.7);
mover.pointerUp(event(700, 350));
assert.equal(moved.at(-1).x, 0.7, "player movement is committed");

const portraitMoves = [];
game.socket.emit = (_channel, message) => portraitMoves.push(message);
const portrait = Object.assign(Object.create(PortraitLayer.prototype), {
  options: {portraitSettings: normalizeSettings(), interactionId: "portrait-one"}, centerRatio: 0.4,
  _drag: null, _moveSequence: 0, _lastMoveSent: 0,
  element: {
    style: {}, classList: {add() {}, remove() {}},
    getBoundingClientRect: () => ({left: 300, width: 200})
  }
});
const dragEvent = (x, currentTarget = {setPointerCapture() {}}) => ({
  button: 0, pointerId: 9, clientX: x, currentTarget, preventDefault() {}, stopPropagation() {}
});
portrait.pointerDown(dragEvent(450));
portrait.pointerMove(dragEvent(700));
assert.equal(portrait.centerRatio, 0.6, "GM drag is horizontal and clamped by the configured margins");
portrait.pointerUp(dragEvent(700));
assert.equal(portraitMoves.at(-1).type, "portrait-move");
game.user.isGM = false;
portrait._drag = null;
portrait.pointerDown(dragEvent(500));
assert.equal(portrait._drag, null, "player cannot drag a Portrait presentation");

console.log(`${positionCases} portrait position cases and 35 outline, placement, drag, overlay-token and multi-user assertions passed.`);
