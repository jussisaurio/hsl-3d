import * as T from "three";

// Snap the field to a two-metre world lattice, preserving samples across
// the 85 m camera moves that refresh the street furniture.
const size = 192,
  step = 2,
  reach = 18;
const data = new Uint8Array(size * size * 4),
  sums = new Float32Array(data.length);
const map = new T.DataTexture(data, size, size, T.RGBAFormat);
map.minFilter = map.magFilter = T.LinearFilter;
map.needsUpdate = true;
export const lampUniforms = {
  lampField: { value: map },
  lampCorner: { value: new T.Vector2(1e6, 1e6) },
};

export function relight(x, z, points, count) {
  const left = Math.floor(x / step) * step - size,
    top = Math.floor(z / step) * step - size;
  lampUniforms.lampCorner.value.set(left, top);
  sums.fill(0);
  for (let i = 0; i < count * 3; i += 3) {
    const u = points[i] - left,
      v = points[i + 2] - top,
      h = points[i + 1];
    if (
      u < -reach ||
      v < -reach ||
      u > 2 * size + reach ||
      v > 2 * size + reach
    )
      continue;
    addLamp(u, v, h);
  }
  data.fill(0);
  for (let start = 0; start < data.length; start += size * 4)
    packRow(start, start + size * 4);
  map.needsUpdate = true;
  return data;
}

// Keep the hot loops small. A camera cut can be the first call with
// a full field of lights, after an empty or sparsely lit overview.
function addLamp(u, v, h) {
  const endX = Math.min(size - 1, Math.floor((u + reach) / step)),
    endZ = Math.min(size - 1, Math.floor((v + reach) / step));
  for (let b = Math.max(0, Math.floor((v - reach) / step)); b <= endZ; b++)
    for (let a = Math.max(0, Math.floor((u - reach) / step)); a <= endX; a++) {
      const dx = u - (a + 0.5) * step,
        dz = v - (b + 0.5) * step,
        d2 = dx * dx + dz * dz;
      if (d2 >= reach * reach) continue;
      const fade = 1 - d2 / (reach * reach),
        w = (fade * fade) / (1 + d2 / 55);
      const k = 4 * (b * size + a);
      sums[k] += dx * w;
      sums[k + 1] += dz * w;
      sums[k + 2] += h * w;
      sums[k + 3] += w;
    }
}

function packRow(start, end) {
  for (let k = start; k < end; k += 4) {
    const w = sums[k + 3];
    if (w <= 0) continue;
    // Premultiply direction and height by energy for smooth interpolation
    // between occupied and empty grid cells.
    const a = Math.min(255, Math.round(128 * w));
    data[k] = Math.round(a * (0.5 + sums[k] / (36 * w)));
    data[k + 1] = Math.round(a * (0.5 + sums[k + 1] / (36 * w)));
    data[k + 2] = Math.round(
      a * Math.max(0, Math.min(1, (sums[k + 2] / w + 10) / 128)),
    );
    data[k + 3] = a;
  }
}

export const lampGLSL = `
uniform sampler2D lampField;
uniform vec2 lampCorner;
vec3 localLamp(vec3 p,vec3 n,vec3 viewDir,float gloss){
 vec2 uv=(p.xz-lampCorner)/384.;
 if(any(lessThan(uv,vec2(.01)))||any(greaterThan(uv,vec2(.99))))return vec3(0.);
 vec4 sampleLight=textureLod(lampField,uv,0.);
 if(sampleLight.a<.014)return vec3(0.);
 vec3 source=sampleLight.rgb/sampleLight.a;
 vec2 delta=(source.xy-.5)*36.;
 float dy=source.z*128.-10.-p.y;
 float weight=sampleLight.a*smoothstep(-1.5,2.,dy)*(1.-smoothstep(8.,13.,dy));
 // The field stores the horizontal falloff. Add the vertical part, so a wall
 // is brightest beside the lamp and its light dies before the next one.
 weight*=1.75/(1.+.03*dy*dy);
 weight*=1.-smoothstep(59.,96.,length(p.xz-cameraPosition.xz));
 vec3 l=normalize(vec3(delta.x,max(.2,dy),delta.y));
 float diffuse=max(0.,dot(n,l));
 float shine=max(0.,dot(reflect(-viewDir,n),l));
 return weight*vec3(1.,.726,.438)*(.13+1.15*diffuse+gloss*pow(shine,29.));
}
`;
