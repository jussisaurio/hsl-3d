import { mapPixels } from "./map-pixels.js";
self.onmessage = async ({ data }) => {
  const { id } = data;
  let image;
  try {
    ({ image } = await mapPixels(data));
    self.postMessage({ id, image }, [image?.data?.buffer ?? image?.buffer ?? image]);
  } catch (error) {
    image?.close?.();
    self.postMessage({ id, error: String(error) });
  }
};
