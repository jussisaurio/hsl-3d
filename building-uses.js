import { uses, stuffs } from "./building-kind.js";

// Only the bakes and their checks read this. The class of use in the city
// register, c_kayttark, follows the national building classification of 1994.
// Homes, also those with care, carry no kind: they are what a house looks like
// anyway. So does 999, "other", which says nothing.
const exact = {
  341: uses.church, 311: uses.hall, 312: uses.hall, 324: uses.hall,
  111: uses.public, 162: uses.store, 163: uses.garage, 164: uses.blank, 169: uses.store,
  611: uses.works, 613: uses.works, 721: uses.public, 722: uses.blank, 729: uses.public,
  891: uses.blank, 892: uses.glasshouse,
};
const byClass = [
  [/^(0|13)/, uses.home], [/^35/, uses.hall], [/^69/, uses.works], [/^71/, uses.store],
  [/^(81|89|93|94)/, uses.shed], [/^[1235]/, uses.public],
];
// Every outline in the register also has a type, tyyppi_koodi, even where the
// class of use is missing: allotment cottages, sheds, transformers. These types
// say the same as the class where both are known, apart from a few in a hundred.
// "Other", eaves, barracks, stations and service buildings say too little.
const byType = {
  1: uses.home, 10: uses.home, 13: uses.home, 25: uses.home,
  6: uses.public, 19: uses.public, 23: uses.public, 30: uses.public, 32: uses.public, 34: uses.public,
  9: uses.works, 27: uses.works, 2: uses.store, 24: uses.garage, 18: uses.church, 14: uses.hall, 22: uses.hall,
  3: uses.shed, 4: uses.shed, 5: uses.shed, 8: uses.shed, 28: uses.shed, 7: uses.blank, 29: uses.blank,
  17: uses.pavilion, 20: uses.pavilion, 33: uses.pavilion,
};
const early = (p) => { const year = Number(p?.c_valmpvm?.slice(0, 4)) || 0; return year > 0 && year < 1940; };

// undefined where the register is silent.
export function registerUse(p, area, height) {
  const code = p?.c_kayttark;
  const typed = !code || code === "999", use = typed ? byType[p?.tyyppi_koodi] : exact[code] ?? byClass.find(([like]) => like.test(code))?.[1];
  const small = area < 200 && height < 7.5, low = height < 9, old = early(p), wood = stuffOf(p) === stuffs.wood;
  if (typed && use === uses.store && area < 60 && low) return uses.shed;
  if (typed && use === uses.pavilion && !small) return uses.public;
  switch (use) {
    // Playhouses and galleries of the old city look like the houses beside them,
    // and so do the wooden villas of its rowing clubs.
    case uses.hall: return !typed && /^3[12]/.test(code) && old || old && wood ? uses.public : small ? uses.pavilion : use;
    // A substation has no windows, a power station has a turbine hall.
    case uses.works: return !typed && /^61/.test(code) ? (area < 200 && low ? uses.blank : uses.hall) : low && !old && p.c_valmpvm ? uses.store : use;
    // The old harbour warehouses have the windows of a factory.
    case uses.store: return old && !low ? uses.works : use;
    case uses.shed: return area < 400 && low ? use : uses.public;
    case uses.public: return small && (typed ? p.tyyppi_koodi === 6 : /^1/.test(code) && code !== "151") ? uses.pavilion : use;
  }
  return use;
}

// Coverings 1 to 6 have names. 7 is "other": then the frame may still say that
// the whole house is of wood.
export function stuffOf(p) {
  const skin = +p?.c_julkisivu;
  return skin > 0 && skin < 7 ? skin : p?.c_rakeaine === "4" ? stuffs.wood : stuffs.unknown;
}

// Where the register is silent, the map may still know. Each rule stands on
// how often it is wrong where the register does speak: the share of homes
// among the footprints with this place or on this land, in the bundled area.
//   school 2 of 56, library 1 of 34, government 1 of 45, fire station 0 of 4
//   industrial 4 of 259, railway 0 of 9, hospital 3 of 90, university 0 of 87,
//   zoo 1 of 28
const telling = new Set(["school/school", "library/library", "office/government", "fire_station/fire_station",
  "bus/bus_station", "railway/station", "college/university", "stadium/stadium", "hospital/hospital"]);
const land = new Set(["industrial", "railway", "hospital", "university", "zoo"]);
// These places are the building itself. No known home below this size has one,
// but the register knows only five of them.
const own = [[/^(toilets\/toilets|shop\/kiosk)$/, 120], [/^fuel\/fuel$/, 800]];
// A place of worship in a building of its own is called a church, a chapel or
// a synagogue. Congregations also meet in flats and offices, whose use the
// register knows, and one names itself a church (see `apart`).
const named = /(kirkko|kyrka|kappeli|kapell|katedraali|kirche|synagoga)$/i;
export const apart = [
  // The meeting house of a congregation, seven storeys among the houses of its street.
  "Myöhempien aikojen jeesuksen kristuksen kirkko",
];
export const isChurchPlace = ({ type, name }) => type.startsWith("place_of_worship/") && named.test(name ?? "") && !apart.includes(name);

export function mapUse(places, grounds, area, height) {
  if (places.some(isChurchPlace)) return uses.church;
  if (height < 7.5 && places.some(({ type }) => own.some(([like, most]) => area < most && like.test(type)))) return uses.pavilion;
  // Chimneys, silos and tanks: more than twice as high as broad, on industrial
  // land. Sixteen have no record. Of the four that do none is a home, one an office.
  if (grounds.includes("industrial") && height > 20 && height > 2 * Math.sqrt(area)) return uses.blank;
  if (places.some(({ type }) => telling.has(type)) || grounds.some((g) => land.has(g))) return uses.public;
}
export const isOld = early;
