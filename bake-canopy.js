// Bake public/foliage.webp: sprays that dress the branch fans, and the
// finished trees seen from three heights for the distant crowns. Both come
// from the same geometry, so a tree keeps its shape as the camera leaves.
// RG hold a normal and A coverage. B is reflected light, with wood in
// 0..0.35 and leaves in 0.4..1.
import "./tools/in-turn.js";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { crownMesh, slender } from "./branchwork.js";
import { atlas } from "./domain/foliage-atlas.js";

let seed = 17471;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const { abs, cos, sin, PI, max, min, floor, hypot } = Math;
const hash = (a, b) => { const v = sin(a * 12.9898 + b * 78.233) * 43758.5453; return v - floor(v); };
const clamp = (v, a = 0, b = 1) => max(a, min(b, v));
const ink = (nx, ny, light, wood) => "rgb(" + [128 + 127 * clamp(nx, -1, 1), 128 + 127 * clamp(ny, -1, 1),
  255 * (wood ? 0.35 * clamp(light) : 0.4 + 0.6 * clamp(light))].map(Math.round).join() + ")";

// Draw large and reduce once, with coverage in the average.
const cell = atlas.spray, over = 4;
function spray(draw, S = cell * over) {
  const canvas = createCanvas(S, S), g = canvas.getContext("2d");
  g.scale(S, S);
  g.lineCap = "round";
  function line(points, width, light = 0.7) {
    for (let i = 1; i < points.length; i++) {
      const [a, b] = points[i - 1], [c, d] = points[i], l = hypot(c - a, d - b) || 1;
      for (const s of [1, 0]) {
        g.strokeStyle = ink(s * 0.6 * (d - b) / l, s * 0.6 * (c - a) / l, light * (s ? 0.62 : 1), true);
        g.lineWidth = width * (s ? 1 : 0.5) * (1 - 0.4 * (i / points.length));
        g.beginPath();
        g.moveTo(a, b);
        g.lineTo(c, d);
        g.stroke();
      }
    }
  }
  function leaf(x, y, angle, length, width, light, fold = 0.4 + 0.4 * rand()) {
    if (!inside(x, y)) return;
    const lean = [0.7 * (rand() - 0.5), 0.7 * (rand() - 0.5)];
    g.save();
    g.translate(x, y);
    g.rotate(angle);
    for (const s of [-1, 1]) {
      g.fillStyle = ink(lean[0] + s * fold * -sin(angle), lean[1] - s * fold * cos(angle), light * (s > 0 ? 1 : 0.86));
      g.beginPath();
      g.moveTo(0, 0);
      g.bezierCurveTo(length * 0.05, s * width * 0.85, length * 0.55, s * width * 0.8, length, 0);
      g.closePath();
      g.fill();
    }
    g.restore();
  }
  // One tapering shoot. Round joints hide the change of width.
  function shoot(path, from, to, light) {
    for (const s of [1, 0]) for (let i = 1; i < path.length; i++) {
      const [a, b] = path[i - 1], [c, d] = path[i], l = hypot(c - a, d - b) || 1, w = from + (to - from) * ((i - 0.5) / (path.length - 1));
      g.strokeStyle = ink(s * 0.7 * (d - b) / l, s * 0.7 * (c - a) / l, light * (s ? 0.6 : 1), true);
      g.lineWidth = w * (s ? 1 : 0.5);
      g.beginPath();
      g.moveTo(a, b);
      g.lineTo(c, d);
      g.stroke();
    }
  }
  draw({ line, leaf, shoot });
  return { data: g.getImageData(0, 0, S, S).data, S };
}
// The outline of the cards in branchwork.js, with a small margin.
const inside = (x, y, margin = 0.012) => {
  // Round the corners, or the crown would show the cards' edges.
  const v = 1 - y, half = v < 0.5 ? 0.09 + 0.8 * v : 0.48 * (1 - (2 * v - 1) ** 2) ** 0.4;
  return v > -0.01 && abs(x - 0.5) < half - margin && v < 0.985 - margin;
};
const along = (path, t) => {
  const k = min(path.length - 1.001, t * (path.length - 1)), i = floor(k), f = k - i;
  const [a, b] = path[i], [c, d] = path[i + 1];
  return [a + (c - a) * f, b + (d - b) * f, Math.atan2(d - b, c - a)];
};
// A branch forking three times. Side shoots leave alternately and turn up
// towards the tip, and none outgrows the shoot that bears it.
function branch({ shoots, angle, curl, reach, wiggle }) {
  const list = [];
  function fork(x, y, a, length, width, order, turn) {
    // Shoots end at different distances from the edge and fray the outline.
    const path = [[x, y]], n = order ? 5 : 9, margin = 0.012 + 0.13 * rand() ** 1.5;
    let b = a;
    for (let j = 1; j <= n; j++) {
      b += wiggle * (rand() - 0.5) + turn / n;
      const next = [path[j - 1][0] + (length / n) * cos(b), path[j - 1][1] + (length / n) * sin(b)];
      if (!inside(...next, order ? margin : 0.012)) break;
      path.push(next);
    }
    if (path.length < 2) return;
    list.push({ path, width, order });
    if (order === shoots.length) return;
    const count = shoots[order];
    for (let i = 0; i < count; i++) {
      const t = 0.1 + (0.86 * (i + 0.5 * rand())) / count, [u, v, c] = along(path, t * (n / (path.length - 1)) > 1 ? 1 : t * (n / (path.length - 1)));
      const s = i % 2 ? 1 : -1;
      fork(u, v, c + s * angle * (0.8 + 0.4 * rand()), length * reach[order] * (1.1 - 0.85 * t) * (0.75 + 0.5 * rand()),
        width * 0.6, order + 1, -s * curl);
    }
  }
  fork(0.5, 1, -PI / 2, 0.95, 0.015, 0, 0);
  return list.sort((a, b) => b.order - a.order);
}
const fir = { shoots: [18, 6], angle: 0.9, curl: 0.35, reach: [0.6, 0.34], wiggle: 0.05 };
// The card of a spray, as branchwork.js cuts it.
const within = (x, y, margin) => {
  const v = 1 - y, half = v < 0.5 ? 0.1 + 0.8 * v : 0.5 - 0.26 * (v - 0.5);
  return v > -0.01 && v < 1 - margin && (v < 0.1 || abs(x - 0.5) < half - margin);
};
// A bare branch. A shoot that would leave the card grows shorter instead, so
// every one ends in a twig and no outline shows.
function bare({ orders, angle, reach, wiggle, rise, thick }, margin = 0.015) {
  const list = [];
  function grow(x, y, heading, length, width, order) {
    const n = order === 0 ? 16 : order === 1 ? 9 : 5, bends = Array.from({ length: n }, () => rand() - 0.5);
    const walk = (length) => {
      const path = [[x, y]];
      let a = heading;
      for (const b of bends) {
        // Shoots turn to the light, along the branch that bears them.
        a += wiggle * (order ? 1 : 0.45) * b + (rise * (-PI / 2 - a)) / n;
        const [u, v] = path.at(-1);
        path.push([u + (length / n) * cos(a), v + (length / n) * sin(a)]);
      }
      return path;
    };
    let path = walk(length);
    for (let i = 0; i < 14 && !path.every(([u, v]) => within(u, v, margin)); i++) path = walk((length *= 0.86));
    if (length < 0.012) return;
    const tip = max(0.0021, width * (order ? 0.35 : 0.2));
    list.push({ path, from: width, to: tip, order });
    const count = orders[order] && max(2, Math.round(orders[order] * min(1.2, length / (order ? reach[order - 1] * 0.55 : 0.9))));
    for (let i = 0; i < count; i++) {
      const t = 0.1 + (0.86 * (i + 0.7 * rand())) / count, [u, v, c] = along(path, t), s = i % 2 ? 1 : -1;
      grow(u, v, c + s * angle[order] * (0.65 + 0.7 * rand()), length * reach[order] * (1 - 0.62 * t) * (0.45 + 0.75 * rand()),
        max(0.0023, (width + (tip - width) * t) * 0.62), order + 1);
    }
  }
  grow(0.5, 1, -PI / 2, 0.97, thick, 0);
  return list.sort((a, b) => b.order - a.order);
}
const winter = {
  broad: { orders: [15, 8, 4], angle: [0.9, 0.8, 0.75], reach: [0.66, 0.56, 0.5], wiggle: 0.34, rise: 0.35, thick: 0.0125 },
  // Whips: long, thin and nearly side by side.
  pine: { orders: [13, 6], angle: [0.85, 0.7], reach: [0.62, 0.6], wiggle: 0.3, rise: 0.4, thick: 0.017 },
  birch: { orders: [15, 6, 2], angle: [0.5, 0.42, 0.5], reach: [0.78, 0.6, 0.4], wiggle: 0.2, rise: 0.45, thick: 0.0085 },
};
const sprays = [
  // Linden and other broad leaves. They hang from the shoots in layers.
  spray(({ shoot, leaf }) => {
    const list = bare({ ...winter.broad, orders: [13, 7, 3] }, 0.05);
    for (const { path, from, to } of list) shoot(path, from * 1.1, to, 0.5 + 0.3 * rand());
    for (let layer = 0; layer < 4; layer++) for (const { path, order } of list) {
      const n = [1, 3.4, 1.2, 0.3][order];
      for (let i = rand(); i < n; i++) {
        const [x, y, a] = along(path, 0.15 + 0.95 * rand()), s = rand() < 0.5 ? 1 : -1, l = 0.027 + 0.021 * rand();
        leaf(x + 0.03 * (rand() - 0.5), y + 0.03 * (rand() - 0.5), a + s * (0.4 + rand()), l, l * 0.6, 0.02 + 0.2 * layer + 0.36 * rand());
      }
    }
  }),
  // Birch: whips with small leaves and air between them.
  spray(({ shoot, leaf }) => {
    const list = bare(winter.birch, 0.035);
    for (const { path, from, to } of list) shoot(path, from, to, 0.5 + 0.3 * rand());
    for (let layer = 0; layer < 4; layer++) for (const { path, order } of list) for (let i = rand(); i < [3, 5, 2, 0.6][order]; i++) {
      const [x, y, a] = along(path, 0.12 + 0.88 * rand()), l = 0.017 + 0.012 * rand();
      leaf(x + 0.014 * (rand() - 0.5), y, a + (rand() < 0.5 ? 1 : -1) * (0.4 + 0.8 * rand()), l, l * 0.6, 0.1 + 0.2 * layer + 0.3 * rand());
    }
  }),
  // Needles crowd both sides of flat, forked conifer branchlets.
  spray(({ line, leaf }) => {
    const list = branch(fir);
    for (const { path, width, order } of list) line(path, max(0.0036, width * 0.75), 0.5 + 0.12 * order + 0.25 * rand());
    for (let layer = 0; layer < 3; layer++) for (const { path, order } of list) {
      const n = [70, 34, 15][order];
      for (let i = 0; i < n; i++) {
        const t = i / n, [x, y, a] = along(path, t), s = i % 2 ? 1 : -1;
        leaf(x, y, a + s * (0.45 + 0.45 * rand()), 0.028 + 0.014 * rand(), 0.0062, 0.16 + 0.2 * layer + 0.25 * rand() + 0.2 * t);
      }
    }
  }),
  // A pine: long needles in tufts round the ends of its shoots.
  spray(({ shoot, leaf }) => {
    const list = bare(winter.pine, 0.065);
    for (const { path, from, to } of list) shoot(path, from, to, 0.5 + 0.3 * rand());
    for (let layer = 0; layer < 3; layer++) for (const { path, order } of list) if (order) for (let i = 0; i < 15; i++) {
      const t = 1 - 0.75 * rand() ** 1.3, [x, y, a] = along(path, t), s = i % 2 ? 1 : -1;
      leaf(x, y, a + s * (1.25 * rand() ** 0.7) * (1.35 - 0.55 * t), 0.058 + 0.026 * rand(), 0.0056, 0.1 + 0.2 * layer + 0.25 * rand() + 0.2 * t);
    }
  }),
  // The branches of winter.
  ...[winter.broad, winter.birch].map((habit) => spray(({ shoot }) => {
    for (const { path, from, to, order } of bare(habit)) shoot(path, from, to, 0.5 + 0.1 * order + 0.3 * rand());
  }, atlas.bare * over)),
];

