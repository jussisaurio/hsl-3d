import * as T from "three";

// Moulded parts shared by the street and rail cabs. Z grows towards the driver.
function indexed(pos, uv, index) {
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

// One skin from the windscreen, over the top and down to the knees. The
// section bows towards the driver at both ends, like a real cockpit.
const profile = [[0, 1.36], [0.006, 1.47], [0.03, 1.515], [0.09, 1.531], [0.24, 1.533],
  [0.4, 1.53], [0.455, 1.518], [0.486, 1.488], [0.496, 1.44], [0.468, 1.2], [0.45, 0.9]];
export function dashboard(width, bow, lift, rows = profile.length) {
  const columns = 8;
  const pos = [], uv = [], index = [];
  for (let j = 0; j < rows; j++)
    for (let i = 0; i <= columns; i++) {
      const u = (2 * i) / columns - 1, [z, y] = profile[j];
      pos.push((u * width) / 2, y + lift * u ** 4 * Math.min(1, z * 6), z + bow * u ** 4 * Math.min(1, z * 3));
      uv.push(i / columns, j / (rows - 1));
      if (i < columns && j < rows - 1) {
        const a = j * (columns + 1) + i, b = a + columns + 1;
        index.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
  return indexed(pos, uv, index);
}

// A closed cowl over an instrument panel. The skin turns around a rounded
// lip and returns inside, so no edge is ever a bare sheet. Its sides lean
// back at the foot and end below the dash.
export function cowl(width, height, depth) {
  const r = Math.min(0.045, height * 0.4), foot = -0.012;
  const arch = (inset) => {
    const w = width / 2 - inset, h = height - inset, k = r - inset;
    const bend = (s, a) => [s * (w - k + k * Math.cos(a)), h - k + k * Math.sin(a)];
    return [[-w, foot], ...[0, 0.5, 1].map((t) => bend(-1, (t * Math.PI) / 2)),
      ...[1, 0.5, 0].map((t) => bend(1, (t * Math.PI) / 2)), [w, foot]];
  };
  // Inset, depth: back edge, outer edge, crown of the lip, inner edge. The
  // screen housing fills the inside.
  const layers = [[0.004, 0], [0, depth - 0.005], [0.007, depth], [0.019, depth - 0.008]];
  const pos = [], uv = [], index = [], count = 8;
  layers.forEach(([inset, z], j) =>
    arch(inset).forEach(([x, y], i) => {
      const lean = j ? 0.028 * (1 - Math.max(0, y) / height) ** 1.5 : 0;
      pos.push(x, y, z - lean);
      uv.push(i / (count - 1), j / 3);
      if (!j || !i) return;
      const a = (j - 1) * count + i - 1, b = a + count;
      index.push(a, b, a + 1, a + 1, b, b + 1);
    }));
  return indexed(pos, uv, index);
}

// Two visible faces of a switch cap. Whole steps of U select its symbol.
const captions = [];
export function caption(symbol) {
  if (!captions[symbol]) {
    const g = new T.BoxGeometry(), { uv } = g.attributes;
    for (let i = 0; i < uv.count; i++) uv.setX(i, symbol + 0.002 + 0.996 * uv.getX(i));
    g.setIndex(Array.from(g.index.array).filter((_, i) => (i >= 12 && i < 18) || (i >= 24 && i < 30)));
    captions[symbol] = g;
  }
  return captions[symbol];
}
