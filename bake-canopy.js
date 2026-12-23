// Bake public/foliage.webp: four sprays that dress the branch fans, and the
// finished trees seen from three heights for the distant crowns. Both come
// from the same geometry, so a tree keeps its shape as the camera leaves.
// RG hold a normal and A coverage. B is reflected light, with wood in
// 0..0.35 and leaves in 0.4..1.
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { crownMesh } from "./branchwork.js";
import { atlas } from "./domain/foliage-atlas.js";

let seed = 17471;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const { cos, sin, PI, sqrt, max, min, floor, hypot } = Math;
const clamp = (v, a = 0, b = 1) => max(a, min(b, v));
const ink = (nx, ny, light, wood) => "rgb(" + [128 + 127 * clamp(nx, -1, 1), 128 + 127 * clamp(ny, -1, 1),
  255 * (wood ? 0.35 * clamp(light) : 0.4 + 0.6 * clamp(light))].map(Math.round).join() + ")";

// Draw large and reduce once, with coverage in the average.
const cell = atlas.spray, over = 4, S = cell * over;
function spray(draw) {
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
  function leaf(x, y, angle, length, width, light) {
    if (hypot(x - 0.5, (y - 0.5) * 0.94) > 0.485) return;
    const fold = 0.4 + 0.4 * rand(), lean = [0.7 * (rand() - 0.5), 0.7 * (rand() - 0.5)];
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
  draw({ line, leaf });
  return g.getImageData(0, 0, S, S).data;
}
// A forked shoot from the bottom of the cell to a fan of tips.
function shoots(n, spread, curl) {
  const list = [];
  for (let i = 0; i < n; i++) {
    const s = i % 2 ? 1 : -1, t = 0.05 + (0.72 * i) / n, side = s * spread * (0.55 + 0.6 * rand()) * sin(PI * (0.2 + 0.7 * t));
    const y = 0.98 - t * 0.9, length = 0.18 + 0.22 * rand();
    const path = [];
    for (let j = 0; j <= 5; j++) {
      const v = j / 5;
      path.push([0.5 + side * v ** curl, max(0.03, y - length * v * (0.6 + 0.6 * v))]);
    }
    list.push(path);
  }
  list.push([[0.5, 1], [0.49, 0.75], [0.51, 0.5], [0.49, 0.28], [0.5, 0.05]]);
  return list;
}
const along = (path, t) => {
  const k = min(path.length - 1.001, t * (path.length - 1)), i = floor(k), f = k - i;
  const [a, b] = path[i], [c, d] = path[i + 1];
  return [a + (c - a) * f, b + (d - b) * f, Math.atan2(d - b, c - a)];
};
const sprays = [
  // Linden and other broad leaves, in overlapping tufts with dark gaps.
  spray(({ line, leaf }) => {
    const paths = shoots(24, 0.46, 0.7);
    for (const p of paths) line(p, 0.009);
    for (let layer = 0; layer < 5; layer++) for (const p of paths) for (let i = 0; i < 15; i++) {
      const [x, y, a] = along(p, 0.08 + 0.92 * rand());
      const r = 0.062 * sqrt(rand()), b = rand() * 2 * PI;
      leaf(x + r * cos(b), y + r * sin(b), a + 2.4 * (rand() - 0.5), 0.034 + 0.022 * rand(), 0.017 + 0.008 * rand(),
        0.22 + 0.14 * layer + 0.24 * rand());
    }
  }),
  // Birch: thin whips that trail towards the tip with small leaves.
  spray(({ line, leaf }) => {
    const whips = [];
    for (let i = 0; i < 23; i++) {
      const x = 0.5 + 0.44 * ((i + 0.5) / 11.5 - 1), end = 0.03 + 0.3 * rand(), path = [];
      for (let j = 0; j <= 6; j++) {
        const v = j / 6;
        path.push([0.5 + (x - 0.5) * v ** 0.45 + 0.02 * sin(5 * v + i), 0.99 - (0.99 - end) * v]);
      }
      whips.push(path);
      line(path, 0.006, 0.45);
    }
    for (let layer = 0; layer < 4; layer++) for (const p of whips) for (let i = 0; i < 15; i++) {
      const [x, y, a] = along(p, 0.2 + 0.8 * rand());
      leaf(x + 0.028 * (rand() - 0.5), y, a + 2.2 * (rand() - 0.5), 0.024 + 0.014 * rand(), 0.012 + 0.005 * rand(),
        0.25 + 0.17 * layer + 0.25 * rand());
    }
  }),
  // Needles crowd both sides of flat, forked conifer branchlets.
  spray(({ line, leaf }) => {
    const paths = shoots(34, 0.47, 0.8);
    for (const p of paths) line(p, 0.012, 0.35);
    for (let layer = 0; layer < 3; layer++) for (const p of paths) {
      for (let i = 0; i < 46; i++) {
        const t = i / 46, [x, y, a] = along(p, t), s = i % 2 ? 1 : -1;
        leaf(x, y, a + s * (0.5 + 0.5 * rand()), 0.034 + 0.018 * rand(), 0.0058, 0.2 + 0.2 * layer + 0.25 * rand() + 0.15 * t);
      }
    }
  }),
  // A bare winter branch, forking three times.
  spray(({ line }) => {
    function fork(x, y, a, length, width, depth) {
      const path = [[x, y]];
      let b = a;
      for (let j = 1; j <= 5; j++) {
        b += 0.2 * (rand() - 0.5);
        path.push([path[j - 1][0] + (length / 5) * cos(b), path[j - 1][1] + (length / 5) * sin(b)]);
      }
      line(path, width, 0.55 + 0.4 * rand());
      if (!depth) return;
      const n = depth === 3 ? 11 : depth === 2 ? 6 : 4;
      for (let i = 0; i < n; i++) {
        const [u, v] = along(path, 0.12 + (0.86 * i) / n), s = i % 2 ? 1 : -1;
        fork(u, v, b + s * (0.45 + 0.4 * rand()), length * (0.5 - 0.22 * (i / n)) * (0.8 + 0.4 * rand()), width * 0.58, depth - 1);
      }
    }
    fork(0.5, 0.99, -PI / 2, 0.92, 0.0125, 3);
  }),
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
sprays.forEach((data, i) => reduce(data, S, over, (i % 2) * cell, floor(i / 2) * cell, cell, cell));

// Rasterise the fine tree orthographically into one impostor cell.
const mesh = crownMesh(), { uv } = mesh.attributes;
const views = [
  { shape: 0, spray: 0, tall: 1.55 },
  { shape: 0, spray: 1, tall: 2.45, birch: true },
  { shape: 1, spray: 2, tall: 2.45 },
  { shape: 2, spray: 2, tall: 2.45 },
  { shape: 0, spray: 3, tall: 1.55 },
  { shape: 0, spray: 3, tall: 2.45, birch: true },
];
function impostor({ shape, spray: sheetIndex, tall, birch }, elevation) {
  const w = atlas.tree[0] * over, h = atlas.tree[1] * over;
  const position = mesh.attributes[["position", "spruce", "pine"][shape]], form = mesh.attributes["form" + shape];
  const out = new Uint8ClampedArray(w * h * 4), depth = new Float32Array(w * h).fill(-99);
  const ce = cos(elevation), se = sin(elevation), high = atlas.high * tall * ce + atlas.wide * se;
  const texture = sprays[sheetIndex];
  const point = (i) => {
    let x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    const leaf = uv.getX(i) >= 0, v = uv.getY(i);
    if (birch) {
      // Keep in step with the droop in the vertex shader.
      const far = hypot(x, z);
      x *= 0.86; z *= 0.86;
      if (leaf) y -= (0.05 + 0.2 * v * v) * min(1, far * 1.6);
    }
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
    if (Math.abs(area) < 1e-6) continue;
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
          if (texture[m + 3] < 110) continue;
          const blue = texture[m + 2] / 255;
          wood = blue < 0.38;
          light *= wood ? 0.45 + 1.2 * blue : 0.45 + 0.75 * ((blue - 0.4) / 0.6);
          n = [n[0] + 0.45 * (texture[m] / 127.5 - 1), n[1] + 0.45 * (texture[m + 1] / 127.5 - 1)];
        } else light = 0.75;
        depth[at] = d;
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
  reduce(impostor(view, (degrees * PI) / 180), w * over, over, 2 * cell + column * w, row * h, w, h);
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
