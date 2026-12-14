// Playwright-only probe. The city's timer cannot see the vector map's
// separate GL context. Time the first clear through the end of its frame.
export function regionalTimer() {
  const request = window.requestAnimationFrame;
  const get = HTMLCanvasElement.prototype.getContext;
  const samples = window.regionalSamples = [];
  let gl, timer, current, tick;
  const pending = [], free = [];
  function poll() {
    if (!pending.length) return;
    const disjoint = gl.getParameter(timer.GPU_DISJOINT_EXT);
    while (pending.length) {
      const row = pending[0];
      if (!disjoint && !gl.getQueryParameter(row.query, gl.QUERY_RESULT_AVAILABLE)) break;
      pending.shift();
      if (!disjoint) row.gpu = gl.getQueryParameter(row.query, gl.QUERY_RESULT) / 1e6;
      free.push(row.query);
      delete row.query;
    }
  }
  HTMLCanvasElement.prototype.getContext = function (...args) {
    const result = get.apply(this, args);
    if (!gl && this.closest("#atlas") && result instanceof WebGL2RenderingContext) {
      gl = result;
      timer = gl.getExtension("EXT_disjoint_timer_query_webgl2");
      if (!timer) return result;
      const clear = gl.clear;
      gl.clear = function (mask) {
        if (tick != null && !current && pending.length < 8) {
          current = { t: tick, phase: window.phase, visible: document.body.classList.contains("regional"),
            query: free.pop() || gl.createQuery() };
          gl.beginQuery(timer.TIME_ELAPSED_EXT, current.query);
        }
        return clear.call(this, mask);
      };
    }
    return result;
  };
  window.requestAnimationFrame = (cb) => request((t) => {
    tick = t;
    poll();
    const start = performance.now();
    try { cb(t); } finally {
      if (current) {
        gl.endQuery(timer.TIME_ELAPSED_EXT);
        current.cpu = performance.now() - start;
        samples.push(current);
        pending.push(current);
        current = null;
      }
      tick = null;
    }
  });
}
