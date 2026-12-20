import { footGraph, footRoute, sheetFor } from "./foot-route.js";

let name, data;
async function load(url, i, j) {
  if (!url) return;
  const r = await fetch(url, { signal: AbortSignal.timeout(9000) });
  if (!r.ok) throw Error(r.status);
  const stream = r.body.pipeThrough(new DecompressionStream("gzip"));
  return footGraph(await new Response(stream).arrayBuffer(), i, j);
}
self.onmessage = async ({ data: { id, x, z, u, v, avoid } }) => {
  const [i, j] = sheetFor(u, v);
  const key = "./footpaths/" + i + "_" + j + ".pack";
  try {
    if (name !== key) {
      const url = import.meta.env.DEV
        ? new URL(key, import.meta.url)
        : (await import("./foot-sheets.js")).default[key];
      name = key;
      data = load(url, i, j);
    }
    const graph = await data;
    self.postMessage({
      id,
      path: graph && footRoute(graph, x, z, u, v, avoid),
    });
  } catch {
    if (key === name) name = data = undefined;
    self.postMessage({ id, failed: true });
  }
};
