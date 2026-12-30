import { laneSeed, stream } from "./street-random.js";
import { footwayRoom, sortedFootways, wholeFootways } from "../domain/footway.js";
import { tileSize } from "../domain/grid.js";
import { attendance } from "../domain/attendance.js";
import { kauppatori } from "../domain/kauppatori.js";
import { pedestrian } from "./pedestrian-state.js";
import { locate, steer, coast } from "./walk-cycle.js";
import { props, streetLife } from "../domain/street-life.js";
import { paceOfAge, youngFaces } from "../domain/portrait-sheet.js";
import { packStrolls, strollsOf } from "./stroll.js";
import { clearFootprints, rehearsePieces, skirtFootprints } from "../domain/footprints.js";
import { closeSlice, openSlice, timeLeft, limited } from "../domain/work-slice.js";

const maxOffset = 1.27;
// Shoulder to shoulder with room for both, in metres.
const beside = 0.76;
const coat = [
  [0.11, 0.16, 0.22],
  [0.36, 0.34, 0.29],
  [0.102, 0.106, 0.13],
  [0.15, 0.235, 0.32],
  [0.36, 0.22, 0.21],
  [0.214, 0.22, 0.237],
  [0.36, 0.45, 0.44],
  [0.6, 0.29, 0.16],
  [0.56, 0.53, 0.46],
  [0.096, 0.25, 0.26],
  [0.66, 0.48, 0.14],
  [0.42, 0.1, 0.14],
  // Most of a winter street wears black, grey, navy and camel.
  [0.085, 0.088, 0.1],
  [0.075, 0.08, 0.095],
  [0.27, 0.27, 0.28],
  [0.44, 0.36, 0.26],
  [0.1, 0.13, 0.19],
];

