import assert from "node:assert/strict";

export const stageNames = ["auxiliary", "scene", "contact+bloom", "compose"];

// Only use with the desktop effects pipeline, which runs all four stages.
export function gpuStages(src, id) {
  // Rotate the existing query instead of nesting timers or
  // forcing a GPU sync. Each frame times exactly one interval.
  if (id.endsWith("/frame-monitor.js")) {
    const start = src.indexOf("      if (measuring) {");
    const end = src.indexOf("      const end = performance.now();", start);
    assert(start > 0 && end > start);
    return src.slice(0, start).replace("    gpu() {", `
    stop() {
${src.slice(start, end)}
    },
    gpu() {`) + src.slice(end);
  }
  if (id.endsWith("/main.js"))
    return src.replace("if (!regional) monitor?.gpu();", `
      if (!regional) {
        const log = window.stageLog ??= [];
        const phase = log.length % 4;
        log.push([now, phase]);
        window.stage = k => {
          if (k === phase + 1) monitor?.stop();
          if (k === phase) monitor?.gpu();
        };
        window.stage(0);
      }`).replace("    renderCity(renderer, scene, camera, quality,", "    window.stage(1); renderCity(renderer, scene, camera, quality,")
        .replace("  monitor?.mark('render');", "  if (!regional) window.stage(4); monitor?.mark('render');");
  if (id.endsWith("/optics.js"))
    return src.replace("renderer.setRenderTarget(half);", "window.stage(2); renderer.setRenderTarget(half);")
      .replace("if (reconstruct) return uniforms;", "window.stage(3); if (reconstruct) return uniforms;");
}
