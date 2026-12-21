import { stopReference } from "../domain/stop-reference.js";

// The HUD needs the latest visit even when its line and minute text are
// unchanged. Only changes to the visible lines require an atlas upload.
export function createDepartureSigns() {
  const signs = new Map();
  function update(ref, lines, next) {
    if (!lines) return signs.delete(ref);
    const previous = signs.get(ref)?.lines;
    signs.set(ref, { lines, next });
    return (
      !previous ||
      previous.length !== lines.length ||
      lines.some((line, i) => line !== previous[i])
    );
  }
  return {
    update,
    read(stop) {
      return signs.get(stopReference(stop));
    },
  };
}

export const departureSigns = createDepartureSigns();
