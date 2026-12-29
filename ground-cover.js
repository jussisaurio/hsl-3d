import { cover, coverScale, coverSide, tones } from "./domain/paving-layers.js";
import { roadWidths } from "./domain/street-strips.js";
import { soil as soils, soilSide, unpackSoil } from "./domain/soil.js";
import { plot } from "./domain/plots.js";
import { tileSize } from "./domain/grid.js";

// The outer pixels lie on the edges of the tile, so two tiles share them and a
// line crosses from one to the other without a step.
const n = coverSide, metre = coverScale;
const colour = (kind) =>
  `rgb(${kind & 1 ? 255 : 0},${kind & 2 ? 255 : 0},${kind & 4 ? 255 : 0})`;
const land = {
  cemetery: cover.grass,
  pitch: cover.gravel,
  playground: cover.gravel,
  railway: cover.ballast,
};
// Fans suit an open square. A narrow pedestrian street has straight courses.
const openSquare = 900;
function area(rings) {
  let sum = 0;
  for (const ring of rings)
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length];
      sum += a.x * b.y - b.x * a.y;
    }
  return Math.abs(sum) / 2;
}
function sheet() {
  const c = new OffscreenCanvas(n, n).getContext("2d", { willReadFrequently: true });
  c.fillRect(0, 0, n, n);
  c.setTransform(metre, 0, 0, metre, 0.5, 0.5);
  c.lineJoin = c.lineCap = "round";
  return c;
}
// Lines are painted with round ends, which close the joint to the next line.
// Where a road simply stops, the round end would stick out of its asphalt.
// Such a line is cut back, so that its end lies where the road does.
function cutBack(ring, k, reach, stops) {
  const line = ring.map(({ x, y }) => ({ x: x * k, y: y * k }));
  for (const end of [0, -1]) {
    if (!stops(ring.at(end))) continue;
    for (let left = reach; line.length > 1;) {
      const a = line.at(end), b = line.at(end ? -2 : 1), d = Math.hypot(b.x - a.x, b.y - a.y);
      if (d > left) { a.x += (b.x - a.x) * left / d; a.y += (b.y - a.y) * left / d; break; }
      // A road shorter than it is wide keeps its last metre.
      if (line.length === 2) { a.x = b.x + (a.x - b.x) * 0.1; a.y = b.y + (a.y - b.y) * 0.1; break; }
      line.splice(end, 1);
      left -= d;
    }
  }
  return line;
}
// How far ballast goes on under a deck, and the widest gap between tracks and
// the ends of tracks that it fills.
const underDeck = 14, trackGap = 5;

// What the plan of a tile tells apart, one colour channel each.
const built = 0xff, mapped = 0xff00, street = 0xff0000;

// Metres to the nearest pixel with one of the bits, in two sweeps over a
// field with a border of one.
function distances(plan, bits) {
  const w = n + 2, d = new Float32Array(w * w).fill(1e3), side = 1 / metre, slant = side * Math.SQRT2;
  for (let y = 0; y < n; y++)
    for (let x = 0, i = y * n, k = (y + 1) * w + 1; x < n; x++, i++, k++)
      if (plan[i] & bits) d[k] = 0;
  for (const step of [1, -1])
    for (let y = 0; y < n; y++)
      for (let x = 0, k = step > 0 ? (y + 1) * w + 1 : (n - y) * w + n; x < n; x++, k += step) {
        let v = d[k];
        if (!v) continue;
        const row = k - step * w;
        if (d[k - step] + side < v) v = d[k - step] + side;
        if (d[row] + side < v) v = d[row] + side;
        if (d[row - step] + slant < v) v = d[row - step] + slant;
        if (d[row + step] + slant < v) v = d[row + step] + slant;
        d[k] = v;
      }
  return (i) => d[i + n + 3 + 2 * ((i / n) | 0)];
}

// The photographs know where the map is silent. Their cells are wider than a
// pixel, so the kind with the most weight around a pixel wins, which draws
// rounded edges.
function shownKind(cells) {
  const scale = soilSide / (n - 1), votes = new Float64Array(4);
  // Both axes use the same grid. Adjacent pixels usually see four equal votes.
  const grid = Float64Array.from({ length: n }, (_, i) => Math.min(soilSide - 1.001, Math.max(0, i * scale - 0.5)));
  return (i) => {
    const x = grid[i % n], y = grid[(i / n) | 0];
    const u = x | 0, v = y | 0, a = x - u, b = y - v, at = v * soilSide + u;
    const first = cells[at];
    if (first === cells[at + 1] && first === cells[at + soilSide] && first === cells[at + soilSide + 1]) return first;
    votes[0] = votes[1] = votes[2] = votes[3] = 0;
    votes[cells[at]] += (1 - a) * (1 - b); votes[cells[at + 1]] += a * (1 - b);
    votes[cells[at + soilSide]] += (1 - a) * b; votes[cells[at + soilSide + 1]] += a * b;
    let best = 0;
    for (let k = 1; k < 4; k++) if (votes[k] > votes[best]) best = k;
    return best;
  };
}

