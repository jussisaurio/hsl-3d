// Vertex material codes occupy the low band. Each higher band identifies
// one rigid leaf, including its glass, paint and trim. Position offsets
// in metres are shared by the GPU and the worker's visibility bounds.
export const finishStride = 64;
const stack = {
  rear: { unplug: 0.105, travel: 0.741 },
  front: { unplug: 0.235, travel: 1.408 },
};
const split = {
  rear: { unplug: 0.145, travel: 0.696 },
  front: { unplug: 0.145, travel: -0.696 },
};
const motions = [stack.rear, stack.front, split.rear, split.front];
function tag(motion) {
  return (motions.indexOf(motion) + 1) * finishStride;
}
export function leafTag(separating, direction) {
  const pair = separating ? split : stack;
  return tag(direction < 0 ? pair.front : pair.rear);
}
export function leafMotion(finish) {
  return motions[Math.floor(finish / finishStride) - 1];
}
function offset({ unplug, travel }) {
  return `vec2(-${unplug},${travel})`;
}
export const doorShader = `
 if(coat.a>=${finishStride}.){
   vec2 shift=coat.a>=${tag(stack.front)}. ? ${offset(stack.front)} : ${offset(stack.rear)};
   #ifdef ARTICULATED
   if(coat.a>=${tag(split.rear)}.)
     shift=coat.a>=${tag(split.front)}. ? ${offset(split.front)} : ${offset(split.rear)};
   #endif
   p.xz+=shift*vec2(smoothstep(0.,.26,doorSlide),smoothstep(.24,1.,doorSlide));
 }`;
