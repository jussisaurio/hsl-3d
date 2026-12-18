import * as T from "three";
import { heightAt } from "./terrain.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { glazingUniforms, glazingGLSL } from "./glazing.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";

// One batch of solids per surveyed wall page. Coordinates on the wall
// run to the observer's right. Only the joinery projects into the street.
const stone = [0.78, 0.738, 0.646],
  granite = [0.51, 0.475, 0.436],
  oak = [0.57, 0.368, 0.197],
  bronze = [0.42, 0.284, 0.152],
  brass = [0.8, 0.614, 0.338],
  steel = [0.68, 0.718, 0.746],
  glass = [0.13, 0.17, 0.202],
  gasket = [0.087, 0.077, 0.063];

export function doorwayDetails(name, data, grain) {
  const parts = [];
  function wall(x, z, nx, nz) {
    return (u, y, out, w, h, d, color, finish = 0, pitch = 0) => {
      parts.push([
        x + nz * u + nx * out,
        y,
        z - nx * u + nz * out,
        nx,
        nz,
        w,
        h,
        d,
        color,
        finish,
        pitch,
      ]);
    };
  }
  // Retractable shades on the reviewed survey bays only. Keep the cloth,
  // support arms and valance in the same instanced batch as door fittings.
  function shade(box, top, width, canvas) {
    const reach = 1.16,
      drop = 0.43,
      lip = top - drop;
    const pitch = Math.atan2(drop, reach);
    box(0, top, 0.09, width, 0.134, 0.18, steel, 2);
    box(
      0,
      top - drop / 2,
      0.055 + reach / 2,
      width,
      0.036,
      Math.hypot(reach, drop),
      canvas,
      0,
      pitch,
    );
    box(0, lip - 0.067, 0.055 + reach, width, 0.151, 0.034, canvas);
    box(0, lip - 0.132, 0.055 + reach, width, 0.022, 0.042, stone);
    for (const side of [-1, 1]) {
      const u = side * (width / 2 - 0.078);
      box(u, top - 0.24, 0.087, 0.055, 0.34, 0.11, steel, 2);
      box(
        u,
        top - drop / 2 - 0.049,
        0.055 + reach / 2,
        0.037,
        0.044,
        Math.hypot(reach, drop),
        steel,
        2,
        pitch,
      );
    }
  }

  function pull(box, x, y, depth, metal) {
    for (const dy of [-0.26, 0.26]) {
      box(x, y + dy, depth, 0.065, 0.09, 0.024, gasket);
      box(x, y + dy, depth + 0.045, 0.032, 0.038, 0.084, metal, 2);
    }
    box(x, y, depth + 0.092, 0.035, 0.68, 0.038, metal, 2);
  }

  if (name === "18-149234-75875") {
    // Triangle 258, rectified to 16 px/m. The oblique survey projects the
    // pavement onto the wall. Extend the plinth to the local terrain.
    const nx = 0.99862672,
      nz = -0.05238971,
      x = 192.55645,
      z = 323.1119;
    const box = wall(x, z, nx, nz);
    for (let i = 0; i < 18; i++) {
      const u = (68 + 59.9 * i) / 16;
      const base = heightAt(x + nz * u, z - nx * u);
      const door = i === 0 || i === 8 || i === 9 || i === 17;
      // Carry the pier bases below the uneven pavement. The 25 mm skin
      // replaces the baked pavement and shadows behind the 48 mm glass.
      const pitch = 59.9 / 16;
      box(u, 7.36, 0.002, pitch, 11.16, 0.046, stone, 4);
      if (!door) box(u, 6.0, 0.101, 2.4, 0.108, 0.223, stone);
      box(u, 10.43, 0.094, 2.32, 0.092, 0.205, stone);
      for (let j = 0; j < 5; j++) {
        for (const sign of door ? [-1, 1] : [0])
          box(
            u + sign * 1.561,
            2.02 + j * 0.465,
            0.044,
            door ? 0.61 : pitch - 0.018,
            0.456,
            0.072,
            granite,
          );
      }
      if (i) {
        const pier = u - pitch / 2;
        box(pier, 8.52, 0.118, 0.854, 8.69, 0.258, stone);
        box(pier, 8.57, 0.246, 0.625, 8.41, 0.054, [0.745, 0.695, 0.598]);
        box(pier, 4.164, 0.162, 1.012, 0.194, 0.357, granite);
        box(pier, 12.875, 0.155, 1.043, 0.182, 0.349, stone);
        box(pier, 8.52, 0.273, 0.044, 8.4, 0.026, stone);
      }
      if (!door) continue;
      const head = i === 0 || i === 17 ? 8.23 : 8.1;
      const sill = base + 0.05,
        lintel = sill + 2.64;
      box(
        u,
        (head + base) / 2 - 0.085,
        0.008,
        2.5,
        head - base + 0.16,
        0.079,
        gasket,
      );
      for (const sign of [-1, 1]) {
        box(
          u + sign * 1.17,
          (head + base) / 2,
          0.126,
          0.214,
          head - base + 0.26,
          0.3,
          stone,
        );
        box(
          u + sign * 1.058,
          (head + base) / 2,
          0.124,
          0.044,
          head - base + 0.1,
          0.194,
          bronze,
          2,
        );
      }
      box(u, head - 0.099, 0.136, 2.54, 0.2, 0.311, stone);
      box(u, sill - 0.067, 0.123, 2.2, 0.15, 0.272, granite);
      // A recessed clerestory sits between the door and the survey windows.
      const fan = head - 0.2 - lintel;
      box(u, lintel + fan / 2, 0.055, 2.07, fan, 0.026, glass, 3);
      for (let k = -2; k <= 2; k++)
        box(
          u + k * 0.415,
          lintel + fan / 2,
          0.094,
          0.045,
          fan,
          0.066,
          bronze,
          2,
        );
      for (let j = 1; j < 4; j++)
        box(u, lintel + (fan * j) / 4, 0.083, 2.07, 0.043, 0.038, bronze, 2);
      box(u, lintel, 0.116, 2.12, 0.154, 0.134, oak, 1);
      for (const s of [-1, 1]) {
        const leaf = u + s * 0.518;
        box(leaf, sill + 1.31, 0.062, 1.02, 2.62, 0.026, glass, 3);
        for (const k of [-1, 0, 1])
          box(
            leaf + k * 0.447,
            sill + 1.31,
            0.123,
            k ? 0.125 : 0.078,
            2.6,
            0.103,
            oak,
            1,
          );
        for (let j = 0; j <= 5; j++)
          box(leaf, sill + 0.227 + j * 0.47, 0.11, 0.786, 0.091, 0.092, oak, 1);
        box(leaf, sill + 0.106, 0.16, 0.996, 0.184, 0.042, bronze, 2);
        pull(box, u + s * 0.105, sill + 1.16, 0.183, brass);
      }
    }
  } else {
    // Sliding supermarket doors get a rail and guides. Fit pulls only
    // to the hinged street doors, with a matching kick plate on each leaf.
    for (let i = 0; i < data.length; i += 8) {
      if (data[i] >= 0) continue;
      const [tag, x, y, z, nx, nz, w, h] = data.subarray(i, i + 8);
      const style = ~tag & 3,
        patch = ~tag >> 2;
      if (style === 0) {
        // Image extents exclude uncovered displays on the same elevation.
        const hanken =
          name === "9326-4742-15-18652-9484" && patch === 1246 && x < -722;
        const toolo =
          name === "9326-4741-15-18652-9482" && patch === 646 && z < -658;
        const south =
          name === "9326-4741-15-18652-9483" && patch === 597 && z > -597;
        if (hanken || toolo || south) {
          const top = Math.max(y + h / 2 + 0.19, heightAt(x, z) + 3.02);
          const canvas = hanken
            ? [0.68, 0.22, 0.17]
            : toolo
              ? [0.74, 0.35, 0.23]
              : [0.25, 0.285, 0.28];
          shade(wall(x, z, nx, nz), top, w + 0.055, canvas);
        }
      }
      if (style !== 2) continue;
      const box = wall(x, z, nx, nz);
      const foot = Math.max(y - h / 2, heightAt(x, z) + 0.015),
        slide = name === "17-74619-37942";
      box(0, foot + 0.112, 0.098, w - 0.053, 0.15, 0.082, steel, 2);
      box(0, y + h * 0.31, 0.146, w, 0.11, 0.114, granite, 2);
      if (slide) {
        box(0, y + h * 0.31 - 0.038, 0.205, w * 0.24, 0.041, 0.045, gasket);
      } else {
        pull(box, w * 0.5 - 0.133, foot + 1.1, 0.105, steel);
        box(w * 0.5 - 0.133, foot + 1.1, 0.085, 0.064, 0.66, 0.036, bronze, 2);
      }
    }
  }
  if (!parts.length) return null;
  const geo = new T.BoxGeometry();
  geo.setAttribute(
    "finish",
    new T.InstancedBufferAttribute(new Uint8Array(parts.map((p) => p[9])), 1),
  );
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: true,
    uniforms: { grain, daylight, ...sunUniforms, ...glazingUniforms },
    vertexShader: `
    attribute float finish;
    varying vec3 pos,N,tint;
    flat varying float kind;
    void main(){
      pos=(instanceMatrix*vec4(position,1.)).xyz;
      if(distance(cameraPosition,instanceMatrix[3].xyz)>106.){
        gl_Position=vec4(2.,2.,2.,1.);return;
      }
      N=normalize(mat3(instanceMatrix)*normal);
      tint=instanceColor;
      kind=finish;
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
    }`,
    fragmentShader: `
    uniform sampler2D grain;
    uniform bool daylight;
    varying vec3 pos,N,tint;
    flat varying float kind;
    ${glazingGLSL}
    ${sunlightGLSL}
    ${atmosphereGLSL}
    void main(){
      vec3 eye=cameraPosition-pos;
      vec3 ray=reflect(-normalize(eye),N);
      vec2 uv=vec2(pos.x*.86-pos.z,pos.y);
      float sun=exposureAt(pos,N,1.)*max(0.,dot(N,sunVector));
      vec3 light=daylight?vec3(.69,.75,.83)+sun*vec3(.49,.39,.27):vec3(.37,.4,.52);
      float grit=texture2D(grain,uv*.29).r-.5;
      float streak=texture2D(grain,uv*vec2(.55,.018)).r-.5;
      vec3 c=tint*light*(1.+.14*grit+.09*streak);
      if(kind==0.&&tint.b>.4&&tint.r<.6)c*=.77+.23*smoothstep(2.42,3.04,pos.y);
      if(kind==4.){
        float u=dot(pos.xz-vec2(192.55645,323.1119),vec2(-.05238971,-.99862672));
        float side=mod(u-4.25+1.871875,3.74375);
        float contact=1.-smoothstep(.42,.64,min(side,3.74375-side));
        c*=1.-.24*contact-.19*sun*(1.-smoothstep(.48,.91,side));
      }
      if(kind==1.)c*=1.+.32*streak;
      if(kind==2.)c+=tint*horizonColor(ray)*(.14+.34*smoothstep(-.2,.2,ray.y));
      if(kind==3.){
        float sky=smoothstep(.04,.44,ray.y);
        vec2 rear=vec2(pos.z,pos.y)+vec2(-eye.z,-eye.y)*1.62/max(dot(eye,N),.24);
        float slat=smoothstep(.14,.28,abs(fract(rear.x*.67)-.5));
        c=daylight?mix(c*(.8+.51*slat),horizonColor(ray)*.74,sky)
          :mix(vec3(.74,.455,.237),vec3(.27,.19,.125),slat*.55+sky*.36);
        float rail=1.-smoothstep(.017,.048,abs(rear.y-3.63));
        c*=1.-.56*rail;
        c=mix(c,streetImage(c,pos,N,vec2(0.)),daylight?.53:.18);
      }
      float alpha=1.-smoothstep(66.,96.,length(eye));
      if(alpha<.005)discard;
      gl_FragColor=vec4(airlight(eye,c),alpha);
    }`,
  });
  const mesh = new T.InstancedMesh(geo, mat, parts.length);
  const matrix = new T.Matrix4(),
    tint = new T.Color();
  parts.forEach(([x, y, z, nx, nz, w, h, d, c, , pitch], i) => {
    const co = Math.cos(pitch),
      si = Math.sin(pitch);
    mesh.setMatrixAt(
      i,
      matrix.set(
        nz * w,
        nx * h * si,
        nx * d * co,
        x,
        0,
        h * co,
        -d * si,
        y,
        -nx * w,
        nz * h * si,
        nz * d * co,
        z,
        0,
        0,
        0,
        1,
      ),
    );
    mesh.setColorAt(i, tint.fromArray(c));
  });
  // Fade back into the survey before eviction. Keep depth within the
  // batch and draw ahead of the adjoining transparent glazing (-2).
  mesh.renderOrder = -3;
  mesh.name = "Street doors";
  return mesh;
}
