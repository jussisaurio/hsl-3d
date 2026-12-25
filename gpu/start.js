// All that renderer.js needs before the app may start with WebGPU, in one file.
// Nothing under here may import a module of the app: that one would wait for
// renderer.js, and renderer.js for it. See tests/gpu-start.test.js.
export { NoWebGPU, openContext } from "./context.js";
export { keepCard, openCard } from "./card.js";
export { buildBeside, drawWhatIsThere, wholePicture } from "../presentation/whole-picture.js";