// The map is silent about courtyards and the ground between a pavement and
// its houses. Lawns and sand lie where the photographs show them. Elsewhere
// pavements run up to the walls, and a yard closed in by houses gets one of the
// usual surfaces, larger ones with a lawn in the middle if no photograph tells.
const sliver = 3.2;
// A survey of the plots (domain/plots.js) knows each pixel and needs no guess.
// Hard ground along a pavement is the rest of that pavement, up to a sliver.
// What is left behind it is a yard only if it is as large as one.
const smallYard = 200;
function yardsBehind(hard) {
  const yard = new Uint8Array(n * n), stack = [];
  for (let i = 0; i < yard.length; i++) {
    if (yard[i] || !hard(i)) continue;
    const part = [i];
    yard[i] = 1;
    stack.push(i);
    while (stack.length) {
      const k = stack.pop(), x = k % n;
      for (let e = 0; e < 4; e++) {
        const j = e === 0 ? (x ? k - 1 : k) : e === 1 ? (x < n - 1 ? k + 1 : k) : e === 2 ? k - n : k + n;
        if (j >= 0 && j < yard.length && !yard[j] && hard(j)) { yard[j] = 1; stack.push(j); part.push(j); }
      }
    }
    if (part.length < smallYard * metre ** 2) for (const k of part) yard[k] = 2;
  }
  return yard;
}
const surveyed = { [plot.green]: cover.grass, [plot.hard]: cover.yard, [plot.gravel]: cover.gravel, [plot.rock]: cover.rock, [plot.parking]: cover.yard };
const freeAt = (plan, i) => !(plan[i] & (mapped | street | built));

// On surveyed plots only distance to a street matters. No lawn estimates,
// distances to walls or searches for unmapped courtyards are needed.
function surveyedGaps(plan, plots) {
  const kinds = new Uint8Array(n * n), toStreet = distances(plan, street);
  const yard = yardsBehind((i) => freeAt(plan, i) && (plots[i] === plot.hard || plots[i] === plot.parking) && toStreet(i) >= sliver);
  for (let i = 0; i < kinds.length; i++) {
    if (plan[i] & mapped) continue;
    if (plan[i] & street) kinds[i] = cover.slabs;
    else if (!(plan[i] & built))
      kinds[i] = plots[i] === plot.hard && yard[i] !== 1 && toStreet(i) < 2 * sliver ? cover.slabs : surveyed[plots[i]];
  }
  return kinds;
}

