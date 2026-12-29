import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { Scene } from "three";
import { monuments, monumentsIn, modelled, outlined, plainWall, replaced } from "../domain/monuments.js";
import { monumentForms, monumentTile } from "../monument-meshes.js";
import { readForm } from "../presentation/landmark-files.js";
import { farRange } from "../monument-draw.js";
import { stationTile } from "../domain/grid.js";
import { stationSites } from "../domain/landmarks.js";
import { sampleTile } from "../surface.js";

const grid = sampleTile(0, 0, () => 5);
let finishes;
const built = monuments.map((site) => {
  const result = monumentTile([site], grid, finishes);
  finishes = result.finishes;
  return { site, ...result };
});

test("every monument is found through its own tile", () => {
  for (const site of monuments) assert(monumentsIn(site.tile).includes(site));
  assert.deepEqual(monumentsIn("0-0"), []);
});

for (const { site, mesh } of built) test(site.id + " is one valid mesh with a coarse range", () => {
  const { position, normal, finish } = mesh.attributes, count = finish.array.length / 4;
  assert(position.array.every(Number.isFinite));
  assert.equal(position.array.length, count * 3);
  assert(mesh.index.every((i) => i < count));
  const [{ far, near, coarse }] = mesh.parts;
  assert(coarse > 0 && coarse % 3 === 0 && coarse <= near[1]);
  // The cathedral carries its apostles and capitals.
  assert(near[1] / 3 < (site.id === "helsinki-cathedral" ? 120000 : 50000), near[1] / 3 + " triangles");
  assert(far[1] % 3 === 0 && far[1] / 3 < (site.id === "helsinki-cathedral" ? 21000 : 15500) && far[1] < near[1] * 0.75, far[1] / 3 + " distant triangles");
  let blind = 0;
  for (let i = 0; i < count; i++)
    blind += !(Math.abs(Math.hypot(normal.array[i * 4], normal.array[i * 4 + 1], normal.array[i * 4 + 2]) - 127) < 2);
  // 18 of the 129,714 points of the cathedral have no normal.
  assert(blind <= (site.id === "helsinki-cathedral" ? 18 : 0), blind + " points without a normal");
});

test("a landmark loses triangles only while its surface stays within a part of a pixel", () => {
  for (const { site, mesh } of built) {
    const [part] = mesh.parts, lists = [part.far, ...part.stages.map(({ range }) => range), part.near];
    // The stages lie one after the other and fill the index.
    lists.reduce((at, [start, size]) => { assert.equal(start, at, site.id); return at + size; }, 0);
    assert.equal(lists.reduce((sum, [, size]) => sum + size, 0), mesh.index.length);
    assert(lists.slice(0, -2).every(([, size], i) => size > 0 && lists[i + 1][1] <= size && lists[i + 1][1] > 0), site.id);
    const [near, , , last] = part.stages;
    assert.equal(farRange(part, 1, .5), part.far);
    assert.equal(farRange(part, 2 * near.off, .5), near.range);
    assert.equal(farRange(part, near.off, 1), near.range);
    assert.equal(farRange(part, 50, .5), last.range);
  }
});

test("monuments share one palette", () => {
  // The palette only grows, so the last snapshot serves every earlier mesh.
  const { palette } = built.at(-1).finishes;
  for (const { mesh, finishes: { palette: own } } of built) {
    const ids = mesh.attributes.finish.array;
    for (let i = 0; i < ids.length; i += 4) for (let k = 0; k < 4; k++)
      assert.equal(palette[ids[i] * 4 + k], own[ids[i] * 4 + k]);
  }
});

test("floodlights reach the walls and leave shade", () => {
  for (const { site, mesh } of built) {
    const flood = mesh.attributes.finish.array.filter((_, i) => i % 4 === 2);
    assert(flood.some((v) => v > 90) && flood.some((v) => v < 10), site.id);
  }
});

test("plain walls cover landmark leftovers and spare the houses beside them", () => {
  assert(plainWall(-683, -1450, 28));
  assert(plainWall(-300, 240, 7));
  assert.equal(plainWall(-300, 240, 18), undefined);
  assert.equal(plainWall(731, 437, 10), undefined);
});

