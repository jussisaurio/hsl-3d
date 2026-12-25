import { laneAhead, laneGroups, pieceBeyond, samplePose, placeOn } from "./traffic-routes.js";
import { roadClearance } from "../domain/street.js";
import { coachDesigns, roadModes } from "../domain/coach-designs.js";
import { signalLimit } from "./signal-cycle.js";
import { braked, gentle, stopping } from "./gentle-stop.js";
const headway = 0.5; // seconds more between cars that roll
const brakingRate = 5; // metres per second squared, when it must be

const carHalfWidth = 1.04;
const clearGap = 1.35; // full separation between padded envelopes
// Everybody leaves a little more or less room in a queue, and lets the car
// ahead draw away by a car's own measure before moving off again.
export const queueGap = ({ priority = 0.5 }) => 1.55 + 1.3 * priority;
export const startGap = (c) => queueGap(c) + 0.9 + 0.9 * (((c.priority ?? 0.5) * 7) % 1);
// Soft starts: half of full acceleration at first, all of it at 2.5 m/s.
export const pickUp = (speed) => 2.1 * Math.min(1, 0.5 + 0.2 * speed);
// Nobody sees a car beyond the reach of the solver. It drives there a few times a second,
// each at a time of its own, and is up to date as soon as its piece of lane is in reach.
const farPause = (c) => 0.15 + 0.2 * c.rank; // seconds
const farMargin = 15; // metres, more than anybody drives in that time
const tramWarning = 4.5; // seconds before a tram reaches a car's lane

