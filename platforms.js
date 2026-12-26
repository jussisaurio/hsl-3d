import { crossAt, wireSpans, skew } from "./station-wire.js";
import * as T from "three";
import outlines from "./central-platforms.json" with { type: "json" };
import { faces, gantry, signs } from "./central-layout.js";
import { section, platformSpan } from "./platform-profile.js";

// Takes out the rows that lie on the line between their neighbours, in all halves at
// once. A row that one half does not have, or that is its end, stays in the others.
const straight = 0.01, longest = 64;
export function straighten(halves) {
  const cuts = [...new Set(halves.flatMap((rows) => [...rows.keys()]))].sort((a, b) => a - b), ends = new Set();
  for (const rows of halves) {
    const own = [...rows.keys()];
    own.forEach((z, i) => { if (!rows.get(z) || !rows.get(own[i - 1]) || !rows.get(own[i + 1])) ends.add(z); });
  }
  const fits = (from, to) => halves.every((rows) => {
    const a = rows.get(cuts[from]), b = rows.get(cuts[to]);
    for (let i = from + 1; i < to; i++) {
      const row = rows.get(cuts[i]), k = (cuts[i] - cuts[from]) / (cuts[to] - cuts[from]);
      if (!row) continue;
      if (!a || !b || row.some((p, n) => Math.abs(a[n][0] + (b[n][0] - a[n][0]) * k - p[0]) > straight || Math.abs(a[n][1] + (b[n][1] - a[n][1]) * k - p[1]) > straight)) return false;
    }
    return true;
  });
  for (let from = 0; from < cuts.length - 1;) {
    let to = from + 1;
    while (to + 1 < cuts.length && !ends.has(cuts[to]) && cuts[to + 1] - cuts[from] <= longest && fits(from, to + 1)) to++;
    for (let i = from + 1; i < to; i++) for (const rows of halves) rows.delete(cuts[i]);
    from = to;
  }
}

