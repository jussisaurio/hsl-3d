import * as T from "three";

// Temppeliaukio, the church cut into the bedrock: a ring of blasted stone,
// a glazed ring of fins and the wide copper dome. Centre and heights come
// from the survey; the stones themselves are illustrative.
const rock = [0x9a8f86, 17], rubble = [0xa99d92, 17], pale = [0xb7aca1, 17], concrete = [0xb8b4ab], glass = [0x6d7a80, 13], copper = [0x86a294, 9], edge = [0x7a6a58, 1];
const cx = 6.8, cz = -8.1, rim = 31.1, dome = [11.9, 33.7, 36.95];
const noise = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

export function rockChurchModel({ at, detail, box, lathe, add }, surface) {
  // Quarried blocks: a box with every corner knocked about.
  function stone(x, y, z, w, h, d, seed, mat) {
    const g = new T.BoxGeometry(w, h, d).toNonIndexed(), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const k = (p.getX(i) > 0) + 2 * (p.getY(i) > 0) + 4 * (p.getZ(i) > 0) + seed * 8;
      p.setXYZ(i, p.getX(i) * (0.68 + 0.5 * noise(k, 1)), p.getY(i) * (0.66 + 0.5 * noise(k, 2)), p.getZ(i) * (0.68 + 0.5 * noise(k, 3)));
    }
    g.rotateZ((noise(seed, 4) - 0.5) * 0.4).rotateY(noise(seed, 5) * 6.3);
    g.computeVertexNormals();
    add(g, x, y, z, mat);
  }
  // Broken faces rather than a smooth skin.
  function crag(point, columns, rows, mat) {
    const points = [], put = (i, j) => points.push(new T.Vector3(...point(i / columns, j / rows)));
    for (let j = 0; j < rows; j++) for (let i = 0; i < columns; i++) {
      const turn = noise(i, j) > 0.5;
      for (const [a, b] of turn ? [[0, 0], [1, 0], [0, 1], [0, 1], [1, 0], [1, 1]] : [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) put(i + a, j + b);
    }
    const g = new T.BufferGeometry().setFromPoints(points);
    g.computeVertexNormals();
    add(g, 0, 0, 0, mat);
  }
  // A rough outline: the wall follows the oval ring of the survey.
  const reach = (a) => 20.6 + 1.1 * Math.cos(2 * a) + 0.7 * Math.sin(3 * a + 1) + 0.45 * Math.sin(11 * a) + 0.3 * Math.sin(23 * a + 2);
  const foot = (x, z) => surface(x, z) - 1;
  crag((s, t) => {
    const k = Math.round(s * 96) % 96, a = s * Math.PI * 2, r = reach(a), jag = t < 1 ? 1.1 * noise(k, Math.round(t * 5)) : 0.5 * noise(k, 5);
    const out = r + 2.6 * (1 - t) ** 2 - 0.9 * t + jag, x = cx + Math.sin(a) * out, z = cz + Math.cos(a) * out, low = Math.min(foot(x, z), 27);
    return [x, low + (rim - 0.5 + 0.7 * noise(Math.round(s * 96) % 96, 9) - low) * t, z];
  }, 96, 5, rock);
  crag((s, t) => {
    const k = Math.round(s * 96) % 96, a = s * Math.PI * 2, r = reach(a) - 0.9 + 0.5 * noise(k, 5), x = r + (15.2 - r) * t;
    return [cx + Math.sin(a) * x, (rim - 0.5 + 0.7 * noise(k, 9)) * (1 - t) + 30.9 * t + 0.45 * Math.sin(t * Math.PI) * noise(k, Math.round(t * 3)), cz + Math.cos(a) * x];
  }, 96, 3, rubble);
  for (let i = 0; i < 74; i++) {
    const a = i / 74 * Math.PI * 2, r = reach(a) - 1 + 0.7 * noise(i, 1), w = 1.3 + 1.1 * noise(i, 2);
    stone(cx + Math.sin(a) * r, rim + 0.1 + 0.4 * noise(i, 3), cz + Math.cos(a) * r, w, 0.9 + 0.7 * noise(i, 4), 1.1 + 0.6 * noise(i, 6), i, i % 3 ? rubble : pale);
  }
  detail(() => {
    for (let i = 0; i < 230; i++) {
      const a = noise(i, 11) * Math.PI * 2, t = noise(i, 12), top = i % 3, r = top ? 15.6 + (reach(a) - 17.2) * t : reach(a) + 2.6 + 2.4 * t;
      const x = cx + Math.sin(a) * r, z = cz + Math.cos(a) * r, w = 0.5 + 0.9 * noise(i, 13);
      stone(x, top ? 31.05 : foot(x, z) + 1 + w * 0.2, z, w, w * 0.7, w * 0.9, i + 100, i % 4 ? rubble : pale);
    }
  });
  at(cx, 0, cz, 0, () => {
    // Concrete curb, a sloping ring of glass and its fins.
    lathe(0, 0, [[15.5, 30.6], [15.5, 31.35], [15.1, 31.35], [15.05, 30.9]], concrete, 72);
    lathe(0, 0, [[15.05, 31.2], [13.4, 32.5], [dome[0] - 0.1, dome[1] - 0.05]], glass, 72);
    const slope = Math.atan2(dome[1] - 31.2, 15.05 - dome[0]);
    for (let i = 0; i < 90; i++) at(0, 0, 0, i * Math.PI / 45, () => {
      const put = () => box(0, 32.55, 13.45, 0.13, 0.42, 4.1, concrete, slope);
      if (i % 2) detail(put); else put();
    });
    lathe(0, 0, [[dome[0] + 0.25, dome[1] - 0.25], [dome[0] + 0.3, dome[1] + 0.05], [dome[0], dome[1] + 0.12]], edge, 72);
    const rows = [];
    for (let i = 0; i <= 9; i++) { const t = i / 9; rows.push([Math.max(0.02, dome[0] * (1 - t)), dome[1] + 0.12 + (dome[2] - dome[1]) * (1 - (1 - t) ** 2.1)]); }
    lathe(0, 0, rows, copper, 72);
    lathe(0, 0, [[0.5, dome[2] + 0.05], [0.4, dome[2] + 0.35], [0.01, dome[2] + 0.4]], edge, 12);
  });
}

export function rockChurchLamps() {
  const lamps = [];
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8;
    lamps.push([cx + Math.sin(a) * 25, 28.4, cz + Math.cos(a) * 25, 1.35, 8], [cx + Math.sin(a) * 14.2, 33, cz + Math.cos(a) * 14.2, 0.4, 4]);
  }
  return lamps;
}