// Separating axes for two oriented vehicles, expanded by a safety margin.
export function clearance(a, b, x, z) {
  return between(a, b, x, z, a.half, carHalfWidth, b.half, b.hsl ? 1.57 : carHalfWidth);
}
// The same between the drawn bodies of two cars, which are smaller than that.
export function bodyGap(a, b, x, z) {
  return between(a, b, x, z, a.body.half, a.body.width, b.body.half, b.body.width);
}
function between(a, b, x, z, half, width, otherHalf, otherWidth) {
  const cos = Math.abs(a.dx * b.dx + a.dz * b.dz),
    sin = Math.abs(a.dx * b.dz - a.dz * b.dx);
  return Math.max(
    Math.abs(x * a.dx + z * a.dz) - half - cos * otherHalf - sin * otherWidth,
    Math.abs(x * a.dz - z * a.dx) - width - sin * otherHalf - cos * otherWidth,
    Math.abs(x * b.dx + z * b.dz) - otherHalf - cos * half - sin * width,
    Math.abs(x * b.dz - z * b.dx) - otherWidth - sin * half - cos * width,
  );
}
// One lane runs over a bridge and the other below it, at the point where the
// two cross. Close to its own end a bridge is on the level of the street.
const nearBridge = 15;
function apart(a, b, along, x, z) {
  if (Math.abs(along) > 0.9 || !(a.bridges?.length || b.bridges?.length)) return false;
  const cross = a.dx * b.dz - a.dz * b.dx;
  const u = (x * b.dz - z * b.dx) / cross, v = (x * a.dz - z * a.dx) / cross;
  return Math.abs(levelAt(a, a.t + u) - levelAt(b, b.t + v)) === 2;
}
function levelAt({ bridges }, t) {
  let level = 0;
  if (bridges) for (const row of bridges) {
    if (t > row[0] && t < row[1]) return 2;
    if (t > row[0] - nearBridge && t < row[1] + nearBridge) level = 1;
  }
  return level;
}
const clearSight = 22, queueSight = 34;
const creeping = 2; // seconds in a ring before its drivers move
// Does this car, over all those ahead, wait for itself? A chain that ends at a
// red light, a bus or somebody who moves needs nothing but time. The first car
// at a light waits for nobody. A red light within the ring changes nothing: at
// green its driver cannot go either.
function inRing(c) {
  let b = c.cause;
  for (let n = 0; n < 60 && b && !b.hsl && b.speed < 1.1; n++) {
    if (b === c) return true;
    b = b.cause;
  }
  return false;
}
function yieldTo(a, b) {
  const x = b.x - a.x,
    z = b.z - a.z;
  if (Math.abs(x) > 46 || Math.abs(z) > 46) return;
  const front = x * a.dx + z * a.dz;
  // On a motorway drivers look farther ahead.
  if (front < 0 || front > Math.max(24, a.speed * 2.5) + b.half) return;
  const vx = b.dx * b.speed - a.dx * Math.max(3, a.speed),
    vz = b.dz * b.speed - a.dz * Math.max(3, a.speed);
  const time = Math.max(
    0,
    Math.min(1.95, -(x * vx + z * vz) / (vx * vx + vz * vz + 0.01)),
  );
  const along = a.dx * b.dx + a.dz * b.dz;
  if (!b.hsl && apart(a, b, along, x, z)) return;
  if (b.hsl && Math.abs(along) < 0.8 && b.speed > 1) giveWay(a, b, x, z, along);
  if (
    !b.hsl &&
    along < 0.8 &&
    (a.grade > b.grade ||
      (a.grade === b.grade &&
        (a.priority > b.priority ||
          (a.priority === b.priority && a.id > b.id))))
  ) {
    // The right of way ends where somebody stands in it already.
    const gap = clearance(a, b, x, z), look = 1 + a.speed * 0.8;
    if (b.speed > 0.5 || !b.held || b.held === a || gap < 0 || (a.waiting > creeping && gap > 0.12) || clearance(a, b, x - a.dx * look, z - a.dz * look) > 0) return;
    const limit = Math.max(0, gap - 0.3) * 0.8;
    braked(a, limit, gap - 0.3);
    if (limit < a.desired) a.cause = b;
    a.desired = Math.min(a.desired, limit);
    return;
  }
  // Oncoming cars pass each other in their own lanes, however narrow the street.
  if (!b.hsl && along < -0.8 && Math.abs(x * a.dz - z * a.dx) > 2 * carHalfWidth + 0.2 && Math.abs(x * b.dz - z * b.dx) > 2 * carHalfWidth + 0.2) return;
  if (!b.hsl && along >= 0.8) {
    // Where two lanes merge each can see the other in front. The one that is
    // farther along goes first, or both would wait for ever.
    const back = -x * b.dx - z * b.dz;
    if (back > 0 && (front < back || (front === back && a.id < b.id))) return;
  }
  const gap = clearance(a, b, x, z);
  // Everybody in a ring waits for the next one. Its drivers creep past each
  // other where there is room for that.
  if (!b.hsl && a.waiting > creeping && b.speed < 0.5 && along < 0.97 && clearance(a, b, x - a.dx, z - a.dz) > 0.12) {
    a.desired = Math.min(a.desired, 1.8);
    return;
  }
  const queue = along > 0.85;
  // Whoever drives ahead in the same lane is always followed, or the rule
  // would switch on and off with every step.
  const follows = !b.hsl && along > 0.95 && Math.abs(x * a.dz - z * a.dx) < 1.2;
  if (follows || gap < 1.6 || clearance(a, b, x + time * vx, z + time * vz) < 0.85) {
    let limit = queue
      ? stopping(gap - queueGap(a) - headway * b.speed, b.speed)
      : stopping(gap - 2);
    if (queue) {
      // A car at rest sleeps until the one ahead has drawn away. That passes
      // a green light down the queue one car after another.
      if (a.speed < 0.2 && gap < startGap(a)) limit = 0;
    }
    // A full ring turns only if all its drivers roll together.
    const together = !b.hsl && a.waiting > creeping && b.waiting > creeping && gap > 0.5;
    if (together) limit = Math.max(limit, 1.2);
    braked(a, limit, gap - 0.8, along > 0.3 ? b.speed : 0);
    // Of two equal reasons to wait the one counts that does not wait for this car.
    if (limit < a.desired || (limit === a.desired && a.cause?.held === a)) a.cause = b;
    a.desired = Math.min(a.desired, limit);
    // Stop short of the crossing lane even when an actor first appears
    // inside normal braking distance. Project both bodies onto its normal.
    const across = a.dx * b.dz - a.dz * b.dx;
    const offset = x * b.dz - z * b.dx;
    if (!b.hsl && !together && along > -0.97 && along < 0.8 && offset * across > 0) {
      const width = carHalfWidth * (1 + Math.abs(along));
      const room =
        (Math.abs(offset) - width - clearGap) / Math.abs(across) - a.half;
      a.crossingRoom = Math.min(a.crossingRoom, Math.max(0, room));
      braked(a, stopping(room), room);
      a.desired = Math.min(a.desired, stopping(room));
    }
  }
}

