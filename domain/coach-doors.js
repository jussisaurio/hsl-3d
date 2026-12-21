// Vertex material codes occupy the low band. Each higher band identifies
// one rigid leaf, including its glass, paint and trim. Tags are part of
// the worker mesh format and are independent of vehicle articulation.
export const finishStride = 64;
export const leafTags = {
  stack: { rear: finishStride, front: 2 * finishStride },
  split: { rear: 3 * finishStride, front: 4 * finishStride },
};

// A front cab has no forward pocket. Both leaves stack behind the opening.
export function doorLeaves(style, cab, z, pitch) {
  const tags = leafTags[cab ? "stack" : style];
  return [
    { tag: tags.front, centre: z - pitch * 0.243, post: true },
    { tag: tags.rear, centre: z + pitch * 0.243, post: false },
  ];
}

// Distances in metres. Stacking leaves slide past the rear jamb on two
// parallel tracks. The outer leaf carries the centre post. Split leaves
// each move half a bay so the post clears the edge of the opening.
export function doorMotions(pitch) {
  const { stack, split } = leafTags;
  const half = pitch / 2;
  return {
    [stack.rear]: { unplug: 0.105, travel: half + 0.055 },
    [stack.front]: { unplug: 0.235, travel: pitch + 0.037 },
    [split.rear]: { unplug: 0.145, travel: half },
    [split.front]: { unplug: 0.145, travel: -half },
  };
}

export function leafMotion(finish, layout) {
  if (finish >= finishStride)
    return layout.entrance.motions[
      Math.floor(finish / finishStride) * finishStride
    ];
}
