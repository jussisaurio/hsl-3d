// The electronic sign and the HUD share a reader. A pin overrides proximity
// without restarting a request already serving the same physical stop.
export function walkDepartures({
  nearby,
  loadStops,
  watch,
  clock = globalThis,
}) {
  let reader, pin;
  function select(code, show) {
    const current = (pin = { code, show });
    try {
      reader?.check();
      const frame = reader?.frame;
      if (frame?.code === code) show(frame.rows, frame.message, frame.stop);
      return release;
    } catch (error) {
      release();
      throw error;
    }
    function release() {
      if (pin !== current) return;
      pin = undefined;
      reader?.check();
    }
  }
  function start(position) {
    reader?.close();
    let target, release;
    const active = { check, close };
    reader = active;
    const timer = clock.setInterval(check, 3000);
    function retire() {
      target = undefined;
      active.frame = undefined;
      const dispose = release;
      release = undefined;
      dispose?.();
    }
    function close() {
      if (reader !== active) return;
      reader = undefined;
      clock.clearInterval(timer);
      retire();
    }
    function check() {
      if (reader !== active) return;
      const here = position();
      let code;
      if (here) {
        code = pin?.code;
        if (!code) {
          let range = 32 * 32;
          for (const row of nearby(here.x, here.z)) {
            if (!row.shelter?.display) continue;
            const distance = (row.x - here.x) ** 2 + (row.z - here.z) ** 2;
            if (distance < range) {
              range = distance;
              code = row.code;
            }
          }
        }
      }
      if (code === target?.code) return;
      retire();
      if (code) {
        target = { code };
        open(target);
      }
    }
    async function open(request) {
      const { code } = request;
      function publish(rows, message, stop) {
        if (target !== request) return;
        active.frame = { code, rows, message, stop };
        if (pin?.code === code) pin.show(rows, message, stop);
      }
      try {
        const stops = await loadStops();
        if (target !== request) return;
        const stop = stops.find((s) => s.code === code);
        if (!stop?.id) return publish([], "No timetable for this pole");
        const dispose = watch(stop, (rows, message) =>
          publish(rows, message, stop),
        );
        if (target === request) release = dispose;
        else dispose();
      } catch {
        if (target !== request) return;
        retire();
        if (pin?.code === code) pin.show([], "Departures unavailable");
      }
    }
    try {
      check();
      return close;
    } catch (error) {
      close();
      throw error;
    }
  }
  return { start, select };
}
