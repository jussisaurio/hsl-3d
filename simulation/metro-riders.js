import { attendance } from "../domain/attendance.js";
import { railHeight, trackPoint } from "../domain/metro-line.js";
import { metro } from "../domain/metro.js";
import { props } from "../domain/street-life.js";
import { coats } from "./hall-folk.js";
import { pedestrian } from "./pedestrian-state.js";
import { newFeet } from "./footpath.js";
import { laneSeed, stream } from "./street-random.js";

// Those who stand in the train that the visitor sits in, an estimate like everybody else
// down there. They belong to the train and not to a hall: they are there from the cut of
// the camera when he gets in, ride along between the stations, and at a hall some of them
// become its travellers (metro-travellers.js) and get off, while others come from there.
// So nobody appears or vanishes before his eyes.
export const doorsAt = metro.cars.flatMap(({ doors }) => doors.map(({ z }) => z));
// Two places at each door, a step inside and out of the way of the leaves.
export const placeAt = (door, k) => [doorsAt[door] + (k ? 0.42 : -0.42), 0.75 + 0.35 * k];
export const placeKey = (door, k) => door * 2 + k;

export function newTraveller(i, seed) {
  const look = stream(laneSeed([i, seed]));
  look();
  const p = pedestrian({ attendance: attendance(i * 7 + 1), locked: true, ground: 0, phase: look(), size: 0.92 + 0.12 * look(), skin: Math.sqrt(look()), hair: look(), choice: look(), coat: coats[Math.floor(look() * coats.length)] });
  p.look = look; p.idles = look() < 0.6 ? props.phone : props.waiting; p.speed = 1.2 + 0.3 * look(); p.stepping = newFeet(); p.shift = 100 * look();
  return p;
}
const a = [0, 0], b = [0, 0];
// Where somebody stands in a train, in the world: `hand` is 1 on the right in the
// direction of travel and -1 on the left. It follows the rails, which bend and climb.
export function standIn({ track, s }, hand, door, k, out) {
  const [along, deep] = placeAt(door, k);
  trackPoint(track, s + along - 0.5, a); trackPoint(track, s + along + 0.5, b);
  const du = b[0] - a[0], dw = b[1] - a[1], off = hand * (metro.width / 2 - deep) / (Math.hypot(du, dw) || 1);
  out.x = (a[0] + b[0]) / 2 - dw * off; out.z = (a[1] + b[1]) / 2 + du * off;
  out.y = railHeight(track, s + along) + 1.05;
  // Towards the middle of the train.
  out.dx = dw * Math.sign(hand); out.dz = -du * Math.sign(hand);
  return out;
}

const crowded = 9;
export function createRiders(count = 5) {
  const list = [], nobody = [], spot = {};
  let id, train, seed = 0, where, aboard = false;
  // `seen` says that the visitor already looks at the train. Then they come in only where
  // he does not look, see staysAboard().
  function begin(v, station, seen) {
    list.length = 0; id = v.id; seed++;
    const taken = new Set();
    for (let i = 0; list.length < count && i < 40; i++) {
      const p = newTraveller(i + 100 * seed, 1982), door = Math.floor(p.look() * doorsAt.length), k = p.look() < 0.5 ? 0 : 1;
      if (taken.has(placeKey(door, k))) continue;
      taken.add(placeKey(door, k));
      Object.assign(p, { doing: "aboard", door, k, hand: p.look() < 0.5 ? 1 : -1, from: station, fresh: true });
      if (seen) p.aboard = false;
      list.push(p);
    }
  }
  return {
    list,
    // Told for every picture: the train of the visitor, or nothing. `find` gives its place.
    follow(v, find, station, seen) {
      aboard = !!v;
      if (!v) return;
      if (v.id !== id) begin(v, station, seen);
      train = v; where = find;
    },
    // Somebody who got on at a hall. Whoever was only made up for his place goes.
    take(p, hand, station) {
      const i = list.findIndex((one) => one.door === p.door && one.k === p.k && one.hand === hand);
      if (i >= 0) list.splice(i, 1);
      Object.assign(p, { doing: "aboard", hand, from: station, train: undefined, off: false, fresh: false, feet: undefined });
      list.push(p);
    },
    // Those who get off at this station: about every second one, and more when it is full.
    leaving(station, reaches) {
      const go = [];
      for (const p of list) if (p.from !== station && reaches(p.door) && (p.look() < 0.55 || list.length - go.length > crowded)) go.push(p);
      for (const p of go) list.splice(list.indexOf(p), 1);
      return go;
    },
    people(eye, time, level) {
      const place = train && where(train);
      if (!place) return nobody;
      // Whoever has got off still sees them through the doors, until the train is far away.
      if (!aboard && Math.hypot(train.x - eye.x, train.z - eye.z) > 230) { list.length = 0; id = train = undefined; return nobody; }
      for (const p of list) {
        standIn(place, p.hand, p.door, p.k, spot);
        const sway = 0.25 * Math.sin(time * 0.05 + p.shift), dir = Math.atan2(spot.dx, spot.dz) + sway, dt = Math.min(0.1, Math.max(0, time - (p.time ?? time)));
        const turn = p.dir === undefined ? 0 : Math.atan2(Math.sin(dir - p.dir), Math.cos(dir - p.dir)) * Math.exp(-dt * 7);
        p.dir = dir - turn; p.dx = Math.sin(p.dir); p.dz = Math.cos(p.dir);
        p.px = p.ax = spot.x; p.pz = p.az = spot.z; p.y = spot.y; p.ground = 0;
        p.walk = p.vx = p.vz = p.dt = 0; p.rested = 1; p.prop = p.idles; p.shown = p.still = true;
        p.gaze = 0.4 * Math.sin(time * 0.17 + p.shift);
        p.time = time; p.wanted = p.attendance < level;
      }
      return list;
    },
  };
}
