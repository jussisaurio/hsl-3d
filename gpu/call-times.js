// Which call to the graphics card the page stands still in. Only the report loads
// this (?report), so nobody else pays for it. In Safari some of these answer only
// when its graphics process has done all that was sent before.
const calls = {
  GPUBuffer: ["getMappedRange"],
  GPUQueue: ["copyExternalImageToTexture", "submit"],
  GPUDevice: ["createRenderPipeline", "createRenderPipelineAsync", "createComputePipeline", "createBuffer", "createTexture"],
  GPUCanvasContext: ["getCurrentTexture"],
};
const mark = "card: ";
// The report reads the clock of the card through a buffer labelled "report". That is
// not the city standing still, so it gets a name of its own.
// `within(name, value)` adds a value to the gap that is open, see gapBook().
export function timeCalls(within, { home = globalThis, clock = () => performance.now() } = {}) {
  for (const [kind, names] of Object.entries(calls)) for (const name of names) {
    const owner = home[kind]?.prototype, real = owner?.[name];
    if (!real) continue;
    owner[name] = function (...rest) {
      const start = clock();
      try { return real.apply(this, rest); } finally { within(mark + name + (this?.label === "report" ? " of the report" : ""), clock() - start); }
    };
  }
}
// Those of one gap that took long, the longest first.
export const slowCalls = (extra, least = 5) => Object.entries(extra)
  .filter(([name, ms]) => name.startsWith(mark) && ms >= least).sort((a, b) => b[1] - a[1])
  .map(([name, ms]) => `${name.slice(mark.length)} ${Math.round(ms)} ms`);
