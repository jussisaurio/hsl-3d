import { rendererShaders } from "./renderer-shaders.js";
import { shaderBuild } from "./shader-build.js";
import { cityPack } from "./city-pack.js";
import { journeyApi } from "./journey-api.js";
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
          ["/api/journey", "/api/departures", "/api/alerts"].includes(
            req.url.split("?")[0],
          )
            ? route(req, res)
            : next(),
        );
      },
    },
    shaderBuild(),
    rendererShaders(),
    cityPack(),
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
      output: { manualChunks: { three: ["three"] } },
    },
  },
});
