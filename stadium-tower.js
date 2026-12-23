// Olympic Stadium tower, 1938: a slim white shaft, 72.71 m, with a glazed
// stair, rounded landings and the lookout deck near the top.
const white = [0xf4f3ec], shade = [0xd8d8d2], glass = [0x4d565a, 3], steel = [0x5e6a6c, 1], deck = [0xb9b8b1];
const base = 9, top = 81.8;

export function stadiumTowerModel(kit) {
  const { detail, box, lathe, sweep, rod } = kit;
  // Flat towards the arena, half round towards the city.
  const plan = (grow) => {
    const points = [[-2.35 - grow, 3.3 + grow], [2.35 + grow, 3.3 + grow]], n = 14;
    for (let i = 0; i <= n; i++) {
      const a = Math.PI * i / n;
      points.push([Math.cos(a) * (2.35 + grow), -0.95 - Math.sin(a) * (2.4 + grow)]);
    }
    return points;
  };
  sweep(plan(0), [[0.5, base - 3], [0.5, base + 1], [0, base + 1.1], [0, 76.2]], white);
  // Stair light runs the full height of the city side.
  box(0, 45, -3.28, 1.5, 62, 0.24, glass);
  detail(() => {
    for (let y = 15; y < 76; y += 1.9) box(0, y, -3.36, 1.6, 0.16, 0.24, white);
    for (const s of [-1, 1]) {
      box(s * 0.78, 45, -3.36, 0.12, 62, 0.22, shade);
      for (let y = 18; y < 74; y += 3.8) { box(s * 2.36, y, 1.4, 0.06, 1.5, 0.8, glass); box(s * 2.39, y - 0.82, 1.4, 0.12, 0.1, 1, shade); }
    }
    for (let y = 17; y < 74; y += 3.8) { box(0, y, 3.32, 1.2, 1.3, 0.06, glass); box(0, y - 0.7, 3.36, 1.5, 0.1, 0.14, shade); }
  });
  // Cantilevered decks with rails, then the capped lantern.
  for (const y of [71.4, 76.2]) {
    sweep(plan(0.75), [[-1.2, y - 0.35], [-0.2, y - 0.3], [0, y - 0.12], [0, y + 0.1], [-2.6, y + 0.12]], white);
    detail(() => {
      const rail = plan(0.68);
      for (const h of [0.45, 0.8, 1.15]) for (let i = 0; i < rail.length; i++) {
        const a = rail[i], b = rail[(i + 1) % rail.length];
        rod([a[0], y + h, a[1]], [b[0], y + h, b[1]], h > 1 ? 0.05 : 0.025, steel, 4);
      }
      for (const [x, z] of rail) rod([x, y, z], [x, y + 1.15, z], 0.03, steel, 4);
    });
  }
  sweep(plan(-0.55), [[0, 76.2], [0, 77.1]], white);
  sweep(plan(-0.62), [[0, 77.1], [0, 79.3]], glass);
  detail(() => { for (const [x, z] of plan(-0.58)) box(x, 78.2, z, 0.12, 2.3, 0.12, white); });
  sweep(plan(0.35), [[-0.9, 79.2], [0, 79.3], [0, 79.75], [-0.3, 79.85], [-2.9, 80]], white);
  sweep(plan(-1), [[0, 79.8], [0, top - 0.4], [0.2, top - 0.35], [0.2, top], [-1.2, top + 0.05]], shade);
  lathe(0, 0, [[0.09, top], [0.05, top + 7], [0.02, top + 7.1]], steel, 8);
  lathe(0, 0, [[0.02, top + 7], [0.16, top + 7.15], [0.02, top + 7.35]], [0xffc95e, 12], 8);
  box(0, base + 1.8, 3.6, 3.4, 3.6, 0.8, deck);
  box(0, base + 1.6, 4.02, 2.2, 2.6, 0.08, glass);
}

export function stadiumTowerLamps() {
  const lamps = [];
  for (const [x, z] of [[-9, 0], [9, 0], [0, -11], [0, 11], [-7, -9], [7, -9]])
    lamps.push([x, 12, z, 2.2, 15], [x * 0.85, 40, z * 0.85, 1, 16], [x * 0.7, 66, z * 0.7, 1.1, 9]);
  return lamps;
}
