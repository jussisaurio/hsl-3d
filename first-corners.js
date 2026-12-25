// A face of a house is flat and belongs to one wall, so what it carries is the
// same at its three corners. The card takes such values from the first corner
// of a triangle alone (`flat,first` in gpu/wgsl.js). The other two may then belong
// to any face around, and a corner is needed about once for each place instead
// of once for each face that meets there: a third of them for all walls.
//
// places: one number for each corner of the sheet, equal where they coincide.
// looks: one number for each triangle, equal where all that is flat is the same.
// The triangles keep their order and their winding. from[i] is the old corner
// whose place the new corner i takes, carries[i] the triangle whose look it has.
export function firstCorners(indices, places, looks) {
  const next = new Uint32Array(indices.length), first = new Map(), from = [], carries = [], look = [], other = [];
  const add = (corner) => { from.push(corner); carries.push(-1); look.push(-1); other.push(-1); return from.length - 1; };
  const at = [0, 0, 0];
  for (let t = 0; t < looks.length; t++) {
    let hit = -1, turn = 0, free = -1, freeTurn = 0;
    for (let k = 0; k < 3; k++) {
      const corner = indices[t * 3 + k], place = places[corner];
      let i = first.get(place);
      if (i === undefined) first.set(place, i = add(corner));
      at[k] = i;
      for (; i >= 0 && hit < 0; i = other[i]) {
        if (look[i] === looks[t]) hit = i, turn = k;
        else if (look[i] < 0 && free < 0) free = i, freeTurn = k;
      }
    }
    if (hit < 0) {
      if (free >= 0) hit = free, turn = freeTurn;
      else { hit = add(from[at[0]]); other[hit] = other[at[0]]; other[at[0]] = hit; }
      look[hit] = looks[t];
      carries[hit] = t;
    }
    next[t * 3] = hit;
    next[t * 3 + 1] = at[(turn + 1) % 3];
    next[t * 3 + 2] = at[(turn + 2) % 3];
  }
  return { indices: from.length <= 65535 ? Uint16Array.from(next) : next, from, carries };
}
