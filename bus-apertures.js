import { finishStride } from "./domain/coach-doors.js";
import { BufferAttribute } from "three";

// Excise boarding apertures during mesh construction, never using a fragment
// discard. A flat face can span both doors. Interpolate all channels to
// preserve corner normals and continuous livery coordinates.
export function cutBoardingBays(body, { doors, entrance }, open) {
  const keys = ["position", "normal", "uv", "coat"];
  const { floor, lintel, halfOpening: half, cabinCut, shellCut } = entrance;
  // Retain the floor triangles and sill at the lower clipping plane.
  const bottom = floor + 0.0001;
  const inner = open ? cabinCut : shellCut;
  for (const centre of doors) {
    const attrs = keys.map((k) => body.attributes[k]);
    const [position, , , coat] = attrs;
    const chunks = [];
    let start = 0,
      size = 0;
    function copy(end) {
      if (end > start) chunks.push({ start, end });
      size += end - start;
    }
    function vertex(i) {
      const row = [];
      for (const { array, itemSize } of attrs)
        for (let j = 0; j < itemSize; j++) row.push(array[i * itemSize + j]);
      return row;
    }
    // Split a convex polygon by a plane. Emit triangles on the retained
    // side and pass only the aperture candidate on for further clipping.
    function clip(poly, axis, plane, direction) {
      let a = poly.at(-1);
      const inside = [],
        outside = [];
      for (const b of poly) {
        const u = direction * (a[axis] - plane),
          v = direction * (b[axis] - plane);
        if (u * v < 0) {
          const t = u / (u - v);
          const point = a.map((n, k) => n + (b[k] - n) * t);
          inside.push(point);
          outside.push(point);
        }
        if (v >= 0) inside.push(b);
        if (v <= 0) outside.push(b);
        a = b;
      }
      if (outside.length >= 3) {
        chunks.push({ outside });
        size += 3 * (outside.length - 2);
      }
      return inside;
    }
    const p = position.array;
    for (let i = 0; i < position.count; i += 3) {
      const j = 3 * i;
      if (
        coat.getW(i) >= finishStride ||
        Math.max(p[j], p[j + 3], p[j + 6]) < shellCut - entrance.sillDepth ||
        Math.min(p[j], p[j + 3], p[j + 6]) >= inner ||
        Math.max(p[j + 1], p[j + 4], p[j + 7]) <= bottom ||
        Math.min(p[j + 1], p[j + 4], p[j + 7]) >= lintel ||
        Math.max(p[j + 2], p[j + 5], p[j + 8]) <= centre - half ||
        Math.min(p[j + 2], p[j + 5], p[j + 8]) >= centre + half
      )
        continue;
      copy(i);
      start = i + 3;
      let rest = clip(
        [vertex(i), vertex(i + 1), vertex(i + 2)],
        2,
        centre - half,
        1,
      );
      if (rest.length) rest = clip(rest, 2, centre + half, -1);
      if (rest.length) rest = clip(rest, 1, bottom, 1);
      if (rest.length) rest = clip(rest, 1, lintel, -1);
      if (rest.length) clip(rest, 0, inner, -1);
    }
    copy(position.count);
    let offset = 0;
    for (const key of keys) {
      const { array, itemSize: n } = body.attributes[key];
      const data = new Float32Array(size * n);
      let cursor = 0;
      function emit(row) {
        for (let j = 0; j < n; j++) data[cursor++] = row[offset + j];
      }
      for (const { start, end, outside } of chunks) {
        if (!outside) {
          data.set(array.subarray(start * n, end * n), cursor);
          cursor += (end - start) * n;
        } else
          for (let i = 2; i < outside.length; i++) {
            emit(outside[0]);
            emit(outside[i - 1]);
            emit(outside[i]);
          }
      }
      body.setAttribute(key, new BufferAttribute(data, n));
      offset += n;
    }
  }
  return body;
}
