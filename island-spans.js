import { Vector4 } from "three";
import { keyAt } from "./domain/grid.js";
import { heightAt, surfaceAt, cellFooting } from "./terrain.js";

import { spans, profile } from "./bridge-model.js";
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

export function walkingSurface(x, z, out) {
  // Include half a metre around the bridge bounds for the slope probes.
  if ((x < 2167.5 || x > 2700.5 || z < 2767.5 || z > 3296.5) &&
      cellFooting(x, z, out)) return;
  out[0] = walkingHeight(x, z);
  out[1] = walkingHeight(x + 0.5, z) - walkingHeight(x - 0.5, z);
  out[2] = walkingHeight(x, z + 0.5) - walkingHeight(x, z - 0.5);
}

export function walkingHeight(x, z) {
  // Someone below a bridge stays below it.
  const y = surfaceAt(x, z, 0, 0);
  if (x < 2168 || x > 2700 || z < 2768 || z > 3296) return y;
  for (const s of spans) {
    const t = (x - s.x) * s.u + (z - s.z) * s.v;
    if (
      t >= -10 &&
      t <= s.d + 10 &&
      Math.abs((z - s.z) * s.u - (x - s.x) * s.v) <= s.r
    )
      return Math.max(y, profile(s, t, heightAt));
  }
  return y;
}
