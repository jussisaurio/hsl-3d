import { Sphere } from "three";

// Things of many small boxes, all in one list: those in the view come first, and the
// main picture ends there. The sun map draws the whole list, for a shadow may fall
// into the view from outside. Only for solid things, whose order does not show.
const low = 60, bounds = new Sphere();

// `places` = [{ x, y, z }] of the things, `radius` and `tall` in metres.
export function viewFirst(meshes, { radius, tall }) {
  let places = [], lists = [], first = [], all = true;
  for (const mesh of meshes) {
    let total;
    mesh.onBeforeRender = (renderer, scene, camera) => {
      total = mesh.count;
      if (!all && !camera.isOrthographicCamera) mesh.count = lists[meshes.indexOf(mesh)].seen;
    };
    mesh.onAfterRender = () => { mesh.count = total; };
  }
  const attributes = (mesh) => [mesh.instanceMatrix, mesh.instanceColor, mesh.geometry.attributes.kind];
  function arrange(shown) {
    first = shown;
    for (const [m, { owners, kept }] of lists.entries()) {
      const mesh = meshes[m];
      let n = 0;
      for (const seen of [true, false]) {
        for (let i = 0; i < owners.length; i++) if (shown[owners[i]] === seen) {
          attributes(mesh).forEach(({ array, itemSize }, k) => { for (let e = 0; e < itemSize; e++) array[n * itemSize + e] = kept[k][i * itemSize + e]; });
          n++;
        }
        if (seen) lists[m].seen = n;
      }
      if (!mesh.count) continue;
      for (const attribute of attributes(mesh)) {
        attribute.clearUpdateRanges();
        attribute.addUpdateRange(0, mesh.count * attribute.itemSize);
        attribute.needsUpdate = true;
      }
    }
  }
  return {
    // After the lists were written anew. `owners` tells for each mesh whose each box is.
    fill(things, owners) {
      places = things;
      lists = meshes.map((mesh, m) => ({ owners: owners[m], seen: mesh.count, kept: attributes(mesh).map(({ array, itemSize }) => array.slice(0, mesh.count * itemSize)) }));
      first = places.map(() => true);
      all = true;
    },
    // Before each picture. From high above nearly everything is in the view.
    look({ eye, frustum, hidden }) {
      all = eye.y > low;
      if (all) return;
      let missing = 0, spare = 0;
      const shown = places.map(({ x, y, z }, i) => {
        // The scenery of a moving map is drawn a little wider than the view.
        const away = Math.hypot(x - eye.x, z - eye.z);
        const seen = frustum.intersectsSphere(bounds.set(bounds.center.set(x, y + tall / 2, z), Math.hypot(radius, tall / 2) + 0.05 * away)) && !hidden?.(x, z, y - 1, y + tall, radius);
        if (seen && !first[i]) missing++;
        if (!seen && first[i]) spare++;
        return seen;
      });
      // A few that left the view may stay until somebody new comes.
      if (missing || spare > 4) arrange(shown);
    },
  };
}
