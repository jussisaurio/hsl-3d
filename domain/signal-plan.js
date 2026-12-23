// The same simulated junction plan drives the car solver and lamp shader.
// Times are seconds relative to the local start of the green interval.
export const signalPlan = Object.freeze({
  period: 48,
  mainGreen: 26,
  sideStart: 31,
  sideGreen: 11,
  amber: 3,
  ready: 1,
  pedestrianDelay: 4,
  pedestrianClearance: 4,
});

// Direct and predicted ticks reach the same boundary by multiplication
// and addition respectively. Match the lamp clock's Float32 precision
// within a single cycle, retaining sub-frame precision on long rides.
export function signalTick(seconds) {
  return Math.fround(seconds % signalPlan.period);
}

// Stable codes in the worker's interleaved fixture attribute. A head lists
// its lenses top to bottom, independent of the order of the packed codes.
export const fixture = Object.freeze({
  metal: 0,
  housing: 1,
  trim: 2,
  red: 3,
  amber: 4,
  green: 5,
  wait: 6,
  walk: 7,
  tramStop: 8,
  tramReady: 9,
  tramGo: 10,
  button: 11,
  // Added to a lens code: the visor around that lens.
  hood: 20,
});
export const heads = {
  motor: { height: 3.271, lenses: [fixture.red, fixture.amber, fixture.green] },
  pedestrian: { height: 2.351, lenses: [fixture.wait, fixture.walk] },
  tram: {
    height: 3.271,
    lenses: [fixture.tramStop, fixture.tramReady, fixture.tramGo],
  },
};
export const signalStride = 10;
