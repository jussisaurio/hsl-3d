// Three asks for the uniforms of a program on its first use. That takes a few
// milliseconds, so one program at a time does so, each in its own frame.
const usable = new WeakSet();
let last = -Infinity;

// Resolves once the program can be used without waiting.
export async function programReady(renderer, program, patience = 4000) {
  const end = performance.now() + patience;
  for (let now; (now = performance.now()) < end && renderer.info.programs.includes(program); ) {
    if (usable.has(program)) return true;
    if (now - last > 6 && program.isReady()) {
      last = now;
      if (program.getUniforms()) usable.add(program);
    }
    renderer.adopt?.();
    await new Promise(requestAnimationFrame);
  }
  return false;
}

// Link full-screen passes for their own kind of target before a frame needs
// them. Two passes may share one program.
export async function linkPasses(renderer, screens, camera, target) {
  const bound = renderer.getRenderTarget();
  renderer.setRenderTarget(target);
  try {
    for (const screen of screens) renderer.compile(screen, camera);
  } finally {
    renderer.setRenderTarget(bound);
  }
  await Promise.all(screens.map(({ material }) =>
    programReady(renderer, renderer.properties.get(material).currentProgram)));
}