test("a tile joins its monuments without moving them", () => {
  const sites = monuments.filter(({ tile }) => tile === monuments[0].tile), { mesh } = monumentTile(sites, grid);
  assert.equal(mesh.parts.length, sites.length);
  const point = (m, i) => {
    const [x, y, z] = m.attributes.position.array.slice(m.index[i] * 3, m.index[i] * 3 + 3), c = Math.cos(m.yaw), s = Math.sin(m.yaw);
    return [m.x + c * x + s * z, y, m.z + c * z - s * x];
  };
  for (const [k, { near, far }] of mesh.parts.entries()) {
    const own = built.find(({ site }) => site.id === sites[k].id).mesh;
    for (const [at, from] of [[near, own.parts[0].near], [far, own.parts[0].far]]) {
      assert.equal(at[1], from[1]);
      for (let i = 0; i < at[1]; i += 997) point(mesh, at[0] + i).forEach((v, d) =>
        assert(Math.abs(v - point(own, from[0] + i)[d]) < 0.01));
    }
  }
});

test("map parts give way only where a model includes them", () => {
  const { survey: { x, z }, tile } = monuments.find(({ id }) => id === "oodi");
  const at = (u, w) => ({ x: x + u + 1216 * Math.ceil(-x / 1216), y: z + w });
  assert(modelled(tile, [at(-20, 0), at(-10, 40)]));
  assert(!modelled(tile, [at(-20, 0), at(60, 40)]));
  assert(!modelled("0-0", [at(-20, 0)]));
  // Nor do balconies, chimneys or skylights of ordinary houses join it.
  assert(replaced(x, z) && plainWall(x - 14, z + 30, 15));
  assert(!replaced(x + 40, z) && !plainWall(x + 40, z, 25));
  assert(!replaced(1158.5, 643.9));
});

// The page with the shipped files, and a worker that answers when the test says so.
const [outlineSites, material] = [outlined.map(({ id }) => id).join(), () => ({ uniforms: { landmarkFinishes: { value: { image: { data: new Float32Array(1024) } } } } })];
async function onStage(play, answers = (path) => new Response(readFileSync("public" + path))) {
  const { gatherMonuments } = await import("../monuments.js");
  const real = { fetch: globalThis.fetch, Worker: globalThis.Worker, requestAnimationFrame: globalThis.requestAnimationFrame };
  let idle = false;
  const fetched = [], waiting = [], scene = new Scene(), rest = () => new Promise((done) => setTimeout(done, 1));
  globalThis.requestAnimationFrame = (frame) => setTimeout(() => frame(performance.now()), 0);
  globalThis.fetch = async (path) => { fetched.push(path); return answers(path); };
  globalThis.Worker = class {
    postMessage({ bytes, finishes }) { waiting.push(() => this.onmessage({ data: readForm(gunzipSync(Buffer.from(bytes)), finishes) })); }
    addEventListener() {}
    removeEventListener() {}
    // The queue is empty.
    terminate() { idle = true; }
  };
  const names = () => scene.children.map(({ name }) => name).filter((name) => name !== outlineSites);
  // Lets the worker answer once, and waits until that model stands or was dropped.
  const answer = async () => {
    while (!waiting.length) await rest();
    idle = false;
    waiting.shift()();
    // Then the next one comes, or the worker goes.
    while (!idle && !waiting.length) await rest();
  };
  try {
    const gather = gatherMonuments(scene, material());
    while (!scene.children.length) await rest();
    await play({ gather, scene, fetched, waiting, names, answer, rest });
  } finally {
    Object.assign(globalThis, real);
  }
}
const on = (...keys) => new Map(keys.map((key) => [key, 1])), join = (...ids) => ids.join();
const rest = join("uspenski", "skywheel", "national-theatre", "ateneum"), dressing = join("market-hall", "palace", "city-hall"), early = join(...stationSites.map(({ id }) => id));

test("a tile arriving while a model is placed fetches no file twice, and one that leaves is dropped", () => onStage(async ({ gather, fetched, waiting, names, answer }) => {
  const tiles = ["9326-4742", "9326-4741"], ids = (tile) => join(...monumentsIn(tile).map(({ id }) => id));
  gather(on(tiles[0]));
  // The light of the city waits for the last of them.
  assert(gather.coming());
  const first = answer();
  gather(on(...tiles));
  await first;
  assert(gather.coming());
  await answer();
  assert(!gather.coming());
  assert.equal(new Set(fetched).size, fetched.length);
  assert.deepEqual(names(), tiles.map(ids));
  gather(on(tiles[1]));
  assert.deepEqual(names(), [ids(tiles[1])]);
  // The cathedral comes on its own. It also returns if its tile left and came
  // back while the rest was still on its way.
  gather(on(stationTile));
  await answer();
  assert.deepEqual(names(), [early]);
  gather(on());
  assert.deepEqual(names(), []);
  gather(on(stationTile));
  for (let n = 0; n < 3; n++) await answer();
  assert.deepEqual(names().sort(), [early, rest, dressing].sort());
  assert(!waiting.length && !gather.coming());
}));

