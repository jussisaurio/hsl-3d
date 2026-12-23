import * as T from "three";

// The harbour wheel at Katajanokka: 40 m tall with thirty cabins. One is
// a sauna, so it is timber brown. +z faces the South Harbour.
const white = [0xf1f4f5, 1], steel = [0xc6d0d4, 1], blue = [0x2c6da3], glass = [0x4d565a, 3], timber = [0x8a5a35],
  bulb = [0xeaf4ff, 15], deck = [0x8c7a66], dark = [0x2b3338];
const hub = 21.6, radius = 18, foot = 1.6;

export function skyWheelModel(kit) {
  const { at, detail, box, lathe, rod, add } = kit;
  const spoke = (a, r, z) => [Math.sin(a) * r, hub + Math.cos(a) * r, z];
  for (const z of [-1.15, 1.15]) {
    for (const r of [radius, radius - 1.5]) add(new T.TorusGeometry(r, 0.13, 6, 90), 0, hub, z, white);
    add(new T.TorusGeometry(radius - 0.75, 0.07, 4, 90), 0, hub, z * 1.12, bulb);
    for (let i = 0; i < 30; i++) {
      const a = i * Math.PI / 15;
      rod(spoke(a, 1, z * 0.7), spoke(a, radius, z), 0.055, i % 2 ? white : bulb, 4);
    }
  }
  detail(() => {
    for (let i = 0; i < 60; i++) {
      const a = i * Math.PI / 30, b = a + Math.PI / 30;
      for (const z of [-1.15, 1.15]) rod(spoke(a, i % 2 ? radius : radius - 1.5, z), spoke(b, i % 2 ? radius - 1.5 : radius, z), 0.05, steel, 4);
      if (i % 2) for (const r of [radius, radius - 1.5]) rod(spoke(a, r, -1.15), spoke(a, r, 1.15), 0.06, steel, 4);
    }
  });
  add(new T.CylinderGeometry(1.25, 1.25, 2.6, 24).rotateX(Math.PI / 2), 0, hub, 0, white);
  add(new T.CylinderGeometry(0.6, 0.6, 7, 16).rotateX(Math.PI / 2), 0, hub, 0, steel);
  for (let i = 0; i < 30; i++) {
    const a = (i + 0.5) * Math.PI / 15, [x, y] = spoke(a, radius + 0.35, 0), sauna = i === 4;
    at(x, y - 1.35, 0, 0, () => {
      const body = sauna ? timber : i % 5 ? white : blue;
      box(0, -0.72, 0, 1.55, 0.6, 1.85, body);
      box(0, 0.1, 0, 1.42, 1.1, 1.72, sauna ? timber : glass);
      box(0, 0.76, 0, 1.6, 0.2, 1.9, body);
      detail(() => {
        for (const s of [-1, 1]) for (const t of [-1, 1]) box(s * 0.72, 0.1, t * 0.87, 0.1, 1.2, 0.1, body);
        for (const t of [-1, 1]) rod([0, 0.8, t * 0.8], [0, 1.35, t * 1.05], 0.05, steel, 4);
        if (sauna) box(0, 0.15, 0.88, 0.8, 0.5, 0.06, glass);
      });
    });
  }
  // A-frames, braces, boarding deck and ticket kiosk.
  for (const z of [-1, 1]) {
    for (const x of [-1, 1]) {
      rod([x * 8.6, foot, z * 5.2], [x * 0.35, hub, z * 3], 0.42, white, 10, 0.3);
      box(x * 8.6, foot + 0.1, z * 5.2, 2, 0.8, 2, deck);
    }
    rod([-4.4, foot + 10.2, z * 4.1], [4.4, foot + 10.2, z * 4.1], 0.16, white, 6);
  }
  box(0, foot + 0.35, 0, 22, 0.7, 12.5, deck);
  box(0, foot + 0.72, 0, 22.2, 0.06, 12.7, [0x9d8a73]);
  box(0, foot + 1.1, 0, 7, 0.8, 3.4, dark);
  box(7.8, foot + 2.1, 7.4, 4.2, 2.8, 2.4, white);
  box(7.8, foot + 2.3, 8.62, 3, 1.3, 0.06, glass);
  box(7.8, foot + 3.6, 7.6, 4.8, 0.2, 3.2, blue);
  detail(() => {
    for (const z of [-6.2, 6.2]) for (const h of [0.55, 1.05]) box(z > 0 ? -3 : 0, foot + 0.7 + h, z, z > 0 ? 15.8 : 22, 0.05, 0.05, steel);
    for (let x = -11; x <= 11; x += 1.6) for (const z of [-6.2, 6.2]) if (z < 0 || x < 5) box(x, foot + 1.25, z, 0.06, 1.1, 0.06, steel);
    for (let i = 0; i < 4; i++) box(-8, foot + 0.6 - i * 0.18, 6.5 + i * 0.34, 3, 0.18, 0.4, deck);
  });
}

export function skyWheelLamps() {
  return [[-10, 2.6, 7, 1, 9], [10, 2.6, 7, 1, 9], [-10, 2.6, -7, 1, 9], [10, 2.6, -7, 1, 9], [0, 3, 8, 1.2, 14], [0, 3, -8, 1.2, 14]];
}
