import { rendererShaders } from "./renderer-shaders.js";
import { shaderBuild } from "./shader-build.js";
import { cityPack } from "./city-pack.js";
import { defineConfig } from "vite";
export default defineConfig({
  plugins: [shaderBuild(), rendererShaders(), cityPack()],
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
