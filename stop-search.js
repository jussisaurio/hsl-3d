export function fold(text) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim();
}

export function wantsStops(term) {
  return (
    /^\d{4}$/.test(term) ||
    (term.length >= 2 &&
      /^\p{L}/u.test(term) &&
      !/^(bus|tram|train|metro|ferry)( |$)/.test(term))
  );
}

export function stopIndex(rows) {
  return rows.map(([x, z, angle, flags, code, name, lines]) => ({
    x,
    z,
    angle,
    code,
    name,
    lines,
    mode: flags & 1 ? "tram" : "bus",
    key: fold(name),
    pole: fold(code),
  }));
}

export function findStops(stops, term, x, z) {
  const numeric = /^\d{4}$/.test(term);
  const hits = [];
  for (const s of stops) {
    const rank =
      s.pole === term
        ? 0
        : numeric && s.pole.endsWith(term)
          ? 1
          : s.key === term
            ? 2
            : s.pole.startsWith(term)
              ? 3
              : s.key.startsWith(term)
                ? 4
                : s.key.includes(term)
                  ? 5
                  : 6;
    if (rank < 6) hits.push({ s, rank, d: (x - s.x) ** 2 + (z - s.z) ** 2 });
  }
  hits.sort((a, b) => a.rank - b.rank || a.d - b.d);
  return hits.slice(0, 8).map((hit) => hit.s);
}

export function sightings(stop, { vehicles, time }) {
  const lines = stop.lines.split(" "),
    now = Math.floor(time);
  const nearby = [];
  for (const v of vehicles) {
    if (v.mode !== stop.mode || !lines.includes(String(v.line))) continue;
    const age = now - v.time;
    if (!(age >= 0 && age <= 9)) continue;
    const d = Math.hypot(v.x - stop.x, v.z - stop.z);
    if (d <= 1000) nearby.push({ v, d: Math.round(d) });
  }
  return nearby.sort((a, b) => a.d - b.d).slice(0, 3);
}
