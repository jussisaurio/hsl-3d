import { facadeMask } from "./facade-mask.js";
self.onmessage = async ({ data }) => {
  try {
    const image = await createImageBitmap(data);
    const canvas = new OffscreenCanvas(image.width, image.height);
    const atlas = facadeMask(canvas.getContext("2d"), image);
    image.close();
    self.postMessage(atlas, [atlas.data.buffer]);
  } catch {
    self.postMessage(null);
  }
};
