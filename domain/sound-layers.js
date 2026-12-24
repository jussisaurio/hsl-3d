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
export const cues = {};
let end = 0;
for (const [name, [count, seconds]] of Object.entries(takes)) {
  cues[name] = Array.from({ length: count }, () => {
    const at = end;
    end += seconds + 0.02;
    return { at, seconds };
  });
}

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
    cues: end,
  },
  rain: { rain: 8.3, patter: 7.1 },
};
export const durations = { ...soundGroups.city, ...soundGroups.rain };
export function sampleCount(name) {
  return Math.round(durations[name] * sampleRate);
}
