import { measuredRoof, offsets } from "./pitched-roof.js";

// Offline least-squares fit to the municipal roof samples. The footprint
// and samples are tile-local metres. Samples are sorted in place.
export function fitProfile(p, height, samples) {
  // Reject isolated chimneys, gaps at the eaves and lower annexes.
  samples.sort((a, b) => a.h - b.h);
  const median = samples[samples.length >> 1].h;
  const lower =
    median -
    Math.max(
      0.5,
      2.4 * (median - samples[Math.floor(0.25 * samples.length)].h),
    );
  const upper =
    median +
    Math.max(
      0.5,
      2.4 * (samples[Math.floor(0.75 * samples.length)].h - median),
    );
  const valid = samples.filter((q) => q.h >= lower && q.h <= upper);
  if (valid.length >= 0.86 * samples.length)
    samples.splice(0, samples.length, ...valid);
  const mean = samples.reduce((n, q) => n + q.h, 0) / samples.length;
  const variance =
    samples.reduce((n, q) => n + (q.h - mean) ** 2, 0) / samples.length;
  if (variance < 0.012) return 0;
  // Fit two opposing planes around each candidate ridge parallel to a wall.
  let best = 0,
    code;
  const seen = new Set();
  for (let i = 0; i < p.length; i++) {
    const a = p[i],
      b = p[(i + 1) % p.length];
    if (Math.hypot(a.x - b.x, a.y - b.y) < 3) continue;
    const angle =
      (Math.round((Math.atan2(b.x - a.x, a.y - b.y) * 180) / Math.PI) + 360) %
      180;
    if (seen.has(angle)) continue;
    seen.add(angle);
    const axis = measuredRoof(p, height, angle * 100 + 10);
    if (!axis || axis.width > 36) continue;
    for (const [block, offset] of offsets.entries()) {
      const mid = axis.mid + axis.width * offset;
      let left = 0,
        right = 0,
        sd = 0,
        sd2 = 0,
        cov = 0;
      for (const q of samples) {
        const u = axis.x * q.x + axis.z * q.z - mid;
        const d = Math.abs(u) / (1 - 2 * offset * Math.sign(u));
        // Require samples near both eaves. A single observed plane
        // does not establish a peak, even with a strong linear fit.
        if (d >= axis.width * 0.3) {
          if (u < 0) left++;
          else right++;
        }
        sd += d;
        sd2 += d * d;
        cov += (mean - q.h) * d;
      }
      const slope = cov / (sd2 - (sd * sd) / samples.length),
        rise = (slope * axis.width) / 2;
      const score = (slope * cov) / (variance * samples.length);
      if (
        Math.min(left, right) >= 0.05 * samples.length &&
        score > 0.8 &&
        score - Math.abs(offset) * 0.5 > best &&
        variance * (1 - score) < 0.16 &&
        slope > 0.12 &&
        slope < 1.6 * (1 - 2 * Math.abs(offset)) &&
        rise >= 0.8 &&
        rise <= 7 &&
        rise <= height - 2.5
      ) {
        best = score - Math.abs(offset) * 0.5;
        code = block * 18000 + angle * 100 + Math.round(rise * 10);
      }
    }
  }
  return code;
}