// The packed lane format is produced by footways in tile-local metres.
// Preparing a replacement must not affect the lifetime of a mounted group.
export function prepareWalkers(entry, lanes, strolls) {
  const work = preparingWalkers(entry, lanes, strolls);
  for (;;) {
    const { done, value } = work.next();
    if (done) return value;
  }
}
// The same in steps of one lane, for a picture that has little time.
function* preparingWalkers(entry, lanes, strolls = packStrolls(lanes)) {
  const corridor = { retired: false };
  const people = [];
  const sidewalks = [];
  // Which people started on which lane, for the longer routes.
  const homes = [];
  // Use world millimetres so an unrelated tile or lane insertion cannot
  // move a walker. Attendance, movement and clothing evolve independently.
  function seedAt(...coordinates) {
    return laneSeed(coordinates.map((n) => Math.round(n * 1000)));
  }
  function populate(x, z, u, v, density, raise, market, level = 0) {
    const originX = market ? x : x + entry.x * tileSize;
    const originZ = market ? z : z + entry.y * tileSize;
    const seed = seedAt(originX, originZ, u - x, v - z, raise);
    const random = stream(seed);
    const look = stream(~seed);
    const length = Math.hypot(u - x, v - z),
      yaw = Math.atan2(u - x, v - z);
    const dx = (u - x) / length, dz = (v - z) / length;
    if (!market) {
      const lane = { x: originX, z: originZ, dx, dz, length, raise, corridor };
      if (entry.key !== kauppatori.tile || !kauppatori.crossesStalls({ ...lane, offset: 0 }))
          sidewalks.push(lane);
      homes.push({ length, seed, first: people.length, last: people.length, stays: sidewalks.at(-1) !== lane });
    }
    const first = people.length;
    const n = Math.floor((length * density) / 24 + random());
    for (let j = 0; j < n; j++) {
      people.push(
        pedestrian({
          corridor,
          attendance: attendance(seed + j),
          market,
          x: originX,
          z: originZ,
          dx,
          dz,
          yaw,
          length,
          raise,
          level,
          start: random() * 2 * length,
          speed: 0.88 + random() * 0.72,
          offset:
            (random() - 0.5) *
            (market ? 0.65 : density > 2 ? maxOffset * 2 : 0.85),
          size: 0.856 + look() * 0.198,
          skin: Math.sqrt(look()),
          hair: look(),
          coat: coat[Math.floor(look() * coat.length)],
        }),
      );
    }
    for (let j = first; j < people.length; j++) people[j].speed *= paceOfAge(people[j].skin);
    if (!market) {
      befriend(first, length, density, seed);
      bring(first, seed, streetLife((originX + u - x + originX) / 2, (originZ + v - z + originZ) / 2));
      homes.at(-1).last = people.length;
    }
  }
  // Some walkers belong together. The head count stays the same: the next
  // one or two take the pace and lane of the first and walk beside them.
  function befriend(first, length, density, seed) {
    const chance = stream(seed ^ 0x51ed270b);
    const room = footwayRoom(density) - beside / 2;
    for (let i = first; i + 1 < people.length; ) {
      const leader = people[i];
      const size = chance() > 0.27 ? 1 : i + 2 < people.length && chance() < 0.22 ? 3 : 2;
      const pause = chance(), at = chance();
      if (size > 1) {
        const middle = Math.max(-room, Math.min(room, leader.offset));
        const speed = Math.min(leader.speed, 1.3) * 0.94;
        // About half of them stop for a chat on longer lanes.
        const rest = pause < 0.5 && length > 14 ? speed * (9 + 40 * pause) : 0;
        const stop = length * (0.3 + 0.4 * at);
        const start = leader.start + 2;
        for (let k = 0; k < size; k++) {
          const p = people[i + k];
          const behind = k === 2 ? 0.72 : 0;
          p.party = 1 + (seed + i) % 0x3fffffff;
          p.attendance = leader.attendance;
          p.speed = speed;
          p.offset = middle + (k === 2 ? 0 : (k ? 0.5 : -0.5) * beside);
          p.beside = p.offset - middle;
          p.start = start - behind;
          p.rest = rest;
          p.stop = stop - behind;
          p.face = k === 2 ? 0 : k ? -1 : 1;
        }
      }
      i += size;
    }
  }
  // Who has a dog, a pram, a suitcase or a child along depends on the place.
  function bring(first, seed, life) {
    const chance = stream(seed ^ 0x2f6e2b1);
    for (let i = first; i < people.length; i++) {
      const p = people[i], roll = chance(), other = chance();
      const second = p.party && people[i + 1]?.party === p.party ? people[i + 1] : undefined;
      const pair = second && people[i + 2]?.party !== p.party;
      if (pair && roll < life.child) {
        // A child walks at the hand, and not late at night.
        second.size = 0.6 + 0.13 * other;
        second.skin = youngFaces[Math.floor(other * 97) % youngFaces.length];
        p.attendance = second.attendance = 0.45 + 0.55 * p.attendance;
        const middle = (p.offset + second.offset) / 2;
        p.offset = middle + (p.beside = -0.3);
        second.offset = middle + (second.beside = 0.3);
        p.speed = second.speed = Math.min(p.speed, 1.02);
        hold(p, second);
      } else if (pair && roll < life.child + life.couple) {
        const middle = (p.offset + second.offset) / 2;
        p.offset = middle + (p.beside = -0.35);
        second.offset = middle + (second.beside = 0.35);
        hold(p, second);
      } else if (!p.party || pair) {
        if (other < life.luggage) p.prop = props.luggage;
        else if (other < life.luggage + life.dog) p.prop = props.dog;
        else if (other < life.luggage + life.dog + life.pram) {
          p.prop = props.pram;
          p.attendance = 0.4 + 0.6 * p.attendance;
          if (second) second.attendance = p.attendance;
        }
      }
      while (p.party && people[i + 1]?.party === p.party) i++;
    }
    let kept = first;
    for (let i = first; i < people.length; i++) {
      people[i].attendance /= 1 - life.elsewhere;
      if (people[i].attendance < 1) people[kept++] = people[i];
    }
    people.length = kept;
  }
  // Everybody gets a longer way, and a party goes the same one.
  function* sendOut() {
    const unpacked = strollsOf(strolls, entry.x * tileSize, entry.y * tileSize);
    for (const { length, seed, first, last, stays } of homes) {
      yield;
      let routes = unpacked.next().value;
      if (entry.key === kauppatori.tile)
        routes = routes.filter(({ legs }) => !legs.some((leg) => kauppatori.crossesStalls({ ...leg, offset: 0 })));
      const chance = stream(seed ^ 0x6c1f93a5);
      for (let j = first; j < last; ) {
        const leader = people[j], start = leader.start, pick = chance(), pause = chance();
        const tour = stays ? undefined : routes[Math.floor(pick * routes.length)];
        const dwell = leader.speed * (5 + 25 * pause * pause);
        const longest = tour?.legs.reduce((a, b) => (a.length > b.length ? a : b));
        do {
          const p = people[j], behind = start - p.start;
          if (tour) {
            p.tour = tour;
            const whole = tour.closed ? tour.total + p.rest : 2 * (tour.total + dwell) + p.rest;
            p.start = (start / (2 * length)) * whole - behind;
            // They stop to talk on a straight, never in a corner.
            if (p.rest) p.stop = longest.at + longest.length * (0.3 + 0.4 * pick) - behind;
          }
          p.dwell = dwell;
          j++;
        } while (j < last && people[j].party && people[j].party === leader.party);
      }
    }
  }
  function hold(a, b) {
    a.mate = b;
    b.mate = a;
    a.grip = new Float32Array(4);
    b.grip = new Float32Array(4);
  }
  // Steering resolves overlapping neighbours in actor order, so the lanes come
  // sorted. This happens once at preparation, away from the frame loop.
  for (const { x, z, u, v, density, raise, level } of sortedFootways(lanes)) {
    yield;
    populate(x, z, u, v, density, raise, false, level);
  }
  yield* sendOut();
  if (entry.key === kauppatori.tile) {
    for (let i = 0; i < people.length; i++) {
      if (i % 50 === 0) yield;
      people[i].crosses = kauppatori.crossesStalls(people[i]);
    }
    for (const lane of kauppatori.lanes) {
      yield;
      populate(...lane, true);
    }
    for (const s of kauppatori.stalls) {
      yield;
      const seed = seedAt(s.x, s.z);
      const random = stream(seed);
      if (random() < 0.18) continue;
      people.push(
        pedestrian({
          corridor,
          attendance: attendance(seed),
          market: true,
          seller: true,
          locked: true,
          walk: 0,
          dx: 0,
          dz: 0,
          vx: 0,
          vz: 0,
          dt: 0,
          px: s.x,
          pz: s.z,
          ax: s.x,
          az: s.z,
          x: s.x,
          z: s.z,
          length: 0,
          raise: 0,
          yaw: s.heading,
          phase: random(),
          size: 0.88 + random() * 0.17,
          skin: Math.sqrt(random()),
          hair: random(),
          coat: coat[Math.floor(random() * coat.length)],
        }),
      );
    }
  }
  return { entry, people, corridor, sidewalks };
}