function estimatedGaps(plan, shown) {
  const kinds = new Uint8Array(n * n), seen = new Uint8Array(n * n);
  const toWall = distances(plan, built), toStreet = distances(plan, street);
  // A photographed strip of hard ground a few metres wide beside a pavement is a
  // parked car, a crown or the raster. The pavement keeps its straight edge there.
  const surface = new Uint8Array(n * n), lawn = new Uint8Array(n * n);
  for (let i = 0; i < lawn.length; i++) {
    if (!(plan[i] & (mapped | street))) surface[i] = shown(i);
    if (freeAt(plan, i) ? surface[i] === soils.lawn : plan[i] & street) lawn[i] = 1;
  }
  const toEdge = distances(lawn, 1), core = new Uint8Array(n * n);
  for (let i = 0; i < core.length; i++) if (toEdge(i) > sliver) core[i] = 1;
  const toCore = distances(core, 1);
  for (let i = 0; i < lawn.length; i++) lawn[i] = freeAt(plan, i) && lawn[i] ? 1 : 0;
  const toLawn = distances(lawn, 1);
  const green = (i) => lawn[i] || toCore(i) > sliver + 0.8 && toLawn(i) < 2 * sliver;
  const stack = new Int32Array(n * n), region = new Int32Array(n * n);
  for (let i = 0; i < kinds.length; i++)
    if (plan[i] & (mapped | street)) {
      seen[i] = 1;
      // Under the soft outer edge of a pavement.
      if (!(plan[i] & mapped)) kinds[i] = cover.slabs;
    }
    else if (freeAt(plan, i) && green(i) || surface[i] === soils.lawn) seen[i] = 1, kinds[i] = cover.grass;
    else if (toWall(i) + toStreet(i) < 14) seen[i] = 1, kinds[i] = cover.slabs;
    // Pale paving in the sun looks like sand, so a pavement comes first.
    else if (surface[i] === soils.sand) seen[i] = 1, kinds[i] = cover.gravel;
    else if (surface[i] === soils.setts) seen[i] = 1, kinds[i] = cover.rows;
    else if (plan[i] & built) seen[i] = 1;
  for (let i = 0; i < seen.length; i++) {
    if (seen[i]) continue;
    let top = 0, size = 0, open = false, walls = 0, edge = 0, setts = 0;
    stack[top++] = i;
    seen[i] = 2;
    while (top) {
      const k = stack[--top], x = k % n;
      region[size++] = k;
      if (!x || x === n - 1 || k < n || k >= n * (n - 1)) { open = true; continue; }
      for (let e = 0; e < 4; e++) {
        const j = e === 0 ? k - 1 : e === 1 ? k + 1 : e === 2 ? k - n : k + n;
        if (!seen[j]) seen[j] = 2, stack[top++] = j;
        else if (seen[j] === 1) {
          edge++;
          if (plan[j] & built) walls++;
          else if (kinds[j] === cover.rows) setts++;
        }
      }
    }
    const metres2 = size / metre ** 2;
    // Asphalt laid through old paving, such as a lane on a quay, stays asphalt.
    if (setts > 0.5 * edge) continue;
    // Slivers and strips along a pavement belong to it.
    if (walls < 0.5 * edge && (metres2 < 700 || size < 4.5 * edge)) {
      for (let j = 0; j < size; j++) kinds[region[j]] = cover.slabs;
      continue;
    }
    if (open || metres2 > 5200 || walls < 1.2 * Math.sqrt(size)) continue;
    const pick = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    const kind = pick < 0.34 ? cover.yard : pick < 0.62 ? cover.slabs : pick < 0.82 ? cover.gravel : cover.rows;
    const lawn = metres2 > 420 && (pick * 7) % 1 < 0.62 && surface[i] === soils.unseen;
    for (let j = 0; j < size; j++) kinds[region[j]] = lawn && toWall(region[j]) > 4.6 ? cover.grass : kind;
  }
  return kinds;
}

function extendEdges(plan, kinds) {
  // Under the soft edge of whatever is drawn on top, the ground beside it goes
  // on. The line then cuts a pixel as it should, and not in steps.
  // Mark the pass that reached a pixel. Its neighbours can borrow its
  // surface on the next pass, independent of the order of the scan.
  const laid = new Uint8Array(n * n);
  for (let i = 0; i < laid.length; i++) if (freeAt(plan, i)) laid[i] = 1;
  for (let pass = 1; pass <= 2; pass++) {
    pixels: for (let i = 0; i < laid.length; i++) {
      if (laid[i] || !(plan[i] & (mapped | street))) continue;
      const x = i % n;
      for (let y = Math.max(0, i - n - x); y <= Math.min(n * (n - 1), i + n - x); y += n)
        for (let u = Math.max(0, x - 1); u <= Math.min(n - 1, x + 1); u++) {
          const at = y + u;
          if (!laid[at] || laid[at] > pass) continue;
          kinds[i] = kinds[at];
          laid[i] = pass + 1;
          continue pixels;
        }
    }
  }
  // Carry the surface under the walls, which rarely stand on a pixel edge.
  for (let pass = 0; pass < 2; pass++)
    for (let i = n; i < kinds.length - n; i++)
      if (!kinds[i] && plan[i] & built) kinds[i] = kinds[i - 1] || kinds[i - n] || kinds[i + 1] || kinds[i + n];
}

// Between the tracks of a yard, and between their ends, lies ballast. Closes the
// gaps in it and leaves its outer edge where it was. `decks` holds the first
// metres of tracks that run on under a deck.
function bedTracks(classes, plan, decks) {
  const out = classes.slice();
  const bed = new Uint8Array(n * n), wide = Math.ceil(2.3 * metre);
  for (let i = 0; i < bed.length; i++) if (classes[i] === cover.ballast) bed[i] = 1;
  for (const [x, y] of decks)
    for (let v = -wide; v <= wide; v++)
      for (let u = -wide; u <= wide; u++) {
        const a = Math.round(x * metre) + u, b = Math.round(y * metre) + v;
        if (a >= 0 && b >= 0 && a < n && b < n && u * u + v * v <= (2.3 * metre) ** 2) bed[b * n + a] = 1;
      }
  const near = distances(bed, 1), outside = new Uint8Array(n * n);
  for (let i = 0; i < bed.length; i++) if (near(i) > trackGap) outside[i] = 1;
  const inner = distances(outside, 1);
  for (let i = 0; i < bed.length; i++)
    if (!(plan[i] & (mapped | built)) && (bed[i] || inner(i) > trackGap)) out[i] = cover.ballast;
  return out;
}

