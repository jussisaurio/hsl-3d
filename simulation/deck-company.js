import { laneSeed, stream } from "./street-random.js";
import { attendance } from "../domain/attendance.js";
import { props } from "../domain/street-life.js";
import { ferryPose } from "./ferry-motion.js";
import { pedestrian } from "./pedestrian-state.js";

// People on the open deck of a ferry: the figures of the streets, carried by
// the vessel. Nobody counts them. How many sit and how many stand at the rail
// is an estimate from the warmth of the season and the rain.
const reach = 420, vessels = 3;
const coats = [[0.13, 0.165, 0.235], [0.5, 0.12, 0.17], [0.36, 0.34, 0.29], [0.115, 0.12, 0.13], [0.1, 0.28, 0.28], [0.22, 0.3, 0.4], [0.6, 0.58, 0.52], [0.718, 0.32, 0.16]];

// `mild` is 1 in July and 0.15 in January, `wet` 1 in rain.
export const deckLevel = (place, mild, wet = 0) =>
  (place.seated ? 0.5 * mild : 0.16 + 0.42 * mild) * (1 - (place.seated ? 0.8 : 0.4) * wet);

function board(id, layout) {
  return layout.company.map((place, i) => {
    const look = stream(laneSeed([...String(id)].map((c) => c.charCodeAt(0)).concat(i)));
    look();
    const p = pedestrian({
      attendance: attendance(i * 7 + (look() < 0.5 ? 3 : 0)),
      seated: place.seated, seat: place.seated ? place.height : 0, locked: true,
      ground: 0, phase: look(), size: 0.92 + 0.12 * look(), skin: Math.sqrt(look()), hair: look(),
      choice: look(), coat: coats[Math.floor(look() * coats.length)],
      prop: place.seated ? props.bench : props.waiting,
    });
    p.place = place;
    if (!place.seated) {
      p.rested = 1;
      const does = look(), side = look() < 0.5 ? -1 : 1;
      // One in three takes a picture. Others rest a hand on the rail or stand.
      if (does < 0.34) {
        p.prop = props.phone;
        // In front of the shoulder: nearer to the middle the elbow turns into the chest.
        p.grip = [1, 0.13, 1.36, 0.42];
      } else if (does < 0.8) p.grip = [side, side * 0.2, place.rail / p.size, 0.34];
      p.turn = (look() - 0.5) * 0.7;
      // What the hands do when dry. In rain some let go and open an umbrella.
      p.dry = { grip: p.grip, prop: p.prop };
      // A mix of earlier draws: the twelfth of this stream is much alike for neighbours.
      p.umbrella = (p.hair * 7.3 + p.choice * 3.1) % 1 < 0.6;
    } else p.turn = (look() - 0.5) * 0.24;
    return p;
  });
}

// Somebody comes or goes only while `hidden` says that nobody would see it.
export function staysAboard(p, hidden) {
  if (p.aboard !== p.wanted && (p.aboard === undefined || hidden(p))) p.aboard = p.wanted;
  return p.aboard;
}

export function createDeckCompany(layout, lift = 0) {
  const boats = new Map(), list = [], near = [];
  return function aboard(vehicles, eye, time, mild, wet = 0) {
    list.length = near.length = 0;
    for (const v of vehicles ?? []) {
      if (v.mode !== "ferry") continue;
      if ((v.x - eye.x) ** 2 + (v.z - eye.z) ** 2 < reach * reach) near.push(v);
    }
    if (near.length > vessels) near.length = vessels;
    for (const v of near) {
      if (!boats.has(v.id)) {
        if (boats.size > 8) boats.clear();
        boats.set(v.id, board(v.id, layout));
      }
      const { level, slope, bank } = ferryPose(v, time), yaw = (-v.angle * Math.PI) / 180;
      const c = Math.cos(yaw), s = Math.sin(yaw), cr = Math.cos(bank), sr = Math.sin(bank), cp = Math.cos(slope), sp = Math.sin(slope);
      for (const p of boats.get(v.id)) {
        const { x, y, z, facing, seated } = p.place;
        if (!seated) {
          const open = wet > 0.3 && p.umbrella;
          p.locked = !open;
          p.grip = open ? null : p.dry.grip;
          p.prop = open ? props.waiting : p.dry.prop;
        }
        p.wanted = p.attendance < deckLevel(p.place, mild, wet);
        // The same turns as the hull takes: roll, pitch, then heading.
        const u = x * cr - y * sr, h = x * sr + y * cr, up = h * cp - z * sp, w = h * sp + z * cp;
        p.px = p.ax = v.x + c * u + s * w;
        p.pz = p.az = v.z - s * u + c * w;
        p.y = level + lift + up;
        p.dir = yaw + facing + p.turn;
        // Eyes wander over the water, except those behind a phone.
        p.gaze = p.prop === props.phone ? 0 : (seated ? 0.35 : 0.55) * Math.sin(time * 0.11 + p.phase * 40);
        p.time = time;
        list.push(p);
      }
    }
    return list;
  };
}
