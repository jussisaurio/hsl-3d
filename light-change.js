import { dayRig } from "./lighting.js";
import { cityPrograms, solveAhead } from "./city-light.js";
import { spareTerrainShader } from "./aerial-atlas.js";
import { sunPrograms } from "./sunlight.js";
import { drawOne, layoutOf } from "./presentation/pipelines.js";

// Night pays nothing for the sun, so the first day needs programs, pipelines
// and two maps of the city. All of it is made ahead, a piece at a time, while
// the picture of the night stays. The two pictures then dissolve on screen:
// the second set of programs for a real dusk would take the driver seconds.
const frame = () => new Promise(requestAnimationFrame);

// Any question waits for whatever the driver still has to do.
async function idle(renderer, ready = () => true) {
  do await frame(); while (!renderer.settled() || !ready());
}

// One object stands for all that share a program and a vertex layout.
function casters(scene, camera) {
  const kinds = new Map();
  scene.traverse((object) => {
    const { geometry } = object;
    if (!object.isMesh || !geometry?.attributes.position || !object.layers.test(camera.layers)) return;
    const key = [!!object.isInstancedMesh, !!object.instanceColor, layoutOf(geometry)].join();
    if (!kinds.has(key)) kinds.set(key, object);
  });
  return kinds;
}
const primed = new Map();
async function primeCasters(renderer, scene, { material, camera, target }) {
  if (!primed.has(material)) primed.set(material, new Set());
  const seen = primed.get(material), small = target.clone();
  small.setSize(4, 4);
  const dressed = (object, draw) => {
    const own = object.material, bound = renderer.getRenderTarget();
    object.material = material;
    try {
      renderer.setRenderTarget(small);
      draw();
    } finally {
      object.material = own;
      renderer.setRenderTarget(bound);
    }
  };
  try {
    const fresh = [...casters(scene, camera)].filter(([key]) => !seen.has(key)), linked = new Set();
    // More at a time while the driver proves quick, as it is once macOS has
    // kept the pipelines. A cold one gets them one by one.
    for (let batch = 1; fresh.length;) {
      const start = performance.now();
      let waited = false;
      for (const [key, object] of fresh.splice(0, batch)) {
        dressed(object, () => renderer.compile({ traverse: (visit) => visit(object), traverseVisible() {} }, camera, scene));
        const program = renderer.properties.get(material).currentProgram;
        if (!linked.has(program)) {
          renderer.hold();
          await idle(renderer, () => program.isReady());
          program.getUniforms();
          linked.add(program);
          waited = true;
        }
        // A tile can leave while its program links.
        if (object.parent) dressed(object, () => drawOne(renderer, object, camera, small));
        seen.add(key);
      }
      renderer.hold();
      await idle(renderer);
      if (!waited) batch = performance.now() - start < 34 ? Math.min(8, 2 * batch) : 1;
    }
  } finally {
    small.dispose();
  }
}

let passes;
async function primePasses(renderer) {
  const { linked, draws, camera } = cityPrograms(renderer);
  await linked;
  for (const [screen, target] of draws) {
    const small = target.clone(), bound = renderer.getRenderTarget();
    small.setSize(4, 4);
    try {
      renderer.setRenderTarget(small);
      renderer.render(screen, camera);
    } finally {
      renderer.setRenderTarget(bound);
      small.dispose();
    }
    renderer.hold();
    await idle(renderer);
  }
}

let running;
export function prepareDay(renderer, scene) {
  spareTerrainShader();
  return running ??= (async () => {
    await (passes ??= primePasses(renderer).catch((error) => { passes = undefined; throw error; }));
    await primeCasters(renderer, scene, cityPrograms(renderer).casters);
    await primeCasters(renderer, scene, sunPrograms());
    await solveAhead(dayRig());
  })().finally(() => { running = undefined; });
}

// Keep the picture of this frame on top while the next ones change below.
// Call right after a render, when the canvas still holds it.
export function curtain(canvas) {
  const sheet = document.createElement("canvas");
  sheet.width = canvas.width;
  sheet.height = canvas.height;
  sheet.style.cssText = canvas.style.cssText + ";pointer-events:none";
  sheet.getContext("2d", { alpha: false }).drawImage(canvas, 0, 0);
  canvas.after(sheet);
  return () => sheet.animate({ opacity: [1, 0] }, { duration: 900, easing: "ease-in-out", fill: "forwards" })
    .finished.catch(() => {}).finally(() => {
      sheet.remove();
      // Safari keeps the memory of a canvas until it is collected.
      sheet.width = sheet.height = 0;
    });
}

// Resolves once the new light shows. `rendered` runs a callback after the
// next frame, `wanted` tells whether the visitor still asks for it.
export async function changeLight({ renderer, scene, day, wanted, rendered, crossing, cross, fixed }) {
  if (day) await prepareDay(renderer, scene).catch((error) => console.warn("Daylight not prepared", error));
  if (!wanted()) return;
  // Both sets of programs are there, so the sun can really rise or set.
  if (crossing()) return cross();
  await new Promise((shown) => rendered((calm) => {
    if (!wanted()) return shown();
    if (!calm) renderer.getContext().flush();
    const open = calm || curtain(renderer.domElement);
    fixed();
    // Two frames, so that the first has reached the screen.
    rendered(() => rendered(() => { if (!calm) open(); shown(); }));
  }));
}
