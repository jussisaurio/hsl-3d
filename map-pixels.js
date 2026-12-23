// The worker and the local recovery must agree about the decode options.
export async function mapPixels({ source, options }) {
  return { image: await createImageBitmap(source, options) };
}
