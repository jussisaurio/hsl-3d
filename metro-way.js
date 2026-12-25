import * as T from "three";
import { assetFetch as fetch } from "./asset-url.js";
import light from "./metro-way-light.json" with { type: "json" };
import { deck, doors, escalators, house, levels, flights, passage, wayDown } from "./domain/metro-way.js";
import { addRoom } from "./domain/indoors.js";
import { site } from "./domain/great-hall.js";
import { minerals } from "./landmarks.js";
import { wayMeshes } from "./metro-way-meshes.js";
import { wayFragment, wayVertex } from "./metro-way-shader.js";
import { below } from "./presentation/underground.js";
import { linkReady } from "./optics.js";
import { createMetroFolk } from "./simulation/metro-folk.js";
import { uploadSlot } from "./uploads.js";

// The passages, stairs and escalators between the square and the metro, brought
// when somebody comes near one of the entrances.
const colours = [
  [0.80, 0.795, 0.77], [0.74, 0.745, 0.735], [0.20, 0.20, 0.205], [0.15, 0.15, 0.155], [1, 1, 1], [0.52, 0.535, 0.54], [0.035, 0.036, 0.038], [0.46, 0.45, 0.435],
  [0.5, 0.6, 0.6], [0.74, 0.73, 0.70], [0.29, 0.185, 0.12], [0.115, 0.115, 0.12], [0.72, 0.72, 0.70], [0.125, 0.125, 0.13], [0.85, 0.66, 0.12], [0.16, 0.165, 0.17],
];

