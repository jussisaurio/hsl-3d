import { pagePath, pageCount, pageDirectory } from "./domain/ortho-pages.js";
import { packPhotos, orthoPages } from "./ortho-pack.js";
import { regionalPack } from "./regional-pack.js";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";
import { gzip } from "node:zlib";
const compress = promisify(gzip);
const pattern = /^\d+-\d+(?:-\d+\.bin|\.mask)$/;
export function cityPack() {
  let root;
  return {
    name: "packed-city",
    configResolved(config) {
      root = join(config.publicDir, "city");
    },
    // Replace only the built copies. The source meshes stay available for
    // offline survey tools and tests, and static hosts need no configuration.
    async generateBundle() {
      const photos = join(root, "..", "ortho");
      for (const name of (await readdir(photos)).sort()) {
        if (!/^\d+-\d+\.webp$/.test(name)) continue;
        for (const [id, source] of await packPhotos(
          await readFile(join(photos, name)),
        ))
          this.emitFile({
            type: "asset",
            fileName: pagePath(name.slice(0, -5), id).slice(1),
            source,
          });
      }
      const vector = join(root, "..", "vector");
      for (const name of await readdir(vector, { recursive: true })) {
        if (!name.endsWith(".pbf")) continue;
        const source = regionalPack(await readFile(join(vector, name)));
        this.emitFile({ type: "asset", fileName: "vector/" + name, source });
      }
      for (const name of await readdir(root)) {
        if (!pattern.test(name)) continue;
        const source = await compress(await readFile(join(root, name)));
        this.emitFile({ type: "asset", fileName: "city/" + name, source });
      }
    },
    configureServer(server) {
      server.middlewares.use(pageDirectory, async (req, res, next) => {
        const match = req.url.match(/^\/(\d+-\d+)-(\d+)\.webp$/);
        if (!match || +match[2] >= pageCount) return next();
        try {
          const image = await readFile(
            join(root, "..", "ortho", match[1] + ".webp"),
          );
          for await (const [, page] of orthoPages(image, +match[2])) {
            res.setHeader("Content-Type", "image/webp");
            res.setHeader("Content-Length", page.length);
            res.end(page);
          }
        } catch {
          next();
        }
      });
      server.middlewares.use("/city/", async (req, res, next) => {
        const name = req.url.slice(1).split("?")[0];
        if (req.method !== "GET" || !pattern.test(name)) return next();
        try {
          const bytes = await compress(await readFile(join(root, name)));
          res.setHeader("Content-Type", "application/octet-stream");
          res.setHeader("Content-Length", bytes.length);
          res.end(bytes);
        } catch {
          next();
        }
      });
    },
  };
}
