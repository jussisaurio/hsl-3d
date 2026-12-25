import * as T from "three";
import { assetFetch as fetch } from "./asset-url.js";
import light from "./great-hall-light.json" with { type: "json" };
import { hallBoard } from "./great-hall-board.js";
import { hallMeshes } from "./great-hall-meshes.js";
import { clipSurvey, surveyBounds } from "./survey-view.js";
import { hallFragment, hallVertex, partOf } from "./great-hall-shader.js";
import { farLight, openHall } from "./domain/hall-door.js";
import { createHallFolk } from "./simulation/hall-folk.js";
import { stationWalls as walls } from "./domain/monuments.js";
import { inside as plan, site, sunHeights, sunTurns } from "./domain/great-hall.js";
import { stand, leave, minerals } from "./landmarks.js";
import { daylight, sky } from "./lighting.js";
import { sunUniforms } from "./sunlight.js";
import { linkReady } from "./optics.js";
import { warmup } from "./presentation/warmup-state.js";
import { uploadSlot } from "./uploads.js";

// The inside of the central station, brought when the visitor is near. The
// municipal model has solid walls where the doors are: the hall takes the front
// between the portal's piers and the whole wall to the platforms.
// See `stationWalls` in domain/monuments.js.
const colours = [
  [0.80, 0.72, 0.55], [0.79, 0.715, 0.56], [0.43, 0.42, 0.405], [0.10, 0.16, 0.135], [0.34, 0.19, 0.105], [0.66, 0.49, 0.21], [1, 0.95, 0.84],
  [0.09, 0.10, 0.10], [0.36, 0.20, 0.15], [0.80, 0.86, 0.90], [0.82, 0.74, 0.57], [0.30, 0.22, 0.16], [0.555, 0.445, 0.365], [0.62, 0.72, 0.74], [0.13, 0.17, 0.19],
];
// How far the eye opens up inside, for the sky, the lamps and what the walls
// and the floor give back of the sun.
const gains = { GAIN: "22.", LAMPS: "2.4", SUNGAIN: "26.", HAZE: true };

// One layer for each light. They arrive one a frame, so that none is felt.
async function lightMap(renderer) {
  const response = await fetch("/great-hall-light.bin");
  if (!response.ok) throw Error("Light of the station hall unavailable");
  const all = await response.blob();
  const { width, height, lengths } = light;
  const map = new T.DataArrayTexture(null, width, height, lengths.length);
  map.format = T.RedFormat;
  map.minFilter = map.magFilter = T.LinearFilter;
  map.source.dataReady = false;
  map.needsUpdate = true;
  let from = 0;
  for (const [layer, length] of lengths.entries()) {
    const picture = await createImageBitmap(all.slice(from, from += length, "image/webp"), { premultiplyAlpha: "none", colorSpaceConversion: "none" });
    await uploadSlot();
    renderer.copyTextureToTexture(new T.Texture(picture), map, null, new T.Vector3(0, 0, layer));
    picture.close();
  }
  return map;
}

const degree = Math.PI / 180;
// The place between two baked values, with the weight of the upper one.
function between(steps, value) {
  let i = 0;
  while (i < steps.length - 2 && value > steps[i + 1]) i++;
  return [i, Math.min(1, Math.max(0, (value - steps[i]) / (steps[i + 1] - steps[i])))];
}

// Whole triangles of an index whose first corner fits.
function pick(index, fits) {
  const list = [];
  for (let i = 0; i < index.length; i += 3) if (fits(index[i])) list.push(index[i], index[i + 1], index[i + 2]);
  return new index.constructor(list);
}
function ball(position, index) {
  const box = new T.Box3(), at = new T.Vector3();
  for (const v of index) box.expandByPoint(at.fromArray(position, 3 * v));
  return box.getBoundingSphere(new T.Sphere());
}