// Trams and buses do not stop for a car. Wait short of their path if they
// would reach it before the car has left it on the far side.
function giveWay(a, b, x, z, along) {
  const across = a.dx * b.dz - a.dz * b.dx;
  const ahead = (x * b.dz - z * b.dx) / across; // to the crossing point
  const theirs = (x * a.dz - z * a.dx) / across; // still to go for the tram
  if (ahead <= 0 || theirs < -b.half) return;
  const width = (1.57 + carHalfWidth * Math.abs(along) + clearGap + 0.15) / Math.abs(across);
  const room = ahead - width - a.half;
  if (room < 0) return; // already on the tracks, so clear them
  const arrives = (theirs - b.half) / b.speed;
  const leaves = (ahead + width + a.half) / Math.max(3, a.speed);
  if (arrives > tramWarning || arrives > leaves + 0.8) return;
  a.crossingRoom = Math.min(a.crossingRoom, room);
  braked(a, stopping(room), room);
  a.desired = Math.min(a.desired, stopping(room));
}

// Both the 46 m lookahead and the 24 m overlap test fit inside
// one cell in each direction. Wrap indices only, never coordinates.
// Farther vehicles hashing to the same bucket fail the distance tests.
const cellSize = 48;
const gridSide = 64;
const overlapRange = cellSize / 2;
const touchRange = 8; // two cars whose centres are farther apart have room
const cell = (value) => Math.floor(value / cellSize);
const wrap = (index) => index & (gridSide - 1);
const visibleAlpha = 0.01;
// Envelopes are padded, so drivers side by side or nose to tail stay solid
// down to 30 cm between them. Live transit appears without warning: full gap.
const closeCars = 12, padding = 0.1;
const touching = -0.12; // yieldToPeople() measures to an envelope around the body
const opacityForGap = (gap) => Math.max(0, gap / clearGap);
// Before and in a corner the nose points past the crossing that the lane
// leads to. Follow the lane instead, and meet people where they will be.
const cornerSight = 18, cornerRoom = 2.2, ahead = {};
const bending = (c) => {
  laneAhead(c, 12, ahead);
  return ahead.dx * c.dx + ahead.dz * c.dz < 0.94;
};
function yieldRound(c, p) {
  const pace = Math.max(2.5, c.speed), vx = p.vx || 0, vz = p.vz || 0, v2 = vx * vx + vz * vz;
  for (let far = c.half; far <= cornerSight; far += 2) {
    laneAhead(c, far, ahead);
    const x = p.px - ahead.x, z = p.pz - ahead.z;
    // The closest they come while the car covers this part of the lane.
    const from = Math.max(0, far - c.half - 1) / pace, until = (far + c.half + 1.5) / pace;
    const time = v2 > 0.01 ? Math.max(from, Math.min(until, -(x * vx + z * vz) / v2)) : from;
    if ((x + vx * time) ** 2 + (z + vz * time) ** 2 > cornerRoom ** 2 && x * x + z * z > cornerRoom ** 2) continue;
    const gap = Math.max(0, far - c.half - 1.35);
    c.desired = Math.min(c.desired, Math.sqrt(7 * gap), gap * 1.8);
    return;
  }
}
function nearTransit(v, x, z, radius) {
  return (
    roadModes.includes(v.mode) &&
    (x - v.x) ** 2 + (z - v.z) ** 2 <= (radius + 55) ** 2
  );
}

