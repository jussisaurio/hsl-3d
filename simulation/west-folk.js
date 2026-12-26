import { toWorld } from "../domain/great-hall.js";
import { levels } from "../domain/metro-way.js";
import { cells, westExits } from "../domain/west-passage.js";
import { rounds } from "./rounds.js";

// People in the passage to Sokos and Forum, an estimate like everybody else. They come in by
// exits S and F, wait at the fork or in the west of the station, and go out again by S or F.
// Nobody uses the doors at both ends, which are shut. Everybody keeps to the right.
//
// A point is [u, w, most]: `most` metres is as far to the right of it as there is room for.
const [[S, atS], [F, atF]] = westExits, inS = (x, z, most = 0) => [...atS.spot(x, z), most], inF = (x, z, most = 0) => [...atF.spot(x, z), most];
const { stair: upS } = S.wells[0].own, { stair: upF } = F.wells[0].own, middle = (upS.north + upS.south) / 2;
const doorS = [inS(upS.from + 1.3, middle - 2.4), inS(upS.from + 1.3, middle - 0.4), inS(upS.from + 0.7, middle, 0.3), inS(upS.to - 1, middle, 0.3)];
const doorF = [inF(upF.from + 2.9, 0), inF(upF.from + 1.4, 0, 0.3), inF(upF.to - 1.2, 0, 0.45)];
const middleFork = [-143.9, 44.4, 0.3], trunk = [[-143.6, 44.2, 0.7], [-131.9, 35.2, 0.8], [-93, 35.4, 0.7], [-88, 35.4, 0.7], [-70.6, 35.2, 0.4]];
const hallS = inS(-2.2, -1.9, 0.5), toFork = [[-148.6, 50.9, 0.7]];
const toF = [[-159.9, 58, 0.6], [-171.1, 89.6, 0.5], [-176.7, 89.4, 0.45]];
// The way from S and from F to the fork, and past the fork from S to F.
const fromS = [...doorS, hallS, ...toFork], fromF = [...doorF, ...[...toF].reverse(), inS(0.9, 0, 0.5), inS(-1.6, -0.6, 0.5), ...toFork];
// Whoever waits at the fork stands in the mouth of the way to Sokos, beside those who walk.
const spots = [[2.7, 1.1], [2.8, -1.1], [3.7, 1], [3.9, -1]].map(([s, r]) => [-143.6 - 0.736 * s + 0.677 * r, 44.2 - 0.677 * s - 0.736 * r]);
const back = (line) => [...line].reverse();

// The rounding of simulation/hall-folk.js takes a quarter of every stretch, so a long one gets
// a point near either end, and nobody cuts a corner through the wall.
const firm = (line, near = 1) => line.flatMap((p, i) => {
  const q = line[i + 1], l = q ? Math.hypot(q[0] - p[0], q[1] - p[1]) : 0, at = (s) => [p[0] + (q[0] - p[0]) * s / l, p[1] + (q[1] - p[1]) * s / l];
  return l > 3 * near ? [p, at(near), at(l - near)] : [p];
});
function keepRight(line, share) {
  return firm(line.map(([u, w, most = 0], i) => {
    const [a, b] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]], one = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
    const d = i ? one(a, line[i]) : one(line[i], b), e = i < line.length - 1 ? one(line[i], b) : d, far = most * share / Math.max(0.5, 1 + d[0] * e[0] + d[1] * e[1]);
    return [u - (d[1] + e[1]) * far, w + (d[0] + e[0]) * far];
  }));
}
function round(i, look) {
  const share = 0.4 + 0.6 * look(), fork = spots[(i >> 2) * 2 + i % 2], n = i - ((i + 1) >> 2), home = [-69.2, n < 3 ? 28.5 + 1.7 * n : 33.4 + 1.7 * n], walk = (...line) => ({ walk: keepRight(line, share) });
  const atHome = { wait: 15 + 45 * look(), at: home, turn: -Math.PI / 2 }, atFork = { wait: 25 + 50 * look(), at: fork, turn: 0.83 + 0.8 * (look() - 0.5) }, away = { away: 4 + 25 * look() };
  if (i % 4 < 2) { const way = i % 4 ? fromF : fromS; return [away, walk(...way, ...trunk, home), atHome, walk(home, ...back(trunk), ...back(way))]; }
  if (i % 4 === 2) return [away, walk(...fromS, middleFork, fork), atFork, walk(fork, middleFork, ...back(fromF))];
  return [atHome, walk(home, ...back(trunk), fork), atFork, walk(fork, ...trunk, home)];
}
const flights = [[upS, atS], [upF, atF]].map(([{ to, from, low, high, steps, north, south }, frame]) => ({ frame, north, south, flight: { p: to, q: from, low, high, count: steps, first: 0 } }));
function onStairs(p) {
  for (const { frame, flight, north, south } of flights) { const [a, z] = frame.inside(p); if (z > north && z < south && a > flight.p - 1.2 && a < flight.q + 1.2) return { flight, a }; }
}
const holds = ({ points }, [u, w]) => points.every(([a, b], i) => { const [c, d] = points[(i + 1) % points.length]; return (c - a) * (w - b) - (d - b) * (u - a) >= -0.001; });
function height(p) {
  const cell = cells.find((one) => holds(one, p));
  if (cell) return cell.floor(...p);
  for (const { frame, flight, north, south } of flights) { const [a, z] = frame.inside(p); if (a > -0.6 && a < flight.q + 5 && z > north - 3 && z < south + 0.3) return a < (flight.p + flight.q) / 2 ? flight.low : flight.high; }
  return levels.deck;
}
export const westFolk = () => rounds({ count: 8, seed: 1987, legs: round, toWorld, find: onStairs, height });
