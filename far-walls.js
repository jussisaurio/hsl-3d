import { firstCorners } from "./first-corners.js";
import { roofTexels, kinds as roofs } from "./roof-kinds.js";
import { kitBits, recordFloats } from "./wall-record.js";

// The houses of a sheet for a pixel that covers a metre or more. Windows are
// smaller than that, so each wall is one colour, which already holds its share
// of frames, and the share of glass in it. The shader needs no record.
export const surfaces = { home: 0, office: 1, polished: 2, roof: 3, steel: 4, glass: 5, plain: 6 };
// 65,535 steps over this many metres above the ground.
export const highest = 400;

const part = (kit, name) => kit >> kitBits[name][0] & kitBits[name][1] - 1;
const fract = (x) => x - Math.floor(x), mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// The means of what farFacade in facade-engine.js draws once bays and storeys
// are gone: paint, the stone of the street storey, frames and glass.
export function wallAfar(r, o) {
  const seed = r[o + 3], height = r[o + 7], street = r[o + 12], storeys = r[o + 13] * r[o + 14];
  const bay = r[o + 17], [w, h] = [r[o + 18], r[o + 19]], kit = r[o + 22], rails = r[o + 23] % 2048;
  const stuff = part(kit, "material"), sheer = part(kit, "sash") === 3, raw = [r[o + 8], r[o + 9], r[o + 10]];
  const bright = 1 - .17 * smooth(.50, .92, raw[0] * .3 + raw[1] * .59 + raw[2] * .11), paint = raw.map((c) => c * bright);
  const dark = smooth(.56, .40, paint[0] * .26 + paint[1] * .65 + paint[2] * .09);
  const skin = stuff === 5 ? [[.60, .44], [.42, .31], [.26, .21]].map(([a, b]) => mix(a, b, fract(seed * 3)) * .8) : stuff === 6 ? [.20, .22, .24] : paint.map((c) => c * (stuff === 1 ? .93 : 1));
  const rosy = fract(seed * 11) >= .5 ? 1 : 0;
  const stone = (part(kit, "plainBase") ? stuff === 2 ? paint : paint.map((c, i) => mix(c, [.86, .83, .76][i], .35))
    : sheer ? [.50, .51, .52] : paint.map((c, i) => mix(mix([.60, .56, .52][i], mix(c, [.56, .47, .43][i], .6), rosy), c * .9, dark))).map((c) => c * .93);
  const blank = stuff === 7 || !(w > 0) || !(height > 0);
  const low = blank ? 0 : Math.min(1, street / height), up = blank ? 0 : Math.min(1 - low, storeys / height);
  const pane = Math.min(.8, 4 * w * h / Math.max(1e-6, bay * r[o + 14])), open = low * .5 + up * pane, bars = sheer ? .06 : .26;
  const frame = sheer || part(kit, "stagger") ? [.20, .21, .22] : fract(seed * 13) > .62 ? [.33, .22, .14] : [.87, .86, .81];
  const colour = skin.map((c, i) => low * .5 * stone[i] + (1 - low - up * pane) * c + open * bars * .85 * frame[i]);
  const office = rails < 512 && rails % 16 > 0;
  return { colour, glass: open * (1 - bars), surface: sheer ? surfaces.polished : office ? surfaces.office : surfaces.home };
}
export function roofAfar(r, row) {
  const o = row * roofTexels * 4, kind = Math.floor(r[o + 7]), tone = kind === roofs.felt ? .97 : kind === roofs.copper ? .93 : 1;
  return { colour: [r[o + 8] * tone, r[o + 9] * tone, r[o + 10] * tone], glass: 0, surface: kind === roofs.glass ? surfaces.glass : kind === roofs.steel ? surfaces.steel : surfaces.roof };
}
const plain = { colour: [.36, .355, .35], glass: 0, surface: surfaces.plain };

// part: a sheet with its records, as the tile worker sends it. groundAt: metres.
// The triangles stay in their order, so the clusters of the sheet fit both forms.
export function farWalls({ vertices: v, normals, wall, indices, records, roofs: planes, min, max }, groundAt) {
  const count = wall.length, stride = normals.length / count, triangles = indices.length / 3;
  const size = min.map((low, k) => Math.max(1e-3, max[k] - low)), scale = size.map((s) => 65535 / s), grid = (c, k) => Math.round(Math.min(65535, Math.max(0, (v[c * 5 + k] - min[k]) * scale[k])));
  const places = new Float64Array(count), looks = new Uint32Array(triangles), known = new Map(), names = new Map(), paints = [];
  for (let c = 0; c < count; c++) places[c] = (grid(c, 0) * 65536 + grid(c, 1)) * 65536 + grid(c, 2);
  const paintOf = (id) => {
    if (!known.has(id)) known.set(id, id >= 0 ? wallAfar(records, id * recordFloats) : id < -1.5 ? roofAfar(planes, -2 - id) : plain);
    return known.get(id);
  };
  const byte = (x) => Math.round(255 * Math.min(1, Math.max(0, x)));
  for (let t = 0; t < triangles; t++) {
    const c = indices[t * 3], { colour, glass, surface } = paintOf(wall[c]), n = normals.subarray(c * stride, c * stride + 3);
    const [r, g, b, a] = [...colour.map(byte), byte(glass)];
    const key = (((r * 256 + g) * 256 + b) * 256 + a) * 8 + surface + "," + n;
    let name = names.get(key);
    if (name === undefined) { names.set(key, name = paints.length); paints.push([r, g, b, a, n[0], n[1], n[2], surface]); }
    looks[t] = name;
  }
  const { indices: next, from, carries } = firstCorners(indices, places, looks);
  const place = new Uint16Array(from.length * 4), colour = new Uint8Array(from.length * 4), facing = new Int8Array(from.length * 4);
  for (let i = 0; i < from.length; i++) {
    const c = from[i], x = v[c * 5], y = v[c * 5 + 1], z = v[c * 5 + 2], rise = y - groundAt(x, z);
    place.set([grid(c, 0), grid(c, 1), grid(c, 2), Math.round(65535 * Math.min(1, Math.max(0, rise / highest)))], i * 4);
    if (carries[i] < 0) continue;
    const paint = paints[looks[carries[i]]];
    for (let k = 0; k < 4; k++) colour[i * 4 + k] = paint[k], facing[i * 4 + k] = paint[4 + k];
  }
  return { indices: next, place, colour, facing, size };
}
export const farBuffers = ({ indices, place, colour, facing }) => [indices.buffer, place.buffer, colour.buffer, facing.buffer];
