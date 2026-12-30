import { walkingProfile } from "./street.js";
import { tileKey, tileSize } from "./grid.js";
import { inFull, limited, timeLeft, unhurried } from "./work-slice.js";

// Solid things that stand on the ground: street furniture, parked cars and
// bicycle racks. One frame format, the one shelters already use, and one set
// of rules for the player, landings and the crowd.
//   { x, z, y, c, s, boxes: [{ x, z, halfLength, halfDepth }] }
// c and s turn world metres into the frame, whose first axis is the length.
// Each owner publishes a function that finds its frames around a point.
// Nothing is solid until its owner has loaded.
const cell = 4;
// The crowd starts to lean out this far before a piece.
const approach = 2.8, room = 0.3, passing = 0.36;
const owners = new Map();
let finders = [];

export function publishFootprints(name, near) {
  if (near) owners.set(name, near);
  else owners.delete(name);
  finders = [...owners.values()];
  // Until each cell is asked for again, the crowd minds what it knows.
  for (const known of around.values()) known.until = -Infinity;
}
export const hasFootprints = () => finders.length > 0;

// Frames by 4 m cell, each listed wherever a walker may have to mind it.
function reachOf(frame) {
  let reach = 0;
  for (const { x, z, halfLength, halfDepth } of frame.boxes)
    reach = Math.max(reach, Math.hypot(x, z) + Math.hypot(halfLength, halfDepth));
  return reach + approach;
}
export function footprintGrid() {
  const cells = new Map();
  const id = (i, j) => i + 65536 * j;
  return {
    add(frame) {
      const reach = reachOf(frame);
      for (let i = Math.floor((frame.x - reach) / cell); i <= Math.floor((frame.x + reach) / cell); i++)
        for (let j = Math.floor((frame.z - reach) / cell); j <= Math.floor((frame.z + reach) / cell); j++) {
          const key = id(i, j), list = cells.get(key);
          if (list) list.push(frame);
          else cells.set(key, [frame]);
        }
    },
    near: (x, z) => cells.get(id(Math.floor(x / cell), Math.floor(z / cell))),
  };
}

// What never moves and belongs to no tile: stalls, a kiosk, stop poles. They share one
// index, because every walker asks every owner.
let fixed;
export function addFootprints(frames) {
  if (!fixed) publishFootprints("fixed", (fixed = footprintGrid()).near);
  for (const frame of frames) fixed.add(frame);
}

