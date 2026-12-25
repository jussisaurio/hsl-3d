import { ShaderMaterial } from "three";

// Three deletes a program with the last material that uses it, and a district
// that comes back would stop the map to link it again. So what it would release
// with that one is hidden from it, and the program and its source stay. The
// material itself is gone: never use one again after letting it go.
export function keepPrograms({ properties }) {
  const { dispose } = ShaderMaterial.prototype;
  ShaderMaterial.prototype.dispose = function () {
    const own = properties.has(this) && properties.get(this);
    const last = !!own && [...own.programs?.values() ?? []].some(({ usedTimes }) => usedTimes === 1);
    if (last) own.programs = undefined;
    dispose.call(this);
    // Three still holds it for its source. Its textures can go.
    if (last) this.uniforms = {};
  };
}
