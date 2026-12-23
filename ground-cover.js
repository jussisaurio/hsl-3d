import { cover, coverSide } from "./domain/paving-layers.js";
import { roadWidths } from "./domain/street-strips.js";
import { tileSize } from "./domain/grid.js";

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

// What lies on the ground, from the vector map. Later paint wins. The
// widths of pavements and paths are typical ones, not surveyed.
export function paintCover(layers) {
  const canvas = new OffscreenCanvas(coverSide, coverSide);
  const c = canvas.getContext("2d");
  c.fillStyle = "#000";
  c.fillRect(0, 0, coverSide, coverSide);
  c.scale(coverSide / tileSize, coverSide / tileSize);
  c.lineJoin = c.lineCap = "round";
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
  function fill(path, kind) {
    c.fillStyle = colour(kind);
    c.fill(path, "evenodd");
  }
  function stroke(path, kind, width) {
    c.strokeStyle = colour(kind);
    c.lineWidth = width;
    c.stroke(path);
  }
  each("landuse", (path, p) => {
    if (land[p.class]) fill(path, land[p.class]);
  });
  each("landcover", (path, p) => {
    const kind = p.class === "rock" ? cover.rock : p.class === "sand" ? cover.gravel : cover.grass;
    fill(path, kind);
    // Neighbouring beds were digitised with slivers between them.
    stroke(path, kind, 1);
  });
  const walk = (p) => p.class === "path" && !p.brunnel && p.subclass !== "steps";
  each("transportation", (path, p, type) => {
    if (type === 2 && walk(p))
      stroke(path, p.surface === "unpaved" ? cover.gravel : p.subclass === "pedestrian" ? cover.slabs : cover.yard,
        p.subclass === "pedestrian" ? 4.5 : 2.8);
  });
  each("transportation", (path, p, type) => {
    const width = roadWidths[p.class];
    if (type === 2 && width > 5 && p.brunnel !== "tunnel") stroke(path, cover.slabs, width + 9);
  });
  each("transportation", (path, p, type, size) => {
    if (type !== 3 || !walk(p)) return;
    fill(path, p.subclass !== "pedestrian" ? cover.slabs : size() > openSquare ? cover.fan : cover.rows);
  });
  // Soften over a pixel so that slanted edges come out straight.
  const soft = new OffscreenCanvas(coverSide, coverSide).getContext("2d", { willReadFrequently: true });
  soft.filter = "blur(.8px)";
  soft.drawImage(canvas, 0, 0);
  const pixels = new Uint32Array(soft.getImageData(0, 0, coverSide, coverSide).data.buffer);
  const packed = new Uint16Array(pixels.length);
  for (let i = 0; i < pixels.length; i++) {
    const v = pixels[i];
    packed[i] = ((v & 0xf8) << 8) | ((v & 0xf800) >> 5) | ((v & 0xf80000) >> 18) | 1;
  }
  return packed;
}
