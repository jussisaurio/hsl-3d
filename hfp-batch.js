export function batchReports(post) {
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
    rows.push([
      v.tsi,
      t[6],
      v.oper + "-" + v.veh,
      v.desi,
      t[11],
      v.lat,
      v.long,
      v.hdg,
      v.spd,
      v.dl,
    ]);
    if (rows.length >= 192) flush();
    else if (!timer) timer = setTimeout(flush, 60);
  };
}
