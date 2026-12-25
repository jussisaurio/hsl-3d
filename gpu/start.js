// The page runs this before the app when the city is drawn with WebGPU, see
// infrastructure/gated-page.js. renderer.js then finds the context ready.
// Nothing here may import a module of the app: it would run without a context,
// and the bundler would move it out of the main file. See tests/gpu-start.test.js.
import { NoWebGPU, openContext } from "./context.js";
import { keepCard, openCard } from "./card.js";
import { drawWhatIsThere } from "../presentation/whole-picture.js";

export async function begin() {
  const canvas = document.getElementById("city");
  let context;
  try { context = await openContext(canvas); } catch (error) {
    if (error instanceof NoWebGPU) globalThis.hslRefuse?.();
    throw error;
  }
  const { device } = context;
  keepCard({ canvas, context, device, again: () => openCard({ wish: [...device.features] }), giveUp: () => location.reload() });
  globalThis.hslStart = { context, drawWhatIsThere };
}
