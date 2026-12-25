import { Vector4 } from "three";
import { keyAt } from "./domain/grid.js";
import { standingAt as walkingHeight, cellFooting } from "./terrain.js";
import { floorNear } from "./floor-grid.js";

import { spans } from "./bridge-model.js";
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
export const spanWater = (road = false) => `
 for(int i=0;i<${slots};i++)if(spanLength[i]>0.){
   vec2 offset=(cameraPosition-eyeVector).xz-spanLine[i].zw;
   float t=dot(spanLine[i].xy,offset),side=abs(dot(vec2(-spanLine[i].y,spanLine[i].x),offset));
   ${road
    ? "if(side<4.5&&t>0.&&t<spanLength[i])discard;"
    : "water=max(water,(1.-smoothstep(3.,4.5,side))*smoothstep(1.,4.,min(t,spanLength[i]-t)));"}
 }`;

// Where a walker stands and how the ground falls away under the feet, as
// [height, rise over a metre along x, along z].
export function walkingSurface(x, z, out) {
  const laid = floorNear(x + 0.5, z + 0.5) || floorNear(x - 0.5, z - 0.5) || floorNear(x + 0.5, z - 0.5) || floorNear(x - 0.5, z + 0.5);
  if (!laid && cellFooting(x, z, out)) return;
  const y = out[0] = walkingHeight(x, z);
  out[1] = slope(laid, y, walkingHeight(x - 0.5, z), walkingHeight(x + 0.5, z));
  out[2] = slope(laid, y, walkingHeight(x, z - 0.5), walkingHeight(x, z + 0.5));
}
// Beyond the edge of a quay the water is no slope to lean into.
const edge = 0.3;
function slope(laid, y, before, after) {
  if (!laid) return after - before;
  if (Math.abs(before - y) > edge) before = Math.abs(after - y) > edge ? y : 2 * y - after;
  if (Math.abs(after - y) > edge) after = 2 * y - before;
  return after - before;
}

export { walkingHeight };
