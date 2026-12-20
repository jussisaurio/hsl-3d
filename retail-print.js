import { openingType, sign, door } from "./domain/openings.js";
import { streetPhoto } from "./street-photo.js";

// One-based atlas tiles. Only the reviewed lightboxes reproduce an entire
// panel. Smaller cultural prints hang behind selected shop and lobby panes.
const market = [1, 2, 0, 3, 4, 5, 0, 2, 3, 4, 0, 5, 2, 3, 0, 4, 5, 1];
export function printLayout(data) {
  let tiles,
    lastX = Infinity,
    lastZ = Infinity,
    previous = 0;
  // Source records are grouped in order along the frontage. Select once
  // before the camera filter so moving the 145 m disk never changes a sheet.
  for (let i = 0; i < data.length; i += 8) {
    if (data[i] >= 0) continue;
    const type = openingType(data[i]),
      x = data[i + 1],
      z = data[i + 3];
    let tile;
    if (type === sign) {
      tile = market[Math.round((1045.781 - z) / 3.6465)];
    } else {
      if (
        type === door ||
        data[i + 6] < 1.65 ||
        data[i + 7] < 2.3 ||
        (x - lastX) ** 2 + (z - lastZ) ** 2 < 6.2 ** 2
      )
        continue;
      tile = 6 + (Math.abs(Math.round(x * 13 + z * 7)) % 3);
      if (tile === previous) tile = tile === 8 ? 6 : tile + 1;
      previous = tile;
      lastX = x;
      lastZ = z;
    }
    if (!tile) continue;
    tiles ??= new Uint8Array(data.length / 8);
    tiles[i / 8] = tile;
  }
  return tiles;
}

let users = 0,
  pending;
const sheet = { value: null };
export function usePrints(material) {
  if (!users++) {
    pending = streetPhoto("/city/prints.webp", false, (texture) => {
      sheet.value = texture;
    });
  }
  material.uniforms.prints = sheet;
  function release() {
    material.removeEventListener("dispose", release);
    if (!--users) {
      pending.dispose();
      pending = sheet.value = null;
    }
  }
  material.addEventListener("dispose", release);
}
