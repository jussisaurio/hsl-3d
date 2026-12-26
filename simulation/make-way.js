import { indoorCeiling, indoorFloor } from "../domain/indoors.js";
import { footprintBlocked } from "../domain/footprints.js";
import { shelterLayout } from "../domain/shelter.js";
import { insideShelter } from "../domain/street-stop.js";
import { strideOf } from "./walk-cycle.js";

// Those who follow the clock on a fixed way, or stand, make room for the visitor on foot
// and for each other near him. Where they belong never changes: each has a small offset
// from there, which grows in good time and fades to nothing. So nobody beyond `sees`
// knows of it. Walkers of the street do the same by themselves, see steer().
// On an escalator, on stairs and in a train they keep their place and only look.
const sees = 6.6;
// Metres between two middles while they pass: a visitor sees wider than he is.
const room = { visitor: 0.95, other: 0.66 }, touch = { visitor: 0.72, other: 0.5 };
const smooth = (t) => { const u = t < 0 ? 0 : t > 1 ? 1 : t; return u * u * (3 - 2 * u); };
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const turned = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export function createMakeWay() {
  const states = new Map(), near = [], out = [0, 0], whole = [0, 0];
  let last = NaN, vx = 0, vz = 0;

  // How far to go, in metres, so that somebody at r from the other, moving at w against
  // him, clears him by `need`: `out` for now and `whole` for the moment when they meet. Both sides of a pair find their own right this way.
  function dodge(rx, rz, wx, wz, need, close, side) {
    const speed = Math.hypot(wx, wz), moves = smooth((speed - 0.15) / 0.25), d = Math.hypot(rx, rz);
    out[0] = out[1] = whole[0] = whole[1] = 0;
    if (moves > 0) {
      const ex = wx / speed, ez = wz / speed, ahead = -(rx * ex + rz * ez), beside = rz * ex - rx * ez, from = clamp(1.5 + 1.6 * speed, 3, 6);
      const time = smooth((from - ahead) / (from - 1.2)) * smooth((ahead + 4) / 3.4);
      if (time > 0 && Math.abs(beside) < need) {
        side ||= beside > -0.2 ? 1 : -1;
        const shift = side * need - beside;
        whole[0] = -ez * shift; whole[1] = ex * shift;
        out[0] = whole[0] * time * moves; out[1] = whole[1] * time * moves;
      }
    }
    // Whoever stands too close is pushed straight away.
    if (d < close && moves < 1) {
      const push = (close - d) * (1 - moves);
      out[0] += d > 0.01 ? rx / d * push : push; out[1] += d > 0.01 ? rz / d * push : 0;
    }
    return side;
  }
  // Room for somebody at a place: the same floor, no wall, and in the street no furniture.
  function free(p, x, z) {
    if (p.watch) {
      // Not off the kerb, along which the poles stand.
      const { row, c, s } = p.watch;
      if ((z - row.z) * c - (x - row.x) * s < 0 || insideShelter(row, x, z, shelterLayout.transfer)) return false;
    }
    if (p.watch || p.ground === 1) return !footprintBlocked(x, z, 0.24);
    return Math.abs(indoorFloor(x, z, p.y + 1.6) - p.y) < 0.12 && indoorCeiling(x, z, p.y + 1.7) >= p.y + 1.69;
  }
  // The part of an offset for which there is room.
  function share(p, x, z) {
    if (free(p, p.ax + x, p.az + z)) return 1;
    if (!free(p, p.ax, p.az)) return 0;
    let a = 0, b = 1;
    for (let i = 0; i < 5; i++) { const m = (a + b) / 2; if (free(p, p.ax + m * x, p.az + m * z)) a = m; else b = m; }
    return a;
  }
  function part(p, s, x, z) {
    if (s.still || !free(p, p.ax + s.x + x, p.az + s.z + z)) return;
    s.x += x; s.z += z; s.dx += x; s.dz += z;
  }
  const fresh = () => ({ x: 0, z: 0, dx: 0, dz: 0, tx: 0, tz: 0, side: 0, turn: 0, look: 0, noticed: undefined, step: 0, phase: -1, still: false, stands: false, weight: 0, picture: 0 });
  let picture = 0;

  // `lists` hold those who are drawn, each at the place where the clock puts him.
  return function makeWay(lists, visitor, time) {
    const dt = time - last;
    last = time;
    if (!visitor || !(dt >= 0 && dt < 0.25)) { for (const p of states.keys()) p.lean = 0; states.clear(); vx = vz = 0; if (!visitor) return; }
    const passed = dt >= 0 && dt < 0.25 ? dt : 0, settle = 1 - Math.exp(-passed * 5);
    vx += (visitor.vx - vx) * settle; vz += (visitor.vz - vz) * settle;
    near.length = 0;
    picture++;
    for (const list of lists) if (list) for (const p of list) {
      if (!p.locked || p.seated || p.seller || p.riding || p.route || p.ride || p.crosses) continue;
      const dx = p.ax - visitor.px, dz = p.az - visitor.pz, d = dx * dx + dz * dz;
      let s = states.get(p);
      if (d > sees * sees && !s) continue;
      // People at stops stand in the street, all others say how high they are.
      const above = !p.watch && p.ground !== 1 && Math.abs(p.y - visitor.y) > 1.2;
      if (above && !s || !p.watch && p.ground === undefined) continue;
      if (!s) states.set(p, s = fresh());
      s.picture = picture;
      s.weight = above ? 0 : smooth((sees - Math.sqrt(d)) / 1.1);
      s.still = !!p.still || p.boards || p.feet?.bend > 0.01;
      s.stands = !(p.vx * p.vx + p.vz * p.vz > 0.04);
      s.tx = s.tz = 0;
      if (!s.still && s.weight > 0) {
        const wx = p.vx - vx, wz = p.vz - vz;
        const side = dodge(dx, dz, wx, wz, room.visitor, touch.visitor, s.side);
        // Once chosen a side stays, unless a wall is there and not on the other.
        s.side = whole[0] || whole[1] ? side : 0;
        if (s.side && !free(p, p.ax + whole[0], p.az + whole[1])) {
          dodge(dx, dz, wx, wz, room.visitor, touch.visitor, -side);
          if (free(p, p.ax + whole[0], p.az + whole[1])) s.side = -side;
          else dodge(dx, dz, wx, wz, room.visitor, touch.visitor, side);
        }
        s.tx = out[0]; s.tz = out[1];
      }
      near.push(p);
    }
    for (const [p, s] of states) if (s.picture !== picture) states.delete(p);
    // Those near him do not walk through each other either. Who stands lets the other go round.
    for (let i = 0; i < near.length; i++) for (let j = 0; j < i; j++) {
      const a = near[i], b = near[j];
      if (a.watch || b.watch || Math.abs(a.y - b.y) > 0.5) continue;
      const s = states.get(a), q = states.get(b), rx = a.ax + s.tx - b.ax - q.tx, rz = a.az + s.tz - b.az - q.tz;
      if (rx * rx + rz * rz > 36) continue;
      const weight = Math.max(s.weight, q.weight);
      if (!weight || s.still && q.still) continue;
      const own = s.still || s.stands && !q.stands && !q.still ? 0 : q.still || q.stands && !s.stands ? 1 : 0.5;
      dodge(rx, rz, a.vx - b.vx, a.vz - b.vz, room.other, touch.other, 0);
      s.tx += out[0] * weight * own; s.tz += out[1] * weight * own;
      q.tx -= out[0] * weight * (1 - own); q.tz -= out[1] * weight * (1 - own);
    }
    const pace = 1.3 + 0.4 * Math.hypot(vx, vz);
    for (const p of near) {
      const s = states.get(p), far = Math.hypot(s.tx, s.tz), most = far > 1.1 ? 1.1 / far : 1;
      const k = far > 0.002 ? most * share(p, s.tx, s.tz) : 0;
      let x = (s.tx * k - s.x) * (1 - Math.exp(-7 * passed)), z = (s.tz * k - s.z) * (1 - Math.exp(-7 * passed));
      const step = Math.hypot(x, z), least = step > pace * passed ? pace * passed / step : 1;
      x *= least; z *= least;
      s.x += x; s.z += z;
      if (!far && Math.hypot(s.x, s.z) < 0.004) s.x = s.z = 0;
      s.dx = x; s.dz = z;
    }
    // In a narrow place both of these can lead to one spot. Then they part slowly.
    for (let i = 0; i < near.length; i++) for (let j = 0; j < i; j++) {
      const a = near[i], b = near[j], s = states.get(a), q = states.get(b), rx = a.ax + s.x - b.ax - q.x, rz = a.az + s.z - b.az - q.z, d = Math.hypot(rx, rz);
      if (d >= touch.other || d < 0.01 || a.watch || b.watch || Math.abs(a.y - b.y) > 0.5 || !(s.weight || q.weight)) continue;
      const push = Math.min(touch.other - d, 1.5 * passed) / d;
      part(a, s, rx * push, rz * push); part(b, q, -rx * push, -rz * push);
    }
    for (const p of near) {
      const s = states.get(p);
      // Nobody is walked through, however fast one comes.
      if (!s.still && s.weight) {
        const dx = p.ax + s.x - visitor.px, dz = p.az + s.z - visitor.pz, d = Math.hypot(dx, dz);
        if (d < 0.55 && d > 0.01) {
          const a = dx / d * (0.55 - d), b = dz / d * (0.55 - d);
          part(p, s, a, b);
        }
      }
      const { dx: x, dz: z } = s, moved = passed && Math.hypot(x, z) / passed;
      p.px = p.ax + s.x; p.pz = p.az + s.z;
      // Walkers turn to where they go. Who stands takes small steps.
      const bend = s.stands || !passed ? 0 : clamp(turned(Math.atan2(p.vx + x / passed, p.vz + z / passed) - Math.atan2(p.vx, p.vz)), -0.5, 0.5);
      s.turn += (bend - s.turn) * (1 - Math.exp(-7 * passed));
      p.lean = s.turn;
      if (s.stands && !s.still) {
        const goal = 0.5 * smooth(moved / 0.5);
        s.step += (goal - s.step) * (1 - Math.exp(-9 * passed));
        if (s.step > 0.02) {
          s.phase = ((s.phase < 0 ? p.phase : s.phase) + (0.4 * s.step + moved / strideOf(p)) * passed * 2) % 1;
          p.phase = s.phase; p.walk = Math.max(p.walk, s.step); p.rested = Math.min(p.rested, 1 - 2 * s.step);
        }
      }
      look(p, s, visitor, time, passed);
      if (!s.weight && !s.x && !s.z && s.look < 0.01 && Math.abs(s.turn) < 0.01) { p.lean = 0; states.delete(p); }
    }
  };
  // A look of a second or two at who comes, not a stare.
  function look(p, s, visitor, time, passed) {
    // About two seconds before they meet.
    const near = Math.hypot(visitor.px - p.px, visitor.pz - p.pz) < 1.2 + 1.8 * Math.hypot(p.vx - vx, p.vz - vz);
    if (s.weight > 0 && near) s.noticed ??= time;
    const angle = turned(p.dir + p.lean - Math.atan2(visitor.px - p.px, visitor.pz - p.pz));
    const goal = s.weight > 0 && s.noticed !== undefined && time - s.noticed < 1.6 + 1.4 * p.hair && Math.abs(angle) < 1.8 ? 1 : 0;
    s.look += (goal - s.look) * (1 - Math.exp(-5 * passed));
    if (s.look > 0.01) p.gaze += (clamp(angle, -1.1, 1.1) - p.gaze) * s.look;
  }
}
