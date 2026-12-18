// Fixed geographic requests for Helsinki. No user coordinates in URLs.
// FMI open data, CC BY 4.0. See WEATHER.md for the layer contract.
const step = 300000;
const stationId = 100971;
const wfs =
  "https://opendata.fmi.fi/wfs?service=WFS&version=2.0.0&request=getFeature&storedquery_id=";
const radar =
  "https://openwms.fmi.fi/geoserver/Radar/wms?service=WMS&version=1.3.0&request=GetMap&layers=Radar:suomi_rr_eureffin&styles=raster&crs=CRS:84&bbox=24.0,59.8,25.8,60.7&width=128&height=128&format=image/geotiff&time=";
const parameters = [
  "t2m",
  "ws_10min",
  "wd_10min",
  "r_1h",
  "ri_10min",
  "n_man",
  "vis",
  "presentweather",
  "snow_aws",
];
function check(ok) {
  if (!ok) throw Error("FMI data unavailable or format changed");
}
const bounds = {
  t2m: [-60, 55],
  ws_10min: [0, 80],
  wd_10min: [0, 360],
  ri_10min: [0, 400],
  n_man: [0, 9],
  vis: [0, 160000],
  r_1h: [0, 400],
  snow_aws: [0, 300],
  presentweather: [0, 199],
};
const iso = (t) => new Date(t).toISOString().replace(".000Z", "Z");
const timestamp = (now) => Math.floor(now / step) * step;

// Narrow decoder for this exact uncompressed, single-band GeoTIFF.
// Fail closed on new compression, projection, transform or pixel types.
export function decodeRate(buffer) {
  const d = new DataView(buffer);
  const le = d.getUint16(0) === 0x4949;
  const u16 = (at) => d.getUint16(at, le),
    u32 = (at) => d.getUint32(at, le);
  check((le || u16(0) === 0x4d4d) && u16(2) === 42);
  const directory = u32(4),
    count = u16(directory),
    tags = new Map();
  check(count > 0 && count <= 100);
  for (let i = 0; i < count; i++) {
    const p = directory + 2 + i * 12;
    tags.set(u16(p), p);
  }
  function fields(tag, type, n) {
    const p = tags.get(tag);
    check(p && u16(p + 2) === type && u32(p + 4) === n);
    const length = { 2: 1, 3: 2, 4: 4, 12: 8 }[type];
    const offset = length * n <= 4 ? p + 8 : u32(p + 8);
    return Array.from({ length: n }, (_, i) => {
      const at = offset + i * length;
      return type === 12
        ? d.getFloat64(at, le)
        : type === 4
          ? u32(at)
          : type === 3
            ? u16(at)
            : d.getUint8(at);
    });
  }
  for (const [tag, value] of [
    [256, 128],
    [257, 128],
    [258, 16],
    [259, 1],
    [262, 1],
    [277, 1],
    [339, 1],
  ])
    check(fields(tag, 3, 1)[0] === value);
  const crs = fields(34735, 3, 16);
  check(
    crs[12] === 2048 && crs[15] === 4326 && crs[8] === 1025 && crs[11] === 1,
  );
  const [dx, r1, , west, r2, dy, , north] = fields(34264, 12, 16);
  check(
    !r1 &&
      !r2 &&
      Math.abs(dx - 1.8 / 128) < 1e-10 &&
      Math.abs(dy + 0.9 / 128) < 1e-10 &&
      Math.abs(west - 24) < 1e-8 &&
      Math.abs(north - 60.7) < 1e-8,
  );
  check(String.fromCharCode(...fields(42113, 2, 4)) === "0.0\0");
  const rows = fields(278, 3, 1)[0];
  check(rows > 0 && rows <= 128);
  const n = Math.ceil(128 / rows),
    offsets = fields(273, 4, n),
    sizes = fields(279, 4, n);
  const values = new Uint16Array(128 * 128);
  for (let i = 0; i < n; i++) {
    const start = i * rows * 128,
      bytes = Math.min(128 * rows, values.length - start) * 2;
    check(sizes[i] === bytes && offsets[i] + bytes <= buffer.byteLength);
    for (let j = 0; j < bytes; j += 2)
      values[start + j / 2] = u16(offsets[i] + j);
  }
  return values;
}

