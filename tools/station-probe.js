// Runs in the page. A survey sheet's positions travel from the tile worker
// through Three to WebGPU. The renderer writes a byte view of the same memory.
export function traceStation(window = globalThis) {
  const sheets = new WeakMap(), trace = window.__stationTrace = [];
  const mark = (kind, index) => trace.push([kind, Math.round(performance.now()), index]);
  const post = window.Worker.prototype.postMessage;
  window.Worker.prototype.postMessage = function (request, ...args) {
    if (request?.key === "9327-4742") {
      mark("dispatch");
      window.__stationDispatch?.();
      const received = ({ data }) => {
        if (data?.key !== request.key || data.generation !== request.generation ||
            data.openingProgress || data.openingDownloaded) return;
        this.removeEventListener("message", received);
        mark("prepared", data.parts?.length);
        data.parts?.forEach(({ vertices }, index) => {
          sheets.set(vertices.buffer, { index, offset: vertices.byteOffset, bytes: vertices.byteLength });
        });
      };
      this.addEventListener("message", received);
    }
    return post.call(this, request, ...args);
  };
  const queue = window.GPUQueue.prototype, write = queue.writeBuffer;
  queue.writeBuffer = function (target, at, source, start = 0, size) {
    const result = write.apply(this, arguments);
    const sheet = sheets.get(source.buffer ?? source);
    if (sheet && at === 0) {
      // Typed-array offsets and sizes count elements, ArrayBuffer ones bytes.
      const unit = source.BYTES_PER_ELEMENT ?? 1;
      const offset = (source.byteOffset ?? 0) + start * unit;
      const bytes = size === undefined ? source.byteLength - start * unit : size * unit;
      if (offset === sheet.offset && bytes === sheet.bytes) mark("upload", sheet.index);
    }
    return result;
  };
}
