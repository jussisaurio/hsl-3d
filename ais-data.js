// Digitraffic AIS REST and MQTT use different time units, field names and geometry.
// Never treat a missing speed as stopped or a missing heading as due north.
export const discoveryURL =
  "https://meri.digitraffic.fi/api/ais/v1/locations?latitude=60.16&longitude=24.96&radius=3";
export const maxVessels = 96;
const valid = (n) => Number.isInteger(n) && n >= 100000000 && n <= 999999999;
const degrees = (n) => (Number.isFinite(n) && n >= 0 && n < 360 ? n : null);

export function freshAIS(fix, now) {
  const age = now - fix.time;
  // Stationary class A vessels can have minutes between broadcasts.
  return (
    age >= 0 &&
    age <=
      ((fix.speed !== null && fix.speed < 0.3) ||
      fix.status === 5 ||
      fix.status === 1
        ? 360
        : 120)
  );
}

export function aisLocation(p, mmsi = p?.mmsi) {
  if (!p || !valid(mmsi)) return;
  const { lat, lon, time, sog, heading, cog, navStat } = p;
  if (
    ![lat, lon, time].every(Number.isFinite) ||
    time <= 0 ||
    Math.hypot((lat - 60.16) * 111, (lon - 24.96) * 55.5) > 3.05
  )
    return;
  return {
    mmsi,
    lat,
    lon,
    time,
    speed:
      Number.isFinite(sog) && sog >= 0 && sog < 102.3
        ? (sog * 1852) / 3600
        : null,
    heading: degrees(heading),
    course: degrees(cog),
    status:
      Number.isInteger(navStat) && navStat >= 0 && navStat < 15
        ? navStat
        : null,
  };
}

export function discoverAIS(data, now) {
  if (!Array.isArray(data?.features)) throw Error("Invalid AIS discovery");
  const latest = new Map();
  for (const f of data.features) {
    const p = f?.properties,
      c = f?.geometry?.coordinates;
    if (!p || !Array.isArray(c) || !Number.isFinite(p.timestampExternal))
      continue;
    const fix = aisLocation(
      { ...p, lon: c[0], lat: c[1], time: p.timestampExternal / 1000 },
      p.mmsi ?? f.mmsi,
    );
    if (
      !fix ||
      fix.time > now + 5 ||
      now - fix.time > 600 ||
      latest.get(fix.mmsi)?.time >= fix.time
    )
      continue;
    latest.set(fix.mmsi, fix);
  }
  return [...latest.values()]
    .sort((a, b) => b.time - a.time)
    .slice(0, maxVessels);
}

export function aisMetadata(p, mmsi = p?.mmsi) {
  if (
    !valid(mmsi) ||
    !p ||
    (p.mmsi !== undefined && p.mmsi !== mmsi) ||
    !Number.isFinite(p.timestamp) ||
    p.timestamp <= 0
  )
    return;
  const dimension = (key, max) => {
    const n = p["ref" + key] ?? p["referencePoint" + key];
    return Number.isInteger(n) && n > 0 && n <= max ? n : null;
  };
  const a = dimension("A", 511),
    b = dimension("B", 511),
    c = dimension("C", 63),
    d = dimension("D", 63);
  const type = p.shipType ?? p.type;
  return {
    mmsi,
    time: p.timestamp / 1000,
    imo:
      Number.isInteger(p.imo) && p.imo >= 1000000 && p.imo <= 9999999
        ? p.imo
        : null,
    name:
      typeof p.name === "string"
        ? p.name.replace(/@+$/, "").trim().slice(0, 40)
        : "",
    type: Number.isInteger(type) && type > 0 && type < 100 ? type : null,
    a,
    b,
    c,
    d,
    length: a && b ? a + b : null,
    width: c && d ? c + d : null,
  };
}
