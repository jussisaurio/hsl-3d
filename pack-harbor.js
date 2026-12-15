import { readFile, readdir } from "node:fs/promises";
import { harborLayout } from "./harbor-meshes.js";

export function packHarbor(bytes) {
  const data = JSON.parse(bytes);
  const count = harborLayout(data);
  let result;
  do result = count.next(); while (!result.done);
  data.layout = result.value;
  return Buffer.from(JSON.stringify(data));
}

export async function readPackedHarbor() {
  const assets = "dist-pages/assets/";
  const manifest = (await readdir(assets)).find(name => name.startsWith("data-"));
  const files = (await import("./" + assets + manifest)).default;
  return readFile("dist-pages/" + files["/harbor.json"]);
}
