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
        server.middlewares.use("/api/journey", journeyApi(DIGITRANSIT_KEY));
      },
    },
    shaderBuild(),
    rendererShaders(),
    cityPack(),
  ],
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
