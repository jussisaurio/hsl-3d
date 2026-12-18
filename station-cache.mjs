// One fixed station, shared by City pulse and Weather room. The radar and
// player position never enter this cache. Preserve each caller's own cadence.
export function stationCache() {
  let latest = null,
    next = 0,
    owner = 0;
  return {
    read(now) {
      return latest && latest.time <= now && now - latest.time <= 1800000
        ? latest
        : null;
    },
    reserve(now) {
      if (latest?.time > now) latest = null;
      if (now < next && next <= now + 60000) return 0;
      next = now + 60000;
      return ++owner;
    },
    finish(ticket, reading, now) {
      if (!ticket || ticket !== owner) return;
      if (reading && reading.time <= now && now - reading.time <= 1800000) {
        if (!latest || reading.time >= latest.time) latest = reading;
      } else {
        next = Math.min(next, now + 5000);
      }
    },
  };
}

export const kaisaniemi = stationCache();
