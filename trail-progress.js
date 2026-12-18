export function followPath(path) {
  let index = 1;
  const result = {};
  return (x, z) => {
    while (
      index < path.length - 1 &&
      Math.hypot(path[index][0] - x, path[index][1] - z) < 2.2
    )
      index++;
    const [a, b] = path[index - 1],
      [u, v] = path[index];
    const dx = u - a,
      dz = v - b;
    const t = Math.min(
      1,
      Math.max(0, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1)),
    );
    if (Math.hypot(x - a - dx * t, z - b - dz * t) > 13) return;
    let length = 0,
      flag = 0,
      look = false;
    for (let i = index; i < path.length; i++) {
      const [m, n, f] = path[i];
      if (length < 11) flag |= f;
      const px = i === index ? x : path[i - 1][0],
        pz = i === index ? z : path[i - 1][1];
      const d = Math.hypot(m - px, n - pz);
      if (!look && (length + d >= 4 || i === path.length - 1)) {
        const fraction = Math.min(1, (4 - length) / (d || 1));
        result.x = px + (m - px) * fraction;
        result.z = pz + (n - pz) * fraction;
        look = true;
      }
      length += d;
    }
    result.distance = Math.round(length);
    result.text =
      length < 5
        ? "At stop"
        : flag & 2
          ? "Steps ahead"
          : flag & 1
            ? "Crossing ahead"
            : "Est. walk";
    return result;
  };
}
