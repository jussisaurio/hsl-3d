// The parts of a vehicle that a phone still draws from high above, see
// presentation/far-bodies.js. The worker that builds the vehicles sorts them out, so
// nothing here may know the page: device.js would bring the renderer along.

// In metres. Wheels, mirrors, lamps and couplings are smaller.
export const small = 0.6;

// The triangles of all parts that are large enough. Parts are what hangs together.
export function largeParts({ position }, index) {
  const rows = new Map(), names = new Map(), chief = [];
  const name = (map, key, fresh) => { if (!map.has(key)) map.set(key, fresh()); return map.get(key); };
  const find = (i) => (chief[i] === i ? i : (chief[i] = find(chief[i])));
  const corner = Array.from({ length: position.count }, (_, i) => {
    // To the millimetre. Two numbers in a row, since three do not fit into one.
    const [x, y, z] = [position.getX(i), position.getY(i), position.getZ(i)].map((v) => Math.round(v * 1000) + 2 ** 19);
    const row = name(rows, x * 2 ** 20 + y, () => rows.size);
    return name(names, row * 2 ** 20 + z, () => chief.push(chief.length) - 1);
  });
  for (let i = 0; i < index.length; i += 3)
    for (const k of [1, 2]) chief[find(corner[index[i + k]])] = find(corner[index[i]]);
  const parts = new Map();
  for (const i of index) {
    const part = find(corner[i]), at = [position.getX(i), position.getY(i), position.getZ(i)];
    const box = parts.get(part) ?? parts.set(part, { low: [...at], high: [...at] }).get(part);
    at.forEach((v, e) => { box.low[e] = Math.min(box.low[e], v); box.high[e] = Math.max(box.high[e], v); });
  }
  const seen = ({ low, high }) => {
    const [, middle] = high.map((v, e) => v - low[e]).sort((a, b) => b - a);
    return middle >= small && high[1] > 1.2;
  };
  return index.filter((_, i) => seen(parts.get(find(corner[index[i - (i % 3)]]))));
}