// A second plan, of the streets alone: carriageways, mapped pedestrian areas
// and the beds of tram tracks.
const lane = 0xff, plaza = 0xff00, bed = 0xff0000;
// Width of the setts around one track. Twin tracks lie 3.1 m apart.
const bedWidth = 2.7;

// A typical pavement was painted along both sides of every street. Look
// outwards from the carriageway to see what the map holds there. Between two
// carriageways, or beside a tram reservation, there is no pavement.
function settleStreets(classes, plan, lanes) {
  const toLane = distances(lanes, lane), out = classes.slice();
  for (let y = 1, i = n + 1; y < n - 1; y++, i += 2)
    for (let x = 1; x < n - 1; x++, i++) {
      const here = lanes[i];
      if (here & plaza) continue;
      if (here & bed) {
        if (classes[i] !== cover.grass && toLane(i) < 14) out[i] = cover.rows;
        continue;
      }
      if (classes[i] !== cover.slabs || !(plan[i] & street)) continue;
      let gx = toLane(i + 1) - toLane(i - 1), gy = toLane(i + n) - toLane(i - n);
      const long = Math.hypot(gx, gy);
      // The ridge between two carriageways has no way out.
      if (long < 0.7) { if (toLane(i) < 5) out[i] = cover.yard; continue; }
      gx /= long; gy /= long;
      for (let k = 1; k < 7; k++) {
        const u = Math.round(x + gx * k), v = Math.round(y + gy * k);
        if (u < 0 || v < 0 || u >= n || v >= n) break;
        const j = v * n + u;
        if (plan[j] & built) break;
        if (lanes[j] & plaza) break;
        if (lanes[j] & (lane | bed)) { out[i] = cover.yard; break; }
        if (!(plan[j] & street)) break;
      }
    }
  return out;
}

// Rounding to pixels leaves specks and threads of asphalt between two pavings,
// and crumbs of paving on asphalt. Nobody builds those, and each would get a kerb.
function sweep(kinds, lanes) {
  const laid = 1 << cover.slabs | 1 << cover.rows | 1 << cover.fan, paving = (k) => laid >> k & 1;
  const around = [-1, 1, -n, n, -n - 1, -n + 1, n - 1, n + 1], votes = new Uint32Array(8);
  const most = () => { let best = cover.slabs; for (let k = 0; k < 8; k++) if (paving(k) && votes[k] > votes[best]) best = k; return best; };
  for (let pass = 0; pass < 2; pass++) {
    const was = kinds.slice();
    for (let y = 1, i = n + 1; y < n - 1; y++, i += 2)
      for (let x = 1; x < n - 1; x++, i++) {
        if (was[i] !== cover.yard || lanes[i] & lane) continue;
        const beside = paving(was[i - 1]) + paving(was[i + 1]) + paving(was[i - n]) + paving(was[i + n]);
        if (beside < 2) continue;
        let paved = 0;
        votes.fill(0);
        for (let e = 0; e < 8; e++) { const k = was[i + around[e]]; if (paving(k)) paved++, votes[k]++; }
        // The corner of a yard has five neighbours of paving, a thread has six.
        if (paved > 5) kinds[i] = most();
      }
  }
  // A connected area, unless it has more pixels than the limit. It is looked
  // for from its first pixel, so most of a large area costs nothing.
  const part = [];
  // `same` has a bit for each kind that belongs to the area.
  const small = (i, limit, same, fixed) => {
    votes.fill(0);
    part.length = 0;
    part.push(i);
    for (let at = 0; at < part.length; at++) {
      const k = part[at], x = k % n;
      if (!x || x === n - 1 || k < n || k >= n * (n - 1) || lanes[k] & fixed) return false;
      for (let e = 0; e < 4; e++) {
        const j = k + around[e];
        if (!(same >> kinds[j] & 1)) votes[kinds[j]]++;
        else if (!part.includes(j) && part.push(j) > limit) return false;
      }
    }
    return true;
  };
  const yards = 1 << cover.yard;
  for (let i = n + 1; i < kinds.length - n - 1; i++) {
    const bit = 1 << kinds[i], low = bit === yards, same = low ? yards : laid;
    if (!(bit & same) || (1 << kinds[i - 1] | 1 << kinds[i - n]) & same || !small(i, 10, same, low ? lane : plaza)) continue;
    const edge = votes.reduce((a, b) => a + b), other = low ? votes[cover.slabs] + votes[cover.rows] + votes[cover.fan] : votes[cover.yard];
    if (other < 0.7 * edge) continue;
    const kind = low ? most() : cover.yard;
    for (const k of part) kinds[k] = kind;
  }
  // The picture is softened over a pixel. A bed on paving without one pixel
  // that its own kind encloses loses its strength, and what is neither one nor
  // the other reads as asphalt. Elsewhere only specks go: paths are narrow too.
  // Twice, as a speck may join a bed that is itself too thin.
  for (let pass = 0; pass < 2; pass++)
    for (let i = n + 1; i < kinds.length - n - 1; i++) {
      const own = kinds[i];
      if (kinds[i - 1] === own || kinds[i - n] === own || !small(i, 24, 1 << own, paving(own) ? lane | plaza | bed : lane | bed)) continue;
      const best = votes.indexOf(Math.max(...votes));
      const whole = part.some((k) => kinds[k - 1] === own && kinds[k + 1] === own && kinds[k - n] === own && kinds[k + n] === own);
      if (part.length > 4 && (whole || paving(own) || !paving(best))) continue;
      for (const k of part) kinds[k] = best;
    }
  return kinds;
}

