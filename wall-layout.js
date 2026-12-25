import { uses } from "./building-kind.js";
import { bayPeriod, clearWall, kitBits, railPeriod, recordFloats, shopStep } from "./wall-record.js";
import { closed, kindPlan, rooms } from "./wall-kinds.js";

// Only workers and what loads beside a street need the plans. The first page
// needs the record alone.
export * from "./wall-record.js";

export const styles = Object.freeze({
  classic: 0, empire: 1, jugend: 2, granite: 3, stucco: 4, funkis: 5, brick: 6,
  panel: 7, ribbon: 8, glass: 9, timber: 10, modern: 11, factory: 12, blank: 13,
  church: 14, hall: 15, store: 16, garage: 17, shed: 18, glasshouse: 19, pavilion: 20,
});
export const material = Object.freeze({ plaster: 0, rubble: 1, brick: 2, panel: 3, boards: 4, slats: 5, metal: 6, blank: 7 });
const pack = (kit) => {
  let sum = 0;
  for (const name in kit) sum += (kit[name] | 0) * 2 ** kitBits[name][0];
  return sum;
};
export const unpack = (kit, name) => Math.floor(kit / 2 ** kitBits[name][0]) % kitBits[name][1];

export { rooms };
const { plaster, rubble, brick, panel, boards, slats, metal, blank } = material;
// unit, storey, street, crown, sill, half pane, pane height, then parts that every house of the style shares.
const plans = {
  classic: [2.95, 3.75, 4.7, 1.35, .82, .60, 2.15, { material: plaster, surround: 2, cornice: 2, pipes: 1 }],
  empire: [3.15, 4.0, 4.3, 1.45, .85, .60, 2.1, { material: plaster, surround: 2, cornice: 2, plainBase: 1, bands: 1 }],
  jugend: [2.85, 3.55, 4.6, 1.0, .84, .66, 1.95, { material: plaster, sash: 1, surround: 1, cornice: 3, rough: 1, pipes: 1 }],
  granite: [3.0, 3.7, 4.8, 1.0, .86, .62, 1.95, { material: rubble, sash: 1, surround: 3, cornice: 3, rough: 1, arcade: 1 }],
  stucco: [2.8, 3.35, 4.3, .85, .84, .62, 1.7, { material: plaster, surround: 1, cornice: 1, pipes: 1 }],
  funkis: [3.3, 3.05, 3.9, .55, .88, .98, 1.42, { material: plaster, sash: 2, pipes: 1 }],
  brick: [2.9, 3.3, 4.2, .75, .85, .68, 1.7, { material: brick, cornice: 1, pipes: 1 }],
  panel: [3.4, 2.9, 0, .45, .86, .98, 1.38, { material: panel, sash: 2, door: 1, bands: 1 }],
  ribbon: [1.55, 3.4, 4.0, .7, .95, .73, 1.6, { material: panel, sash: 3 }],
  glass: [1.5, 3.6, 4.2, .3, .42, .72, 9, { material: metal, sash: 3 }],
  timber: [2.75, 2.95, 0, .35, .85, .50, 1.35, { material: boards, surround: 1, cornice: 1, door: 1, pipes: 1 }],
  modern: [3.2, 3.05, 3.8, .45, .42, .80, 2.05, { material: brick, sash: 2, stagger: 1 }],
  factory: [3.9, 4.1, 0, .8, 1.0, 1.3, 2.5, { material: brick, sash: 1, head: 3, cornice: 1, pilasters: 1, door: 1 }],
};
const names = Object.keys(styles);
// Bays of a wall that belong to a shop: column, kind, bay within the shop and
// how many it has. Cells follow the walls in the same buffer, see withShops.
export function shopBays(r, o, visit) {
  const first = Math.floor(r[o + 11] / shopStep) - 1;
  if (first < 0) return;
  const all = new Float32Array(r.buffer);
  for (let col = 0; col < r[o + 16]; col++) {
    const cell = all[(first + col) * 4];
    if (cell) visit(col, cell & 15, (cell >> 4) & 15, cell >> 8);
  }
}
// Homes on three storeys or more share a stair behind the windows over the
// door. holeAt() in facade-engine.js draws it.
// Balcony rails take the place of the room, and only homes have those.
export const stairwell = (r, o) => r[o + 13] > 2.5 && (r[o + 23] === rooms.home || r[o + 23] >= 512);
const frac = (x) => x - Math.floor(x);
// Courtyards are lighter than the street front of the same house.
const yards = [[.90, .84, .70], [.88, .75, .50], [.80, .77, .70], [.92, .89, .82], [.84, .72, .56]];

