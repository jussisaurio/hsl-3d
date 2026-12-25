import { axleStrikes, drivePatterns, metroDrive, metroSeries } from "../simulation/metro-drive.js";
import { driveLoops, metroCues } from "../domain/sound-layers.js";
import { echoBuffer, glide, lowpass, shots } from "./sound-voices.js";

// A ride on the metro and its stations, from the few facts the picture knows.
//
//   drive, gears, floor ─────────── floor ─┐
//   wheels, joints, brakes ─ track ─┬──────┼─ shell ─ ears ─ out
//                                   ├ rock ┤
//   platform, other trains ─ place ─┴ hall ┘
//   fans, panels, people ─ cabin ──────────────────┘
//
// The shell is the side of the carriage, wide open on the platform. Nothing a
// listener could learn by heart is a loop: whatever has a shape is a cue with
// chance in its timing, and the loops hold steady noise or turn with the train.
const top = 80 / 3.6;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const given = (x, otherwise) => (Number.isFinite(x) ? x : otherwise);
// The older the train, the more comes through its doors and windows.
const bodies = {
  M100: { take: 0, cut: 1750, shell: 0.72, drive: 1.15, gear: 1.2, rattle: 1.5, piston: 1, fan: 1.1 },
  M200: { take: 1, cut: 1450, shell: 0.62, drive: 0.85, gear: 0.9, rattle: 1, piston: 0.6, fan: 0.95 },
  M300: { take: 2, cut: 1250, shell: 0.56, drive: 0.8, gear: 0.75, rattle: 0.7, piston: 0.5, fan: 0.9 },
};

