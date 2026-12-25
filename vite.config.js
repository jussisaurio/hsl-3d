import { transitOperation } from "./api-contract.js";
import { rendererShaders } from "./renderer-shaders.js";
import { threeFields } from "./infrastructure/three-fields.js";
import { shaderBuild } from "./shader-build.js";
import { cityPack } from "./city-pack.js";
import { joinedProps } from "./tile-props.js";
import { journeyApi } from "./journey-api.js";
import { cardFirst } from "./infrastructure/gated-page.js";
import { defineConfig, loadEnv } from "vite";
export default defineConfig({
  plugins: [
    {
      name: "local-journey-planner",
      configureServer(server) {
        const { DIGITRANSIT_KEY } = loadEnv(
          server.config.mode,
          server.config.root,
          "DIGITRANSIT_KEY",
        );
        const route = journeyApi(DIGITRANSIT_KEY);
        server.middlewares.use((req, res, next) =>
          transitOperation(req.url.split("?")[0])
            ? route(req, res)
            : next(),
        );
      },
    },
    threeFields(),
    shaderBuild(),
    rendererShaders(),
    cityPack(),
    joinedProps(),
    cardFirst(),
  ],
  worker: { format: "es" },
  optimizeDeps: {
    include: [
      "maplibre-gl",
      "pbf",
      "@mapbox/vector-tile",
      "three",
      "three/addons/utils/BufferGeometryUtils.js",
    ],
  },
  build: {
    rollupOptions: {
      output: { manualChunks: (id) => id.includes("vite/preload-helper") ? "preload" : /\/three\.(core|module)\.js$/.test(id) ? "three" : undefined },
    },
  },
});
