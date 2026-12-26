import { pictureOnly } from "./presentation/card-only.js";
import { makeSmaller } from "./presentation/smaller-pictures.js";
import { assetFetch as fetch } from "./asset-url.js";
import { Texture } from "three";
import { decodeMap } from "./decode-map.js";
import { uploadSlot } from "./uploads.js";

// DOM images can synchronously decode when texSubImage2D first sees them.
// A transferred bitmap has already been decoded and oriented by the worker.
// Nobody reads the alpha of these: the card packs them once nobody moves the map.
// `width` makes the picture that wide instead, in the same shape.
export function streetPhoto(url, flipY, ready, anisotropy = 4, width) {
  const texture = pictureOnly(new Texture()),
    controller = new AbortController();
  makeSmaller(texture);
  texture.flipY = false;
  texture.anisotropy = anisotropy;
  texture.addEventListener("dispose", () => {
    controller.abort();
    texture.image?.close?.();
  });
  async function load() {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw Error(res.status);
    const image = await decodeMap(await res.blob(), {
      imageOrientation: flipY ? "flipY" : "none",
      premultiplyAlpha: "none",
      ...(width && { resizeWidth: width, resizeQuality: "high" }),
    }, { signal: controller.signal });
    await uploadSlot();
    if (controller.signal.aborted) {
      image.close();
      return;
    }
    texture.image = image;
    texture.needsUpdate = true;
    ready?.(texture);
  }
  load().catch((e) => {
    if (!controller.signal.aborted)
      console.warn("Street photo unavailable", url, e);
  });
  return texture;
}
