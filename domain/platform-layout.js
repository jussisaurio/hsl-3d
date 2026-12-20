// The island survey joins platform refs to OSM buffer node IDs. Track
// geometry is independently simplified by the vector tile compiler.
export function platformFaces(islands) {
  const faces = new Map(),
    nodes = new Set();
  for (const island of islands) {
    for (const side of ["east", "west"]) {
      const face = island[side];
      if (!face) continue;
      const { ref, buffer } = face;
      if (faces.has(ref) || nodes.has(buffer))
        throw Error("Duplicate platform or buffer " + ref);
      faces.set(ref, { ref, buffer, side, island });
      nodes.add(buffer);
    }
  }
  return faces;
}

// Project each surveyed stop onto its rail. Reject ambiguous matches
// locally, preserving every independent platform when a line is absent.
export function registerTracks(tracks, buffers, faces) {
  const refs = new Map(
    Array.from(faces.values(), (face) => [face.buffer, face.ref]),
  );
  const candidates = new Map(),
    counts = new Map();
  for (const t of tracks) {
    for (const [id, x, z] of buffers) {
      if (!refs.has(id)) continue;
      const tail = (t.x - x) * t.ux + (t.z - z) * t.uz;
      const miss = Math.abs((t.x - x) * t.uz - (t.z - z) * t.ux);
      if (!(miss < 0.5 && tail > 0 && tail < 35)) continue;
      counts.set(id, (counts.get(id) ?? 0) + 1);
      const stop = { id, tail, x: t.x - tail * t.ux, z: t.z - tail * t.uz };
      candidates.set(t, candidates.has(t) ? null : stop);
    }
  }
  for (const t of tracks) {
    const stop = candidates.get(t);
    if (stop && counts.get(stop.id) === 1) {
      t.stop = stop;
      t.platform = refs.get(stop.id);
    } else {
      delete t.stop;
      delete t.platform;
    }
  }
  return tracks;
}
