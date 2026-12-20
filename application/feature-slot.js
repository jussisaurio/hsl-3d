import { createNavigation } from "./navigation.js";

// A panel has a single occupant. Only the current request may mount a
// feature. Mount synchronously and return its frame hooks and disposer.
export function createFeatureSlot() {
  const requests = createNavigation();
  let active;
  function clear() {
    requests.cancel();
    const previous = active;
    active = undefined;
    previous?.dispose?.();
  }
  function mount(create) {
    const revision = requests.revision();
    const feature = create();
    // A feature can navigate away synchronously while constructing its UI.
    if (revision !== requests.revision()) feature?.dispose?.();
    else active = feature;
  }
  function open(load, create, fail) {
    clear();
    return requests.open(load, (module) => mount(() => create(module)), fail);
  }
  return {
    clear,
    open,
    replace(create) {
      clear();
      mount(create);
    },
    revision: requests.revision,
    get active() {
      return active;
    },
  };
}
