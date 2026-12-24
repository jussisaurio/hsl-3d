import { stuffs, uses } from "./building-kind.js";

// Fronts for buildings that nobody lives in. A home has a window for each
// room on each storey. A church, a hall or a store is one room behind its wall,
// so its windows are few, tall or high up, and the wall between them is plain.
// The shader reads what lies behind the glass from the number of the room.
export const rooms = Object.freeze({ home: 0, hall: 1, deck: 2, plants: 3, office: 4 });

const render = [[.90, .83, .68], [.92, .87, .74], [.87, .79, .62], [.85, .81, .73], [.88, .74, .50], [.93, .91, .86]];
const paints = {
  [stuffs.unknown]: render,
  [stuffs.concrete]: [[.80, .78, .73], [.73, .71, .67], [.86, .84, .79], [.78, .74, .66]],
  [stuffs.brick]: [[.56, .32, .25], [.61, .37, .28], [.50, .28, .23], [.53, .33, .27]],
  [stuffs.metal]: [[.60, .62, .63], [.73, .74, .74], [.44, .47, .49], [.54, .56, .58], [.80, .79, .76]],
  [stuffs.stone]: [[.60, .57, .53], [.54, .52, .49], [.63, .56, .50], [.66, .64, .60]],
  [stuffs.wood]: [[.92, .89, .81], [.90, .84, .66], [.60, .26, .19], [.66, .62, .53], [.42, .33, .25], [.86, .72, .43]],
  [stuffs.glass]: [[.42, .45, .47], [.50, .50, .48], [.62, .64, .64]],
};
// A light paint for wooden churches is a guess: no survey photograph shows one.
const chapel = [[.92, .89, .81], [.90, .84, .66], [.93, .91, .87]];
const frames = [[.84, .85, .83]];
export function kindPaints({ use, material }) {
  if (use === uses.glasshouse) return frames;
  return use === uses.church && material === stuffs.wood ? chapel : paints[material];
}

// Numbers of `material` in wall-layout.js for each stuff of the register.
const plaster = 0, rubble = 1, brick = 2, panel = 3, boards = 4;
const skins = { [stuffs.concrete]: panel, [stuffs.brick]: brick, [stuffs.metal]: panel, [stuffs.stone]: rubble, [stuffs.wood]: boards, [stuffs.glass]: panel };
const skinOf = ({ material, old }) => old && material === stuffs.concrete ? plaster : skins[material] ?? plaster;

const between = (x, low, high) => Math.max(low, Math.min(high, x));
// Windows of one great room: `tall` metres of glass from `sill` upwards.
const great = (height, unit, sill, half, tall, crown, kit) => ({ unit, storey: height, crown, sill, half, tall, room: rooms.hall, kit });

