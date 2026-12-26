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
  // Nobody else writes these. Asking the page for them in every picture cost more
  // than all the rest here.
  let turned, seenFrom, wide, called;
  return function update(bearing, overhead, range, height, fov) {
    if (turned !== bearing)
      compass.style.transform = "rotate(" + (turned = bearing) + "rad)";
    if (seenFrom !== !!overhead)
      tilt.textContent = (seenFrom = !!overhead) ? "3D" : "2D";
    const unit = metresPerPixel(range, height, fov);
    if (!(unit > 0 && Number.isFinite(unit))) return;
    const metres = scaleDivision(unit);
    // Quantize subpixel changes so the footer needn't reflow every frame.
    const width = Math.round(metres / unit);
    if (wide !== width) scale.style.width = (wide = width) + "px";
    if (called === metres) return;
    called = metres;
    scale.textContent =
      metres < 1000
        ? Number(metres.toPrecision(2)) + " m"
        : metres / 1000 + " km";
  };
}
