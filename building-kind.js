// What a building is for, where that is known and is not a home. The bake
// writes one row for each building: a number, then the footprints it consists
// of. The number holds the use, the material of its walls as the register
// counts them, whether it is from before 1940, and which of its paints it has.
export const uses = Object.freeze({
  home: 0, church: 1, hall: 2, public: 3, works: 4, store: 5, garage: 6, shed: 7, glasshouse: 8, pavilion: 9, blank: 10,
});
export const stuffs = Object.freeze({ unknown: 0, concrete: 1, brick: 2, metal: 3, stone: 4, wood: 5, glass: 6 });
export const packKind = (use, material = 0, old = 0, tone = 0) => use + 16 * material + 128 * old + 256 * Math.min(255, Math.floor(tone * 256));

function readKind(code) {
  const kind = { code: code & 255, use: code & 15, material: (code >> 4) & 7, old: (code >> 7) & 1, tone: ((code >> 8) + 0.5) / 256 };
  if (!(kind.use <= uses.blank)) throw Error("Unknown kind of building " + code);
  // Its walls share one design and one paint, also where the map cuts them into
  // parts. Offices, schools and shops are dressed like the houses beside them.
  kind.one = kind.use !== uses.home && kind.use !== uses.public;
  return Object.freeze(kind);
}

// Small, low and without any known use: a store in the yard, a bicycle shed or
// a garage. Of the footprints like this whose use is known, 78% are no homes.
export const yardLike = (height, area) => height < 7.5 && area < 40;
const shed = readKind(packKind(uses.shed));

export function kindTable(rows) {
  const table = new Map();
  for (const [code, ...ids] of rows ?? []) {
    const kind = readKind(code);
    for (const id of ids) table.set(id, kind);
  }
  return (id, height, area) => {
    const kind = table.get(id) ?? (yardLike(height, area) ? shed : undefined);
    return kind?.use ? kind : undefined;
  };
}
