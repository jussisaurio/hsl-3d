// Safari has no requestIdleCallback. Whatever asked for one there never ran, or ran at
// once in the middle of the work. This stand-in is loaded before all others, so nobody
// has to think of it: it waits for a timer that comes on time, which tells that the page
// is not busy, and gives the time that is left of a picture.
const step = 16, late = 6, share = 6;

export function idleStandIn(host = globalThis, now = () => performance.now()) {
  const tickets = new Map();
  let last = 0;
  return {
    requestIdleCallback(run, { timeout = 1000 } = {}) {
      const ticket = ++last, since = now();
      (function wait() {
        const due = now() + step;
        tickets.set(ticket, host.setTimeout(() => {
          const at = now(), didTimeout = at - since >= timeout;
          if (at - due > late && !didTimeout) return wait();
          tickets.delete(ticket);
          run({ didTimeout, timeRemaining: () => Math.max(0, share - (now() - at)) });
        }, step));
      })();
      return ticket;
    },
    cancelIdleCallback(ticket) {
      host.clearTimeout(tickets.get(ticket));
      tickets.delete(ticket);
    },
  };
}

if (!globalThis.requestIdleCallback) Object.assign(globalThis, idleStandIn());
