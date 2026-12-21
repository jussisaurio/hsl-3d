import { readFinish, familyCount, floorCount } from "./building-style.js";
// Called only for a connected component without imagery. Keep V normalized
// so ordinary survey clipping and native photo coordinates remain intact.
export function wallStyle(codes) {
  let index = 0;
  return (group) => {
    if (group.finish === undefined) {
      const { code } = readFinish(codes[index], "survey wall", index);
      index++;
      group.finish = packedFinish(code, group.max - group.min);
    }
    return group.finish;
  };
}
export function packedFinish(code, height) {
  const floors = floorCount(height, code % familyCount);
  return 1 + code + 64 * floors;
}
