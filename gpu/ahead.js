// Safari up to WebKit 625 builds pipelines in the queue that the pictures wait in. Every
// worker with a card of its own has another queue, and Metal remembers what it has compiled
// for any of them. So a worker builds each pipeline first and throws it away, and the page
// gets its own one almost for nothing.
//   build(job)   resolves when Metal knows it, also when that failed: then the page builds it alone
export function openAhead({ lanes, wish, spawn = () => new Worker(new URL("./ahead.worker.js", import.meta.url), { type: "module", name: "pipelines" }) }) {
  const jobs = new Map(), workers = [];
  let ids = 0, built = 0, over = false;
  const settle = (id) => { const job = jobs.get(id); jobs.delete(id); if (job) { job.lane.busy--; built++; job.done(); } };
  function close() {
    over = true;
    for (const lane of workers) lane.worker.terminate();
    for (const id of [...jobs.keys()]) settle(id);
  }
  return {
    close,
    // For ?report.
    state: () => ({ built, waiting: jobs.size, over }),
    build(job) {
      if (over) return Promise.resolve();
      let lane = workers.find((l) => !l.busy);
      try {
        if (!lane && workers.length < lanes) {
          workers.push(lane = { worker: spawn(), busy: 0 });
          lane.worker.onmessage = ({ data }) => settle(data.id);
          lane.worker.onerror = close;
        }
        lane ??= workers.reduce((a, b) => b.busy < a.busy ? b : a);
        const id = ++ids;
        return new Promise((done) => { jobs.set(id, { lane, done }); lane.busy++; lane.worker.postMessage({ id, wish, ...job }); });
      } catch { close(); return Promise.resolve(); }
    },
  };
}
