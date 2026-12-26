import * as T from "three";
import lights from "../station-hall-lights.json" with { type: "json" };
import { addRoom } from "../domain/indoors.js";
import { levels } from "../domain/metro-way.js";
import { armShops, atExit, belts, ceiling, exitRooms, exits, passages, ring, shops } from "../domain/station-tunnel.js";
import { drawOrder } from "../domain/draw-order.js";
import { footDoors, openStairs } from "../domain/open-stairs.js";
import { workerJob } from "../infrastructure/worker-job.js";
import { daylight } from "../lighting.js";
import { stationPaint } from "./station-paint.js";
import { lightMap, partGeometry, signPlates, slats, stepGeometry, wayMaterial, wayUniforms } from "../metro-way.js";
import { pictureOnly } from "./card-only.js";
import { armFolk, cityFolk, tunnelFolk } from "../simulation/tunnel-folk.js";
import { frontDoor, nameBoards } from "../station-front.js";
import { uploadSlot } from "../uploads.js";

// The passages round the compass level with exits A and B and the way to Citycenter (domain/station-tunnel.js), a part of
// the way down to the metro. They come when somebody walks up to them, see metro-way.js.
const shape = (what) => workerJob(() => new Worker(new URL("../metro-mesh.worker.js", import.meta.url), { type: "module" }), what);
// A board in the way of the metro, 512 by 64 dots, from the line `y` down.
export function exitBoard(g, y, words, second, letters, arrow) {
  g.fillStyle = "#eef0ee"; g.fillRect(0, y, 512, 64); g.fillStyle = "#d2182a"; g.fillRect(0, y, 512, 36);
  g.fillStyle = "#fff"; g.font = "bold 25px Arial"; g.fillText(words, 48, y + 19); const wide = g.measureText(words).width;
  g.font = "24px Arial"; g.fillText(second, 62 + wide, y + 19);
  g.fillStyle = "#17305a"; g.font = "bold 24px Arial"; g.fillText(arrow, 14, y + 51);
  for (const [i, letter] of letters.entries()) { g.fillStyle = "#17305a"; g.fillRect(48 + i * 38, y + 40, 30, 22); g.fillStyle = "#fff"; g.font = "bold 19px Arial"; g.fillText(letter, 56 + i * 38, y + 52); }
}
// The first rows are named in presentation/station-tunnel-meshes.js. Only what is mapped: the metro, the letters of the exits, the names of the shops.
function pictures() {
  const canvas = document.createElement("canvas"), g = canvas.getContext("2d"), names = [...shops, ...armShops], boards = 4 + openStairs.length, rows = boards + names.length;
  canvas.width = 512; canvas.height = rows * 64;
  g.textBaseline = "middle";
  const board = (row, ...what) => exitBoard(g, row * 64, ...what);
  board(0, "Metro", "Rautatientori  Järnvägstorget", [], "↓"); board(1, "Ulos", "Ut   Exit", ["A", "B"], "↑"); board(2, "Ulos", "Ut   Exit", ["J", "K", "L"], "↑"); board(3, "Citycenter", "", [], "→");
  for (const [i, { code }] of openStairs.entries()) board(4 + i, "Ulos", "Ut   Exit", [code], "↑");
  for (const [i, { name }] of names.entries()) {
    const y = (boards + i) * 64;
    g.fillStyle = "#f3f0e8"; g.fillRect(0, y, 512, 64);
    // Red letters on white at Hesburger, as on the photographs. The others are plain.
    g.fillStyle = name === "Hesburger" ? "#c4122b" : "#23262a"; g.font = "36px Arial"; g.textAlign = "center"; g.fillText(name, 256, y + 33); g.textAlign = "left";
  }
  const map = pictureOnly(new T.CanvasTexture(canvas));
  map.anisotropy = 4;
  return [map, rows];
}
// Closes the rooms of a part of the station and gives its meshes and pictures back.
export function giveBack(group, rooms, maps) {
  for (const leave of rooms) leave();
  for (const map of maps) map.dispose();
  for (const { geometry, material } of group.children) { geometry.dispose(); material.dispose(); }
  group.removeFromParent();
}
export async function stationTunnel(link) {
  const [own, baked, parts, maps] = await Promise.all([
    shape("ring"), lightMap("/hall-rautatientori-ring-light.webp"),
    Promise.all(exits.map((_, i) => shape({ exit: i }))), Promise.all(exits.map(([{ file }]) => lightMap(`/hall-${file}-way-light.webp`))),
  ]);
  const group = new T.Group(), eyeAt = new T.Vector3(), eyeBack = new T.Vector3(), eyeQuarter = new T.Vector3(), eyeTurned = new T.Vector3(), moving = [];
  const paint = (map, key, eye, flights) => {
    const two = [flights[0], flights[1] ?? flights[0]], turn = two.map((f) => new T.Vector4(f.flat, f.run, f.depth, 0));
    two.forEach((f, i) => moving.push([turn[i], f.seconds]));
    return wayUniforms(map, lights[key], eye, turn, two.map((f) => new T.Vector4(f.from, f.to, f.high, f.low)), stationPaint);
  };
  const uniforms = paint(baked, "Rautatientori ring", eyeAt, belts), back = paint(baked, "Rautatientori ring", eyeBack, belts);
  const [picture, rows] = pictures(), glass = new T.Mesh(partGeometry(own.clear), wayMaterial(uniforms, { CLEAR: true }, true));
  glass.renderOrder = drawOrder.tunnelGlass;
  const walls = new T.Mesh(partGeometry(own.solid), wayMaterial(uniforms)), steps = new T.Mesh(stepGeometry(own.treads), wayMaterial(back, { TREADS: true }));
  // Each exit as it is below, and its doors as one sees them from the street.
  const ways = exits.map(([{ name, doors, wells }, { turn }], i) => {
    const { solid, treads, signs } = parts[i], { flight, k } = wells[0].own, lit = (eye) => paint(maps[i], name + " way", eye, [flight]), out = lit(turn ? eyeQuarter : eyeAt);
    const shell = new T.Mesh(partGeometry(solid), wayMaterial(out)), stairs = new T.Mesh(stepGeometry(treads), wayMaterial(k > 0 ? out : lit(eyeTurned), { TREADS: true })), board = signPlates(signs.map((sign) => ({ ...sign, row: 0 })), picture, rows);
    stairs.geometry.boundingSphere = shell.geometry.boundingSphere;
    // An escalator that rises to the south lies half round once more.
    if (k < 0) { const { center: { x, y, z }, radius } = shell.geometry.boundingSphere; stairs.geometry.boundingSphere = new T.Sphere(new T.Vector3(-x, y, -z), radius); }
    const [inner, outer] = [true, false].map((inside) => frontDoor(doors, inside)), names = nameBoards({ name: name === "Citycenter" ? name : "Rautatientori", swedish: name === "Citycenter" ? "" : "Järnvägstorget", doors });
    return { stairs, turn, half: k < 0 ? Math.PI : 0, below: [shell, stairs, board, inner], street: [outer, names], doors: [inner, outer], names };
  });
  // The steps are placed by the shader, so three cannot know where they are.
  const { center: { x, y, z }, radius } = walls.geometry.boundingSphere;
  steps.geometry.boundingSphere = new T.Sphere(new T.Vector3(-x, y, -z), radius);
  steps.rotation.y = Math.PI;
  for (const way of ways) for (const mesh of [...way.below, ...way.street]) mesh.rotation.y = way.turn + (mesh === way.stairs ? way.half : 0);
  // The other side of the doors at the foot of the open stairs.
  const feet = frontDoor(footDoors, true);
  // Slats before the passage to the west until that is here (presentation/west-passage.js).
  const { far } = passages, shutter = slats([{ u: far[0] + 0.03, w: (far[2] + far[3]) / 2, half: (far[3] - far[2]) / 2, height: ceiling - levels.deck, y: levels.deck }]);
  const below = [walls, glass, steps, feet, signPlates(own.signs, picture, rows), shutter, ...ways.flatMap((way) => way.below)], street = ways.flatMap((way) => way.street);
  group.add(...below, ...street);
  for (const mesh of below) mesh.visible = false;
  for (const map of [baked, ...maps, picture]) { await uploadSlot(); link.upload(map); }
  await link.ready(group.children);
  const rooms = [], folk = tunnelFolk(), others = armFolk(), shoppers = cityFolk(), nobody = [];
  let down = false;
  return {
    group,
    open() { rooms.push(addRoom({ ...ring, people: (eye, time, level) => (down ? [...folk(time, level), ...others(time, level), ...shoppers(time, level)] : nobody) }), ...exitRooms.map(addRoom)); },
    // Whether somebody is behind the doors of an exit or on its stairs.
    inside: (eye) => !!atExit(eye.x, eye.z, eye.y)?.inside,
    // `eye` in the metres of the hall, `inside` whether it is anywhere below the street.
    // and `west` whether the passage beyond is here.
    update(eye, inside, seconds, west) {
      eyeAt.copy(eye); eyeBack.set(-eye.x, eye.y, -eye.z); eyeQuarter.set(-eye.z, eye.y, eye.x); eyeTurned.set(eye.z, eye.y, -eye.x);
      down = inside && eye.y > levels.compass + 0.5;
      for (const mesh of below) mesh.visible = down;
      shutter.visible = down && !west;
      for (const mesh of street) mesh.visible = !inside;
      for (const { material } of [feet, ...ways.flatMap((way) => way.doors)]) material.uniforms.day.value = +daylight.value;
      for (const [belt, lasts] of moving) belt.w = seconds / lasts % 1;
    },
    release: () => giveBack(group, rooms, [baked, ...maps, picture, ...ways.map(({ names }) => names.material.uniforms.picture.value)]),
  };
}
