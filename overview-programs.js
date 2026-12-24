// MapLibre asks for the result of a program right after linking it. The answer
// has to wait for everything the graphics driver still has to build, which
// stopped the city for a second on a first visit. Here a program first links on
// its own. Until it is there, whatever needs it stays out of the picture.
const blank = { draw() {} };
const later = Symbol("not linked yet");

export function linkAhead(map) {
  const { painter } = map, { gl } = painter.context;
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  if (!parallel) return;
  const { useProgram } = painter, linking = new Map(), done = new Set();
  let fence = null, handed = false, missed = false;

  // Run MapLibre's own constructor with some answers replaced.
  function during(answers, run) {
    Object.assign(gl, answers);
    try { return run(); } finally { for (const name in answers) delete gl[name]; }
  }
  function begin(run) {
    const own = { shaders: [] };
    try {
      during({
        createProgram: () => own.program = Object.getPrototypeOf(gl).createProgram.call(gl),
        createShader(type) {
          const shader = Object.getPrototypeOf(gl).createShader.call(gl, type);
          own.shaders.push(shader);
          return shader;
        },
        getShaderParameter: () => true,
        getProgramParameter() { throw later; },
      }, run);
    } catch (reason) {
      if (reason !== later) throw reason;
    }
    return own;
  }
  // The same constructor again, on the program that is linked by now.
  function finish({ program, shaders }, run) {
    for (const shader of shaders) gl.deleteShader(shader);
    const nothing = () => {};
    return during({
      createProgram: () => program, createShader: nothing, shaderSource: nothing, compileShader: nothing,
      getShaderParameter: () => true, attachShader: nothing, bindAttribLocation: nothing, linkProgram: nothing, deleteShader: nothing,
    }, run);
  }
  function idle() {
    if (!fence) return true;
    if (!gl.isContextLost() && gl.getSyncParameter(fence, gl.SYNC_STATUS) !== gl.SIGNALED) return false;
    gl.deleteSync(fence);
    fence = null;
    return true;
  }
  painter.useProgram = function (name, configuration, simple = false, defines = []) {
    const run = () => useProgram.call(this, name, configuration, simple, defines);
    const key = [name, configuration?.cacheKey, simple, defines, this.style.projection?.shaderVariantName].join("/");
    if (done.has(key) || gl.isContextLost()) return run();
    if (!linking.has(key)) linking.set(key, begin(run));
    const own = linking.get(key);
    // MapLibre had it under another name for the same projection.
    if (!own.program) {
      linking.delete(key);
      done.add(key);
      return run();
    }
    // One in each picture, since its first draw keeps the driver busy as well.
    if (handed || !idle() || !gl.getProgramParameter(own.program, parallel.COMPLETION_STATUS_KHR)) {
      missed = true;
      return blank;
    }
    handed = true;
    linking.delete(key);
    done.add(key);
    return finish(own, run);
  };
  map.on("render", () => {
    if (handed) {
      fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
    }
    if (missed) setTimeout(() => map.triggerRepaint(), 30);
    handed = missed = false;
  });
}