test("the cathedral and the clock tower go up in one piece of bearable size", () => {
  const { mesh } = monumentTile(stationSites, grid);
  assert(mesh.clock, "the hands of the clock move");
  const bytes = Object.values(mesh.attributes).reduce((sum, { array }) => sum + array.byteLength, mesh.index.byteLength);
  assert(bytes < 5.8e6, bytes + " bytes");
});

test("the light copies and the full forms together say the same as the whole model", () => {
  const sites = monuments.filter(({ tile }) => tile === monuments.find(({ id }) => id === "oodi").tile), { mesh } = monumentTile(sites, grid);
  const { light, full } = monumentForms(sites, grid, undefined, ["oodi", "kiasma"]);
  const size = (m) => Object.values(m.attributes).reduce((sum, { array }) => sum + array.byteLength, m.index.byteLength);
  assert(size(light) < 0.45 * size(mesh), size(light) + " of " + size(mesh));
  const corner = (m, i) => Object.values(m.attributes).flatMap(({ array, itemSize }) => [...array.slice(m.index[i] * itemSize, (m.index[i] + 1) * itemSize)]);
  for (const [k, { far, stages }] of mesh.parts.entries()) for (const [start, count] of [far, ...stages.map(({ range }) => range)])
    for (let i = 0; i < count; i += 331) assert.deepEqual(corner(light, start + i), corner(mesh, start + i), sites[k].id);
  assert.deepEqual(full.map(({ parts }) => parts[0].site), ["oodi", "kiasma"]);
  for (const one of full) {
    const [{ site, near, coarse }] = one.parts, own = built.find((b) => b.site.id === site).mesh, [whole] = own.parts;
    assert.deepEqual([near, coarse], [[0, whole.near[1]], whole.coarse]);
    assert.equal(one.index.length, near[1]);
    for (let i = 0; i < near[1]; i += 997) assert.deepEqual(corner(one, i).slice(0, 3), corner(own, whole.near[0] + i).slice(0, 3));
  }
  assert.equal(monumentForms([sites[0]], grid, undefined, [sites[0].id], false).light, null);
});

test("a full form comes when the eye is near, once, and goes when it has been away for a while", () => onStage(async ({ gather, fetched, names, answer }) => {
  const site = monuments.find(({ id }) => id === "uspenski"), { x, z } = site.survey, asked = () => fetched.filter((path) => path === "/monuments/uspenski.bin").length;
  gather.approach({ x, y: 2300, z }, 0);
  gather(on(site.tile));
  for (let n = 0; n < 3; n++) await answer();
  // From above nothing but light copies.
  const above = names();
  assert.deepEqual([...above].sort(), [early, rest, dressing].sort());
  gather.approach({ x, y: 1500, z }, 1000);
  assert(!asked());
  gather.approach({ x: x + 5, y: 600, z }, 2000);
  gather.approach({ x: x + 5, y: 590, z }, 2016);
  // On its way down the eye comes near others too.
  while (!names().includes("uspenski")) await answer();
  assert.equal(names().filter((name) => name === "uspenski").length, 1);
  assert.equal(asked(), 1);
  const now = performance.now();
  gather.approach({ x, y: 2300, z }, now + 5000);
  assert(names().includes("uspenski"), "it stays for a moment");
  gather.approach({ x, y: 2300, z }, now + 60000);
  assert.deepEqual(names(), above);
}));

test("a full form is not held where only the light copy is drawn, unless the eye is on its way", () => onStage(async ({ gather, fetched, answer }) => {
  const { tile, survey: { x, z } } = monuments.find(({ id }) => id === "uspenski"), asked = () => fetched.includes("/monuments/uspenski.bin");
  gather(on(tile));
  for (let n = 0; n < 3; n++) await answer();
  const at = (y, now) => gather.approach({ x, y, z }, now);
  at(600, 0); at(600, 16);
  assert(!asked(), "it stands still at 600 m");
  at(620, 32);
  assert(!asked(), "it goes away");
  at(30000, 48); at(700, 64);
  assert(!asked(), "it was set down there");
  at(696, 80);
  assert(asked(), "250 m a second towards it");
  // What is on its way must not reach the next test.
  gather(on());
  await answer();
}));

