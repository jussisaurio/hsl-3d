import { followPath } from "../simulation/trail-progress.js";
import { arrivalMetres } from "../domain/footpath.js";

// The path owns the pending solve, the detours around mapped obstructions
// and one visual batch. Progress is sampled at the latest player position.
export function createWalkPaths({ router, obstruction, draw }) {
  let active;
  return {
    begin(row, x, z, finish) {
      active?.close();
      active = beginPath({ row, x, z, router, finish, draw, obstruction });
      return active;
    },
    close() {
      active?.close();
      active = undefined;
      router.close();
    },
  };
}

function beginPath({ row, x, z, router, obstruction, draw, finish }) {
  const { x: u, z: v } = row;
  let closed = false,
    follow,
    batch,
    shortfall = 0;
  let playerX = x,
    playerZ = z;
  function close() {
    if (closed) return;
    closed = true;
    router.cancel();
    batch?.dispose();
    batch = follow = undefined;
  }
  function end(text) {
    if (closed) return;
    close();
    finish(text);
  }
  function update(a, b) {
    if (closed) return;
    playerX = a;
    playerZ = b;
    if (!follow) return;
    const step = follow(a, b);
    if (!step) return end("Left path");
    if (shortfall) {
      step.distance =
        step.distance < arrivalMetres
          ? Math.round(Math.hypot(u - a, v - b))
          : step.distance + shortfall;
      if (step.distance >= arrivalMetres && step.text === "At stop")
        step.text = "Est. walk";
    }
    if (step.distance < arrivalMetres) return end("At stop");
    Object.assign(trip, step);
    batch?.advance(step.progress);
  }
  async function solve() {
    const avoid = [];
    while (!closed) {
      const path = await router.route({ x, z, u, v, avoid });
      if (closed) return;
      if (!path) return end("No clear path");
      const hit = obstruction(path);
      if (hit) {
        if (avoid.length >= 4) return end("No clear path");
        avoid.push(hit);
        continue;
      }
      const last = path.at(-1);
      shortfall = Math.ceil(Math.hypot(last[0] - u, last[1] - v));
      follow = followPath(path);
      update(playerX, playerZ);
      if (!closed) {
        batch = draw(path);
        batch.advance(trip.progress);
      }
      return;
    }
  }
  const trip = { row, x: u, z: v, text: "Finding path…", update, close };
  solve().catch(() => end("Path unavailable"));
  return trip;
}
