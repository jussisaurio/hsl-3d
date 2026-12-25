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
  // Nobody is stopped by a bush.
  for (let i = 0; i < grove?.length; i += 5) {
    const genus = grove[i + 4];
    if (genus !== shrub) pieces.push({ x: grove[i], z: grove[i + 1], half: Math.max(0.08, bole * grove[i + 2]), tree: true, wild: !genus });
  }
  for (const { x, z } of signalTiles.get(key) ?? []) pieces.push({ x: x - ox, z: z - oz, half: post });
  if (key === pasilaTile) pasilaPiers(Object.values(supports).flat(), (x, z) => pieces.push({ x, z, half: pierRadius }));
  return pieces;
}
// A tile can have 9,000 trees, so the ground is asked for when their block is.
function solidPiece({ half, tree, wild }, x, z) {
  const y = heightAt(x, z);
  // What vegetation.js leaves out at the shore is no tree. Below a bridge a trunk must
  // not stop whoever crosses above it.
  if (tree && (wild && y < 0.3 || topAt(x, z) > y + 2)) return;
  return { x, z, y, c: 1, s: 0, boxes: [{ x: 0, z: 0, halfLength: half, halfDepth: half }] };
}

// `tiles` are the tiles that are drawn, by key. What a tile brings later counts at once.
export function publishTrunks(tiles, size) {
  const solid = footprintTiles({
    pieces: (key) => (tiles.has(key) ? standing(key, tiles.get(key), size) : []),
    frame: solidPiece,
    state: (key) => { const tile = tiles.get(key); return tile && (tile.grove ?? tile); },
  });
  publishFootprints("trunks", solid.near);
}