// Whoever is out of view is worked out in every eighth picture, whoever is far away in
// every fourth, and evenly many in each. All others in every one, and so is whoever comes
// into view: the test is made each time.
const farOff = 150, unseenTurns = 8, farTurns = 4;
let turns = 0;
function mayCoast(p, time, { eye, sees, picture }) {
  const dt = time - p.time;
  if (!(dt > 0 && dt < 0.2) || p.chase || p.haste || p.route) return false;
  const seen = sees(p.px, p.pz, p.raise);
  // Out of sight they catch up with what they missed at once. Before an eye they take steps
  // of the usual size.
  if (seen) p.waited = 0;
  if (seen && (p.px - eye.x) ** 2 + (p.pz - eye.z) ** 2 < farOff * farOff) return false;
  if (p.turn < 0) p.turn = turns++ % unseenTurns;
  return (picture + p.turn) % (seen ? farTurns : unseenTurns) > 0;
}

function collectWalkers(
  actors,
  count,
  people,
  x,
  z,
  radius,
  time,
  trading,
  level,
  used,
  shelters,
  view,
  first = 0,
  end = people.length,
  rehearsed = end,
) {
  for (let i = first; i < end; i++) {
    const p = people[i];
    if (p.attendance >= level) continue;
    const { tour } = p, reach = radius + Math.abs(p.offset) + (tour ? tour.reach : p.length);
    if (Math.abs((tour ? tour.x : p.x) - x) > reach || Math.abs((tour ? tour.z : p.z) - z) > reach) continue;
    // The stalls stand there at night too, only the shoppers go home.
    if (p.crosses || !trading && p.market || used?.has(p)) continue;
    if (p.seller) {
      p.dir = p.yaw + 0.38 * Math.sin(time * 0.93 + p.phase * 42);
      p.avoidX = p.avoidZ = 0;
    } else if (i >= rehearsed && !p.dt) {
      // The successful rehearsal already placed this newcomer at this exact
      // time, including detours. A returning walker with a previous step
      // still needs locate() to start afresh.
      p.time = time;
    } else if (view && mayCoast(p, time, view)) coast(p, time);
    else {
      locate(p, time);
      if (!p.market) {
        skirtFootprints(p);
        shelters?.skirtShelter(p);
      }
    }
    const dx = p.ax - x,
      dz = p.az - z;
    if (dx * dx + dz * dz > radius * radius) {
      p.time = undefined;
      continue;
    }
    actors[count++] = p;
  }
  return count;
}

// Metres around the walkers of a picture in which a tile gets its people ahead of time,
// and beyond which it loses them again.
const ahead = 90, away = 600;
// So many samples from high above, where nobody is seen, and all of them go.
const patience = 900;

