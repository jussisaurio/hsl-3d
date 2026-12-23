import outlines from "./central-platforms.json" with { type: "json" };
import { faces } from "./central-layout.js";
import { section } from "./platform-profile.js";
import { kit, footprints } from "./domain/street-kit.js";
import { keyAt, localTile, tileSize } from "./domain/grid.js";
import { walkingProfile } from "./domain/street.js";

// Seats, bins, timetable cases and wind screens on the spine of the Central
// Station islands, between the lamp posts. They join the street kit when it
// loads, so they share its models, its one draw and its solid footprints.
// Positions are illustrative.
const plan = [[kit.bench, 5.5], [kit.bin, 7.6], [kit.case, 10.5], [kit.screen, 16], [kit.bin, 19.5], [kit.bench, 21.6], [kit.case, 26.5]];
const turn = Math.PI / 2 - 0.054;
export const platformRaise = 0.55;

export function platformFurniture() {
  const tiles = new Map();
  const c = Math.cos(turn), s = Math.sin(turn);
  for (const { ref, side, island } of faces.values()) {
    if (side !== "east" || !island.west) continue;
    const east = outlines[ref], west = outlines[island.west.ref];
    if (!east || !west) continue;
    const high = Math.max(...east.map((p) => p[1]));
    for (let bay = -113; bay < high; bay += 32)
      for (const [kind, offset] of plan) {
        const z = bay + offset, right = section(east, z), left = section(west, z);
        if (!right || !left) continue;
        const x = right[0] + 0.35, pair = kind === kit.bench;
        // Passengers walk down the middle of each face, a train beside them.
        const room = footprints[kind][1] + (pair ? 0.36 : 0) + 0.43 + walkingProfile.radius + 0.05;
        if ([left, right].some(([a, b]) => Math.abs((a + b) / 2 - x) < room)) continue;
        // Two seats stand back to back, one for each track.
        for (const back of pair ? [-1, 1] : [0]) {
          const u = x - 0.36 * back * s, v = z + 0.36 * back * c, key = keyAt(u, v), [col, row] = localTile(key);
          if (!tiles.has(key)) tiles.set(key, []);
          tiles.get(key).push({
            x: u - col * tileSize, z: v - row * tileSize, raise: platformRaise,
            yaw: back < 0 ? turn + Math.PI : turn, kind, variant: pair ? 1 : Math.abs(Math.round(bay / 32)) % 4,
          });
        }
      }
  }
  return tiles;
}
