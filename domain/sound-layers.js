// Everything heard outdoors, as lengths in seconds. Both the synthesis
// worker and the player read this table. Rain is made on first demand.
export const sampleRate = 22050;
// Beds have no place of their own. They hold steady noise only: whatever a
// listener could recognise the second time round is a cue instead.
export const beds = new Set(["wind", "surf", "city", "cabin", "rain", "patter"]);
// Sixths of an engine cycle must fall on whole cycles for a seamless loop.
export const engineCycle = { diesel: 4080, ferry: 3480 };

// Short sounds laid end to end in one buffer. A name with a count has that
// many different takes.
const takes = {
  stone: [4, 0.17], snow: [5, 0.36], gravel: [4, 0.25], grass: [3, 0.24], wet: [3, 0.23],
  joint: [3, 0.24], lap: [5, 1.5], gull: [5, 2.4], ask: [3, 1.5], reply: [3, 1.2],
  air: [1, 0.85], latch: [2, 0.3], drive: [1, 1], pips: [1, 1.15], chime: [1, 1.5],
  bell: [1, 1.9], release: [2, 0.95], horn: [1, 0.42],
};
// Returns where each take lies, and the length of the whole buffer.
function lay(takes) {
  const places = {};
  let end = 0;
  for (const [name, [count, seconds]] of Object.entries(takes))
    places[name] = Array.from({ length: count }, () => {
      const at = end;
      end += seconds + 0.02;
      return { at, seconds };
    });
  return [places, end];
}
export const [cues, cueSeconds] = lay(takes);

// The metro has a buffer of its own, made when a ride begins and given back
// after it. The warning tone and the leaves have one take for each series.
export const [metroCues, metroSeconds] = lay({
  rail: [6, 0.3], rattle: [8, 0.34], flange: [6, 1.5], groan: [4, 1.1], settle: [3, 0.5], sigh: [3, 1.25],
  warn: [3, 1.35], unlock: [2, 0.24], slide: [3, 1.75], thud: [3, 0.34], gust: [3, 2.3], thump: [2, 0.7],
  voice: [9, 1.5], cough: [2, 0.7], rustle: [4, 0.8], heel: [5, 0.2],
});
// A loop of the drive holds whole periods of the current in the motor at the
// pitch named here. Playback speed then carries it along with the train.
export const driveLoops = { pulse1: 90, pulse3: 60, pulse5: 45, pulse9: 25, pulse15: 14, pulse21: 9, beat: 10, carrier: 1000, gear: 20, motor: 20, turn: 4 };

export const soundGroups = {
  city: {
    wind: 11.3,
    surf: 9.1,
    city: 12.7,
    cabin: 7.3,
    diesel: (engineCycle.diesel * 18) / sampleRate,
    tyre: 6.1,
    traction: 4,
    roll: 6.7,
    squeal: 5.3,
    ferry: (engineCycle.ferry * 28) / sampleRate,
    hull: 8.9,
    wait: 1.96,
    walk: 1,
    // Two echoes, left ear then right ear.
    street: 1.3,
    hall: 5,
    cues: cueSeconds,
  },
  rain: { rain: 8.3, patter: 7.1 },
  metro: {
    pulse1: 2, pulse3: 2, pulse5: 2, pulse9: 2.2, pulse15: 2.5, pulse21: 3, beat: 2, carrier: 3.1, gear: 3.05, motor: 4.1, turn: 9,
    rumble: 9.7, wheels: 8.3, skim: 7.9, boom: 10.9, grind: 5.9, pads: 6.3, vent: 8.7, compressor: 4.4, stairs: 9.6, draught: 9.1,
    // Two echoes, left ear then right ear.
    tunnel: 2.8,
    cavern: 5.2,
    metroCues: metroSeconds,
  },
};
export const durations = { ...soundGroups.city, ...soundGroups.rain, ...soundGroups.metro };
export const cueBanks = { cues, metroCues };
export const echoes = new Set(["street", "hall", "tunnel", "cavern"]);
export function sampleCount(name) {
  return Math.round(durations[name] * sampleRate);
}
