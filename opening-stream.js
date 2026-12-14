// Let the nearest survey use the link first on a compact opening view.
// The vector response releases peripheral imagery. The worker's final
// response opens the second tile slot while the first stages GPU uploads.
export function openingStream() {
  let resume, photos, timer, first;
  const ready = new Promise((resolve) => {
    resume = resolve;
  });
  const imagery = new Promise((resolve) => {
    photos = resolve;
  });
  function release() {
    if (!resume) return;
    clearTimeout(timer);
    photos();
    resume();
    resume = null;
  }
  return {
    ready,
    imagery,
    release,
    vector: photos,
    get pending() {
      return !!resume;
    },
    begin(limit) {
      if (!limit) release();
      else if (resume) timer = setTimeout(release, 3000);
    },
    allow(key) {
      if (!resume) return true;
      if (first === undefined) first = key;
      return first === key;
    },
    focus(key) {
      if (first !== undefined && key !== first) release();
    },
  };
}
