import * as T from "three";
import { drawOrder } from "./domain/draw-order.js";
import { daylight } from "./lighting.js";

// Simulated herring gulls. Local metres over the market, the harbour basins
// and the islands. Keep the low sweeps away from the obelisk and use separate
// altitude bands over the ferry masts.
// [east, south, height, radii, signed speed, phase]
export const patrols = [
  [804, 758, 10, 32, 22, 9.5, 1.6],
  [811, 769, 15, 33, 25, -10.2, 4.1],
  [847, 779, 19, 54, 36, 11, 0],
  [921, 799, 23, 45, 37, 12, 4.3],
  [944, 813, 19, 39, 43, 11.6, 2.8],
  [908, 904, 25, 77, 89, -12.6, 2.9],
  [1047, 1031, 21, 94, 65, 12, 1.9],
  [1570, 1570, 23, 88, 82, -13.1, 1],
  [1624, 1614, 18, 87, 67, -12, 0],
  [2431, 2692, 23, 72, 49, 11.3, 5.2],
  [2491, 2733, 19, 50, 41, -11.9, 3.2],
  [2509, 2732, 15, 48, 36, -10.5, 0.3],
];
// Where a flock gathers on the rising air: [east, south, height, birds].
for (const [k, [x, z, height, birds]] of [
  [840, 800, 24, 6], [990, 900, 30, 5], [1200, 1260, 30, 5], [1500, 1480, 26, 6], [-1420, 2700, 34, 5],
  [-650, 1660, 34, 5], [1960, 1900, 15, 5], [2170, 2360, 14, 5], [2480, 2760, 30, 5], [2300, 3400, 22, 5],
  [2650, 4030, 20, 5], [1480, 60, 24, 4], [1300, -300, 24, 4],
].entries())
  for (let i = 0; i < birds; i++) {
    const turn = i % 3 ? 1 : -1, size = 17 + ((i * 7 + k * 5) % 6) * 6;
    patrols.push([x + 13 * Math.sin(i * 2.4 + k), z + 13 * Math.cos(i * 2.4 + k), height + 2.6 * i, size, size * (0.72 + 0.09 * (i % 4)), turn * (8.6 + (i % 4) * 0.8), i * 1.9 + k]);
  }
// Birds at rest: [east, south, height of the bollard cap or rock below].
export const perches = [
  [838.9, 794.6, 1.38], [859.2, 808.4, 1.39], [886.8, 806.8, 1.5], [928.9, 798.1, 1.38], [823.8, 954.4, 1.38], [822.6, 852.7, 1.52],
  [1966, 1893, 2.67], [1962, 1905, 1.58], [1973, 1899, 3.19], [1950, 1900, 0.93],
];
const flockSize = 40, trail = 5;

