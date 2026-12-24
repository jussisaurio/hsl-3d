import assert from "node:assert/strict";
import test from "node:test";
import { linkAhead } from "../overview-programs.js";

// A driver that notes whoever asks before it is done.
class Driver {
  COMPLETION_STATUS_KHR = 1; LINK_STATUS = 2; COMPILE_STATUS = 3; SYNC_STATUS = 4; SIGNALED = 5;
  linked = 0; waited = 0;
  getExtension() { return this; }
  isContextLost() { return false; }
  createProgram() { return { ready: false }; }
  createShader() { return {}; }
  shaderSource() {} compileShader() {} deleteShader() {} flush() {} deleteSync() {}
  linkProgram() { this.linked++; }
  getShaderParameter() { this.waited++; return true; }
  getProgramParameter(program, name) {
    if (name === this.COMPLETION_STATUS_KHR) return program.ready;
    if (!program.ready) this.waited++;
    return true;
  }
  fenceSync() { return this.fence = { done: false }; }
  getSyncParameter(fence) { return fence.done ? this.SIGNALED : 0; }
}
// As MapLibre does it.
function mapOf(gl) {
  const made = [], cache = {}, on = {};
  const painter = {
    context: { gl }, style: {},
    useProgram(name) {
      return cache[name] ??= (() => {
        const own = { program: gl.createProgram(), name, draw() { return name; } };
        const shader = gl.createShader();
        gl.shaderSource(shader); gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error("shader");
        gl.linkProgram(own.program);
        if (!gl.getProgramParameter(own.program, gl.LINK_STATUS)) throw Error("link");
        gl.deleteShader(shader);
        made.push(own);
        return own;
      })();
    },
  };
  return { painter, made, on: (name, run) => { on[name] = run; }, triggerRepaint() {}, render(...names) { const got = names.map((n) => painter.useProgram(n).draw()); on.render(); return got; } };
}

test("the regional map never waits for a program", () => {
  const gl = new Driver(), map = mapOf(gl), programs = [];
  const create = gl.createProgram;
  Driver.prototype.createProgram = () => { const p = create.call(gl); programs.push(p); return p; };
  linkAhead(map);
  assert.deepEqual(map.render("line", "fill"), [undefined, undefined]);
  assert.equal(gl.linked, 2);
  for (const p of programs) p.ready = true;
  // One in each picture, and the next once the driver has drawn it.
  assert.deepEqual(map.render("line", "fill"), ["line", undefined]);
  assert.deepEqual(map.render("line", "fill"), ["line", undefined]);
  gl.fence.done = true;
  assert.deepEqual(map.render("line", "fill"), ["line", "fill"]);
  assert.deepEqual([gl.linked, gl.waited, programs.length], [2, 0, 2]);
  assert.deepEqual(map.made.map((own) => own.program), programs);
  // MapLibre keeps the same program for a flat and a forced flat projection.
  assert.equal(map.painter.useProgram("line", null, true).draw(), "line");
  // Nothing of it stays on the context.
  assert(!Object.hasOwn(gl, "linkProgram") && !Object.hasOwn(gl, "getProgramParameter"));
});
