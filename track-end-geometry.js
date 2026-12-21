import * as T from "three";
import {
  hall,
  coveredWidth,
  hallLamps as lamps,
  bufferBody,
  soffit,
} from "./domain/station-hall.js";
import { tracks as gauges } from "./domain/street-strips.js";

export const endFinish = Object.freeze({
  rubber: 0,
  oxide: 1,
  polished: 2,
  steel: 3,
  safetyYellow: 4,
  white: 5,
  red: 6,
  concrete: 7,
  glazing: 8,
  paving: 9,
  lamp: 10,
});

// One batch for the track ends and the covered west platforms. Local Z
// points into the terminus. Each frame uses its own rail tangent.
export function trackEndGeometry(tracks, heightAt) {
  const xyz = [],
    finishes = [];
  function quad(a, b, c, d, kind) {
    for (const p of [a, b, c, a, c, d]) {
      xyz.push(...p);
      finishes.push(kind);
    }
  }
  function frame(x, y, z, s, c) {
    const pt = (u, h, v) => [x + u * c + v * s, y + h, z - u * s + v * c];
    function box(u, h, v, w, H, d, k, rise = 0) {
      const corner = (i) =>
        pt(
          u + (i & 1 ? w : -w) * 0.5,
          h + (i & 2 ? H : -H) * 0.5 + (i & 4 ? rise : -rise) * 0.5,
          v + (i & 4 ? d : -d) * 0.5,
        );
      const a = corner(0),
        b = corner(1),
        e = corner(2),
        f = corner(3),
        g = corner(4),
        j = corner(5),
        l = corner(6),
        m = corner(7);
      quad(a, e, f, b, k);
      quad(g, j, m, l, k);
      quad(e, l, m, f, k);
      quad(a, b, j, g, k);
      quad(a, g, l, e, k);
      quad(b, f, m, j, k);
    }
    return { pt, box };
  }
  for (const { ux, uz, stop } of tracks) {
    if (!stop) continue;
    const { x, z, tail } = stop;
    const base = heightAt(x, z);
    const { box, pt } = frame(x, base, z, ux, uz);
    // Continuous raised rail head and web through the empty track pocket.
    for (const side of [-1, 1]) {
      const a = (side * gauges.railway.gauge) / 2;
      for (let start = -12; start < tail; start += 4) {
        const end = Math.min(start + 4, tail);
        const lift = (t) => {
          const [u, , v] = pt(a, 0, t);
          return heightAt(u, v) - base;
        };
        const h0 = lift(start),
          h1 = lift(end),
          h = (h0 + h1) / 2;
        box(
          a,
          h + 0.017,
          (start + end) / 2,
          0.083,
          0.15,
          end - start,
          endFinish.oxide,
          h1 - h0,
        );
        box(
          a,
          h + 0.102,
          (start + end) / 2,
          0.073,
          0.035,
          end - start,
          endFinish.polished,
          h1 - h0,
        );
      }
      // Long yellow sliding shoe, gussets and triangular braces.
      box(
        a,
        0.18,
        bufferBody.shoe.centre,
        bufferBody.shoe.width,
        0.19,
        bufferBody.shoe.length,
        endFinish.steel,
      );
      box(
        a,
        0.33,
        bufferBody.shoe.centre,
        0.165,
        0.22,
        4.08,
        endFinish.safetyYellow,
      );
      box(a, 0.85, 0.58, 0.21, 1.08, 0.29, endFinish.safetyYellow);
      box(a, 1.35, 1.14, 0.2, 0.17, 1.43, endFinish.safetyYellow);
      box(a, 0.874, 2.57, 0.196, 0.24, 2.26, endFinish.safetyYellow, -0.92);
      box(a, 0.86, 1.63, 0.153, 0.18, 1.71, endFinish.safetyYellow, 0.86);
      box(a, 0.5, 3.8, 0.26, 0.23, 0.49, endFinish.safetyYellow);
      for (const v of [0.47, 1.15, 2.4, 3.45, 4.04]) {
        box(a, 0.229, v, 0.34, 0.23, 0.149, endFinish.steel);
        box(a + side * 0.176, 0.25, v, 0.034, 0.074, 0.079, endFinish.polished);
      }
      box(a, 1.105, 0.255, 0.47, 0.48, 0.29, endFinish.oxide);
      box(a, 1.105, 0.114, 0.52, 0.52, 0.15, endFinish.steel);
      box(a, 1.1, 0.022, 0.49, 0.49, 0.044, endFinish.rubber);
    }
    for (const v of [0.55, 1.67, 3.84])
      box(
        0,
        v > 2 ? 0.48 : 1.32,
        v,
        1.53,
        0.174,
        0.159,
        endFinish.safetyYellow,
      );
    box(
      0,
      1.082,
      bufferBody.beam.centre,
      bufferBody.beam.width,
      0.345,
      bufferBody.beam.length,
      endFinish.safetyYellow,
    );
    box(0, 1.107, 0.388, 0.79, 0.292, 0.061, endFinish.steel);
    box(0, 1.107, 0.348, 0.68, 0.193, 0.038, endFinish.white);
    for (const sign of [-1, 1])
      box(sign * 0.24, 1.107, 0.321, 0.13, 0.194, 0.022, endFinish.red);
  }
  // Measured north-east corner of the municipal office block.
  const { box } = frame(hall.x, 0, hall.z, hall.s, hall.c);
  const overlap = 0.04;
  box(
    -hall.width / 2,
    soffit - 0.095,
    hall.depth / 2,
    hall.width + overlap,
    0.22,
    hall.depth + overlap,
    endFinish.concrete,
  );
  box(-73.6, 6.86, 0.26, 19.1, 7.66, 0.52, endFinish.glazing);
  box(-coveredWidth, 6.86, 18.74, 0.35, 7.66, 37.45, endFinish.glazing);
  box(-32.08, 6.86, 37.12, 64.16, 7.66, 0.44, endFinish.glazing);
  box(-32.08, 4.02, 32.26, 64.12, 0.66, 9.3, endFinish.paving);
  box(
    -coveredWidth / 2,
    10.36,
    0.04,
    coveredWidth,
    0.58,
    0.39,
    endFinish.steel,
  );
  box(-0.085, 10.36, 18.66, 0.32, 0.58, 37.32, endFinish.steel);
  for (let i = 0; i < 5; i++) {
    const u = i === 0 ? 0.032 : -12.54 - (i - 1) * 15.96;
    box(u, 10.15, 18.54, 0.8, 0.68, 37.05, endFinish.concrete);
    for (const d of [1.05, 13.54, 26.03, 36.4]) {
      box(u, 6.95, d, 0.56, 6.99, 0.64, endFinish.concrete);
      box(u, 4.86, d, 0.62, 1.25, 0.7, endFinish.steel);
      box(u, 5.46, d, 0.625, 0.102, 0.706, endFinish.safetyYellow);
      box(u, 9.71, d, 0.87, 0.49, 0.94, endFinish.concrete);
    }
  }
  for (let i = 0; i < lamps.columns; i++) {
    const u = lamps.firstX - i * lamps.across;
    for (let j = 0; j < lamps.rows; j++) {
      const v = lamps.firstZ + j * lamps.along;
      box(u, 10.28, v, 0.37, 0.28, 3.66, endFinish.steel);
      box(u, 10.108, v, 0.28, 0.09, 3.55, endFinish.lamp);
    }
  }
  for (let i = 0; i < lamps.rows; i++)
    box(
      -coveredWidth / 2,
      9.85,
      1.14 + lamps.along * i,
      coveredWidth,
      0.31,
      0.22,
      endFinish.steel,
    );
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  geo.setAttribute("finish", new T.Uint8BufferAttribute(finishes, 1));
  return geo;
}
