// Directions as four numbers of 16 bits, a third less than three floats. The steps
// are 1/32767, and the card turns them into the same floats for the shader.
export function packNormals(normals) {
  const out = new Int16Array((normals.length / 3) * 4);
  for (let i = 0, k = 0; i < normals.length; i += 3, k += 4)
    for (let d = 0; d < 3; d++) out[k + d] = Math.round(normals[i + d] * 32767);
  return out;
}
