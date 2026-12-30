// For scenery whose vertices already use city coordinates. Placement is
// baked into the buffers, even when the draw range or shader animation
// changes. Grouping by visibility must leave these world coordinates alone.
export function inWorldCoordinates(object) {
  object.matrixAutoUpdate = false;
  object.matrixWorldAutoUpdate = false;
  return object;
}
