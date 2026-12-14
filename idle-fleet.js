// The active map may see far beyond its target on a shallow pitch. Use
// the same 3D horizon as fleet(), plus one camera radius and 300 m guard.
// Ferries have their own distant horizon and always stay in the set.
export function idleFleet() {
  const local = [], poses = [];
  let previous,
    until = -Infinity,
    cx,
    cz,
    range;
  return {
    poses,
    begin(streams, time, x, z, distance) {
      if (
        distance &&
        streams === previous &&
        x === cx &&
        z === cz &&
        distance === range &&
        time >= until - 0.5 &&
        time < until
      )
        return local;
      previous = distance ? streams : null;
      cx = x;
      cz = z;
      range = distance;
      poses.length = local.length = 0;
      until = time + 0.5;
      return null;
    },
    add(stream, vehicle) {
      if (!range) return;
      const radius = Math.max(3600, range * 2.7) + range + 300;
      if (
        vehicle.mode === "ferry" ||
        (vehicle.x - cx) ** 2 + (vehicle.z - cz) ** 2 <= radius * radius
      ) {
        local.push(stream);
        poses.push(vehicle);
      }
    },
  };
}