export async function greatHall(renderer, camera, scene) {
  const group = new T.Group(), { solid, clear } = hallMeshes(), baked = await lightMap(renderer);
  group.position.set(site.x, 0, site.z);
  group.rotation.y = site.yaw;
  group.updateMatrixWorld(true);
  const uniforms = {
    daylight, minerals, ...sunUniforms,
    colours: { value: colours.map((c) => new T.Vector3(...c)) },
    baked: { value: baked }, lightSize: { value: new T.Vector2(light.width, light.height) }, peaks: { value: light.peaks },
    sunLayers: { value: new T.Vector4(2, 2, 2, 2) }, sunShares: { value: new T.Vector4() }, sunAt: { value: new T.Vector3(0, 1, 0) }, eyeAt: { value: new T.Vector3() }, haze: { value: 0.007 },
    // How far the eye has got used to the light of the hall.
    used: { value: 1 },
  };
  const inside = [];
  for (const [part, sets] of [[solid, { PART: [0, 1, 2, 3] }], [clear, { CLEAR: [false, true] }]]) {
    const { position, normal, lit, ids, index, inner } = part, transparent = part === clear;
    const attributes = { position: new T.BufferAttribute(position, 3), normal: new T.BufferAttribute(normal, 3, true), lit: new T.BufferAttribute(lit, 2), finish: new T.BufferAttribute(ids, 1) };
    const within = index.subarray(0, inner), outer = index.subarray(inner);
    for (const [name, kinds] of Object.entries(sets)) for (const kind of kinds) {
      const chosen = !kind ? outer : transparent ? within : pick(within, (v) => partOf(ids[v]) === kind), defines = { [name]: transparent || kind };
      if (!chosen.length) continue;
      const geometry = new T.BufferGeometry();
      for (const key in attributes) geometry.setAttribute(key, attributes[key]);
      geometry.setIndex(new T.BufferAttribute(chosen, 1));
      geometry.boundingSphere = ball(position, chosen);
      const mesh = new T.Mesh(geometry, new T.ShaderMaterial({
        vertexShader: hallVertex, fragmentShader: hallFragment, uniforms, defines: { ...gains, ...defines }, transparent, depthWrite: !transparent, side: T.DoubleSide,
      }));
      if (kind) inside.push(mesh);
      // From the square one sees a corner of the hall. The surfaces come in the order they stand.
      if (kind && !transparent) clipSurvey(mesh, surveyBounds(position, 3, chosen), undefined, true);
      group.add(mesh);
    }
  }
  const board = hallBoard(), parts = [...group.children];
  group.add(board.mesh);
  await linkReady(renderer, group.children, camera, 1, scene);
  const back = new T.Matrix4().copy(group.matrixWorld).invert();
  let drawn = "";
  const lamp = farLight({
    bring: async () => { uniforms.baked.value = await lightMap(renderer); },
    drop: () => uniforms.baked.value.dispose(),
  });
  return {
    group,
    // The walls stay, for the city has a gap in their place.
    lit: (range, now) => lamp.there(range, now),
    open() { stand([walls]); openHall({ ...plan, people: createHallFolk() }); },
    update(eye) {
      board.update(uniforms.eyeAt.value.copy(eye).applyMatrix4(back));
      const { x: across, y: level, z: out } = uniforms.eyeAt.value;
      // Seen from the street the hall is dim. It brightens on the way in, by
      // place and not by time, so a still picture stays still.
      const from = Math.max(out - 0.5, -56 - out, Math.abs(across) - 34, level - 23);
      // From elsewhere than the square, the platforms and the hall itself only
      // the wall to the platforms can be seen.
      const near = from <= 0 || (level < 45 && (out > 0 ? out < 190 : out < -50 && out > -170));
      for (const mesh of inside) mesh.visible = near;
      uniforms.used.value = 1 - 0.38 * Math.min(1, Math.max(0, from / 7));
      const [x, y, z] = sky.sunRay.value, now = `${x},${y},${z}`;
      if (now === drawn) return;
      drawn = now;
      const { x: u, y: up, z: w } = uniforms.sunAt.value.set(x, y, z).transformDirection(back);
      const turn = Math.atan2(u, w) / degree, height = Math.asin(Math.min(1, up)) / degree;
      const [i, s] = between(sunTurns, turn), [j, t] = between(sunHeights, height), rows = sunHeights.length;
      const layer = (a, b) => 2 + a * rows + b;
      uniforms.sunLayers.value.set(layer(i, j), layer(i, j + 1), layer(i + 1, j), layer(i + 1, j + 1));
      // The window looks south: past its sides no light comes through.
      const fade = Math.min(1, Math.max(0, (88 - Math.abs(turn)) / 24)) * Math.min(1, Math.max(0, (height + 1) / 4));
      uniforms.sunShares.value.set((1 - s) * (1 - t), (1 - s) * t, s * (1 - t), s * t).multiplyScalar(fade);
    },
    release() {
      openHall();
      leave([walls]);
      lamp.end();
      for (const { geometry, material } of parts) { geometry.dispose(); material.dispose(); }
      board.release();
    },
  };
}
