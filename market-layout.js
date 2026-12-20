// Digitised from Helsinki Ortoilmakuva_2025_5cm, 1600 x 640 crop
// covering [750,726]–[910,790] in local metres. The characters run
// north to south, one row of roof peaks at a time.
const groups = [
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
  [990, 373, "ww"],
  [1074, 360, "o"],
  [1159, 81, "w"],
  [1162, 141, "w"],
  [1269, 154, "w /ww"],
  [1377, 164, "w"],
  [1452, 159, "ww"],
  [1183, 258, "w /ww"],
  [1273, 254, "ww/w "],
  [1364, 248, "ww/w "],
  [1453, 244, "ww/ww"],
  [1415, 342, "w"],
  [1492, 340, "ww"],
  [1343, 510, "oo/oo"],
  [1452, 515, "oo/oo/o "],
];
const yaw = 0.046,
  cos = Math.cos(yaw),
  sin = Math.sin(yaw);
export const stalls = [];
for (const [cx, cy, pattern] of groups) {
  const rows = pattern.split("/");
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) {
      if (row[i] === " ") continue;
      const u = (i - (row.length - 1) * 0.5) * 3.1,
        v = (j - (rows.length - 1) * 0.5) * 3.08;
      stalls.push({
        x: 750 + cx * 0.1 + u * cos + v * sin,
        z: 726 + cy * 0.1 + v * cos - u * sin,
        tone: row[i],
        yaw,
        front: j === 0 && (rows.length > 1 || cy > 220) ? -1 : 1,
      });
    }
  });
}
export const marketLanes = [
  [754, 743, 780, 741.8, 7, 0],
  [772, 750.8, 828, 748.6, 9, 0],
  [753, 763.8, 826, 760.34, 8, 0],
  [809.3, 739.9, 809.9, 751.5, 4, 0],
  [863, 746.9, 896, 745.45, 7, 0],
  [861, 757.5, 899, 755.8, 7, 0],
  [872.1, 741.3, 872.6, 753, 4, 0],
  [854, 765.8, 894, 764.2, 6, 0],
  [822, 730.3, 847, 729.2, 6, 0],
];
export function obstructed(x, z, padding = 1.92) {
  return (
    x > 750 &&
    x < 905 &&
    z > 730 &&
    z < 785 &&
    stalls.some(
      (s) => Math.abs(s.x - x) < padding && Math.abs(s.z - z) < padding,
    )
  );
}
export function crossesStalls(p) {
  // Almost all of the central tile's pedestrian routes miss the market.
  // Reject them before walking the full length in 60 cm steps.
  const x = p.x + p.dz * p.offset,
    z = p.z - p.dx * p.offset;
  const u = x + p.dx * p.length,
    v = z + p.dz * p.length;
  if (
    Math.max(x, u) < 750 ||
    Math.min(x, u) > 905 ||
    Math.max(z, v) < 730 ||
    Math.min(z, v) > 785
  )
    return false;
  const n = Math.ceil(p.length / 0.6);
  for (let j = 0; j <= n; j++) {
    const t = (j * p.length) / n;
    if (
      obstructed(
        p.x + t * p.dx + p.dz * p.offset,
        p.z + t * p.dz - p.dx * p.offset,
        2.4,
      )
    )
      return true;
  }
  return false;
}

// Steering can push shoppers into a stall. Resolve that before collision
// checks and any filtering or truncation of the presentation list.
export function clearMarketStalls(actors) {
  for (const p of actors) {
    if (p.market && !p.seller && obstructed(p.px, p.pz)) {
      p.px = p.ax;
      p.pz = p.az;
    }
  }
}
