// Platforms of the metro that one can stand on. Each station enters its own once it
// can be drawn, and takes it out with the function that comes back:
//   name             as in the timetable
//   floor(x, z)      the height underfoot there, -Infinity off the platform
//   deep             it lies in the rock, where nothing of the street is in the way
// Getting on and off asks here and nowhere else. At a station that is not in the
// list one still boards from the street over it, since there is no way down.
const platforms = new Map();
export function addPlatform(platform) {
  platforms.set(platform.name, platform);
  return () => { if (platforms.get(platform.name) === platform) platforms.delete(platform.name); };
}
export const platformOf = (name) => platforms.get(name);
// Whether feet at this height stand on it. `eye` is a walker's, 1.68 m over them.
export const isOn = (platform, x, z, eye) => { const y = platform.floor(x, z); return eye - y > 0.9 && eye - y < 2.6; };
