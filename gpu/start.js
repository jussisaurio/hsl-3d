// The page runs this before the app when the city is drawn with WebGPU, see
// infrastructure/gated-page.js. renderer.js then finds the context ready.
// Nothing here may import a module of the app: it would run without a context,
// and the bundler would move it out of the main file. See tests/gpu-start.test.js.
import { NoWebGPU, openContext } from "./context.js";
import { placeKept, whenLost } from "./card.js";
import { drawWhatIsThere } from "../presentation/whole-picture.js";

export async function begin() {
  const canvas = document.getElementById("city");
  let context;
  try { context = await openContext(canvas); } catch (error) {
    if (error instanceof NoWebGPU) globalThis.hslRefuse?.();
    throw error;
  }
  const place = placeKept({ phone: matchMedia("(pointer: coarse) and (hover: none)").matches });
  const own = globalThis.hslStart = { context, drawWhatIsThere, view: place.view, again: place.again, less: place.less };
  whenLost({ canvas, device: context.device, ours: () => context.ended, startOver: (seen) => place.leave(own.pose?.(), seen) ? location.reload() : globalThis.hslRefuse?.(true) });
}