const { width: W, height: H } = atlas;
const sheet = new Uint8ClampedArray(W * H * 4);
// Average colour by coverage. A soft edge must not darken its neighbours.
function reduce(source, sw, k, x0, y0, w, h) {
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const sum = [0, 0, 0, 0];
    for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) {
      const q = 4 * (x * k + i + sw * (y * k + j)), a = source[q + 3];
      for (let c = 0; c < 3; c++) sum[c] += source[q + c] * a;
      sum[3] += a;
    }
    const q = 4 * (x0 + x + W * (y0 + y));
    for (let c = 0; c < 3; c++) sheet[q + c] = sum[3] ? sum[c] / sum[3] : c < 2 ? 128 : 160;
    // The coverage plane is stored losslessly. Four bits per texel suffice.
    sheet[q + 3] = 17 * Math.round(sum[3] / k / k / 17);
  }
}
sprays.forEach(({ data, S }, i) => {
  const size = S / over;
  if (i < 4) reduce(data, S, over, (i % 2) * cell, floor(i / 2) * cell, size, size);
  else reduce(data, S, over, (i - 4) * size, H - size, size, size);
});

// Rasterise the fine tree orthographically into one impostor cell.
const mesh = crownMesh(), { uv } = mesh.attributes;
const views = [
  { shape: 0, spray: 0 }, { shape: 1, spray: 1 }, { shape: 2, spray: 2 }, { shape: 3, spray: 3 },
  { shape: 0, spray: 4 }, { shape: 1, spray: 5 },
];
function impostor({ shape, spray: sheetIndex }, elevation, over) {
  const tall = slender[shape];
  const w = atlas.tree[0] * over, h = atlas.tree[1] * over;
  const position = mesh.attributes[["position", "birch", "spruce", "pine"][shape]], form = mesh.attributes["form" + shape];
  const out = new Uint8ClampedArray(w * h * 4), depth = new Float32Array(w * h).fill(-99);
  const ce = cos(elevation), se = sin(elevation), high = atlas.high * tall * ce + atlas.wide * se;
  const { data: texture, S } = sprays[sheetIndex], winter = sheetIndex > 3;
  const point = (i) => {
    const x = position.getX(i), z = position.getZ(i);
    let y = position.getY(i);
    const leaf = uv.getX(i) >= 0, v = uv.getY(i);
    y = (y - atlas.middle) * tall;
    const n = [form.getX(i), form.getY(i), form.getZ(i)];
    return {
      sx: (0.5 + (0.5 * x) / atlas.wide) * w, sy: (0.5 - (0.5 * (y * ce - z * se)) / high) * h, d: y * se + z * ce,
      n: [n[0], n[1] * ce - n[2] * se], shade: form.getW(i),
      u: uv.getX(i) - floor(uv.getX(i)), v, leaf,
    };
  };
  const { index } = mesh;
  for (let t = 0; t < index.count; t += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => point(index.getX(t + k)));
    const area = (b.sx - a.sx) * (c.sy - a.sy) - (c.sx - a.sx) * (b.sy - a.sy);
    if (abs(area) < 1e-6) continue;
    for (let y = max(0, floor(min(a.sy, b.sy, c.sy))); y <= min(h - 1, max(a.sy, b.sy, c.sy)); y++)
      for (let x = max(0, floor(min(a.sx, b.sx, c.sx))); x <= min(w - 1, max(a.sx, b.sx, c.sx)); x++) {
        const X = x + 0.5, Y = y + 0.5;
        const p = ((b.sx - X) * (c.sy - Y) - (c.sx - X) * (b.sy - Y)) / area;
        const q = ((c.sx - X) * (a.sy - Y) - (a.sx - X) * (c.sy - Y)) / area, r = 1 - p - q;
        if (p < 0 || q < 0 || r < 0) continue;
        const mixed = (f) => p * f(a) + q * f(b) + r * f(c);
        const d = mixed((k) => k.d), at = x + w * y;
        if (d <= depth[at]) continue;
        let n = [mixed((k) => k.n[0]), mixed((k) => k.n[1])], light = mixed((k) => k.shade), wood = !a.leaf;
        if (a.leaf) {
          const tx = floor(clamp(mixed((k) => k.u), 0, 0.999) * S), ty = floor(clamp(1 - mixed((k) => k.v), 0, 0.999) * S);
          const m = 4 * (tx + S * ty);
          // Twigs are thinner than a sample. Let chance keep their share.
          if (texture[m + 3] / 255 < (winter ? hash(at, t) : 0.43)) continue;
          const blue = texture[m + 2] / 255;
          wood = blue < 0.38;
          light *= wood ? 0.45 + 1.2 * blue : 0.45 + 0.75 * ((blue - 0.4) / 0.6);
          n = [n[0] + 0.45 * (texture[m] / 127.5 - 1), n[1] + 0.45 * (texture[m + 1] / 127.5 - 1)];
        } else light = 0.75;
        depth[at] = d;
        // Bare twigs catch the light alike on every side of a crown. Shaded
        // like a ball, it would pass for a dead bush.
        if (winter) n = n.map((v) => 0.3 * v);
        const l = max(1, hypot(...n));
        out[4 * at] = 128 + (127 * n[0]) / l;
        out[4 * at + 1] = 128 + (127 * n[1]) / l;
        out[4 * at + 2] = 255 * (wood ? 0.35 * clamp(light) : 0.4 + 0.6 * clamp(light));
        out[4 * at + 3] = 255;
      }
  }
  return out;
}
views.forEach((view, column) => atlas.elevations.forEach((degrees, row) => {
  const [w, h] = atlas.tree;
  // Chance decides about each sample of a twig. Few samples would leave grain.
  const samples = view.spray > 3 ? 12 : over;
  reduce(impostor(view, (degrees * PI) / 180, samples), w * samples, samples, 2 * cell + column * w, row * h, w, h);
}));
const out = createCanvas(W, H), pen = out.getContext("2d"), pixels = pen.createImageData(W, H);
pixels.data.set(sheet);
pen.putImageData(pixels, 0, 0);
await writeFile("public/foliage.webp", await out.encode("webp", 80));
if (process.env.PREVIEW) {
  const show = createCanvas(W, H), c = show.getContext("2d");
  c.fillStyle = "#89a";
  c.fillRect(0, 0, W, H);
  const image = c.createImageData(W, H);
  for (let i = 0; i < sheet.length; i += 4) {
    const a = sheet[i + 3] / 255, b = sheet[i + 2] / 255, wood = b < 0.38;
    const l = wood ? b / 0.35 : (b - 0.4) / 0.6;
    const tone = wood ? [150, 130, 115] : [120, 160, 60];
    for (let k = 0; k < 3; k++) image.data[i + k] = 255 * 0.6 * (1 - a) + a * tone[k] * (0.25 + l);
    image.data[i + 3] = 255;
  }
  c.putImageData(image, 0, 0);
  await writeFile(process.env.PREVIEW, await show.encode("png"));
}

// Bark Brown 01, Rob Tuytel / Poly Haven (CC0). Store diffuse luma
// and two OpenGL normal components in the same texture.
const dir = process.argv[2];
if (dir) {
  const canvas = createCanvas(1024, 1024),
    g = canvas.getContext("2d");
  async function channel(name) {
    const image = await loadImage(
      join(dir, "bark_brown_01_" + name + "_1k.jpg"),
    );
    g.drawImage(image, 0, 0);
    return g.getImageData(0, 0, 1024, 1024);
  }
  const diffuse = await channel("diff"),
    d = diffuse.data,
    normal = (await channel("nor_gl")).data;
  for (let i = 0; i < d.length; i += 4) {
    const l =
      128 + 1.23 * (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114 - 91);
    const x = normal[i] - 128,
      y = normal[i + 1] - 128;
    d[i] = l + x;
    d[i + 1] = l - (0.299 * x + 0.114 * y) / 0.587;
    d[i + 2] = l + y;
  }
  g.putImageData(diffuse, 0, 0);
  const bark = createCanvas(512, 512);
  bark.getContext("2d").drawImage(canvas, 0, 0, 512, 512);
  await writeFile("public/bark.webp", await bark.encode("webp", 85));
}
