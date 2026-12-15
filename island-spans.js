import { heightAt, cellFooting } from "./terrain.js";

import { spans, profile } from "./bridge-model.js";
export { spans };

// Replace the base map's painted road with water only under the open span.
export function spanWater(key, road = false) {
  return spans
    .filter(
      (s) =>
        Math.floor(s.x / 1216) + 9327 === +key.slice(0, 4) &&
        Math.floor(s.z / 1216) + 4742 === +key.slice(-4),
    )
    .map(
      (s) => `{
 vec2 axis=vec2(${s.u},${s.v});
 vec2 offset=(cameraPosition-eyeVector).xz-vec2(${s.x},${s.z});
 float t=dot(axis,offset),side=abs(dot(vec2(-axis.y,axis.x),offset));
 ${road ? "if(side<4.5 && t>0. && t<" + s.d + ")discard;" : "water=max(water,(1.-smoothstep(3.,4.5,side))*smoothstep(1.,4.,min(t," + s.d + "-t)));"}
 }`,
    )
    .join("\n");
}

export function walkingSurface(x, z, out) {
  // Include half a metre around the bridge bounds for the slope probes.
  if ((x < 2167.5 || x > 2700.5 || z < 2767.5 || z > 3296.5) &&
      cellFooting(x, z, out)) return;
  out[0] = walkingHeight(x, z);
  out[1] = walkingHeight(x + 0.5, z) - walkingHeight(x - 0.5, z);
  out[2] = walkingHeight(x, z + 0.5) - walkingHeight(x, z - 0.5);
}

export function walkingHeight(x, z) {
  const y = heightAt(x, z);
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