// A report can arrive between prediction and presentation. Recheck the
// current obstacle envelopes and tell the worker if its state must be rebased.
export function forecastObstacles() {
  const columns = new Array(gridSide),
    pool = [];
  function collect(vehicles, x, z, radius) {
    columns.fill(null);
    let count = 0;
    for (const v of vehicles) {
      // Allow ten extra metres for the next predicted step.
      if (!nearTransit(v, x, z, radius + 10)) continue;
      const obj = (pool[count++] ??= { hsl: true });
      transitObstacle(obj, v);
      const column = wrap(cell(v.x));
      obj.next = columns[column];
      columns[column] = obj;
    }
    return count;
  }
  function reconcile(actors) {
    let count = 0,
      corrected = false;
    for (const c of actors) {
      const first = cell(c.x - overlapRange),
        last = cell(c.x + overlapRange);
      const previous = c.alpha;
      for (let i = first; i <= last; i++)
        for (let v = columns[wrap(i)]; v; v = v.next) {
          const dx = v.x - c.x,
            dz = v.z - c.z;
          if (Math.abs(dx) < overlapRange && Math.abs(dz) < overlapRange)
            c.alpha = Math.min(c.alpha, opacityForGap(transitGap(c, v, dx, dz)));
        }
      if (previous !== c.alpha) corrected = true;
      c.shown = c.alpha > visibleAlpha;
      if (c.shown) actors[count++] = c;
    }
    actors.length = count;
    return corrected;
  }
  return { pool, collect, reconcile };
}

export function transitObstacle(out, v, designs = coachDesigns) {
  const angle = (v.angle * Math.PI) / 180;
  out.x = v.x;
  out.z = v.z;
  out.dx = Math.sin(angle);
  out.dz = -Math.cos(angle);
  out.angle = v.angle;
  out.speed = v.speed || 0;
  out.mode = v.mode;
  out.half = designs[v.mode].length / 2 + 0.5;
}

// A real bus knows nothing of a queue that is only simulated. The cars in its
// way fade while it comes closer. Those beside it or before its tracks stay.
const softly = 3.5; // metres
function transitGap(c, b, x, z) {
  const gap = clearance(c, b, x, z), near = (gap + padding) * closeCars;
  const cos = Math.abs(c.dx * b.dx + c.dz * b.dz), sin = Math.sqrt(Math.max(0, 1 - cos * cos));
  if (cos < 0.8 || b.speed < 1 || gap <= 0) return near;
  const beside = Math.abs(x * b.dz - z * b.dx) - 1.57 - sin * c.half - cos * carHalfWidth;
  // Only what it drives towards, faster than the car leaves.
  const ahead = -(x * b.dx + z * b.dz), leaves = (c.dx * b.dx + c.dz * b.dz) * c.speed;
  if (beside > 0 || ahead < 0 || leaves > b.speed - 0.5) return near;
  return Math.min(near, (gap / softly) * clearGap);
}

