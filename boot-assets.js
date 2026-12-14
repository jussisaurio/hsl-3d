import { assetURL, assetFetch } from "./asset-url.js";
// Pages begins these decodes alongside the entry module. Consume each
// result once. A blocked inline script or failed decode uses normal loading.
export function takeBoot(path) {
  const pool = globalThis.__hslBoot;
  const url = assetURL(path);
  const task = pool?.get(url);
  if (task) pool.delete(url);
  return task;
}
export async function openingBytes(path) {
  const bytes = await takeBoot(path);
  if (bytes) return bytes;
  const r = await assetFetch(path);
  if (!r.ok) throw Error(path + " HTTP " + r.status);
  return new Response(
    r.body.pipeThrough(new DecompressionStream("gzip")),
  ).arrayBuffer();
}