export function metroSound(ctx, out, layers, random = Math.random) {
  const { buffers } = layers;
  const nodes = [], sources = [];
  const keep = (node) => (nodes.push(node), node);
  const level = (value = 0) => {
    const node = keep(ctx.createGain());
    node.gain.value = value;
    return node;
  };
  const between = (a, b) => a + (b - a) * random();
  let built = 0, parts, other;
  const state = { run: 0, next: 60, rough: 1, roughGoal: 1, roughAt: 0, effort: 0, speed: 0, pump: 0, pumpEnd: 0, walkers: [] };

  // Tones that turn with the train are read once for each ear, a little apart
  // in speed. Noise is read twice for each: four playheads at unlike speeds
  // in one buffer, each of which hurries and lingers by itself, so that their
  // sum never comes back.
  function loop(name, to, apart) {
    const gain = level(), merger = keep(ctx.createChannelMerger(2)), buffer = buffers.get(name);
    const rates = apart ? [1, apart] : [1, 0.913, 0.957, 1.049];
    const players = rates.map((rate, i) => {
      const source = keep(ctx.createBufferSource());
      source.buffer = buffer;
      source.loop = true;
      source.playbackRate.value = rate;
      source.connect(merger, 0, i % 2);
      source.start(0, random() * buffer.duration);
      sources.push(source);
      return source;
    });
    merger.connect(gain).connect(to);
    let drift = rates, turnAt = 0;
    return {
      gain, merger,
      set(t, value, rate, tau = 0.16) {
        glide(gain.gain, value * (apart ? 1 : Math.SQRT1_2), t, tau);
        if (rate === undefined) return;
        if (!apart && t >= turnAt) {
          turnAt = t + between(1, 3);
          drift = rates.map((r) => r * between(0.975, 1.025));
        }
        players.forEach((p, i) => glide(p.playbackRate, Math.max(0.01, rate * drift[i]), t, apart ? 0.11 : 0.6));
      },
    };
  }
  function echo(tail, from, to) {
    const send = level(), space = keep(ctx.createConvolver());
    space.normalize = false;
    space.buffer = tail;
    from.connect(send).connect(space).connect(to);
    return send;
  }

  // The inverter as the motors sing it, from what metroDrive() says.
  function singer(to) {
    const patterns = new Map();
    for (const name of drivePatterns) if (name !== "carrier") patterns.set(name, loop(name, to, 1.004));
    // Current and carrier multiply in the motor: a gain that is itself driven
    // by the slower of the two.
    const note = loop("carrier", to, 1.003), ring = level(), beat = loop("beat", ring.gain, 1.004), sung = level();
    note.merger.connect(ring).connect(sung).connect(to);
    return (t, { pattern, current, carrier }, work) => {
      for (const [name, voice] of patterns) {
        const on = name === pattern;
        voice.set(t, on ? (name === "pulse1" ? 0.34 : 0.62) * work : 0, on || voice.on ? Math.max(0.05, current / driveLoops[name]) : undefined, on ? 0.035 : 0.05);
        voice.on = on;
      }
      const steady = pattern === "carrier" ? work : 0;
      note.set(t, 0.06 * steady, carrier ? carrier / driveLoops.carrier : undefined, 0.04);
      beat.set(t, 5, Math.max(0.05, current / driveLoops.beat));
      glide(sung.gain, 0.52 * steady, t, 0.04);
    };
  }

  // One step each call, so that no picture waits for all of it.
  const steps = [
    () => {
      const ears = keep(lowpass(ctx, 16000)), all = level(), shell = keep(lowpass(ctx, 1300)), second = keep(lowpass(ctx, 1300)), side = level(1);
      const floor = level(1), hum = keep(lowpass(ctx, 2600)), track = level(1), place = level(1), cabin = level(1);
      ears.connect(all).connect(out);
      shell.connect(second).connect(side).connect(ears);
      floor.connect(hum).connect(ears);
      track.connect(shell);
      place.connect(shell);
      cabin.connect(ears);
      parts = { ears, all, shell, second, side, floor, hum, track, place, cabin };
    },
    () => {
      const { floor, track } = parts;
      parts.rumble = loop("rumble", floor);
      parts.gear = loop("gear", floor, 1.006);
      parts.motor = loop("motor", floor, 0.985);
      parts.wheels = loop("wheels", track);
      parts.skim = loop("skim", track);
      // Wheels that are not quite round make the floor throb.
      parts.turn = loop("turn", parts.rumble.gain.gain, 1.007);
    },
    () => {
      const { floor, track, cabin } = parts;
      parts.boom = loop("boom", parts.ears);
      parts.grind = loop("grind", track);
      parts.pads = loop("pads", track);
      parts.vent = loop("vent", cabin);
      parts.pump = loop("compressor", floor, 0.996);
    },
    () => { parts.sing = singer(parts.floor); },
    () => { state.tail = echoBuffer(ctx, buffers.get("tunnel")); },
    () => { parts.rock = echo(state.tail, parts.track, parts.shell); },
    () => { state.tail = echoBuffer(ctx, buffers.get("cavern")); },
    () => {
      parts.hall = echo(state.tail, parts.place, parts.shell);
      parts.track.connect(parts.passing = level()).connect(parts.hall);
      state.tail = undefined;
    },
    () => {
      const { track, cabin, place, shell } = parts;
      // Walls an arm's length away throw every blow back and forth.
      parts.patter = [[0.012, -0.6, 0.62], [0.041, 0.6, 0.42]].map(([seconds, pan, back]) => {
        const delay = keep(ctx.createDelay(0.2)), again = level(back), cut = keep(lowpass(ctx, 2200)), to = keep(ctx.createStereoPanner()), gain = level();
        delay.delayTime.value = seconds;
        to.pan.value = pan;
        delay.connect(cut).connect(again).connect(delay);
        cut.connect(gain).connect(to).connect(shell);
        return { delay, gain };
      });
      parts.strikes = [0.72, 0.42, 0.2].map((share) => {
        const gain = level();
        gain.connect(track);
        for (const { delay } of parts.patter) gain.connect(delay);
        return { gain, share };
      });
      const own = [metroCues, "metroCues"];
      parts.within = shots(ctx, buffers, 6, cabin, ...own);
      parts.below = shots(ctx, buffers, 3, track, ...own);
      parts.around = shots(ctx, buffers, 9, place, ...own);
      parts.close = shots(ctx, buffers, 2, parts.ears, ...own);
      parts.steps = shots(ctx, buffers, 3, place);
      parts.stairs = loop("stairs", place);
      parts.draught = loop("draught", place);
      parts.strips = [parts.within, parts.below, parts.around, parts.close, parts.steps];
    },
  ];

  function blow(gain, at, rate) {
    const takes = metroCues.rail, { at: from, seconds } = takes[Math.floor(random() * takes.length)];
    const source = ctx.createBufferSource();
    source.buffer = buffers.get("metroCues");
    source.playbackRate.value = rate;
    source.connect(gain);
    source.start(at, from, seconds);
  }
  // Rails are welded. Gaps are left where signals need them and at points, and
  // points lie near the ends of stations.
  function joints(t, speed, dt, facts) {
    state.run += speed * dt;
    if (state.run < state.next || speed < 1.2) return;
    const points = random() < (facts.hall > 0 || state.sinceStop < 260 ? 0.5 : 0.12);
    const gaps = points ? [0, between(3, 6), between(9, 15), between(18, 24)].slice(0, 2 + Math.floor(3 * random())) : [0];
    state.next = state.run + (points ? between(160, 420) : between(70, 330));
    const strong = between(0.65, 1.1);
    for (const gap of gaps) for (const { after, level } of axleStrikes(2)) {
      const at = t + 0.02 + (gap + after) / speed;
      if (at > t + 6) break;
      const { gain } = parts.strikes[level > 0.5 ? 0 : level > 0.3 ? 1 : 2];
      blow(gain, at, between(0.92, 1.07) * strong ** 0.2);
      if (level > 0.5 && random() < 0.25 * parts.body.rattle)
        parts.within("rattle", at + between(0.02, 0.08), { level: between(0.02, 0.06), pan: between(-0.8, 0.8), cut: 5200, rate: between(0.8, 1.3) });
    }
  }

  function brakes(t, speed, drive) {
    const old = parts.body === bodies.M100;
    if (drive.friction > 0.3 && speed < 2.6 && speed > 0.4 && t > (state.groan ?? 0)) {
      state.groan = t + between(1.2, 4);
      if (random() < 0.75) parts.below("groan", t + 0.01, { level: between(0.1, 0.24) * (old ? 1.3 : 1), cut: 3200, rate: between(0.85, 1.2) });
    }
    if (state.speed > 0.25 && speed <= 0.25 && state.moved) {
      state.moved = false;
      state.sinceStop = 0;
      parts.close("settle", t + 0.01, { level: 0.2, cut: 900, rate: between(0.9, 1.1) });
      parts.below("sigh", t + between(0.35, 0.7), { level: 0.5, cut: 7000, rate: between(0.85, 1.1), pan: between(-0.3, 0.3) });
      if (t > state.pumpEnd + 25 && random() < 0.6) {
        state.pump = t + between(1.5, 5);
        state.pumpEnd = state.pump + between(9, 21);
      }
    }
    if (speed > 0.25 && !state.moved) {
      state.moved = true;
      parts.below("sigh", t + 0.01, { level: 0.26, cut: 4200, rate: between(1.2, 1.4) });
      parts.close("settle", t + 0.12, { level: 0.09, cut: 700, rate: 1.2 });
    }
  }

  function doors(t, inside, play, was, now) {
    const at = (name, delay, value, rate = 1) => play(name, t + 0.01 + delay, { level: value * (inside ? 1 : 0.9), take: name === "warn" || name === "slide" ? parts.body.take : undefined, rate, cut: 7000, pan: inside ? 0.3 : 0 });
    if (now.closing && !was.closing) at("warn", 0, 0.11);
    if (now.doors === was.doors) return;
    if (now.doors) {
      at("unlock", 0, 0.14);
      at("slide", 0.12, 0.2, 1.05);
      at("thud", 1.5, 0.07);
    } else {
      const late = was.closing || now.closing ? 0 : 1.6;
      if (late) at("warn", 0, 0.11);
      at("slide", late, 0.2);
      at("thud", late + 1.5, 0.2);
      at("unlock", late + 1.64, 0.08, 0.85);
    }
  }

  // The mouth of the tunnel: a blow of pressure, and ears that take a while.
  function portal(t, speed, into) {
    const force = clamp(speed / top) ** 1.6;
    if (force < 0.08) return;
    parts.close("thump", t + 0.01, { level: (into ? 0.62 : 0.3) * force, cut: 260, rate: into ? 1 : 1.25 });
    parts.within("gust", t + 0.01, { level: (into ? 0.34 : 0.2) * force, cut: into ? 1200 : 2600, rate: into ? 1 : 1.2 });
    if (into) state.ears = t + 0.5 + 0.7 * force;
  }

  function cabinLife(t, speed, crowd) {
    const pace = clamp(speed / top);
    if (t > (state.rattle ?? 0)) {
      state.rattle = t + between(0.25, 1.6) / (0.12 + parts.body.rattle * pace ** 1.5);
      if (pace > 0.08) parts.within("rattle", t + 0.05 * random(), { level: between(0.008, 0.05) * parts.body.rattle * (0.3 + 0.7 * pace), pan: between(-0.9, 0.9), cut: between(2500, 6000), rate: between(0.7, 1.4) });
    }
    if (t > (state.rustle ?? (state.rustle = t + between(3, 9)))) {
      state.rustle = t + between(6, 26) / (0.4 + crowd);
      parts.within(random() < 0.12 ? "cough" : "rustle", t + 0.01, { level: between(0.012, 0.045), pan: between(-0.9, 0.9), cut: between(1800, 5000), rate: between(0.85, 1.2) });
    }
    if (t > (state.word ?? (state.word = t + between(6, 20)))) {
      // A few sentences to and fro, then a long silence.
      state.words = state.words > 0 ? state.words - 1 : Math.floor(between(1, 6));
      const [near, far] = (state.pair = state.words && state.pair ? [state.pair[1], state.pair[0]] : [between(-0.8, 0.8), between(-0.8, 0.8)].map((pan) => ({ pan, rate: between(0.86, 1.16), take: Math.floor(random() * metroCues.voice.length) })));
      const length = parts.within("voice", t + 0.01, { level: between(0.022, 0.04), pan: near.pan, cut: 1700, rate: near.rate * between(0.97, 1.03), take: random() < 0.5 ? near.take : undefined });
      state.word = t + length + (state.words ? between(0.15, 1.1) : between(18, 55) / (0.4 + crowd));
      state.pair = [near, far];
    }
  }

  function station(t, hall, crowd, inside, open) {
    const near = hall * (inside ? 0.3 + 0.7 * open : 1);
    if (near < 0.05) {
      state.walkers.length = 0;
      return;
    }
    if (state.walkers.length < Math.ceil(5 * crowd) && random() < 0.12)
      state.walkers.push({ next: t + between(0, 0.6), end: t + between(4, 12), period: between(0.46, 0.62), pan: between(-0.9, 0.9), drift: between(-0.16, 0.16), level: between(0.02, 0.1), rate: between(0.86, 1.18) });
    state.walkers = state.walkers.filter((w) => t < w.end);
    for (const w of state.walkers) if (t >= w.next) {
      w.next = t + w.period * between(0.96, 1.04);
      w.pan = clamp(w.pan + w.drift * w.period, -0.95, 0.95);
      parts.around("heel", t + 0.01, { level: near * w.level * between(0.75, 1.1), pan: w.pan, cut: 4600, rate: w.rate * between(0.96, 1.04) });
    }
    if (t > (state.call ?? 0)) {
      state.call = t + between(0.5, 4.5) / (0.15 + crowd);
      parts.around("voice", t + 0.01, { level: near * between(0.015, 0.075), pan: between(-0.9, 0.9), cut: between(1100, 2600), rate: between(0.84, 1.2) });
    }
  }

  // The next train on this track. The tunnel leads its low notes far ahead of
  // it, and it pushes the air of the tunnel before it.
  function arriving(t, dt, train, hall) {
    if (!train && !other) return;
    if (!other) {
      const way = keep(lowpass(ctx, 300)), gain = level();
      way.connect(gain).connect(parts.place);
      other = { way, gain, rumble: loop("rumble", way), wheels: loop("wheels", way), skim: loop("skim", way), gear: loop("gear", way, 1.006), pads: loop("pads", way), sing: singer(way), run: 0, next: 30, speed: 0 };
    }
    if (!train) {
      glide(other.gain.gain, 0, t, 0.4);
      parts.draught.set(t, 0, undefined, 0.6);
      other.last = undefined;
      return;
    }
    const speed = Math.max(0, given(train.speed, 0)), range = Math.abs(given(train.along, 0)), pace = clamp(speed / top), effort = given(train.effort, 0);
    const series = metroSeries(train.id), drive = metroDrive(series, speed, effort, other.pattern), beside = Math.max(0, range - 40);
    glide(other.gain.gain, 1 / (1 + (beside / 70) ** 1.5), t, 0.2);
    glide(other.way.frequency, 170 + 9000 * Math.exp(-beside / 38), t, 0.2);
    other.rumble.set(t, 1.1 * pace ** 0.8, 0.8 + 0.3 * pace);
    other.wheels.set(t, 1.1 * pace ** 1.3, 0.85 + 0.2 * pace);
    other.skim.set(t, 0.5 * pace ** 1.3, 0.9 + 0.2 * pace);
    other.pattern = drive.pattern;
    other.sing(t, drive, 1.1 * drive.load * bodies[series].drive * clamp(speed / 0.6));
    other.gear.set(t, 0.3 * drive.load * clamp(speed / 2), drive.motorHz / driveLoops.gear);
    other.pads.set(t, 0.35 * drive.friction * clamp(speed / 3), 0.75 + 0.03 * speed);
    const push = train.along > 0 ? speed / 16 : 0.35 * pace;
    parts.draught.set(t, 0.55 * clamp(push) * Math.exp(-range / 150) * (0.4 + 0.6 * hall), 0.8 + 0.3 * pace, 0.7);
    const was = other.last ?? { speed, doors: train.doors ?? 0, closing: train.closing };
    if (was.speed > 0.25 && speed <= 0.25) parts.around("sigh", t + 0.5, { level: 0.2, cut: 7000 });
    if (range < 90) {
      const body = parts.body;
      parts.body = bodies[series];
      doors(t, false, parts.around, { doors: was.doors, closing: !!was.closing }, { doors: train.doors ?? 0, closing: !!train.closing });
      parts.body = body;
    }
    other.run += speed * dt;
    if (other.run > other.next && speed > 1.5 && range < 130) {
      other.next = other.run + between(25, 70);
      for (const { after, level } of axleStrikes(0)) if (level > 0.2) blow(other.way, t + 0.02 + after / speed, between(0.9, 1.1));
    }
    other.last = { speed, doors: train.doors ?? 0, closing: train.closing };
  }

  // Facts are those of the picture, `ear` tells where things are heard from.
  function update(t, dt, facts, ear) {
    if (!buffers.has("metroCues")) return false;
    if (built < steps.length) {
      steps[built++]();
      return false;
    }
    const inside = facts.inside !== false, speed = Math.max(0, given(facts.speed, 0)), pace = clamp(speed / top, 0, 1.2);
    const tunnel = clamp(given(facts.tunnel, 0)), hall = clamp(given(facts.hall, 0)), crowd = clamp(given(facts.crowd, 0.4)), present = facts.id === undefined ? 0 : 1;
    const series = metroSeries(facts.id), body = (parts.body = bodies[series]);
    const felt = given(facts.effort, clamp((speed - state.speed) / dt, -2, 2));
    state.effort += (felt - state.effort) * (1 - Math.exp(-dt * 6));
    state.sinceStop = (state.sinceStop ?? 999) + speed * dt;
    const drive = metroDrive(series, speed, state.effort, state.pattern);
    state.pattern = drive.pattern;
    // Every stretch of rail has a finish of its own.
    if (state.run >= state.roughAt) {
      state.roughAt = state.run + between(25, 140);
      state.roughGoal = between(0.72, 1.3);
    }
    state.rough += (state.roughGoal - state.rough) * (1 - Math.exp(-dt * 1.4));
    const { rough } = state, was = state.door ?? { doors: facts.doors ?? 0, closing: !!facts.closing };
    const now = { doors: facts.doors ?? 0, closing: !!facts.closing };
    state.open = (state.open ?? now.doors) + (now.doors - (state.open ?? now.doors)) * (1 - Math.exp(-dt * 2.2));
    const open = inside ? state.open : 1;

    // The body of the carriage.
    const cut = body.cut * (15000 / body.cut) ** (inside ? 0.62 * open : 1);
    glide(parts.shell.frequency, cut, t, 0.18);
    glide(parts.second.frequency, cut * 1.25, t, 0.18);
    glide(parts.side.gain, inside ? body.shell + (0.95 - body.shell) * open : 1, t, 0.18);
    glide(parts.hum.frequency, inside ? 2900 : 7000, t);
    glide(parts.cabin.gain, inside ? 1 : 0.12, t);
    glide(parts.all.gain, ear.speaking ? 0.45 : 0.74, t, 0.3);
    const deaf = (state.ears ?? 0) - t;
    glide(parts.ears.frequency, deaf > 0 ? 950 : deaf > -2.5 ? 2800 : 16000, t, deaf > 0 ? 0.12 : 1.2);

    // Rolling.
    const roll = present * pace ** 1.35 * rough;
    const thud = 1.15 * present * pace ** 0.85 * (0.75 + 0.25 * rough) * (1 + 0.3 * tunnel);
    parts.rumble.set(t, thud, 0.86 + 0.28 * pace);
    parts.turn.set(t, thud * 1.1, drive.wheelHz / driveLoops.turn);
    parts.wheels.set(t, 0.5 * roll, 0.88 + 0.2 * pace);
    parts.skim.set(t, 0.36 * roll, 0.85 + 0.3 * pace);
    parts.boom.set(t, (inside ? 1.05 : 0.5) * present * tunnel * (1 - 0.8 * hall) * pace ** 1.1, 0.9 + 0.2 * pace, 0.3);
    glide(parts.rock.gain, (inside ? 0.95 : 0.8) * tunnel * (1 - hall), t, 0.12);
    glide(parts.passing.gain, 0.5 * hall, t, 0.25);
    glide(parts.hall.gain, 0.85 * hall, t, 0.3);

    // Drive.
    const work = drive.load * present * clamp(speed / 0.6) * body.drive;
    parts.sing(t, drive, work);
    parts.gear.set(t, 0.34 * present * body.gear * clamp(speed / 1.5) * (0.3 + 0.7 * drive.load) * (0.55 + 0.45 * pace), Math.max(0.02, drive.motorHz / driveLoops.gear));
    parts.motor.set(t, 0.2 * present * pace * (0.5 + 0.5 * drive.load), Math.max(0.02, drive.motorHz / driveLoops.gear));

    // Brakes, bends and rail.
    parts.pads.set(t, 0.34 * present * drive.friction * clamp(speed / 1.2) * clamp((11 - speed) / 6), 0.7 + 0.035 * speed, 0.2);
    const bend = clamp((Math.abs(facts.bend || 0) - 1 / 700) / (1 / 280 - 1 / 700)) * clamp((speed - 2) / 4) * present;
    parts.grind.set(t, 0.28 * bend * rough, 0.85 + 0.2 * pace, 0.4);
    if (bend > 0.15 && t > (state.sing ?? 0)) {
      state.sing = t + between(0.25, 3.2) / (0.3 + bend);
      parts.below("flange", t + 0.01, { level: between(0.04, 0.26) * bend, cut: 7000, rate: between(0.88, 1.12), pan: between(-0.6, 0.6) });
    }
    for (const { gain, share } of parts.strikes) glide(gain.gain, share * (0.35 + 0.65 * pace) * present, t);
    const walls = clamp(facts.walls || 1.1, 0.4, 9);
    parts.patter.forEach(({ delay, gain }, i) => {
      glide(delay.delayTime, i ? 0.03 + (2.2 * walls) / 343 : 0.006 + (2 * walls) / 343, t, 0.3);
      glide(gain.gain, (0.7 * tunnel * (1 - hall)) / (1 + walls / 4), t, 0.12);
    });
    if (present) {
      joints(t, speed, dt, facts);
      brakes(t, speed, drive);
      doors(t, inside, inside ? parts.within : parts.around, was, now);
      if (state.tunnel !== undefined && (state.tunnel < 0.5) !== (tunnel < 0.5) && hall < 0.5 && !state.hall) portal(t, speed, tunnel >= 0.5);
    }
    if (inside) cabinLife(t, speed, crowd);

    // Under the seats.
    parts.vent.set(t, 0.34 * body.fan * present * (1 - 0.2 * open), 0.98, 0.6);
    const pumping = present && t > state.pump && t < state.pumpEnd;
    parts.pump.set(t, pumping ? 0.17 * body.piston : 0, pumping ? (body === bodies.M100 ? 0.92 : 1.24) : 0.5, pumping ? 0.25 : 0.4);
    if (present && !pumping && t > state.pumpEnd + 110 * (1 + random())) {
      state.pump = t;
      state.pumpEnd = t + between(9, 21);
    }

    // The station.
    station(t, hall, crowd, inside, open);
    const stairs = ear.stairs(facts.escalators);
    parts.stairs.set(t, hall * (facts.escalators ? 0.34 / (1 + (stairs.range / 7) ** 1.4) : 0.035), 1, 0.4);
    arriving(t, dt, facts.other, hall);
    if (!other?.last) parts.draught.set(t, inside ? 0 : 0.06 * hall, 0.8, 0.8);

    state.door = now;
    state.tunnel = tunnel;
    state.hall = hall >= 0.5;
    state.speed = speed;
    return true;
  }

  // The footfalls of the visitor on a platform go through its echo.
  function step(options, t) {
    if (built === steps.length) parts.steps("stone", t, options);
  }
  function quiet(t) {
    if (parts) glide(parts.all.gain, 0, t, 0.05);
    state.speed = 0;
  }
  function dispose() {
    for (const source of sources) source.stop();
    for (const node of nodes) node.disconnect();
    for (const strip of parts?.strips ?? []) strip.dispose();
    layers.unload("metro");
    built = steps.length + 1;
  }
  return { update, step, quiet, dispose, nodes };
}
