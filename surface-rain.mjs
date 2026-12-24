// Display strength from the liquid fraction of the existing FMI sample.
// Do not extrapolate between cells or persist a last wet cell into replay.
export function filmStrength(conditions) {
  if (
    !conditions ||
    !(conditions.rate > 0) ||
    !Number.isFinite(conditions.rate)
  )
    return 0;
  const liquid = 1 - conditions.snow;
  if (!(liquid > 0 && liquid <= 1)) return 0;
  return liquid * Math.sqrt(conditions.rate / (conditions.rate + 1.2));
}

// Streets get wet within seconds and dry over a minute. Reset on a long pause
// or distant camera jump. `rise` and `fall` are time constants in ms.
export function surfaceRain(rise = 2200, fall = 14000) {
  let level = 0,
    last = -Infinity,
    x = 0,
    z = 0;
  return (now, target, eye) => {
    const dt = now - last;
    if (dt < 0 || dt > 1000 || (eye.x - x) ** 2 + (eye.z - z) ** 2 > 120 ** 2)
      level = target;
    else if (target !== level)
      level += (target - level) * (1 - Math.exp(-dt / (target > level ? rise : fall)));
    if (Math.abs(level - target) < 0.002) level = target;
    x = eye.x;
    z = eye.z;
    last = now;
    return level;
  };
}
