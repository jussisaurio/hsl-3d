// One of the quick checks: npm run test:contracts
import { train } from "../domain/train.js";
import { clipSurvey } from "../survey-view.js";
import { platformSpan } from "../platform-profile.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { alignTrain, stationTracks } from "../station.js";
const tile = new VectorTile(
  new PbfReader(readFileSync("public/tiles/9327-4742.pbf")),
);
const tracks = stationTracks(tile.layers.transportation, 1216);
assert.equal(tracks.length, 19);
// Observed stationary Z report at 60.171591 N, 24.941793 E.
const z = { mode: "train", x: 156.51444, z: 302.11429, angle: 198 };
const track = alignTrain(z, tracks);
assert.ok(z.angle > 176 && z.angle < 178);
// The original fix was past the buffer on track 5. Check the nose,
// since the carriage centre moves sideways on this inclined track.
assert.equal(track.platform, 5);
assert.equal(track.stop.id, 6585929465);
assert.ok(Math.abs(z.x + (track.ux * train.length) / 2 - 156.5) < 0.1);
assert.ok(Math.abs(z.z + (track.uz * train.length) / 2 - 294.59) < 0.02);
for (const t of tracks) {
  for (const angle of [0, 198]) {
    const v = { mode: "train", x: t.x, z: t.z, angle };
    assert.equal(alignTrain(v, tracks), t);
    for (const end of [-train.length / 2, train.length / 2]) {
      const x = v.x + end * Math.sin((v.angle * Math.PI) / 180);
      const y = v.z - end * Math.cos((v.angle * Math.PI) / 180);
      assert.ok(y < t.z && y > 0);
      assert.ok(Math.abs((x - t.x) * t.uz - (y - t.z) * t.ux) < 1e-5);
    }
  }
}
assert.equal(alignTrain({ ...z, mode: "tram" }, tracks), undefined);
assert.equal(alignTrain({ ...z, z: -400 }, tracks), undefined);

const faces = JSON.parse(readFileSync("central-platforms.json"));
assert.equal(Object.keys(faces).length, 19);
const ordered = tracks.toSorted((a,b)=>a.platform-b.platform);
for (const [i, t] of ordered.entries()) {
  const face = faces[i + 1];
  assert.deepEqual(face[0], face.at(-1));
  for (let z = 1; z < t.z - 6; z += 4) {
    const span = platformSpan(face, z, t, i % 2 === 0);
    assert.ok(span);
    const x = t.x + ((z - t.z) * t.ux) / t.uz;
    const gap = i % 2 ? span[0] - x : x - span[1];
    assert.ok(
      gap > 1.7 && gap < 2.6,
      "platform " + (i + 1) + " at " + z + " gap " + gap,
    );
  }
}
console.log("Verified Z, alignment and clearance for 19 platforms");

// Independently project the OSM points, then hit both buffer pads with
// rays along the rails. Test the west wall before and after each LOD cut.
import * as T from "three";
import { loadTerrain, heightAt } from "../terrain.js";
import { openWestHall, excludeOfficeWindows } from "../west-hall.js";
import { trackEnds } from "../track-ends.js";
const original = globalThis.fetch;
globalThis.fetch = async (p) => new Response(readFileSync("public" + p));
await loadTerrain();
globalThis.fetch = original;
const raw = JSON.parse(readFileSync("public/central-buffers.json"));
assert.deepEqual(raw, JSON.parse(readFileSync("central-buffers.json")));
assert.equal(new Set(raw.map((n) => n[0])).size, 19);
const ends = trackEnds(tracks, { value: null });
assert(ends.geometry.attributes.position.array.every(Number.isFinite));
assert(ends.geometry.attributes.position.count / 3 < 25000);
for (const [i, t] of ordered.entries()) {
  const [id, x, z] = raw.find(([node])=>node===t.stop.id);
  assert.equal(t.stop.id, id);
  assert(Math.hypot(x - t.stop.x, z - t.stop.z) < 0.35);
  assert(t.stop.tail > 22 && t.stop.tail < 27.2);
  for (const angle of [0, 180]) {
    const v = { mode: "train", x, z, angle };
    assert.equal(alignTrain(v, tracks), t);
    const gap =
      (t.stop.x - v.x) * t.ux + (t.stop.z - v.z) * t.uz - train.length / 2;
    assert(Math.abs(gap - 1) < 0.001);
  }
  for (const side of [-0.762, 0.762]) {
    const eye = new T.Vector3(
      t.stop.x + side * t.uz - 5 * t.ux,
      heightAt(x, z) + 1.1,
      t.stop.z - side * t.ux - 5 * t.uz,
    );
    const [hit] = new T.Raycaster(
      eye,
      new T.Vector3(t.ux, 0, t.uz),
    ).intersectObject(ends);
    assert(Math.abs(hit.distance - 5) < 0.001, "pad " + (i + 1));
  }
}
for (const file of ["9327-4742-3", "detail/17-74616-37937"]) {
  const buf = readFileSync("public/city/" + file + ".bin");
  const a = new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4);
  const geometry = new T.BufferGeometry();
  geometry.setAttribute(
    "position",
    new T.InterleavedBufferAttribute(new T.InterleavedBuffer(a, 5), 3, 0),
  );
  const wall = new T.Mesh(
    geometry,
    new T.MeshBasicMaterial({ side: T.DoubleSide }),
  );
  const cast = (x, y) =>
    new T.Raycaster(
      new T.Vector3(x, y, 158),
      new T.Vector3(0, 0, 1),
      0,
      17,
    ).intersectObject(wall);
  for (const t of ordered.slice(11)) assert(cast(t.stop.x, 5).length);
  assert.equal(openWestHall(a), 4);
  assert.equal(openWestHall(a), 0);
  for (const t of ordered.slice(11)) {
    assert.equal(cast(t.stop.x, 5).length, 0);
    assert(cast(t.stop.x, 12).length);
  }
}
console.log(
  "Verified 38 pad locations, both travel directions and open track approaches across both mesh levels",
);

