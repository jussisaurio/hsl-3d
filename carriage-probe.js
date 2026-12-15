// Runs before page scripts. Identify the indexed train programs instead of
// relying on an unchanging vertex count as the camera clips the carriage.
export function carriageProbe() {
  const gl = WebGL2RenderingContext.prototype;
  const { shaderSource, attachShader, useProgram, drawElementsInstanced } = gl;
  const shaders = new WeakMap(),
    programs = new WeakMap(),
    current = new WeakMap();
  window.coachPasses = [0, 0];
  window.draws = window.busiest = 0;
  gl.shaderSource = function (shader, code) {
    if (/^#define EMU\b/m.test(code)) {
      if (/^#define CARRIAGE\b/m.test(code)) shaders.set(shader, 0);
      if (/^#define GLAZING\b/m.test(code)) shaders.set(shader, 1);
    }
    return shaderSource.apply(this, arguments);
  };
  gl.attachShader = function (program, shader) {
    if (shaders.has(shader)) programs.set(program, shaders.get(shader));
    return attachShader.apply(this, arguments);
  };
  gl.useProgram = function (program) {
    current.set(this, programs.get(program));
    return useProgram.apply(this, arguments);
  };
  gl.drawElementsInstanced = function (mode, count, type, offset, instances) {
    const index = current.get(this);
    if (
      index !== undefined &&
      count > 0 &&
      instances > 0 &&
      this.canvas.id === "city"
    ) {
      window.coachPasses[index]++;
      if (index === 0) {
        window.draws++;
        window.busiest = Math.max(window.busiest, instances);
      }
    }
    return drawElementsInstanced.apply(this, arguments);
  };
}
