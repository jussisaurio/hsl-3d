import { workerErrors } from "./infrastructure/worker-errors.js";
import { assetFetch } from "./asset-url.js";
import { mapPixels } from "./map-pixels.js";

const decodeTimeoutMs = 30_000;

export function createMapDecoder(spawn, local = mapPixels) {
  let worker,
    serial = 0,
    disabled = false;
  const pending = new Map();

  function retire() {
    if (disabled) return;
    disabled = true;
    worker?.terminate();
    worker = undefined;
    for (const task of pending.values()) task.retry();
  }

  function receive({ data: { id, image, error } }) {
    const task = pending.get(id);
    if (!task) return image?.close?.();
    if (error) task.fail(new Error(error));
    else task.accept({ image });
  }

  return function decode(source, options = {}, { signal } = {}) {
    return new Promise((resolve, reject) => {
      signal?.throwIfAborted();
      const id = ++serial;
      let timer;
      function release() {
        pending.delete(id);
        clearTimeout(timer);
        signal?.removeEventListener("abort", cancel);
      }
      function fail(error) {
        release();
        reject(error);
      }
      function cancel() {
        fail(signal.reason);
      }
      function accept({ image }) {
        release();
        if (signal?.aborted) return image.close?.();
        resolve(image);
      }
      // Blobs are cloned, never transferred. Retain the abort listener
      // during local recovery so a late bitmap still has an owner.
      const request = { id, source, options };
      function retry() {
        pending.delete(id);
        clearTimeout(timer);
        local(request).then(accept, fail);
      }
      signal?.addEventListener("abort", cancel, { once: true });
      if (disabled) return retry();
      if (!worker) {
        try {
          worker = spawn();
          worker.onmessage = receive;
          workerErrors(worker, retire);
        } catch {
          retire();
          return retry();
        }
      }
      pending.set(id, { accept, fail, retry });
      timer = setTimeout(retire, decodeTimeoutMs);
      try {
        worker.postMessage(request);
      } catch {
        retry();
      }
    });
  };
}

export const decodeMap = createMapDecoder(
  () =>
    new Worker(new URL("./decode-map.worker.js", import.meta.url), {
      type: "module",
    }),
);

// Avoid decoding an HTMLImageElement synchronously on the first GL upload.
// Three cannot flip ImageBitmap during upload, so request flipY at decode.
export async function decodeTexture(url, signal, pixels) {
  const response = await assetFetch(url, { signal });
  if (!response.ok) throw Error(url + " HTTP " + response.status);
  const image = await decodeMap(
    await response.blob(),
    {
      imageOrientation: "flipY",
      premultiplyAlpha: "none",
      ...(pixels && { resizeWidth: pixels, resizeHeight: pixels, resizeQuality: "high" }),
    },
    { signal },
  );
  if (signal?.aborted) {
    image.close();
    signal.throwIfAborted();
  }
  return image;
}

// As bytes, the lowest row first. For what arrives while somebody moves the map.
export async function decodePixels(url, signal, side) {
  const response = await assetFetch(url, { signal });
  if (!response.ok) throw Error(url + " HTTP " + response.status);
  return decodeMap(await response.blob(), { bytes: true, side }, { signal });
}
