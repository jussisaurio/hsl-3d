import * as T from "three";
import lights from "../station-hall-lights.json" with { type: "json" };
import { addRoom } from "../domain/indoors.js";
import { levels } from "../domain/metro-way.js";
import { armShops, atExit, belts, exitA, exitRoom, ring, shops } from "../domain/station-tunnel.js";
import { drawOrder } from "../domain/draw-order.js";
import { workerJob } from "../infrastructure/worker-job.js";
import { daylight } from "../lighting.js";
import { stationPaint } from "./station-paint.js";
import { lightMap, partGeometry, signPlates, stepGeometry, wayMaterial, wayUniforms } from "../metro-way.js";
import { pictureOnly } from "./card-only.js";
import { armFolk, tunnelFolk } from "../simulation/tunnel-folk.js";
import { frontDoor, nameBoards } from "../station-front.js";
import { uploadSlot } from "../uploads.js";

// The passages round the compass level with exit A (domain/station-tunnel.js), a part of
// the way down to the metro. They come when somebody walks up to them, see metro-way.js.
const shape = (what) => workerJob(() => new Worker(new URL("../metro-mesh.worker.js", import.meta.url), { type: "module" }), what);
// Only what is mapped: the metro, the letters of the exits, the names of the shops.
function pictures() {
  const canvas = document.createElement("canvas"), g = canvas.getContext("2d"), names = [...shops, ...armShops], rows = 3 + names.length;
  canvas.width = 512; canvas.height = rows * 64;
  g.textBaseline = "middle";
  const board = (row, words, second, letters, arrow) => {
    const y = row * 64;
    g.fillStyle = "#eef0ee"; g.fillRect(0, y, 512, 64); g.fillStyle = "#d2182a"; g.fillRect(0, y, 512, 36);
    g.fillStyle = "#fff"; g.font = "bold 25px Arial"; g.fillText(words, 48, y + 19); const wide = g.measureText(words).width;
    g.font = "24px Arial"; g.fillText(second, 62 + wide, y + 19);
    g.fillStyle = "#17305a"; g.font = "bold 24px Arial"; g.fillText(arrow, 14, y + 51);
    for (const [i, letter] of letters.entries()) { g.fillStyle = "#17305a"; g.fillRect(48 + i * 38, y + 40, 30, 22); g.fillStyle = "#fff"; g.font = "bold 19px Arial"; g.fillText(letter, 56 + i * 38, y + 52); }
  };
  board(0, "Metro", "Rautatientori  Järnvägstorget", [], "↓"); board(1, "Ulos", "Ut   Exit", ["A"], "↑"); board(2, "Ulos", "Ut   Exit", ["J", "K", "L"], "↑");
  for (const [i, { name }] of names.entries()) {
    const y = (3 + i) * 64;
    g.fillStyle = "#f3f0e8"; g.fillRect(0, y, 512, 64);
    // Red letters on white at Hesburger, as on the photographs. The others are plain.
    g.fillStyle = name === "Hesburger" ? "#c4122b" : "#23262a"; g.font = "36px Arial"; g.textAlign = "center"; g.fillText(name, 256, y + 33); g.textAlign = "left";
  }
  const map = pictureOnly(new T.CanvasTexture(canvas));
  map.anisotropy = 4;
  return [map, rows];
}
export async function stationTunnel(link) {
  const [own, exit, baked, exitBaked] = await Promise.all([shape("ring"), shape("exit A"), lightMap("/hall-rautatientori-ring-light.webp"), lightMap("/hall-rautatientori-a-way-light.webp")]);
  const group = new T.Group(), eyeAt = new T.Vector3(), eyeBack = new T.Vector3(), eyeQuarter = new T.Vector3(), moving = [];
  const paint = (map, key, eye, flights) => {
    const two = [flights[0], flights[1] ?? flights[0]], turn = two.map((f) => new T.Vector4(f.flat, f.run, f.depth, 0));
    two.forEach((f, i) => moving.push([turn[i], f.seconds]));
    return wayUniforms(map, lights[key], eye, turn, two.map((f) => new T.Vector4(f.from, f.to, f.high, f.low)), stationPaint);
  };
  const uniforms = paint(baked, "Rautatientori ring", eyeAt, belts), back = paint(baked, "Rautatientori ring", eyeBack, belts), out = paint(exitBaked, "Rautatientori A way", eyeQuarter, [exitA.wells[0].own.flight]);
  const [picture, rows] = pictures(), glass = new T.Mesh(partGeometry(own.clear), wayMaterial(uniforms, { CLEAR: true }, true));
  glass.renderOrder = drawOrder.metroGlass;
  const walls = new T.Mesh(partGeometry(own.solid), wayMaterial(uniforms)), steps = new T.Mesh(stepGeometry(own.treads), wayMaterial(back, { TREADS: true }));
  const shell = new T.Mesh(partGeometry(exit.solid), wayMaterial(out)), stairs = new T.Mesh(stepGeometry(exit.treads), wayMaterial(out, { TREADS: true })), board = signPlates(exit.signs.map((sign) => ({ ...sign, row: 0 })), picture, rows);
  const [inner, outer] = [true, false].map((inside) => frontDoor(exitA.doors, inside)), names = nameBoards({ name: "Rautatientori", swedish: "Järnvägstorget", doors: exitA.doors });
  // The steps are placed by the shader, so three cannot know where they are.
  const { center: { x, y, z }, radius } = walls.geometry.boundingSphere;
  steps.geometry.boundingSphere = new T.Sphere(new T.Vector3(-x, y, -z), radius);
  stairs.geometry.boundingSphere = shell.geometry.boundingSphere;
  steps.rotation.y = Math.PI;
  for (const mesh of [shell, stairs, board, inner, outer, names]) mesh.rotation.y = Math.PI / 2;
  const below = [walls, glass, steps, shell, stairs, board, inner, signPlates(own.signs, picture, rows)], street = [outer, names];
  group.add(...below, ...street);
  for (const mesh of below) mesh.visible = false;
  for (const map of [baked, exitBaked, picture]) { await uploadSlot(); link.upload(map); }
  await link.ready(group.children);
  const rooms = [], folk = tunnelFolk(), others = armFolk(), nobody = [];
  let down = false;
  return {
    group,
    open() { rooms.push(addRoom({ ...ring, people: (eye, time, level) => (down ? [...folk(time, level), ...others(time, level)] : nobody) }), addRoom(exitRoom)); },
    // Whether somebody is behind the doors of exit A or on its stairs.
    inside: (eye) => !!atExit(eye.x, eye.z, eye.y)?.inside,
    // `eye` in the metres of the hall, `inside` whether it is anywhere below the street.
    update(eye, inside, seconds) {
      eyeAt.copy(eye); eyeBack.set(-eye.x, eye.y, -eye.z); eyeQuarter.set(-eye.z, eye.y, eye.x);
      down = inside && eye.y > levels.compass + 0.5;
      for (const mesh of below) mesh.visible = down;
      for (const mesh of street) mesh.visible = !inside;
      for (const { material } of [inner, outer]) material.uniforms.day.value = +daylight.value;
      for (const [belt, lasts] of moving) belt.w = seconds / lasts % 1;
    },
    release() {
      for (const leave of rooms) leave();
      for (const map of [baked, exitBaked, picture, names.material.uniforms.picture.value]) map.dispose();
      for (const { geometry, material } of group.children) { geometry.dispose(); material.dispose(); }
      group.removeFromParent();
    },
  };
}
