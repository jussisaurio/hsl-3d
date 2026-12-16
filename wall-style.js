import { alphabet } from "./building-style.js";
// Called only for a connected component without imagery. Keep V normalized
// so ordinary survey clipping and native photo coordinates remain intact.
export function wallStyle(codes) {
  let index = 0;
  return (group) => {
    if (group.finish === undefined) {
      const code = alphabet.indexOf(codes[index++]);
      if (code < 0) throw Error("Missing wall style");
      group.finish = packedFinish(code, group.max - group.min);
    }
    return group.finish;
  };
}
export function packedFinish(code, height) {
  const floors = Math.max(
    1,
    Math.round(height / (code % 9 === 6 ? 3.8 : 3.25)),
  );
  return 1 + code + 64 * floors;
}
