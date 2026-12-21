import { createNavigation } from "./navigation.js";

// One occupant per panel. The same signal owns intermediate loads,
// mounted callbacks and child dialogs until the panel changes hands.
export function createFeatureSlot() {
  const requests = createNavigation();
  let active,
    lifetime = new AbortController();

  function clear() {
    requests.cancel();
    const previous = active,
      retired = lifetime;
    active = undefined;
    lifetime = new AbortController();
    const next = lifetime;
    retired.abort();
    previous?.dispose?.();
    // An abort listener or disposer can synchronously navigate elsewhere.
    return next === lifetime;
  }

  function mount(create, signal) {
    const feature = create(signal);
    if (signal.aborted) feature?.dispose?.();
    else active = feature;
  }

  function open(load, create, fail) {
    if (!clear()) return;
    const { signal } = lifetime;
    return requests.open(
      () => load(signal),
      (module) => mount(() => create(module, signal), signal),
      (error) => {
        if (clear()) fail(error);
      },
    );
  }
  return {
    clear,
    open,
    replace(create) {
      if (clear()) mount(create, lifetime.signal);
    },
    get signal() {
      return lifetime.signal;
    },
    get active() {
      return active;
    },
  };
}
