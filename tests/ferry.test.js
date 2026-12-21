import { Session } from "../application/session.js";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import * as T from "three";
import { ferry } from "../ferry.js";
import { deckView } from "../cab-view.js";
import { currentReport } from "../domain/service.js";
import {
  sampleFerry,
  sailing,
  wakeBend,
  ferryPose,
  mooredUntil,
} from "../simulation/ferry-motion.js";
import { updateWakes, wakeUniforms } from "../look.js";
import { stationary } from "../domain/boarding.js";

for (const near of [false, true]) {
  const bounds = new T.Box3();
  let triangles = 0;
  const parts = new Set(),
    seats = new Set();
  function part(g, x, y, z, c, f = 0) {
    g.translate(x, y, z);
    for (const key of ["position", "uv", "normal"])
      assert(g.attributes[key].array.every(Number.isFinite));
    g.computeBoundingBox();
    bounds.union(g.boundingBox);
    if (f === 15) {
      seats.add(g.attributes.uv.getX(0));
      assert.ok(g.boundingBox.min.y >= 4.85);
      assert.ok(
        Math.min(Math.abs(g.boundingBox.min.x), Math.abs(g.boundingBox.max.x)) >
          0.75,
      );
      assert.ok(
        Math.max(Math.abs(g.boundingBox.min.x), Math.abs(g.boundingBox.max.x)) <
          3.2,
      );
    }
    triangles += (g.index?.count ?? g.attributes.position.count) / 3;
    parts.add(f);
  }
  function box(x, y, z, w, h, d, c, r, f, rx = 0, rz = 0) {
    part(new T.BoxGeometry(w, h, d).rotateX(rx).rotateZ(rz), x, y, z, c, f);
  }
  ferry({ near, box, part });
  const size = bounds.getSize(new T.Vector3());
  console.log(size, triangles);
  assert(
    Math.abs(size.x - 8.5) < 0.01 &&
      Math.abs(size.z - (near ? 33.842 : 33.8)) < 0.001,
  );
  assert(parts.has(9) && parts.has(10) && parts.has(11) === near);
  assert.equal(seats.size, near ? 6 : 0);
  assert(triangles < (near ? 12000 : 600));
}
const fix = { x: 0, z: 0, time: 10, speed: 4, angle: 90, mode: "ferry" };
let boat = { ...fix };
const last = sailing(boat, null, fix, 15, fix);
assert.equal(boat.x, 20);
const next = { ...fix, time: 18, x: 34 };
boat = { ...fix, x: 22 };
sailing(boat, last, fix, 15.1, next);
assert.equal(boat.x, 20);
boat = { ...fix };
sailing(boat, null, fix, 30, fix);
assert.equal(boat.x, 36);
assert.equal(boat.speed, 0);
assert(wakeBend(boat, [{ x: -18, z: -5 }], 0) < 0);
updateWakes([boat], 0, 0);
assert.equal(wakeUniforms.boatCount.value, 1);
assert.equal(wakeUniforms.speeds.value[0], 0);
updateWakes(new Session().display([boat], "bus"), 0, 0);
assert.equal(wakeUniforms.boatCount.value, 0);
const onDeck = new Session();
onDeck.select(boat, false);
onDeck.track("passenger");
updateWakes(onDeck.display([boat], "bus"), 0, 0);
assert.equal(wakeUniforms.boatCount.value, 1);
const field = await readFile("public/waves.bin");
assert.equal(field.length, 256 * 256 * 4);
assert(field.some((v) => v > 200) && field.some((v) => v < 55));

