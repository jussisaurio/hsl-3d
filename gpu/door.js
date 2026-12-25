// What renderer.js loads only when it is asked for. It waits at its top level,
// and the bundler cuts the app into 140 files when a module that waits has
// dynamic imports of its own (Rollup, includedTopLevelAwaitingDynamicImporters).
export const start = () => import("./start.js");
export const report = () => import("../presentation/phone-report.js");
