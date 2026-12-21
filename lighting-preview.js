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
        // The junction probe measures light on moving subjects. Its ground
        // lighting is baked, so count actual cars inside the sampled crop.
        const draw = "traffic.draw(cars, street, camera.position, roadView, mirrorView);";
        if (!src.includes(draw)) throw Error("Missing traffic draw");
        src = src.replace(draw, draw + `
          if (window.lampCrop && cars) {
            let subjects = 0;
            for (const car of cars) {
              if (car.alpha < .95) continue;
              const p = screen(car.x, car.z, 1);
              if (p.visible && p.x > 0 && p.x < w && p.y > window.lampCrop.top &&
                  p.y < window.lampCrop.bottom) subjects++;
            }
            window.lampSubjects = subjects;
          }
        `);
        const check = "!clockRate.ready(now, targetRate)";
        if (!src.includes(check)) throw Error("Missing frame cadence check");
        // Every cached path uses frame time for expiry. While frozen,
        // render both sides of the comparison from the current textures.
        for (const mode of ["parked", "panning", "settling"]) {
          const cached = mode + " ? now : 0";
          if (!src.includes(cached)) throw Error("Missing render cache " + mode);
          src = src.replace(cached, mode + " && window.frozen === undefined ? now : 0");
        }
        return src.replace(check, "(window.frozen === undefined && " + check + ")");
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
