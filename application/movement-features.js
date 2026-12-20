// A loaded module may remain cached for the page lifetime. Its controls,
// timers and listeners are active only while the current mode wants them.
// An unresolved import belongs to the slot, so a quick re-entry shares it.
function resource(load, start, failed) {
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

export function movementFeatures({
  touch,
  loadHud,
  loadStick,
  loadBoards,
  scene,
  ground,
  roof,
  position,
  failed,
}) {
  let mode = "pan",
    suspended = false;
  const hud = resource(
    loadHud,
    (api) => {
      api.trailScene(scene, ground, roof);
      return () => api.close();
    },
    (error) => failed("hud", error),
  );
  const boards = resource(
    loadBoards,
    (api) => api.walkBoards(position),
    (error) => failed("boards", error),
  );
  const stick = resource(
    loadStick,
    ({ stick }) => {
      stick.show(true);
      return () => stick.show(false);
    },
    (error) => failed("stick", error),
  );
  function sync() {
    const walking = mode === "walk";
    // Stop polling before the HUD releases any pinned timetable.
    const signs = boards.enable(walking && !suspended);
    const display = hud.enable(walking);
    const pad = stick.enable(touch && mode !== "pan");
    return Promise.all([signs, display, pad]);
  }
  return {
    setMode(next) {
      if (mode !== next && next !== "pan") stick.active?.stick.reset();
      mode = next;
      return sync();
    },
    suspend(value) {
      suspended = value;
      if (value) stick.active?.stick.reset();
      return boards.enable(mode === "walk" && !suspended);
    },
    get hud() {
      return hud.active;
    },
    get stick() {
      return stick.active?.stick;
    },
  };
}
