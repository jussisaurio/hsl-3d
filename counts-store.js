import { metricNames } from "./metric-names.js";

export function addCounts(previous, batch) {
  if (
    !Array.isArray(batch) ||
    !batch.length ||
    batch.length > metricNames.size ||
    new Set(batch).size !== batch.length ||
    batch.some((k) => !metricNames.has(k))
  )
    return null;
  const totals = { ...previous };
  for (const name of batch) totals[name] = (totals[name] || 0) + 1;
  return totals;
}
const dayMs = 86400000;
const slots = 65536;
const utf8 = new TextEncoder();

// Linear counting. A collision loses a bit of information, so correct
// occupancy rather than reporting the number of set bits as an exact count.
export function estimateIPs(occupied, loads) {
  return Math.min(loads, Math.round(-slots * Math.log1p(-occupied / slots)));
}

async function bucket(secret, address) {
  const key = await crypto.subtle.importKey(
    "raw",
    secret,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const digest = await crypto.subtle.sign("HMAC", key, utf8.encode(address));
  return new DataView(digest).getUint16(0);
}

export class CountDays {
  constructor(storage) {
    this.storage = storage;
    this.sql = storage.sql;
    this.sql.exec(
      "CREATE TABLE IF NOT EXISTS totals(day INTEGER PRIMARY KEY, counts TEXT NOT NULL)",
    );
    this.sql.exec(
      "CREATE TABLE IF NOT EXISTS ip_day(day INTEGER PRIMARY KEY, secret BLOB NOT NULL, bits BLOB NOT NULL, occupied INTEGER NOT NULL)",
    );
  }
  async fetch(request) {
    if (request.method === "GET") {
      const today = Math.floor(Date.now() / dayMs);
      return Response.json(
        this.sql
          .exec(
            "SELECT * FROM totals WHERE day > ? ORDER BY day DESC",
            today - 30,
          )
          .toArray()
          .map((r) => ({
            date: new Date(r.day * dayMs).toISOString().slice(0, 10),
            ...JSON.parse(r.counts),
          })),
        { headers: { "Cache-Control": "no-store" } },
      );
    }
    const length = Number(request.headers.get("content-length"));
    if (!length || length > 1024) return new Response(null, { status: 413 });
    const batch = await request.json().catch(() => null);
    if (!addCounts({}, batch)) return new Response(null, { status: 400 });
    const started = Date.now();
    const today = Math.floor(started / dayMs);
    const address =
      batch.includes("loads") && request.headers.get("X-Count-Address");
    let index, alarm;
    if (address) {
      let secret = this.sql
        .exec("SELECT secret FROM ip_day WHERE day=?", today)
        .toArray()[0]?.secret;
      if (!secret) {
        this.sql.exec("DELETE FROM ip_day WHERE day < ?", today);
        alarm = this.storage.setAlarm((today + 1) * dayMs);
        secret = crypto.getRandomValues(new Uint8Array(32)).buffer;
        this.sql.exec(
          "INSERT INTO ip_day VALUES(?,?,?,0)",
          today,
          secret,
          new ArrayBuffer(slots / 8),
        );
      }
      [index] = await Promise.all([bucket(secret, address), alarm]);
    }
    // Reads and writes below run synchronously, after signing, so requests
    // that finish in a different order cannot overwrite one another.
    const last = this.sql
      .exec("SELECT counts FROM totals WHERE day=?", today)
      .toArray()[0];
    const totals = addCounts(last ? JSON.parse(last.counts) : {}, batch);
    if (index !== undefined) {
      const row = this.sql
        .exec("SELECT bits, occupied FROM ip_day WHERE day=?", today)
        .toArray()[0];
      if (row) {
        const bits = new Uint8Array(row.bits),
          byte = index >>> 3,
          mask = 1 << (index & 7);
        let occupied = row.occupied;
        if (!(bits[byte] & mask)) {
          bits[byte] |= mask;
          this.sql.exec(
            "UPDATE ip_day SET bits=?, occupied=? WHERE day=?",
            bits.buffer,
            ++occupied,
            today,
          );
        }
        totals.ipCountStartedUTC ??= new Date(started).toISOString();
        totals.uniqueIPsEstimate = estimateIPs(occupied, totals.loads);
      }
    }
    this.sql.exec(
      "INSERT OR REPLACE INTO totals VALUES(?,?)",
      today,
      JSON.stringify(totals),
    );
    if (!last && !alarm && Date.now() < (today + 1) * dayMs)
      await this.storage.setAlarm((today + 1) * dayMs);
    return new Response(null, { status: 204 });
  }
  async alarm() {
    const today = Math.floor(Date.now() / dayMs);
    this.sql.exec("DELETE FROM ip_day WHERE day < ?", today);
    this.sql.exec("DELETE FROM totals WHERE day<=?", today - 30);
    if (this.sql.exec("SELECT 1 FROM totals LIMIT 1").toArray().length)
      await this.storage.setAlarm((today + 1) * dayMs);
  }
}
