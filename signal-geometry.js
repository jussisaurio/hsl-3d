import { indexVehicle as weld } from "./fleet-buffers.js";
import * as T from "three";
import { signalTiles } from "./signal-sites.js";
import { localTile, tileSize } from "./domain/grid.js";
import { fixture, heads, signalStride } from "./domain/signal-plan.js";
import { meshSphere } from "./mesh-sphere.js";

export function signalVertices(
  key,
  height,
  transfer = [],
  tiles = signalTiles,
) {
  const sites = tiles.get(key);
  if (!sites?.length) return null;
  const [col, row] = localTile(key);
  const bounds = {
    minX: Infinity,
    minZ: Infinity,
    maxX: -Infinity,
    maxZ: -Infinity,
  };
  for (const { x, z } of sites) {
    bounds.minX = Math.min(bounds.minX, x);
    bounds.minZ = Math.min(bounds.minZ, z);
    bounds.maxX = Math.max(bounds.maxX, x);
    bounds.maxZ = Math.max(bounds.maxZ, z);
  }
  // Three splits every cap centre for UVs. The fixtures use local coordinates
  // instead, so one exact weld of the template serves all pole cylinders.
  const cylinder = new T.CylinderGeometry(0.042, 0.061, 1, 9);
  cylinder.deleteAttribute("uv");
  const pole = weld(cylinder.toNonIndexed());
  const box = new T.BoxGeometry();
  // Cut-away visor: long over the lens, sloping back towards the bottom.
  const tube = new T.CylinderGeometry(
    0.119,
    0.119,
    0.235,
    10,
    1,
    true,
    -Math.PI * 0.68,
    Math.PI * 1.36,
  ).rotateX(-Math.PI / 2);
  const rim = tube.attributes.position;
  for (let i = 0; i < rim.count; i++) {
    const low = Math.max(0, 0.55 - rim.getY(i) / 0.119) / 1.55;
    if (rim.getZ(i) > 0) rim.setZ(i, 0.1175 - 0.17 * low);
  }
  const lens = new T.CircleGeometry(0.104, 16);
  // Count with the same placement rules, then write directly into the two
  // transferable buffers. Keep each primitive's hard edges and triangle order.
  let count = 0,
    corners = 0;
  place(null, (g) => {
    count += g.attributes.position.count;
    corners += g.index.count;
  });
  const vertices = new Float32Array(signalStride * count);
  const index =
    count <= 65535 ? new Uint16Array(corners) : new Uint32Array(corners);
  let dst = 0,
    next = 0;
  place(
    height,
    (
      g,
      x,
      y,
      z,
      cs,
      sn,
      offset,
      h,
      kind,
      u = 0,
      v = 0,
      w = 1,
      r = 1,
      d = 1,
    ) => {
      const { position: p, normal: n } = g.attributes;
      const base = dst / signalStride;
      for (const i of g.index.array) index[next++] = base + i;
      for (let i = 0; i < p.count; i++) {
        const a = u + p.getX(i) * w,
          b = v + p.getZ(i) * d;
        vertices[dst++] = x + cs * a + sn * b;
        vertices[dst++] = y + h + p.getY(i) * r;
        vertices[dst++] = z - sn * a + cs * b;
        vertices[dst++] = cs * n.getX(i) + sn * n.getZ(i);
        vertices[dst++] = n.getY(i);
        vertices[dst++] = -sn * n.getX(i) + cs * n.getZ(i);
        vertices[dst++] = kind;
        vertices[dst++] = offset;
        // A visor needs its depth, for the light falling off along it.
        vertices[dst++] = (kind > fixture.hood ? p.getZ(i) : p.getX(i)) * 10;
        vertices[dst++] = p.getY(i) * 10;
      }
    },
  );
  transfer.push(vertices.buffer, index.buffer);
  // The sites' XZ bounds decide when signals appear. Give Three the full
  // fixture sphere too, so the first pinch need not walk the vertices.
  return { vertices, index, bounds, sphere: meshSphere(vertices, signalStride) };

  function place(sample, emit) {
    for (const { x, z, offset, motor, pedestrian: walk, tram } of sites) {
      const y = sample?.(x - col * tileSize, z - row * tileSize);
      let sn = 0,
        cs = 1;
      function put(g, h, kind, u, v, w, r, d) {
        emit(g, x, y, z, cs, sn, offset, h, kind, u, v, w, r, d);
      }
      const tall = motor != null || tram != null;
      const top = tall ? 3.77 : 2.79;
      put(pole, top * 0.5, fixture.metal, 0, 0, 1, top);
      put(pole, 0.17, fixture.housing, 0, 0, 1.94, 0.34);
      put(pole, top - 0.041, fixture.housing, 0, 0, 1.26, 0.092);
      function head(angle, { height: h, lenses }, u = 0) {
        const n = lenses.length;
        if (angle == null) return;
        const r = (angle * Math.PI) / 180;
        sn = Math.sin(r);
        cs = Math.cos(r);
        put(box, h, fixture.housing, u, 0.132, 0.291, 0.27 * n + 0.048, 0.19);
        // A dark board with a pale border keeps the lenses readable against
        // the sky. The lower pedestrian head goes without the wide one.
        const board = lenses === heads.pedestrian.lenses ? 0 : 0.105;
        put(box, h, fixture.trim, u, 0.231, 0.326 + board, 0.27 * n + 0.076 + board, 0.023);
        put(box, h, fixture.housing, u, 0.248, 0.292 + board, 0.27 * n + 0.042 + board, 0.018);
        if (u)
          put(
            box,
            h,
            fixture.metal,
            u / 2,
            0.016,
            Math.abs(u) + 0.09,
            0.075,
            0.088,
          );
        for (let j = 0; j < n; j++) {
          const a = h + 0.27 * ((n - 1) * 0.5 - j);
          put(tube, a, fixture.hood + lenses[j], u, 0.372);
          put(lens, a, lenses[j], u, 0.261);
        }
      }
      head(motor, heads.motor);
      head(walk, heads.pedestrian);
      head(tram, heads.tram, motor == null ? 0 : 0.434);
      if (walk != null) {
        sn = Math.sin((walk * Math.PI) / 180);
        cs = Math.cos((walk * Math.PI) / 180);
        put(box, 1.095, fixture.button, 0, 0.101, 0.136, 0.252, 0.112);
        put(box, 1.1, fixture.housing, 0, 0.161, 0.085, 0.144, 0.012);
        put(lens, 1.1, fixture.trim, 0, 0.17, 0.313, 0.313);
      }
    }
  }
}
