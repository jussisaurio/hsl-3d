import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { below, cityWaits, missingSheets, rehearseCity } from "../presentation/underground.js";

test("the streets wait for a ride, never for somebody on foot", () => {
  below.portal = Infinity;
  below.walk(true);
  assert(below.deep && !cityWaits());
  // The ride says every picture that nobody is aboard.
  below.deep = false;
  assert(below.deep);
  below.walk(false);
  assert(!below.deep);
  below.deep = true;
  assert(cityWaits());
  below.portal = 300;
  assert(!cityWaits());
  below.deep = false;
});

test("the crowd is drawn below ground only for somebody on foot", () => {
  const figure = {}, hall = {}, train = {};
  below.people(figure);
  below.add(hall);
  below.deep = true;
  below.show([train]);
  assert.deepEqual(below.scene.children, [hall, train]);
  below.deep = false;
  below.walk(true);
  assert.deepEqual(below.scene.children, [hall, figure]);
  below.walk(false);
  below.remove(hall);
});

test("the city's sheets go to the card in shares before it is rehearsed", () => {
  const camera = new T.PerspectiveCamera(), scene = new T.Scene(), sheet = () => {
    const map = new T.Texture({ width: 1, height: 1 });
    map.needsUpdate = true;
    return map;
  };
  const put = (map, z) => {
    const mesh = new T.Mesh(new T.BoxGeometry(), new T.MeshBasicMaterial({ map }));
    mesh.position.z = z;
    mesh.updateMatrixWorld();
    scene.add(mesh);
  };
  const ahead = [sheet(), sheet(), sheet()], behind = sheet();
  ahead.forEach((map) => put(map, -5));
  put(behind, 5);
  const has = new Map(), log = [];
  const renderer = {
    properties: { get: (map) => ({ __version: has.get(map) }) },
    // Each takes longer than one picture may give.
    initTexture(map) { has.set(map, map.version); log.push("sheet"); for (const until = performance.now() + 5; performance.now() < until;); },
    render: () => log.push("draw"), getRenderTarget: () => null, setRenderTarget() {},
  };
  assert.deepEqual(new Set(missingSheets(renderer, [scene], camera)), new Set(ahead));
  below.portal = 400;
  for (let k = 0; k < 3; k++) {
    rehearseCity(renderer, [scene], camera);
    assert.equal(log.length, k + 1, "one sheet in a picture");
  }
  for (let k = 0; k < 8; k++) rehearseCity(renderer, [scene], camera);
  assert.deepEqual(log, ["sheet", "sheet", "sheet", "draw"]);
  assert.ok(!has.has(behind));
  below.portal = Infinity;
});
