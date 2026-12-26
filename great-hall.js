import * as T from "three";
import { drawOrder } from "./domain/draw-order.js";
import { assetFetch as fetch } from "./asset-url.js";
import light from "./great-hall-light.json" with { type: "json" };
import { hallBoard } from "./great-hall-board.js";
import { clipSurvey, surveyBounds } from "./survey-view.js";
import { hallFragment, hallVertex } from "./great-hall-shader.js";
import { farLight, openHall } from "./domain/hall-door.js";
import { createHallFolk } from "./simulation/hall-folk.js";
import { stationWalls as walls } from "./domain/monuments.js";
import { inside as plan, site } from "./domain/great-hall.js";
import { layersFor, layersOf, lightRoom, sunLight } from "./domain/hall-light.js";
import { stand, leave, minerals } from "./landmarks.js";
import { daylight, sky } from "./lighting.js";
import { sunUniforms } from "./sunlight.js";
import { linkReady } from "./optics.js";
import { warmup } from "./presentation/warmup-state.js";
import { uploadSlot } from "./uploads.js";
import { workerJob } from "./infrastructure/worker-job.js";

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

// One layer for each light: sky, lamps and twenty places of the sun, of which four count at
// a time. Only those that count are opened, one a frame. All of them were 69 MB to the card
// for everybody who came near the station.
async function lightMap(renderer) {
  const response = await fetch("/great-hall-light.bin");
  if (!response.ok) throw Error("Light of the station hall unavailable");
  const all = await response.blob();
  const { width, height, lengths } = light;
  const map = new T.DataArrayTexture(null, width, height, lightRoom), peaks = light.peaks.map(() => 0);
  map.format = T.RedFormat;
  map.minFilter = map.magFilter = T.LinearFilter;
  map.source.dataReady = false;
  map.needsUpdate = true;
  const here = layersOf(lengths.length, lightRoom, async (layer, place) => {
    const from = lengths.slice(0, layer).reduce((a, b) => a + b, 0);
    const picture = await createImageBitmap(all.slice(from, from + lengths[layer], "image/webp"), { premultiplyAlpha: "none", colorSpaceConversion: "none" });
    await uploadSlot();
    renderer.copyTextureToTexture(new T.Texture(picture), map, null, new T.Vector3(0, 0, place));
    peaks[place] = light.peaks[layer];
    picture.close();
  });
  return { map, here, peaks };
}

// Built on the page they took a tenth of a second on a slow phone, in the middle of a drag.
const hallSurfaces = () => workerJob(() => new Worker(new URL("./metro-mesh.worker.js", import.meta.url), { type: "module" }), "great hall");
const ball = ([a, b, c, d, e, f]) => new T.Box3(new T.Vector3(a, b, c), new T.Vector3(d, e, f)).getBoundingSphere(new T.Sphere());

export async function greatHall(renderer, camera, scene) {
  const group = new T.Group(), [[solid, clear], first] = await Promise.all([hallSurfaces(), lightMap(renderer)]);
  group.position.set(site.x, 0, site.z);
  group.rotation.y = site.yaw;
  group.updateMatrixWorld(true);
  const back = new T.Matrix4().copy(group.matrixWorld).invert(), towards = new T.Vector3();
  const present = () => sunLight(towards.copy(sky.sunRay.value).transformDirection(back));
  let baked = first;
  await baked.here.bring(layersFor(present()));
  const uniforms = {
    daylight, minerals, ...sunUniforms,
    colours: { value: colours.map((c) => new T.Vector3(...c)) },
    baked: { value: baked.map }, lightSize: { value: new T.Vector2(light.width, light.height) }, peaks: { value: baked.peaks },
    sunLayers: { value: new T.Vector4(2, 2, 2, 2) }, sunShares: { value: new T.Vector4() }, sunAt: { value: new T.Vector3(0, 1, 0) }, eyeAt: { value: new T.Vector3() }, haze: { value: 0.007 },
    // How far the eye has got used to the light of the hall.
    used: { value: 1 },
  };
  const inside = [];
  for (const part of [solid, clear]) {
    const { position, normal, lit, ids, draws } = part, transparent = part === clear;
    const attributes = { position: new T.BufferAttribute(position, 3), normal: new T.BufferAttribute(normal, 3, true), lit: new T.BufferAttribute(lit, 2), finish: new T.BufferAttribute(ids, 1) };
    for (const { kind, index, box } of draws) {
      const defines = transparent ? { CLEAR: true } : { PART: kind };
      const geometry = new T.BufferGeometry();
      for (const key in attributes) geometry.setAttribute(key, attributes[key]);
      geometry.setIndex(new T.BufferAttribute(index, 1));
      geometry.boundingSphere = ball(box);
      const mesh = new T.Mesh(geometry, new T.ShaderMaterial({
        vertexShader: hallVertex, fragmentShader: hallFragment, uniforms, defines: { ...gains, ...defines }, transparent, depthWrite: !transparent, side: T.DoubleSide,
      }));
      if (transparent) mesh.renderOrder = drawOrder.hallGlass;
      if (kind) inside.push(mesh);
      // From the square one sees a corner of the hall. The surfaces come in the order they stand.
      if (kind && !transparent) clipSurvey(mesh, surveyBounds(position, 3, index), undefined, true);
      group.add(mesh);
    }
  }
  const board = hallBoard(), parts = [...group.children];
  group.add(board.mesh);
  await linkReady(renderer, group.children, camera, 1, scene);
  let drawn = "";
  const lamp = farLight({
    bring: async () => {
      const next = await lightMap(renderer);
      await next.here.bring(layersFor(present()));
      baked = next;
      uniforms.baked.value = next.map;
      uniforms.peaks.value = next.peaks;
      drawn = "";
    },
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
      const light = sunLight(towards.set(x, y, z).transformDirection(back));
      // The light from before stays until the new one is there.
      const there = baked.here.all(layersFor(light));
      if (!there && drawn) return;
      drawn = there ? now : "";
      const { places, shares } = baked.here.sun(light);
      uniforms.sunAt.value.copy(towards);
      uniforms.sunLayers.value.set(...places);
      uniforms.sunShares.value.set(...shares);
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
