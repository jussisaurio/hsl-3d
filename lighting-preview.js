import { build, createServer, preview } from "vite";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

// A/B captures freeze the simulation timestamp. Submit a real draw for
// each animation callback during the comparison, even at the same time.
// This plugin only runs in the isolated lighting test server.
export async function lightingPreview(dev) {
  const plugins = [
    {
      name: "lighting-frame-step",
      enforce: "pre",
      transform(src, id) {
        if (!id.endsWith("/main.js")) return;
        const check = "!clockRate.ready(now, targetRate)";
        if (!src.includes(check)) throw Error("Missing frame cadence check");
        // The aerial cache also keys its refresh to the frozen timestamp.
        const cached = "parked ? now : 0";
        if (!src.includes(cached)) throw Error("Missing aerial cache check");
        return src
          .replace(cached, "parked && window.frozen === undefined ? now : 0")
          .replace(check, "(window.frozen === undefined && " + check + ")");
      },
    },
  ];
  const options = { host: "127.0.0.1", port: 4186 };
  if (dev) {
    const server = await createServer({ plugins, server: options });
    await server.listen();
    return server;
  }
  const outDir = await mkdtemp(join(tmpdir(), "hsl-lighting-"));
  const clean = () => rm(outDir, { recursive: true, force: true });
  try {
    await build({
      plugins,
      build: { outDir, emptyOutDir: true },
      logLevel: "error",
    });
    const site = await preview({ build: { outDir }, preview: options });
    return {
      resolvedUrls: site.resolvedUrls,
      async close() {
        await site.close();
        await clean();
      },
    };
  } catch (error) {
    await clean();
    throw error;
  }
}