for (const [file, offset, removed] of [
  ["openings/17-74616-37937", 1, 5],
  ["night/9327-4742", 0, 2],
]) {
  const bytes = readFileSync("public/city/" + file + ".bin");
  const records = new Float32Array(
    bytes.buffer,
    bytes.byteOffset,
    bytes.byteLength / 4,
  );
  const clean = excludeOfficeWindows(records, offset);
  assert.equal(records.length - clean.length, 8 * removed);
  assert.equal(excludeOfficeWindows(clean, offset).length, clean.length);
}

import { section } from "../platform-profile.js";
import { crossAt, skew, wireSpans } from "../station-wire.js";
import { roofView } from "../cab-view.js";
const portals = [16, 80, 144].map((z) => ({
  z,
  l: section(faces[19], z)[0] + 2,
}));
let links = 0,
  supports = 0;
for (const t of tracks) {
  const wire = [],
    upper = [],
    drops = [];
  wireSpans(t, portals, heightAt, (a, b, w, kind) => {
    assert.ok(w > 0 && [...a, ...b].every(Number.isFinite));
    if (kind === "contact") {
      assert.ok(b[2] > a[2]);
      for (const [x, y, z] of [a, b]) {
        assert.ok(Math.abs((x - t.x) * t.uz - (z - t.z) * t.ux) < 1e-6);
        assert.ok(Math.abs(y - heightAt(x, z) - 5.83) < 1e-6);
      }
      if (wire.length) assert.deepEqual(wire.at(-1), a);
      wire.push(b);
    } else if (kind === "messenger") {
      if (upper.length) assert.deepEqual(upper.at(-1), a);
      upper.push(b);
    } else drops.push([a, b]);
  });
  assert.equal(wire.at(-1)[2], t.z);
  for (const [a, b] of drops) {
    // It hangs from the messenger down to the contact wire, which is one piece where it is straight.
    const i = wire.findIndex((p) => p[2] >= a[2]), to = wire[i], from = wire[i - 1] ?? [t.x - t.z * t.ux / t.uz, heightAt(t.x - t.z * t.ux / t.uz, 0) + 5.83, 0];
    const k = (a[2] - from[2]) / (to[2] - from[2]);
    assert.ok(Math.hypot(from[0] + (to[0] - from[0]) * k - a[0], from[1] + (to[1] - from[1]) * k - a[1]) <= .0101);
    assert.ok(upper.some((p) => p[2] === b[2] && p[1] === b[1]));
    assert.ok(b[1] - a[1] > 0.419 && b[1] - a[1] < 0.86);
    links++;
  }
  for (const p of portals) {
    const z = crossAt(t, p);
    if (z >= t.z) continue;
    const i = wire.findIndex((a) => Math.abs(a[2] - z) < 1e-6);
    assert.ok(i >= 0);
    assert.ok(Math.abs(upper.find((a) => a[2] === wire[i][2])[1] - wire[i][1] - 0.86) < 1e-6);
    assert.ok(Math.abs(wire[i][2] + skew * (wire[i][0] - p.l) - p.z) < 1e-6);
    supports++;
  }
}
assert.equal(supports, 56);
assert.equal(links, 425);
console.log("Wire droppers", links, "portal intersections", supports);
for (const angle of [0, 42, 90, 201, 313])
  for (const offset of [-1.4, 0, 1.4])
    for (const portrait of [true, false]) {
      const a = (-angle * Math.PI) / 180;
      const v = { angle, x: 36, z: 110, railOffsets: [0, offset, 0, 0] };
      const ground = (x, z) => 3 + 0.02 * x - 0.01 * z;
      const view = roofView(v, ground, portrait);
      const eye = new T.Vector3().setFromSphericalCoords(
        view.distance,
        Math.PI / 2 - view.pitch,
        view.yaw,
      );
      const depth = portrait ? 1.04 : 2.94;
      const local = eye.clone().applyAxisAngle(new T.Vector3(0, 1, 0), -a);
      assert.ok(
        Math.abs(local.x - 1.14 - (offset * depth) / (train.length / 4)) < 1e-6,
      );
      assert.ok(Math.abs(local.z + depth) < 1e-6);
      const axle = new T.Vector3(offset, 0, -train.length / 4).applyAxisAngle(
        new T.Vector3(0, 1, 0),
        a,
      );
      const rise = ground(v.x + axle.x, v.z + axle.z) - ground(v.x, v.z);
      assert.ok(
        Math.abs(eye.y - 5.365 - (rise * depth) / (train.length / 4)) < 1e-6,
      );
    }

