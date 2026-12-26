import { setWeatherAir, sky } from "./lighting.js";
import { cloudOverhead, lightOf } from "./domain/daylight.js";
import { setClouds } from "./cloud-sky.js";
import { thickness } from "./showers.mjs";
import { fogAt, placed, showery } from "./weather-air.js";

// Cloud takes the sun out of the scene and spreads its light evenly.
export function overcast(c, gloom) {
  const grey = ([r, g, b], k) => {
    const v = (0.3 * r + 0.6 * g + 0.1 * b) * k;
    return [r + (v * 0.97 - r) * gloom, g + (v - g) * gloom, b + (v * 1.04 - b) * gloom];
  };
  c.away = grey(c.away, 0.97);
  c.glow = grey(c.glow, 0.88);
  // By night the glow of the city stays as it is.
  const [r, g, b] = c.zenith, day = step(-4, 2, c.height), v = 0.3 * r + 0.6 * g + 0.1 * b;
  c.zenith = grey(c.zenith, 1.25 + (cloudOverhead(c.height) / v - 1.25) * day);
  Object.assign(c, lightOf(c.height, gloom));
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
// A pale mean of the sky and the sun by day, the breath of the lamps at night.
function bankTone(share) {
  const [zenith, away, sun] = ["skyZenith", "skyAway", "skyFire"].map((name) => sky[name].value), day = sky.dayMix.value;
  const dull = 0.3 * (0.7 * away[0] + 0.3 * zenith[0]) + 0.55 * (0.7 * away[1] + 0.3 * zenith[1]) + 0.15 * (0.7 * away[2] + 0.3 * zenith[2]);
  return [...[0.13, 0.125, 0.14].map((night, i) => night + (0.86 * dull + 0.12 * sun[i] - night) * day), share];
}
// Goes to the one sky that everything mirrors.
export function skyLayer() {
  let prev, last, clouds, seen = { cover: 0, mist: 0, fog: 0 };
  function update(now, state, altitude, height = 1e4) {
    const dt = prev == null ? 0 : Math.min(1, Math.max(0, now - prev) / 1000);
    prev = now;
    const blend = dt ? 1 - Math.exp(-dt * 1.35) : 1;
    const asked = placed.drawn ? state : { ...state, fog: 0, mist: state.haze ?? state.mist };
    for (const k of ["cover", "mist", "fog"]) {
      const next = seen[k] + (asked[k] - seen[k]) * blend;
      seen[k] = Math.abs(next - asked[k]) < (k === "fog" ? 2e-5 : 0.002) ? asked[k] : next;
    }
    // Broken cloud leaves the sun alone. A closed deck takes it away.
    // Fog does the same to whoever stands in it.
    placed.fogBank.value[0] = seen.fog;
    const drift = placed.fogDrift.value, within = seen.fog ? 0.8 * Math.min(1, fogAt(height) / 0.008) : 0;
    placed.bankTone.value.set(bankTone(within / 0.8));
    drift[0] += state.windX * dt;
    drift[1] += state.windZ * dt;
    rain(state, dt);
    const t = Math.max(0, Math.min(1, (seen.cover - 0.5) / 0.4));
    // Contrast falls to a twentieth at the measured visibility.
    const vis = 7500 - 7000 * seen.mist;
    setWeatherAir(Math.max(within, t * t * (3 - 2 * t)), seen.mist ? (4.3 / vis - 4.3 / 7500) * (0.2 + 0.8 * Math.max(0, 1 - altitude / 700)) : 0, overcast);
    if (last !== state) clouds = deckOf(last = state);
    setClouds(clouds, seen.mist);
  }
  // A shower goes with the wind of its cloud until the radar shows it again.
  // Then it glides to where it is, and one that is new grows out of nothing.
  const slots = [placed.showerA.value, placed.showerB.value], strange = 2500;
  let held = [];
  function rain({ showers = [], demo, station, grid, windX, windZ }, dt) {
    if (!showers.length && !showery()) return;
    const reading = demo || station, snow = Math.max(0, Math.min(1, (2 - (reading?.t2m ?? 9)) / 3));
    const late = demo || !grid ? 0 : Math.min(600, Math.max(0, Date.now() - grid.time) / 1000);
    const wanted = showers.map((s) => ({ x: s.x + 1.9 * windX * late, z: s.z + 1.9 * windZ * late, radius: s.radius, thick: thickness(s.rate, snow) }));
    const settle = dt ? 1 - Math.exp(-dt / 3) : 1;
    held = slots.map((slot, i) => {
      const apart = (w) => Math.hypot(w.x - slot[0], w.z - slot[1]);
      let want = held[i] ? wanted.filter((w) => apart(w) < strange).sort((a, b) => apart(a) - apart(b))[0] : null;
      if (!want && !slot[3]) want = wanted.find((w) => slots.every((other) => !other[3] || Math.hypot(w.x - other[0], w.z - other[1]) >= strange));
      if (want) {
        wanted.splice(wanted.indexOf(want), 1);
        if (!slot[3]) slot.set([want.x, want.z, want.radius, 1e-9]);
        const share = demo ? 1 : settle;
        slot[0] += (want.x - slot[0]) * share;
        slot[1] += (want.z - slot[1]) * share;
        slot[2] += (want.radius - slot[2]) * settle;
      }
      slot[3] += ((want?.thick ?? 0) - slot[3]) * (demo ? 1 : settle);
      if (!want && slot[3] < 2e-6) slot[3] = 0;
      return want;
    });
    // Snow falls a metre each second, rain six.
    const fall = 1 + 5 * (1 - snow);
    placed.showerFall.value.set([Math.max(-1, Math.min(1, .12 * windX / fall)), Math.max(-1, Math.min(1, .12 * windZ / fall)), 1150]);
  }
  function dispose() {
    for (const slot of slots) slot[3] = 0;
    placed.fogBank.value[0] = 0;
    placed.bankTone.value.fill(0);
    setWeatherAir(0, 0);
    setClouds(null);
  }
  return { dispose, update };
}
