import { fold } from "../stop-search.js";

// Index only after the user asks for a destination. Prefer the shortest
// scheduled time within each match group, retaining each actual platform.
export function destinationSearch(stops) {
  const keys = stops.map((s) => fold(s[2]));
  const codes = stops.map((s) => fold(s[1]));
  return (input, arrivals) => {
    const term = fold(input);
    if (term.length < 2) return [];
    const matches = [];
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i],
        code = codes[i];
      const rank =
        code === term || code.slice(1) === term
          ? 0
          : key === term
            ? 1
            : key.startsWith(term) || code.startsWith(term)
              ? 2
              : key.includes(term)
                ? 3
                : 4;
      if (rank === 4) continue;
      const score = (arrivals[i] < 0 ? 50000 : arrivals[i]) + rank * 4000;
      const pos = matches.findIndex((m) => score < m.score);
      if (pos >= 0) matches.splice(pos, 0, { i, score });
      else if (matches.length < 6) matches.push({ i, score });
      if (matches.length > 6) matches.pop();
    }
    return matches.map((m) => m.i);
  };
}

export function boardingGap(previous, leg) {
  return Math.max(
    0,
    Math.round((leg.departure - previous) / 1000) - leg.walkSeconds,
  );
}

export function interval(seconds) {
  const minutes = Math.floor(seconds / 60),
    rest = seconds % 60;
  return (
    [minutes && minutes + " min", rest && rest + " s"]
      .filter(Boolean)
      .join(" ") || "0 s"
  );
}
