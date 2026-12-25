import * as T from "three";
import { farIndex, farStages } from "./monument-parts.js";

// Building blocks for the modelled monuments. Everything runs in a worker:
// parts are written straight into shared vertex lists, then occlusion and
// floodlighting are traced through a voxel copy of the finished building.
const up = new T.Vector3(0, 1, 0);

// With `plain` the same models give their bare masses for the distance:
// walls without openings, fewer sides, nothing thinner than a mast.
export function monumentKit(lookup, plain = false) {
  const position = [], normal = [], uv = [], finish = [];
  const coarse = [], fine = [];
  let index = coarse;
  let frame = new T.Matrix4(), turn = new T.Matrix3();
  const v = new T.Vector3(), n = new T.Vector3();

  function vertex(x, y, z, nx, ny, nz, s, t, id) {
    v.set(x, y, z).applyMatrix4(frame);
    n.set(nx, ny, nz).applyMatrix3(turn).normalize();
    position.push(v.x, v.y, v.z);
    normal.push(n.x, n.y, n.z);
    uv.push(s, t);
    finish.push(id);
    return finish.length - 1;
  }
  const colour = new T.Color();
  function paint([hex, kind = 0]) {
    colour.set(hex).convertLinearToSRGB();
    return lookup(colour.r, colour.g, colour.b, kind);
  }
  // Leave out rows closer than `gap` to the one before, but keep both ends.
  function sparse(rows, gap) {
    let last = rows[0];
    return rows.filter((row, i) => {
      const keep = !i || i === rows.length - 1 || Math.hypot(row[0] - last[0], row[1] - last[1]) > gap;
      if (keep) last = row;
      return keep;
    });
  }
  // From afar a wall and its windows merge into one tone.
  function average(holes, area, mat, pane) {
    const share = Math.round(holes.reduce((sum, { w, h }) => sum + w * h, 0) / area * 5) / 5, glass = holes[0]?.pane ?? pane;
    if (!share || !glass) return mat;
    return share > 0.5 ? glass : [new T.Color(mat[0]).lerp(new T.Color(glass[0]), share * 0.8).getHex(), mat[1]];
  }
  // Work in a local frame, for example one of four identical porticoes.
  function at(x, y, z, yaw, draw) {
    const outer = frame, spin = turn;
    frame = outer.clone().multiply(new T.Matrix4().makeRotationY(yaw).setPosition(x, y, z));
    turn = new T.Matrix3().setFromMatrix4(frame);
    draw();
    frame = outer;
    turn = spin;
  }
  // Mouldings, leaves and railings leave the draw range at a distance.
  function detail(draw) {
    if (plain) return;
    const outer = index;
    index = fine;
    draw();
    index = outer;
  }
  function add(g, x, y, z, mat) {
    if (plain) {
      g.computeBoundingSphere();
      if (g.boundingSphere.radius < 1.6) return;
    }
    const id = paint(mat), first = finish.length;
    const p = g.attributes.position, q = g.attributes.normal, t = g.attributes.uv;
    for (let i = 0; i < p.count; i++)
      vertex(p.getX(i) + x, p.getY(i) + y, p.getZ(i) + z, q.getX(i), q.getY(i), q.getZ(i),
        t ? t.getX(i) : 0, t ? t.getY(i) : 0, id);
    if (g.index) for (const i of g.index.array) index.push(first + i);
    else for (let i = 0; i < p.count; i++) index.push(first + i);
  }
  // Large faces need interior vertices to carry occlusion and light.
  const cuts = (size) => plain ? Math.ceil(size / 24) : size > 4.5 ? Math.ceil(size / 3.2) : 1;
  function box(x, y, z, w, h, d, mat, pitch = 0, roll = 0) {
    if (plain && (Math.max(w, h, d) < 2 || w + h + d - Math.max(w, h, d) - Math.min(w, h, d) < 0.8)) return;
    const g = new T.BoxGeometry(w, h, d, cuts(w), cuts(h), cuts(d));
    if (pitch) g.rotateX(pitch);
    if (roll) g.rotateZ(roll);
    add(g, x, y, z, mat);
  }
  // Revolve [radius, height] rows. A repeated row leaves a crisp edge.
  function lathe(x, z, rows, mat, sides = 24, { flat = false, arc = Math.PI * 2, phase = 0 } = {}) {
    if (plain) {
      const wide = Math.max(...rows.map(([r]) => r));
      if (wide < 0.8) return;
      sides = Math.min(sides, wide < 2 ? 5 : wide < 6 ? 10 : 20);
      rows = sparse(rows, 0.25 + wide * 0.12);
    }
    const id = paint(mat);
    const slopes = rows.slice(1).map(([r, y], i) => {
      const dr = r - rows[i][0], dy = y - rows[i][1], l = Math.hypot(dr, dy) || 1;
      return [dy / l, -dr / l, l];
    });
    let run = 0;
    const total = slopes.reduce((s, [, , l]) => s + l, 0) || 1;
    for (let k = 0; k < slopes.length; k++) {
      const [ny, nr, l] = [slopes[k][1], slopes[k][0], slopes[k][2]];
      if (l < 1e-4) continue;
      const soft = (j) => {
        const o = slopes[j];
        // Edges sharper than about 40 degrees stay crisp.
        return o && o[0] * nr + o[1] * ny > 0.76 ? [nr + o[0], ny + o[1]] : [nr, ny];
      };
      const a = soft(k - 1), b = soft(k + 1), first = finish.length;
      const columns = flat ? sides * 2 : sides + 1;
      for (let i = 0; i < columns; i++) {
        const step = flat ? Math.ceil(i / 2) : i;
        const angle = phase + step / sides * arc;
        const facing = flat ? phase + ((i >> 1) + 0.5) / sides * arc : angle;
        const s = Math.sin(angle), c = Math.cos(angle), S = Math.sin(facing), C = Math.cos(facing);
        for (const [[r, y], [m, w], t] of [[rows[k], a, run], [rows[k + 1], b, run + l]])
          vertex(x + r * s, y, z + r * c, m * S, w, m * C, step / sides, t / total, id);
      }
      for (let i = 0; i < columns - 1; i += flat ? 2 : 1) {
        const o = first + i * 2;
        index.push(o, o + 2, o + 1, o + 1, o + 2, o + 3);
      }
      run += l;
    }
  }
  // Sweep [projection, height] rows along a plan outline with mitred
  // corners. Points run anticlockwise seen from above, outside on the right.
  function sweep(points, profile, mat, closed = true) {
    if (plain) profile = sparse(profile, 0.9);
    // Tall shafts need rows between their ends to carry light and shade.
    const rows = profile.flatMap(([o, y], i) => {
      const [p, q] = profile[i - 1] ?? [o, y], n = Math.ceil(Math.hypot(o - p, y - q) / (plain ? 25 : 6));
      return i && n > 1 ? Array.from({ length: n }, (_, k) => [p + (o - p) * (k + 1) / n, q + (y - q) * (k + 1) / n]) : [[o, y]];
    });
    const id = paint(mat), count = points.length;
    const line = (i) => {
      const [ax, az] = points[(i + count) % count], [bx, bz] = points[(i + 1) % count];
      const l = Math.hypot(bx - ax, bz - az);
      return [(bx - ax) / l, (bz - az) / l, l];
    };
    const corner = (i) => {
      const a = closed || i > 0 ? line(i - 1) : line(i);
      const b = closed || i < count - 1 ? line(i) : line(i - 1);
      const x = -a[1] - b[1], z = a[0] + b[0], k = 2 / (x * x + z * z);
      return [x * k, z * k];
    };
    for (let i = 0; i < (closed ? count : count - 1); i++) {
      const [dx, dz, length] = line(i), p = points[i], q = points[(i + 1) % count];
      const a = corner(i), b = corner(closed ? (i + 1) % count : i + 1);
      const pieces = Math.max(1, Math.ceil(length / (plain ? 25 : 4)));
      for (let k = 0; k < rows.length - 1; k++) {
        const [o0, y0] = rows[k], [o1, y1] = rows[k + 1];
        const l = Math.hypot(o1 - o0, y1 - y0);
        if (l < 1e-4) continue;
        const out = (y1 - y0) / l, rise = -(o1 - o0) / l, first = finish.length;
        for (let j = 0; j <= pieces; j++) {
          const t = j / pieces;
          for (const [o, y] of [rows[k], rows[k + 1]])
            vertex(p[0] + (q[0] - p[0]) * t + (a[0] + (b[0] - a[0]) * t) * o, y,
              p[1] + (q[1] - p[1]) * t + (a[1] + (b[1] - a[1]) * t) * o,
              -dz * out, rise, dx * out, t * length, y, id);
        }
        for (let j = 0; j < pieces; j++) {
          const o = first + j * 2;
          index.push(o, o + 2, o + 1, o + 1, o + 2, o + 3);
        }
      }
    }
  }
  // A wall face with real openings. `map` bends (across, height, depth)
  // onto a plane or a drum. Holes are { u, v, w, h, arch } with u at the
  // centre and arch as the rise above the springing line.
  function skin(u0, u1, v0, v1, holes, mat, {
    map = (u, y, d) => [u, y, -d], depth = 0.35, pane, reveal = mat, bars, cell = 2.6,
  } = {}) {
    if (plain) {
      mat = average(holes, (u1 - u0) * (v1 - v0), mat, pane);
      holes = [];
      // A round wall keeps its round shape to within half a metre.
      const strays = (size) => {
        const [a, b, c] = [0, size / 2, size].map((u) => map(Math.min(u1, u0 + u), v0, 0));
        return Math.hypot(...b.map((v, i) => v - (a[i] + c[i]) / 2)) > 0.5;
      };
      cell = 25;
      while (cell > 1.5 && strays(Math.min(cell, u1 - u0))) cell /= 2;
    }
    const id = paint(mat);
    const put = (u, y, d, normalAt, who) => {
      const [x, h, z] = map(u, y, d);
      return vertex(x, h, z, ...normalAt, u, y, who);
    };
    const facing = (u, y) => {
      const e = 0.01, [x, h, z] = map(u, y, 0), [X, H, Z] = map(u, y, -e);
      return [X - x, H - h, Z - z];
    };
    const lines = (lo, hi, marks) => {
      const all = [lo, hi, ...marks.filter((m) => m > lo + 1e-3 && m < hi - 1e-3)].sort((a, b) => a - b);
      const result = [];
      for (let i = 0; i < all.length - 1; i++) {
        if (all[i + 1] - all[i] < 1e-3) continue;
        const parts = Math.max(1, Math.ceil((all[i + 1] - all[i]) / cell));
        for (let j = 0; j < parts; j++) result.push(all[i] + (all[i + 1] - all[i]) * j / parts);
      }
      return [...result, hi];
    };
    // Neighbouring cells of a flat wall share their corners.
    const seen = new Map(), corner = (u, y) => {
      const key = u * 4096 + y;
      if (!seen.has(key)) seen.set(key, put(u, y, 0, facing(u, y), id));
      return seen.get(key);
    };
    const us = lines(u0, u1, holes.flatMap(({ u, w }) => [u - w / 2, u, u + w / 2]));
    const vs = lines(v0, v1, holes.flatMap(({ v: y, h, arch = 0 }) => [y, y + h - arch, y + h]));
    const inside = (u, y) => holes.find((o) => Math.abs(u - o.u) < o.w / 2 && y > o.v && y < o.v + o.h);
    for (let i = 0; i < us.length - 1; i++) for (let j = 0; j < vs.length - 1; j++) {
      if (inside((us[i] + us[i + 1]) / 2, (vs[j] + vs[j + 1]) / 2)) continue;
      const [a, b, c, d] = [corner(us[i], vs[j]), corner(us[i + 1], vs[j]), corner(us[i], vs[j + 1]), corner(us[i + 1], vs[j + 1])];
      index.push(a, b, c, b, d, c);
    }
    for (const hole of holes) {
      const { u, v: y, w, h, arch = 0 } = hole;
      const spring = y + h - arch, outline = [[u - w / 2, y]];
      const steps = arch ? 10 : 1;
      for (let i = 0; i <= steps; i++) {
        const a = Math.PI * (1 - i / steps);
        outline.push(arch ? [u + Math.cos(a) * w / 2, spring + Math.sin(a) * arch] : [u + (i - 0.5) * w, y + h]);
      }
      outline.push([u + w / 2, y]);
      // Spandrels above the arch.
      if (arch) for (const side of [-1, 1]) {
        const corner = put(u + side * w / 2, y + h, 0, facing(u, y), id);
        const arc = outline.slice(1, -1).filter(([a]) => (a - u) * side >= -1e-6);
        const ring = arc.map(([a, b]) => put(a, b, 0, facing(a, b), id));
        for (let i = 0; i < ring.length - 1; i++) index.push(corner, ring[i], ring[i + 1]);
      }
      const inner = paint(reveal), sunk = hole.depth ?? depth;
      for (let i = 0; i < outline.length; i++) {
        const [a, b] = outline[i], [c, d] = outline[(i + 1) % outline.length];
        const l = Math.hypot(c - a, d - b);
        if (l < 1e-4) continue;
        // Turn the in-plane inward direction into the wall's own axes.
        const o = map(a, b, 0), e = map(a + (d - b) / l * 0.01, b - (c - a) / l * 0.01, 0);
        const side = [e[0] - o[0], e[1] - o[1], e[2] - o[2]], first = finish.length;
        for (const [s, t] of [[a, b], [c, d]]) for (const deep of [0, sunk]) put(s, t, deep, side, inner);
        index.push(first, first + 1, first + 2, first + 1, first + 3, first + 2);
      }
      if (!(hole.pane ?? pane)) continue;
      const glass = paint(hole.pane ?? pane), centre = [u, (y + spring) / 2];
      const hub = finish.length;
      const look = facing(...centre);
      const [x, H, z] = map(...centre, sunk);
      vertex(x, H, z, ...look, 0.5, 0.45, glass);
      for (const [a, b] of outline) {
        const [X, Y, Z] = map(a, b, sunk);
        vertex(X, Y, Z, ...look, (a - u) / w + 0.5, (b - y) / h, glass);
      }
      for (let i = 0; i < outline.length; i++)
        index.push(hub, hub + 1 + (i + 1) % outline.length, hub + 1 + i);
      const lattice = hole.bars ?? bars;
      if (lattice) detail(() => {
        const [across, down, frameMat, thick = 0.09] = lattice, bar = paint(frameMat);
        const strip = (a, b, c, d) => {
          const l = Math.hypot(c - a, d - b), nx = -(d - b) / l * thick / 2, ny = (c - a) / l * thick / 2;
          const first = finish.length;
          for (const [s, t] of [[a - nx, b - ny], [c - nx, d - ny], [a + nx, b + ny], [c + nx, d + ny]])
            put(s, t, sunk - 0.07, look, bar);
          index.push(first, first + 1, first + 2, first + 1, first + 3, first + 2);
        };
        const top = (s) => arch ? spring + arch * Math.sqrt(Math.max(0, 1 - ((s - u) / (w / 2)) ** 2)) : y + h;
        for (let i = 1; i < across; i++) { const s = u - w / 2 + w * i / across; strip(s, y, s, top(s)); }
        for (let i = 1; i < down; i++) {
          const t = y + h * i / down;
          const half = t > spring && arch ? w / 2 * Math.sqrt(Math.max(0, 1 - ((t - spring) / arch) ** 2)) : w / 2;
          strip(u - half, t, u + half, t);
        }
        for (let i = 0; i < outline.length; i++) strip(...outline[i], ...outline[(i + 1) % outline.length]);
      });
    }
  }
  // Gable or pediment: outline in the XY plane, extruded towards -z.
  function prism(points, depth, mat, x = 0, y = 0, z = 0) {
    const shape = new T.Shape(points.map(([a, b]) => new T.Vector2(a, b)));
    const g = new T.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
    add(g, x, y, z - depth, mat);
  }
  // A beam between two points.
  function rod(a, b, r, mat, sides = 6, r2 = r) {
    if (plain && r < 0.16) return;
    const from = new T.Vector3(...a), to = new T.Vector3(...b), axis = to.clone().sub(from);
    const g = new T.CylinderGeometry(r2, r, axis.length(), plain ? 3 : sides, 1, plain);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up, axis.normalize()));
    const mid = from.add(to).multiplyScalar(0.5);
    add(g, mid.x, mid.y, mid.z, mat);
  }

  // A curved face from point(s, t), both running from 0 to 1. It looks
  // towards ds x dt.
  function sheet(point, columns, rows, mat) {
    if (plain) { columns = Math.ceil(columns / 4); rows = Math.ceil(rows / 5); }
    const id = paint(mat), first = finish.length, e = 1e-3, a = new T.Vector3(), b = new T.Vector3();
    const slope = (out, s, t, ds, dt) => {
      const p = point(Math.min(1, s + ds), Math.min(1, t + dt)), q = point(Math.max(0, s - ds), Math.max(0, t - dt));
      return out.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
    };
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= columns; i++) {
      const s = i / columns, t = j / rows;
      slope(a, s, t, e, 0).cross(slope(b, s, t, 0, e)).normalize();
      vertex(...point(s, t), a.x, a.y, a.z, s, t, id);
    }
    for (let j = 0; j < rows; j++) for (let i = 0; i < columns; i++) {
      const o = first + j * (columns + 1) + i, up = o + columns + 1;
      index.push(o, o + 1, up, up, o + 1, up + 1);
    }
  }

  // Copy the finished solid into half-metre voxels and trace from each
  // vertex: sky occlusion in every direction, and the floodlights that
  // reach it. Columns then darken their portico and cast light and shade
  // on it at night without any per-pixel cost.
  function bake(lamps, size = 0.5, reach = 7) {
    const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < position.length; i++) {
      min[i % 3] = Math.min(min[i % 3], position[i]);
      max[i % 3] = Math.max(max[i % 3], position[i]);
    }
    const dims = min.map((a, d) => Math.ceil((max[d] - a) / size) + 3), base = min.map((a) => a - size);
    const [w, h, d] = dims, solid = new Uint8Array(w * h * d);
    const cellAt = (x, y, z) => {
      const i = (x - base[0]) / size | 0, j = (y - base[1]) / size | 0, k = (z - base[2]) / size | 0;
      return i < 0 || j < 0 || k < 0 || i >= w || j >= h || k >= d ? -1 : i + w * (j + h * k);
    };
    for (const list of [coarse, fine]) for (let i = 0; i < list.length; i += 3) {
      const [a, b, c] = [list[i] * 3, list[i + 1] * 3, list[i + 2] * 3];
      const long = Math.max(...[[a, b], [b, c], [c, a]].map(([p, q]) =>
        Math.hypot(position[p] - position[q], position[p + 1] - position[q + 1], position[p + 2] - position[q + 2])));
      const n = Math.max(1, Math.ceil(long / size * 1.4));
      for (let s = 0; s <= n; s++) for (let t = 0; t <= n - s; t++) {
        const r = s / n, q = t / n, m = 1 - r - q;
        const at = cellAt(position[a] * m + position[b] * r + position[c] * q,
          position[a + 1] * m + position[b + 1] * r + position[c + 1] * q,
          position[a + 2] * m + position[b + 2] * r + position[c + 2] * q);
        if (at >= 0) solid[at] = 1;
      }
    }
    const rays = Array.from({ length: 18 }, (_, i) => {
      const y = 1 - (i + 0.5) / 9, a = i * 2.39996, r = Math.sqrt(1 - y * y);
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
    const out = new Uint8Array(finish.length * 4);
    for (let i = 0; i < finish.length; i++) {
      const o = i * 3, nx = normal[o], ny = normal[o + 1], nz = normal[o + 2];
      const x = position[o] + nx * size * 1.1, y = position[o + 1] + ny * size * 1.1, z = position[o + 2] + nz * size * 1.1;
      let open = 0, weight = 0;
      for (const [rx, ry, rz] of rays) {
        const cos = rx * nx + ry * ny + rz * nz;
        if (cos < 0.08) continue;
        weight += cos;
        let clear = 1;
        for (let t = size; t < reach; t += size * (t < 2 ? 1 : 1.7)) {
          const at = cellAt(x + rx * t, y + ry * t, z + rz * t);
          if (at >= 0 && solid[at]) { clear = t / reach * 0.7; break; }
        }
        open += cos * clear;
      }
      let glow = 0, cool = 0;
      for (const [lx, ly, lz, power, range, white = 0] of lamps) {
        const dx = lx - x, dy = ly - y, dz = lz - z, far = Math.hypot(dx, dy, dz);
        if (far > range * 3) continue;
        const cos = (dx * nx + dy * ny + dz * nz) / far;
        if (cos <= 0) continue;
        let light = power * (0.25 + 0.75 * cos) * Math.min(1, cos * 4) / (1 + (far / range) ** 2);
        if (light < 0.01) continue;
        for (let t = size * 1.6; t < far - 0.8; t += size) {
          const at = cellAt(x + dx / far * t, y + dy / far * t, z + dz / far * t);
          if (at >= 0 && solid[at]) { light *= 0.07; break; }
        }
        glow += light;
        cool += light * white;
      }
      out.set([finish[i], Math.round(255 * Math.min(1, open / weight)), Math.round(255 * Math.min(1, glow * 0.3)), Math.round(255 * cool / (glow || 1))], i * 4);
    }
    return out;
  }

  function finishMesh(site, lamps = []) {
    const at = site.survey, packed = bake(lamps);
    const points = new Float32Array(position);
    const box3 = new T.Box3().setFromArray(points), sphere = box3.getBoundingSphere(new T.Sphere());
    const normals = new Int8Array(finish.length * 4);
    for (let i = 0; i < finish.length; i++)
      for (let k = 0; k < 3; k++) normals[i * 4 + k] = Math.round(normal[i * 3 + k] * 127);
    const Index = finish.length > 65535 ? Uint32Array : Uint16Array;
    const light = farIndex(position, normal, finish, coarse);
    // The baked outlines have only one shape.
    // Slender ones, such as the tower of the stadium, would lose half their width for
    // a few hundred triangles. They stay as they are.
    const slender = light.length < 3 * 2000;
    const steps = plain ? [] : farStages.map((cell) => ({ cell, list: slender ? light : farIndex(position, normal, finish, coarse, cell) }));
    const stages = [];
    let from = light.length;
    for (const { cell, list } of steps) { stages.push({ cell, range: [from, list.length] }); from += list.length; }
    const list = new Index(from + coarse.length + fine.length);
    list.set(light);
    steps.forEach((step, i) => list.set(step.list, stages[i].range[0]));
    list.set(coarse, from);
    list.set(fine, from + coarse.length);
    const centre = sphere.center.toArray();
    return {
      x: at.x, y: 0, z: at.z, yaw: at.yaw, index: list,
      // Ranges are [start, count]. Only the first `coarse` indices of the
      // near range throw shadows.
      parts: [{ site: site.id, centre, radius: sphere.radius, far: [0, light.length], stages, near: [from, coarse.length + fine.length], coarse: coarse.length }],
      attributes: {
        position: { array: points, itemSize: 3 },
        normal: { array: normals, itemSize: 4, normalized: true },
        uv: { array: Uint16Array.from(uv, T.DataUtils.toHalfFloat), itemSize: 2, half: true },
        finish: { array: packed, itemSize: 4 },
      },
      center: centre, radius: sphere.radius,
    };
  }
  return { at, detail, add, box, lathe, sweep, skin, prism, rod, sheet, finish: finishMesh, get size() { return (coarse.length + fine.length) / 3; } };
}

// Four sides of a rectangle, anticlockwise from above for sweep().
export const rectangle = (x0, z0, x1, z1) => [[x0, z1], [x1, z1], [x1, z0], [x0, z0]];
