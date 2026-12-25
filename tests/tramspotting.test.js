// One of the quick checks: npm run test:contracts
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { cameraFor, platformEye, platforms, spot } from "../tramspotting.js";
const islands = JSON.parse(
  readFileSync(new URL("../public/islands.json", import.meta.url)),
);
for (const view of platforms) {
  const [x, z, yaw] = platformEye(view);
  assert(
    islands.some((p) =>
      p.reduce((inside, [u, v], i) => {
        const [s, t] = p.at(i - 1);
        return (
          inside !== (v > z !== t > z && x < ((s - u) * (z - v)) / (t - v) + u)
        );
      }, false),
    ),
    view.slice(0, 2).join(" "),
  );
  const tram = {
    id: "a",
    mode: "tram",
    line: "2",
    speed: 5,
    time: 95,
    angle: 180 - (yaw * 180) / Math.PI,
    x: x - 80 * Math.sin(yaw),
    z: z - 80 * Math.cos(yaw),
  };
  const state = { time: 100, vehicles: [tram] };
  assert.equal(spot(view, state).distance, 80);
  assert.equal(cameraFor(state), platforms.indexOf(view));
  for (const changes of [
    { time: 89 },
    { time: 101 },
    { mode: "bus" },
    { angle: tram.angle + 180 },
    { x: x + 20 * Math.sin(yaw), z: z + 20 * Math.cos(yaw) },
    { x: tram.x + 70 * Math.cos(yaw), z: tram.z - 70 * Math.sin(yaw) },
  ]) {
    assert.equal(
      spot(view, { ...state, vehicles: [{ ...tram, ...changes }] }),
      undefined,
    );
  }
  state.vehicles.unshift({
    ...tram,
    id: "b",
    speed: 0,
    x: x - 10 * Math.sin(yaw),
    z: z - 10 * Math.cos(yaw),
  });
  assert.equal(spot(view, state).id, "b");
  const choice = { ...tram };
  assert.equal(spot(view, state, choice).id, "a");
  tram.to = "Another destination";
  assert.equal(spot(view, state, choice).id, "b");
  tram.to = choice.to;
  tram.time = 85;
  assert.equal(spot(view, state, choice).id, "b");
}
console.log(
  "Platform footprints, approach geometry, freshness and stable selection passed",
);
