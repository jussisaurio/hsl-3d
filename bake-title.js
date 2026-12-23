// Draw the tram network of the title card in index.html. The lines use the
// projection of the first camera frame, in thousandths of the screen height
// from the centre of the screen. Three sheets share the lines, so that each
// can be uncovered from its own side. Run after changing firstShot or routes.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { project } from "./domain/grid.js";
import { homeView } from "./domain/home-view.js";
import { mapSpan } from "./domain/projection.js";
import { firstShot } from "./application/opening-shot.js";

const { distance, elevation, yaw } = firstShot;
const [sy, cy, se, ce] = [Math.sin(yaw), Math.cos(yaw), Math.sin(elevation), Math.cos(elevation)];
function screen([lat, lon]) {
  const [px, pz] = project(lat, lon);
  const x = px - homeView.x, z = pz - homeView.z;
  const right = x * cy - z * sy, back = x * sy + z * cy;
  const depth = distance - back * ce, up = -back * se;
  if (depth < 120) return;
  return [(1000 * right) / depth / mapSpan, (-1000 * up) / depth / mapSpan];
}
// Double Douglas-Peucker tolerance costs little at this line weight.
function simplify(line, tolerance = 1.6) {
  if (line.length < 3) return line;
  const [a, b] = [line[0], line.at(-1)];
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  let far = 0, at;
  line.forEach((p, i) => {
    const d = Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / length;
    if (i && i < line.length - 1 && d > far) [far, at] = [d, i];
  });
  if (far < tolerance) return [a, b];
  return [...simplify(line.slice(0, at + 1)), ...simplify(line.slice(at)).slice(1)];
}
const drawn = [], paths = [], reach = 16;
const taken = (p) => drawn.some((q) => Math.hypot(p[0] - q[0], (p[1] - q[1]) * 1.6) < 5);
const files = readdirSync("public/routes").filter((f) => /^tram\d+\.json$/.test(f))
  .sort((a, b) => parseInt(a.slice(4)) - parseInt(b.slice(4)));
for (const file of files) {
  const [{ line }] = JSON.parse(readFileSync("public/routes/" + file));
  const samples = [];
  let previous;
  for (const place of line) {
    const next = screen(place);
    const from = previous;
    previous = next;
    if (!from || !next) { samples.push(undefined); continue; }
    const steps = Math.ceil(Math.hypot(next[0] - from[0], next[1] - from[1]) / 4) || 1;
    for (let i = 1; i <= steps; i++) {
      const p = [0, 1].map((k) => from[k] + ((next[k] - from[k]) * i) / steps);
      samples.push(Math.abs(p[0]) < 960 && p[1] > -330 && p[1] < 540 ? p : undefined);
    }
  }
  // Share track with the lines already drawn, but keep every junction
  // closed: a run reaches a little way into the track it leaves.
  const fresh = samples.map((p) => p && !taken(p));
  const runs = [];
  let run;
  samples.forEach((p, i) => {
    if (!p || !fresh.slice(Math.max(0, i - reach), i + reach + 1).some(Boolean)) return (run = undefined);
    if (!run) runs.push((run = []));
    run.push(p);
  });
  drawn.push(...samples.filter((p, i) => fresh[i]));
  const d = runs.filter((r) => r.length > 2 * reach + 4).map((r) => simplify(r)
    .map((p) => p.map(Math.round))
    .map((p, i, all) => (i ? "l" + (p[0] - all[i - 1][0]) + " " + (p[1] - all[i - 1][1]) : "M" + p.join(" ")))
    .join("").replaceAll(" -", "-")).join("");
  if (d) paths.push(`<path d="${d}"/>`);
}
const sheets = [0, 1, 2].map((k) => '<s><s><svg viewBox="-960 -500 1920 1000" fill="none">' +
  paths.filter((_, i) => i % 3 === k).join("") + "</svg></s></s>").join("");
const page = readFileSync("index.html", "utf8");
const marks = /(<!-- network -->)[^]*?(<!-- \/network -->)/;
if (!marks.test(page)) throw Error("Missing network markers");
writeFileSync("index.html", page.replace(marks, (_, a, b) => a + sheets + b));
console.log(paths.length, "lines,", paths.join("").length, "characters");
