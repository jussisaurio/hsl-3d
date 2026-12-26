import * as T from "three";
import { clipCopies } from "./survey-view.js";
import { sketch, surface } from "./presentation/street-kit-models.js";
import { mast, mastKinds } from "./domain/squares.js";
import { skipInMirrors } from "./mirror-cull.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { touchScreen } from "./device.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

// The lamps of squares, pedestrian streets and platforms close up. streets.js
// says which of them stand in reach, draws their halos and lights the ground.
const most = 400;
export const mastRange = 480;
// How far a round part of six sides may lie from the same with ten, in metres, and in pixels.
const off = 0.039, unseen = 1 / 3;
// Hundreds of them stand in reach, 90,000 triangles in all. From above a phone draws
// plain ones, once a stem of 20 cm is thinner than a pixel and a half, and none below a
// quarter of a pixel. `focal` is the pixels of a metre at a distance of one metre.
export const full = 0, plain = 1, none = 2, less = 3;
export function mastDetail(above, focal, touch = touchScreen) {
  const stem = .2 * focal / Math.max(above, 1);
  return !touch || stem > 1.5 ? full : stem > .25 ? plain : none;
}
// They grow out of the ground between those two heights, so that none appears at once.
export function mastGrowth(above, focal, touch = touchScreen) {
  const stem = .2 * focal / Math.max(above, 1);
  return touch ? Math.max(0, Math.min(1, (stem - .25) / .15)) : 1;
}
const zinc = [0.36, 0.39, 0.4], iron = [0.075, 0.105, 0.095], glass = [1, 0.88, 0.7];
const around = (count, visit) => { for (let i = 0; i < count; i++) visit(Math.cos((i + 0.5) * 2 * Math.PI / count), Math.sin((i + 0.5) * 2 * Math.PI / count)); };
const models = [];
// Four round floodlights on a crown, their glass towards the ground.
models[mast.tall] = (m, { head }) => {
  m.use(zinc, surface.metal).turn(0, 0, [[0, 0.17, 0.55], [0.04, 0.17, 0.7], [0.06, 0.105, 0.8], [1.3, 0.1], [1.35, 0.085], [head + 0.12, 0.06], [head + 0.2, 0]], 10);
  around(4, (x, z) => {
    m.use(zinc, surface.metal).bar([[0.05 * x, head - 0.1, 0.05 * z], [0.62 * x, head + 0.07, 0.62 * z]], 0.032, 5);
    m.use([0.19, 0.205, 0.21], surface.metal).turn(0.78 * x, 0.78 * z, [[head - 0.01, 0.27], [head + 0.05, 0.29], [head + 0.12, 0.2], [head + 0.14, 0]], 12);
    m.use(glass, surface.light).turn(0.78 * x, 0.78 * z, [[head - 0.01, 0.255], [head - 0.03, 0.2], [head - 0.035, 0]], 12);
  });
};
// A glass cylinder under a flat cap.
models[mast.lantern] = (m, { head }) => {
  m.use([0.16, 0.175, 0.18], surface.metal).turn(0, 0, [[0, 0.13, 0.55], [0.03, 0.13, 0.7], [0.05, 0.075], [head - 0.3, 0.05], [head - 0.28, 0.12], [head - 0.25, 0.12]], 10);
  m.use(glass, surface.light).turn(0, 0, [[head - 0.25, 0.13], [head + 0.2, 0.17]], 12);
  m.use([0.16, 0.175, 0.18], surface.metal).turn(0, 0, [[head + 0.2, 0.24], [head + 0.23, 0.25], [head + 0.3, 0.12], [head + 0.32, 0]], 12);
};
// Cast iron with four hanging globes and one on top.
models[mast.branched] = (m, { head }) => {
  m.use(iron, surface.metal).turn(0, 0, [[0, 0.34, 0.6], [0.16, 0.34], [0.2, 0.25], [0.8, 0.2], [0.86, 0.25], [0.92, 0.25], [0.98, 0.14], [1.7, 0.1], [1.76, 0.14], [1.84, 0.14], [1.9, 0.08], [head - 0.4, 0.055], [head - 0.34, 0.1], [head - 0.24, 0.1], [head - 0.2, 0.05], [head + 0.3, 0.04]], 10);
  const globe = (x, y, z) => {
    m.use(glass, surface.light).turn(x, z, [[y - 0.2, 0], [y - 0.16, 0.12], [y, 0.2], [y + 0.13, 0.15]], 9);
    m.use(iron, surface.metal).turn(x, z, [[y + 0.12, 0.16], [y + 0.16, 0.15], [y + 0.24, 0.05], [y + 0.3, 0]], 8);
  };
  around(4, (x, z) => {
    m.use(iron, surface.metal).bar([[0, head - 0.3], [0.25, head - 0.34], [0.55, head - 0.1], [0.72, head + 0.16], [0.86, head + 0.2], [0.92, head + 0.1]].map(([r, y]) => [r * x, y, r * z]), 0.026, 4);
    globe(0.92 * x, head - 0.12, 0.92 * z);
  });
  globe(0, head + 0.5, 0);
};

