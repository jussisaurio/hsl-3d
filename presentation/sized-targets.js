// The small images of the last passes, for each size of the drawing. A gesture goes
// back and forth between two or three sizes, for some pictures between each picture
// and the next. Every size keeps its own images, so that no change allocates any.
export function sizedTargets(make, shares, most = 3) {
  const sets = new Map();
  return (width, height) => {
    const key = width + "x" + height;
    const set = sets.get(key) ?? shares.map((share) => make(Math.ceil(width / share), Math.ceil(height / share)));
    // The set used last comes last, the oldest goes.
    sets.delete(key);
    sets.set(key, set);
    if (sets.size > most) {
      const [oldest, targets] = sets.entries().next().value;
      sets.delete(oldest);
      for (const target of targets) target.dispose();
    }
    return set;
  };
}
