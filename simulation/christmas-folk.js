import { aisles } from "../domain/christmas-square.js";
import { pedestrian } from "./pedestrian-state.js";
import { stream } from "./street-random.js";
import { attendance } from "../domain/attendance.js";

const coats = [[0.5, 0.12, 0.17], [0.11, 0.16, 0.22], [0.36, 0.34, 0.29], [0.1, 0.28, 0.28], [0.718, 0.32, 0.16], [0.6, 0.58, 0.52], [0.15, 0.235, 0.32], [0.77, 0.57, 0.13]];

// People of the Christmas market. Strollers use the paths between the huts
// like any pavement. Sellers and those who stop to look stay where they are.
export function marketFolk(prepare, entry, { huts, carousel, spruce }) {
  const lanes = aisles.slice(0, 3).flatMap(({ path }) => [...path, 5, 0, 0]);
  const group = prepare(entry, lanes), random = stream(2412);
  const stand = (x, z, yaw) => group.people.push(pedestrian({
    corridor: group.corridor, attendance: attendance(Math.floor(random() * 1e6)) * 0.6,
    seller: true, locked: true, walk: 0, x, z, px: x, pz: z, ax: x, az: z, yaw, phase: random(),
    size: 0.86 + random() * 0.19, skin: Math.sqrt(random()), hair: random(), coat: coats[Math.floor(random() * coats.length)],
  }));
  for (const { x, z, yaw } of huts) {
    const fx = -Math.sin(yaw), fz = Math.cos(yaw), out = Math.atan2(fx, fz);
    if (random() < 0.8) stand(x + 0.25 * fx + (random() - 0.5) * fz, z + 0.25 * fz - (random() - 0.5) * fx, out);
    for (let u = -0.9 + 0.5 * random(); u < 1.2; u += 0.75 + 0.7 * random())
      if (random() < 0.42) stand(x + 1.95 * fx + u * fz, z + 1.95 * fz - u * fx, out + Math.PI + 0.5 * (random() - 0.5));
  }
  const ring = ({ x, z }, radius, count) => {
    for (let i = 0; i < count; i++) {
      const a = ((i + 0.6 * random()) * 2 * Math.PI) / count, r = radius + 0.7 * random();
      stand(x + r * Math.cos(a), z + r * Math.sin(a), Math.atan2(-Math.cos(a), -Math.sin(a)));
    }
  };
  ring(carousel, carousel.radius + 0.6, 9);
  ring(spruce, 3.6, 6);
  return group;
}
