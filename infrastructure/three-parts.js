import { fileURLToPath } from "node:url";

// Three ships its classes as one file, so one that only a trip or a hall needs came with
// the opening. The same classes also lie there one by one. The renderer takes these
// instead, and every part of the page loads the ones that it uses.
const parts = fileURLToPath(new URL("../src/", import.meta.resolve("three")));
export const threeClasses = parts + "Three.Core.js";
// What the renderer uses beside the public classes.
const inner = {
  "math/MathUtils.js": "RAD2DEG, floorPowerOfTwo, generateUUID",
  "utils.js": "ReversedDepthFuncs, createElementNS, isTypedArray, probeAsync, yieldToMain",
  "renderers/shaders/UniformsUtils.js": "UniformsUtils, cloneUniforms, getUnlitUniformColorSpace, mergeUniforms",
  "extras/TextureUtils.js": "getByteLength",
};
const joined = "\0three-parts";
// Nothing in the opening bends a curve or cuts a shape. One file for all of them, which
// the first trip, hall or monument that needs one brings along.
const shapes = /\/three\/src\/(extras\/(curves|core|lib|ShapeUtils|Earcut)|geometries\/(Shape|Extrude|Tube|Sphere|Polyhedron|Tetrahedron|Octahedron|Icosahedron|Dodecahedron|Wireframe|Edges)|core\/Raycaster|math\/Line3)/;
export const threeChunk = (id) => shapes.test(id) ? "shapes" : id === joined || id.startsWith(parts) ? "core" : undefined;
export const threeParts = () => ({
  name: "three-parts",
  enforce: "pre",
  resolveId(source, importer) {
    if (source === "./three.core.js" && importer.endsWith("/three.module.js")) return joined;
  },
  load(id) {
    if (id !== joined) return;
    return [`export * from ${JSON.stringify(threeClasses)};`, ...Object.entries(inner).map(([file, names]) => `export { ${names} } from ${JSON.stringify(parts + file)};`)].join("\n");
  },
});
