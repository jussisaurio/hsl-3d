// Where a simulated lane may run on its street, in metres. Used by the bake
// and by the test that measures its result.
export const laneRoom = Object.freeze({
  tram: 2.35, // from the middle of a lane to a tram line beside it
  kerb: 1.15, // from the middle of a lane to the edge of the carriageway
  corner: 6.5, // radius of a turn at a junction
});

function besideTram(edge, offset, tramsNear) {
  let nearest = Infinity;
  for (let t = 0; t <= edge.d; t += Math.max(1, Math.min(4, edge.d / 2))) {
    const x = edge.a[0] + edge.dx * t - edge.dz * offset, z = edge.a[1] + edge.dz * t + edge.dx * offset;
    for (const s of tramsNear(x, z)) {
      if (Math.abs(s.dx * edge.dx + s.dz * edge.dz) < 0.94) continue;
      const u = Math.max(0, Math.min(s.d, (x - s.x) * s.dx + (z - s.z) * s.dz));
      nearest = Math.min(nearest, Math.hypot(x - s.x - u * s.dx, z - s.z - u * s.dz));
    }
  }
  return nearest;
}

// The usual offset to the right of the middle, or the nearest one that
// clears the tram lines and stays off the pavement. Undefined if none does.
export function laneOffset(edge, usual, half, tramsNear) {
  if (besideTram(edge, usual, tramsNear) >= laneRoom.tram) return usual;
  for (let by = 0.25; by <= half * 2; by += 0.25)
    for (const offset of [usual + by, usual - by]) {
      // Never drive on the left side of a two-way street.
      if (Math.abs(offset) > half - laneRoom.kerb || (usual > 1 && offset < 1.2)) continue;
      if (besideTram(edge, offset, tramsNear) >= laneRoom.tram) return offset;
    }
}

// A junction where a driver turns off instead of carrying on.
export function turnable(a, b) {
  const dot = a.dx * b.dx + a.dz * b.dz;
  if (dot > 0.77 || dot < -0.34 || Math.abs(a.grade - b.grade) > 2) return false;
  const need = laneRoom.corner * Math.tan(Math.acos(dot) / 2) + Math.max(a.offset, b.offset);
  return a.d > need && b.d > need;
}

// Round a corner with an arc that touches both lanes.
export function filletCorner(before, corner, after, radius = laneRoom.corner) {
  const leg = (p) => {
    const x = p[0] - corner[0], z = p[1] - corner[1], d = Math.hypot(x, z);
    return { x: x / d, z: z / d, d };
  };
  const a = leg(before), b = leg(after);
  const half = Math.acos(Math.max(-1, Math.min(1, a.x * b.x + a.z * b.z))) / 2;
  const reach = Math.min(radius / Math.tan(half), a.d * 0.95, b.d * 0.95), r = reach * Math.tan(half);
  const n = Math.max(3, Math.ceil(((Math.PI - 2 * half) * r) / 1.5)), out = [];
  const mx = a.x + b.x, mz = a.z + b.z, m = Math.hypot(mx, mz), away = r / Math.sin(half);
  const cx = corner[0] + (mx / m) * away, cz = corner[1] + (mz / m) * away;
  const from = [corner[0] + a.x * reach - cx, corner[1] + a.z * reach - cz];
  const sweep = (Math.PI - 2 * half) * Math.sign(-(a.x * b.z - a.z * b.x));
  for (let i = 0; i <= n; i++) {
    const t = (sweep * i) / n, c = Math.cos(t), s = Math.sin(t);
    out.push([cx + from[0] * c - from[1] * s, cz + from[0] * s + from[1] * c]);
  }
  return out;
}
