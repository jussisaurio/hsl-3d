// Feed arrays and poses are borrowed until the next sample. Publish the
// whole frame before resolving actions, including synchronous UI callbacks.
// A held camera pose belongs only to presentation, never the actor list.
export function createTransitFrame({
  read,
  entry,
  boarding,
  session,
  crossing,
  arrive,
}) {
  let current = {
    vehicles: [],
    actors: [],
    draw: [],
    online: false,
    connected: false,
  };

  function sample(now, view) {
    const previous = current;
    const selection = session.selection;
    const rideSource = entry.source(now, session, boarding);
    current = read(now, { ...view, rideSource });

    const arrival = entry.resolve(current);
    if (arrival) arrive(arrival, now);
    boarding.sample(current, now);

    // A replay wrapping ends an existing crossing. It cannot end a ride
    // newly committed to the first frame of the next loop.
    const ended =
      crossing &&
      selection &&
      session.selection === selection &&
      (current.time < previous.time ||
        !current.vehicles.some((v) => v.id === selection.id));
    const waiting = session.held;
    const vehicle = session.sample(current, now, !!ended);
    return {
      feed: current,
      vehicle,
      lost:
        !vehicle && session.selection
          ? {
              selection: session.selection,
              reason: session.loss,
              tracked: session.follow,
            }
          : undefined,
      waitingChanged: waiting !== session.held,
    };
  }

  return {
    sample,
    get current() {
      return current;
    },
    get second() {
      return Math.floor(current.time);
    },
    serviceState() {
      const { vehicles, online, connected, time } = current;
      return { vehicles, online, connected, time };
    },
  };
}
