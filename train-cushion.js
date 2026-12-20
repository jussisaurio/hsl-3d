import { BufferGeometry, Float32BufferAttribute } from "three";

// A shared padded front, bevel, side and flat mounting surface. Each face
// is a quad in the order expected by the baked carriage light charts.
export function trainCushion(width, height, depth, pitch = 0) {
  const pos = [],
    uv = [];
  function rectangle(inset, z) {
    const x = width / 2 - inset,
      y = height / 2 - inset;
    return [
      [-x, -y, z],
      [x, -y, z],
      [x, y, z],
      [-x, y, z],
    ];
  }
  function quad(a, b, c, d) {
    pos.push(...a, ...b, ...d, ...b, ...c, ...d);
    uv.push(0, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1);
  }
  const r = 0.023;
  const back = rectangle(0, -depth / 2),
    edge = rectangle(0, depth / 2 - r),
    pad = rectangle(r, depth / 2);
  quad(...pad);
  quad(back[3], back[2], back[1], back[0]);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    quad(back[i], back[j], edge[j], edge[i]);
    quad(edge[i], edge[j], pad[j], pad[i]);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g.rotateX(pitch);
}
