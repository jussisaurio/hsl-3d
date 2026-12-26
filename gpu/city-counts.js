// How much the pass that draws the city asks of the card. For ?report only: it looks at
// every draw of the pass again. `context.counts` has the sum of all passes.
import { passName } from "./pass-name.js";

export function trianglesOf(draws) {
  let sum = 0;
  for (const { ranges, instances, points } of draws)
    for (let i = 1; i < ranges.length; i += 2) sum += points ? 2 * ranges[i] : ranges[i] / 3 * instances;
  return sum;
}
export function countCity(context) {
  const { counts } = context;
  counts.cityDraws = counts.cityTriangles = 0;
  context.passed = (pass) => {
    const { w, h, samples, formats, depthFormat, draws } = pass;
    const image = (format) => format && { w, h, samples, format };
    // Without samples it has the other name.
    if (!/city$/.test(passName({ colours: formats.map(image), depth: image(depthFormat) }))) return;
    counts.cityDraws += draws.length;
    counts.cityTriangles += trianglesOf(draws);
    context.trial?.(pass);
  };
}
// What ?report tries on that pass before it goes to the card. Same shaders, same state.
export const trials = {
  // All triangles are sorted, one pixel is coloured.
  pixel({ w, h, draws }) { const cut = [w >> 1, h >> 1, 1, 1]; for (const draw of draws) draw.cut = cut; },
  // The first quarter of each list.
  quarter({ draws }) { for (const draw of draws) draw.ranges = draw.ranges.map((n, i) => i & 1 ? draw.points ? Math.ceil(n / 4) : 3 * Math.ceil(n / 12) : n); },
  twice(pass) { pass.again = 2; },
};
export const cityLine = (draws, triangles) => `the city pass: ${Math.round(draws)} draws, ${Math.round(triangles).toLocaleString("en-US")} triangles`;
