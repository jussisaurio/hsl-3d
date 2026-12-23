// Low-precision solar and lunar positions, good to a few arc minutes for
// this century. Angles are in radians. The scene uses x east, z south.
const rad = Math.PI / 180;
const turn = 2 * Math.PI;
const wrap = (angle) => ((angle % turn) + turn) % turn;

export const helsinki = Object.freeze({ lat: 60.1699, lon: 24.9414 });

const daysSinceJ2000 = (ms) => ms / 86400000 - 10957.5;
const obliquity = (d) => (23.4393 - 3.563e-7 * d) * rad;

export function siderealAngle(ms, lon = helsinki.lon) {
  return wrap((280.46061837 + 360.98564736629 * daysSinceJ2000(ms) + lon) * rad);
}

function equatorial(longitude, latitude, tilt) {
  const x = Math.cos(longitude) * Math.cos(latitude);
  const y = Math.sin(longitude) * Math.cos(latitude);
  const z = Math.sin(latitude);
  return {
    ascension: wrap(Math.atan2(
      y * Math.cos(tilt) - z * Math.sin(tilt), x,
    )),
    declination: Math.asin(y * Math.sin(tilt) + z * Math.cos(tilt)),
  };
}

// Unit vector towards a body, with y up. Refraction is left to the caller.
export function horizontal({ ascension, declination }, ms, { lat, lon } = helsinki) {
  const hour = siderealAngle(ms, lon) - ascension;
  const phi = lat * rad;
  const c = Math.cos(declination), s = Math.sin(declination);
  return [
    -c * Math.sin(hour),
    s * Math.sin(phi) + c * Math.cos(phi) * Math.cos(hour),
    -(s * Math.cos(phi) - c * Math.sin(phi) * Math.cos(hour)),
  ];
}

function solarLongitude(d) {
  const g = (357.529 + 0.98560028 * d) * rad;
  return (280.459 + 0.98564736 * d + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad;
}

export function sunDirection(ms, place) {
  const d = daysSinceJ2000(ms);
  return horizontal(equatorial(solarLongitude(d), 0, obliquity(d)), ms, place);
}

// The leading periodic terms of the lunar theory. Topocentric parallax
// lowers the disc by almost a degree when it is close to the horizon.
export function moon(ms, place) {
  const d = daysSinceJ2000(ms);
  const L = (218.316 + 13.176396 * d) * rad;
  const M = (134.963 + 13.064993 * d) * rad;
  const F = (93.272 + 13.22935 * d) * rad;
  const D = (297.85 + 12.190749 * d) * rad;
  const S = (357.529 + 0.98560028 * d) * rad;
  const longitude = L + rad * (
    6.289 * Math.sin(M) + 1.274 * Math.sin(2 * D - M) + 0.658 * Math.sin(2 * D) +
    0.214 * Math.sin(2 * M) - 0.186 * Math.sin(S) - 0.114 * Math.sin(2 * F)
  );
  const latitude = rad * (
    5.128 * Math.sin(F) + 0.281 * Math.sin(M + F) + 0.278 * Math.sin(M - F) +
    0.173 * Math.sin(2 * D - F)
  );
  const [x, y, z] = horizontal(equatorial(longitude, latitude, obliquity(d)), ms, place);
  const drop = 0.0166 * Math.hypot(x, z);
  const scale = Math.cos(Math.asin(y) - drop) / Math.max(1e-6, Math.hypot(x, z));
  const elongation = Math.acos(
    Math.cos(longitude - solarLongitude(d)) * Math.cos(latitude),
  );
  return {
    direction: [x * scale, Math.sin(Math.asin(y) - drop), z * scale],
    illuminated: (1 - Math.cos(elongation)) / 2,
  };
}

// Degrees above the horizon, including average refraction near sea level.
export function apparentElevation([, y]) {
  const h = Math.asin(Math.max(-1, Math.min(1, y))) / rad;
  if (h < -1) return h;
  return h + 1.02 / Math.tan((h + 10.3 / (h + 5.11)) * rad) / 60;
}

// Rotation from equatorial to scene axes, in column-major order.
export function celestialMatrix(ms, place) {
  const quarter = Math.PI / 2;
  return [
    ...horizontal({ ascension: 0, declination: 0 }, ms, place),
    ...horizontal({ ascension: quarter, declination: 0 }, ms, place),
    ...horizontal({ ascension: 0, declination: quarter }, ms, place),
  ];
}

// Scan a local day for the moments the sun crosses an elevation. Around
// midsummer some twilight thresholds never occur in Helsinki.
export function crossings(start, elevation, place, span = 86400000) {
  const height = (ms) => apparentElevation(sunDirection(ms, place)) - elevation;
  const step = 600000;
  const result = {};
  let before = height(start);
  for (let at = start + step; at <= start + span; at += step) {
    const after = height(at);
    if (before < 0 !== after < 0) {
      let low = at - step, high = at;
      while (high - low > 1000) {
        const middle = (low + high) / 2;
        if (height(middle) < 0 === before < 0) low = middle;
        else high = middle;
      }
      const name = before < 0 ? "rise" : "set";
      result[name] ??= high;
    }
    before = after;
  }
  return result;
}