// After a jump over this many metres the crowd begins anew: people appear a few at a time,
// the nearest tile first, once they know what stands in their way. If that takes more
// samples than this without anybody new, the next few come in any case.
// No more than `crowded` new ones are seen in one picture, as each costs more the first time.
const jump = 300, few = 32, crowded = 160, longestWait = 20;
const nobody = Object.freeze([]);

// The people of a tile take about 1 MB and 2 ms, so only tiles near the walkers have any.
// Where everybody is follows from the clock, and they are the same when they come back.
// `pace` says how many milliseconds a sample may spend on people and pieces that are new,
// and is told whether the crowd is complete, which takes time itself.
//
// A frame borrows the actor array until the next sample. Frustum, camera,
// vehicle filters and instance limits are exclusively presentation inputs.
export function createFootTraffic(stations = new Map(), pace = () => Infinity) {
  const paths = new Map();
  let ordered;
  const actors = [];
  function walkers(entry, lanes, prepared, strolls) {
    const current = paths.get(entry);
    if (lanes) wholeFootways(lanes);
    // Whoever brings people of their own keeps them.
    const group = prepared ?? (lanes ? { entry, lanes, strolls, people: undefined, sidewalks: [], corridor: { retired: false } } : undefined);
    if (current === group) return group;
    if (group && group.entry !== entry)
      throw Error("Walking lanes belong to a different tile");
    if (group?.corridor.retired)
      throw Error("Cannot publish retired walking lanes");
    ordered = undefined;
    if (current) current.corridor.retired = true;
    if (group) {
      group.station = stations.get(entry.key);
      paths.set(entry, group);
    } else paths.delete(entry);
    return group;
  }
  function groups() {
    return ordered ??= [...paths.values()].sort(
      (a, b) => a.entry.x - b.entry.x || a.entry.y - b.entry.y,
    );
  }
  // Goes on with the people of a tile while there is time.
  function people(group) {
    group.work ??= preparingWalkers(group.entry, group.lanes, group.strolls);
    while (timeLeft()) {
      const { done, value } = group.work.next();
      if (!done) continue;
      const { people, sidewalks, corridor } = value;
      Object.assign(group, { people, sidewalks, corridor, work: undefined, shown: 0, asked: 0 });
      return true;
    }
    return false;
  }
  function release(group) {
    group.corridor.retired = true;
    Object.assign(group, { people: undefined, riders: undefined, work: undefined, shown: 0, asked: 0, sidewalks: [], corridor: { retired: false } });
  }
  // How far a tile is from a point, along the farther axis.
  const range = ({ entry }, x, z) => Math.max(Math.abs((entry.x + 0.5) * tileSize - x), Math.abs((entry.y + 0.5) * tileSize - z)) - tileSize / 2;
  let idle = 0, stuck = 0, fresh = 0;
  // Prepares the people of the tiles around and lets them come while there is time, the
  // nearest tile first. `count` is what to go on with: how many of a tile are `shown`, or,
  // from high above, have only `asked` for the pieces on their ways. True once all is done.
  function advance(x, z, radius, count, ...how) {
    const open = [];
    for (const group of paths.values()) {
      const far = range(group, x, z), { lanes, people } = group;
      // Only a suffix admitted in this picture can reuse its placement.
      // Mark every group before the admission loop can run out of time.
      if (count === "shown") group.rehearsed = group.shown ?? 0;
      if (people) {
        if (lanes && (radius > 0 ? far > radius + away : idle > patience)) release(group);
        else if (far <= radius && !(group[count] >= people.length)) open.push([far, group]);
      } else if (lanes && radius > 0 && far <= radius + ahead) open.push([far, group]);
      else group.work = undefined;
    }
    if (!(radius > 0)) return false;
    open.sort((a, b) => a[0] - b[0]);
    for (const [far, group] of open) {
      if (!group.people && !people(group)) return far > radius;
      if (far <= radius && !come(group, count, x, z, radius, ...how)) return false;
    }
    stuck = 0;
    return true;
  }
  function* nearbySidewalks(x, z, reach) {
    const extent = reach + tileSize / 2;
    for (const { entry, sidewalks } of groups()) {
      if (Math.abs((entry.x + 0.5) * tileSize - x) > extent ||
          Math.abs((entry.y + 0.5) * tileSize - z) > extent) continue;
      yield* sidewalks;
    }
  }
  // Finds the places of the next few people and the pieces on their ways. If there was no
  // time for an answer the same ones ask again: meanwhile the others walk on, so that a
  // second round would never be the last.
  function come(group, count, x, z, radius, time, trading, level, platform) {
    const { people } = group;
    while (!((group[count] ??= 0) >= people.length)) {
      if (!timeLeft() || fresh >= crowded) return false;
      const first = group[count], end = Math.min(people.length, first + few);
      const known = rehearsePieces(() => {
        actors.length = collectWalkers(actors, 0, people, x, z, radius, time, trading, level, undefined, platform?.shelters, undefined, first, end);
      }, actors);
      // They begin when they are shown. With a time from here they would start behind their way.
      for (let i = first; i < end; i++) people[i].time = undefined;
      const seen = actors.length;
      actors.length = 0;
      if (!known && ++stuck <= longestWait) return false;
      // Forced admission after the wait limit must ask for missing pieces
      // in full, just as a walker already on screen would.
      if (!known && count === "shown") group.rehearsed = end;
      stuck = 0;
      if (limited() && count === "shown") fresh += seen;
      group[count] += few;
    }
    return true;
  }
  // After the walkers follow, in a picture each, 1 those of the station, 2 the seats and
  // 3 the company at stops.
  let stage = 0, lastX = NaN, lastZ = NaN, picture = 0;
  // `soon` is the radius in which people are prepared while none are seen yet.
  function sample(x, z, radius, time, trading, level, platform, soon = 0, openingLead = 0) {
    const ms = pace(stage > 2);
    openSlice(ms);
    try {
      return collect(x, z, radius, time, trading, level, platform, ms === Infinity, soon, openingLead);
    } finally {
      closeSlice();
    }
  }
  function collect(x, z, radius, time, trading, level, platform, atOnce, soon, openingLead) {
    idle = radius > 0 ? 0 : idle + 1;
    fresh = 0;
    const jumped = !(Math.abs(x - lastX) < jump && Math.abs(z - lastZ) < jump);
    if (jumped || idle > 60) {
      stage = 0;
      for (const group of paths.values()) group.shown = 0;
      if (jumped) for (const group of paths.values()) group.asked = 0;
    }
    lastX = x;
    lastZ = z;
    if (!(radius > 0)) {
      actors.length = 0;
      // Before anyone has walked, ask about obstacles where people are likely
      // to start. The shown pass always places them again at the actual time.
      const when = !picture && openingLead ? time + openingLead : time;
      if (soon > 0) advance(x, z, soon, "asked", when, trading, level, platform);
      else advance(x, z, 0, "asked");
      return actors;
    }
    const whole = advance(x, z, radius, "shown", time, trading, level, platform);
    if (atOnce) stage = 3;
    else if (stage || whole) stage = Math.min(3, stage + 1);
    picture++;
    const transfers = platform?.transfers, view = platform?.view && { ...platform.view, picture };
    // Overwrite the previous picture in order. Clearing first would discard
    // the array's backing store and grow it again on every street frame.
    let count = 0;
    for (const group of groups()) {
      const tile = group.entry;
      if (stage && group.station?.near(x, z, radius)) {
        // They may come a picture after the walkers.
        if (!group.riders && timeLeft()) group.riders = group.station.create(coat);
        for (const p of group.riders ?? nobody) {
          if (p.attendance >= level || !group.station.sample(p, time)) continue;
          if ((p.ax - x) ** 2 + (p.az - z) ** 2 <= radius * radius)
            actors[count++] = p;
        }
      }
      // Footway endpoints are inside their tile. Include lateral offsets.
      const reach = radius + tileSize / 2 + maxOffset;
      if (
        Math.abs((tile.x + 0.5) * tileSize - x) > reach ||
        Math.abs((tile.y + 0.5) * tileSize - z) > reach
      )
        continue;
      if (group.people && group.shown) count = collectWalkers(
        actors,
        count,
        group.people,
        x,
        z,
        radius,
        time,
        trading,
        level,
        transfers?.used,
        platform?.shelters,
        view,
        0,
        Math.min(group.shown, group.people.length),
        group.rehearsed,
      );
    }
    if (transfers?.released.length)
      count = collectWalkers(
        actors,
        count,
        transfers.released,
        x,
        z,
        radius,
        time,
        trading,
        level,
        transfers.used,
        platform.shelters,
      );
    actors.length = count;
    if (stage > 1) platform?.shelters?.collectSeats(
      actors,
      coat,
      x,
      z,
      radius,
      level,
      platform,
      time,
    );
    if (stage > 2) platform?.company?.collect(actors, coat, x, z, radius, time, level, platform, nearbySidewalks);
    steer(actors, platform?.visitor);
    clearFootprints(actors);
    return actors;
  }
  return { walkers, sample, nearbySidewalks };
}