// The same with fewer sides, for the street. Close to the full one within `off`.
const lesser = [];
lesser[mast.tall] = (m, { head }) => {
  m.use(zinc, surface.metal).turn(0, 0, [[0, 0.13, 0.75], [1.3, 0.1], [head + 0.16, 0.06]], 5);
  around(4, (x, z) => {
    m.use(zinc, surface.metal).bar([[0.05 * x, head - 0.1, 0.05 * z], [0.62 * x, head + 0.07, 0.62 * z]], 0.032, 3);
    m.use([0.19, 0.205, 0.21], surface.metal).turn(0.78 * x, 0.78 * z, [[head - 0.01, 0.28], [head + 0.05, 0.29], [head + 0.13, 0.1]], 6);
    m.use(glass, surface.light).turn(0.78 * x, 0.78 * z, [[head - 0.01, 0.255], [head - 0.035, 0]], 6);
  });
};
lesser[mast.lantern] = (m, { head }) => {
  m.use([0.16, 0.175, 0.18], surface.metal).turn(0, 0, [[0, 0.13, 0.7], [0.05, 0.075], [head - 0.28, 0.05], [head - 0.25, 0.12]], 5);
  m.use(glass, surface.light).turn(0, 0, [[head - 0.25, 0.13], [head + 0.2, 0.17]], 6);
  m.use([0.16, 0.175, 0.18], surface.metal).turn(0, 0, [[head + 0.2, 0.25], [head + 0.32, 0]], 6);
};
lesser[mast.branched] = (m, { head }) => {
  m.use(iron, surface.metal).turn(0, 0, [[0, 0.34, 0.6], [0.16, 0.34], [0.2, 0.25], [0.92, 0.22], [1, 0.14], [1.9, 0.09], [head + 0.32, 0.05]], 6);
  const globe = (x, y, z) => {
    m.use(glass, surface.light).turn(x, z, [[y - 0.2, 0.03], [y - 0.02, 0.2], [y + 0.14, 0.15]], 6);
    m.use(iron, surface.metal).turn(x, z, [[y + 0.14, 0.16], [y + 0.28, 0]], 6);
  };
  around(4, (x, z) => {
    m.use(iron, surface.metal).bar([[0, head - 0.32], [0.55, head - 0.1], [0.72, head + 0.16], [0.92, head + 0.12]].map(([r, y]) => [r * x, y, r * z]), 0.026, 3);
    globe(0.92 * x, head - 0.12, 0.92 * z);
  });
  globe(0, head + 0.5, 0);
};

// The same from afar: a stem of three sides, and flat heads of the same size.
const stem = (m, tint, r, height) => m.use(tint, surface.metal).turn(0, 0, [[0, r], [height, r]], 3);
const flat = (m, x, y, z, r) => m.quad([x - r, y, z + r], [x + r, y, z + r], [x + r, y, z - r], [x - r, y, z - r], [0, 1, 0]);
const simple = [];
simple[mast.tall] = (m, { head }) => {
  stem(m, zinc, 0.09, head + 0.12);
  m.use([0.19, 0.205, 0.21], surface.metal);
  around(4, (x, z) => flat(m, 0.78 * x, head + 0.08, 0.78 * z, 0.24));
};
simple[mast.lantern] = (m, { head }) => {
  stem(m, [0.16, 0.175, 0.18], 0.06, head - 0.25);
  m.use(glass, surface.light).turn(0, 0, [[head - 0.25, 0.15], [head + 0.2, 0.17]], 4);
  m.use([0.16, 0.175, 0.18], surface.metal);
  flat(m, 0, head + 0.25, 0, 0.21);
};
simple[mast.branched] = (m, { head }) => {
  stem(m, iron, 0.1, head + 0.3);
  m.use(glass, surface.light);
  around(4, (x, z) => flat(m, 0.92 * x, head - 0.1, 0.92 * z, 0.18));
  flat(m, 0, head + 0.5, 0, 0.18);
};

const growth = { value: 1 };
const material = new T.ShaderMaterial({
  uniforms: { growth, daylight, ...sunUniforms },
  side: T.DoubleSide,
  vertexShader: `
  attribute vec3 anchor,tint;
  attribute vec2 turn;
  attribute float role;
  uniform float growth;
  varying vec3 world,n,pigment;
  varying float foot;
  flat varying float part;
  void main(){
    foot=anchor.y;
    mat2 yaw=mat2(turn.x,-turn.y,turn.y,turn.x);
    world=anchor+growth*vec3(yaw*position.xz,position.y).xzy;
    n=vec3(yaw*normal.xz,normal.y).xzy;
    pigment=tint;part=role;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`,
  fragmentShader: `
  uniform bool daylight;
  varying vec3 world,n,pigment;
  varying float foot;
  flat varying float part;
  ${atmosphereGLSL}
  ${sunlightGLSL}
  void main(){
    vec3 eye=cameraPosition-world,view=normalize(eye),N=normalize(n),c;
    if(dot(N,view)<0.)N=-N;
    if(part==${surface.light}.)c=daylight?vec3(.76,.765,.75)*(.80+.16*N.y):pigment*1.9;
    else if(daylight){
      float sun=max(0.,dot(N,sunVector));
      if(sun>0.)sun*=exposureAt(world,N,1.);
      c=pigment*(vec3(.62,.68,.76)*(.8+.2*N.y)+vec3(.70,.58,.45)*sun)+.34*sun*pow(max(0.,dot(N,normalize(view+sunVector))),30.);
    }else c=pigment*(vec3(.17,.21,.30)+vec3(.50,.34,.18)*(.6-.4*N.y)*(1.-.6*smoothstep(3.,9.,world.y-foot)));
    gl_FragColor=vec4(airlight(eye,c),1.);
  }`,
});

