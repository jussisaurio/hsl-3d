import * as T from "three";
import lights from "../station-hall-lights.json" with { type: "json" };
import { addRoom } from "../domain/indoors.js";
import { levels } from "../domain/metro-way.js";
import { inWest, mouth, westExits, westRooms } from "../domain/west-passage.js";
import { workerJob } from "../infrastructure/worker-job.js";
import { daylight } from "../lighting.js";
import { lightMap, partGeometry, signPlates, slats, wayMaterial, wayUniforms } from "../metro-way.js";
import { frontDoor, nameBoards } from "../station-front.js";
import { uploadSlot } from "../uploads.js";
import { westFolk } from "../simulation/west-folk.js";
import { pictureOnly } from "./card-only.js";
import { stationPaint } from "./station-paint.js";
import { exitBoard, giveBack } from "./station-tunnel.js";

// The passage from Rautatientori to Sokos and Forum with exits S and F (domain/west-passage.js),
// a part of the way down to the metro. It comes when somebody is near it, above or below.
const shape = (what) => workerJob(() => new Worker(new URL("../metro-mesh.worker.js", import.meta.url), { type: "module" }), what);
// Only what is mapped: the letters of the exits and the names of both houses.
const rows = [["Ulos", "Ut   Exit", ["F", "S"], "↑"], ["Ulos", "Ut   Exit", ["F", "S"], "↑"], ["Sokos", "", [], "↑"], ["Forum", "", [], "↑"], ["Ulos", "Ut   Exit", ["F"], "↑"]];
function pictures() {
  const canvas = document.createElement("canvas"), g = canvas.getContext("2d");
  canvas.width = 512; canvas.height = rows.length * 64;
  g.textBaseline = "middle";
  rows.forEach((row, i) => exitBoard(g, i * 64, ...row));
  const map = pictureOnly(new T.CanvasTexture(canvas));
  map.anisotropy = 4;
  return map;
}
// Nothing moves here. The shader wants to know of two escalators all the same.
const still = [0, 1].map(() => new T.Vector4(0, 1, 1, 0));
export async function westPassage(link) {
  const [own, baked, parts, maps] = await Promise.all([
    shape("west"), lightMap("/hall-rautatientori-west-light.webp"),
    Promise.all(westExits.map((_, i) => shape({ west: i }))), Promise.all(westExits.map(([{ file }]) => lightMap(`/hall-${file}-way-light.webp`))),
  ]);
  const group = new T.Group(), eyeAt = new T.Vector3(), picture = pictures();
  const paint = (map, key, eye) => wayMaterial(wayUniforms(map, lights[key], eye, still, still, stationPaint));
  const shutter = slats([{ ...mouth, u: mouth.u - 0.03 }]);
  const ways = westExits.map(([{ name, doors }, frame], i) => {
    const eye = new T.Vector3(), shell = new T.Mesh(partGeometry(parts[i].solid), paint(maps[i], name + " way", eye)), [inner, outer] = [true, false].map((inside) => frontDoor(doors, inside)), names = nameBoards({ name: "Rautatientori", swedish: "Järnvägstorget", doors });
    for (const mesh of [shell, inner, outer, names]) { mesh.rotation.y = frame.turn; mesh.position.set(frame.at[0], 0, frame.at[1]); }
    return { frame, eye, below: [shell, inner], street: [outer, names], doors: [inner, outer], names };
  });
  const below = [new T.Mesh(partGeometry(own.solid), paint(baked, "Rautatientori west", eyeAt)), signPlates(own.signs, picture, rows.length), shutter, ...ways.flatMap((way) => way.below)], street = ways.flatMap((way) => way.street);
  group.add(...below, ...street);
  for (const mesh of below) mesh.visible = false;
  for (const map of [baked, ...maps, picture]) { await uploadSlot(); link.upload(map); }
  await link.ready(group.children);
  const rooms = [], folk = westFolk(), nobody = [];
  let down = false;
  return {
    group,
    open() { const [passage, ...stairs] = westRooms; rooms.push(addRoom({ ...passage, people: (eye, time, level) => (down ? folk(time, level) : nobody) }), ...stairs.map(addRoom)); },
    inside: (eye) => inWest(eye.x, eye.z, eye.y),
    // `eye` in the metres of the hall, `inside` whether it is anywhere below the street, and
    // `ring` whether the passages of the station are here.
    update(eye, inside, ring) {
      eyeAt.copy(eye);
      down = inside && eye.y > levels.compass + 0.5;
      for (const { frame, eye: turned } of ways) { const [x, z] = frame.inside([eye.x, eye.z]); turned.set(x, eye.y, z); }
      for (const mesh of below) mesh.visible = inside;
      shutter.visible = inside && !ring;
      for (const mesh of street) mesh.visible = !inside;
      for (const { material } of ways.flatMap((way) => way.doors)) material.uniforms.day.value = +daylight.value;
    },
    release: () => giveBack(group, rooms, [baked, ...maps, picture, ...ways.map(({ names }) => names.material.uniforms.picture.value)]),
  };
}
