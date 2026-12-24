import { setWeatherAir } from "./lighting.js";
import { setClouds } from "./cloud-sky.js";

// Cloud takes the sun out of the scene and spreads its light evenly.
export function overcast(c, gloom) {
  const grey = ([r, g, b], k) => {
    const v = (0.3 * r + 0.6 * g + 0.1 * b) * k;
    return [r + (v * 0.97 - r) * gloom, g + (v - g) * gloom, b + (v * 1.04 - b) * gloom];
  };
  c.away = grey(c.away, 0.97);
  c.glow = grey(c.glow, 0.88);
  c.zenith = grey(c.zenith, 1.25);
  c.sun = c.sun.map((v) => v * (1 - 0.92 * gloom));
  c.ambient = c.ambient.map((v, i) => v * (1 + [-0.17, -0.13, -0.09][i] * gloom));
  c.veil *= 1 - gloom;
}

const step = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
// What a reading says about the clouds, for clouds.js: heaps below six eighths
// of cover, a sheet above, low and dark when it rains. Without an observed
// cover and without rain or fog it says nothing.
export function deckOf({ cloud, cover, mist, rate, windX, windZ }) {
  if (cloud === null && !rate && !mist) return null;
  const share = cloud ?? (rate ? Math.min(.98, .7 + .1 * rate) : cover);
  const even = Math.max(step(.6, .95, share), rate ? .75 : 0), wet = step(0, 3, rate);
  const low = 1.25 - .35 * even - .35 * wet - .15 * step(.2, .9, mist);
  return {
    share: share >= .98 ? 1.25 : share, sheet: even, low, high: low + 1.4 - .6 * even + .7 * wet,
    thick: 46 - 26 * even + 16 * wet, groups: .75 - .45 * even,
    // An observer who counts no cloud has seen no ice either.
    ice: Math.min(.55, 2 * share) * (1 - even),
    // At the height of the clouds the wind is about twice as strong as at ten metres.
    windX: 1.9 * windX, windZ: 1.9 * windZ,
  };
}
// Goes to the one sky that everything mirrors.
export function skyLayer() {
  let prev, last, clouds, seen = { cover: 0, mist: 0 };
  function update(now, state, altitude) {
    const dt = prev == null ? 0 : Math.min(1, Math.max(0, now - prev) / 1000);
    prev = now;
    const blend = dt ? 1 - Math.exp(-dt * 1.35) : 1;
    for (const k of ["cover", "mist"]) {
      const next = seen[k] + (state[k] - seen[k]) * blend;
      seen[k] = Math.abs(next - state[k]) < 0.002 ? state[k] : next;
    }
    // Broken cloud leaves the sun alone. A closed deck takes it away.
    const t = Math.max(0, Math.min(1, (seen.cover - 0.5) / 0.4));
    // Contrast falls to a twentieth at the measured visibility.
    const vis = 7500 - 7000 * seen.mist;
    setWeatherAir(t * t * (3 - 2 * t), seen.mist ? (4.3 / vis - 4.3 / 7500) * (0.2 + 0.8 * Math.max(0, 1 - altitude / 700)) : 0, overcast);
    if (last !== state) clouds = deckOf(last = state);
    setClouds(clouds, seen.mist);
  }
  function dispose() {
    setWeatherAir(0, 0);
    setClouds(null);
  }
  return { dispose, update };
}