// A change of underlying terrain must not shift the camera off the ship.
for (const angle of [0, 90, 178, 275]) {
  const v = { angle, x: 76, z: 49 };
  for (const time of [0, 12, 107]) {
    const { level, bank, slope } = ferryPose(v, time);
    const rotation = new T.Quaternion()
      .setFromEuler(new T.Euler(slope, (-angle * Math.PI) / 180, bank, "YXZ"))
      .invert();
    for (const surface of [0, 3.8]) {
      for (const [role, x, y, z] of [
        ["deck", 0, 6.51, -5.18],
        ["bench", -2.04, 6.1, -8.3],
        ["bridge", 0, 9.08, -3.86],
      ]) {
        const view = deckView(v, time, surface, role);
        const eye = new T.Vector3().setFromSphericalCoords(
          view.distance,
          Math.PI / 2 - view.pitch,
          view.yaw,
        );
        eye.y += surface - level - 0.025;
        eye.applyQuaternion(rotation);
        assert.ok(eye.distanceTo(new T.Vector3(x, y, z)) < 1e-6);
      }
    }
  }
}

// A replay must have a continuous approach and an actual stop. A
// reference-end change at the pier must not rotate the physical deck.
const { rows, arrival, approach, reverse } = JSON.parse(
  await readFile("public/crossing.json"),
);
const ship = rows.filter((r) => r[1] === "ferry");
assert(ship[0][0] < approach && approach < arrival && arrival < reverse);
const land = ship.find((r) => r[0] === arrival);
assert(
  land[8] <= 0.35 &&
    Math.hypot((land[5] - 60.16725) * 111000, (land[6] - 24.95579) * 55400) <
      30,
);
for (let i = 1; i < ship.length; i++) {
  const a = ship[i - 1],
    b = ship[i];
  assert(b[0] > a[0] && b[0] - a[0] <= 21);
  assert(Math.abs(((b[7] - a[7] + 540) % 360) - 180) < 45);
}
const outbound = { ...boat, speed: 3, reverse: true, angle: 90 };
const slow = { mode: "ferry", time: arrival, speed: 0.2 };
const tied = { ...slow, ais: true, x: 1, z: 1 };
const again = { ...tied, time: arrival + 12, x: 1.5 };
assert.equal(mooredUntil(undefined, tied, again), again.time);
assert.equal(mooredUntil(tied, again), again.time + 12);
assert.equal(mooredUntil(undefined, again), undefined);
assert.equal(mooredUntil(tied, { ...again, speed: null }), undefined);
assert.equal(mooredUntil(tied, { ...again, x: 7 }), undefined);
assert.equal(mooredUntil(tied, { ...again, ais: false }), undefined);
assert.equal(
  mooredUntil(tied, again, { ...again, time: again.time + 3, speed: 1 }),
  undefined,
);
for (const reportedSpeed of [0.8, null, -1, NaN])
  assert(!stationary({ ...slow, reportedSpeed }, arrival + 2));
assert(!stationary(slow, arrival + 10.5));
assert(stationary({ ...slow, mooredUntil: arrival + 11 }, arrival + 10.5));
assert(!stationary({ ...slow, mooredUntil: arrival + 11 }, arrival + 11));
updateWakes([outbound], 0, 0);
assert(wakeUniforms.ferries.value[0].z > 0.99);
const onward = rows.find(
  ([t, k, , line, to, lat, lon, , s]) =>
    t > arrival &&
    k === "tram" &&
    line === "2" &&
    to === "Messukeskus" &&
    s != null &&
    s <= 0.35 &&
    Math.hypot((lat - 60.167664) * 111000, (lon - 24.95225) * 55400) < 15,
);
assert(onward && onward[0] > arrival + 180 && rows.at(-1)[0] > onward[0] + 120);

assert.equal(
  mooredUntil(undefined, { ...tied, line: "19" }, { ...again, line: "20" }),
  undefined,
);

const origin = { ...tied, line: "19", to: "Kauppatori", angle: 90 };
const observation = { online: true, connected: true, time: origin.time + 13 };
for (const line of ["19", "20"]) {
  const next = { ...origin, time: origin.time + 15, line, to: "Suomenlinna" };
  const pose = { ...origin };
  sampleFerry(
    { points: [origin, next], cursor: 0 },
    pose,
    observation.time,
    true,
  );
  assert.equal(currentReport(observation, pose), line === origin.line);
  assert.equal(pose.mooredUntil, line === origin.line ? next.time : undefined);
}
