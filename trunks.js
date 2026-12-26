import { footprintTiles, publishFootprints } from "./domain/footprints.js";
import { shrub } from "./domain/foliage-atlas.js";
import { signalTiles } from "./signal-sites.js";
import { heightAt, topAt } from "./terrain.js";
import { pasilaPiers, pasilaTile, pierRadius, supports } from "./pasila.js";

// Trunks, lamp posts, traffic lights, masts and the piers of Pasila, solid for the player and
// the crowd alike. A piece is [x, z, half its width] in the metres of its tile.
// The bole of branchwork.js has this share of the radius of the crown.
const bole = 0.062, post = 0.09;

const trunk = (grove, i) => ({ x: grove[i], z: grove[i + 1], half: Math.max(0.08, bole * grove[i + 2]), tree: true, wild: !grove[i + 4] });
// Of a tile whose trees came sorted, `standing` leaves them out: they are listed by block.
export function standing(key, { x: column, y: row, grove, posts, groveBlocks }, size) {
  const pieces = [], ox = column * size, oz = row * size;
  for (let i = 0; i < posts?.length; i += 2) pieces.push({ x: posts[i], z: posts[i + 1], half: post });
  // Nobody is stopped by a bush.
  if (!groveBlocks) for (let i = 0; i < grove?.length; i += 5) if (grove[i + 4] !== shrub) pieces.push(trunk(grove, i));
  for (const { x, z } of signalTiles.get(key) ?? []) pieces.push({ x: x - ox, z: z - oz, half: post });
  if (key === pasilaTile) pasilaPiers(Object.values(supports).flat(), (x, z) => pieces.push({ x, z, half: pierRadius }));
  return pieces;
}
// groveBlocks: what sortBlocks of domain/footprints.js made of the grove in the worker.
function treesOf({ grove, groveBlocks: blocks }, id) {
  const list = [];
  for (let n = blocks.from[id]; n < blocks.from[id + 1]; n++) {
    const i = 5 * blocks.which[n];
    if (grove[i + 4] !== shrub) list.push(trunk(grove, i));
  }
  return list;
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
    sorted: (key, id) => { const tile = tiles.get(key); return tile?.groveBlocks && treesOf(tile, id); },
    state: (key) => { const tile = tiles.get(key); return tile && (tile.grove ?? tile); },
  });
  publishFootprints("trunks", solid.near);
}
