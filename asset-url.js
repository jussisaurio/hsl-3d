import { compactDevice } from "./device.js";
import { compactIndex, detailIndex, isDetail, detailLoader } from "./detail-index.js";
import files from "./asset-index.js";

const loadDetails = files?.[detailIndex] && detailLoader(files,
  // Integrated graphics detection happens after module evaluation.
  () => assetFetch(compactDevice() ? compactIndex : detailIndex));
export function prepareDetailIndex() {
  loadDetails?.().catch(() => {}); // Retry on demand after a transient failure.
}

export function assetURL(path) {
  if (!files || typeof path !== "string" || !path.startsWith("/") || path.startsWith("//")) return path;
  return import.meta.env.BASE_URL + (files[path] ?? path.slice(1));
}

// Chromium stalled on the first fetch during module evaluation. Start
// the initial requests after the current stack, in the same turn.
// Runtime requests retain their synchronous dispatch and abort semantics.
let evaluating = true;
queueMicrotask(() => { evaluating = false; });
export async function assetFetch(path, options) {
  if (evaluating) await Promise.resolve();
  if (loadDetails && !files[path] && isDetail(path)) {
    options?.signal?.throwIfAborted();
    await loadDetails();
    options?.signal?.throwIfAborted();
  }
  const url = assetURL(path);
  const response = await globalThis.fetch(url, options);
  // Raw PBF and binary data use explicit gzip on static hosts. Prepacked
  // datasets keep their original decoder and never go through this path.
  if (!files || !response.ok || url === path || !url.endsWith(".pack")) return response;
  return new Response(response.body.pipeThrough(new DecompressionStream("gzip")));
}