// `lift` is the height of the foot of the wall above the pavement. Gables and
// walls cut by a roof are not `whole`: nothing may project from them. `seen`
// says what lies in front: a street, 0, a courtyard, 1, or a neighbour, 2.
// `kind` tells what the building is for, if it is not a home, and `eaves` how
// high the wall is at its lower end, below zero if it must stay closed.
export function layoutWall(r, o, lift = 0, whole = true, seen = 0, kind = undefined, eaves = 0) {
  const seed = r[o + 3], width = r[o + 6], height = r[o + 7], name = names[r[o + 11] % shopStep];
  r[o + 21] = lift;
  if (kind?.one && name in uses) {
    const own = seen !== 2 && eaves >= 0 && kindPlan(name, kind, width, height, eaves, lift) || closed(kind);
    return r.set([0, own.floors, own.half ? own.floorH : height, whole ? own.crown : 0, own.bays, own.bay, own.half, own.tall / 2, own.sill, lift, pack(own.kit), own.room], o + 12);
  }
  const plan = plans[name];
  // A party wall was built to stand against the next house, and has no windows.
  if (!plan || height < 2.6 || seen === 2) {
    clearWall(r, o);
    // A timber house is boarded all round, and so is its shed.
    if (name === "timber") r[o + 22] = pack({ material: boards });
    return;
  }
  // Canted corners and the cheeks of a bay stay part of their house. They
  // carry its bands and stone, and a slender window where one fits.
  const slim = width < 2.1;
  const at = (k) => frac(seed * k);
  let [unit, storey, street, crown, sill, half, tall, parts] = plan;
  const kit = { ...parts };
  if (height < 10.5 || lift > 3) street = 0;
  // Row houses and suburban blocks have flats on the ground floor.
  if (kit.door && lift > 3) kit.door = 0;
  const sheer = kit.sash === 3;
  const margin = sheer || slim ? 0 : name === "panel" || name === "modern" ? .3 : .6;
  if (!sheer) unit *= .92 + .2 * at(7.3);
  if (name !== "ribbon" && !sheer) half *= .92 + .22 * at(3.7);
  crown = Math.min(crown, Math.max(.2, height - street - 2.4));
  const body = height - street - crown;
  const floors = Math.max(1, Math.round(body / storey)), floorH = body / floors;
  const bays = slim ? 1 : Math.max(1, Math.round((width - 2 * margin) / unit)), bay = (width - 2 * margin) / bays;
  half = sheer ? bay * .5 - (name === "glass" ? .03 : .045) : Math.min(half, bay * .5 - .2);
  tall = name === "glass" ? floorH - .5 : Math.min(tall, floorH - (name === "modern" ? .75 : 1.25));

  let rail = 0, first = 0, step = railPeriod, top = 0, oriel = 0;
  const grand = bays > 3 && floors > 2;
  switch (name) {
    case "classic":
      kit.quoins = at(17.1) > .4 && width > 7;
      kit.pilasters = grand && !kit.quoins && at(13.7) > .45;
      kit.head = [0, 0, 1, 3][Math.floor(at(5.7) * 4)];
      kit.rhythm = bays < 4 ? 0 : [0, 1, 2][Math.floor(at(23) * 3)];
      kit.arcade = at(9.1) < .45;
      kit.hoods = at(41) > .5;
      kit.bands = at(61) > .5;
      rail = at(31) < .6 ? 1 : 0;
      top = 1;
      break;
    case "empire":
      kit.pilasters = width > 14 && at(13.7) > .4;
      kit.hoods = 1;
      kit.quoins = !kit.pilasters && width > 9;
      kit.arcade = at(9.1) < .5;
      kit.head = at(5.7) > .7 ? 2 : 0;
      break;
    case "jugend":
      kit.head = [3, 1, 3, 0][Math.floor(at(5.7) * 4)];
      kit.surround = at(43) > .62 ? 3 : 1;
      kit.arcade = at(9.1) < .7;
      kit.rhythm = bays > 4 ? [2, 1, 2][Math.floor(at(23) * 3)] : 0;
      if (grand && width > 13 && at(29) < .72) oriel = 1;
      rail = at(31) < .55 ? 1 : 0;
      break;
    case "granite":
      kit.head = at(5.7) > .5 ? 2 : 3;
      kit.rhythm = bays > 4 ? 2 : 0;
      if (grand && width > 13 && at(29) < .6) oriel = 1;
      rail = at(31) < .3 ? 1 : 0;
      break;
    case "stucco":
      kit.quoins = at(17.1) > .75 && width > 8;
      kit.surround = at(43) > .45 ? 1 : 0;
      kit.head = at(5.7) > .86 ? 1 : 0;
      kit.rhythm = bays < 4 ? 0 : [0, 1, 0, 2][Math.floor(at(23) * 4)];
      kit.bands = at(61) > .6;
      if (grand && width > 15 && at(29) < .25) oriel = 1;
      rail = at(31) < .6 ? 1 : 0;
      break;
    case "funkis":
      kit.rhythm = width > 6 ? 3 : 0;
      rail = at(31) < .8 ? 2 : 0;
      break;
    case "brick":
      kit.head = at(5.7) > .6 ? 3 : 0;
      kit.rhythm = bays < 4 ? 0 : [0, 1, 2][Math.floor(at(23) * 3)];
      rail = at(31) < .45 ? 1 : 0;
      break;
    case "panel": rail = at(31) < .9 ? 2 : 0; break;
    case "modern":
      kit.material = at(43) < .5 ? brick : at(43) < .78 ? plaster : slats;
      rail = 3;
      break;
    case "timber":
      kit.surround = 1;
      kit.sash = at(47) > .6 ? 1 : 0;
      break;
  }
  // A long front needs something to break its rhythm.
  if (bays > 7 && !kit.rhythm && kit.material === plaster && name !== "empire") {
    kit.rhythm = 1;
    rail ||= 1;
  }
  // Windows set two by two.
  const paired = { classic: .22, jugend: .45, granite: .35, stucco: .35, brick: .4 }[name];
  kit.pairs = !oriel && !kit.pilasters && !kit.rhythm && bays > 3 && at(97) < (paired ?? 0);
  if (kit.surround !== 2 && !kit.arcade && ["stucco", "funkis"].includes(name)) kit.plainBase = at(67) > .45;
  if (oriel) oriel = 1 + Math.floor(at(37) * Math.min(bays - 3, 9)) + 32 * (at(53) > .45 && bay < 3.2 ? 2 : 1);
  // Money was spent on the street. The same house shows its courtyard smooth
  // render in a pale colour, smaller windows and no ornament.
  if (seen === 1 && kit.material !== boards && !sheer) {
    for (const part of ["arcade", "quoins", "pilasters", "rough", "hoods", "bands", "surround"]) kit[part] = 0;
    kit.plainBase = 1;
    kit.cornice = Math.min(kit.cornice | 0, 1);
    if (kit.head > 1) kit.head = 0;
    if (kit.rhythm > 1) kit.rhythm = 0;
    if (kit.material === rubble) kit.material = plaster;
    if (kit.material === plaster) {
      const pale = yards[Math.floor(at(59) * yards.length)];
      for (let k = 0; k < 3; k++) r[o + 8 + k] += (pale[k] - r[o + 8 + k]) * .5;
    }
    oriel = 0;
    half *= .88;
  }
  if (slim) {
    if (!sheer) half = width < 1.25 ? 0 : Math.min(half, width / 2 - .4);
    for (const part of ["arcade", "door", "quoins", "pilasters", "rhythm", "pairs", "stagger"]) kit[part] = 0;
  }
  if (!whole) crown = oriel = 0;
  if (whole && rail && bays > 2 && floors > 1 && 2 * half < bay - .3) {
    const choice = at(71);
    if (rail === 1) {
      first = choice < .4 ? Math.floor(bays / 2) : choice < .75 ? 1 : Math.floor(choice * bays * .99);
      if (choice >= .4 && choice < .75 && bays > 5) step = Math.min(railPeriod, bays - 3);
    } else {
      step = rail === 2 && name === "funkis" ? 5 : 3 + Math.floor(choice * 2);
      first = Math.min(bays - 1, name === "funkis" ? 2 : Math.floor(at(83) * 2) + 1);
      // Some blocks have decks along the whole front.
      if (grand && !oriel && at(79) < (name === "funkis" ? .22 : .4)) step = 1, first = 0;
    }
    first = Math.min(15, first);
    // Bay windows and balconies need their own columns.
    if (oriel) {
      const from = oriel % 32, wide = Math.floor(oriel / 32);
      first = from > 2 ? from - 2 : from + wide + 1;
      step = bayPeriod;
      if (first >= Math.min(bays, 16)) rail = 0;
    }
  } else rail = 0;
  // Nobody has a balcony at the office or at school.
  if (kind) rail = 0;
  const rails = rail ? first + 16 * step + 256 * top + 512 * rail : kind ? rooms.office : rooms.home;
  r.set([street, floors, floorH, crown, bays, bay, half, tall / 2, sill, lift, pack(kit), rails + 2048 * oriel], o + 12);
}

// Balcony stacks as eight floats: foot, storeys * 16 + rail, normal, width and rise.
export function balconyColumns(r, o, visit) {
  const rails = r[o + 23] % 2048;
  if (rails < 512) return;
  const first = rails % 16, step = Math.floor(rails / 16) % 16, top = Math.floor(rails / 256) % 2, rail = Math.floor(rails / 512);
  const tx = r[o + 4], tz = r[o + 5], street = r[o + 12], floors = r[o + 13], floorH = r[o + 14], bays = r[o + 16], bay = r[o + 17];
  const margin = (r[o + 6] - bays * bay) / 2, count = floors - 1 - top;
  if (count < 1) return;
  // A ribbon is one deck for each flat of about three bays.
  const flats = Math.max(1, Math.round(bays / 3)), run = step === 1 ? bays / flats : 1;
  const wide = step === 1 ? run * bay - .04 : Math.min(bay - .24, rail === 1 ? 2.5 : 3.1);
  for (let col = first; col < bays - .01; col += step === 1 ? run : step) {
    const u = margin + (col + run / 2) * bay;
    visit(r[o] + tx * u, r[o + 2] + street + floorH, r[o + 1] + tz * u, count * 16 + rail, tz, -tx, wide, floorH);
  }
}
