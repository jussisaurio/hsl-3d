import assert from "node:assert/strict";
import test from "node:test";
import { passName } from "../gpu/pass-name.js";

const target = (w, h, format, samples = 1, level = 0) => ({ w, h, format, samples, level });
const city = { colours: [target(353, 628, "rgba8unorm", 4)], depth: target(353, 628, "depth32float", 4) };
const clouds = { colours: [target(1728, 384, "rgba8unorm")] };

test("passes go by what they draw into", () => {
  assert.equal(passName(city), "city");
  assert.equal(passName(clouds), "clouds");
  assert.equal(passName({ colours: [target(353, 628, "bgra8unorm")] }), "to the screen");
  assert.equal(passName({ colours: [], depth: target(1024, 1024, "depth16unorm") }), "sun map");
  assert.equal(passName({ colours: [target(8, 8, "rgba8unorm", 1, 3)] }), "smaller levels");
});
