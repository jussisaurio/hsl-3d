import { packKitModels } from "./presentation/street-kit-stream.js";
import { unpackKit } from "./domain/street-kit.js";
import { platformFurniture } from "./platform-furniture.js";
import { yardLooks } from "./domain/yards.js";
import { kitModels, lampSheet } from "./presentation/street-kit-models.js";

self.onmessage = ({ data: buffer }) => {
  const { pieces } = unpackKit(buffer);
  const platforms = platformFurniture();
  const { models, moving, up, transfer } = packKitModels(kitModels([...pieces.values(), ...platforms.values(), yardLooks]));
  const lamps = lampSheet();
  self.postMessage({ buffer, platforms, models, moving, up, lamps }, [buffer, ...transfer,
    ...Object.values(lamps).flatMap(({ buffer }) => buffer ?? [])]);
};
