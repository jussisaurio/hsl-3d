import * as T from "three";
import { daylight } from "./lighting.js";
import { heightAt } from "./terrain.js";

// Simulated herring gulls. Local metres over the market, South Harbour and
// the Suomenlinna ferry approaches. Keep the low sweeps away from the obelisk
// and use separate altitude bands over the ferry masts.
// [east, south, height, radii, signed speed, phase]
const patrols = [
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

// Gulls at rest on the coping of the market quay, folded into the wind.
// [east, south, heading]. The last three stand on the paving behind it.
const rests = [
  [809, 764, 2.5], [812.6, 763.9, 2.9], [829.2, 763, 2.2], [857.4, 808.9, 2.7],
  [861, 808.7, 2.4], [868.5, 808.3, 3.1], [884.2, 807.3, 2.6], [899.4, 806.6, 2.2],
  [921, 805.5, 2.8], [866, 803.8, 1.2], [873.5, 802.6, 3.6], [890.4, 801.9, 2.3],
];
// The coping stands a little above the ground behind it, as the quays do.
const perch = (x, z, i) => i > 8 ? heightAt(x, z) :
  Math.max(0.88, heightAt(x, z) + 0.21, heightAt(x, z - 0.95) + 0.12);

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
      new Float32Array((patrols.length + rests.length) * 4),
      4,
    ).setUsage(T.DynamicDrawUsage),
  );
  const material = new T.ShaderMaterial({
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
  const mesh = new T.InstancedMesh(geo, material, patrols.length + rests.length);
  mesh.name = "Harbour gulls";
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.frustumCulled = false;
  return mesh;
}

export function installGulls(scene) {
  const bird = new T.Object3D(),
    sphere = new T.Sphere(bird.position, 0.8);
  const quayside = new T.Sphere(new T.Vector3(865, 1, 788), 63);
  const clip = new T.Matrix4(),
    frustum = new T.Frustum();
  const mesh = flock();
  mesh.visible = false;
  scene.add(mesh);
  return (camera, t) => {
    const eye = camera.position;
    mesh.visible = false;
    if (
      !daylight.value ||
      eye.y > 320 ||
      eye.x < 400 ||
      eye.z < 400 ||
      eye.x > 2900 ||
      eye.z > 3100
    )
      return;
    let count = 0;
    frustum.setFromProjectionMatrix(
      clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    );
    for (let i = 0; i < patrols.length; i++) {
      const path = patrols[i];
      if ((eye.x - path[0]) ** 2 + (eye.z - path[1]) ** 2 > 390 ** 2) continue;
      const [x, z, height, a, b, speed, phase] = path;
      const omega = (2 * speed) / (a + b);
      const angle = omega * t + phase,
        drift = 0.53 * t + i * 1.4;
      const c = Math.cos(angle),
        s = Math.sin(angle);
      bird.position.set(x + a * c, height + 1.25 * Math.sin(drift), z + b * s);
      if (bird.position.distanceToSquared(eye) > 286 ** 2) continue;
      if (!frustum.intersectsSphere(sphere)) continue;
      // Bank with centripetal acceleration. The wing tips lag behind
      // the shoulders during brief bursts of flapping between glides.
      const vx = -a * omega * s,
        vz = b * omega * c;
      const v = Math.sqrt(vx * vx + vz * vz);
      bird.rotation.set(
        Math.atan2(0.6625 * Math.cos(drift), v),
        Math.atan2(-vx, -vz),
        -Math.atan((a * b * omega ** 3) / (9.81 * v)),
        "YXZ",
      );
      bird.updateMatrix();
      mesh.setMatrixAt(count, bird.matrix);
      const beat = t * (21 + i * 0.31) + phase;
      const burst = T.MathUtils.smoothstep(Math.sin(drift * 1.6), 0.48, 0.95);
      const arm = 0.19 + burst * 0.59 * Math.sin(beat);
      const wrist = -0.16 + burst * 0.85 * Math.sin(beat - 0.65);
      mesh.geometry.attributes.bend.setXYZW(
        count++,
        Math.cos(arm),
        Math.sin(arm),
        Math.cos(wrist),
        Math.sin(wrist),
      );
    }
    if (quayside.center.distanceToSquared(eye) < 170 ** 2 && frustum.intersectsSphere(quayside))
      for (let i = 0; i < rests.length; i++) {
        const [x, z, heading] = rests[i];
        // Now and then one shuffles round, bends down or shakes its wings.
        const mood = Math.sin(t * 0.23 + i * 2.4), stoop = T.MathUtils.smoothstep(Math.sin(t * 0.9 + i * 1.9), 0.9, 0.99);
        const shake = T.MathUtils.smoothstep(Math.sin(t * 0.31 + i * 3.3), 0.985, 0.999);
        bird.position.set(x, perch(x, z, i) + 0.085, z);
        bird.rotation.set(0.16 - 0.75 * stoop, heading + 0.35 * mood, 0, "YXZ");
        bird.updateMatrix();
        mesh.setMatrixAt(count, bird.matrix);
        mesh.geometry.attributes.bend.setXYZW(count++, 0.10 + 0.5 * shake, 0.06 + 0.4 * shake, 0.02 + 0.4 * shake, -0.12 + 0.3 * shake * Math.sin(t * 19));
      }
    if (count) {
      mesh.visible = true;
      mesh.count = count;
      mesh.instanceMatrix.needsUpdate = true;
      mesh.geometry.attributes.bend.needsUpdate = true;
    }
  };
}
