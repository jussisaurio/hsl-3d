// What a mapped place shows to the street. Offices, clinics, studios and
// other upstairs trades have no kind, so they never get a shop window.
export const shopKinds = Object.freeze({
  cafe: 1, restaurant: 2, bar: 3, clothes: 4, grocery: 5, salon: 6, goods: 7, flowers: 8, office: 9,
});
// Lit glass on the ground floor of a house on a busy square, where the map has no
// shop. Illustrative: it has no name and shows no trade.
export const litFront = 10;
const byClass = {
  cafe: "cafe", bakery: "cafe", ice_cream: "cafe", restaurant: "restaurant", fast_food: "restaurant",
  bar: "bar", beer: "bar", clothing_store: "clothes", grocery: "grocery", alcohol_shop: "grocery",
  hairdresser: "salon", laundry: "salon", pharmacy: "goods", music: "goods", bank: "office", shop: "goods",
};
const bySubclass = {
  mall: null, department_store: null, vacant: null, storage_rental: null, atm: null,
  gallery: "goods", art: "goods", books: "goods", florist: "flowers",
  convenience: "grocery", kiosk: "grocery", deli: "grocery", shoes: "clothes", tailor: "clothes", fabric: "clothes",
  beauty: "salon", massage: "salon", tattoo: "salon", dry_cleaning: "salon", bakery: "cafe",
  estate_agent: "office", travel_agency: "office",
};

export function shopKind({ class: group, subclass, level, layer, indoor, name }) {
  // Only the ground floor of a street front, and only places with a name.
  if (!name || indoor || Number(layer ?? 0) < 0) return 0;
  if (level !== undefined && !String(level).split(/[;,]/).some((v) => Number(v) === 0)) return 0;
  const kind = subclass in bySubclass ? bySubclass[subclass] : byClass[group];
  return kind ? shopKinds[kind] : 0;
}

// The shop at a point of a vector tile, packed or not. Tiles repeat what lies
// just across their border, which belongs to the neighbour.
export function mapped(f) {
  const p = f.properties, kind = p.kind ?? shopKind(p), { x, y } = f.loadGeometry()[0][0];
  if (!kind || x < 0 || y < 0 || x >= f.extent || y >= f.extent) return null;
  return { kind, sign: p.sign ?? signText(p.name) };
}

// Opening hours as they usually are, [from, to) in local hours.
const open = [, [8, 20], [11, 23], [15, 26], [10, 20], [7, 23], [9, 19], [10, 19], [9, 19], [9, 17], [6, 25]];
// One bit for each kind that is open at an hour of the day.
export function openKinds(hour) {
  let bits = 0;
  for (let k = 1; k < open.length; k++)
    if ((hour >= open[k][0] && hour < open[k][1]) || hour + 24 < open[k][1]) bits |= 1 << k;
  return bits;
}

// Traders on the market squares, an estimate like the hours above.
export const marketOpen = (hour) => hour >= 7 && hour < 18;

// The name as it would be painted over a window. Empty if it does not fit.
export const longestSign = 22;
export function signText(name) {
  let text = name.replace(/\s+(oy|ab|ky|tmi|ltd|oyj|inc)\b\.?/gi, "").replace(/\s*\(.*?\)/g, "").trim();
  if (text.length > longestSign) text = text.split(/\s*(?:[,;|/:]|\s[-–—]\s)\s*/)[0].trim();
  return text.length <= longestSign && text.length > 1 ? text : "";
}
