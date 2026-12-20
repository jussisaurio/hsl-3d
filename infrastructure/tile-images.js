// Parallel decodes can finish after a sibling fetch rejects. Close their
// images on arrival if this packet has already failed.
export function tileImages() {
  let owned = [];
  function keep(image) {
    if (owned) owned.push(image);
    else image.close();
    return image;
  }
  function survey(city) {
    if (city) for (const part of city.parts) keep(part.bitmap);
    return city;
  }
  function discard() {
    const images = owned;
    owned = null;
    for (const image of images ?? []) image.close();
  }
  return { keep, survey, discard };
}