test("a flight has the full forms of its goal fetched from the start, until it is over", () => onStage(async ({ gather, fetched, answer }) => {
  const { tile, survey: { x, z } } = monuments.find(({ id }) => id === "uspenski"), asked = () => fetched.includes("/monuments/uspenski.bin");
  gather(on(tile));
  for (let n = 0; n < 3; n++) await answer();
  gather.approach({ x, y: 900, z }, 0);
  gather.heads({ x: x + 60, y: 20, z }, 0);
  gather.approach({ x, y: 900, z }, 6000);
  assert(!asked(), "the goal has lapsed");
  gather.heads({ x: x + 60, y: 20, z }, 6000);
  gather.approach({ x, y: 900, z }, 6016);
  assert(asked(), "it is fetched while the eye is still far away");
  gather(on());
  await answer();
}));

test("what is nearest comes first, also a full form before the light copies of far blocks", () => onStage(async ({ gather, fetched, answer }) => {
  const { tile, survey: { x, z } } = monuments.find(({ id }) => id === "uspenski"), all = [...new Set(monuments.map((one) => one.tile))];
  gather(on(tile));
  for (let n = 0; n < 3; n++) await answer();
  gather.approach({ x, y: 900, z }, 0);
  const before = fetched.length;
  // One is under way already when the flight begins, the rest is put in order.
  gather(on(...all));
  gather.heads({ x: x + 60, y: 20, z }, 16);
  gather.approach({ x, y: 900, z }, 16);
  await answer();
  await answer();
  const asked = fetched.slice(before), place = asked.indexOf("/monuments/uspenski.bin");
  assert(place >= 0 && place <= 2, asked.join(" "));
  gather(on());
  await answer();
}));

test("a block without its surveyed houses has its landmarks, but not what dresses those houses", () => onStage(async ({ gather, names, answer }) => {
  gather(new Map([[stationTile, 0]]));
  await answer();
  await answer();
  assert.deepEqual(names(), [early, rest]);
  // The houses come.
  gather(new Map([[stationTile, 2]]));
  await answer();
  assert.deepEqual(names(), [early, rest, dressing]);
  // And go, while the block stands.
  gather(new Map([[stationTile, 0]]));
  assert.deepEqual(names(), [early, rest]);
}));

test("a landmark whose file did not arrive is asked for again, and holds up nothing", () => {
  let broken = true;
  return onStage(async ({ gather, fetched, names, answer, rest: pause }) => {
    const warn = console.warn, file = "/monuments/9326-4742-1.bin", tries = () => fetched.filter((path) => path === file).length;
    console.warn = () => {};
    try {
      gather(on("9326-4742", "9326-4740"));
      await answer();
      while (gather.coming()) await pause();
      assert.deepEqual(names(), ["stadium-tower"]);
      const away = { x: 0, y: 5000, z: 0 };
      gather.approach(away);
      assert.equal(tries(), 1);
      broken = false;
      gather.approach(away, performance.now() + 60000);
      await answer();
      assert.equal(tries(), 2);
      assert.equal(names().length, 2);
    } finally {
      console.warn = warn;
    }
  }, (path) => broken && path === "/monuments/9326-4742-1.bin" ? new Response("", { status: 503 }) : new Response(readFileSync("public" + path)));
});

test("landmark clearing skips remote clusters and keeps the partial last one, in either loading order", async () => {
  const { BufferGeometry, BufferAttribute } = await import("three");
  const { claimSurvey, stand, leave } = await import("../landmarks.js");
  const { surveyBounds, surveyClusterIndices } = await import("../survey-bounds.js");
  const site = monuments.find(({ clearing }) => clearing.length === 1 && !clearing[0][4]);
  const { x, z, yaw } = site.survey, [west, east, north, south] = site.clearing[0];
  const u = (west + east) / 2, v = (north + south) / 2;
  const cx = x + Math.cos(yaw) * u + Math.sin(yaw) * v, cz = z - Math.sin(yaw) * u + Math.cos(yaw) * v;
  const points = [];
  for (let i = 0; i < surveyClusterIndices; i += 3) points.push(cx + 500, 0, cz, cx + 501, 0, cz, cx + 500, 1, cz);
  points.push(cx, 0, cz, cx + .01, 0, cz, cx, 1, cz);
  for (const early of [false, true]) {
    const geometry = new BufferGeometry();
    const xyz = Float32Array.from(points), index = Uint16Array.from({ length: xyz.length / 3 }, (_, i) => i);
    geometry.setAttribute("position", new BufferAttribute(xyz, 3));
    geometry.setIndex(new BufferAttribute(index, 1));
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    try {
      if (early) stand([site]);
      claimSurvey(geometry, undefined, surveyBounds(xyz, 3, index));
      if (!early) stand([site]);
      assert.deepEqual([...index], Array.from(index, (_, i) => Math.min(i, surveyClusterIndices)));
    } finally { geometry.dispose(); leave([site]); }
  }
});
