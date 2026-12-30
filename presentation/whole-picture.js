// WebGPU builds the pipeline for a new kind of thing beside the page and leaves
// its draw out until then. Nothing stops, but a picture can have a gap. This
// tells which object was left out, asks for another picture, and lets others
// wait for a whole one.
//
// What stands where something is not built yet:
//   a tile that arrives   the blocks it replaces, until `knows` has all its houses
//   another light, snow   the same thing in its old light (lit-shader.js)
//   a pass that keeps its image    its old image, and it is drawn again
//   anything else         nothing. It appears as soon as it is there
//
// renderer.js waits for this file before the app may start. So it imports
// nothing: what it shares with the app would leave the main chunk, and a
// hundred others with it. `layoutOf` is the one of pipelines.js.

// `views` are the roots of the city, `missed` runs after a render that left
// something out. A draw ahead (`renderer.ahead`) leaves nothing out of a picture. What is `minor` is not even asked for. The context counts in
// `skipped` at the call of a draw, from the start and never back.
export function drawWhatIsThere(renderer, { context = renderer.getContext(), views, missed, wake = () => {}, layoutOf, minor = () => false, clock = () => performance.now() }) {
  // A number for each kind of geometry. This runs for every draw of every picture,
  // where putting texts together adds up.
  const layouts = new Map(), numbers = new WeakMap();
  function kindKey(geometry, object) {
    let number = numbers.get(geometry);
    if (number === undefined) {
      const layout = layoutOf(geometry);
      if (!layouts.has(layout)) layouts.set(layout, layouts.size);
      numbers.set(geometry, number = layouts.get(layout));
    }
    return number * 4 + (object.isInstancedMesh ? 2 : 0) + (object.instanceColor ? 1 : 0);
  }
  const shown = new WeakMap(), gaps = new Map();
  let city = false, left = 0, looked = 0, asked = false, vain = 0;
  const { render, renderBufferDirect } = renderer;
  // Some draws pass by all this: raw ones, and passes outside a render. So
  // whatever lacked something, once its pipelines are there the city is drawn
  // again. A draw that waits for nothing must not keep a phone awake for ever.
  function check() {
    asked = false;
    if (context.skipped === looked) return void (vain = 0);
    looked = context.skipped;
    if (!context.waiting && ++vain > 3) return;
    context.whole().then(wake);
  }
  renderer.renderBufferDirect = function (camera, scene, geometry, material, object, group) {
    renderer.missed = city && !object.userData.vital && minor(object);
    if (renderer.missed) return;
    // The survey has selected its ranges in onBeforeRender. An empty
    // selection needs no material or uniforms, but a first visit still
    // prepares this layout, as do intentional zero-area uploads.
    if (!renderer.ahead && (geometry.drawRange.count === 0 ||
        (geometry.index || object.isPoints) && context.emptyCopies?.()) &&
        shown.get(material)?.has(kindKey(geometry, object))) return;
    const before = context.skipped;
    // Its shader may still be on the way. The context has counted it then.
    context.patient = true;
    try {
      renderBufferDirect.call(renderer, camera, scene, geometry, material, object, group);
    } catch (error) {
      if (error !== context.unready) throw error;
    } finally {
      context.patient = false;
    }
    if (context.skipped > before) {
      renderer.missed = true;
      left++;
    } else {
      const kinds = shown.get(material), key = kindKey(geometry, object);
      if (!kinds) shown.set(material, new Set([key]));
      else if (!kinds.has(key)) kinds.add(key);
    }
  };
  renderer.render = function (root, camera) {
    const outer = city, before = left;
    city = views.includes(root);
    try {
      render.call(renderer, root, camera);
    } finally {
      city = outer;
    }
    const count = left - before;
    if (views.includes(root)) gaps.set(root, { count, at: clock() });
    if (count) renderer.ahead ? wake() : missed(root);
    // After everything that this picture still draws.
    if (!asked) asked = !queueMicrotask(check);
  };
  // Objects of the city that the last picture went without. A view with a gap
  // is drawn again at once, so an old entry is of a view nobody uses now.
  renderer.absent = () => {
    let sum = 0;
    for (const { count, at } of gaps.values()) if (clock() - at < 5000) sum += count;
    return sum;
  };
  // Whether it has been drawn before, so that it will not leave a gap.
  renderer.knows = (object) => !!shown.get(object.material)?.has(kindKey(object.geometry, object));
  renderer.settled = () => context.waiting === 0;
}

// The title lifts once the city has arrived and two pictures in a row had no
// gap: the first whole one may still bring something new into view behind it.
export function wholePicture(renderer, { arrived, need = 2 }) {
  let whole = 0;
  // A gap in one of the passes would be a hole as well.
  return () => (whole = arrived() && !renderer.absent() && !renderer.getContext().missing ? whole + 1 : 0) >= need;
}

// The rest is built while the visitor looks on: `next` draws one new thing off
// screen, which starts its pipeline, and returns false when there is none left.
// The view goes first, and asking takes no more than `share` ms of a picture.
export function buildBeside(renderer, { context, next, most = 3, share = 2, clock = () => performance.now() }) {
  let done = false;
  return () => {
    const start = clock();
    while (!done && !renderer.absent() && context.waiting < most && clock() - start < share) done = !next();
    return done;
  };
}
