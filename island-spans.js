import { Vector4 } from "three";
import { keyAt } from "./domain/grid.js";
import { levelAt, raisedNear, cellFooting } from "./terrain.js";

import { spans, spanHalf } from "./bridge-model.js";
export { spans };

// Replace the base map's painted road with water only under the open spans.
// Every tile runs the same program, so the spans come in as numbers. A tile
// has two at most, and a length of zero has no effect.
const slots = 2;
export function spanUniforms(key) {
  const here = spans.filter((s) => keyAt(s.x, s.z) === key);
  if (here.length > slots) throw Error("Too many bridge spans on " + key);
  const row = (i) => here[i] ?? { u: 1, v: 0, x: 0, z: 0, d: 0 };
  const rows = Array.from({ length: slots }, (_, i) => row(i));
  return {
    spanLine: { value: rows.map(({ u, v, x, z }) => new Vector4(u, v, x, z)) },
    spanLength: { value: rows.map(({ d }) => d) },
  };
}
export const spanDeclarations = `
uniform vec4 spanLine[${slots}];
uniform float spanLength[${slots}];`;
export const spanWater = `
 for(int i=0;i<${slots};i++)if(spanLength[i]>0.){
   vec2 offset=(cameraPosition-eyeVector).xz-spanLine[i].zw;
   float t=dot(spanLine[i].xy,offset),side=abs(dot(vec2(-spanLine[i].y,spanLine[i].x),offset));
   water=max(water,(1.-smoothstep(3.,${spanHalf.toFixed(1)},side))*smoothstep(1.,4.,min(t,spanLength[i]-t)));
 }`;

// Where a walker stands and how the ground falls away under the feet, as
// [height, rise over a metre along x, along z]. Who walks along a bridge is on it,
// who crosses its line or has no way to go stays below. A lane knows its `level`.
export function walkingSurface(x, z, out, dx = 0, dz = 0, level = 0) {
  const bare = cellFooting(x, z, out), raised = raisedNear(x, z);
  if (bare && !raised) return;
  sampleSlope(x, z, out, dx, dz, level, bare, raised);
}
// Most walkers stand on one bare cell. Only work out a heading for the
// remaining ones, keeping coordinates and angles local to this lookup.
export function walkerFooting(p, out) {
  const x = p.px, z = p.pz, bare = cellFooting(x, z, out), raised = raisedNear(x, z);
  if (bare && !raised) return;
  if (p.length) sampleSlope(x, z, out, Math.sin(p.yaw), Math.cos(p.yaw), p.level, bare, raised);
  else sampleSlope(x, z, out, 0, 0, 0, bare, raised);
}
function sampleSlope(x, z, out, dx, dz, level, bare, raised) {
  const y = levelAt(x, z, dx, dz, level);
  if (bare && y < out[0] + 0.001) return;
  out[0] = y;
  out[1] = slope(raised, y, levelAt(x - 0.5, z, dx, dz, level), levelAt(x + 0.5, z, dx, dz, level));
  out[2] = slope(raised, y, levelAt(x, z - 0.5, dx, dz, level), levelAt(x, z + 0.5, dx, dz, level));
}
// Beyond the edge of a quay or a bridge the water is no slope to lean into.
const edge = 0.3;
function slope(raised, y, before, after) {
  if (!raised) return after - before;
  if (Math.abs(before - y) > edge) before = Math.abs(after - y) > edge ? y : 2 * y - after;
  if (Math.abs(after - y) > edge) after = 2 * y - before;
  return after - before;
}