export function intensity(grid, lat, lon, now = Date.now()) {
  if (
    !grid ||
    !(grid.time <= now && now - grid.time <= step * 4) ||
    !(lat > 59.8 && lat <= 60.7 && lon >= 24 && lon < 25.8)
  )
    return null;
  const x = Math.floor(((lon - 24) * 128) / 1.8),
    y = Math.floor(((60.7 - lat) * 128) / 0.9);
  if (x >= 128 || y >= 128) return null;
  const code = grid.values[128 * y + x];
  return code > 0 && code < 65535 ? code / 100 : null;
}

// FMI's simple feature collection uses fixed field names. Keep this
// worker-compatible without a DOM parser. No markup is inserted into HTML.
export function stationReading(xml, now) {
  const readings = new Map();
  for (const [, body] of xml.matchAll(
    /<BsWfs:BsWfsElement\b[^>]*>([\s\S]*?)<\/BsWfs:BsWfsElement>/g,
  )) {
    const time = Date.parse(body.match(/<BsWfs:Time>([^<]+)</)?.[1]);
    const name = body.match(/<BsWfs:ParameterName>([^<]+)</)?.[1];
    const raw = body.match(/<BsWfs:ParameterValue>([^<]+)</)?.[1]?.trim();
    if (
      !(time <= now && now - time <= 6 * step) ||
      !parameters.includes(name) ||
      !raw ||
      !Number.isFinite(+raw) ||
      +raw < bounds[name][0] ||
      +raw > bounds[name][1]
    )
      continue;
    if (!readings.has(time)) readings.set(time, { time, stationId });
    readings.get(time)[name] = +raw;
  }
  return readings.get(Math.max(...readings.keys())) ?? null;
}
export function latestRadar(xml, now) {
  let time = null;
  for (const [, ref] of xml.matchAll(/<gml:fileReference>([^<]+)</g)) {
    const url = new URL(ref.replaceAll("&amp;", "&"));
    if (url.searchParams.get("layers") !== "Radar:suomi_rr_eureffin") continue;
    const t = Date.parse(url.searchParams.get("time"));
    if (t <= now && now - t <= step * 4 && t > time) time = t;
  }
  return time;
}
async function request(url, signal, binary = false) {
  const r = await fetch(url, {
    credentials: "omit",
    referrerPolicy: "no-referrer",
    redirect: "error",
    signal,
  });
  if (!r.ok) throw Error("FMI HTTP " + r.status);
  const max = binary ? 48000 : 128000;
  const reader = r.body.getReader();
  const storage = new Uint8Array(max);
  let length = 0;
  try {
    check(Number(r.headers.get("content-length")) <= max);
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      check(length + value.length <= max);
      storage.set(value, length);
      length += value.length;
    }
  } catch (error) {
    await reader.cancel().catch(() => {});
    throw error;
  }
  const bytes = storage.buffer.slice(0, length);
  return binary ? bytes : new TextDecoder().decode(bytes);
}
export async function fetchRadar({ now = Date.now(), signal, previous } = {}) {
  const xml = await request(
    wfs +
      "fmi::radar::composite::rr&starttime=" +
      iso(timestamp(now) - 4 * step) +
      "&endtime=" +
      iso(now - (now % 1000)),
    signal,
  );
  const time = latestRadar(xml, now);
  if (!time) return null;
  if (previous?.time === time) return previous;
  const values = decodeRate(await request(radar + iso(time), signal, true));
  return { time, values };
}
export async function fetchStation({ now = Date.now(), signal } = {}) {
  const xml = await request(
    wfs +
      "fmi::observations::weather::simple&fmisid=" +
      stationId +
      "&parameters=" +
      parameters.join(",") +
      "&starttime=" +
      iso(timestamp(now) - 6 * step) +
      "&endtime=" +
      iso(now - (now % 1000)),
    signal,
  );
  return stationReading(xml, now);
}
