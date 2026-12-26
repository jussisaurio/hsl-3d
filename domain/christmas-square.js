import { cathedral } from "./landmarks.js";
import { emperor, terrace } from "./senate-square.js";

// The market on Senate Square, in station tile metres. The huts line the two
// diagonal paths and the southern one, so people walk between the counters
// as on any other day. The spruce and the carousel stand between the paths.
export const hut = Object.freeze({ halfLength: 1.62, halfDepth: 1.3, pitch: 3.75, offset: 3.75, eaves: 2.2, ridge: 3.05 });
export const signs = Object.freeze([
  "GLÖGI", "PIPARIT", "VILLASUKAT", "KYNTTILÄT", "JOULUTÄHDET", "PUULELUT", "HUNAJA", "HIMMELIT",
  "SUKLAA", "KRANSSIT", "LASIPALLOT", "RIISIPUURO", "SAIPPUAT", "TONTTULAKIT", "LEIVOKSET", "KÄSITYÖT",
]);
// What lies on the counter for each sign: 0 drinks, 1 bakes, 2 wool, 3 ornaments.
export const goods = Object.freeze([0, 1, 2, 3, 3, 3, 1, 3, 1, 3, 3, 0, 3, 2, 1, 2]);

const { x, z, yaw } = cathedral.survey, c = Math.cos(yaw), s = Math.sin(yaw);
// Metres along the cathedral's own axes, from the middle of its dome.
const fromDome = (u, w) => ({ x: x + u * c + w * s, z: z - u * s + w * c });
export const statue = { ...fromDome(...emperor), radius: terrace.wall + 0.4 };
export const spruce = { ...fromDome(0, 84.2), radius: 1.9, height: 17.5 };
export const carousel = { ...fromDome(-16.5, 104), radius: 4.1 };

// Path, then where its rows begin and end, and which sides are lined.
export const aisles = Object.freeze([
  { path: [719, 503, 687, 559], from: 19.5, to: 55.5, sides: [-1, 1] },
  { path: [768, 507, 732, 557], from: 13, to: 52, sides: [-1, 1] },
  { path: [681, 555, 789, 554], from: 66, to: 100, sides: [-1, 1] },
]);
const clear = (p, q, gap) => Math.hypot(p.x - q.x, p.z - q.z) > gap;
export const huts = Object.freeze(aisles.flatMap(({ path: [a, b, u, v], from, to, sides }, row) => {
  const length = Math.hypot(u - a, v - b), dx = (u - a) / length, dz = (v - b) / length;
  const count = Math.floor((to - from) / hut.pitch), rows = [];
  for (const side of sides)
    for (let i = 0; i < count; i++) {
      const t = from + (i + 0.5) * hut.pitch, nx = -dz * side, nz = dx * side;
      const p = { x: a + dx * t + nx * hut.offset, z: b + dz * t + nz * hut.offset };
      if (!clear(p, statue, terrace.radius + 3.6) || !clear(p, carousel, 6.6) || !clear(p, spruce, 5.4)) continue;
      // The counter, local +Z, faces the path.
      rows.push({ ...p, yaw: Math.atan2(nx, -nz), sign: (row * 5 + i * 3 + (side > 0 ? 7 : 0)) % signs.length });
    }
  return rows;
}).filter((p, i, all) => all.every((q, j) => j >= i || clear(p, q, 3.6))));

export const stationSpruce = Object.freeze({ x: 271, z: 316, radius: 1.5, height: 13 });

// Things nobody can walk through, in the frame format of domain/footprints.js.
const round = ({ x, z, radius }) => ({ x, z, c: 1, s: 0, boxes: [{ x: 0, z: 0, halfLength: radius, halfDepth: radius }] });
export const solidFrames = () => [
  ...huts.map(({ x, z, yaw }) => ({
    x, z, c: Math.cos(yaw), s: Math.sin(yaw),
    boxes: [{ x: 0, z: 0, halfLength: hut.halfLength, halfDepth: hut.halfDepth }],
  })),
  round(spruce), round(carousel), round(stationSpruce),
];
