import { kit } from "./street-kit.js";

// What stands in the yards of the suburbs: crowns seen in the aerial
// photographs, equipment of mapped places, and illustrative pieces. One file
// for all tiles, which the tile worker opens at the first tile that has a yard.
//
// Trees are rows of the tree register (tree-register.js), so that they are
// planted with it: x and z in 1/50 m, genus, size. Pieces are rows of the street
// kit (street-kit.js). Both are stored in planes, sorted by x, on a grid of
// half a metre for trees and 1/50 m for pieces.
const unit = 50, turn = 256, coarse = 25;
// Set beside the size of a tree. The bake has already kept it clear of the others.
export const yardTree = 16;
export const treeBytes = 6, pieceBytes = 7, hedgeStep = 2;

function planes(count, widths) {
  let at = 0;
  return widths.map((width) => { const start = at; at += width * count; return start; });
}
const put16 = (bytes, low, high, i, v) => { bytes[low + i] = v & 255; bytes[high + i] = v >> 8; };

function packTile(trees, pieces) {
  const a = trees.length, b = pieces.length, bytes = new Uint8Array(a * treeBytes + b * pieceBytes);
  const t = planes(a, [1, 1, 1, 1, 1, 1]), p = planes(b, [1, 1, 1, 1, 1, 1, 1]).map((at) => at + a * treeBytes);
  let last = 0;
  for (const [i, { x, z, genus, size }] of [...trees].sort((u, v) => u.x - v.x || u.z - v.z).entries()) {
    const u = Math.round((x * unit) / coarse);
    put16(bytes, t[0], t[1], i, u - last);
    last = u;
    put16(bytes, t[2], t[3], i, Math.round((z * unit) / coarse));
    bytes[t[4] + i] = genus;
    bytes[t[5] + i] = size;
  }
  last = 0;
  for (const [i, { x, z, yaw, kind, variant }] of [...pieces].sort((u, v) => u.x - v.x || u.z - v.z).entries()) {
    const u = Math.round(x * unit);
    put16(bytes, p[0], p[1], i, u - last);
    last = u;
    put16(bytes, p[2], p[3], i, Math.round(z * unit));
    bytes[p[4] + i] = Math.round((yaw * turn) / (2 * Math.PI)) & (turn - 1);
    bytes[p[5] + i] = kind;
    bytes[p[6] + i] = variant;
  }
  return bytes;
}

export function packYards(tiles) {
  const parts = tiles.map(([, { trees, pieces }]) => packTile(trees, pieces));
  const head = new TextEncoder().encode(JSON.stringify(tiles.map(([key, { trees, pieces }]) => [key, trees.length, pieces.length])));
  const bytes = new Uint8Array(4 + head.length + parts.reduce((n, p) => n + p.length, 0));
  new DataView(bytes.buffer).setUint32(0, head.length, true);
  bytes.set(head, 4);
  let at = 4 + head.length;
  for (const part of parts) { bytes.set(part, at); at += part.length; }
  return bytes;
}

export function openYards(buffer) {
  const size = new DataView(buffer).getUint32(0, true), spans = new Map();
  let at = 4 + size;
  for (const [key, trees, pieces] of JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, size)))) {
    spans.set(key, [at, trees, pieces]);
    at += trees * treeBytes + pieces * pieceBytes;
  }
  if (at !== buffer.byteLength) throw Error("Invalid yards");
  return {
    keys: () => spans.keys(),
    // The trees behind those of the register, and the pieces of one tile.
    tile(key, register) {
      const span = spans.get(key);
      if (!span) return;
      const [start, count, pieces] = span, bytes = new Uint8Array(buffer, start, count * treeBytes);
      const before = register?.byteLength ?? 0, trees = new DataView(new ArrayBuffer(before + bytes.length));
      if (before) new Uint8Array(trees.buffer).set(new Uint8Array(register.buffer, register.byteOffset, before));
      for (let i = 0, x = 0; i < count; i++) {
        const o = before + i * treeBytes;
        x += bytes[i] | bytes[count + i] << 8;
        trees.setUint16(o, x * coarse, true);
        trees.setUint16(o + 2, (bytes[2 * count + i] | bytes[3 * count + i] << 8) * coarse, true);
        trees.setUint8(o + 4, bytes[4 * count + i]);
        trees.setUint8(o + 5, bytes[5 * count + i] | yardTree);
      }
      return { trees, pieces: new Uint8Array(buffer.slice(start + bytes.length, start + bytes.length + pieces * pieceBytes)) };
    },
  };
}

// Everything that the yards use, for the models. Racks and bins come from the
// kit of the streets, with as many looks as the bake gives them.
export const yardLooks = Object.values(kit).filter((kind) => kind >= kit.carpet || [kit.bench, kit.bin, kit.rack].includes(kind))
  .flatMap((kind) => Array.from({ length: kind === kit.rack ? 16 : 4 }, (_, variant) => ({ kind, variant })));

// A door stands on the level of its house, not on the ground before it, so the
// roof over it brings its height above the ground: six bits above the look.
const riseStep = 0.06, riseFrom = -0.6;
export function porchVariant(look, rise) {
  const k = Math.round((rise - riseFrom) / riseStep);
  return k >= 0 && k < 64 ? look + 4 * k : undefined;
}

// The pieces of a tile as rows of the street kit. A hedge is stored once and
// drawn as a run of segments. An odd look is a spruce hedge.
export function yardRows(bytes) {
  const n = bytes.length / pieceBytes, rows = [];
  for (let i = 0, u = 0; i < n; i++) {
    u += bytes[i] | bytes[n + i] << 8;
    const x = u / unit, z = (bytes[2 * n + i] | bytes[3 * n + i] << 8) / unit;
    const yaw = (bytes[4 * n + i] * 2 * Math.PI) / turn, kind = bytes[5 * n + i], variant = bytes[6 * n + i];
    if (kind === kit.porch) { rows.push({ x, z, yaw, kind, variant: variant & 3, raise: riseFrom + riseStep * (variant >> 2) }); continue; }
    if (kind !== kit.hedge) { rows.push({ x, z, yaw, kind, variant }); continue; }
    const c = Math.cos(yaw), s = Math.sin(yaw), look = variant & 3;
    for (let k = 0; k <= variant >> 2; k++) rows.push({ x: x + c * k * hedgeStep, z: z + s * k * hedgeStep, yaw, kind, variant: look & 1 | (k & 1) << 1 });
  }
  return rows;
}
