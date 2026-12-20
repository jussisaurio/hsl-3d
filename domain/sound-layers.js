// Source duration in seconds. Rain layers are synthesized on first demand.
export const sampleRate = 22050;
export const soundGroups = {
  city: {
    wind: 13.41,
    surf: 16.23,
    swell: 11.97,
    city: 10.37,
    wheels: 4.12,
    motor: 3.27,
    rail: 4.91,
  },
  rain: { rain: 6.73, patter: 5.57 },
};
export const durations = { ...soundGroups.city, ...soundGroups.rain };
export function sampleCount(name) {
  return Math.round(durations[name] * sampleRate);
}
