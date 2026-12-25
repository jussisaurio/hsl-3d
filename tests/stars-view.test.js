import assert from "node:assert/strict";
import test from "node:test";
import { PerspectiveCamera } from "three";
import { skyInView } from "../stars.js";

test("stars are drawn only when the picture reaches above the horizon", () => {
  const looking = (down) => {
    const camera = new PerspectiveCamera(45, 402 / 714, 1, 1e4);
    camera.rotation.x = -down;
    camera.updateMatrixWorld();
    return skyInView(camera);
  };
  assert(looking(0) && looking(0.4) && looking(-1));
  assert(!looking(0.55) && !looking(1.5));
});
