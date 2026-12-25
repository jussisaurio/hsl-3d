import { walkingProfile } from "./street.js";
import { tileKey, tileSize } from "./grid.js";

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
}
export const hasFootprints = () => finders.length > 0;

// Frames by 4 m cell, each listed wherever a walker may have to mind it.
export function footprintGrid() {
  const cells = new Map();
  const id = (i, j) => i + 65536 * j;
  return {
    add(frame) {
      let reach = 0;
      for (const { x, z, halfLength, halfDepth } of frame.boxes)
        reach = Math.max(reach, Math.hypot(x, z) + Math.hypot(halfLength, halfDepth));
      reach += approach;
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

// Solid pieces that come and go with the tiles, indexed as they are asked for. The
// first question about a tile only sorts its pieces into blocks. A block is indexed
// on the first question about it: the whole of the station's tile at once would stop
// the picture just when the crowd appears.
//   pieces(key) lists { x, z, ... } in metres of the tile, frame(piece, x, z) makes a
//   frame from one, state(key) is another object once the pieces are others.
const block = 32, blocks = Math.ceil(tileSize / block);
// No piece matters further away than this.
const margin = 6, across = block / cell;
export function footprintTiles({ pieces, frame, state = () => pieces }) {
  const tiles = new Map();
  let lastCol, lastRow, lastKey, last;
  function sort(key, now) {
    const lists = new Map();
    for (const piece of pieces(key))
      for (let j = Math.floor((piece.z - margin) / block); j <= Math.floor((piece.z + margin) / block); j++)
        for (let i = Math.floor((piece.x - margin) / block); i <= Math.floor((piece.x + margin) / block); i++) {
          if (i < 0 || j < 0 || i >= blocks || j >= blocks) continue;
          const list = lists.get(i + blocks * j);
          if (list) list.push(piece);
          else lists.set(i + blocks * j, [piece]);
        }
    const tile = { lists, near: [], state: now };
    tiles.set(key, tile);
    return tile;
  }
  // Every walker asks here twice per step, so a block keeps its cells in a plain array.
  function index(tile, id, col, row) {
    const list = tile.lists.get(id), cells = [];
    if (list) {
      const grid = footprintGrid(), ox = col * tileSize, oz = row * tileSize;
      for (const piece of list) grid.add(frame(piece, piece.x + ox, piece.z + oz));
      const x = ox + (id % blocks) * block, z = oz + Math.floor(id / blocks) * block;
      for (let i = 0; i < across * across; i++) cells.push(grid.near(x + (i % across + 0.5) * cell, z + (Math.floor(i / across) + 0.5) * cell));
    }
    return (tile.near[id] = cells);
  }
  return {
    near(x, z) {
      const col = Math.floor(x / tileSize), row = Math.floor(z / tileSize);
      if (col !== lastCol || row !== lastRow) {
        lastKey = tileKey((lastCol = col), (lastRow = row));
        last = tiles.get(lastKey);
      }
      const now = state(lastKey);
      if (!last || last.state !== now) {
        if (now === undefined) return void (tiles.delete(lastKey), (last = undefined));
        last = sort(lastKey, now);
      }
      const u = x - col * tileSize, v = z - row * tileSize, i = Math.floor(u / block), j = Math.floor(v / block);
      const id = i + blocks * j, cells = last.near[id] ?? index(last, id, col, row);
      return cells[Math.floor((u - i * block) / cell) + across * Math.floor((v - j * block) / cell)];
    },
    forget(key) {
      tiles.delete(key);
      if (key === lastKey) last = undefined;
    },
  };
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
  right = left = 0;
  for (const near of finders) {
    const frames = near(p.ax, p.az);
    if (frames) for (const frame of frames) skirt(p, frame);
  }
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
  for (const p of actors) {
    if (!steers(p)) continue;
    for (const near of finders) {
      const frames = near(p.px, p.pz);
      if (!frames) continue;
      // Two rounds settle a walker between neighbouring pieces.
      for (let round = 0; round < 2; round++) for (const frame of frames) clear(p, frame);
    }
  }
}
// A box pushes to its nearest side, and round a post the nearest side changes with
// every step. Whoever walks goes round it in a curve and keeps to the side on which
// the curve began, whatever the others around do.
const slim = 0.5;
function pass(p, box, x, z) {
  const u = p.px - x, v = p.pz - z, along = Math.abs(u * p.dx + v * p.dz), side = u * p.dz - v * p.dx;
  const clearance = box.halfLength + room, t = Math.min(1, clearance + 1 - along);
  if (t <= 0) {
    if (p.passed === box) p.passed = undefined;
    return;
  }
  let sign = side < 0 ? -1 : 1;
  if (p.passed === box) sign = p.passedSide;
  else if (!p.passed) {
    p.passed = box;
    p.passedSide = sign;
  }
  const gap = clearance - sign * side;
  if (gap <= 0) return;
  const shift = sign * gap * t * t * (3 - 2 * t);
  p.px += p.dz * shift;
  p.pz -= p.dx * shift;
}
function clear(p, { x, z, c, s, boxes }) {
  for (const box of boxes) {
    if (box.halfLength === box.halfDepth && box.halfLength < slim && p.length && (p.dx || p.dz)) {
      pass(p, box, x + box.x * c - box.z * s, z + box.x * s + box.z * c);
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
