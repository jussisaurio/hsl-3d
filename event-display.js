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
    log.sort(
      (a, b) =>
        a.at - b.at || Number(a.kind === "tla") - Number(b.kind === "tla"),
    );
  }
  while (log.length && (log[0].at < now - age || log.length > 32)) log.shift();
  const lines = [],
    requests = new Map();
  let arrived;
  for (const e of log) {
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
      let detail = name || (e.stop ? "Stop " + e.stop : "No stop reported");
      if (e.kind === "ars") arrived = e;
      if (e.kind === "dep") {
        if (e.stop && arrived?.stop === e.stop)
          detail +=
            " · " + Math.round((e.at - arrived.at) / 1000) + " s since arrival";
        arrived = null;
      }
      lines.push({ at: e.at, title: labels[e.kind], detail, kind: "stop" });
    }
  }
  return lines.reverse();
}
