import { train } from "./train.js";

// The metro surfaces east of the centre. Both tracks from the Kalasatama
// portal past Herttoniemi, map metres (x, z), each in the direction of
// traffic. OpenStreetMap contributors, bundled vector tiles. East of x 4870
// the points come from the published shape of route M1 (HSL), which agrees
// with the map to about a metre where the two overlap.
const pair = (list) => Array.from({ length: list.length / 2 }, (_, i) => list.slice(2 * i, 2 * i + 2));
const east = pair([
  1406,-1653, 1445,-1657, 1482,-1654, 1529,-1644, 1606,-1629, 1698,-1605, 1717,-1599, 1741,-1592, 1765,-1584,
  1803,-1569, 1836,-1554, 1874,-1539, 1936,-1513, 1965,-1502, 1994,-1492, 2026,-1482, 2050,-1476, 2327,-1413,
  2451,-1385, 2703,-1328, 2739,-1320, 2774,-1313, 2805,-1308, 2837,-1305, 2869,-1304, 2926,-1304, 3042,-1314,
  3085,-1320, 3138,-1328, 3189,-1341, 3252,-1362, 3311,-1388, 3364,-1416, 3394,-1435, 3497,-1504, 3539,-1527,
  3607,-1558, 3648,-1573, 3719,-1591, 3935,-1633, 4024,-1650, 4088,-1667, 4163,-1691, 4221,-1714, 4290,-1750,
  4312,-1764, 4368,-1803, 4431,-1854, 4483,-1899, 4522,-1939, 4562,-1975, 4596,-2002, 4639,-2030, 4686,-2056,
  4743,-2081, 4778,-2093, 4850,-2116, 4874,-2126,
  4894,-2134, 4911,-2143, 4931,-2153, 4954,-2167, 4972,-2178, 5014,-2210, 5058,-2253, 5084,-2275, 5096,-2289,
  5156,-2347, 5187,-2381, 5203,-2405, 5218,-2428, 5231,-2450, 5291,-2556, 5393,-2733,
]);
const west = pair([
  5391,-2736, 5289,-2559, 5238,-2471, 5226,-2451, 5213,-2431, 5196,-2408, 5176,-2387, 5165,-2375, 5085,-2298,
  5073,-2287, 5050,-2263, 5006,-2220, 4966,-2185, 4949,-2173, 4928,-2159, 4909,-2147, 4892,-2139, 4873,-2131,
  4848,-2121, 4742,-2085, 4684,-2059, 4637,-2034, 4593,-2005, 4559,-1979, 4519,-1942, 4480,-1904,
  4447,-1873, 4401,-1834, 4366,-1806, 4309,-1768, 4255,-1737, 4202,-1712, 4161,-1697, 4087,-1673, 4022,-1659,
  3783,-1614, 3710,-1600, 3671,-1590, 3626,-1574, 3579,-1555, 3535,-1533, 3482,-1501, 3376,-1428, 3337,-1405,
  3280,-1378, 3220,-1355, 3139,-1333, 3094,-1325, 3041,-1318, 2972,-1312, 2927,-1309, 2853,-1308, 2805,-1312,
  2775,-1317, 2704,-1331, 2413,-1397, 2328,-1416, 2051,-1480, 1995,-1496, 1938,-1516, 1767,-1588, 1720,-1604,
  1608,-1637, 1530,-1654, 1478,-1666, 1434,-1671, 1392,-1668,
]);
// Estimated height of the rails over sea level by map x: out of the rock,
// through the Kalasatama canopy at platform level, over the strait, then
// with the terrain.
const profile = [
  [1390, 1], [1480, 6], [1540, 9.5], [1720, 9.2], [1960, 8.9], [2340, 8.9], [2440, 10.4], [2660, 9.2],
  [2780, 6.9], [2930, 5.4], [3040, 6.6], [3200, 5.7], [3360, 6.7], [3480, 7.9], [3560, 10.4], [3640, 12.4],
  [3980, 12.8], [4060, 11], [4120, 9.3], [4300, 7.2], [4370, 7.3], [4500, 10.3], [4620, 10.9], [4740, 11.5], [4890, 9.9],
  [4935, 10.1], [5012, 12.3], [5170, 12.3], [5240, 10.8], [5300, 11], [5400, 12.4],
];
export const portal = 1532;
// Where the rails cross streets and water on concrete spans.
const spans = [[1752, 2722], [4304, 4378]];
export const raised = (x, z = x) => spans.some(([a, b]) => Math.min(x, z) > a && Math.max(x, z) < b);
// Platforms by map x of their centre. Kalasatama has one outside each track
// and Kulosaari an island between them, both as mapped. At Herttoniemi the
// tracks part around an island. Canopies are [from, to, reach past the
// track centre, height over the rails]. Kalasatama's is in the building data.
export const platformHeight = 0.86, platformReach = 66;
export const stations = [
  { x: 2114, sides: 4.4, soffit: 13.5 },
  { x: 3849, canopy: [3780, 3876, 3.4, 4.75] },
  { x: 5093, canopy: [5042, 5144, -1.25, 4.4] },
];
export function railHeight(x) {
  let i = 1;
  while (i < profile.length - 1 && profile[i][0] < x) i++;
  const [a, h] = profile[i - 1], [b, k] = profile[i];
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return h + (k - h) * t * t * (3 - 2 * t);
}