// Solid pieces that come and go with the tiles, indexed as they are asked for. The
// first question about a tile only sorts its pieces into blocks. A block is indexed
// on the first question about it: the whole of the station's tile at once would stop
// the picture just when the crowd appears.
//   pieces(key) lists { x, z, ... } in metres of the tile, frame(piece, x, z) makes a
//   frame from one or nothing, state(key) is another object once the pieces are others,
//   sorted(key, id) lists what else a block has, for pieces that came sorted.
// No piece matters further away than the margin. Each tile has a ring of blocks around
// it, for whoever walks beside the seam and has to mind what stands beyond.
const block = 32, blocks = Math.ceil(tileSize / block) + 2, margin = 6, across = block / cell;
const blockAt = (v) => Math.floor(v / block) + 1;
// Visits each block in which somebody may have to mind what stands at x, z of the tile.
function eachBlock(x, z, visit) {
  for (let j = blockAt(z - margin); j <= blockAt(z + margin); j++)
    for (let i = blockAt(x - margin); i <= blockAt(x + margin); i++) visit(i + blocks * j);
}
// A tile's worker sorts its trees, up to 9,000, before they come: which of them each block
// has, one block after the other, and where each block begins.
export function sortBlocks(places, stride) {
  const from = new Uint32Array(blocks * blocks + 1), many = places.length / stride;
  const known = (id) => id >= 0 && id < blocks * blocks;
  for (let k = 0; k < many; k++) eachBlock(places[k * stride], places[k * stride + 1], (id) => { if (known(id)) from[id + 1]++; });
  for (let id = 0; id < blocks * blocks; id++) from[id + 1] += from[id];
  const which = new Uint16Array(from[blocks * blocks]), next = from.slice();
  for (let k = 0; k < many; k++) eachBlock(places[k * stride], places[k * stride + 1], (id) => { if (known(id)) which[next[id]++] = k; });
  return { from, which };
}
// In a slice of time a tile is sorted over several pictures.
let unsorted = false;
export function footprintTiles({ pieces, frame, state = () => pieces, sorted }) {
  const tiles = new Map(), begun = new Map();
  let lastCol, lastRow, lastKey, last;
  function sort(key, now) {
    let work = begun.get(key);
    if (work?.state !== now) {
      if (!timeLeft()) return void (unsorted = true);
      begun.set(key, (work = { state: now, rest: pieces(key), next: 0, lists: new Map() }));
    }
    const { rest, lists } = work;
    while (work.next < rest.length) {
      if (work.next % 200 === 0 && !timeLeft()) return void (unsorted = true);
      const piece = rest[work.next++];
      eachBlock(piece.x, piece.z, (id) => {
        const list = lists.get(id);
        if (list) list.push(piece);
        else lists.set(id, [piece]);
      });
    }
    begun.delete(key);
    const tile = { lists, near: [], state: now };
    tiles.set(key, tile);
    return tile;
  }
  // The tile as it stands now, or nothing while it is not there.
  function current(key, tile) {
    const now = state(key);
    if (tile && tile.state === now) return tile;
    // What stood there before counts until the new pieces are sorted.
    if (now !== undefined) return tile ? unhurried(() => sort(key, now)) ?? tile : sort(key, now);
    tiles.delete(key);
    begun.delete(key);
  }
  function index(tile, id, col, row) {
    const own = tile.lists.get(id), more = sorted?.(tileKey(col, row), id), list = own && more ? own.concat(more) : own ?? more, cells = [];
    if (list?.length) {
      const ox = col * tileSize, oz = row * tileSize;
      // Blocks align with whole world cells, including the ring beyond each tile.
      // Fill only this block instead of copying 64 lookups from a temporary map.
      const west = (ox + (id % blocks - 1) * block) / cell;
      const north = (oz + (Math.floor(id / blocks) - 1) * block) / cell;
      for (const piece of list) {
        const solid = frame(piece, piece.x + ox, piece.z + oz);
        if (!solid) continue;
        const reach = reachOf(solid);
        const left = Math.max(0, Math.floor((solid.x - reach) / cell) - west);
        const right = Math.min(across - 1, Math.floor((solid.x + reach) / cell) - west);
        const top = Math.max(0, Math.floor((solid.z - reach) / cell) - north);
        const bottom = Math.min(across - 1, Math.floor((solid.z + reach) / cell) - north);
        for (let j = top; j <= bottom; j++) for (let i = left; i <= right; i++)
          (cells[i + across * j] ??= []).push(solid);
      }
    }
    return (tile.near[id] = cells);
  }
  function look(tile, col, row, x, z) {
    const u = x - col * tileSize, v = z - row * tileSize, i = blockAt(u), j = blockAt(v);
    const id = i + blocks * j, cells = tile.near[id] ?? index(tile, id, col, row);
    return cells[Math.floor((u - (i - 1) * block) / cell) + across * Math.floor((v - (j - 1) * block) / cell)];
  }
  return {
    near(x, z) {
      const col = Math.floor(x / tileSize), row = Math.floor(z / tileSize);
      if (col !== lastCol || row !== lastRow) {
        lastKey = tileKey((lastCol = col), (lastRow = row));
        last = tiles.get(lastKey);
      }
      last = current(lastKey, last);
      let found = last && look(last, col, row, x, z);
      const u = x - col * tileSize, v = z - row * tileSize;
      if (u >= margin && v >= margin && u < tileSize - margin && v < tileSize - margin) return found;
      const west = u < margin ? -1 : 0, east = u >= tileSize - margin ? 1 : 0;
      const north = v < margin ? -1 : 0, south = v >= tileSize - margin ? 1 : 0;
      for (let j = north; j <= south; j++) for (let i = west; i <= east; i++) {
        if (!i && !j) continue;
        const key = tileKey(col + i, row + j), tile = current(key, tiles.get(key));
        const more = tile && look(tile, col + i, row + j, x, z);
        if (more) found = found ? found.concat(more) : more;
      }
      return found;
    },
    forget(key) {
      tiles.delete(key);
      begun.delete(key);
      if (key === lastKey) last = undefined;
    },
  };
}

// The crowd asks twice per person and step, so it shares what all owners have in a cell
// for about a second. Whoever needs to know at once takes anyFootprint().
const around = new Map(), lasts = 40;
let steps = 0, unknown = 0;
// Asks for the pieces around people who are not shown yet, and says whether there was time
// for all of them. Only then may an answer be missing.
let rehearsing = false;
export function rehearsePieces(work, people) {
  unknown = 0;
  rehearsing = true;
  try {
    work();
    for (const p of people) if (steers(p)) piecesNear(p.px, p.pz);
  } finally { rehearsing = false; }
  return !unknown;
}
function piecesNear(x, z) {
  const key = Math.floor(x / cell) + 65536 * Math.floor(z / cell);
  const known = around.get(key);
  if (known && known.until > steps) return known.frames;
  return refreshPieces(x, z, key, known);
}
// Only a cache miss needs to capture the coordinates for an unbounded lookup.
function refreshPieces(x, z, key, known) {
  // Whoever is shown must know what stands in a new place, or they would walk through it.
  if (!known && !rehearsing && limited()) return inFull(() => piecesNear(x, z));
  if (!timeLeft()) {
    // What was found before a new owner came is not enough for a rehearsal.
    if (!(known?.until > -Infinity)) unknown++;
    return known?.frames;
  }
  const fresh = !known;
  if (fresh) around.set(key, (known = { until: 0, frames: undefined }));
  // Cells that are found together do not all come due together.
  known.until = steps + lasts + (around.size % 16);
  unsorted = false;
  let all;
  for (const near of finders) {
    const frames = near(x, z);
    if (frames?.length) all = all ? all.concat(frames) : frames;
  }
  known.frames = all;
  if (unsorted) {
    // Ask again in the next picture.
    if (fresh) around.delete(key);
    else known.until = -Infinity;
    unknown++;
  }
  return all;
}

