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
  context.passed = ({ w, h, samples, formats, depthFormat, draws }) => {
    const image = (format) => format && { w, h, samples, format };
    // Without samples it has the other name.
    if (!/city$/.test(passName({ colours: formats.map(image), depth: image(depthFormat) }))) return;
    counts.cityDraws += draws.length;
    counts.cityTriangles += trianglesOf(draws);
  };
}
export const cityLine = (draws, triangles) => `the city pass: ${Math.round(draws)} draws, ${Math.round(triangles).toLocaleString("en-US")} triangles`;