function compile(points) {
  const legs = [];
  let length = 0;
  for (let i = 1; i < points.length; i++) {
    const [x, z] = points[i - 1], dx = points[i][0] - x, dz = points[i][1] - z;
    const d = Math.hypot(dx, dz);
    legs.push({ x, z, dx: dx / d, dz: dz / d, d, at: length });
    length += d;
  }
  return { legs, length };
}
export const tracks = [compile(east), compile(west)];
for (const track of tracks) {
  // Both tracks run steadily east or west, so x finds the place.
  track.at = (x) => {
    const leg = track.legs.find((l) => (x - l.x) * (x - l.x - l.dx * l.d) <= 0);
    return leg.at + (x - leg.x) / leg.dx;
  };
  track.stops = stations.map((station) => track.at(station.x));
}

// Round the mapped corners by averaging a short stretch either side.
export function trackPoint({ legs, length }, s, out) {
  out[0] = out[1] = 0;
  for (const k of [-9, -3, 3, 9]) {
    const u = Math.min(length, Math.max(0, s + k));
    let i = 0;
    while (i < legs.length - 1 && legs[i + 1].at <= u) i++;
    const leg = legs[i];
    out[0] += (leg.x + leg.dx * (u - leg.at)) / 4;
    out[1] += (leg.z + leg.dz * (u - leg.at)) / 4;
  }
  return out;
}

// Place a body on the surface track that a report belongs to. The report
// itself is untouched. Underground, and off this stretch, there is none.
const { anchors, stations: joints } = train.rail;
const spot = [0, 0], a = [0, 0], b = [0, 0];
const place = { track: null, s: 0 };
export function locate(v) {
  if (!(v.x > portal - 60 && v.x < 5400)) return;
  const h = (v.angle * Math.PI) / 180, fx = Math.sin(h), fz = -Math.cos(h);
  let best = 30;
  place.track = null;
  for (const track of tracks)
    for (const { x, z, dx, dz, d, at } of track.legs) {
      const along = Math.min(d, Math.max(0, (v.x - x) * dx + (v.z - z) * dz));
      const gap = Math.hypot(v.x - x - along * dx, v.z - z - along * dz) + (dx * fx + dz * fz < 0 ? 15 : 0);
      if (gap < best) {
        best = gap;
        place.track = track;
        place.s = at + along;
      }
    }
  if (place.track && place.s >= anchors.tail && place.s <= place.track.length - anchors.tail) return place;
}
export function bodyPose(track, s, out) {
  trackPoint(track, s, spot);
  trackPoint(track, s + anchors.tail / 2, a);
  trackPoint(track, s - anchors.tail / 2, b);
  const yaw = Math.atan2(b[0] - a[0], b[1] - a[1]), c = Math.cos(yaw), n = Math.sin(yaw);
  out.x = spot[0];
  out.z = spot[1];
  out.y = railHeight(out.x);
  out.yaw = yaw;
  for (let i = 0; i < joints.length; i++) {
    trackPoint(track, s - joints[i], a);
    out.offsets[i] = (a[0] - out.x) * c - (a[1] - out.z) * n;
    out.grades[i] = railHeight(a[0]) - out.y;
  }
  return out;
}
export function surfacePose(v, out) {
  const at = locate(v);
  return !!at && !!bodyPose(at.track, at.s, out);
}
