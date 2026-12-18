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

// The finder needs pole IDs but never shelter coordinates. Keep the street
// renderer's paged register independent of this on-demand lookup.
export function searchRows(stops, ids) {
  return stops.map((row) => [...row.slice(0, 7), ids[row[4]] || 0]);
}

export function stopIndex(rows) {
  return rows.map(([x, z, angle, flags, code, name, lines, id]) => ({
    x,
    z,
    angle,
    id,
    code,
    name,
    lines,
    mode: flags & 1 ? "tram" : "bus",
    key: fold(name),
    pole: fold(code),
  }));
}

export function findStops(stops, term, x, z, aliases) {
  const numeric = /^\d{4}$/.test(term);
  const hits = [];
  const qualified = term.includes("-");
  for (const s of stops) {
    const sv = aliases?.get(s.name);
    const rank =
      s.pole === term || (qualified && s.ref && fold(s.ref) === term)
        ? 0
        : numeric && s.pole.endsWith(term)
          ? 1
          : s.key === term || sv === term
            ? 2
            : s.pole.startsWith(term)
              ? 3
              : s.key.startsWith(term) || sv?.startsWith(term)
                ? 4
                : s.key.includes(term) || sv?.includes(term)
                  ? 5
                  : 6;
    if (rank < 6) hits.push({ s, rank, d: (x - s.x) ** 2 + (z - s.z) ** 2 });
  }
  hits.sort((a, b) => a.rank - b.rank || a.d - b.d);
  // One station board can contain several platforms. Leave space for
  // connecting bus and tram stops with the same name prefix.
  const results = [];
  let slots = 0,
    board;
  for (const { s, rank } of hits) {
    if (s.mode === "train" && rank === 2) {
      if (s.name !== board) slots++;
      board = s.name;
    } else slots++;
    if (slots > 8) break;
    results.push(s);
  }
  return results;
}

// A rendered pose can lag the newest feed point by several seconds.
export function reportedStop(v, history) {
  return history(v.id, true)?.points.findLast((p) => p.time === v.time)
    ?.nextStop;
}

// HFP often omits the board’s intermediate waypoint. Keep Finnish letters
// distinct and avoid prefix matches between different termini.
export function terminus(text) {
  return (text || "")
    .normalize("NFC")
    .trim()
    .toLowerCase()
    .split(/\s+via\s+/, 1)[0]
    .replace(/\s+/g, " ");
}

export function sightings(
  stop,
  { vehicles, time, online, history },
  line = "",
  destination = "",
) {
  const lines = stop.lines.split(" "),
    now = Math.floor(time);
  const nearby = [],
    target = terminus(destination);
  for (const v of vehicles) {
    if (v.mode !== stop.mode || (line && String(v.line) !== line)) continue;
    const age = now - v.time;
    if (!(age >= 0 && age <= 9)) continue;
    const d = Math.hypot(v.x - stop.x, v.z - stop.z);
    if (!(d <= 1000)) continue;
    if (target && terminus(v.to) !== target) continue;
    // Only consult live history for nearby vehicles while the panel is open.
    const next = !!(online && stop.id && reportedStop(v, history) === stop.id);
    // A pole can serve more lines than fit on the physical sign.
    if (line || next || lines.includes(String(v.line)))
      nearby.push({ v, d: Math.round(d), next });
  }
  return nearby
    .sort((a, b) => Number(b.next) - Number(a.next) || a.d - b.d)
    .slice(0, 3);
}

export function siblings(stop, index) {
  const distance = (s) => Math.hypot(s.x - stop.x, s.z - stop.z);
  return index
    .filter(
      (s) =>
        (s.ref ?? s.code) !== (stop.ref ?? stop.code) &&
        s.key === stop.key &&
        distance(s) <= 250,
    )
    .sort(
      (a, b) =>
        Number(b.mode === stop.mode) - Number(a.mode === stop.mode) ||
        distance(a) - distance(b),
    );
}