// What lies on the ground, from the vector map. Later paint wins. The
// widths of pavements and paths are typical ones, not surveyed. Returns the
// classes for the ground shader, a picture of them for distant views and a
// lookup for the kerbs: is this point of the tile raised above the street?
// `soil` holds what the photographs show on the ground (domain/soil.js), `plots`
// what a survey shows there, where a tile has one (domain/plots.js).
export function paintCover(layers, soil, plots) {
  const c = sheet(), outline = sheet();
  outline.globalCompositeOperation = "lighter";
  // The plan, road junctions and final paint use the same paths. Decode a
  // line only once even when it plays a part in repeated transport passes.
  const paths = new Map();
  function each(name, draw) {
    const layer = layers[name];
    const saved = paths.get(name);
    if (saved) {
      for (const row of saved) draw(...row);
      return;
    }
    const rows = [];
    if (name === "transportation" || name === "landuse" || name === "landcover") paths.set(name, rows);
    for (let i = 0; i < layer?.length; i++) {
      const f = layer.feature(i), k = tileSize / f.extent, path = new Path2D();
      const rings = f.loadGeometry();
      for (const ring of rings)
        for (let j = 0; j < ring.length; j++)
          path[j ? "lineTo" : "moveTo"](ring[j].x * k, ring[j].y * k);
      const row = [path, f.properties, f.type, () => area(rings) * k * k, rings, k, i];
      if (paths.has(name)) rows.push(row);
      draw(...row);
    }
  }
  let planning = true;
  function fill(path, kind, mark = "#0f0") {
    const on = planning ? outline : c;
    on.fillStyle = planning ? mark : colour(kind);
    on.fill(path, "evenodd");
  }
  function stroke(path, kind, width, mark = "#0f0") {
    const on = planning ? outline : c;
    on.strokeStyle = planning ? mark : colour(kind);
    on.lineWidth = width;
    on.stroke(path);
  }
  // Parking on a square stands on the stones of the square. Such an aisle has
  // no asphalt of its own, although the map leaves a gap for it.
  const roads = [], aisles = new Set();
  let largest = 0;
  outline.fillStyle = "#fff";
  each("transportation", (path, p, type, size) => {
    if (type === 3 && p.class === "path" && p.subclass === "pedestrian" && !p.brunnel) outline.fill(path, "evenodd"), largest = Math.max(largest, size());
  });
  const squares = largest && new Uint32Array(outline.getImageData(0, 0, n, n).data.buffer);
  outline.globalCompositeOperation = "source-over";
  outline.fillStyle = "#000";
  outline.fillRect(0, 0, tileSize, tileSize);
  outline.globalCompositeOperation = "lighter";
  const onSquare = (ring, k, away) => {
    let sides = 0, all = 0;
    for (let i = 1; i < ring.length; i++) {
      const a = ring[i - 1], b = ring[i], d = Math.hypot(b.x - a.x, b.y - a.y), nx = (a.y - b.y) / d, ny = (b.x - a.x) / d;
      for (let t = 1.5 / k; t < d; t += 3 / k)
        for (const e of [away, -away]) {
          const x = Math.floor(((a.x + (b.x - a.x) * t / d) * k + nx * e) * metre), y = Math.floor(((a.y + (b.y - a.y) * t / d) * k + ny * e) * metre);
          if (x < 0 || y < 0 || x >= n || y >= n) continue;
          all++;
          if (squares[y * n + x] & 0x80) sides++;
        }
    }
    return all > 0 && sides > 0.8 * all;
  };
  // The open roads, how many of them use each point, and which tracks lie in
  // the open. A road that goes on in a tunnel stops at its mouth.
  const open = [], uses = new Map(), spot = ({ x, y }) => x * 65536 + y, tracks = new Set(), decks = [];
  each("transportation", (path, p, type, size, rings, k, i) => {
    if (type !== 2 || p.brunnel === "tunnel") return;
    if (p.class === "rail") for (const ring of rings) tracks.add(spot(ring[0])).add(spot(ring.at(-1)));
    if (!roadWidths[p.class]) return;
    for (const [r, ring] of rings.entries()) {
      open.push({ ring, id: i * 65536 + r, half: roadWidths[p.class] / 2 });
      for (const point of ring) uses.set(spot(point), (uses.get(spot(point)) ?? 0) + 1);
    }
  });
  // Many side roads end on the line of another road without a common point.
  const meets = (point, own, k) => open.some(({ ring, id, half }) => {
    if (id === own) return false;
    for (let j = 1; j < ring.length; j++) {
      const a = ring[j - 1], x = ring[j].x - a.x, y = ring[j].y - a.y, u = point.x - a.x, v = point.y - a.y;
      const t = Math.max(0, Math.min(1, (u * x + v * y) / (x * x + y * y || 1)));
      if (Math.hypot(u - x * t, v - y * t) * k < half) return true;
    }
    return false;
  });
  each("transportation", (path, p, type, size, rings, k, i) => {
    if (type !== 2) return;
    if (p.brunnel === "tunnel") {
      if (p.class === "rail") for (const ring of rings) for (const line of [ring, [...ring].reverse()]) {
        if (!tracks.has(spot(line[0]))) continue;
        for (let j = 1, left = underDeck; j < line.length && left > 0; j++) {
          const a = line[j - 1], b = line[j], d = Math.hypot(b.x - a.x, b.y - a.y) * k;
          for (let t = 0; t < Math.min(d, left); t += 0.5) decks.push([(a.x + (b.x - a.x) * t / d) * k, (a.y + (b.y - a.y) * t / d) * k]);
          left -= d;
        }
      }
      return;
    }
    const inside = (v) => v * k > 1 && v * k < tileSize - 1;
    const stops = (point, r) => uses.get(spot(point)) === 1 && inside(point.x) && inside(point.y) && !meets(point, i * 65536 + r, k);
    // The plan keeps the whole line, because the surface of a yard hangs on
    // every pixel of its outline.
    const ended = (parts) => {
      if (!roadWidths[p.class] || !parts.some((r) => stops(rings[r][0], r) || stops(rings[r].at(-1), r))) return;
      const short = new Path2D();
      for (const r of parts) cutBack(rings[r], k, roadWidths[p.class] / 2, (point) => stops(point, r)).forEach(({ x, y }, j) => short[j ? "lineTo" : "moveTo"](x, y));
      return short;
    };
    const width = roadWidths[p.class], own = squares && p.class === "service" && !p.brunnel ? rings.map((ring) => [5, 11].find((away) => onSquare(ring, k, away)) ?? 0) : [];
    if (!own.some(Boolean)) { roads.push({ path, p, width, short: ended([...rings.keys()]) }); return; }
    rings.forEach((ring, r) => {
      const part = new Path2D();
      ring.forEach(({ x, y }, j) => part[j ? "lineTo" : "moveTo"](x * k, y * k));
      if (own[r]) aisles.add(i * 65536 + r);
      roads.push({ path: part, p, width: own[r] ? 0 : width, aisle: 2 * own[r], short: own[r] ? undefined : ended([r]) });
    });
  });
  // The way from a square to a door of the station lies on railway land. The
  // map calls it paved, and the slabs of the square go on there.
  const doorways = new Path2D(), besideSquare = ({ x, y }, k) => {
    const u = Math.round(x * k * metre), v = Math.round(y * k * metre);
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++)
      if (u + i >= 0 && v + j >= 0 && u + i < n && v + j < n && squares[(v + j) * n + u + i] & 0x80) return true;
    return false;
  };
  if (squares) each("transportation", (path, p, type, size, rings, k) => {
    if (type !== 2 || p.brunnel || p.surface === "unpaved" || p.subclass !== "footway" && p.subclass !== "corridor") return;
    for (const ring of rings) if (besideSquare(ring[0], k) || besideSquare(ring.at(-1), k))
      ring.forEach(({ x, y }, j) => doorways[j ? "lineTo" : "moveTo"](x * k, y * k));
  });
  each("building", (path, p) => { if (!p.hide_3d) fill(path, 0, "#f00"); });
  each("water", (path) => fill(path, 0));
  function paint() {
    const planted = new Path2D(), railway = new Path2D();
    each("landuse", (path, p) => {
      if (!land[p.class]) return;
      fill(path, land[p.class]);
      planted.addPath(path);
      if (p.class === "railway") railway.addPath(path);
    });
    each("landcover", (path, p) => {
      const kind = p.class === "rock" ? cover.rock : p.class === "sand" ? cover.gravel : cover.grass;
      fill(path, kind);
      // Neighbouring beds were digitised with slivers between them.
      stroke(path, kind, 1);
      planted.addPath(path);
    });
    const walk = (p) => p.class === "path" && !p.brunnel && p.subclass !== "steps";
    // A plain footway shows among planting. On paving it has no surface of
    // its own, and the plan leaves it to the ground around it.
    for (const { path, p } of roads)
      if (walk(p) && p.subclass === "pedestrian") stroke(path, p.surface === "unpaved" ? cover.gravel : cover.slabs, 4.5);
    if (!planning) {
      c.save();
      c.clip(planted);
      for (const { path, p } of roads)
        if (walk(p) && p.subclass !== "pedestrian" && p.subclass !== "platform") stroke(path, p.surface === "unpaved" ? cover.gravel : cover.yard, 2.8);
      c.clip(railway);
      stroke(doorways, cover.slabs, 2.8);
      c.restore();
    }
    for (const { path, p, width } of roads) {
      if (p.class === "rail") stroke(path, cover.ballast, 4.6);
      if (width > 5 && width < 13) stroke(path, cover.slabs, width + 9, "#00f");
    }
    // Aisles and drives stop at the edge of a square.
    const carriageway = (wide) => {
      for (const { path, width, short } of roads)
        if (width && width > 5 === wide) stroke(planning ? path : short ?? path, cover.yard, width);
    };
    carriageway(false);
    each("transportation", (path, p, type, size) => {
      if (type !== 3 || !walk(p)) return;
      fill(path, p.subclass !== "pedestrian" ? cover.slabs : size() > openSquare ? cover.fan : cover.rows);
    });
    for (const { path, aisle } of roads) if (aisle) stroke(path, largest > openSquare ? cover.fan : cover.rows, aisle);
    // Carriageways, for views from beyond the modelled street.
    carriageway(true);
    for (const { path, p } of roads) if (p.subclass === "tram") stroke(path, cover.rows, 1.7);
  }
  // Without a photograph the map still says where people live. Of the ground it
  // leaves open there, the photographs of the other tiles show 80 % as green.
  function homes() {
    const g = sheet();
    each("landuse", (path, p) => {
      if (p.class !== "residential") return;
      g.fillStyle = "#fff";
      g.fill(path, "evenodd");
    });
    const { data } = g.getImageData(0, 0, n, n);
    return (i) => (data[i * 4] > 127 ? soils.lawn : soils.unseen);
  }
  // Once for the plan of all that is mapped, then over the filled gaps.
  paint();
  planning = false;
  const plan = new Uint32Array(outline.getImageData(0, 0, n, n).data.buffer);
  const kinds = plots ? surveyedGaps(plan, plots) : estimatedGaps(plan, soil ? shownKind(unpackSoil(soil)) : homes());
  extendEdges(plan, kinds);
  const image = new ImageData(n, n), fills = new Uint32Array(image.data.buffer);
  for (let i = 0; i < fills.length; i++) {
    const k = kinds[i];
    fills[i] = 0xff000000 | (k & 1 ? 0xff : 0) | (k & 2 ? 0xff00 : 0) | (k & 4 ? 0xff0000 : 0);
  }
  c.putImageData(image, 0, 0);
  paint();
  // The plan is read. Reuse its sheet for the streets.
  outline.globalCompositeOperation = "source-over";
  outline.clearRect(-1, -1, tileSize + 2, tileSize + 2);
  outline.globalCompositeOperation = "lighter";
  const ink = (path, style, width) => {
    outline.strokeStyle = outline.fillStyle = style;
    if (width) { outline.lineWidth = width; outline.stroke(path); } else outline.fill(path, "evenodd");
  };
  for (const { path, p, width, short } of roads)
    if (width > 5) ink(short ?? path, "#f00", width);
    else if (p.subclass === "tram") ink(path, "#00f", bedWidth);
  each("transportation", (path, p, type) => {
    if (type === 3 && p.class === "path" && !p.brunnel && p.subclass !== "steps") ink(path, "#0f0");
  });
  paths.clear();
  const lanes = new Uint32Array(outline.getImageData(0, 0, n, n).data.buffer);
  const painted = new Uint32Array(c.getImageData(0, 0, n, n).data.buffer), classes = new Uint8Array(n * n);
  for (let i = 0; i < classes.length; i++)
    classes[i] = (painted[i] >> 7 & 1) | (painted[i] >> 14 & 2) | (painted[i] >> 21 & 4);
  const streets = settleStreets(tracks.size ? bedTracks(classes, plan, decks) : classes, plan, lanes);
  // Typical pavements are assumed, registered parking is not.
  if (plots) for (let i = 0; i < streets.length; i++)
    if (plots[i] === plot.parking && streets[i] === cover.slabs && !(plan[i] & (mapped | built))) streets[i] = cover.yard;
  const settled = sweep(streets, lanes);
  for (let i = 0; i < fills.length; i++) {
    const k = settled[i];
    fills[i] = k === classes[i] ? painted[i] : 0xff000000 | (k & 1 ? 0xff : 0) | (k & 2 ? 0xff00 : 0) | (k & 4 ? 0xff0000 : 0);
  }
  const raised = (x, z) => {
    const u = Math.round(x * metre), v = Math.round(z * metre);
    if (u < 0 || v < 0 || u >= n || v >= n) return;
    const i = v * n + u;
    return settled[i] !== cover.yard && !(lanes[i] & bed && settled[i] === cover.rows);
  };
  // Setts reach past the rails wherever tracks run in a street.
  const paved = (x, z) => {
    const u = Math.round(x * metre), v = Math.round(z * metre);
    return u >= 0 && v >= 0 && u < n && v < n && settled[v * n + u] === cover.rows;
  };
  // The class of the ground, or -1 inside a house. Undefined outside the tile.
  const kindAt = (x, z) => {
    const u = Math.round(x * metre), v = Math.round(z * metre);
    if (u < 0 || v < 0 || u >= n || v >= n) return;
    return plan[v * n + u] & built && !(plan[v * n + u] & mapped) ? -1 : settled[v * n + u];
  };
  // What the map says about a place, for bake-soil.js.
  const known = (x, z) => {
    const at = plan[Math.round(z * metre) * n + Math.round(x * metre)];
    return at & built ? "house" : at & (mapped | street) ? "ground" : "";
  };
  // The settled pixels are already in image. Soften them in place, without
  // writing the canvas and reading it back again.
  const picture = soften(image), rgba = fills;
  const packed = new Uint16Array(rgba.length);
  for (let i = 0; i < rgba.length; i++) {
    const v = rgba[i];
    packed[i] = ((v & 0xf8) << 8) | ((v & 0xf800) >> 5) | ((v & 0xf80000) >> 18) | 1;
  }
  develop(rgba);
  return { cover: packed, picture, ground: { raised, paved, known, kindAt, aisles } };
}

