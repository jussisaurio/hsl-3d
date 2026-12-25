import { footprintTiles, publishFootprints } from "./domain/footprints.js";
import { shrub } from "./domain/foliage-atlas.js";
import { signalTiles } from "./signal-sites.js";
import { heightAt, topAt } from "./terrain.js";
import { pasilaPiers, pasilaTile, pierRadius, supports } from "./pasila.js";

// Trunks, lamp posts, traffic lights, masts and the piers of Pasila, solid for the player and
// the crowd alike. A piece is [x, z, half its width] in the metres of its tile.
// The bole of branchwork.js has this share of the radius of the crown.
const bole = 0.062, post = 0.09;

export function standing(key, { x: column, y: row, grove, posts }, size) {
  const pieces = [], ox = column * size, oz = row * size;
  for (let i = 0; i < posts?.length; i += 2) pieces.push({ x: posts[i], z: posts[i + 1], half: post });
  for (let i = 0; i < grove?.length; i += 5) {
    const x = grove[i], z = grove[i + 1], genus = grove[i + 4];
    // Nobody is stopped by a bush, and what vegetation.js leaves out at the shore is no tree.
    if (genus === shrub) continue;
    const ground = heightAt(ox + x, oz + z);
    if (ground < 0.3 && !genus) continue;
    // Below a bridge a trunk must not stop whoever crosses above it.
    if (topAt(ox + x, oz + z) > ground + 2) continue;
    pieces.push({ x, z, half: Math.max(0.08, bole * grove[i + 2]) });
  }
  for (const { x, z } of signalTiles.get(key) ?? []) pieces.push({ x: x - ox, z: z - oz, half: post });
  if (key === pasilaTile) pasilaPiers(Object.values(supports).flat(), (x, z) => pieces.push({ x, z, half: pierRadius }));
  return pieces;
}

// `tiles` are the tiles that are drawn, by key. What a tile brings later counts at once.
export function publishTrunks(tiles, size) {
  const solid = footprintTiles({
    pieces: (key) => (tiles.has(key) ? standing(key, tiles.get(key), size) : []),
    frame: ({ half }, x, z) => ({ x, z, y: heightAt(x, z), c: 1, s: 0, boxes: [{ x: 0, z: 0, halfLength: half, halfDepth: half }] }),
    state: (key) => { const tile = tiles.get(key); return tile && (tile.grove ?? tile); },
  });
  publishFootprints("trunks", solid.near);
}
