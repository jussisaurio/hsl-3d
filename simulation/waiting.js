import { attendance } from "../domain/attendance.js";
import { coaches } from "../domain/coach.js";
import { isCoach } from "../domain/fleet-assets.js";
import { footprintBlocked } from "../domain/footprints.js";
import { shelterLayout } from "../domain/shelter.js";
import { props } from "../domain/street-life.js";
import { insideShelter } from "../domain/street-stop.js";
import { observeArrival } from "./bench.js";
import { laneSeed, stream } from "./street-random.js";
import { stride } from "./walk-cycle.js";

// People at a stop. They stand with their weight on one leg, read a phone or
// talk in pairs. When their tram or bus stops they walk to its nearest door,
// stand beside it until everybody is out, and only then step in front of it.
const tau = 2 * Math.PI;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (t) => {
  const u = clamp(t, 0, 1);
  return u * u * (3 - 2 * u);
};

// A stop with more lines has more people. Some stops have nobody.
export function waiters(row, person) {
  const seed = laneSeed([row.x * 1000, row.z * 1000].map(Math.round));
  const random = stream(seed);
  const lines = row.services?.length ?? 0;
  const count = Math.min(4, Math.floor(random() * (1.7 + Math.min(2.4, 0.42 * lines)) + 0.4 * random()));
  const c = Math.cos(row.angle), s = Math.sin(row.angle), people = [];
  const pair = count > 1 && random() < 0.55 ? Math.floor(random() * (count - 1)) : -9;
  let along = 0, back = 0;
  for (let i = 0, side = random() < 0.5 ? -1 : 1; i < count; i++) {
    const second = i === pair + 1;
    if (second) along += side * 0.82;
    else {
      along = side * (0.95 + 0.62 * i + 0.4 * random());
      back = 0.12 + 0.75 * random();
    }
    const x = row.x + along * c - back * s, z = row.z + along * s + back * c;
    const talks = second ? people.at(-1)?.watch.talks : i === pair;
    // Whoever talks turns towards the other one, but not away from the street.
    const turn = talks ? (second ? 1 : -1) * side * 0.95 : (random() - 0.5) * 0.9;
    if (!second && i !== pair) side = -side;
    if (second) side = -side;
    if (insideShelter(row, x, z, shelterLayout.transfer) || Math.hypot(along, back) > 3.9) continue;
    const p = person(random, {
      attendance: talks && second ? people.at(-1).attendance : attendance(seed + i),
      prop: talks ? props.none : random() < 0.42 ? props.phone : props.waiting,
      locked: true,
      dir: Math.PI - row.angle + turn,
    });
    p.ax = p.px = x;
    p.az = p.pz = z;
    p.face = talks ? 1 : 0;
    p.watch = {
      row, c, s, turn, talks, rank: people.length, lines: row.services ?? [], last: -Infinity,
      pose: { turn: 0, focus: 0, open: 0 },
      home: { x, z, dir: p.dir, aside: true }, goal: null, coach: null, opened: Infinity, asked: -Infinity, pace: 0,
    };
    people.push(p);
  }
  for (const p of people) p.watch.others = people;
  // The other half of a pair may have had no room.
  for (const p of people) if (p.watch.talks && people.filter((q) => q.watch.talks).length < 2) {
    p.watch.talks = false;
    p.face = 0;
    p.prop = props.waiting;
  }
  return people;
}

