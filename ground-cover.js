import { cover, coverSide, tones } from "./domain/paving-layers.js";
import { roadWidths } from "./domain/street-strips.js";
import { tileSize } from "./domain/grid.js";

const n = coverSide, metre = n / tileSize;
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
  c.scale(metre, metre);
  c.lineJoin = c.lineCap = "round";
  return c;
}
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

// The map is silent about courtyards and the ground between a pavement and
// its houses. Pavements run up to the walls. A yard closed in by houses gets
// one of the usual surfaces, larger ones with a lawn in the middle.
function fillGaps(plan) {
  const kinds = new Uint8Array(n * n), seen = new Uint8Array(n * n);
  const toWall = distances(plan, built), toStreet = distances(plan, street);
  const stack = new Int32Array(n * n), region = new Int32Array(n * n);
  for (let i = 0; i < kinds.length; i++)
    if (plan[i] & (mapped | street)) seen[i] = 1;
    else if (toWall(i) + toStreet(i) < 14) seen[i] = 1, kinds[i] = cover.slabs;
    else if (plan[i] & built) seen[i] = 1;
  for (let i = 0; i < seen.length; i++) {
    if (seen[i]) continue;
    let top = 0, size = 0, open = false, walls = 0, edge = 0;
    stack[top++] = i;
    seen[i] = 2;
    while (top) {
      const k = stack[--top], x = k % n;
      region[size++] = k;
      if (!x || x === n - 1 || k < n || k >= n * (n - 1)) { open = true; continue; }
      for (const j of [k - 1, k + 1, k - n, k + n])
        if (!seen[j]) seen[j] = 2, stack[top++] = j;
        else if (seen[j] === 1) {
          edge++;
          if (plan[j] & built) walls++;
        }
    }
    const metres2 = size / metre ** 2;
    // Slivers and strips along a pavement belong to it.
    if (walls < 0.5 * edge && (metres2 < 700 || size < 4.5 * edge)) {
      for (let j = 0; j < size; j++) kinds[region[j]] = cover.slabs;
      continue;
    }
    if (open || metres2 > 5200 || walls < 1.2 * Math.sqrt(size)) continue;
    const pick = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    const kind = pick < 0.34 ? cover.yard : pick < 0.62 ? cover.slabs : pick < 0.82 ? cover.gravel : cover.rows;
    const lawn = metres2 > 420 && (pick * 7) % 1 < 0.62;
    for (let j = 0; j < size; j++) kinds[region[j]] = lawn && toWall(region[j]) > 4.6 ? cover.grass : kind;
  }
  // Carry the surface under the walls, which rarely stand on a pixel edge.
  for (let pass = 0; pass < 2; pass++)
    for (let i = n; i < kinds.length - n; i++)
      if (!kinds[i] && plan[i] & built) kinds[i] = kinds[i - 1] || kinds[i - n] || kinds[i + 1] || kinds[i + n];
  return kinds;
}

// What lies on the ground, from the vector map. Later paint wins. The
// widths of pavements and paths are typical ones, not surveyed. Returns the
// classes for the ground shader and a picture of them for distant views.
export function paintCover(layers) {
  const c = sheet(), outline = sheet();
  outline.globalCompositeOperation = "lighter";
  function each(name, draw) {
    const layer = layers[name];
    for (let i = 0; i < layer?.length; i++) {
      const f = layer.feature(i), k = tileSize / f.extent, path = new Path2D();
      const rings = f.loadGeometry();
      for (const ring of rings)
        for (let j = 0; j < ring.length; j++)
          path[j ? "lineTo" : "moveTo"](ring[j].x * k, ring[j].y * k);
      draw(path, f.properties, f.type, () => area(rings) * k * k);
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
  const roads = [];
  each("transportation", (path, p, type) => {
    if (type === 2 && p.brunnel !== "tunnel") roads.push({ path, p, width: roadWidths[p.class] });
  });
  each("building", (path, p) => { if (!p.hide_3d) fill(path, 0, "#f00"); });
  each("water", (path) => fill(path, 0));
  function paint() {
    const planted = new Path2D();
    each("landuse", (path, p) => {
      if (!land[p.class]) return;
      fill(path, land[p.class]);
      planted.addPath(path);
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
        if (walk(p) && p.subclass !== "pedestrian") stroke(path, p.surface === "unpaved" ? cover.gravel : cover.yard, 2.8);
      c.restore();
    }
    for (const { path, p, width } of roads) {
      if (p.class === "rail") stroke(path, cover.ballast, 4.6);
      if (width > 5 && width < 13) stroke(path, cover.slabs, width + 9, "#00f");
    }
    // Aisles and drives stop at the edge of a square.
    const carriageway = (wide) => {
      for (const { path, width } of roads)
        if (width && width > 5 === wide) stroke(path, cover.yard, width);
    };
    carriageway(false);
    each("transportation", (path, p, type, size) => {
      if (type !== 3 || !walk(p)) return;
      fill(path, p.subclass !== "pedestrian" ? cover.slabs : size() > openSquare ? cover.fan : cover.rows);
    });
    // Carriageways, for views from beyond the modelled street.
    carriageway(true);
    for (const { path, p } of roads) if (p.subclass === "tram") stroke(path, cover.rows, 1.7);
  }
  // Once for the plan of all that is mapped, then over the filled gaps.
  paint();
  planning = false;
  const kinds = fillGaps(new Uint32Array(outline.getImageData(0, 0, n, n).data.buffer));
  const image = new ImageData(n, n), fills = new Uint32Array(image.data.buffer);
  for (let i = 0; i < fills.length; i++) {
    const k = kinds[i];
    fills[i] = 0xff000000 | (k & 1 ? 0xff : 0) | (k & 2 ? 0xff00 : 0) | (k & 4 ? 0xff0000 : 0);
  }
  c.putImageData(image, 0, 0);
  paint();
  // Soften over a pixel so that slanted edges come out straight.
  const soft = new OffscreenCanvas(n, n).getContext("2d", { willReadFrequently: true });
  soft.filter = "blur(.8px)";
  soft.drawImage(c.canvas, 0, 0);
  const picture = soft.getImageData(0, 0, n, n), rgba = new Uint32Array(picture.data.buffer);
  const packed = new Uint16Array(rgba.length);
  for (let i = 0; i < rgba.length; i++) {
    const v = rgba[i];
    packed[i] = ((v & 0xf8) << 8) | ((v & 0xf800) >> 5) | ((v & 0xf80000) >> 18) | 1;
  }
  develop(rgba);
  return { cover: packed, picture };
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
