import names from "./rail-names.json" with { type: "json" };
import platforms from "./central-platforms.json" with { type: "json" };
import { section } from "./platform-profile.js";
const day = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Helsinki",
  dateStyle: "short",
});
const time = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Helsinki",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
export function clock(stamp, now) {
  return (
    (day.format(stamp) === day.format(now)
      ? ""
      : day.format(stamp).slice(5).split("-").reverse().join(".") + " ") +
    time.format(stamp)
  );
}
const clean = (s) => (typeof s === "string" ? s.trim().slice(0, 40) : "");
export function validId(date, n) {
  return (
    /^\d{4}-\d\d-\d\d$/.test(date) &&
    Number.isInteger(n) &&
    n > 0 &&
    n < 1000000
  );
}
const station = (code) => (Object.hasOwn(names, code) ? names[code] : code);
function departure(t, now) {
  if (
    !t ||
    !validId(t.departureDate, t.trainNumber) ||
    !["Long-distance", "Commuter"].includes(t.trainCategory) ||
    !Array.isArray(t.timeTableRows)
  )
    return;
  const rows = t.timeTableRows;
  const i = rows.findIndex(
    (r) =>
      r?.stationShortCode === "HKI" &&
      r.type === "DEPARTURE" &&
      r.commercialStop === true &&
      r.trainStopping !== false,
  );
  if (i === -1) return;
  const d = rows[i];
  if (d.actualTime) return;
  const scheduled = Date.parse(d.scheduledTime);
  if (!Number.isFinite(scheduled)) return;
  const cancelled = !!(t.cancelled || d.cancelled);
  const forecast = Date.parse(d.liveEstimateTime);
  const estimate = !cancelled && Number.isFinite(forecast) ? forecast : null;
  const at = estimate ?? scheduled;
  if (at < now - (cancelled ? 180000 : 60000)) return;
  const arrivals = rows
    .slice(i + 1)
    .filter(
      (r) =>
        r?.type === "ARRIVAL" &&
        r.commercialStop &&
        r.trainStopping !== false &&
        r.stationShortCode,
    );
  const stops = cancelled ? arrivals : arrivals.filter((r) => !r.cancelled);
  const codes = stops.map((r) => clean(r.stationShortCode));
  const loop = codes.at(-1) === "HKI" && codes.includes("LEN");
  const firstHalf = loop ? codes.slice(0, codes.indexOf("LEN")) : [];
  const via = firstHalf.find((k) => k === "TKL" || k === "MYR");
  const end = station(codes.at(-1));
  const destination = loop
    ? "Lentoasema · Airport"
    : end || "Destination unconfirmed";
  const number = t.trainNumber;
  const category = t.trainCategory;
  const label =
    clean(t.commuterLineID) ||
    [clean(t.trainType), number].filter(Boolean).join(" ");
  const track = cancelled ? "" : clean(d.commercialTrack);
  const change = !cancelled && arrivals.some((r) => r.cancelled);
  const delay =
    estimate == null ? null : Math.round((estimate - scheduled) / 60000);
  return {
    key: t.departureDate + "/" + number,
    date: t.departureDate,
    number,
    label,
    category,
    scheduled,
    estimate,
    at,
    delay,
    cancelled,
    change,
    track,
    sector: track ? clean(d.stopSector) : "",
    destination,
    via: station(via),
    loop,
    calls: codes.map(station),
    arrivals: arrivals.flatMap((r) => {
      const code = clean(r.stationShortCode);
      if (!code || r.actualTime) return [];
      const planned = Date.parse(r.scheduledTime);
      const prediction = Date.parse(r.liveEstimateTime);
      const skipped = cancelled || !!r.cancelled;
      const estimated = Number.isFinite(prediction) && prediction > at;
      // Do not infer the destination delay from the origin. A delayed
      // departure can make an unadjusted downstream timetable impossible.
      const arrival = estimated ? prediction : planned;
      return [
        {
          code,
          name: station(code),
          scheduled: Number.isFinite(planned) ? planned : null,
          skipped,
          at:
            !skipped && Number.isFinite(arrival) && arrival > at
              ? arrival
              : null,
          estimated: !skipped && estimated,
          track: skipped ? "" : clean(r.commercialTrack),
        },
      ];
    }),
    skipped: change
      ? arrivals
          .filter((r) => r.cancelled)
          .map((r) => station(clean(r.stationShortCode)))
      : [],
  };
}
export function departures(trains, now) {
  if (!Array.isArray(trains)) throw Error("Malformed HKI response");
  const unique = new Map();
  for (const t of trains.slice(0, 32)) {
    const d = departure(t, now);
    if (d) unique.set(d.key, d);
  }
  return [...unique.values()].sort(
    (a, b) => a.at - b.at || a.number - b.number,
  );
}
// A ring train can call at Pasila twice. Count each departure once and
// prefer its first usable call, even if an earlier call was cancelled.
export function compareArrivals(rows, code, ready) {
  if (code === "HKI") return [];
  const options = [];
  for (const row of rows) {
    if (row.at < ready) continue;
    const calls = row.arrivals.filter((c) => c.code === code);
    if (!calls.length) continue;
    const call = calls.find((c) => !c.skipped) ?? calls[0];
    options.push({ row, call });
  }
  return options.sort(
    (a, b) =>
      Number(a.call.skipped) - Number(b.call.skipped) ||
      (a.call.at ?? Infinity) - (b.call.at ?? Infinity) ||
      a.row.at - b.row.at ||
      a.row.number - b.row.number,
  );
}
export function platformView(track) {
  if (!Object.hasOwn(platforms, track)) return;
  const points = platforms[track];
  const z = Math.max(...points.map((p) => p[1])) - 24;
  const bounds = section(points, z);
  // Looking north from the concourse side of each platform, beneath
  // Central's train shed. A high camera would look down onto its roof.
  return bounds && [(bounds[0] + bounds[1]) * 0.5, z, 12, 0.054, 0.105, 1.7];
}
export function formation(data, row) {
  if (
    !data ||
    data.trainNumber !== row.number ||
    data.departureDate !== row.date ||
    !Array.isArray(data.journeySections)
  )
    return;
  const part = data.journeySections.find((s) => {
    const begin = s?.beginTimeTableRow;
    return (
      begin?.stationShortCode === "HKI" &&
      begin.type === "DEPARTURE" &&
      Date.parse(begin.scheduledTime) === row.scheduled
    );
  });
  if (!part) return;
  const wagons = Array.isArray(part.wagons) ? part.wagons.slice(0, 40) : [];
  const engines = Array.isArray(part.locomotives)
    ? part.locomotives.slice(0, 10)
    : [];
  // An EMU may be reported as both a wagon and a locomotive. Keep the
  // formation strip exclusively in wagon order. Never sum the two lists.
  const types = [
    ...new Set(
      engines
        .map((x) => clean(x?.locomotiveType))
        .concat(wagons.map((x) => clean(x?.wagonType)))
        .filter(Boolean),
    ),
  ];
  const stock = wagons
    .filter((w) => w?.wagonType)
    .sort((a, b) => a.location - b.location)
    .map((w) => ({
      type: clean(w.wagonType),
      number:
        w.salesNumber > 0 && Number.isSafeInteger(w.salesNumber)
          ? w.salesNumber
          : null,
      services: [
        w.catering && "Café",
        w.disabled && "Accessible",
        w.pet && "Pets",
        w.bicycle && "Bikes",
      ].filter(Boolean),
    }));
  const length =
    Number.isFinite(part.totalLength) && part.totalLength > 0
      ? part.totalLength
      : null;
  const speed =
    Number.isFinite(part.maximumSpeed) && part.maximumSpeed > 0
      ? part.maximumSpeed
      : null;
  if (types.length || length || speed) return { types, stock, length, speed };
}
