import { airport } from "./domain/rail-network.js";
import { doorChange } from "./vehicle-instruments.js";
import { heightAt } from "./terrain.js";

// Only the next line is submitted to the browser. Muting, changing rides
// or losing the stop also discards any remaining languages.
export function announcements(host, translations = {}) {
  let current,
    rideId,
    previous,
    spoken,
    retry = 0,
    pending = [];
  function cancel() {
    pending = [];
    if (current) host.speechSynthesis?.cancel();
    current = null;
  }
  return (time, ride, name) => {
    if (!ride || ride.id !== rideId || previous !== name) {
      if (current || pending.length) cancel();
      if (!ride || ride.id !== rideId) spoken = undefined;
      rideId = ride?.id;
      previous = name;

      retry = time + 1.4;
      return;
    }
    if (
      !name ||
      time < retry ||
      current ||
      (!pending.length && spoken === name)
    )
      return;
    try {
      const speech = host.speechSynthesis;
      if (!speech || speech.speaking || speech.pending) {
        retry = time + 1;
        return;
      }
      if (!pending.length) {
        const voices = speech.getVoices().filter((v) => v.localService);
        const train = ride.mode === "train";
        const sv = translations[name];
        const add = (code, text) => {
          const voice = voices.find(
            (v) => v.lang.toLowerCase().split(/[-_]/)[0] === code,
          );
          if (voice) pending.push({ voice, text: text + "." });
        };
        add("fi", train ? "Seuraavana, " + name : name);
        if (sv && (sv !== name || train || !pending.length))
          add("sv", train ? "Nästa, " + sv : sv);
        if (train)
          add(
            "en",
            "The next stop, " + (name === airport.name ? airport.english : name),
          );
        if (!pending.length) {
          retry = time + 3;
          return;
        }
        spoken = name;
      }
      const { voice, text } = pending.shift();
      const line = new host.SpeechSynthesisUtterance(text);
      line.voice = voice;
      line.lang = voice.lang;
      line.volume = 0.53;
      line.rate = 0.96;
      line.onend = line.onerror = () => {
        if (current === line) current = null;
      };
      current = line;
      speech.speak(line);
    } catch {
      current = null;
      pending = [];
      retry = time + 3;
    }
  };
}
export function streetSound(ctx, out) {
  const translations = {};
  let loading = false;
  const say = announcements(window, translations);
  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  // Four independent engines keep opposing vehicles moving across the stereo field.
  const wave = ctx.createPeriodicWave(
    new Float32Array(7),
    new Float32Array([0, 0.42, 1, 0.33, 0.23, 0.12, 0.08]),
  );
  const engines = Array.from({ length: 4 }, () => {
    const source = ctx.createOscillator(),
      gain = ctx.createGain(),
      pan = ctx.createStereoPanner();
    source.setPeriodicWave(wave);
    gain.gain.value = 0;
    source.connect(gain).connect(pan).connect(out);
    source.start();
    return { source, gain, pan };
  });
  let nextHorn = 0,
    nextChat = 0,
    reply,
    nextStep = 0,
    nextBrake = 0,
    nextBell = 0;
  let moving = new Map(), doors = new Map(), nextDoor = 0;
  function accent(t, hz, volume, duration, balance, q) {
    const gain = ctx.createGain(),
      pan = ctx.createStereoPanner();
    const source = q ? ctx.createBufferSource() : ctx.createOscillator();
    if (q) {
      source.buffer = noise;
      const band = ctx.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = hz;
      band.Q.value = q;
      source.connect(band).connect(gain);
    } else {
      source.frequency.value = hz;
      source.connect(gain);
    }
    pan.pan.value = balance;
    gain.connect(pan).connect(out);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.00001, t + duration);
    source.start(t);
    source.stop(t + duration);
  }
  // Pair two reeds with slightly different pitch and attack.
  function honk(t, pan, level) {
    const pitch = 360 + Math.random() * 65;
    for (const ratio of [1, 1.22]) {
      const source = ctx.createOscillator(),
        gain = ctx.createGain(),
        side = ctx.createStereoPanner();
      source.setPeriodicWave(wave);
      side.pan.value = pan;
      source.connect(gain).connect(side).connect(out);
      for (const dt of [0, 0.205]) {
        const at = t + dt;
        source.frequency.setValueAtTime(pitch * ratio * 0.95, at);
        source.frequency.linearRampToValueAtTime(pitch * ratio, at + 0.017);
        gain.gain.setValueAtTime(0, at);
        gain.gain.linearRampToValueAtTime(0.052 * level, at + 0.009);
        gain.gain.setValueAtTime(0.046 * level, at + 0.085 + dt * 0.19);
        gain.gain.linearRampToValueAtTime(0, at + 0.123 + dt * 0.19);
      }
      source.start(t);
      source.stop(t + 0.4);
    }
  }

  // A voiced buzz through two changing vocal tract resonances. Alternate
  // a rising question with a shorter falling reply from the other person.
  const vowels = [
    [720, 1190],
    [480, 1870],
    [330, 2260],
    [490, 870],
    [340, 1010],
    [610, 1590],
  ];
  function phrase(t, pan, level, reply) {
    const voice = ctx.createOscillator(),
      gain = ctx.createGain(),
      side = ctx.createStereoPanner();
    voice.type = "triangle";
    side.pan.value = pan;
    gain.connect(side).connect(out);
    const filters = [0, 1].map(() => {
      const band = ctx.createBiquadFilter();
      band.type = "bandpass";
      band.Q.value = 3;
      voice.connect(band).connect(gain);
      return band;
    });
    const base = (reply ? 120 : 181) + Math.random() * 30;
    const count = (reply ? 3 : 5) + Math.floor(Math.random() * 3);
    voice.start(t);
    for (let i = 0; i < count; i++) {
      const v = vowels[Math.floor(Math.random() * vowels.length)];
      const end = i === count - 1;
      const length = (end ? 0.23 : 0.105) + Math.random() * 0.09;
      const pitch = base * (1 + Math.random() * 0.15 - i * 0.026);
      voice.frequency.setValueAtTime(pitch, t);
      voice.frequency.linearRampToValueAtTime(
        pitch * (end ? (reply ? 0.89 : 1.17) : 1.08),
        t + length,
      );
      for (let j = 0; j < 2; j++) {
        filters[j].frequency.setValueAtTime(v[j] * 0.85, t);
        filters[j].frequency.linearRampToValueAtTime(v[j], t + 0.05);
      }
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(
        level * (0.28 + Math.random() * 0.16),
        t + 0.029,
      );
      gain.gain.linearRampToValueAtTime(level * 0.22, t + length * 0.72);
      gain.gain.linearRampToValueAtTime(0, t + length);
      if (Math.random() < 0.38) accent(t, 3200, 0.081 * level, 0.075, pan, 1.4);
      t += length + 0.012;
    }
    voice.stop(t);
    return t;
  }
  function quiet() {
    reply = undefined;
    say(ctx.currentTime);
    moving.clear();
    doors.clear();
    for (const e of engines) {
      e.id = undefined;
      e.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.015);
    }
  }
  function update(camera, vehicles, cars, people, ride, stop) {
    const t = ctx.currentTime;
    if (ride && stop && !loading) {
      loading = true;
      import("./swedish-names.js")
        .then(({ default: names }) => Object.assign(translations, names))
        .catch(() => {});
    }
    say(t, ride, stop);
    const { x, y, z } = camera.position;
    const h = Math.max(0, y - heightAt(x, z));
    const right = camera.matrixWorld.elements;
    const balance = (dx, dz) =>
      (dx * right[0] + dz * right[2]) / Math.sqrt(9 + dx * dx + dz * dz);
    const near = [],
      now = new Map(), currentDoors = new Map();
    function visit(v) {
      const dx = v.x - x,
        dz = v.z - z,
        d2 = dx * dx + dz * dz + h * h;
      if (!(d2 < 2500) || v.mode === "metro" || v.mode === "ferry") return;
      const id = v.id ?? v,
        speed = v.speed || 0,
        pan = balance(dx, dz);
      const old = moving.get(id);
      const level = (v.alpha ?? 1) / (1 + d2 / 270);
      if ((v.mode === "bus" || v.mode === "tram") && v.doors != null && d2 < 625) {
        const previous = doors.get(id);
        const change = doorChange(previous, v);
        currentDoors.set(id, previous?.time === v.time ? previous :
          {time:v.time, doors:v.doors, line:v.line, to:v.to});
        if (change && t >= nextDoor) {
          const closing = change === "close";
          if (v.mode === "tram") {
            // Short electric drive and latch, one cue per vehicle.
            accent(t, closing ? 720 : 930, .11 * level, .88, pan, 4);
            accent(t + (closing ? .84 : .99), 215, .16 * level, .17, pan, 2.4);
            if (closing) for (const delay of [0, .23])
              accent(t + delay, 1175, .033 * level, .19, pan);
          } else {
            accent(t, closing ? 1120 : 1620, 0.19 * level, 0.48, pan, 1.2);
            accent(t + (closing ? 0.34 : 0.23), closing ? 185 : 280,
              0.17 * level, 0.19, pan, 2.8);
          }
          nextDoor = t + 0.45;
        }
      }
      if (
        !v.mode &&
        v.braking &&
        old &&
        speed <= 0.5 &&
        t >= nextHorn &&
        d2 < 1225 &&
        level > 0.15
      ) {
        honk(t, pan, level);
        nextHorn = t + 22 + Math.random() * 28;
      }
      now.set(id, speed > 2 || (!!old && speed > 0.5));
      if (
        v.mode === "bus" &&
        old &&
        speed <= 0.5 &&
        t >= nextBrake &&
        d2 < 900
      ) {
        accent(t, 1800, 0.38 * level, 0.72, pan, 0.7);
        accent(t + 0.09, 530, 0.23 * level, 0.49, pan, 2);
        nextBrake = t + 3;
      }
      if (
        v.mode === "tram" &&
        old === false &&
        speed > 2 &&
        t >= nextBell &&
        d2 < 1200
      ) {
        for (const delay of [0, 0.16])
          for (const [hz, amp] of [
            [978, 0.046],
            [1483, 0.02],
            [2630, 0.011],
          ])
            accent(t + delay, hz, amp * level, 0.88, pan);
        nextBell = t + 16;
      }
      if (!v.mode || v.mode === "bus")
        near.push({ id, v, d2, dx, dz, pan, level, speed });
    }
    if (h < 50) {
      vehicles.forEach(visit);
      cars?.forEach(visit);
    }
    moving = now;
    doors = currentDoors;
    near.sort((a, b) => a.d2 - b.d2);
    near.length = Math.min(near.length, engines.length);
    for (const e of engines) {
      if (!near.some((n) => n.id === e.id)) {
        e.id = undefined;
        e.gain.gain.setTargetAtTime(0, t, 0.055);
      }
    }
    for (const n of near) {
      const e =
        engines.find((e) => e.id === n.id) ??
        engines.find((e) => e.id === undefined);
      if (!e) continue;
      e.id = n.id;
      const { v, speed, dx, dz, d2 } = n;
      const radial =
        (((v.dx || 0) * dx + (v.dz || 0) * dz) * speed) / Math.sqrt(9 + d2);
      const hz =
        (v.mode ? 35 : 48 + 12 * (v.paint || 0)) + Math.min(19, speed) * 2.9;
      e.source.frequency.setTargetAtTime((hz * 343) / (343 + radial), t, 0.08);
      e.pan.pan.setTargetAtTime(n.pan, t, 0.045);
      e.gain.gain.setTargetAtTime(
        n.level * (0.025 + 0.002 * Math.min(16, speed)) *
          (1 + Math.max(-0.25, Math.min(0.35, (v.acceleration || 0) * 0.15))),
        t,
        0.07,
      );
    }
    // Reserve the entire exchange before the first syllable. A new nearest
    // pair must not restart the conversation when people pass one another.
    if (ride || !people?.length || h > 6) reply = undefined;
    else if (reply && t >= reply.at) {
      const { speaker, at } = reply;
      reply = undefined;
      const dx = speaker.px - x,
        dz = speaker.pz - z,
        d = dx * dx + dz * dz + h * h;
      if (t - at < 1.5 && d < 49 && !speaker.riding && people.includes(speaker))
        phrase(t, balance(dx, dz), 0.3 / (1 + d / 18), true);
    } else if (t >= nextChat) {
      let a,
        d = 36;
      for (const p of people) {
        if (p.riding) continue;
        const r = (p.px - x) ** 2 + (p.pz - z) ** 2 + h * h;
        if (r < d) {
          a = p;
          d = r;
        }
      }
      const b =
        a &&
        people.find(
          (p) =>
            p !== a &&
            !p.riding &&
            (p.px - a.px) ** 2 + (p.pz - a.pz) ** 2 < 12,
        );
      if (b) {
        const end = phrase(
          t,
          balance(a.px - x, a.pz - z),
          0.3 / (1 + d / 18),
          false,
        );
        reply = { speaker: b, at: end + 0.35 };
        nextChat = end + 24 + 24 * Math.random();
      } else nextChat = t + 0.4;
    }
    if (!ride && t >= nextStep && h < 7 && people) {
      let closest = 58,
        walker;
      for (const p of people) {
        if (p.riding || !(p.walk > 0.55)) continue;
        const d = (p.px - x) ** 2 + (p.pz - z) ** 2 + h * h;
        if (d < closest) {
          closest = d;
          walker = p;
        }
      }
      if (walker) {
        const pan = balance(walker.px - x, walker.pz - z),
          level = 1 / (1 + closest / 11);
        accent(t, 275, 0.54 * level, 0.14, pan, 1.3);
        accent(t + 0.035, 1830, 0.12 * level, 0.105, pan, 0.9);
        nextStep = t + 0.61 / (walker.speed || 1.3);
      }
    }
  }
  return { update, quiet };
}
