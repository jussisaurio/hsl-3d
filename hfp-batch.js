import { modes } from "./domain/transit-modes.js";
import { reportRow } from "./domain/observation.js";

export function hfpReport(topic, message, observe) {
  let v;
  try {
    v = JSON.parse(message.toString()).VP;
  } catch {
    return;
  }
  if (
    !v ||
    !Number.isFinite(v.tsi) ||
    !Number.isFinite(v.lat) || !v.lat ||
    !Number.isFinite(v.long) || !v.long ||
    !v.desi ||
    v.desi === "000"
  )
    return;
  const t = topic.split("/");
  if (!modes.includes(t[6]) || v.oper == null || v.veh == null) return;
  const id = v.oper + "-" + v.veh;
  observe?.(t, v, id);
  const pole = Number(t[13]);
  return reportRow({
    time: v.tsi, mode: t[6], id, line: v.desi, to: t[11] ?? "",
    lat: v.lat, lon: v.long, angle: Number.isFinite(v.hdg) ? v.hdg : null,
    speed: Number.isFinite(v.spd) ? v.spd : null,
    delay: Number.isFinite(v.dl) ? v.dl : null,
    // Empty and EOL carry no pole in HFP v2.
    nextStop: Number.isSafeInteger(pole) && pole > 0 ? pole : 0,
    doors: v.drst === 0 || v.drst === 1 ? v.drst : null,
    acceleration: Number.isFinite(v.acc) ? v.acc : null,
    routeId: t[9],
  });
}

export function batchReports(post, observe) {
  const rows = [];
  let timer;
  function flush() {
    clearTimeout(timer);
    timer = undefined;
    post(rows);
    rows.length = 0;
  }
  return (topic, message) => {
    const row = hfpReport(topic, message, observe);
    if (!row) return;
    rows.push(row);
    if (rows.length >= 192) flush();
    else if (!timer) timer = setTimeout(flush, 60);
  };
}
