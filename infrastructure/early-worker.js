// The page starts a tile worker ahead of this code. See early-tile.js. It
// serves once. If it broke before its first tile, a new one takes its place:
// nobody listens to a worker between the page and that tile.
export function earlyWorker(ready, spawn, patience = 5000) {
  return {
    // The others wait until its script is here and then find it in the cache.
    here: ready && Promise.race([ready.here, new Promise((done) => setTimeout(done, patience))]),
    spawn() {
      const first = ready;
      ready = null;
      return first && !first.dead ? first : spawn();
    },
  };
}
