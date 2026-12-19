// The roof raster also drives shadows and flights. Only a pedestrian's
// centre collides with slender posts. Wall clearance samples ignore them.
export function walkingHeight(tile, cell, u, v, centre) {
  let height = tile?.heights?.[cell] || -Infinity;
  if (tile?.openings) {
    const posts = tile.openings.get(cell);
    if (posts !== undefined) {
      height = -Infinity;
      if (centre && posts)
        for (let i = 0; i < posts.length; i += 2)
          if ((u - posts[i]) ** 2 + (v - posts[i + 1]) ** 2 < 0.55 ** 2)
            return Infinity;
    }
  }
  return height;
}
