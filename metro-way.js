import { unpackSphere } from "./presentation/tile-vertex.js";
import { clipSurvey } from "./survey-view.js";
import { drawOrder } from "./domain/draw-order.js";
import { pictureOnly } from "./presentation/card-only.js";
import { makeSmaller } from "./presentation/smaller-pictures.js";
import * as T from "three";
import { assetFetch as fetch } from "./asset-url.js";
import light from "./metro-way-light.json" with { type: "json" };
import lights from "./station-hall-lights.json" with { type: "json" };
import { cityEnds, deck, doors, escalators, house, levels, flights, rockBetween, shaft, wayDown } from "./domain/metro-way.js";
import { addRoom, deepFloor } from "./domain/indoors.js";
import { onOpenStairs } from "./domain/open-stairs.js";
import { nave, site } from "./domain/great-hall.js";
import { isBelow, lifts, stairRoom, underFloor, wellEdge } from "./domain/hall-stairs.js";
import { minerals } from "./landmarks.js";
import { workerJob } from "./infrastructure/worker-job.js";
import { wayFragment, wayVertex } from "./metro-way-shader.js";
import { stairPaint, stationPaint } from "./presentation/station-paint.js";
import { hatch } from "./presentation/behind-houses.js";
import { below } from "./presentation/underground.js";
import { linkReady } from "./optics.js";
import { createMetroFolk } from "./simulation/metro-folk.js";
import { hallStairsFolk } from "./simulation/hall-stairs-folk.js";
import { uploadSlot } from "./uploads.js";

// The passages, stairs and escalators between the square and the metro, brought
// when somebody comes near one of the entrances.
const colours = [
  [0.80, 0.795, 0.77], [0.74, 0.745, 0.735], [0.20, 0.20, 0.205], [0.15, 0.15, 0.155], [1, 1, 1], [0.52, 0.535, 0.54], [0.035, 0.036, 0.038], [0.46, 0.45, 0.435],
  [0.5, 0.6, 0.6], [0.74, 0.73, 0.70], [0.29, 0.185, 0.12], [0.115, 0.115, 0.12], [0.72, 0.72, 0.70], [0.125, 0.125, 0.13], [0.85, 0.66, 0.12], [0.16, 0.165, 0.17],
  [0.40, 0.385, 0.36], [0.42, 0.34, 0.13], [0.3, 0.3, 0.3], [0.3, 0.3, 0.3], [0.7, 0.7, 0.69],
].map((c) => new T.Vector3(...c));