import { stationMeshes } from "../station-meshes.js";
import outlines from "../central-platforms.json" with { type: "json" };
import { section as platformSection } from "../platform-profile.js";
import { sampleTile } from "../surface.js";
const transfers = [];
const sections = stationMeshes(
  tracks,
  sampleTile(0, 0, () => 4),
  transfers,
);
// Full worker transfer streams from the per-part Three.js constructors.
// Check both the synthetic fixture and the real terrain under the platforms.
function streamHash(buffers) {
  const hash = createHash("sha256");
  for (const buffer of buffers) hash.update(new Uint8Array(buffer));
  return hash.digest("hex");
}
// The last five hold the floor of the platforms.
assert.equal(streamHash(transfers.slice(0, -5)), "1933783bf671d43828459ecd36c699ae431cf49f827029feea59a3f87b0da78a");
const terrainTransfers = [];
stationMeshes(tracks, sampleTile(0, 0, heightAt), terrainTransfers);
assert.equal(streamHash(terrainTransfers.slice(0, -5)), "4322b40cc558702976412c6ba14afc4581b0108c65b7c1ea719c77a0ad404004");
// The last section is what opens for the hall: the window pane and the doors.
assert.equal(sections.length, 4);
const restored = structuredClone(sections, { transfer: transfers });
const roles = new Map([...restored].reverse().map(section => [section.role, section]));
assert.equal(roles.get("structure").index.length, 97410);
// Whoever steps onto a platform stands on its paving, 55 cm over the ground.
{
  const { layFloor, floorAt } = await import("../floor-grid.js"), { floor } = roles.get("structure");
  layFloor("test", floor);
  let on = 0;
  for (const points of Object.values(outlines)) for (let z = 20; z < 150; z += 10) {
    const span = platformSection(points, z);
    if (!span || span[1] - span[0] < 3) continue;
    on++;
    assert(Math.abs(floorAt((span[0] + span[1]) / 2, z, 0) - 4.55) < 1e-4, `platform at ${z}`);
  }
  assert(on > 50);
  layFloor("test");
}
assert.equal(roles.get("glazing").index.length, 1152);
assert.equal(roles.get("entrance").index.length, 116370);
assert.equal(roles.get("shut").index.length, 1395);
for (const [role, section] of roles) {
  assert.equal(section.translucent, role === "glazing");
  assert.equal(Boolean(section.boxes), !section.translucent);
  assert.equal(Boolean(section.detail), role === "entrance" || role === "shut");
}
// Full-precision pigment and UV streams captured before palette packing
// for the flat station fixture, in platform, canopy and entrance order.
import { createHash } from "node:crypto";
const surfaces = createHash("sha256");
let sectionBytes = 0;
for (const { index, attributes, radius, boxes, palette } of restored) {
  assert.equal(palette.length, 64 * 4);
  const ids = attributes.surfaceId.array;
  assert(ids instanceof Uint8Array && ids.every(id => id < 64));
  const expanded = new Float32Array(ids.length * 4);
  for (let i = 0; i < ids.length; i++) {
    const k = ids[i] * 4;
    expanded.set(palette.subarray(k, k + 4), i * 4);
  }
  surfaces.update(expanded);
  surfaces.update(Float32Array.from(attributes.uv.array));
  sectionBytes += palette.byteLength;
  const count = attributes.position.array.length / 3;
  assert.equal(index.BYTES_PER_ELEMENT, count <= 65535 ? 2 : 4);
  assert(index.every((v) => v < count));
  sectionBytes += index.byteLength + (boxes?.byteLength ?? 0);
  for (const attr of Object.values(attributes)) sectionBytes += attr.array.byteLength;
  assert.ok(radius > 0 && Number.isFinite(radius));
  for (const { array, itemSize } of Object.values(attributes)) {
    assert.equal(array.length / itemSize, attributes.position.array.length / 3);
    assert.ok(array.every(Number.isFinite));
  }
}
console.log(
  "Central Station mesh sections transferred",
  restored.map((s) => s.index.length / 3),
  sectionBytes, "bytes",
);
assert.equal(surfaces.digest("hex"), "620c0b5b6066e911d7c19934988930d53f537875ba8b784e4b1ef18e854df75d");
assert(sectionBytes < 6550000, "Excessive station geometry");