// A blur of 0.8 pixels in two passes. Past the border a slope goes on as it was,
// or lines would bend there and miss their other half in the next tile.
const w0 = 0.499, w1 = 0.2286, w2 = 0.0219;
function soften(image) {
  const { data } = image, m = n + 4, line = new Float32Array(m), half = new Float32Array(n * n);
  function blurred(write, at, step) {
    line[1] = 2 * line[2] - line[3]; line[0] = 2 * line[2] - line[4];
    line[m - 2] = 2 * line[m - 3] - line[m - 4]; line[m - 1] = 2 * line[m - 3] - line[m - 5];
    for (let i = 2; i < m - 2; i++, at += step)
      write[at] = w0 * line[i] + w1 * (line[i - 1] + line[i + 1]) + w2 * (line[i - 2] + line[i + 2]);
  }
  for (let k = 0; k < 3; k++) {
    for (let y = 0; y < n; y++) {
      for (let x = 0, at = 4 * y * n + k; x < n; x++, at += 4) line[x + 2] = data[at];
      blurred(half, y * n, 1);
    }
    for (let x = 0; x < n; x++) {
      for (let y = 0, at = x; y < n; y++, at += n) line[y + 2] = half[at];
      blurred(data, 4 * x + k, 4 * n);
    }
  }
  return image;
}

// Replace each blend of classes by the same blend of their colours.
let blends;
function develop(rgba) {
  if (!blends) {
    blends = new Uint32Array(1 << 15);
    for (let i = 0; i < blends.length; i++) {
      const part = [i & 31, (i >> 5) & 31, i >> 10], mix = [0, 0, 0];
      for (let k = 0; k < 8; k++) {
        let w = 255;
        for (let j = 0; j < 3; j++) w *= k & (1 << j) ? part[j] / 31 : 1 - part[j] / 31;
        for (let j = 0; j < 3; j++) mix[j] += w * tones[k][j];
      }
      blends[i] = 0xff000000 | Math.round(mix[0]) | (Math.round(mix[1]) << 8) | (Math.round(mix[2]) << 16);
    }
  }
  for (let i = 0; i < rgba.length; i++) {
    const v = rgba[i];
    rgba[i] = blends[((v >> 3) & 31) | ((v >> 6) & 0x3e0) | ((v >> 9) & 0x7c00)];
  }
}