export function mastGeometry(kind, detail = full) {
  const m = sketch();
  (detail === plain ? simple : detail === less ? lesser : models)[kind](m, mastKinds[kind]);
  const { points, corners, count } = m.done(), geometry = new T.InstancedBufferGeometry();
  const rows = new T.InterleavedBuffer(points, 12);
  geometry.setIndex(new T.BufferAttribute(corners, 1));
  for (const [name, size, at] of [["position", 3, 0], ["normal", 3, 3], ["tint", 3, 6], ["role", 1, 9]])
    geometry.setAttribute(name, new T.InterleavedBufferAttribute(rows, size, at));
  geometry.userData.count = count;
  return geometry;
}

// Which form a lamp takes for an eye.
export const mastForm = (x, foot, z, kind, eye, focal) =>
  Math.hypot(x - eye.x, foot + mastKinds[kind].head - eye.y, z - eye.z) * unseen > off * focal ? less : full;

// Resolves once they can draw without waiting. `show` takes the lamps in reach:
// x, foot, z, cosine and sine of the yaw, and the kind of each. Both forms have the
// same list, and each picture takes every lamp in its view from one of them.
export async function mastMeshes(scene, link) {
  let detail = full, pixels = Infinity;
  const kinds = mastKinds.length, meshes = [];
  const rows = mastKinds.map(() => new T.InstancedInterleavedBuffer(new Float32Array(most * 5), 5).setUsage(T.DynamicDrawUsage));
  for (const form of [full, less]) for (const [kind, lanes] of rows.entries()) {
    const levels = (form === full ? [full, plain] : [less]).map((one) => mastGeometry(kind, one));
    for (const level of levels) {
      level.setAttribute("anchor", new T.InterleavedBufferAttribute(lanes, 3, 0));
      level.setAttribute("turn", new T.InterleavedBufferAttribute(lanes, 2, 3));
      level.instanceCount = 0;
    }
    const mesh = new T.Mesh(levels[0], material), { array } = lanes;
    mesh.name = "masts";
    mesh.userData.levels = levels;
    mesh.frustumCulled = false;
    mesh.visible = false;
    mesh.userData.fit = clipCopies(mesh, 1, null, (i, eye) => detail === plain || mastForm(array[5 * i], array[5 * i + 1], array[5 * i + 2], kind, eye, pixels) === form, true);
    skipInMirrors(mesh);
    meshes.push(mesh);
  }
  await link?.(meshes);
  scene.add(...meshes);
  function turnOn() {
    for (const [i, mesh] of meshes.entries()) {
      const { instanceCount } = mesh.geometry;
      if (detail !== none && i < kinds) mesh.geometry = mesh.userData.levels[detail];
      mesh.geometry.instanceCount = instanceCount;
      mesh.visible = instanceCount > 0 && (i < kinds ? detail !== none : detail === full);
    }
  }
  return {
    meshes,
    seen(above, focal) {
      growth.value = mastGrowth(above, focal);
      pixels = focal;
      if (detail !== (detail = mastDetail(above, focal))) turnOn();
    },
    show(lamps, count, width) {
      const counts = rows.map(() => 0);
      for (let i = 0; i < count * width; i += width) {
        const kind = lamps[i + 5];
        if (counts[kind] === most) continue;
        for (let k = 0; k < 5; k++) rows[kind].array[5 * counts[kind] + k] = lamps[i + k];
        counts[kind]++;
      }
      for (const [kind, lanes] of rows.entries()) {
        const boxes = new Float32Array(counts[kind] * 6);
        for (let i = 0; i < counts[kind]; i++) {
          const [x, foot, z] = lanes.array.subarray(5 * i, 5 * i + 3);
          boxes.set([x - 1.1, foot, z - 1.1, x + 1.1, foot + mastKinds[kind].head + 0.8, z + 1.1], 6 * i);
        }
        for (const mesh of [meshes[kind], meshes[kind + kinds]]) {
          mesh.geometry.instanceCount = counts[kind];
          mesh.userData.fit(boxes);
        }
        if (!counts[kind]) continue;
        lanes.clearUpdateRanges();
        lanes.addUpdateRange(0, 5 * counts[kind]);
        lanes.needsUpdate = true;
      }
      turnOn();
    },
  };
}
