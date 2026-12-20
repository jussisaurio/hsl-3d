import { assetFetch } from "./asset-url.js";
import { preparePage } from "./detail-mesh.js";
// A Blob can be shared across threads. Return ownership of the decoded
// pixels to the renderer, keeping all resizing off the animation thread.
let worker,
  serial = 0,
  disabled = false;
const pending = new Map();
export function decodeMap(source, options = {}, page) {
  async function local() {
    const mesh = page && (await preparePage(page));
    const image = await createImageBitmap(source, options);
    return page ? { image, mesh } : image;
  }
  if (disabled || typeof Worker === "undefined") return local();
  return new Promise((resolve, reject) => {
    const fallback = () => local().then(resolve, reject);
    if (!worker) {
      try {
        worker = new Worker(
          new URL("./decode-map.worker.js", import.meta.url),
          { type: "module" },
        );
      } catch {
        disabled = true;
        fallback();
        return;
      }
      worker.onmessage = ({ data: { id, image, mesh, error } }) => {
        const task = pending.get(id);
        if (!task) return image?.close();
        pending.delete(id);
        if (error) task.reject(new Error(error));
        else task.resolve(mesh ? { image, mesh } : image);
      };
      worker.onmessageerror = worker.onerror = () => {
        if (disabled) return;
        disabled = true;
        worker.terminate();
        for (const task of pending.values()) task.fallback();
        pending.clear();
      };
    }
    const id = ++serial;
    pending.set(id, { resolve, reject, fallback });
    try {
      worker.postMessage({ id, source, options, page });
    } catch {
      pending.delete(id);
      fallback();
    }
  });
}

// Avoid decoding an HTMLImageElement synchronously on the first GL upload.
// Three cannot flip ImageBitmap during upload, so request flipY at decode.
export async function decodeTexture(url, signal) {
  const response = await assetFetch(url, { signal });
  if (!response.ok) throw Error(url + " HTTP " + response.status);
  const image = await decodeMap(await response.blob(), {
    imageOrientation: "flipY",
    premultiplyAlpha: "none",
  });
  if (signal?.aborted) {
    image.close();
    signal.throwIfAborted();
  }
  return image;
}
