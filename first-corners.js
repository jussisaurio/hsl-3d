// A face of a house is flat and belongs to one wall, so what it carries is the
// same at its three corners. The card takes such values from the first corner
// of a triangle alone (`flat` in WGSL). The other two may then belong to any face
// around, and a corner is needed about once for each place instead of once for
// each face that meets there: 367,208 corners instead of 981,229 for all sheets.
//
// places: one number for each corner of the sheet, equal where they coincide.
// looks: one number for each triangle, equal where all that is flat is the same.
// Both count from zero without gaps. The triangles keep their order and their
// winding. from[i] is the old corner whose place the new corner i takes, carries[i]
// the triangle whose look it has, or -1 for one that is nobody's first.
export function firstCorners(indices, places, looks) {
  const most = places.length + looks.length, from = new Uint32Array(most), carries = new Int32Array(most).fill(-1), look = new Int32Array(most).fill(-1), other = new Int32Array(most).fill(-1);
  const next = new Uint32Array(indices.length), first = new Int32Array(places.length).fill(-1), at = [0, 0, 0];
  let count = 0;
  for (let t = 0; t < looks.length; t++) {
    let hit = -1, turn = 0, free = -1, freeTurn = 0;
    for (let k = 0; k < 3; k++) {
      const corner = indices[t * 3 + k], place = places[corner];
      if (first[place] < 0) { from[count] = corner; first[place] = count++; }
      at[k] = first[place];
      for (let i = at[k]; i >= 0 && hit < 0; i = other[i]) {
        if (look[i] === looks[t]) hit = i, turn = k;
        else if (look[i] < 0 && free < 0) free = i, freeTurn = k;
      }
    }
    if (hit < 0) {
      if (free >= 0) hit = free, turn = freeTurn;
      else { hit = count++; from[hit] = from[at[0]]; other[hit] = other[at[0]]; other[at[0]] = hit; }
      look[hit] = looks[t];
      carries[hit] = t;
    }
    next[t * 3] = hit;
    next[t * 3 + 1] = at[(turn + 1) % 3];
    next[t * 3 + 2] = at[(turn + 2) % 3];
  }
  return { indices: count <= 65535 ? Uint16Array.from(next) : next, from: from.slice(0, count), carries: carries.slice(0, count) };
}

// Numbers rows of whole numbers, equal rows alike. A Map with such keys took up to 0.3 s.
function numbered(count, width, read) {
  const room = 2 << Math.ceil(Math.log2(count + 1)), slots = new Int32Array(room).fill(-1), rows = new Int32Array(count * width), names = new Uint32Array(count);
  let last = 0;
  for (let i = 0; i < count; i++) {
    const at = i * width;
    read(i, rows, at);
    let h = 0;
    // Floats end in zeros, so their high bits have to come down.
    for (let k = at; k < at + width; k++) { h = Math.imul(h ^ rows[k] ^ rows[k] >>> 15, 0x85ebca6b); h ^= h >>> 13; }
    h = Math.imul(h, 0xc2b2ae35);
    search: for (h = (h ^ h >>> 16) & room - 1; ; h = h + 1 & room - 1) {
      const o = slots[h];
      if (o < 0) { slots[h] = i; names[i] = last++; break; }
      for (let k = 0; k < width; k++) if (rows[o * width + k] !== rows[at + k]) continue search;
      names[i] = names[o];
      break;
    }
  }
  return names;
}

// A surveyed sheet, as wall-frames.js and roof-frames.js leave it, with a third of its
// corners. Where the survey gives no place in a photograph, the first corner says so
// in the fourth part of its normal: that is all the shader asks of it. `apart` keeps the corners of walls from
// being shared with roofs, for the tile whose shopfronts move only walls (street-fronts.js).
export function shareCorners(part, apart = false) {
  const { vertices: v, normals, wall, indices } = part, size = normals.length / wall.length, bits = new Int32Array(v.buffer, v.byteOffset, v.length);
  const places = numbered(wall.length, 4, (c, rows, at) => {
    // Zero has two signs.
    for (let k = 0; k < 3; k++) rows[at + k] = v[c * 5 + k] === 0 ? 0 : bits[c * 5 + k];
    rows[at + 3] = apart && wall[c] >= 0 ? 1 : 0;
  });
  const bare = (t) => {
    const a = indices[t * 3] * 5 + 3, b = indices[t * 3 + 1] * 5 + 3, c = indices[t * 3 + 2] * 5 + 3;
    return v[a] < -.5 || v[a] === v[b] && v[a] === v[c] && v[a + 1] === v[b + 1] && v[a + 1] === v[c + 1];
  };
  const looks = numbered(indices.length / 3, 2, (t, rows, at) => {
    const c = indices[t * 3], n = c * size;
    rows[at] = (normals[n] + 128) << 17 | (normals[n + 1] + 128) << 9 | (normals[n + 2] + 128) << 1 | bare(t);
    rows[at + 1] = wall[c];
  });
  const { indices: next, from, carries } = firstCorners(indices, places, looks);
  const out = { vertices: new Float32Array(from.length * 3), normals: new normals.constructor(from.length * size), wall: new wall.constructor(from.length) };
  for (let i = 0; i < from.length; i++) {
    const t = carries[i], c = from[i], carrier = t < 0 ? c : indices[t * 3];
    for (let k = 0; k < 3; k++) out.vertices[i * 3 + k] = v[c * 5 + k];
    for (let k = 0; k < size; k++) out.normals[i * size + k] = normals[carrier * size + k];
    out.normals[i * size + 3] = t >= 0 && bare(t) ? 127 : 0;
    out.wall[i] = wall[carrier];
  }
  return { ...part, ...out, indices: next };
}