// Body points along local -Z. A tapered breast, grey saddle, flared tail,
// yellow bill and black-tipped primaries give a readable 1.42 m silhouette.
function plumage() {
  const vertices = [],
    colors = [],
    indices = [];
  const white = [0.98, 0.985, 0.99],
    grey = [0.5, 0.57, 0.64];
  const tip = [0.11, 0.13, 0.15],
    bill = [1, 0.72, 0.17];
  let row = 0;
  for (const [z, y, w, h] of [
    [-0.31, 0.036, 0.002, 0.002],
    [-0.29, 0.042, 0.01, 0.011],
    [-0.245, 0.046, 0.014, 0.015],
    [-0.23, 0.05, 0.034, 0.033],
    [-0.19, 0.048, 0.043, 0.043],
    [-0.13, 0.013, 0.043, 0.047],
    [-0.06, 0, 0.066, 0.068],
    [0.06, 0, 0.063, 0.057],
    [0.19, 0.017, 0.032, 0.022],
    [0.272, 0.032, 0.083, 0.005],
    [0.302, 0.032, 0.071, 0.003],
    [0.314, 0.032, 0.002, 0.001],
  ]) {
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5,
        up = Math.cos(a);
      vertices.push(w * Math.sin(a), y + h * up, z);
      colors.push(
        ...(row < 3 ? bill : row >= 6 && row <= 8 && up > 0.3 ? grey : white),
        0,
      );
      if (row) {
        const j = row * 10 + i,
          k = row * 10 + ((i + 1) % 10);
        indices.push(j - 10, j, k, j - 10, k, k - 10);
      }
    }
    row++;
  }
  for (const side of [-1, 1]) {
    for (const [span, front, back, shade] of [
      [0.035, -0.07, 0.105, grey],
      [0.12, -0.078, 0.118, grey],
      [0.22, -0.094, 0.116, grey],
      [0.34, -0.116, 0.09, grey],
      [0.43, -0.1, 0.086, grey],
      [0.52, -0.06, 0.094, grey],
      [0.585, -0.013, 0.112, tip],
      [0.65, 0.045, 0.134, tip],
      [0.688, 0.096, 0.15, white],
      [0.712, 0.15, 0.158, tip],
    ]) {
      const n = vertices.length / 3;
      for (let i = 0; i < 3; i++) {
        vertices.push(
          side * span,
          [0.019, 0.029, 0.011][i],
          [front, front * 0.32 + back * 0.68, back][i],
        );
        colors.push(...(i === 2 && shade === grey ? white : shade), 1);
        if (span > 0.035 && i) {
          const j = n + i;
          indices.push(j - 4, j - 3, j, j - 4, j, j - 1);
        }
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  geo.setAttribute("feather", new T.Float32BufferAttribute(colors, 4));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function flock() {
  const geo = plumage();
  geo.setAttribute(
    "bend",
    new T.InstancedBufferAttribute(
      new Float32Array(flockSize * 4),
      4,
    ).setUsage(T.DynamicDrawUsage),
  );
  const material = new T.ShaderMaterial({
    defines: { MOVES: 1 },
    side: T.DoubleSide,
    transparent: true,
    forceSinglePass: true,
    vertexShader: `
      attribute vec4 feather;
      attribute vec4 bend;
      varying vec3 p, tint, smoothN;
      varying vec4 local;
      varying vec3 back;
      void main() {
        vec3 q = position;
        if(feather.w > .5) {
          float arm = max(0., abs(q.x)-.035);
          vec2 offset = min(.305, arm)*bend.xy + max(0.,arm-.305)*bend.zw;
          q.xy = vec2(sign(q.x)*(.035+offset.x), q.y+offset.y);
        }
        local = vec4(position,feather.w);
        smoothN = mat3(instanceMatrix)*normal;
        tint = feather.rgb;
        back = instanceMatrix[1].xyz;
        vec4 world = instanceMatrix*vec4(q,1.);
        p = world.xyz-cameraPosition;
        gl_Position = projectionMatrix*viewMatrix*world;
      }`,
    fragmentShader: `
      varying vec3 p, tint, smoothN;
      varying vec4 local;
      varying vec3 back;
      void main(){
        vec3 n = normalize(cross(dFdx(p),dFdy(p)));
        vec3 base = tint;
        float eye = distance(local.yz,vec2(.055,-.214));
        float aa = max(.0001,fwidth(eye));
        if(local.w < .5){
          n = normalize(smoothN);
          float pupil = 1.-smoothstep(.004-aa*.5,.004+aa*.5,eye);
          base = mix(base,vec3(.06,.046,.025),pupil*step(.02,abs(local.x)));
        }else{
          // The slate mantle only covers the back. Below, the wing is white
          // and daylight glows through the thin trailing feathers.
          float under = step(dot(n,back),0.);
          float dark = 1.-smoothstep(.2,.42,tint.r);
          base = mix(base,mix(vec3(.90,.92,.94),vec3(.30,.33,.36),dark),under);
          // Overlapping primary feathers, fading below pixel resolution.
          float vane = abs(local.x)*32.-max(0.,abs(local.x)-.35)*local.z*34.;
          float lines = .5+.5*cos(vane*6.283);
          base *= 1.-.13*lines*lines*smoothstep(-.02,.105,local.z)
                  *(1.-smoothstep(5.,22.,length(p)));
        }
        float sun = max(0.,dot(n,sunVector));
        vec3 c = base*(vec3(.62,.68,.77)*skyLight+sun*vec3(.47,.40,.31)*sunLight);
        float d = length(p);
        gl_FragColor = vec4(c, smoothstep(.8,2.4,d)*(1.-smoothstep(185.,285.,d)));
      }`,
  });
  const mesh = new T.InstancedMesh(geo, material, flockSize);
  mesh.name = "Harbour gulls";
  mesh.renderOrder = drawOrder.gulls;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.frustumCulled = false;
  return mesh;
}

export function installGulls(scene) {
  const bird = new T.Object3D(),
    sphere = new T.Sphere(bird.position, 0.8);
  const clip = new T.Matrix4(),
    frustum = new T.Frustum();
  let count;
  const mesh = flock();
  mesh.visible = false;
  scene.add(mesh);
  // Bank with centripetal acceleration. The wing tips lag behind the
  // shoulders during bursts of flapping between glides.
  function fly(i, phase, t, drift, vx, vz, climb, curve, effort) {
    const v = Math.sqrt(vx * vx + vz * vz);
    bird.rotation.set(Math.atan2(climb, v), Math.atan2(-vx, -vz), -Math.atan(curve), "YXZ");
    bird.scale.setScalar(1);
    bird.updateMatrix();
    mesh.setMatrixAt(count, bird.matrix);
    const beat = t * (17 + (i % 5) * 0.9) + phase;
    const burst = T.MathUtils.smoothstep(Math.sin(drift * 1.6) + effort, 0.48, 0.95);
    // Gliding wings rise at the arm and droop at the hand, and never lock.
    const arm = 0.17 + 0.03 * Math.sin(drift * 2.3) + burst * (0.08 + 0.56 * Math.sin(beat));
    const wrist = -0.17 + burst * (0.04 + 0.85 * Math.sin(beat - 0.75));
    mesh.geometry.attributes.bend.setXYZW(count++, Math.cos(arm), Math.sin(arm), Math.cos(wrist), Math.sin(wrist));
  }
  function seen(eye) {
    return count < flockSize && bird.position.distanceToSquared(eye) <= 286 ** 2 && frustum.intersectsSphere(sphere);
  }
  return (camera, t, vehicles) => {
    const eye = camera.position;
    mesh.visible = false;
    if (!daylight.value || eye.y > 320 || eye.x < -1800 || eye.z < -700 || eye.x > 3100 || eye.z > 4400) return;
    count = 0;
    frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    for (let i = 0; i < patrols.length; i++) {
      const path = patrols[i];
      if ((eye.x - path[0]) ** 2 + (eye.z - path[1]) ** 2 > 390 ** 2) continue;
      const [x, z, height, a, b, speed, phase] = path;
      const omega = (2 * speed) / (a + b);
      const angle = omega * t + phase,
        drift = 0.53 * t + i * 1.4;
      const c = Math.cos(angle),
        s = Math.sin(angle);
      // The first birds keep clear of masts and stalls. The rest wander: a
      // slower loop on top of the circle, so no two rounds are the same.
      const w = i < 12 ? 0 : 0.34 * a, slow = omega * 0.41, swing = slow * t + phase * 2.1;
      bird.position.set(x + a * c + w * Math.sin(swing), height + 1.25 * Math.sin(drift), z + b * s + w * Math.cos(swing));
      if (!seen(eye)) continue;
      const vx = -a * omega * s + w * slow * Math.cos(swing),
        vz = b * omega * c - w * slow * Math.sin(swing);
      const ax = -a * omega * omega * c - w * slow * slow * Math.sin(swing),
        az = -b * omega * omega * s - w * slow * slow * Math.cos(swing);
      fly(i, phase, t, drift, vx, vz, 0.6625 * Math.cos(drift), (vx * az - vz * ax) / (9.81 * Math.sqrt(vx * vx + vz * vz)), 0);
    }
    // A ferry under way draws a loose string of birds over its wake.
    if (vehicles) for (const v of vehicles) {
      if (v.mode !== "ferry" || !(v.speed > 1.6) || (eye.x - v.x) ** 2 + (eye.z - v.z) ** 2 > 300 ** 2) continue;
      const turn = ((v.angle + (v.reverse ? 180 : 0)) * Math.PI) / 180, fx = Math.sin(turn), fz = -Math.cos(turn);
      for (let i = 0; i < trail; i++) {
        const p = 0.31 * t + i * 2.3, q = 0.23 * t + i * 1.7;
        const across = (i % 2 ? 1 : -1) * 7 + 5.5 * Math.sin(p), aft = 11 + 6 * i + 5 * Math.sin(q);
        const side = 5.5 * 0.31 * Math.cos(p), along = v.speed - 5 * 0.23 * Math.cos(q);
        bird.position.set(v.x - fx * aft - fz * across, 9.5 + 1.1 * i + 1.5 * Math.sin(0.47 * t + i), v.z - fz * aft + fx * across);
        if (!seen(eye)) continue;
        fly(i, i * 2.2, t, 0.53 * t + i * 1.9, fx * along - fz * side, fz * along + fx * side, 0.7 * Math.cos(0.47 * t + i), -0.055 * Math.sin(p) * 5.5 * 0.31, 0.35);
      }
    }
    for (let i = 0; i < perches.length; i++) {
      const [x, z, y] = perches[i];
      bird.position.set(x, y + 0.09, z);
      if (!seen(eye)) continue;
      // Wings shut against the body, chest up, with a look around.
      bird.rotation.set(0.3, 2.2 + 0.5 * Math.sin(Math.floor(t * 0.4 + i * 1.7) * 2.1) + 0.3 * i, 0, "YXZ");
      bird.scale.setScalar(0.92);
      bird.updateMatrix();
      mesh.setMatrixAt(count, bird.matrix);
      mesh.geometry.attributes.bend.setXYZW(count++, 0.12, -0.02, 0.03, -0.05);
    }
    if (count) {
      mesh.visible = true;
      mesh.count = count;
      mesh.instanceMatrix.needsUpdate = true;
      mesh.geometry.attributes.bend.needsUpdate = true;
    }
  };
}