// Each street or worker owns its spatial grid and reuses it across steps.
// Calls on a second map must not retain or mutate the first map's actors.
export function createTrafficSolver() {
  const cells = new Array(gridSide * gridSide);
  const occupied = new Uint16Array(cells.length),
    transit = [],
    nearbyCars = [];
  let occupiedCount = 0;
  const resting = new Set(), exit = {};
  let population;
  const key = (x, z) => wrap(x) + gridSide * wrap(z);
  function insert(c) {
    const k = key(cell(c.x), cell(c.z));
    if (!cells[k]) occupied[occupiedCount++] = k;
    c.next = cells[k];
    cells[k] = c;
  }
  // Whoever is close enough to touch a car, found while it looks around.
  // Nobody moves between the two passes, so one visit serves both.
  let company = new Array(1024), companions = 0;
  function look(c) {
    const { x, z, dx, dz } = c, cx = cell(x), cz = cell(z);
    c.from = companions;
    for (let j = cz - 1; j <= cz + 1; j++)
      for (let i = cx - 1; i <= cx + 1; i++) {
        let b = cells[key(i, j)];
        if (!b) continue;
        // Drivers give way to what is ahead. Skip a cell that is all behind
        // them, unless it reaches into the range of an overlap.
        const west = i * cellSize - x, north = j * cellSize - z;
        const ahead = (dx > 0 ? west + cellSize : west) * dx + (dz > 0 ? north + cellSize : north) * dz > 0;
        if (!ahead && (west > overlapRange || west + cellSize < -overlapRange || north > overlapRange || north + cellSize < -overlapRange)) continue;
        for (; b; b = b.next) {
          if (c === b) continue;
          const u = Math.abs(b.x - x), v = Math.abs(b.z - z), reach = b.hsl ? overlapRange : touchRange;
          if (u < reach && v < reach) company[companions++] = b;
          if (ahead && (b.hsl || b.alpha > 0.25)) yieldTo(c, b);
        }
      }
    c.until = companions;
  }
  // A junction stays clear: whoever cannot leave it again waits before it.
  // Otherwise a queue shuts the street that crosses it, whose queue shuts the
  // next, until nobody around the block can move.
  function keepClear(c) {
    if (c.waiting > creeping) return;
    for (const row of c.crossings) {
      let before = row[0] - c.t;
      if (before < -c.length / 2) before += c.length;
      if (before < c.half || before > c.half + clearSight) continue;
      // Where the car would stand once it is through.
      const inside = row[1] - row[0] + 2 * c.half;
      placeOn(c, before + row[1] - row[0] + c.half + 0.5, exit);
      const cx = cell(exit.x), cz = cell(exit.z);
      let tail = Infinity, last = null;
      for (const still of [true, false])
        for (let j = cz - 1; j <= cz + 1; j++)
          for (let i = cx - 1; i <= cx + 1; i++)
            for (let b = cells[key(i, j)]; b; b = b.next) {
              if (b === c || b.speed < 1.2 !== still || b.alpha < 0.25 || b.dx * exit.dx + b.dz * exit.dz < 0.6) continue;
              const u = b.x - exit.x, v = b.z - exit.z, ahead = u * exit.dx + v * exit.dz;
              if (Math.abs(v * exit.dx - u * exit.dz) > 1.4 || ahead < -inside || ahead > queueSight) continue;
              // First the end of the queue behind the junction, then everybody
              // who is on the way there and takes some of the room.
              if (still) {
                if (ahead - b.half < tail) { tail = ahead - b.half; last = b; }
              } else if (ahead < tail) tail -= 2 * b.half + 2.2;
            }
      if (tail > c.half + 0.3) return;
      const left = Math.max(0, before - c.half - 0.3);
      c.crossingRoom = Math.min(c.crossingRoom, left);
      const limit = stopping(left);
      braked(c, limit, left);
      if (limit < c.desired) c.cause = last;
      c.desired = Math.min(c.desired, limit);
      return;
    }
  }
  // The next car on the same tour, however the street bends between them.
  function follow(c, cars) {
    if (c.last - c.first < 2) return;
    for (let k = 1; k < 6 && k < c.last - c.first; k++) {
      let i = c.id + k;
      if (i >= c.last) { if (!c.closed) return; i -= c.last - c.first; }
      const b = cars[i];
      if (b.away || b.alpha < 0.25) continue;
      const gap = (b.t - c.t + (b.t < c.t ? c.length : 0)) - c.half - b.half;
      if (gap > 40 || gap < 0) return;
      const together = c.waiting > creeping && b.waiting > creeping && gap > 0.5;
      const limit = Math.max(stopping(gap - queueGap(c) - headway * b.speed, b.speed), together ? 1.2 : 0);
      braked(c, limit, gap - 0.8, b.speed);
      if (limit < c.desired) { c.desired = limit; c.cause = b; }
      return;
    }
  }
  function room(c) {
    let gap = 20;
    for (let i = c.from; i < c.until; i++) {
      const b = company[i];
      if (b.hsl) gap = Math.min(gap, transitGap(c, b, b.x - c.x, b.z - c.z));
      // Of two cars in one place the one that people see already stays.
      else if ((b.seen > c.seen || (b.seen === c.seen && b.shown)) && !apart(c, b, c.dx * b.dx + c.dz * b.dz, b.x - c.x, b.z - c.z))
        gap = Math.min(gap, (bodyGap(c, b, b.x - c.x, b.z - c.z) + padding) * closeCars);
    }
    return gap;
  }
  // Use the same 48 m grid as the traffic pass. Index the actual steered
  // positions, without taking ownership of the crowd solver's linked lists.
  const walkers = new Int32Array(cells.length);
  let links = new Int32Array(512);
  function indexPeople(people) {
    let player = null;
    walkers.fill(-1);
    if (links.length < people.length) links = new Int32Array(people.length);
    for (let i = 0; i < people.length; i++) {
      const p = people[i];
      if (p.player) player = p;
      if (p.riding || p.ground === 0 || p.raise > 0.6) continue;
      const k = key(cell(p.px), cell(p.pz));
      links[i] = walkers[k];
      walkers[k] = i;
    }
    return player;
  }
  function yieldToPeople(c, people) {
    const x = cell(c.x),
      z = cell(c.z);
    const corner = bending(c);
    let nearest = Infinity;
    for (let j = z - 1; j <= z + 1; j++)
      for (let i = x - 1; i <= x + 1; i++)
        for (let n = walkers[key(i, j)]; n >= 0; n = links[n]) {
          const p = people[n],
            u = p.px - c.x,
            v = p.pz - c.z;
          if (corner && u * u + v * v < (cornerSight + 8) ** 2) yieldRound(c, p);
          const forward = u * c.dx + v * c.dz;
          const side = v * c.dx - u * c.dz;
          // Whoever touches the car keeps it where it is, also behind the driver.
          if (Math.abs(forward) < c.half + 0.3 && (Math.abs(side) < carHalfWidth + 0.35 ||
            (c.speed < 1 && Math.abs(side) < 2.2 && ((p.vz || 0) * c.dx - (p.vx || 0) * c.dz) * side < -0.3)))
            c.desired = 0;
          if (forward < -c.half - 1 || forward > 32) continue;
          if (Math.abs(side) > 7) continue;
          nearest = Math.min(
            nearest,
            Math.max(Math.abs(forward) - c.half - 0.32, Math.abs(side) - 1.29),
          );
          if (corner || forward < 0) continue;
          const vx = p.vx || 0,
            vz = p.vz || 0;
          const lateral = vz * c.dx - vx * c.dz;
          const approach = Math.max(2, c.speed - vx * c.dx - vz * c.dz);
          const t = Math.min(2.5, (forward + c.half) / approach);
          // Keep clear of the lane until the pedestrian has passed the bumper.
          if (
            Math.abs(side) > 1.48 &&
            Math.sign(side) * (side + t * lateral) > 1.48
          )
            continue;
          const gap = Math.max(0, forward - c.half - 1.35);
          c.desired = Math.min(c.desired, Math.sqrt(7 * gap), gap * 1.8);
        }
    return nearest;
  }
  return function advanceTraffic(
    cars,
    { x, z, radius, dt: seconds, vehicles, now, people, level = 1, taxis = 1, cut = false },
    shown = [],
  ) {
    const dt = Math.max(0, Math.min(0.1, seconds)),
      near = nearbyCars;
    let used = 0,
      count = 0,
      visible = 0;
    while (occupiedCount) cells[occupied[--occupiedCount]] = null;
    const player = people?.length ? indexPeople(people) : null;
    for (const v of vehicles) {
      if (!nearTransit(v, x, z, radius)) continue;
      const obstacle = (transit[used++] ??= { hsl: true });
      transitObstacle(obstacle, v);
      insert(obstacle);
    }
    // Walk can step into a lane later than a normal braking distance.
    // Limit travel before advancing the path so an oncoming car stays solid.
    const reach = radius + 30;
    if (cars !== population) resting.clear();
    population = cars;
    for (const group of laneGroups(cars)) {
      // A whole lane out of reach rests until somebody comes near.
      const rests = !cut && (group.west > x + reach || group.east < x - reach || group.north > z + reach || group.south < z - reach);
      if (rests && resting.has(group)) continue;
      if (rests) resting.add(group);
      else resting.delete(group);
      for (let i = group.from; i < group.until; i++) {
        const c = cars[i];
        if (rests) {
          c.alpha = c.waiting = 0;
          c.cause = null;
          c.shown = false;
          continue;
        }
        if (c.late >= 0 && !cut && c.late + dt < farPause(c) && pieceBeyond(group.pieces, c.t, x, z, reach + farMargin)) {
          c.late += dt;
          continue;
        }
        if (player && dt > 0 && c.alpha >= roadClearance.solidAlpha) {
          const dx = player.px - c.x,
            dz = player.pz - c.z;
          const along = dx * c.dx + dz * c.dz;
          if (
            along > 0 &&
            along < 10 &&
            Math.abs(dx * c.dz - dz * c.dx) < roadClearance.side
          ) {
            const step = Math.max(0, along - c.half - roadClearance.bumper);
            if (c.speed * dt > step) c.speed = step / dt;
          }
        }
        c.shown = false;
        c.t += c.speed * (c.late > 0 ? dt + c.late : dt);
        const ended = c.t >= c.length;
        if (ended) c.t %= c.length;
        const inRange = samplePose(c, x, z, reach ** 2);
        // Drivers set out or go home where nobody sees it: at the end of the
        // lane, out of range, or while the clock itself jumps.
        if ((ended && !c.closed) || cut || !inRange) c.away = c.rank >= (c.taxi ? taxis : level);
        c.late = inRange ? -1 : 0;
        if (!inRange || c.away) {
          c.alpha = 0;
          c.speed = c.desired;
          c.waiting = 0;
          c.cause = null;
          continue;
        }
        c.crossingRoom = Infinity;
        // For whom it waited in the last step, whatever the order of the cars.
        c.held = c.cause;
        c.force = 0;
        c.first = group.from;
        c.last = group.until;
        c.cause = null;
        c.seen = c.alpha;
        insert(c);
        near[count++] = c;
      }
    }
    near.length = count;
    companions = 0;
    for (const a of near) { look(a); follow(a, cars); }
    for (const c of near) {
      if (c.crossings?.length) keepClear(c);
      c.light = signalLimit(c, now);
    }
    for (const c of near) {
      const planned = c.desired;
      const clearance = people?.length ? yieldToPeople(c, people) : Infinity;
      const rate = c.desired < planned ? brakingRate : Math.min(brakingRate, Math.max(gentle, c.force * 1.1));
      const before = c.speed;
      c.speed += Math.max(
        -rate * dt,
        Math.min(pickUp(c.speed) * dt, c.desired - c.speed),
      );
      if (dt > 0 && c.crossingRoom < Infinity) {
        // Reserve the next integration step before braking to a standstill.
        const step = brakingRate * dt;
        const safe =
          Math.sqrt(step * step + 2 * brakingRate * c.crossingRoom) - step;
        c.speed = Math.min(c.speed, safe);
      }
      // A car that may drive but has not picked up speed is not stuck.
      const stuck = c.speed < 1.1 && c.desired < 1.1;
      // It keeps its impatience for a moment once it moves, to get past.
      if (c.speed < 1.1 && inRing(c)) {
        if (stuck) c.waiting += c.waiting > 4 ? dt / 60 : dt;
        if (c.waiting > creeping) c.waiting = Math.max(c.waiting, 4);
      } else c.waiting = Math.max(0, c.waiting - dt / 2);
      if (c.waiting > 6) c.speed = 5;
      // The lamps show what the car does: they go out as soon as it pulls away.
      c.braking = before - c.speed > 0.6 * dt || (c.speed < 1.2 && c.speed <= before);
      // Hide only the simulated car if live GPS places transit inside its envelope.
      // Whoever walks past sees a solid car, and one that stands stays. Only a
      // car that drives into somebody has to go, until they are out of it.
      const gap = clearance < touching && (c.speed > 0.5 || c.alpha < 1) ? 0 : room(c);
      const target = Math.min(
        1,
        c.closed ? 1 : c.t / 15,
        c.closed ? 1 : (c.length - c.t) / 15,
        opacityForGap(gap),
        c.waiting > 5 ? 0 : 1,
      );
      c.alpha = Math.max(0, Math.min(c.alpha + dt * 2, target));
      if (c.alpha > visibleAlpha) {
        c.shown = true;
        shown[visible++] = c;
      }
    }
    for (const c of near) c.next = null;
    company.fill(undefined, 0, companions);
    shown.length = visible;
    return shown;
  };
}
