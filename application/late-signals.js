// The junctions of a tile are known with the tile, what draws them comes later. Until
// `bring` hands that over, this keeps the junctions of the tiles that stand.
export function lateSignals() {
  const waiting = new Map();
  let lights;
  return {
    register(entry, packet) {
      if (lights) lights.register(entry, packet);
      else if (packet) waiting.set(entry, packet);
      else waiting.delete(entry);
    },
    update(...view) { lights?.update(...view); },
    prepare(...view) { lights?.prepare(...view); },
    warm(...view) { lights?.warm(...view); },
    bring(made) {
      if (lights) return;
      lights = made;
      for (const [entry, packet] of waiting) lights.register(entry, packet);
      waiting.clear();
    },
  };
}
