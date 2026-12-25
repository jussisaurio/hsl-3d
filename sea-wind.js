import { Vector4 } from "three";

// Where the wind blows to, the slopes of the waves it raises and their height,
// both against the breeze the sea was tuned in. The way is x and z.
export const seaWind = { value: new Vector4() };
// Without an observation: that breeze, along with the clouds of a quiet day.
const usual = [0.905, -0.426, 5.2];
let goal = usual, way = usual, speed = usual[2], last;
function publish() {
  // Cox and Munk: the slopes grow with the wind and never quite vanish.
  seaWind.value.set(way[0], way[1], (0.003 + 0.00512 * speed) / 0.0296, Math.sqrt(speed / usual[2]));
}
publish();
// A reading in the terms of the station: degrees it comes from, metres a second.
export function blowSea({ wd_10min: from, ws_10min: force } = {}) {
  if (!Number.isFinite(force)) { goal = usual; return; }
  const a = from * Math.PI / 180, turned = Number.isFinite(from) && force > 0;
  goal = [...turned ? [-Math.sin(a), Math.cos(a)] : way.slice(0, 2), Math.min(18, Math.max(0, force))];
}
// The waves are laid out along the wind, so a new direction would swing the
// whole sea around. It falls calm first instead. True once a change is over.
export function easeWind(now) {
  const dt = last === undefined ? Infinity : Math.min(0.1, Math.max(0, now - last));
  last = now;
  if (way === goal && speed === goal[2]) return false;
  const turns = way[0] * goal[0] + way[1] * goal[1] < 0.985, aim = turns ? 0 : goal[2];
  speed += Math.min(Math.abs(aim - speed), 1.6 * dt) * Math.sign(aim - speed);
  if (dt === Infinity) speed = goal[2];
  if (!turns || !speed || dt === Infinity) {
    if (turns) way = goal;
    else if (speed === goal[2]) goal = way = [way[0], way[1], speed];
  }
  publish();
  return way === goal && speed === goal[2];
}
