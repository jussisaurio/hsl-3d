// Let the nearest survey use the link first on a compact opening view.
// Background imagery resumes during mesh construction. The second worker
// can start downloading the next block while the first stages GPU uploads.
export function openingStream() {
  let resume, photos, timer, first;
  const ready = new Promise((resolve) => {
    resume = resolve;
  });
  const imagery = new Promise((resolve) => {
    photos = resolve;
  });
  // A slow survey can take several seconds even with a healthy connection.
  // Limit inactivity, so each completed sheet keeps the nearest tile first.
  function progress() {
    if (!resume) return;
    clearTimeout(timer);
    timer = setTimeout(release, 3000);
  }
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
    progress,
    downloaded: photos,
    get pending() {
      return !!resume;
    },
    begin(limit) {
      if (!limit) release();
      else progress();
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
