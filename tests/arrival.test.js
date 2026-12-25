// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { PerspectiveCamera } from "three";
import { homeView } from "../domain/home-view.js";
import { arrival, landing } from "../presentation/arrival.js";

function visit() {
  const clock = { time: 0 };
  let blocks;
  const own = arrival(() => blocks, { now: () => clock.time, patience: 15000, most: 90000 });
  return { ...own, at(time, here, all) { clock.time = time; blocks = all === undefined ? undefined : { here, all }; return own.stands(); } };
}

test("The title waits for every block in view, not only for the first ones", () => {
  const { at, note } = visit();
  assert.equal(at(100), false, "before the camera has asked for any");
  assert.equal(note(), "loading buildings");
  assert.equal(at(5000, 3, 14), false);
  assert.equal(note(), "loading the blocks in view, 3 of 14 are here");
  assert.equal(at(12000, 13, 14), false);
  assert.equal(at(13000, 14, 14), true);
  assert.equal(note(), false);
});

test("A slow network may take long as long as something comes", () => {
  const { at } = visit();
  for (let i = 1; i <= 6; i++) assert.equal(at(i * 12000, i, 14), false);
  assert.equal(at(91000, 7, 14), true, "but not for ever");
});

test("When nothing comes any more, the title goes", () => {
  const { at } = visit();
  assert.equal(at(4000, 5, 14), false);
  assert.equal(at(18000, 5, 14), false);
  assert.equal(at(19500, 5, 14), true);
  assert.equal(visit().at(16000), true, "also without any");
});

test("The camera asks ahead for what it sees where it lands", () => {
  const camera = new PerspectiveCamera(45, 402 / 874, 1, 90000), view = landing(camera, homeView, 3650);
  const far = [homeView.x - 2500 * Math.sin(homeView.yaw), homeView.z - 2500 * Math.cos(homeView.yaw)];
  assert.equal(view.sees(...far), true, "straight ahead");
  assert.equal(view.sees(2 * homeView.x - far[0], 2 * homeView.z - far[1]), false, "behind the eye");
  assert.deepEqual([view.x, view.z, view.radius], [homeView.x, homeView.z, 3650]);
});
