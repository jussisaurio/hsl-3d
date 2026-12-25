import assert from "node:assert/strict";
import { PerspectiveCamera } from "three";
import { castCoach, clearCasts } from "../coach-shade.js";
import { coaches } from "../domain/coach.js";
import { litSource } from "../lit-shader.js";
import { coachTrail, trailGLSL } from "../presentation/coach-trail.js";

// The collected image compares the shadow of a tram with the one two drawings
// ago, and has nothing to forget where nothing moves.
const view = new PerspectiveCamera(), { uniforms, step } = coachTrail();
const tram = (x) => { clearCasts(); if (x !== undefined) castCoach({ x, z: 0, yaw: 0, level: 0, slope: 0, layout: coaches.tram, strength: 1 }); step(view); };
tram();
assert.equal(uniforms.trailing.value, false);
tram(1);
assert.equal(uniforms.trailing.value, true, "one that comes");
assert.equal(uniforms.goneCount.value, 0);
tram(2);
tram(3);
assert.equal(uniforms.gonePose.value[0], 1);
assert(uniforms.goneTop.value > 3 && uniforms.goneCount.value > 0);
tram(3);
assert.equal(uniforms.trailing.value, true, "the last step is still seen");
tram(3);
assert.equal(uniforms.trailing.value, false, "one that stands");
tram();
assert.equal(uniforms.trailing.value, true, "one that leaves");
assert(uniforms.goneCount.value > 0);
// Both formulas are the same but for where they look.
const [now, gone] = ["coachSun", "goneSun"].map((name) => trailGLSL.slice(trailGLSL.indexOf(`float ${name}(`)).split("\n}")[0]);
assert.equal(gone, now.replace(/cast(?=Count|Pose|Body|Roof)/g, "gone").replace("coachSun", "goneSun"));
assert.equal(litSource(trailGLSL, "fragment"), trailGLSL, "no light of the city in a pass over the picture");
console.log("The image forgets the shadow of a tram where it was");
