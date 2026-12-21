// A pin survives a load failure so the next HUD scan doesn't automatically
// retry a broken view. Closing or changing poles invalidates all callbacks.
export function createWalkTimetable({
  load,
  state,
  choose,
  report = console.warn,
}) {
  let current;

  function dispose(release) {
    try {
      release();
    } catch (error) {
      report(error);
    }
  }

  function retire(owner) {
    owner.active = false;
    owner.pick.stop = undefined;
    while (owner.releases.length) dispose(owner.releases.pop());
  }

  function close() {
    const old = current;
    current = undefined;
    if (old) retire(old);
    if (!current) state("closed");
  }

  async function open({ row, mode, to }, line) {
    const pick = {
      row,
      mode,
      x: row.x,
      z: row.z,
      wanted: line,
      to: line ? to : undefined,
    };
    const old = current;
    const owner = (current = { pick, active: true, releases: [] });
    if (old) retire(old);
    if (!owner.active) return;
    state("loading");

    // A cached frame can close this panel before watch returns its release.
    function own(release) {
      if (owner.active) owner.releases.push(release);
      else dispose(release);
    }
    function fail(error) {
      if (!owner.active) return;
      retire(owner);
      if (current === owner) state("failed");
      report(error);
    }

    try {
      const { mount, watch } = await load();
      if (!owner.active) return;
      const view = mount(pick, (service) => {
        if (!owner.active) return;
        choose({
          row,
          mode,
          online: true,
          arrived: true,
          line: service.wanted,
          to: service.to,
        });
      });
      own(() => view.close());
      if (!owner.active) return;
      own(
        watch(row.code, (rows, message, stop) => {
          if (!owner.active) return;
          pick.stop = stop;
          try {
            view.render(rows, message, stop);
          } catch (error) {
            fail(error);
          }
        }),
      );
    } catch (error) {
      fail(error);
    }
  }

  return {
    open,
    close,
    get pinned() {
      return current?.pick;
    },
  };
}