export async function lightMap(file) {
  const response = await fetch(file);
  if (!response.ok) throw Error(file + " " + response.status);
  const picture = await createImageBitmap(await response.blob(), { premultiplyAlpha: "none", colorSpaceConversion: "none" });
  const map = pictureOnly(new T.Texture(picture));
  map.format = T.RedFormat;
  map.minFilter = map.magFilter = T.LinearFilter;
  map.generateMipmaps = map.flipY = false;
  map.needsUpdate = true;
  return map;
}
export function stepGeometry(treads) {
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
// The name of a station on its walls, as mapped.
export function namePicture(finnish, swedish) {
  const canvas = document.createElement("canvas"), g = canvas.getContext("2d");
  canvas.width = 1024; canvas.height = 128;
  g.fillStyle = "#eef0ee"; g.fillRect(0, 0, 1024, 128);
  g.fillStyle = "#d2182a"; g.fillRect(0, 0, 1024, 74);
  g.fillStyle = "#fff"; g.textBaseline = "middle";
  const fonts = ["bold 44px Arial", "44px Arial"], wide = [finnish, swedish].map((words, i) => { g.font = fonts[i]; return g.measureText(words).width; });
  let x = (1024 - wide[0] - 32 - wide[1]) / 2;
  for (const [i, words] of [finnish, swedish].entries()) { g.font = fonts[i]; g.fillText(words, x, 39); x += wide[i] + 32; }
  const map = pictureOnly(new T.CanvasTexture(canvas));
  makeSmaller(map);
  map.anisotropy = 4;
  return map;
}
// Names and letters that are mapped: the station and its entrances.
export function signPicture() {
  const canvas = document.createElement("canvas"), g = canvas.getContext("2d");
  canvas.width = 1024; canvas.height = 640;
  const text = (words, x, y, font, colour, wide) => { g.font = font; g.fillStyle = colour; g.fillText(words, x, y, wide); };
  g.textBaseline = "middle";
  for (const row of [0, 1, 2, 3]) {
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
  text("Rautatieasema", 100, 423, "bold 44px Arial", "#fff"); text("Järnvägsstation", 436, 423, "44px Arial", "#fff");
  g.fillStyle = "#17305a"; g.fillRect(100, 464, 58, 44); text("J", 119, 488, "bold 36px Arial", "#fff");
  text("↑", 26, 487, "bold 44px Arial", "#17305a");
  // Over the stairs in the great hall hangs a blue one, as photographs show.
  g.fillStyle = "#1243b8"; g.fillRect(0, 512, 1024, 128); g.fillStyle = "#d2182a"; g.fillRect(452, 526, 100, 100); g.fillStyle = "#fff"; g.fillRect(440, 520, 4, 112);
  text("↓", 380, 578, "bold 84px Arial", "#fff"); text("M", 466, 580, "bold 82px Arial", "#fff");
  text("Asematunneli", 580, 552, "bold 44px Arial", "#fff"); text("Stationstunneln", 580, 602, "44px Arial", "#fff");
  const map = pictureOnly(new T.CanvasTexture(canvas));
  makeSmaller(map);
  map.anisotropy = 4;
  return map;
}
const wayRows = 5;
function signGeometry(signs, rows) {
  const position = [], uv = [], index = [];
  // `part` is the piece of the row that is shown, from left to right.
  for (const { at, way: [u, w], size: [wide, high], row, part: [from, to] = [0, 1] } of signs) {
    const n = position.length / 3;
    for (const [s, t] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { position.push(at[0] + u * wide * s, at[1] + high * t, at[2] + w * wide * s); uv.push(from + (to - from) * s, 1 - (row + 1 - t) / rows); }
    index.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(position, 3));
  geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geometry.setIndex(index);
  return geometry;
}

// The surfaces of the way, or with the rails those of the platform hall of a station.
export const metroMeshes = (rails = null, station) => workerJob(() => new Worker(new URL("./metro-mesh.worker.js", import.meta.url), { type: "module" }), rails && { rails, station }, rails ? [rails] : []);
const stairMeshes = () => workerJob(() => new Worker(new URL("./metro-mesh.worker.js", import.meta.url), { type: "module" }), "stairs");
export const crossingParts = (rails, crossing) => workerJob(() => new Worker(new URL("./metro-mesh.worker.js", import.meta.url), { type: "module" }), { rails, crossing }, [rails]);
export const wayExitMeshes = (of, exit) => workerJob(() => new Worker(new URL("./metro-mesh.worker.js", import.meta.url), { type: "module" }), { of, exit }, []);
export const wayUpMeshes = (wayUp) => workerJob(() => new Worker(new URL("./metro-mesh.worker.js", import.meta.url), { type: "module" }), { wayUp }, []);
// What the way and the hall of the platform share: their surfaces and signs.
export function partGeometry(part, count = part.inner) {
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.BufferAttribute(part.position, 3));
  geometry.setAttribute("normal", new T.BufferAttribute(part.normal, 3, true));
  geometry.setAttribute("lit", new T.BufferAttribute(part.lit, 2));
  geometry.setAttribute("finish", new T.BufferAttribute(part.ids, 1));
  geometry.setIndex(new T.BufferAttribute(part.index.slice(0, count), 1));
  if (part.sphere) geometry.boundingSphere = unpackSphere(part.sphere);
  else geometry.computeBoundingSphere();
  return geometry;
}
// `paint` gives some finishes another colour, for one hall.
export const wayUniforms = (baked, light, eyeAt, belts, ends, paint = {}) => ({
  minerals, baked: { value: baked }, peak: { value: light.peak }, lightSize: { value: new T.Vector2(light.width, light.height) }, eyeAt: { value: eyeAt },
  colours: { value: colours.map((c, id) => paint[id] ? new T.Vector3(...paint[id]) : c) }, belts: { value: belts }, ends: { value: ends },
});
export const wayMaterial = (uniforms, defines = {}, transparent = false) => new T.ShaderMaterial({ vertexShader: wayVertex, fragmentShader: wayFragment, uniforms, defines, transparent, depthWrite: !transparent, side: T.DoubleSide });
export const signPlates = (signs, picture, rows = wayRows) => new T.Mesh(signGeometry(signs, rows), new T.ShaderMaterial({
  uniforms: { picture: { value: picture } },
  vertexShader: "varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",
  fragmentShader: "uniform sampler2D picture;varying vec2 st;void main(){gl_FragColor=vec4(texture2D(picture,st).rgb*.96,1.);}",
}));
export function slats(all = [{ u: house.west + 0.12, w: (house.panes[0] + house.panes[1]) / 2, half: (house.panes[1] - house.panes[0]) / 2, height: 2.6 }]) {
  const geometry = new T.BufferGeometry(), y0 = levels.platform;
  geometry.setAttribute("position", new T.Float32BufferAttribute(all.flatMap(({ u, w, half, height, y = y0, turned }) => [[-half, y], [half, y], [half, y + height], [-half, y + height]].flatMap(([s, h]) => (turned ? [u + s, h, w] : [u, h, w + s]))), 3));
  geometry.setIndex(all.flatMap((_, i) => [0, 1, 2, 0, 2, 3].map((k) => 4 * i + k)));
  return new T.Mesh(geometry, new T.ShaderMaterial({
    vertexShader: "varying float y;void main(){y=position.y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",
    fragmentShader: "varying float y;void main(){float d=fract(y/.09);gl_FragColor=vec4(vec3(.20,.205,.21)*(.55+.45*smoothstep(0.,.25,d))*(1.-.3*smoothstep(.7,1.,d)),1.);}",
    side: T.DoubleSide,
  }));
}
export function stationGroup({ x, z, yaw } = site, y = 0) {
  const group = new T.Group();
  group.position.set(x, y, z);
  group.rotation.y = yaw;
  group.updateMatrixWorld(true);
  return group;
}

export async function metroWay(renderer, camera, scene) {
  const [{ solid, clear, treads, signs }, baked, stairs, stairsBaked] = await Promise.all([metroMeshes(), lightMap("/metro-way-light.webp"), stairMeshes(), lightMap("/hall-stairs-light.webp")]);
  const group = stationGroup(), eyeAt = new T.Vector3();
  const belts = flights.map((f) => new T.Vector4(f.flat, f.run, f.depth, 0));
  const uniforms = wayUniforms(baked, light, eyeAt, belts, flights.map((f) => new T.Vector4(f.from, f.to, f.high, f.low)), stationPaint);
  // The ramps under the steps were only for the light, they end the index.
  const glass = new T.Mesh(partGeometry(clear), wayMaterial(uniforms, { CLEAR: true }, true));
  glass.renderOrder = drawOrder.metroGlass;
  group.add(new T.Mesh(partGeometry(solid), wayMaterial(uniforms)), glass);
  const [passages] = group.children;
  clipSurvey(passages, solid.boxes, undefined, true);
  // One looks down the stairs and on below a house, which presentation/behind-houses.js does not know.
  passages.userData.goesBelow = true;
  const steps = new T.Mesh(stepGeometry(treads), wayMaterial(uniforms, { TREADS: true }));
  // From the platform one sees the way only through its doors, so nothing of it is
  // drawn unless those are in the picture.
  const whole = group.children[0].geometry.boundingSphere, doorway = new T.Sphere(new T.Vector3(house.west, levels.platform + 2, shaft.middle), 5);
  // Paint the signs in the first of the three upload slots, keeping the
  // worker reply short without adding another wait on the way down.
  await uploadSlot();
  renderer.initTexture(baked);
  const picture = signPicture(), plates = signPlates(signs, picture);
  // Slats before the platform, until its hall is here.
  const shutter = slats();
  group.add(steps, plates, shutter);
  // The stairs from the great hall run north, so they lie a quarter turn round.
  const eyeTurned = new T.Vector3(), [lift] = lifts, rise = new T.Vector4(lift.flat, lift.run, lift.depth, 0), ends = new T.Vector4(lift.from, lift.to, lift.high, lift.low);
  const own = wayUniforms(stairsBaked, lights["Rautatientori J way"], eyeTurned, [rise, rise], [ends, ends], stairPaint);
  const fromHall = [new T.Mesh(partGeometry(stairs.solid), wayMaterial(own)), new T.Mesh(stepGeometry(stairs.treads), wayMaterial(own, { TREADS: true })), signPlates(stairs.signs, picture)];
  for (const mesh of fromHall) { mesh.rotation.y = Math.PI / 2; mesh.userData.goesBelow = true; }
  // The steps are placed by the shader, so three cannot know where they are.
  fromHall[1].geometry.boundingSphere = fromHall[0].geometry.boundingSphere;
  group.add(...fromHall);
  const behind = [group.children[0], group.children[1], steps, plates];
  await uploadSlot();
  renderer.initTexture(stairsBaked);
  await uploadSlot();
  renderer.initTexture(picture);
  await linkReady(renderer, group.children, camera, 1, scene);
  const back = new T.Matrix4().copy(group.matrixWorld).invert();
  const folk = createMetroFolk(), nobody = [], seen = (p) => !rockBetween(eyeAt.y, p.y);
  // For the sound. The street is muted below it and the halls ring more than the passages.
  const place = { inside: false, speed: 0, tunnel: 1, hall: 1, crowd: 0.35, escalators };
  let leave, inside = false, inHall = false, hall;
  // The passages round the compass level, and the one from there to Sokos and Forum, come when somebody
  // walks up to them, and go when he is far.
  const link = { upload: (map) => renderer.initTexture(map), ready: (meshes) => linkReady(renderer, meshes, camera, 1, scene) };
  const tended = (u, w, load) => {
    let part;
    return {
      get here() { return part?.update && part; },
      tend(eye) {
        const away = Math.hypot(eyeAt.x - u, eyeAt.z - w);
        if (!part && away < 80 && eye.y < 14) {
          part = {};
          load().then((made) => {
            if (!leave) return made.release();
            part = made;
            group.add(made.group);
            made.group.updateMatrixWorld(true);
            made.open();
          }).catch((error) => { console.warn("Station passages unavailable", error); setTimeout(() => { part = undefined; }, 20000); });
        } else if (part?.release && (away > 150 || eye.y > 60)) { part.release(); part = undefined; }
      },
    };
  };
  const tunnel = tended(-45, 30, () => import("./presentation/station-tunnel.js").then(({ stationTunnel }) => stationTunnel(link)));
  const west = tended(-160, 58, () => import("./presentation/west-passage.js").then(({ westPassage }) => westPassage(link)));
  function bringHall() {
    hall = import("./metro-hall.js").then(({ platformHall }) => platformHall((parts) => {
      const meshes = [];
      for (const part of parts) part.traverse((one) => { if (one.isMesh) meshes.push(one); });
      return linkReady(renderer, meshes, camera, 1, scene);
    }));
    hall.catch((error) => { console.warn("Platform hall unavailable", error); setTimeout(() => { hall = undefined; }, 20000); });
  }
  // Somebody may stand in the hall of another station, which says so itself.
  function leaveIt() {
    if (below.place !== place) return;
    below.walk(false);
    below.sheltered = false;
    below.place = undefined;
  }
  return {
    group,
    open() {
      below.add(group);
      doors.way = { update: (...now) => this.update(...now), people: folk };
      const rooms = [
        addRoom({ ...wayDown, people: (eye, time, level) => (inside ? folk(time, level).filter(seen) : nobody) }),
        addRoom({ ...stairRoom, people: (eye, time, level) => ((inside && eyeAt.y > levels.deck) || inHall ? hallStairsFolk(time, level, inHall) : nobody) }),
      ];
      hatch.edge = (eye) => underFloor(eye.x, eye.z, eye.y) ? wellEdge : null;
      hatch.below = isBelow;
      leave = () => { for (const out of rooms) out(); hatch.edge = null; };
    },
    // `seconds` moves the steps, at the speed that carries a walker.
    update(eye, seconds) {
      eyeAt.copy(eye).applyMatrix4(back);
      const { x: u, y, z: w } = eyeAt, outside = y < levels.platform + 3 && (u < house.west - 0.5 || w < shaft.north - 0.5 || w > shaft.south + 0.5 || u > house.east);
      for (const { geometry } of behind) geometry.boundingSphere = outside ? doorway : whole;
      shutter.visible = !doors.open;
      // From the street nobody down here can be seen.
      tunnel.tend(eye); west.tend(eye);
      const atA = !!(tunnel.here?.inside(eye) || west.here?.inside(eye));
      inside = atA || (eye.y < 3.6 && deepFloor(eye.x, eye.z, eye.y) > -Infinity && !onOpenStairs(eye.x, eye.z, eye.y));
      if (inside && !hall) bringHall();
      inHall = !inside && y < nave.spring && Math.abs(u) < 19 && w < 6 && w > -37;
      eyeTurned.set(-w, y, u);
      for (const mesh of fromHall) mesh.visible = inHall || (inside && y > levels.deck);
      // Past the first corner nothing of the city shows any more.
      const deep = atA || (inside && eyeAt.z > cityEnds);
      below.walk(deep);
      below.sheltered = inside;
      place.tunnel = deep ? 1 : 0.6;
      place.hall = eyeAt.x < deck.east + 0.1 && eyeAt.z > deck.north ? 1 : 0.6;
      below.place = inside ? place : undefined;
      tunnel.here?.update(eyeAt, inside, seconds, !!west.here); west.here?.update(eyeAt, inside, !!tunnel.here);
      rise.w = seconds / lift.seconds % 1;
      flights.forEach((f, i) => { belts[i].w = seconds / f.seconds % 1; });
    },
    away: leaveIt,
    release() {
      tunnel.here?.release(); west.here?.release();
      leave?.();
      leave = undefined;
      doors.way = undefined;
      leaveIt();
      below.remove(group);
      baked.dispose(); stairsBaked.dispose(); picture.dispose();
      for (const { geometry, material } of group.children) { geometry.dispose(); material.dispose(); }
    },
  };
}