export function anyFootprint(x, z, test) {
  for (const near of finders) {
    const frames = near(x, z);
    if (frames) for (const frame of frames) if (test(frame)) return true;
  }
  return false;
}
export function footprintBlocked(x, z, radius = walkingProfile.radius) {
  return anyFootprint(x, z, ({ x: a, z: b, c, s, boxes }) => boxes.some((box) =>
    Math.abs((x - a) * c + (z - b) * s - box.x) < box.halfLength + radius &&
    Math.abs((z - b) * c - (x - a) * s - box.z) < box.halfDepth + radius));
}

const steers = (p) => !(p.locked || p.seated || p.raise > 0.6);
// The crowd leans out before a piece. The detour depends only on the lane
// and the place, so it neither drifts nor needs a memory. Sides are chosen
// from the undisturbed lane: a walker that has already leaned out must not
// change its mind. Near the middle everybody keeps right, which takes the
// same side of every car in a row that is not quite straight.
let right, left;
export function skirtFootprints(p) {
  if (!steers(p)) return;
  const frames = piecesNear(p.ax, p.az);
  if (!frames) return;
  right = left = 0;
  for (const frame of frames) skirt(p, frame);
  const shift = right + left;
  if (!shift) return;
  p.ax += p.dz * shift;
  p.az -= p.dx * shift;
}
function skirt(p, { x, z, c, s, boxes }) {
  for (const box of boxes) {
    const u = p.ax - x - box.x * c + box.z * s, v = p.az - z - box.x * s - box.z * c;
    const along = u * p.dx + v * p.dz, side = u * p.dz - v * p.dx;
    const aligned = Math.abs(p.dx * c + p.dz * s), across = Math.abs(p.dz * c - p.dx * s);
    const half = box.halfLength * across + box.halfDepth * aligned + passing;
    if (Math.abs(side) >= half) continue;
    const reach = box.halfLength * aligned + box.halfDepth * across + room;
    const sign = side > 0.45 * Math.min(1, half) ? 1 : -1, gap = half - sign * side;
    // A wide detour round a car starts sooner than a step past a bollard.
    const run = Math.max(1, Math.min(approach - room, 1.3 * gap));
    const t = Math.max(0, Math.min(1, 1 - (Math.abs(along) - reach) / run));
    const shift = sign * gap * t * t * (3 - 2 * t);
    left = Math.max(left, shift);
    right = Math.min(right, shift);
  }
}
// Steering between walkers may still end inside a piece. Put them beside it.
export function clearFootprints(actors) {
  if (!finders.length) return;
  steps++;
  if (around.size > 4000 && steps % 100 === 0) for (const [key, { until }] of around) if (until < steps) around.delete(key);
  for (const p of actors) {
    if (p.coasts || !steers(p)) continue;
    const frames = piecesNear(p.px, p.pz);
    if (!frames) continue;
    // A second round settles a walker pushed towards a neighbouring piece.
    // If the first left them in the same place the second would do so too.
    const x = p.px, z = p.pz;
    for (const frame of frames) clear(p, frame);
    if (p.px !== x || p.pz !== z) for (const frame of frames) clear(p, frame);
  }
}
// A box pushes to its nearest side, and round a post the nearest side changes at every
// corner. A round push lets people slide past it.
const slim = 0.5;
function slide(p, x, z, half) {
  const u = p.px - x, v = p.pz - z;
  if (Math.abs(u) >= half + room || Math.abs(v) >= half + room) return;
  const away = Math.hypot(u, v), gap = half + room - away;
  if (gap <= 0) return;
  p.px += (away > 0.01 ? u / away : p.dz) * gap;
  p.pz += (away > 0.01 ? v / away : -p.dx) * gap;
}
function clear(p, { x, z, c, s, boxes }) {
  for (const box of boxes) {
    if (box.halfLength === box.halfDepth && box.halfLength < slim) {
      slide(p, x + box.x * c - box.z * s, z + box.x * s + box.z * c, box.halfLength);
      continue;
    }
    const u = (p.px - x) * c + (p.pz - z) * s - box.x, v = (p.pz - z) * c - (p.px - x) * s - box.z;
    const du = box.halfLength + room - Math.abs(u), dv = box.halfDepth + room - Math.abs(v);
    if (du <= 0 || dv <= 0) continue;
    const a = du < dv ? Math.sign(u || 1) * du : 0, b = du < dv ? 0 : Math.sign(v || 1) * dv;
    p.px += a * c - b * s;
    p.pz += a * s + b * c;
  }
}