// Shared transverse cuts keep the adjoining halves of an island flush.
// Pigment alpha 3 flags granite paving, 4 the ribbed safety strip.
export function platforms(box, solid, tracks, part, heightAt) {
  const rails = new Map(tracks.map((track) => [track.platform, track]));
  const xyz = [],
    colors = [],
    treads = [];
  function quad(a, b, c, d, p) {
    for (const v of [a, b, c, a, c, d]) {
      xyz.push(...v);
      colors.push(...p);
    }
  }
  const steel = [0.228, 0.255, 0.253],
    zinc = [0.45, 0.49, 0.5],
    lamp = [1, 0.845, 0.583, 1];
  // A row every 4 m along each face, then only those where an edge bends by more than
  // a centimetre. The halves of an island bend together, or a gap would open between them.
  const rows = new Map(), islands = new Map();
  for (const { ref, side, island } of faces.values()) {
    const points = outlines[ref];
    if (!points) continue;
    const east = side === "east", along = points.map((p) => p[1]), low = Math.ceil(Math.min(...along)), high = Math.floor(Math.max(...along));
    const cuts = [low];
    for (let z = Math.ceil((low + 1) / 4) * 4; z < high; z += 4) cuts.push(z);
    cuts.push(high);
    rows.set(ref, new Map(cuts.map((z) => {
      const span = platformSpan(points, z, rails.get(ref), east);
      if (!span || span[1] - span[0] < 0.63) return [z, null];
      const [l, r] = span;
      return [z, (east ? [l, r - 0.56, r - 0.34, r] : [l, l + 0.34, l + 0.56, r]).map((x) => [x, heightAt(x, z) + 0.55, z])];
    })));
    if (!islands.has(island)) islands.set(island, []);
    islands.get(island).push(rows.get(ref));
  }
  for (const halves of islands.values()) straighten(halves);
  for (const { ref, side, island } of faces.values()) {
    const points = outlines[ref];
    if (!points) continue;
    const east = side === "east";
    const high = Math.floor(Math.max(...points.map((p) => p[1])));
    let last;
    for (const row of rows.get(ref).values()) {
      if (!row) {
        last = null;
        continue;
      }
      const down = ([x, y, z]) => [x, y - 0.83, z];
      if (last) {
        for (let i = 0; i < 3; i++) {
          treads.push(xyz.length / 3, xyz.length / 3 + 6);
          quad(
            last[i],
            row[i],
            row[i + 1],
            last[i + 1],
            i === 1 ? [0.93, 0.77, 0.33, 4] : [0.535, 0.53, 0.499, 3],
          );
        }
        quad(
          last[0],
          down(last[0]),
          down(row[0]),
          row[0],
          [0.28, 0.27, 0.25, 0],
        );
        quad(
          last[3],
          row[3],
          down(row[3]),
          down(last[3]),
          [0.28, 0.27, 0.25, 0],
        );
      } else
        quad(row[0], row[3], down(row[3]), down(row[0]), [0.34, 0.32, 0.31, 0]);
      last = row;
    }
    if (last) {
      const [a, , , b] = last;
      quad(
        a,
        [a[0], a[1] - 0.83, a[2]],
        [b[0], b[1] - 0.83, b[2]],
        b,
        [0.34, 0.32, 0.31, 0],
      );
    }
    // A row of paired luminaires shared between adjoining faces.
    if (east || !island.east)
      for (let z = -113; z < high; z += 32) {
        const span = section(points, z);
        if (!span || span[1] - span[0] < 2) continue;
        const x =
            island.east && island.west
              ? span[0] + 0.35
              : (span[0] + span[1]) / 2,
          y = heightAt(x, z);
        box(x, y + 4.32, z, 0.18, 7.65, 0.18, steel);
        box(x, y + 8.13, z, 3.8, 0.18, 0.38, zinc);
        box(x, y + 8, z, 3.6, 0.09, 0.3, lamp);
        box(x, y + 1, z, 0.41, 0.88, 0.42, steel);
        if (z + 8 < high) {
          box(x, y + 4.82, z, 2.25, 0.092, 0.13, steel);
          for (const side of [-1, 1]) {
            const number = (side < 0 ? island.west : island.east)?.ref;
            if (!outlines[number] || !section(outlines[number], z)) continue;
            const px = x + side * 0.78,
              pz = z - side * 0.042;
            box(px, y + 4.36, pz, 0.86, 0.86, 0.18, [0.052, 0.101, 0.181]);
            const { column, row } = signs.cells.get(number);
            for (const face of [-1, 1]) {
              const g = new T.PlaneGeometry(0.8, 0.8).rotateY(
                face < 0 ? Math.PI : 0,
              );
              part(g, px + face * 0.005, y + 4.36, pz + face * 0.098, [
                column,
                row,
                0,
                5,
              ]);
            }
          }
        }
      }
  }
  // Closed triangular bars present a silhouette from above and below,
  // with no per-fitting meshes or duplicate reversed faces.
  function bar(a, b, width, tint) {
    const dir = new T.Vector3(...b).sub(new T.Vector3(...a)).normalize();
    const axis = new T.Vector3(1, 0, 0);
    if (Math.abs(dir.x) > 0.9) axis.set(0, 0, 1);
    const u = new T.Vector3().crossVectors(dir, axis).normalize();
    const v = new T.Vector3().crossVectors(dir, u);
    const corners = [0, 1, 2].map((i) => {
      const phase = (i * Math.PI * 2) / 3;
      return u
        .clone()
        .multiplyScalar(width * 0.6 * Math.cos(phase))
        .addScaledVector(v, width * 0.6 * Math.sin(phase));
    });
    const ring = (p) =>
      corners.map((d) => new T.Vector3(...p).add(d).toArray());
    const from = ring(a),
      to = ring(b);
    for (let i = 0; i < 3; i++) {
      const j = (i + 1) % 3;
      quad(from[i], from[j], to[j], to[i], [...tint, 0]);
    }
  }
  const { west, east, supports } = gantry;
  const portals = gantry.rows.map((z) => ({
    z,
    l: section(outlines[west.ref], z)[0] + west.inset,
    r: section(outlines[east.ref], z + east.sampleOffset)[1] + east.offset,
  }));
  for (const t of tracks) {
    wireSpans(t, portals, heightAt, (a, b, w, kind) =>
      bar(a, b, w, kind === "contact" ? [0.21, 0.163, 0.124] : steel),
    );
  }
  for (const portal of portals) {
    const { l, r, z } = portal;
    const at = (x) => z - (x - l) * skew;
    const y = heightAt((l + r) / 2, z) + 8.88;
    for (const h of [0, 0.9])
      box(
        (l + r) / 2,
        y + h,
        at((l + r) / 2),
        Math.hypot(r - l, at(r) - z) + 0.35,
        0.14,
        0.23,
        steel,
        Math.atan(skew),
      );
    const bays = Math.ceil((r - l) / 1.65);
    for (let i = 0; i < bays; i++) {
      const a = l + ((r - l) * i) / bays,
        b = l + ((r - l) * (i + 1)) / bays;
      bar(
        [a, y + 0.9 * (i % 2), at(a)],
        [b, y + 0.9 * (1 - (i % 2)), at(b)],
        0.102,
        zinc,
      );
      if (i % 4 === 0) box(a, y + 0.45, at(a), 0.094, 0.96, 0.104, steel);
    }
    for (const t of tracks) {
      const pz = crossAt(t, portal);
      if (pz >= t.z) continue;
      const x = t.x + ((pz - t.z) * t.ux) / t.uz,
        h = heightAt(x, pz) + 5.83;
      box(x, (h + y) / 2, pz, 0.055, y - h, 0.055, steel);
      box(x, y - 0.47, pz, 0.147, 0.48, 0.147, [0.25, 0.148, 0.098]);
      for (let j = 0; j < 4; j++)
        box(
          x,
          y - 0.28 - 0.117 * j,
          pz,
          0.218,
          0.048,
          0.218,
          [0.322, 0.205, 0.152],
        );
      box(x, h + 0.86, pz, 1.34, 0.069, 0.076, steel);
      bar([x - 0.61, h + 0.86, at(x - 0.61)], [x, h + 1.62, pz], 0.052, zinc);
    }
    const posts = supports.map(({ ref, inset, sampleOffset }) => {
      const edge = (z) => section(outlines[ref], z)[0] + inset;
      return edge(at(edge(z + sampleOffset)));
    });
    for (const px of [l, ...posts, r]) {
      const pz = at(px),
        base = heightAt(px, pz);
      box(px, (y + base + 0.9) / 2, pz, 0.302, y - base + 0.96, 0.302, steel);
      box(px, base + 0.79, pz, 0.518, 1.61, 0.518, [0.424, 0.412, 0.397]);
      for (const sign of [-1, 1]) {
        const end = px + 1.36 * sign;
        if (end > l && end < r)
          bar([px, y - 1.42, pz], [end, y, at(end)], 0.143, zinc);
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  geo.setAttribute("pigment", new T.Float32BufferAttribute(colors, 4));
  geo.setAttribute(
    "uv",
    new T.Float32BufferAttribute(new Float32Array((xyz.length / 3) * 2), 2),
  );
  geo.computeVertexNormals();
  geo.userData.treads = treads;
  solid.push(geo);
}
