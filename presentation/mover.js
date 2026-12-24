import { moving } from "../lit-shader.js";

// Marks a material that moves by itself but takes no part in the light of the
// city. Those that do need only `defines: { MOVES: 1 }`.
export function mover(material) {
  material.defines = { ...material.defines, MOVES: 1 };
  material.onBeforeCompile = (shader) => moving(shader, material);
  return material;
}
