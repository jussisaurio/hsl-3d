// The mesh writer stores face depth in the fractional part of the skin
// finish. Keep the integer tags stable for packed cabin geometry.
export const headFinish = { skin: 22, fallback: 23, hair: 24, ear: 25 };
export const faceDepthOrigin = headFinish.skin + 0.25;

// Street joints control motion and pigmentation. The same geometry in a
// cabin uses baked colours and swaps only facial detail for a loaded photo.
export const headParts = {
  scalp: { joint: 1, finish: headFinish.skin, cap: true },
  ear: { joint: 1, finish: headFinish.ear },
  innerEar: { joint: 18, finish: headFinish.ear, colour: "#985b51" },
  hair: { joint: 2, finish: headFinish.hair, colour: "#523e34", cap: true },
  shadow: { joint: 11, finish: headFinish.fallback, colour: "#21191a" },
  brow: { joint: 12, finish: headFinish.fallback, colour: "#3a2a27" },
  lip: { joint: 13, finish: headFinish.fallback, colour: "#985b51" },
  eye: { joint: 14, finish: headFinish.fallback, colour: "#dbcbaf" },
  locks: { joint: 15 },
  cuff: { joint: 16 },
  glasses: { joint: 17 },
  tail: { joint: 19 },
};
