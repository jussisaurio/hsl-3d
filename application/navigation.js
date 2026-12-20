// One pending foreground action per map. Imports can finish and stay cached,
// but only the latest action may present a view or report a load failure.
export function createNavigation() {
  let revision = 0;
  let busy, release;
  function clearBusy() {
    busy?.removeAttribute("aria-busy");
    busy = release = undefined;
  }
  function cancel() {
    ++revision;
    release?.();
    clearBusy();
  }
  async function open(load, present, failed, button) {
    cancel();
    const request = revision;
    busy = button;
    busy?.setAttribute("aria-busy", "true");
    try {
      // Startup can await a camera preset. Cancelling must unblock the
      // first frame even if the network never finishes that import.
      const cancelled = new Promise(resolve => { release = resolve; });
      const result = await Promise.race([load(), cancelled]);
      if (request === revision) present(result);
    } catch (error) {
      if (request === revision) failed(error);
    } finally {
      if (request === revision) clearBusy();
    }
  }
  return { cancel, open, revision: () => revision, get pending() { return !!release; } };
}