// Compare the new worker output to the original local constructors after
// transfer. The worker samples the Float32 tile instead of the NLS doubles.
import { stationExtras } from "../station-meshes.js";
import { packNormals } from "../packed-normals.js";
import { portals as entrancePortals } from "../domain/station-entrances.js";
import { entryGeometry } from "../entry-geometry.js";
const extraBuffers = [];
const extras = structuredClone(stationExtras(tracks, sampleTile(0,0,heightAt), extraBuffers), {transfer:extraBuffers});
for(const p of entrancePortals.toReversed()){
  for(const [role,g] of Object.entries(entryGeometry(p))){
    const section = extras.entries[p.code][role];
    assert(section.radius>0);
    // In the mesh of K the slabs for afar come first, then K itself, then the open stairs of O, Q and R.
    const stairs = p.code==="K"&&role==="solid", corners = g.attributes.position.count, from = stairs ? extras.entries.K.own.from : 0;
    if (stairs) assert.deepEqual(extras.entries.K.own, { from: 18, to: 18 + corners });
    assert.equal(section.attributes.paint.array.length/4>corners,stairs);
    for(const [key,attr] of Object.entries(g.attributes)){
      const want=key==="normal"?packNormals(attr.array):attr.array;
      const each=want.length/corners, got=section.attributes[key].array.subarray(from*each,from*each+want.length);
      assert(want.every((v,i)=>v===got[i]),`${p.code} ${role} ${key}`);
      assert(stairs||section.attributes[key].array.length===want.length);
    }
  }
}
const actual = extras.ends.attributes.position.array;
const expected = ends.geometry.attributes.position.array;
assert.equal(actual.length,expected.length);
let error=0;
for(let i=0;i<actual.length;i++)error=Math.max(error,Math.abs(actual[i]-expected[i]));
assert(error<.00001);
assert.deepEqual(extras.ends.attributes.finish.array,ends.geometry.attributes.finish.array);
console.log("Track end maximum error (m)",error);

// Check every omitted triangle against an independent forecourt camera.
{
  const eye = new T.PerspectiveCamera(45, 1.6, 1, 90000);
  eye.position.set(111.3, 6.28, 408.6);
  eye.lookAt(141, 4, 405);
  eye.updateMatrixWorld();
  const view = new T.Frustum().setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse)
  );
  const box = new T.Box3(), point = new T.Vector3();
  let skipped = 0;
  for (const { index, attributes, boxes } of restored.filter(section => !section.translucent)) {
    const g = new T.BufferGeometry(), mesh = new T.Mesh(g);
    const pos = attributes.position.array;
    g.setAttribute("position", new T.BufferAttribute(pos, 3));
    g.setIndex(new T.BufferAttribute(index, 1));
    let calls = 0;
    clipSurvey(mesh, boxes, () => calls++);
    mesh.onBeforeRender(null, null, eye);
    assert.equal(calls, 1);
    const ranges = [{ ...g.drawRange }];
    mesh.onAfterRender({ renderBufferDirect() { ranges.push({ ...g.drawRange }); } }, null, eye);
    assert.deepEqual(g.drawRange, { start: 0, count: Infinity });
    let cursor = 0;
    for (const { start, count } of [...ranges, { start: index.length, count: 0 }]) {
      assert(cursor <= start);
      for (; cursor < start; cursor += 3) {
        box.makeEmpty();
        for (let j = 0; j < 3; j++)
          box.expandByPoint(point.fromArray(pos, index[cursor + j] * 3));
        assert(!view.intersectsBox(box));
        skipped++;
      }
      cursor += count;
    }
  }
  const all = restored.reduce((n, { index, boxes }) => n + (boxes ? index.length / 3 : 0), 0);
  console.log("Offscreen station triangles", skipped, "of", all);
  assert(all - skipped < 44000);
}
