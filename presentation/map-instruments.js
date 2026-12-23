import { metresPerPixel } from "../domain/projection.js";

// Pick the first 1/2/5 division spanning more than 34 CSS pixels, so that
// the longest one leaves a phone room for the credits.
function scaleDivision(unit) {
  const minimum = 34 * unit;
  const decade = 10 ** Math.floor(Math.log10(minimum));
  if (minimum < 2 * decade) return 2 * decade;
  if (minimum < 5 * decade) return 5 * decade;
  return 10 * decade;
}

export function mapInstruments(compass, tilt, scale) {
  return function update(bearing, overhead, range, height, fov) {
    const rotation = "rotate(" + bearing + "rad)";
    if (compass.style.transform !== rotation)
      compass.style.transform = rotation;
    const toggle = overhead ? "3D" : "2D";
    if (tilt.textContent !== toggle) tilt.textContent = toggle;
    const unit = metresPerPixel(range, height, fov);
    if (!(unit > 0 && Number.isFinite(unit))) return;
    const metres = scaleDivision(unit);
    // Quantize subpixel changes so the footer needn't reflow every frame.
    const width = Math.round(metres / unit) + "px";
    if (scale.style.width !== width) scale.style.width = width;
    const label =
      metres < 1000
        ? Number(metres.toPrecision(2)) + " m"
        : metres / 1000 + " km";
    if (scale.textContent !== label) scale.textContent = label;
  };
}
