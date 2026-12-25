// What turns under the floor of a metro train, from its speed.
//
// Published: M100 (cars 101 to 184) was the first metro in the world with an
// inverter and motors for three phases, built with thyristors by Strömberg,
// 125 kW a motor, wheels of 840 mm. M200 (201 to 224) has transistors by
// Alstom and motors of 115 kW, M300 (301 to 325) transistors by CAF, motors of
// 230 kW with four poles and a gear of 7.44, both on wheels of 850 mm that
// wear down to 760.
// Assumed, because nobody writes about it: the other two gears, and at which
// frequencies the inverters switch. Thyristors are slow, so M100 has to shift
// through its patterns from the start. Transistors hold one steady note far
// into the run and shift only then.
const worn = 0.805, slip = 1.1;
const series = {
  M100: { wheel: 0.8, gear: 6.2, late: 3, shifts: [[7, "pulse21"], [13, "pulse15"], [24, "pulse9"], [42, "pulse5"], [60, "pulse3"], [Infinity, "pulse1"]] },
  M200: { wheel: worn, gear: 7.44, late: 1.6, carrier: 820, shifts: [[38, "carrier"], [60, "pulse15"], [88, "pulse9"], [110, "pulse5"], [Infinity, "pulse1"]] },
  M300: { wheel: worn, gear: 7.44, late: 1, carrier: 1320, shifts: [[62, "carrier"], [90, "pulse15"], [118, "pulse9"], [Infinity, "pulse1"]] },
};
export const drivePatterns = ["carrier", "pulse21", "pulse15", "pulse9", "pulse5", "pulse3", "pulse1"];

// The feed calls a train by its operator and its first car: "50-319".
export function metroSeries(id) {
  const car = Number(/(\d{3})$/.exec(String(id ?? ""))?.[1]);
  return car >= 101 && car <= 184 ? "M100" : car >= 201 && car <= 224 ? "M200" : "M300";
}

// `last` is the pattern in use. A shift down waits until the speed is clearly
// below the one of the shift up, or a train at that speed would dither.
export function metroDrive(name, speed, effort, last) {
  const { wheel, gear, late, carrier = 0, shifts } = series[name];
  const wheelHz = speed / (Math.PI * wheel), motorHz = wheelHz * gear;
  const push = Math.max(-1, Math.min(1, effort / 1.1));
  const current = Math.max(0, 2 * motorHz + slip * push);
  let i = shifts.findIndex(([top]) => current < top);
  const held = shifts.findIndex(([, pattern]) => pattern === last);
  if (held === i + 1 && current > shifts[i][0] * 0.94) i = held;
  // Coasting leaves the motors almost idle. Close to a stop the brakes on the
  // wheels take over, on the oldest trains earliest.
  const idle = speed < 0.05 && push <= 0;
  const fade = push < 0 ? Math.max(0, Math.min(1, (speed - 0.4 * late) / late)) : 1;
  return { wheelHz, motorHz, current, carrier, pattern: shifts[i][1], load: idle ? 0 : (0.16 + 0.84 * Math.min(1, Math.abs(push) * 1.25)) * fade, friction: push < 0 ? -push * (1 - 0.75 * fade) : 0 };
}

// When each axle near the listener meets a gap in the rail: metres of track
// after the first one, and how close it is. Cars of 22.1 m, 2.2 m between the
// axles of a bogie (published); 15 m between bogies is assumed. `seat` is the
// place in the car, metres from its middle.
export function axleStrikes(seat = 0) {
  const strikes = [];
  for (let car = -1; car <= 1; car++) for (const bogie of [-7.5, 7.5]) {
    const away = Math.abs(car * 22.1 + bogie - seat);
    if (away > 17) continue;
    for (const axle of [-1.1, 1.1]) strikes.push({ after: car * 22.1 + bogie + axle, level: 1 / (1 + (away / 7) ** 2) });
  }
  strikes.sort((a, b) => a.after - b.after);
  const first = strikes[0].after;
  for (const s of strikes) s.after -= first;
  return strikes;
}
