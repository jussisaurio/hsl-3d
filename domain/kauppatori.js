import { compileMarket } from "./market.js";

// Helsinki Ortoilmakuva_2025_5cm, resampled crop. Group centres are image
// pixels. Rows run north to south. A lone row faces south unless marked.
// Colours, merchandise and bounce strengths are simulated.
export const survey = {
  crop: {
    x: 750,
    z: 726,
    pixelsWide: 1600,
    pixelsHigh: 640,
    metresPerPixel: 0.1,
  },
  yaw: 0.046,
  pitchX: 3.1,
  pitchZ: 3.08,
  canopies: {
    o: { color: [0.996, 0.464, 0.092], bounce: 1, goods: "produce" },
    c: { color: [0.954, 0.779, 0.496], bounce: 0.49, goods: "textiles" },
    w: { color: [0.94, 0.935, 0.914], bounce: 0.08, goods: "textiles" },
  },
  groups: [
    [262, 111, "oo/oo"],
    [444, 116, "cc"],
    [762, 98, "ww"],
    [851, 96, "ww"],
    [938, 89, "ww"],
    [358, 203, "co/co"],
    [464, 199, "o/o"],
    [537, 195, "oo/oo"],
    [675, 187, "cc/cc"],
    [748, 184, "c/c"],
    [870, 190, "w"],
    [929, 157, "w"],
    [964, 187, "w"],
    [174, 307, "ooo/ oo"],
    [271, 302, "oc/oo"],
    [347, 298, "c/o"],
    [437, 293, "o/o"],
    [541, 288, "oo/oo"],
    [787, 275, "o/o"],
    [859, 274, "oc/oc"],
    [949, 272, "oo/oo"],
    [990, 373, "ww", "north"],
    [1074, 360, "o", "north"],
    [1159, 81, "w"],
    [1162, 141, "w"],
    [1269, 154, "w /ww"],
    [1377, 164, "w"],
    [1452, 159, "ww"],
    [1183, 258, "w /ww"],
    [1273, 254, "ww/w "],
    [1364, 248, "ww/w "],
    [1453, 244, "ww/ww"],
    [1415, 342, "w", "north"],
    [1492, 340, "ww", "north"],
    [1343, 510, "oo/oo"],
    [1452, 515, "oo/oo/o "],
  ],
  // Photographed roof and shadow masks in the skewed paving frame.
  apron: {
    x: 825,
    z: 749,
    patches: [
      [0, -2, 75, 18],
      [48, 21, 41, 23],
    ],
  },
  // Simulated walking lanes in scene metres, density and height offset.
  lanes: [
    [754, 743, 780, 741.8, 7, 0],
    [772, 750.8, 828, 748.6, 9, 0],
    [753, 763.8, 826, 760.34, 8, 0],
    [809.3, 739.9, 809.9, 751.5, 4, 0],
    [863, 746.9, 896, 745.45, 7, 0],
    [861, 757.5, 899, 755.8, 7, 0],
    [872.1, 741.3, 872.6, 753, 4, 0],
    [854, 765.8, 894, 764.2, 6, 0],
    [822, 730.3, 847, 729.2, 6, 0],
  ],
};

export const kauppatori = compileMarket(survey);
