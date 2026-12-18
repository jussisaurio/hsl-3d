const labels = {
  ars: "Arrived",
  dep: "Left stop area",
  doo: "Door opened",
  doc: "Doors closed",
};
const reasons = {
  GLOBAL: "global setting",
  AHEAD: "ahead of schedule",
  LINE: "line setting",
  PRIOEXEP: "priority exception",
};
const age = 180000;
// Rebuild visits from the bounded log on each delivery. Reports may arrive
// out of order. Never extend a door interval to "now" or to departure.
const order = { ars: 0, doo: 1, doc: 2, dep: 3, tlr: 4, tla: 5 };
export function seconds(ms) {
  return (ms < 50 ? "<0.1" : Math.round(ms / 100) / 10) + " s";
}
// HSL can publish the response before the request with identical timestamps.
// Request IDs are only eight bits. Correlate on this journey over a short
// window and always show unmatched replies as independent observations.
export function eventDisplay(log, event, now, names) {
  if (
    event &&
    !log.some(
      (row) =>
        row.kind === event.kind &&
        row.at === event.at &&
        row.id === event.id &&
        row.stop === event.stop,
    )
  ) {
    log.push(event);
    log.sort((a, b) => a.at - b.at || order[a.kind] - order[b.kind]);
  }
  while (log.length && (log[0].at < now - age || log.length > 32)) log.shift();
  const lines = [],
    requests = new Map();
  let visit, opened, session;
  for (const e of log) {
    // Preserve completed rows across a reconnect without joining messages
    // from opposite sides of the gap, including wrapped signal request IDs.
    if (e.session !== session) {
      session = e.session;
      visit = opened = undefined;
      requests.clear();
    }
    if (e.kind === "tlr") {
      const sent = e.level !== "norequest";
      const title = sent
        ? (e.level === "high" ? "High priority" : "Priority") + " requested"
        : "No request sent";
      const reason = !sent && reasons[e.reason];
      const detail = [
        e.group != null ? "Group " + e.group : "",
        reason,
        sent ? "#" + e.id : "",
      ]
        .filter(Boolean)
        .join(" · ");
      const row = { title, at: e.at, detail, kind: "priority" };
      requests.delete(e.id);
      if (sent) requests.set(e.id, row);
      lines.push(row);
    } else if (e.kind === "tla") {
      const row = requests.get(e.id);
      const label = e.decision === "ACK" ? "Acknowledged" : "Negative reply";
      if (row && e.at - row.at <= 10000) {
        row.detail += " · " + e.decision;
        if (e.at > row.at) row.detail += " after " + (e.at - row.at) + " ms";
        row.reply = e.decision;
        requests.delete(e.id);
      } else
        lines.push({
          at: e.at,
          title: label,
          kind: "priority",
          detail: "#" + e.id + " · " + e.decision,
          reply: e.decision,
        });
    } else {
      const name = names?.get(e.stop);
      const detail = name || (e.stop ? "Stop " + e.stop : "No stop reported");
      const row = { at: e.at, title: labels[e.kind], detail, kind: "stop" };
      lines.push(row);
      if (!e.stop || visit?.stop !== e.stop || e.kind === "ars") {
        visit = opened = undefined;
        if (!e.stop) continue;
        visit = { stop: e.stop, intervals: [], total: 0 };
      }
      if (e.kind === "ars") visit.arrival = e.at;
      if (e.kind === "doo") {
        // A second opening with a missing close cannot establish continuity.
        opened = e.at;
      }
      if (e.kind === "doc" && opened !== undefined) {
        if (e.at === opened) {
          opened = undefined;
          continue;
        }
        const duration = e.at - opened;
        row.detail += " · Open " + seconds(duration);
        visit.intervals.push([opened, e.at]);
        visit.total += duration;
        opened = undefined;
      }
      if (e.kind === "dep") {
        if (visit.arrival !== undefined && e.at > visit.arrival) {
          row.detail +=
            " · " + seconds(e.at - visit.arrival) + " since arrival";
          if (visit.intervals.length) {
            visit.name = detail;
            visit.departure = e.at;
            row.visit = visit;
          }
        }
        visit = opened = undefined;
      }
    }
  }
  return lines.reverse();
}
