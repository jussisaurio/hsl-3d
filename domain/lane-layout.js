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