async function lightMap() {
  const response = await fetch("/metro-way-light.webp");
  if (!response.ok) throw Error("Light of the way to the metro unavailable");
  const picture = await createImageBitmap(await response.blob(), { premultiplyAlpha: "none", colorSpaceConversion: "none" });
  const map = new T.Texture(picture);
  map.format = T.RedFormat;
  map.minFilter = map.magFilter = T.LinearFilter;
  map.generateMipmaps = map.flipY = false;
  map.needsUpdate = true;
  return map;
}
function stepGeometry(treads) {
  const lane = [], step = [], chart = [], index = [];
  for (const t of treads) for (let j = -1; j <= t.steps; j++) {
    const { x, y, w, h } = t.chart;
    // The top of a step and its front. A negative place in the map marks the front.
    for (const front of [0, 1]) {
      const from = lane.length / 4;
      for (const [along, next] of front ? [[1, 0], [1, 1]] : [[0, 0], [1, 0]]) for (const side of [-1, 1]) {
        lane.push(t.flight, t.way, t.w, t.half); step.push(j, along, side, next); chart.push(front ? -Math.max(x, 0.001) : x, y, w, h);
      }
      index.push(from, from + 2, from + 1, from + 1, from + 2, from + 3);
    }
  }
  const geometry = new T.BufferGeometry();
  // Three wants to know how many corners there are.
  geometry.setAttribute("position", new T.BufferAttribute(new Uint8Array(lane.length / 4 * 3), 3));
  for (const [name, values] of Object.entries({ lane, step, chart })) geometry.setAttribute(name, new T.BufferAttribute(new Float32Array(values), 4));
  geometry.setIndex(index);
  return geometry;
}
// Names and letters that are mapped: the station and its two entrances.
function signPicture() {
  const canvas = document.createElement("canvas"), g = canvas.getContext("2d");
  canvas.width = 1024; canvas.height = 384;
  const text = (words, x, y, font, colour, wide) => { g.font = font; g.fillStyle = colour; g.fillText(words, x, y, wide); };
  g.textBaseline = "middle";
  for (const row of [0, 1, 2]) {
    g.fillStyle = "#eef0ee"; g.fillRect(0, row * 128, 1024, 128);
    g.fillStyle = "#d2182a"; g.fillRect(0, row * 128, 1024, 74);
  }
  text("Rautatientori", 190, 39, "bold 44px Arial", "#fff"); text("Järnvägstorget", 486, 39, "44px Arial", "#fff");
  text("Central Railway Station", 795, 40, "italic 30px Arial", "#fff", 220);
  text("Metro", 100, 167, "bold 46px Arial", "#fff"); text("Rautatientori  Järnvägstorget", 262, 167, "38px Arial", "#fff");
  g.fillStyle = "#fff"; g.fillRect(16, 138, 58, 54); text("M", 23, 167, "bold 50px Arial", "#d2182a");
  text("↓", 26, 229, "bold 44px Arial", "#17305a");
  text("Ulos", 100, 295, "bold 46px Arial", "#fff"); text("Ut   Exit", 218, 295, "44px Arial", "#fff");
  for (const [i, code] of ["K", "L"].entries()) { g.fillStyle = "#17305a"; g.fillRect(100 + i * 74, 336, 58, 44); text(code, 116 + i * 74, 360, "bold 36px Arial", "#fff"); }
  text("↑", 26, 359, "bold 44px Arial", "#17305a");
  const map = new T.CanvasTexture(canvas);
  map.anisotropy = 4;
  return map;
}
function signGeometry(signs) {
  const position = [], uv = [], index = [];
  for (const { at, way: [u, w], size: [wide, high], row } of signs) {
    const n = position.length / 3;
    for (const [s, t] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { position.push(at[0] + u * wide * s, at[1] + high * t, at[2] + w * wide * s); uv.push(s, 1 - (row + 1 - t) / 3); }
    index.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(position, 3));
  geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geometry.setIndex(index);
  return geometry;
}

export async function metroWay(renderer, camera, scene) {
  const { solid, clear, treads, signs } = wayMeshes(), baked = await lightMap();
  const group = new T.Group(), eyeAt = new T.Vector3();
  group.position.set(site.x, 0, site.z);
  group.rotation.y = site.yaw;
  group.updateMatrixWorld(true);
  const belts = flights.map((f) => new T.Vector4(f.flat, f.run, f.depth, 0));
  const uniforms = {
    minerals, baked: { value: baked }, peak: { value: light.peak }, lightSize: { value: new T.Vector2(light.width, light.height) }, eyeAt: { value: eyeAt },
    colours: { value: colours.map((c) => new T.Vector3(...c)) }, belts: { value: belts }, ends: { value: flights.map((f) => new T.Vector4(f.from, f.to, f.high, f.low)) },
  };
  const material = (defines, transparent = false) => new T.ShaderMaterial({ vertexShader: wayVertex, fragmentShader: wayFragment, uniforms, defines, transparent, depthWrite: !transparent, side: T.DoubleSide });
  for (const [part, defines, transparent] of [[solid, {}, false], [clear, { CLEAR: true }, true]]) {
    const geometry = new T.BufferGeometry();
    geometry.setAttribute("position", new T.BufferAttribute(part.position, 3));
    geometry.setAttribute("normal", new T.BufferAttribute(part.normal, 3, true));
    geometry.setAttribute("lit", new T.BufferAttribute(part.lit, 2));
    geometry.setAttribute("finish", new T.BufferAttribute(part.ids, 1));
    // The ramps under the steps were only for the light.
    geometry.setIndex(new T.BufferAttribute(part.index.slice(0, part.inner), 1));
    geometry.computeBoundingSphere();
    group.add(new T.Mesh(geometry, material(defines, transparent)));
  }
  const steps = new T.Mesh(stepGeometry(treads), material({ TREADS: true }));
  steps.frustumCulled = false;
  const picture = signPicture(), plates = new T.Mesh(signGeometry(signs), new T.ShaderMaterial({
    uniforms: { picture: { value: picture } },
    vertexShader: "varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",
    fragmentShader: "uniform sampler2D picture;varying vec2 st;void main(){gl_FragColor=vec4(texture2D(picture,st).rgb*.96,1.);}",
  }));
  // Slats before the platform, while there is none.
  const shutter = new T.Mesh(new T.PlaneGeometry(house.panes[1] - house.panes[0], 2.6).rotateY(Math.PI / 2), new T.ShaderMaterial({
    vertexShader: "varying float y;void main(){y=position.y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",
    fragmentShader: "varying float y;void main(){float d=fract(y/.09);gl_FragColor=vec4(vec3(.20,.205,.21)*(.55+.45*smoothstep(0.,.25,d))*(1.-.3*smoothstep(.7,1.,d)),1.);}",
  }));
  shutter.position.set(house.west + 0.12, levels.platform + 1.3, (house.panes[0] + house.panes[1]) / 2);
  group.add(steps, plates, shutter);
  await uploadSlot();
  renderer.initTexture(baked);
  await uploadSlot();
  renderer.initTexture(picture);
  await linkReady(renderer, group.children, camera, 1, scene);
  const back = new T.Matrix4().copy(group.matrixWorld).invert();
  const folk = createMetroFolk((f) => belts[flights.indexOf(f)].w), nobody = [];
  // For the sound. The street is muted below it and the halls ring more than the passages.
  const place = { inside: false, speed: 0, tunnel: 1, hall: 1, crowd: 0.35, escalators };
  let leave, inside = false;
  function leaveIt() { below.walk(false); below.sheltered = false; below.place = undefined; }
  return {
    group,
    open() {
      below.add(group);
      leave = addRoom({ ...wayDown, people: (eye, time, level) => (inside ? folk(time, level) : nobody) });
    },
    // `seconds` moves the steps, at the speed that carries a walker.
    update(eye, seconds) {
      eyeAt.copy(eye).applyMatrix4(back);
      shutter.visible = !doors.open;
      // From the street nobody down here can be seen.
      inside = eye.y < 3.6 && wayDown.floor(eye.x, eye.z, eye.y) > -Infinity;
      // Past the first corner nothing of the city shows any more.
      const deep = inside && eyeAt.z > passage.north + 0.4;
      below.walk(deep);
      below.sheltered = inside;
      place.tunnel = deep ? 1 : 0.6;
      place.hall = eyeAt.x < deck.east + 0.1 && eyeAt.z > deck.north ? 1 : 0.6;
      below.place = inside ? place : undefined;
      flights.forEach((f, i) => { belts[i].w = seconds / f.seconds % 1; });
    },
    away: leaveIt,
    release() {
      leave?.();
      leaveIt();
      below.remove(group);
      baked.dispose(); picture.dispose();
      for (const { geometry, material } of group.children) { geometry.dispose(); material.dispose(); }
    },
  };
}
