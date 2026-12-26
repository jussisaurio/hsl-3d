import { trackPoint } from "../domain/metro-line.js";
import { doorways, levels, long } from "../domain/metro-way.js";
import { props } from "../domain/street-life.js";
import { place, smooth, trace } from "./hall-folk.js";
import { doorsAt, newTraveller, placeKey, standIn } from "./metro-riders.js";
import { footpath, rideLasts, rideStep } from "./footpath.js";
import { strideOf } from "./walk-cycle.js";

// Who gets on and off at the platform of a station, an estimate like everybody
// else down there. Always the same people: they step out of a train, go up to the
// compass level, wait there, come down again and take a later train. In it they stay
// until it is far off in the tunnel. So nobody appears or vanishes before one's eyes.
// Where no way up is built they stay on the platform and take another train.
// They move by what the trains do: v.pace, v.doorsOpen (0 to 1) and v.doorsClosing.
const wayUp = long.lanes.filter(({ way }) => way < 0).map(({ w }) => w), wayDown = long.lanes.find(({ way }) => way > 0).w;
const far = 230, near = 600;
const gate = (i) => (doorways[i][0] + doorways[i][1]) / 2;

// `riders` are those in the train of the visitor, see metro-riders.js.
export function createTravellers(plan, count = 40, riders) {
  const { ends, level: ground, toLocal, toWorld } = plan, middle = (ends.west + ends.east) / 2;
  let people, last = -Infinity, shut = false;
  const list = [], moved = [], here = [0, 0], ahead = [0, 0], step = { u: 0, y: 0, settled: 0 }, seen = new Map(), p0 = [0, 0], p1 = [0, 0];
  // The edge on the side of a train and the way from it into the hall.
  const edgeAt = (side, u) => plan.boards[side].edge(u), inward = (side) => plan.boards[side].inward, facing = (side) => (inward(side) < 0 ? 0 : Math.PI);
  // How deep they stand on the platform, less where houses leave little room.
  const { deep: spread = 0.9 } = plan;
  const spotOn = (side, u, deep) => [u, edgeAt(side, u) + inward(side) * deep];

  // Along the platform, which bends with its rails.
  function strip(side, from, to, deep) {
    const n = Math.max(1, Math.ceil(Math.abs(to - from) / 10));
    return Array.from({ length: n + 1 }, (_, i) => spotOn(side, from + (to - from) * i / n, deep));
  }
  // Every walk is level. Between the two floors they ride.
  function go(p, points, then, now, y = ground) {
    const line = trace(points);
    p.path = footpath({ length: line.length, place: (d, out) => place(line, d, out) }, { height: () => y, speed: p.speed, cycle: strideOf(p) });
    p.doing = "walk"; p.floor = y; p.then = then; p.since = now;
  }
  function wait(p, at, turn, then, until) { p.doing = "wait"; p.at = at; p.turn = turn; p.then = then; p.until = until; }
  function ride(p, w, way, then, now) { p.doing = "ride"; p.w = w; p.way = way; p.then = then; p.since = now; p.until = now + rideLasts(long); }

  const home = (p) => [-51 + 15 * p.look(), 26.5 + 4 * p.look() + (p.look() < 0.5 ? 0 : 15)];
  // From beside a train to the compass level, and from there to the platform.
  function leave(p, from, now) {
    // With the way up shut they stay and take another train.
    if (shut) {
      const [u] = from.at(-1), at = Math.max(ends.west + 12, Math.min(ends.east - 12, u + (p.look() < 0.5 ? -1 : 1) * (4 + 6 * p.look()))), spot = spotOn(p.side, at, Math.min(1.7 + spread, 1.8 + 0.8 * p.look()));
      return go(p, [...from, spot], () => ready(p, spot), now);
    }
    const [i, k] = p.look() < 0.5 ? [0, 0] : [4, 2], w = wayUp[k], out = gate(i), side = p.side;
    // Round the corner of the house, clear of its folded doors.
    const u = from.at(-1)[0], corner = u > -100 ? strip(side, u - 1.5, -101.5, 1.9) : u < -108 ? strip(side, u + 1.5, -107, 1.9) : [];
    go(p, [...from, ...corner, [-103.4, out], [-100.6, out], [-98.2, out], [-96.6, w], [long.to - 0.1, w]], () => ride(p, w, -1, (then) => {
      const at = home(p);
      go(p, [[long.from + 0.1, w], [-59.5, w], [-56, 36], at], (when) => wait(p, at, 6 * p.look(), arrive, when + 15 + 70 * p.look()), then, levels.compass);
    }, p.now), now);
  }
  function arrive(now, p) {
    if (shut) return void (p.until = now + 10);
    go(p, [p.at, [-56, 36], [-59.5, wayDown], [long.from + 0.1, wayDown]], (when) => ride(p, wayDown, 1, (then) => {
      p.side = p.look() < 0.5 ? 0 : 1;
      const out = gate(3), [u, w] = spotOn(p.side, place1(p), 1.7 + 0.9 * p.look()), corner = u > -99 ? strip(p.side, -101.5, u - 1, 1.9) : [];
      go(p, [[long.to - 0.1, wayDown], [-96.6, wayDown], [-98.2, out], [-100.6, out], [-103.4, out], ...corner, [u, w]], () => ready(p, [u, w]), then);
    }, when), now, levels.compass);
  }
  // In a hall with one track there is one edge.
  const sideOf = (i) => plan.lane === undefined ? i % 2 : 1 - plan.lane;
  const place1 = (p) => middle - 34 + 68 * p.look();
  const ready = (p, at) => { wait(p, at, facing(p.side), undefined, Infinity); p.ready = true; p.train = undefined; };

  // Where a place in a train is, here in the hall.
  const spot = {}, handOf = ({ du, side }) => inward(side) * du;
  function inTrain(p, train, out) {
    standIn(train, p.hand ?? handOf(train), p.door, p.k, spot);
    [out[0], out[1]] = toLocal(spot.x, spot.z);
    return out;
  }
  // What each train does, seen from the platform.
  function watch(trains, now) {
    for (const one of seen.values()) one.here = false;
    for (const { v, track, s, own } of trains) {
      if (v.trails) continue;
      const i = plan.spans.findIndex((span) => span.track === track);
      // Trains of the whole line are in the list. Whoever sat in one at its other end
      // would not be here for the train that comes.
      if (i < 0 || Math.abs(s - (plan.spans[i].from + plan.spans[i].to) / 2) > near) continue;
      let one = seen.get(v.id);
      if (!one) seen.set(v.id, one = { id: v.id, side: plan.spans[i].lane ? 0 : 1, places: new Map(), opened: Infinity, before: undefined, fresh: true });
      const span = plan.spans[i], stop = (span.from + span.to) / 2;
      trackPoint(track, s, p0); trackPoint(track, s + 1, p1);
      const a = toLocal(...p0), b = toLocal(...p1);
      one.here = true; one.track = track; one.s = s; one.own = !!own; one.u = a[0]; one.du = b[0] < a[0] ? -1 : 1;
      one.away = Math.abs(s - stop);
      one.coming = one.before !== undefined && one.away < one.before - 1e-3 ? true : one.away > (one.before ?? Infinity) + 1e-3 ? false : one.coming;
      one.before = one.away;
      const open = v.doorsOpen ?? 0;
      // Nobody walks up to a train that does not tell about its doors.
      one.tells = v.doorsOpen !== undefined;
      one.stands = Math.abs(v.pace ?? v.speed ?? 0) < 0.2 && one.away < 40;
      one.open = open > 0.95 && !v.doorsClosing;
      one.opened = open > 0.95 ? Math.min(one.opened, now) : Infinity;
    }
    for (const [id, one] of seen) if (!one.here) seen.delete(id);
  }
  const key = placeKey;
  const onPlatform = (train, door) => { const u = train.u + train.du * doorsAt[door]; return u > ends.west + 2 && u < ends.east - 2; };
  function enter(p, train, door, k, off) {
    p.train = train; p.door = door; p.k = k; p.off = off; p.doing = "aboard"; p.hand = undefined; p.side = train.side; p.ready = false;
    train.places.set(key(door, k), p);
  }
  // Somebody of ours who is away makes room for one who comes, or the other way round.
  let more = 0;
  function swap(gone, p) {
    const i = gone ? people.indexOf(gone) : people.findIndex((one) => one.doing === "away");
    if (p) { if (i >= 0) people[i] = p; else people.push(p); return; }
    const next = people[i] = newTraveller(count + ++more, 2022);
    next.side = sideOf(more); next.floor = ground; next.doing = "away";
  }
  // The train of the visitor has stopped: some of those in it get off here.
  function unload(train) {
    train.polled = true;
    for (const p of riders.list) train.places.set(key(p.door, p.k), { booked: true });
    for (const p of riders.leaving(plan.name, (door) => onPlatform(train, door))) {
      p.side = train.side; p.train = train; p.off = true; p.ready = p.boards = false; p.floor = ground;
      train.places.set(key(p.door, p.k), p);
      swap(undefined, p);
    }
  }
  // Those who are away get on far out in the tunnel, where nobody sees it.
  function fill(train, now) {
    train.filled = true;
    let n = 3 + Math.floor(4 * hash(train.id, now));
    for (const p of people) {
      if (!n) break;
      if (p.doing !== "away") continue;
      const door = Math.floor(p.look() * doorsAt.length), k = train.places.has(key(door, 0)) ? 1 : 0;
      if (train.places.has(key(door, k))) continue;
      enter(p, train, door, k, true);
      n--;
    }
  }
  const hash = (id, now) => { let h = Math.floor(now / 600); for (const c of String(id)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0) / 4294967296; };

  function invite(now) {
    people = Array.from({ length: count }, (_, i) => {
      const p = newTraveller(i, 2022), { look } = p;
      p.side = sideOf(i); p.floor = ground;
      if (i % 10 < 3) p.doing = "away";
      else if (i % 10 < 7 || !plan.way) ready(p, spotOn(p.side, place1(p), 1.7 + spread * look()));
      else { const at = home(p); wait(p, at, 6 * look(), arrive, now + 90 * look()); p.floor = levels.compass; }
      return p;
    });
  }
  // The nearest door that has room, for somebody who waits.
  function choose(p) {
    for (const train of seen.values()) {
      if (train.side !== p.side || !train.stands || !train.tells || train.opened < p.now - 6) continue;
      let best, least = 13;
      for (let door = 0; door < doorsAt.length; door++) {
        if (!onPlatform(train, door)) continue;
        const d = Math.abs(train.u + train.du * doorsAt[door] - p.at[0]);
        for (const k of [0, 1]) if (d < least && !train.places.get(key(door, k))?.booked) { least = d; best = [door, k]; }
      }
      if (!best) continue;
      const [door, k] = best, seat = { booked: true, before: train.places.get(key(door, k)) }, u = train.u + train.du * (doorsAt[door] + (k ? 1.25 : -1.25));
      train.places.set(key(door, k), seat);
      p.ready = false; p.train = train; p.door = door; p.k = k;
      const beside = spotOn(p.side, u, 0.75);
      go(p, [p.at, beside], () => { wait(p, beside, facing(p.side), undefined, Infinity); p.boards = true; }, p.now);
      return;
    }
  }
  function board(p) {
    const { train, door, k } = p;
    if (!train.here || !train.stands || train.opened < p.now - 25) {
      if (train.places.get(key(door, k))?.booked) train.places.delete(key(door, k));
      p.boards = false;
      return ready(p, p.at);
    }
    // First those who get off.
    if (!train.open || p.now - train.opened < 2.6 + 1.1 * k) return;
    for (const one of train.places.values()) if (one.off && one.door === door) return;
    p.hand = undefined;
    const end = inTrain(p, train, [0, 0]);
    p.boards = false;
    go(p, [p.at, spotOn(p.side, train.u + train.du * doorsAt[door], 0.35), end], () => { enter(p, train, door, k, false); p.turn = p.dir; }, p.now);
  }

  return function folk(now, level, trains, noWay = false) {
    list.length = 0;
    shut = noWay || !plan.way;
    // After a jump of the clock, or when one comes back, all is set up anew.
    if (!people || now < last || now > last + 4) { seen.clear(); invite(now); }
    last = now;
    watch(trains, now);
    for (const train of seen.values()) {
      if (train.own && riders) { train.filled = true; if (train.stands && !train.polled) unload(train); }
      if (!train.filled && (train.fresh && train.stands || train.coming && train.away > far - 60)) fill(train, now);
      train.fresh = false;
    }
    for (const p of people) {
      p.now = now;
      // Whoever is in the train of the visitor belongs to it from now on, also those who
      // could not get off.
      if (p.doing === "aboard" && p.train.own && p.train.here && riders && (!p.off || !p.train.stands && p.train.away > 20)) {
        p.train.places.set(key(p.door, p.k), { booked: true });
        moved.push(p);
      } else if (p.doing === "aboard" && (!p.train.here || p.train.away > far && !p.off)) { p.train.places.delete(key(p.door, p.k)); p.doing = "away"; }
      if (p.doing === "away") continue;
      if (p.doing === "aboard" && p.off && p.train.open && now - p.train.opened > 0.3 + 1.1 * p.k && onPlatform(p.train, p.door)) {
        const { train, door } = p, start = inTrain(p, train, [0, 0]), u = train.u + train.du * doorsAt[door];
        train.places.delete(key(door, p.k));
        p.off = false;
        p.hand = undefined;
        leave(p, [start, spotOn(p.side, u, 0.3), spotOn(p.side, u - 0.6, 1.9)], now);
      }
      if (p.ready) choose(p); else if (p.boards) board(p);
      if (p.doing === "wait" && now >= p.until) p.then(now, p);
      else if (p.doing === "ride" && now >= p.until) p.then(now, p);
      else if (p.doing === "walk" && now - p.since >= p.path.lasts) p.then(now, p);
      let u, w, y, du = 0, dw = 1, walk = 0;
      p.feet = undefined;
      p.still = p.doing === "ride" || p.doing === "aboard";
      if (p.doing === "walk") {
        const { length, along, step: tread, place: at, lasts } = p.path, since = now - p.since, d = along(since), from = Math.max(0, Math.min(d, length - 0.3));
        at(d, here); [u, w] = here; at(from, here); at(from + 0.3, ahead);
        du = ahead[0] - here[0]; dw = ahead[1] - here[1];
        y = tread(d, p.feet = p.stepping);
        walk = Math.min(smooth(since / 0.5), smooth((lasts - since) / 0.5)); p.phase = p.feet.phase;
      } else if (p.doing === "ride") {
        rideStep(long, p.way, now - p.since, p.since, step);
        u = step.u; y = step.y; w = p.w + 0.12 * step.settled; du = -p.way; dw = 0;
      } else if (p.doing === "aboard") {
        inTrain(p, p.train, here); [u, w] = here; y = spot.y;
        dw = inward(p.side) * (p.off ? 1 : -1);
      } else {
        [u, w] = p.at; y = p.floor;
        const a = p.turn + 0.3 * Math.sin(now * 0.05 + p.shift);
        du = Math.sin(a); dw = Math.cos(a);
      }
      const l = Math.hypot(du, dw) || 1, [x, z] = toWorld(u, w), [x1, z1] = toWorld(u + du / l, w + dw / l), dir = Math.atan2(x1 - x, z1 - z), dt = Math.min(0.1, now - (p.time ?? now));
      // Nobody turns round at once.
      const turn = p.dir === undefined || !p.shown ? 0 : Math.atan2(Math.sin(dir - p.dir), Math.cos(dir - p.dir)) * Math.exp(-dt * 7);
      p.shown = true;
      p.dir = dir - turn; p.dx = Math.sin(p.dir); p.dz = Math.cos(p.dir);
      p.walk = walk; p.rested = 1 - walk;
      p.prop = p.doing === "wait" && !p.boards ? p.idles : props.none;
      p.vx = p.dx * p.speed * walk; p.vz = p.dz * p.speed * walk;
      p.px = p.ax = x; p.pz = p.az = z; p.y = y; p.ground = 0;
      p.gaze = 0.4 * Math.sin(now * 0.17 + p.shift) * (1 - walk);
      p.dt = 0; p.time = now;
      p.wanted = p.attendance < level;
      list.push(p);
    }
    // Drawn once more from here, so nobody is missing in between.
    for (const p of moved) { swap(p); riders.take(p, p.hand ?? handOf(p.train), plan.name); }
    moved.length = 0;
    return list;
  };
}
