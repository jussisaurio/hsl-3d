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

// Read exactly the same termini for registration and for the road mesh.
// Vector paths can run in either direction and have intermediate nodes.
export function railAxis(line, scale) {
  const a = line[0],
    b = line.at(-1);
  if (!a || a.y === b.y) return;
  const [north, south] = a.y < b.y ? [a, b] : [b, a];
  const dx = (south.x - north.x) * scale,
    dz = (south.y - north.y) * scale;
  const length = Math.hypot(dx, dz);
  return {
    x: south.x * scale,
    z: south.y * scale,
    ux: dx / length,
    uz: dz / length,
    length,
  };
}

// Both readers consume the same tile geometry. Never snap an unrelated
// nearby line to a registered stop when an approach splits or is missing.
export function terminalTrack(tracks, line, scale) {
  const axis = railAxis(line, scale);
  if (!axis) return;
  return tracks.find(
    (t) =>
      t.stop &&
      axis.x === t.x &&
      axis.z === t.z &&
      axis.length === t.length &&
      axis.ux === t.ux &&
      axis.uz === t.uz,
  );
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

// Reserve the first cell for an unlettered plate. Keep survey order and
// platform numbering independent of the atlas dimensions.
export function platformAtlas(refs) {
  const labels = [...refs].sort((a, b) => a - b);
  const count = labels.length + 1;
  const columns = Math.ceil(Math.sqrt(count));
  const cells = new Map();
  for (const ref of labels) {
    if (!Number.isSafeInteger(ref) || ref < 1)
      throw Error("Invalid platform " + ref);
    if (cells.has(ref)) throw Error("Duplicate platform " + ref);
    const slot = cells.size + 1;
    cells.set(ref, { column: slot % columns, row: Math.floor(slot / columns) });
  }
  return { columns, rows: Math.ceil(count / columns), cells };
}
