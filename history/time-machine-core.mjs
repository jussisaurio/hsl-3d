export function point({ lat, lon }) {
  return {
    x: 1216 * ((lon / 360) * 16384 + 8192 - 9327),
    z:
      1216 *
      (8192 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) -
        4742),
  };
}
export function nearest(records, { x, z }) {
  let best = Infinity,
    index = 0;
  records.forEach((item, i) => {
    const p = point(item);
    const d = (p.x - x) ** 2 + (p.z - z) ** 2;
    if (d < best) {
      best = d;
      index = i;
    }
  });
  return index;
}
export function decade(year) {
  return Math.floor(year / 10) * 10;
}
export function options(records, year, random = Math.random) {
  const answer = decade(year);
  const other = [...new Set(records.map((r) => decade(r.year)))].filter(
    (y) => y !== answer,
  );
  const pick = () => other.splice(Math.floor(other.length * random()), 1)[0];
  return [answer, pick(), pick()].sort((a, b) => a - b);
}

// Finna's sortable year loses qualifications shown in the museum catalogue.
export function label(item) {
  if (item.name === "square") return "1902 or later";
  if (item.name === "toolo") return "c. 1950";
  if (item.name === "kallio") return "1970s";
  return String(item.year);
}

export function round(records, current, random = Math.random) {
  const available = records
    .map((_, i) => i)
    .filter(
      (i) => i !== current && !["square", "toolo"].includes(records[i].name),
    );
  const questions = [];
  while (questions.length < 5 && available.length)
    questions.push(
      available.splice(Math.floor(random() * available.length), 1)[0],
    );
  return questions;
}

export function verdict(score) {
  return [
    "You have been issued a calendar.",
    "You have been issued a slightly better calendar.",
    "Two stops in the right decade.",
    "Your time machine passed inspection.",
    "Almost ready for solo time travel.",
    "The museum would like its time machine back.",
  ][score];
}