// `eaves` is the height that the wall keeps along its whole length: a gable
// rises above it, and no window may reach through its slopes.
const plans = {
  church(kind, width, height, eaves) {
    const { old } = kind, kit = { material: skinOf(kind), sash: old ? 1 : 0, head: old ? 2 : 0, cornice: 1, plainBase: kind.material !== stuffs.stone };
    const crown = Math.min(.8, height * .1);
    // A bell tower is closed up to the chamber of the bells.
    if (height > 14 && height > 2.1 * width) {
      const half = between(width * .09, .32, .75), tall = between(width * .55, 2, 4.6);
      return { ...great(height, 2.6 * half + 1.6, eaves - crown - tall - Math.min(2.2, height * .06), half, tall, crown, kit), most: 3 };
    }
    // Vestries and porches.
    if (eaves < 4.6) {
      const tall = between(eaves * .4, .5, 1.5);
      return great(height, 3.8, Math.min(1.4, eaves * .35), Math.min(tall * .4, .5), tall, Math.min(.4, crown), kit);
    }
    const tall = between(eaves * .52, 1.6, 9.5), half = old ? between(tall * .13, .42, .85) : .34;
    return great(height, old ? Math.max(4.2, half * 2 + 3) : 3.1, (eaves - crown - tall) * .52, half, tall, crown, kit);
  },
  // Sport, shows and turbines: a closed wall with a band of glass at the top.
  hall(kind, width, height, eaves) {
    const kit = { material: skinOf(kind), sash: 2, cornice: 0 }, crown = Math.min(.7, height * .1);
    if (eaves < 4.2) return great(height, 4.2, Math.min(1.5, eaves * .4), .9, between(eaves * .3, .4, 1), crown, kit);
    const tall = between(eaves * .17, .9, 2.6);
    return great(height, 3.4, eaves - crown - tall - between(eaves * .1, .5, 2), 1.42, tall, crown, kit);
  },
  // Goods and vehicles: a few small windows under the eaves, and gates.
  store(kind, width, height, eaves) {
    const kit = { material: skinOf(kind), sash: 2, cornice: 0, door: 1 }, crown = Math.min(.5, height * .1);
    if (height < 9.5) return great(height, 5.4, Math.max(1.6, eaves - crown - 1.5), .85, between(eaves * .16, .4, .8), crown, kit);
    return { ...great(height, 4.6, 1.75, .7, .85, crown, kit), storey: 4.2 };
  },
  // Open decks between parapets.
  garage(kind, width, height) {
    const kit = { material: skinOf(kind), sash: 2, cornice: 0 };
    return { unit: 5.4, storey: 2.95, crown: Math.min(.9, height * .15), sill: 1.05, half: 2.6, tall: 1.5, room: rooms.deck, kit };
  },
  shed(kind, width, height, eaves) {
    const kit = { material: skinOf(kind), cornice: 1, door: 1 };
    return great(height, 4.4, between(eaves * .5, .7, 1.5), .32, between(eaves * .22, .3, .7), Math.min(.25, height * .1), kit);
  },
  glasshouse(kind, width, height) {
    return { unit: 1.15, storey: 2.7, crown: .15, sill: .4, half: .54, tall: 9, room: rooms.plants, kit: { material: plaster, sash: 3 } };
  },
  // Kiosks, filling stations and other small public houses.
  pavilion(kind, width, height) {
    const kit = { material: skinOf(kind), sash: 2, cornice: 1, door: 1 };
    return { unit: 3, storey: 3.2, crown: Math.min(.4, height * .1), sill: .95, half: .9, tall: 1.35, room: rooms.office, kit };
  },
};
// A narrow return of the wall stays closed.
const least = { church: 2.4, hall: 3, store: 3.4, garage: 2.4, shed: 2.2, glasshouse: .6, pavilion: 2 };

// A wall of the same stuff without openings.
export const closed = (kind) => ({ floors: 1, floorH: 1, crown: 0, bays: 1, bay: 1, half: 0, tall: 0, sill: 0, kit: { material: skinOf(kind) }, room: rooms.hall });

// The twelve numbers of a plan, or nothing for a wall without openings.
export function kindPlan(name, kind, width, height, eaves, lift) {
  if (!plans[name] || height < 1.8 || width < least[name]) return null;
  const plan = plans[name](kind, width, height, Math.min(eaves || height, height)), kit = { ...plan.kit };
  // Gates and doors need the ground in front of them.
  if (lift > 1) kit.door = 0;
  const sheer = kit.sash === 3, margin = sheer ? 0 : .4;
  const crown = plan.crown, floors = Math.max(1, Math.round((height - crown) / plan.storey)), floorH = (height - crown) / floors;
  const bays = Math.min(plan.most ?? Infinity, Math.max(1, Math.round((width - 2 * margin) / plan.unit)));
  const bay = (width - 2 * margin) / bays;
  const sill = Math.max(.2, Math.min(plan.sill, floorH - .5));
  const half = Math.min(plan.half, sheer ? bay / 2 - .035 : bay / 2 - .16), tall = Math.min(plan.tall, floorH - sill - (sheer ? .06 : .15));
  if (half < .08 || tall < .2) return null;
  return { floors, floorH, crown, bays, bay, half, tall, sill, kit, room: plan.room };
}
