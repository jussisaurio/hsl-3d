import { cityPack } from "./city-pack.js";
import { defineConfig } from "vite";
export default defineConfig({
  plugins: [cityPack()],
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
      output: { manualChunks: { three: ["three"], mqtt: ["mqtt"] } },
    },
  },
});
