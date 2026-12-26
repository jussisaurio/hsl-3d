import test from "node:test";
import assert from "node:assert/strict";
import { litWithinGLSL } from "../road-light.js";
import { litSource } from "../lit-shader.js";

// The measure that the panes, the seats, the far window bands and the ground
// beside a vehicle all share.
const [from, to, cloud] = litWithinGLSL.match(/smoothstep\((-?[.\d]+),([.\d]+),sunRay\.y-([.\d]+)\*weatherAir\.x\)/).slice(1).map(Number);
const within = (elevation, gloom = 0) => {
  const t = Math.min(1, Math.max(0, (Math.sin(elevation * Math.PI / 180) - cloud * gloom - from) / (to - from)));
  return 1 - t * t * (3 - 2 * t);
};

test("a saloon outshines the street from dusk to dawn", () => {
  assert.equal(within(32), 0);
  assert.equal(within(14), 0);
  assert.ok(within(-0.8) > 0.6, "at sunset");
  assert.ok(within(-3) > 0.9, "at dusk");
  for (let at = 14; at > -12; at--) assert.ok(within(at - 1) >= within(at), `never less as the sun sinks, at ${at}`);
});

test("under a dark sky in winter its lamps show at noon, in summer they do not", () => {
  assert.ok(within(6.4) < 0.1);
  assert.ok(within(6.4, 1) > 0.2);
  assert.equal(within(50, 1), 0);
});

test("whatever asks for the measure gets the sky it reads", () => {
  const source = litSource(`uniform bool daylight;${litWithinGLSL}\nvoid main(){gl_FragColor=vec4(litWithin());}`, "fragment", true);
  assert.match(source, /uniform vec3 [^;]*\bsunRay\b/);
  assert.ok(source.indexOf("sunRay") < source.indexOf("litWithin"));
});
