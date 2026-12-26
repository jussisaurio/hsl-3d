import { dresses, monumentsIn } from "../domain/monuments.js";
import { stationSites } from "../domain/landmarks.js";
import { surfacePalette } from "../surface-palette.js";

// The landmarks as tools/bake-monuments.js ships them: the light copies of a batch in one
// file, the full form of each in another. Nothing is modelled in the browser.

// The cathedral takes as much memory as half the other monuments of its tile,
// so it goes to the graphics card on its own. What dresses a surveyed house waits for it.
export const batches = (tile) => {
  const sites = monumentsIn(tile), early = (site) => stationSites.includes(site);
  return [sites.filter(early), sites.filter((site) => !early(site) && !dresses(site)), sites.filter(dresses)]
    .map((sites, n) => ({ id: tile + "-" + n, key: tile, sites })).filter(({ sites }) => sites.length);
};
export const formPath = (id) => "/monuments/" + id + ".bin";

// Layout after gunzip: header length, JSON header, then the lists of `lists` in the
// header. Every component of a list lies on its own as steps from one corner to the
// next, the low bytes of all steps first. Positions count in parts of a metre.
const kinds = { Int8Array, Uint8Array, Uint16Array, Uint32Array, Int32Array };
export function readForm(bytes, earlier) {
  const size = new DataView(bytes.buffer, bytes.byteOffset).getUint32(0, true);
  const { lists, colours, grain, ...form } = JSON.parse(new TextDecoder().decode(bytes.subarray(4, 4 + size)));
  let at = 4 + size;
  const read = {};
  for (const { name, kind, count, itemSize } of lists) {
    const list = read[name] = new kinds[kind](count * itemSize), wide = list.BYTES_PER_ELEMENT;
    if (at + list.byteLength > bytes.length) throw Error("Landmark cut short");
    for (let k = 0; k < itemSize; k++) for (let i = 0, sum = 0, from = at + k * count; i < count; i++, from++) {
      for (let b = 0; b < wide; b++) sum += bytes[from + b * list.length] << 8 * b;
      list[i * itemSize + k] = sum |= 0;
    }
    at += list.byteLength;
  }
  // Add the colours of this file to the shared palette.
  const palette = surfacePalette(256, earlier?.palette, earlier?.used), ids = colours.map((c) => palette.lookup(...c));
  const { position, normal, uv, finish, index } = read;
  for (let i = 0; i < finish.length; i += 4) finish[i] = ids[finish[i]];
  return {
    finishes: { palette: palette.palette, used: palette.used },
    mesh: { ...form, index, attributes: {
      position: { array: Float32Array.from(position, (v) => v / grain), itemSize: 3 },
      normal: { array: normal, itemSize: 4, normalized: true },
      uv: { array: uv, itemSize: 2, half: true },
      finish: { array: finish, itemSize: 4 },
    } },
  };
}