// Where somebody who waits at x, z stands on the pavement side of a stopped
// coach: how far from its flank, at which door, and how far along from that.
function doorway(v, x, z, layout) {
  const angle = (v.angle * Math.PI) / 180, c = Math.cos(angle), s = Math.sin(angle);
  const out = (x - v.x) * c + (z - v.z) * s, along = -(x - v.x) * s + (z - v.z) * c, { flank } = layout.entrance;
  if (!Number.isFinite(angle) || out < flank + 0.4 || out > flank + 6) return null;
  const bay = layout.doors.reduce((a, b) => (Math.abs(b - along) < Math.abs(a - along) ? b : a));
  return Math.abs(bay - along) > 9 ? null : { c, s, flank, bay, off: along - bay };
}
// A place beside the nearest door, on the side they come from, so that nobody
// crosses another. The nearest goes first, once everybody has got out.
export function doorSpot(v, p, others, open, layout = coaches[v.mode]) {
  const place = (q) => doorway(v, q.watch.home.x, q.watch.home.z, layout);
  const own = place(p);
  if (!own) return null;
  const { c, s, flank, bay } = own, side = own.off < 0 ? -1 : 1, gap = Math.abs(own.off);
  let row = 0, first = open;
  for (const q of others) {
    const at = q === p ? null : place(q);
    if (at?.bay !== bay) continue;
    const less = Math.abs(at.off) < gap || (Math.abs(at.off) === gap && q.watch.rank < p.watch.rank);
    if (less) first = false;
    if (less && (at.off < 0 ? -1 : 1) === side) row++;
  }
  const u = first ? flank + 1.05 : flank + 0.82 + 0.3 * row, w = bay + (first ? 0 : side * (1.02 + 0.55 * row));
  // Towards the door, a little across it.
  return { x: v.x + u * c - w * s, z: v.z + u * s + w * c, dir: Math.atan2(-c, -s) + (first ? 0 : side * 0.5), aside: !first };
}
function reachable(p, goal, platform) {
  const { row } = p.watch;
  for (let i = 1; i <= 6; i++) {
    const x = p.ax + ((goal.x - p.ax) * i) / 6, z = p.az + ((goal.z - p.az) * i) / 6;
    if (footprintBlocked(x, z, 0.24) || insideShelter(row, x, z, shelterLayout.transfer) || Number.isFinite(platform.roof?.(x, z)))
      return false;
  }
  return true;
}
function decide(p, platform, time, level) {
  const { watch } = p, v = watch.target;
  const stopped = v && isCoach(v.mode) && v.speed >= 0 && v.speed < 0.6 && watch.pose.focus > 0.3;
  if (!stopped) {
    watch.goal = watch.coach = null;
    watch.opened = Infinity;
    return;
  }
  if (watch.coach !== v) {
    watch.coach = v;
    watch.opened = Infinity;
  }
  if (v.doors === 1) watch.opened = Math.min(watch.opened, time);
  const others = watch.others.filter((q) => q.attendance < level && !platform.transfers?.used?.has(q));
  const goal = doorSpot(v, p, others, time - watch.opened > 4, (v.mode === "bus" && platform.busLayout) || undefined);
  watch.goal = goal && reachable(p, goal, platform) ? goal : null;
}

// Traffic on the near side comes from the left of someone facing the street.
export function wait(p, platform, time, level = 1) {
  const { watch } = p, { pose, home } = watch;
  observeArrival(watch, p, platform, time);
  const dt = time - p.time;
  p.dt = dt > 0 && dt < 0.2 ? dt : 0;
  p.time = time;
  if (time >= watch.asked || time < watch.asked - 1) {
    watch.asked = time + 0.35;
    decide(p, platform, time, level);
  }
  const goal = watch.goal ?? home, dx = goal.x - p.ax, dz = goal.z - p.az, d = Math.hypot(dx, dz);
  if (!p.dt) {
    // First seen, or after a pause: already there.
    p.ax = goal.x;
    p.az = goal.z;
    p.dir = goal.dir;
    watch.pace = 0;
    p.rested = 1;
  } else {
    const wanted = d > 0.03 ? Math.min(1.15, Math.sqrt(1.7 * d)) : 0;
    watch.pace += clamp(wanted - watch.pace, -3 * p.dt, 1.5 * p.dt);
    // Turn first, then set off.
    const heading = d > 0.3 ? Math.atan2(dx, dz) : goal.dir, off = wrap(heading - p.dir);
    const step = Math.min(d, watch.pace * p.dt * (d > 0.3 ? Math.max(0, Math.cos(off)) : 1));
    if (step > 0) {
      p.ax += (dx / d) * step;
      p.az += (dz / d) * step;
    }
    p.dir += clamp(off * (1 - Math.exp(-5 * p.dt)), -3 * p.dt, 3 * p.dt);
    const speed = step / p.dt;
    p.vx = d > 0 ? (dx / d) * speed : 0;
    p.vz = d > 0 ? (dz / d) * speed : 0;
    p.shuffle = Math.min(1, 1.4 * Math.abs(off)) * (speed < 0.4 ? 1 : 0);
    if (p.shuffle < 0.04) p.shuffle = 0;
    p.walk = Math.max(Math.sqrt(Math.min(1, speed / 1.3)), 0.26 * p.shuffle);
    if (p.walk < 0.03) p.walk = 0;
    p.phase = (p.phase + step / (stride * p.size * Math.max(0.3, p.walk)) + 0.9 * p.dt * p.shuffle) % 1;
    p.rested += ((p.walk ? 0 : 1) - p.rested) * (1 - Math.exp(-(p.walk ? 9 : 3) * p.dt));
  }
  p.px = p.ax;
  p.pz = p.az;
  // In front of an open door they may be let in, see bus-transfer.js.
  p.boards = !!watch.goal && !goal.aside && d < 0.15;
  const often = watch.talks ? 0.93 : p.prop === props.phone ? 0.86 : 0.35;
  const glance = smooth((Math.sin(time * (0.31 + 0.1 * p.hair) + p.hair * tau) - often) / 0.12);
  // At home they look up the street or at what comes in, at a door inside.
  const away = watch.goal || d > 0.3 ? 1 : 0;
  const look = Math.max(glance * (1 - pose.focus), pose.focus);
  const wish = away ? 0 : clamp(-1.02 * glance * (1 - pose.focus) + pose.turn * pose.focus + watch.turn * look, -1.3, 1.3);
  p.gaze += (wish - p.gaze) * (p.dt ? 1 - Math.exp(-7 * p.dt) : 1);
}
