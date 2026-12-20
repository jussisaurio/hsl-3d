import { register } from "node:module";
register("./cloudflare-loader.js", import.meta.url);
export const { default: worker, JourneyGate } =
  await import("../journey-worker.js");
