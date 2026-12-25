import { crowdLevel } from "./crowd-hours.js";
import { cues as takesOf } from "./domain/sound-layers.js";
import { cover } from "./domain/paving-layers.js";
import { signalPlan } from "./domain/signal-plan.js";
import { patrols } from "./gulls.js";
import { daylight } from "./lighting.js";
import { announcements } from "./presentation/announcements.js";
import { soundLayers } from "./presentation/sound-layers.js";
import { echoBuffer, glide, lowpass, place, shots, voicePool } from "./presentation/sound-voices.js";
import { roadUniforms } from "./road-light.js";
import { sites } from "./signal-sites.js";
import { phase } from "./simulation/signal-cycle.js";
import { soundField } from "./simulation/sound-field.js";
import { streetAudio } from "./simulation/street-audio.js";
import { snowCover } from "./snow.js";
import { topAt } from "./terrain.js";

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const crossings = sites.filter((s) => s[5] !== null);
const footing = { [cover.grass]: "grass", [cover.gravel]: "gravel", [cover.ballast]: "gravel" };
// Metres per second at which an automatic bus gearbox changes up.
const shifts = [0, 4.2, 8.4, 13.5, 21];

// Everything outdoors goes through one wall, which is glass and steel while
// you sit inside a vehicle and nothing at all on the pavement:
//   beds ───────────────────────┐
//   voices, cues ─ street ─┬────┼─ wall ─┬─ out
//                          └ echoes      │
//   own vehicle ─ cabin ─────────────────┘
export function streetSound(ctx, out, { spawn, failed, random = Math.random } = {}) {
  const translations = {};
  let naming = false;
  const say = announcements(window, translations);
  const wall = lowpass(ctx, 14000), shell = ctx.createGain(), cabin = ctx.createGain(), street = ctx.createGain();
  wall.connect(shell).connect(out);
  cabin.connect(out);
  street.connect(wall);
  const layers = soundLayers(ctx, (name) => (name === "cabin" ? cabin : wall), spawn);
  layers.load("city", failed);
  const { buffers } = layers;
  const context = { t: 0, dt: 0.1 };
  const pool = (names, count, tune) => voicePool(ctx, buffers, names, count, street, cabin, tune);
  const road = pool(["diesel", "tyre"], 4, tuneRoad);
  const rail = pool(["traction", "roll", "squeal", "cabin"], 3, tuneRail);
  const water = pool(["ferry", "hull"], 1, tuneFerry);
  const play = shots(ctx, buffers, 10, street), ring = shots(ctx, buffers, 3, cabin);
  const traffic = streetAudio(random);
  let echoes, posts, last = -Infinity, raining = 0;
  let nextChat = 0, reply, nextGull = 0, nextLap = 0, nextGust = 0, gust = 1, gustGoal = 1;
  let room = { at: -Infinity, walls: 0, hall: 0, covered: false };
  // Rides on the metro bring their own sounds and take them away again.
  let metro, metroUntil = 0, metroRetry = 0, metroLoading = false;
  const strides = [{ next: 0 }, { next: 0 }];
  const feet = { x: 0, z: 0, gone: 0, length: 1 };

  function reverb(name) {
    const send = ctx.createGain(), space = ctx.createConvolver();
    space.normalize = false;
    space.buffer = echoBuffer(ctx, buffers.get(name));
    send.gain.value = 0;
    street.connect(send).connect(space).connect(wall);
    return send;
  }
  function underground(t, x, z, { metro: facts, aboard }) {
    if (!facts) {
      if (metro) {
        metro.quiet(t);
        if (t > metroUntil) metro = metro.dispose();
      }
      return 0;
    }
    metroUntil = t + 6;
    if (!metro) {
      if (!metroLoading && t >= metroRetry) {
        metroLoading = true;
        import("./presentation/metro-sound.js").then(({ metroSound }) => {
          metro = metroSound(ctx, out, layers, random);
          layers.load("metro", noMetro);
        }).catch(noMetro).finally(() => { metroLoading = false; });
      }
      return 0;
    }
    metro.update(t, context.dt, facts, {
      speaking: !!aboard && window.speechSynthesis?.speaking,
      stairs(list = []) {
        const best = { range: 60 };
        for (const s of list) best.range = Math.min(best.range, Math.hypot(s.x - x, s.z - z));
        return best;
      },
    });
    return clamp(Math.max(facts.tunnel || 0, facts.deep || 0));
  }
  function noMetro(error) {
    metroRetry = ctx.currentTime + 30;
    metro = metro?.dispose();
    console.warn("Metro sound unavailable", error);
  }
  function crossing() {
    const pan = ctx.createStereoPanner(), cut = lowpass(ctx, 6000);
    cut.connect(pan).connect(street);
    const beat = (name) => {
      const source = ctx.createBufferSource(), gain = ctx.createGain();
      source.buffer = buffers.get(name);
      source.loop = true;
      gain.gain.value = 0;
      source.connect(gain).connect(cut);
      source.start();
      return gain;
    };
    return { pan, cut, wait: beat("wait"), walk: beat("walk") };
  }

  const side = (dx, dz, width = 9) =>
    (dx * context.rightX + dz * context.rightZ) / Math.sqrt(width + dx * dx + dz * dz);
  // The ear flaps shade what lies behind.
  const treble = (dx, dz, range) =>
    (13000 / (1 + range / 34)) * (dx * context.aheadX + dz * context.aheadZ < 0 ? 0.72 : 1);

  // Where a vehicle stands, common to all voices. Returns its loudness and
  // the pitch shift of its approach.
  function settle(v, s, t, set, spread, width, ownCut) {
    const own = isAboard(s.v), { closed } = context;
    const near = own ? 1 : ((1 - (s.range / s.reach) ** 2) ** 2 * (s.v.alpha ?? 1)) / (1 + s.d2 / spread);
    set(v.pan.pan, own ? 0 : 0.92 * side(s.dx, s.dz, width), t, 0.05);
    set(v.cut.frequency, own ? 9000 + (ownCut - 9000) * closed : treble(s.dx, s.dz, s.range), t);
    set(v.open.gain, own ? 1 - closed : 1, t, 0.25);
    set(v.inside.gain, own ? closed : 0, t, 0.25);
    v.near = near;
    v.shift = own ? 1 : 343 / (343 - clamp(s.closing, -40, 40));
    return near;
  }
  function tuneRoad(v, s, t, set) {
    const { speed } = s, bus = !!s.v.mode;
    const near = settle(v, s, t, set, bus ? 170 : 120, 9, 650);
    const load = 1 + 0.4 * clamp(s.effort / 1.2, -0.6, 1);
    const { diesel, tyre } = v.parts;
    let revs, power;
    if (bus) {
      while (v.gear < 3 && speed > shifts[v.gear + 1] + 0.3) v.gear++;
      while (v.gear > 0 && speed < shifts[v.gear] - 0.8) v.gear--;
      const u = clamp((speed - shifts[v.gear]) / (shifts[v.gear + 1] - shifts[v.gear]));
      revs = v.gear ? 1.35 + 0.75 * u : 1 + 1.1 * u;
      power = 0.3 + 0.14 * clamp(speed / 5);
    } else {
      revs = 1.5 + 0.5 * (s.v.engine || 0) + 0.075 * Math.min(18, speed);
      power = 0.035 + 0.07 * clamp(speed / 8);
    }
    const roll = clamp(speed / 14) ** 1.3 * (1 + 0.6 * context.wet) * (1 - 0.55 * context.snow);
    set(diesel.source.playbackRate, revs * v.shift, t, 0.16);
    glide(diesel.gain.gain, near * power * load, t, 0.14);
    set(tyre.source.playbackRate, (0.62 + 0.034 * Math.min(20, speed)) * (1 + 0.3 * context.wet) * v.shift, t);
    glide(tyre.gain.gain, near * roll * (bus ? 0.7 : 0.62), t);
  }
  function tuneRail(v, s, t, set) {
    const { speed } = s, tram = s.v.mode === "tram", own = isAboard(s.v);
    const near = settle(v, s, t, set, tram ? 230 : 520, tram ? 16 : 36, tram ? 1500 : 1000);
    const { traction, roll, squeal, cabin: fans } = v.parts;
    const work = clamp(Math.abs(s.effort) / 0.8);
    const inside = own ? 1 - 0.45 * context.closed : 1;
    set(traction.source.playbackRate, clamp(speed / (tram ? 10 : 17), 0.05, 2.2) * v.shift, t, 0.13);
    glide(traction.gain.gain, near * inside * clamp(speed / 2.5) * (tram ? 0.13 + 0.3 * work : 0.09 + 0.24 * work) / (1 + speed / 40), t, 0.16);
    set(roll.source.playbackRate, clamp(0.55 + speed * (tram ? 0.05 : 0.032), 0.5, 1.5) * v.shift, t);
    glide(roll.gain.gain, near * inside * 0.95 * clamp(speed / (tram ? 13 : 22)) ** 1.2 * (1 - 0.3 * context.snow), t);
    // Flanges sing below a bend of some 45 m, on dry rail, at a crawl.
    const bend = tram ? clamp((s.turn - 0.014) / 0.03) * clamp((speed - 1) / 2) * clamp((11 - speed) / 4) : 0;
    set(squeal.source.playbackRate, (0.94 + 0.012 * speed) * v.shift, t, 0.3);
    glide(squeal.gain.gain, near * 0.13 * bend * (1 - 0.8 * Math.max(context.wet, context.snow)), t, 0.35);
    set(fans.source.playbackRate, (tram ? 1.1 : 0.9) * v.shift, t);
    glide(fans.gain.gain, own ? 0.02 : near * 0.16, t, 0.3);
    joints(v, s, t, tram, own);
  }
  // Most rail is welded. What is left are points, crossings and insulated
  // joints, thicker on the ground in the station throat.
  function joints(v, s, t, tram, own) {
    if (v.vehicle !== s.id) {
      v.vehicle = s.id;
      v.run = 0;
      v.joint = 12 + 40 * random();
    }
    v.run += s.speed * context.dt;
    glide(v.strikes.gain, v.near * (own ? 0.34 : 0.5) * clamp(0.35 + s.speed / 16), t);
    if (v.run < v.joint || s.speed < 1.5) return;
    const throat = !tram && s.v.x ** 2 + s.v.z ** 2 < 1300 ** 2;
    v.joint = v.run + (tram ? 38 + 120 * random() : throat ? 70 + 110 * random() : 160 + 340 * random());
    if (v.near < 0.04 || !buffers.has("cues")) return;
    const [gap, axle, bogies] = tram ? [7.4, 1.85, own ? 2 : 3] : [17.5, 2.7, own ? 2 : 3];
    for (let i = 0; i < bogies; i++) for (let k = 0; k < 2; k++) strike(v, t + (i * gap + k * axle) / s.speed, 0.93 + 0.14 * random());
  }
  function strike(v, at, rate) {
    const { at: from, seconds } = takesOf.joint[Math.floor(random() * takesOf.joint.length)];
    const source = ctx.createBufferSource();
    source.buffer = buffers.get("cues");
    source.playbackRate.value = rate;
    source.connect(v.strikes);
    source.start(at, from, seconds);
  }
  function tuneFerry(v, s, t, set) {
    const near = settle(v, s, t, set, 1700, 90, 900);
    const { ferry, hull } = v.parts, pace = clamp(s.speed / 6);
    set(ferry.source.playbackRate, (0.8 + 0.34 * pace) * v.shift, t, 0.6);
    glide(ferry.gain.gain, near * (0.2 + 0.14 * pace), t, 0.4);
    set(hull.source.playbackRate, 0.8 + 0.3 * pace, t, 0.4);
    glide(hull.gain.gain, near * 0.36 * pace ** 1.2, t, 0.4);
  }
  const isAboard = (v) => !!context.aboard && v.mode === context.aboard.mode && v.id === context.aboard.id;

  function cue({ kind, change, v, level, dx, dz }, t) {
    const own = isAboard(v) && context.closed > 0.3;
    const pan = own ? 0.35 : side(dx, dz), cut = own ? 5200 : treble(dx, dz, Math.hypot(dx, dz));
    const at = (name, delay, gain, rate = 1) =>
      (own ? ring : play)(name, t + 0.01 + delay, { level: gain * (own ? 0.75 : level), pan, cut, rate });
    if (kind === "door") {
      if (v.mode === "bus") {
        at("air", 0, change === "close" ? 0.17 : 0.2, change === "close" ? 0.94 : 1.06);
        if (change === "close") at("latch", 0.5, 0.16);
      } else {
        const lead = change === "close" ? 0.55 : 0;
        if (lead) at("pips", 0, 0.045, v.mode === "tram" ? 1 : 0.87);
        at("drive", lead, 0.12, change === "close" ? 0.96 : 1.04);
        at("latch", lead + 0.88, 0.16);
      }
    } else if (kind === "brake") at("release", 0.15, 0.2);
    else if (kind === "bell") at("bell", 0, 0.11);
    else if (kind === "horn") at("horn", 0, 0.1, 0.94 + 0.14 * random());
  }

  // What stands around the listener decides how the street answers.
  function sense(t, x, y, z, roofAt) {
    if (t - room.at < 0.6 && t >= room.at) return;
    room.at = t;
    if (!roofAt) return;
    let walls = 0, roofs = 0;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4, h = roofAt(x + 13 * Math.cos(a), z + 13 * Math.sin(a), true);
      if (h > y + 2) walls++;
    }
    room.covered = roofAt(x, z, true) > y + 0.1 && roofAt(x, z, true, true) > y + 0.1;
    if (room.covered) for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      if (roofAt(x + 7 * Math.cos(a), z + 7 * Math.sin(a), true) > y + 0.1) roofs++;
    }
    room.walls = walls / 8;
    // A roof on every side is a hall. A canopy or an arcade has an open edge.
    room.hall = roofs === 8 ? 1 : 0;
  }

  // Footfalls of the visitor come from the ground actually covered, so they
  // keep time with the view and stop with it.
  function ownSteps(t, x, z, height, frame) {
    const moved = Math.hypot(x - feet.x, z - feet.z);
    feet.x = x;
    feet.z = z;
    if (!frame.walking || height > 3.2 || moved > 2.5) {
      feet.gone = 0.4;
      return;
    }
    const pace = moved / context.dt;
    if (pace < 0.25) {
      feet.gone = 0.4;
      return;
    }
    const stride = (pace > 2.6 ? 1.15 : 0.74) * feet.length;
    feet.gone += moved;
    if (feet.gone < stride) return;
    feet.gone %= stride;
    feet.left = !feet.left;
    feet.length = 0.95 + 0.1 * random();
    const under = ground(x, z, frame), sound = {
      level: 0.17 + 0.04 * clamp(pace / 4), pan: feet.left ? -0.12 : 0.12, cut: under === "snow" ? 9000 : 5200, rate: 0.95 + 0.1 * random(),
    };
    if (metro && frame.metro) metro.step(sound, t + 0.01);
    else play(under, t + 0.01, sound);
  }
  function ground(x, z, frame) {
    if (snowCover.value > 0.3 && !room.covered) return "snow";
    const kind = footing[frame.underfoot?.(x, z)];
    return kind ?? (context.wet > 0.25 && !room.covered ? "wet" : "stone");
  }

  function people(t, x, z, h, list, frame) {
    if (!list?.length || h > 7 || context.closed > 0.5) {
      reply = undefined;
      return;
    }
    // Reserve the entire exchange before the first syllable. A new nearest
    // pair must not restart the conversation when people pass one another.
    const distance = (p) => (p.px - x) ** 2 + (p.pz - z) ** 2 + h * h;
    const talk = (p, name, d) =>
      play(name, t + 0.01, { level: 0.1 / (1 + d / 14), pan: side(p.px - x, p.pz - z), cut: 2600, rate: 0.92 + 0.18 * random() });
    if (reply && t >= reply.at) {
      const { speaker, at } = reply, d = distance(speaker);
      reply = undefined;
      if (t - at < 1.5 && d < 60 && !speaker.riding && list.includes(speaker)) talk(speaker, "reply", d);
    }
    let a, d = 40, first, second, near = 64, next = 64;
    for (const p of list) {
      if (p.riding) continue;
      const r = distance(p);
      if (r < d) a = p, d = r;
      if (!(p.walk > 0.55)) continue;
      if (r < near) second = first, next = near, first = p, near = r;
      else if (r < next) second = p, next = r;
    }
    if (!reply && t >= nextChat) {
      const b = a && list.find((p) => p !== a && !p.riding && (p.px - a.px) ** 2 + (p.pz - a.pz) ** 2 < 12);
      if (b) {
        const end = t + talk(a, "ask", d);
        reply = { speaker: b, at: end + 0.25 };
        nextChat = end + 30 + 40 * random();
      } else nextChat = t + 0.4;
    }
    for (const [stride, p, r] of [[strides[0], first, near], [strides[1], second, next]]) {
      if (!p || t < stride.next) continue;
      stride.next = t + (0.68 + 0.08 * random()) / clamp(p.speed || 1.3, 0.7, 3);
      const under = ground(p.px, p.pz, frame);
      play(under, t + 0.01 + 0.05 * random(), {
        level: 0.17 / (1 + r / 9), pan: side(p.px - x, p.pz - z), cut: under === "snow" ? 8000 : 5600, rate: 0.9 + 0.2 * random(),
      });
    }
  }

  // Slow knocks while the walker waits, quick ones while the way is free.
  // The nearest post speaks, in step with the lamp above it.
  function signal(t, x, z, h, clock) {
    let best = 26 ** 2, post;
    if (h < 14 && clock !== undefined) for (const s of crossings) {
      const d = (s[1] - x) ** 2 + (s[2] - z) ** 2 + h * h;
      if (d < best) best = d, post = s;
    }
    if (!post && !posts) return;
    posts ??= crossing();
    let go = false, level = 0;
    if (post) {
      const local = phase(clock, post[3]);
      const stop = post[3] < 0 ? signalPlan.sideGreen : signalPlan.mainGreen;
      go = local >= stop + signalPlan.pedestrianDelay && local < signalPlan.period - signalPlan.pedestrianClearance;
      level = (0.2 * (1 - Math.sqrt(best) / 26) ** 2) / (1 + best / 60);
      const dx = post[1] - x, dz = post[2] - z;
      glide(posts.pan.pan, 0.9 * side(dx, dz), t, 0.06);
      glide(posts.cut.frequency, 0.6 * treble(dx, dz, Math.sqrt(best)), t);
    }
    glide(posts.wait.gain, go ? 0 : level, t, 0.03);
    glide(posts.walk.gain, go ? level * 0.8 : 0, t, 0.03);
  }

  function shore(t, x, z, h, field) {
    const near = field.surf[0] * (1 - context.closed) * (1 - 0.7 * context.snow);
    if (near > 0.01 && t >= nextLap) {
      nextLap = t + 0.7 + 2.6 * random() ** 2;
      play("lap", t + 0.01, {
        level: near * (1.2 + 1.6 * random()), pan: clamp(field.surf[1] + 0.9 * random() - 0.45, -0.9, 0.9), cut: 3600, rate: 0.8 + 0.5 * random(),
      });
    }
    if (!daylight.value || t < nextGull) return;
    nextGull = t + 5 + 17 * random();
    // Somewhere on the round of one of the birds that are drawn here.
    const flock = patrols.filter((p) => Math.hypot(p[0] - x, p[1] - z) < 330);
    if (!flock.length) return;
    const bird = flock[Math.floor(random() * flock.length)], a = 2 * Math.PI * random();
    const dx = bird[0] + bird[3] * Math.cos(a) - x, dz = bird[1] + bird[4] * Math.sin(a) - z;
    const range = Math.hypot(dx, dz, bird[2] - h);
    const call = { level: 0.32 / (1 + (range / 75) ** 1.5), pan: 0.9 * side(dx, dz, 200), cut: treble(dx, dz, range) * 0.8, rate: 0.9 + 0.2 * random() };
    const length = play("gull", t + 0.01, call);
    // Another answers from its own part of the sky.
    if (length && random() < 0.35)
      play("gull", t + length + 0.3 + random(), { ...call, level: call.level * 0.55, pan: clamp(-call.pan + 0.5 * random(), -0.9, 0.9), rate: call.rate * 1.07 });
  }

  function quiet() {
    const t = ctx.currentTime;
    reply = undefined;
    say(t);
    traffic.reset();
    metro?.quiet(t);
    road.quiet(t);
    rail.quiet(t);
    water.quiet(t);
    for (const { gain } of layers.layers.values()) glide(gain.gain, 0, t, 0.05);
    if (posts) for (const beat of [posts.wait, posts.walk]) glide(beat.gain, 0, t, 0.02);
    last = -Infinity;
  }

  function update(camera, frame) {
    const t = ctx.currentTime;
    const { vehicles, cars, pedestrians, ride, stop, weather, mount, regional } = frame;
    const { x, y, z } = camera.position, m = camera.matrixWorld.elements;
    if (!buffers.has("cues")) return;
    echoes ??= { street: reverb("street"), hall: reverb("hall") };
    context.dt = clamp(t - last, 0.02, 0.5);
    last = t;
    context.t = t;
    context.rightX = m[0];
    context.rightZ = m[2];
    context.aheadX = -m[8];
    context.aheadZ = -m[10];
    context.aboard = frame.aboard;
    context.snow = snowCover.value;
    context.wet = clamp(roadUniforms.roadFilm.value * 1.4) * (1 - context.snow);
    // How much of a body is around the ears. An open door lets the street in.
    const deck = mount?.family === "ferry";
    const closed = !frame.aboard ? 0
      : (mount?.interior ? (deck ? 0.6 : 1) : mount?.view === "windscreen" ? 0.85 : 0) * (frame.aboard.doors === 1 ? 0.45 : 1);
    context.closed = closed;
    const field = soundField({ x, y, z, rightX: m[0], rightZ: m[2] }, vehicles, cars, crowdLevel(), topAt);
    const { height } = field;

    const next = frame.metro?.next ?? stop, rider = ride ?? (frame.metro?.inside !== false && frame.metro ? frame.aboard : undefined);
    if (rider && next && !naming) {
      naming = true;
      import("./swedish-names.js")
        .then(({ default: names }) => Object.assign(translations, names))
        .catch(() => {});
    }
    say(t, rider, next);
    // The deeper the train, the less is left of the street above.
    const under = underground(t, x, z, frame), buried = under > 0.97;

    if (regional || buried) {
      // Far above the region there is only air.
      for (const pool of [road, rail, water]) pool.quiet(t);
      if (posts) for (const beat of [posts.wait, posts.walk]) glide(beat.gain, 0, t);
      traffic.reset();
      field.surf[0] = field.city[0] = 0;
      field.wind[0] = buried ? 0 : 0.15;
      if (buried) ownSteps(t, x, z, frame.metro.height ?? 1.7, frame);
    } else {
      weather?.sound(field);
      if (field.rain[0] || field.patter[0]) rain(t);
      if (closed < 0.9) sense(t, x, y, z, frame.roofAt);
      const { engines, rails, boats, cues } = traffic.sample(t, { x, z, height }, vehicles, cars);
      road.update(t, engines);
      rail.update(t, rails);
      water.update(t, boats);
      for (const event of cues) cue(event, t);
      ownSteps(t, x, z, height, frame);
      people(t, x, z, height, pedestrians, frame);
      signal(t, x, z, height, frame.clock);
      shore(t, x, z, height, field);
    }

    // Gusts come when they please. The wind itself has no pattern to learn.
    if (t >= nextGust) {
      nextGust = t + 1.5 + 5 * random();
      gustGoal = 0.55 + 0.95 * random() ** 1.5;
    }
    gust += (gustGoal - gust) * (1 - Math.exp(-context.dt * 0.7));
    field.wind[0] *= gust * (room.covered ? 0.5 : 1);
    field.city[0] *= (0.9 + 0.1 * gust) * (1 - 0.45 * context.snow);
    field.surf[0] *= 1 - 0.7 * context.snow;
    field.rain[0] *= 1.7;
    // Drops drum on the roof of the vehicle you sit in.
    field.patter[0] = Math.max(field.patter[0] * 1.7, closed * field.rain[0] * 1.6);
    field.cabin = [frame.metro ? 0 : closed * (deck ? 0.05 : 0.1), 0];
    for (const [name, { gain, pan, sources }] of layers.layers) {
      const [level, balance] = field[name];
      glide(gain.gain, level, t, name === "wind" ? 0.5 : 0.25);
      glide(pan.pan, clamp(balance, -0.9, 0.9), t, 0.12);
      if (name === "wind") sources.forEach((s, ear) => glide(s.playbackRate, [1, 0.913][ear] * (0.8 + 0.22 * gust), t, 0.6));
    }
    const open = 1 - closed;
    glide(wall.frequency, 780 * ((14000 * (1 - 0.45 * context.snow)) / 780) ** (open ** 0.6), t, 0.22);
    // Speech from the browser does not pass through here, so step aside.
    const speaking = rider && window.speechSynthesis?.speaking ? 0.62 : 1;
    glide(shell.gain, (0.42 + 0.58 * open) * speaking * (1 - under), t, 0.3);
    glide(cabin.gain, speaking, t, 0.3);
    // Snow swallows the echo of a street.
    const hall = regional ? 0 : room.hall * open, low = 1 / (1 + (height / 30) ** 2);
    glide(echoes.street.gain, regional ? 0 : (0.05 + 0.3 * room.walls + (room.covered ? 0.12 : 0)) * (1 - 0.75 * context.snow) * low * (1 - 0.6 * hall), t, 0.5);
    glide(echoes.hall.gain, 0.42 * hall, t, 0.6);
  }
  function rain(t) {
    if (t < raining) return;
    layers.load("rain", (error) => {
      raining = t + 30;
      console.warn("Rain sound unavailable", error);
    });
  }
  function dispose() {
    metro = metro?.dispose();
    layers.dispose();
  }
  return { update, quiet, dispose, layers };
}
