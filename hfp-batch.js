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
    let v;
    try {
      v = JSON.parse(message.toString()).VP;
    } catch {
      return;
    }
    if (
      !v ||
      !Number.isFinite(v.tsi) ||
      !v.lat ||
      !v.long ||
      !v.desi ||
      v.desi === "000"
    )
      return;
    const t = topic.split("/");
    const id = v.oper + "-" + v.veh;
    observe?.(t, v, id);
    rows.push([
      v.tsi,
      t[6],
      id,
      v.desi,
      t[11],
      v.lat,
      v.long,
      v.hdg,
      v.spd,
      v.dl,
      // HFP v2 topic next_stop is a GTFS stop_id. Empty and EOL have no pole.
      Number(t[13]) || 0,
      v.drst === 0 || v.drst === 1 ? v.drst : null,
      Number.isFinite(v.acc) ? v.acc : null,
      t[9],
    ]);
    if (rows.length >= 192) flush();
    else if (!timer) timer = setTimeout(flush, 60);
  };
}
