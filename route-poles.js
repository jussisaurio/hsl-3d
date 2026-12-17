import { platforms } from "./platform-search.js";

// Keep old unqualified bookmarks valid even when another service uses the
// same public code at a different location.
export function supplement(index, extra, project, limits) {
  const codes = new Set(index.map((s) => s.code));
  const rows = platforms(extra, project, limits);
  for (const s of rows) if (codes.has(s.code)) s.ref = s.code + "-" + s.id;
  return index.concat(rows);
}

// The route exporter rounds GTFS coordinates to five decimal places.
// Rendered signs can be across the road. Match the original coordinate
// instead, then use the GTFS ID to open the corresponding sign.
export function routePoles(points, index, project) {
  const ids = new Map(index.filter((s) => s.id).map((s) => [s.id, s]));
  const positions = new Map();
  function key(x, z) {
    return Math.round(x * 10) * 1e6 + Math.round(z * 10);
  }
  for (const [lat, lon, id] of points) {
    const s = ids.get(id);
    if (!s) continue;
    const [x, z] = project(lat, lon),
      k = key(x, z);
    let rows = positions.get(k);
    if (!rows) positions.set(k, (rows = []));
    rows.push(s);
  }
  return (dots, mode) => {
    const matches = new Set();
    for (const [x, z] of dots)
      for (const s of positions.get(key(x, z)) || [])
        if (s.mode === mode) matches.add(s);
    return [...matches];
  };
}
