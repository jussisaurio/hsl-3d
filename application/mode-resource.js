// A loaded module may remain cached for the page lifetime. Its controls,
// timers and listeners are active only while the current mode wants them.
// An unresolved import belongs to the slot, so a quick re-entry shares it.
export function resource(load, start, failed) {
  let wanted = false,
    pending,
    module,
    stop;
  function activate() {
    if (!wanted || stop) return;
    try {
      stop = start(module);
    } catch (error) {
      failed(error);
    }
  }
  function enable(next) {
    wanted = next;
    if (!wanted) {
      const dispose = stop;
      stop = undefined;
      dispose?.();
    } else if (module) activate();
    else if (!pending) {
      pending = Promise.resolve()
        .then(load)
        .then(
          (value) => {
            pending = undefined;
            module = value;
            activate();
          },
          (error) => {
            pending = undefined;
            if (wanted) failed(error);
          },
        );
    }
    return pending;
  }
  return {
    enable,
    get active() {
      return stop ? module : undefined;
    },
  };
}

// Controls anchored in the page shell are installed once. Only their
// current subscription and visible contents belong to a particular ride.
export function ridePanelResource({ load, install, refresh, clear, failed }) {
  let panel, owner;
  const slot = resource(
    load,
    (module) => {
      panel ??= install(module);
      refresh(panel);
      return () => clear(panel);
    },
    failed,
  );
  return {
    sync(ride) {
      if (ride === owner) {
        if (slot.active) refresh(panel);
        return;
      }
      owner = ride;
      slot.enable(false);
      if (ride) return slot.enable(true);
    },
    get active() {
      return slot.active ? panel : undefined;
    },
  };
}
