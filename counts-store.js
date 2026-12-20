import { events, metricNames } from "./metric-names.js";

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
// Keep legacy array reports working while previously opened tabs are active.
export const maxBytes = 2048;
const natural = (value) => Number.isSafeInteger(value) && value >= 0;
export function reportCounts(report) {
  if (Array.isArray(report)) return addCounts({}, report) ? report : null;
  if (!report || typeof report !== "object" || Object.keys(report).length !== 6)
    return null;
  const { id, seq, seconds, state, counts, path } = report;
  if (
    typeof id !== "string" ||
    !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(
      id,
    ) ||
    !natural(seq) ||
    !natural(seconds) ||
    !["actions", "hidden", "visible", "exit"].includes(state) ||
    !Array.isArray(counts) ||
    (counts.length && !addCounts({}, counts)) ||
    !Array.isArray(path) ||
    path.some(
      (step, i) =>
        !Array.isArray(step) ||
        step.length !== 2 ||
        !natural(step[0]) ||
        step[0] > seconds ||
        (i && step[0] < path[i - 1][0]) ||
        !events.has(step[1]),
    )
  )
    return null;
  return counts;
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
      "CREATE TABLE IF NOT EXISTS visit_batches(day INTEGER NOT NULL, id TEXT NOT NULL, seq INTEGER NOT NULL, report TEXT NOT NULL, PRIMARY KEY(id,seq))",
    );
    this.sql.exec(
      "CREATE INDEX IF NOT EXISTS visit_days ON visit_batches(day)",
    );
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
      const params = new URL(request.url).searchParams;
      if (params.has("visits")) {
        const after = Number(params.get("after"));
        if (!natural(after)) return new Response(null, { status: 400 });
        const rows = this.sql
          .exec(
            "SELECT rowid AS cursor,day,report FROM visit_batches WHERE day > ? AND rowid > ? ORDER BY rowid LIMIT 256",
            today - 30,
            after,
          )
          .toArray();
        return Response.json(
          rows.map((r) => ({
            cursor: r.cursor,
            date: new Date(r.day * dayMs).toISOString().slice(0, 10),
            ...JSON.parse(r.report),
          })),
          { headers: { "Cache-Control": "no-store" } },
        );
      }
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
    if (!length || length > maxBytes)
      return new Response(null, { status: 413 });
    const report = await request.json().catch(() => null);
    const batch = reportCounts(report);
    if (!batch) return new Response(null, { status: 400 });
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
    if (!Array.isArray(report)) {
      // The client may retry or deliver the exit before earlier batches.
      // Keep sequence numbers and count each batch only once.
      const added = this.sql
        .exec(
          "INSERT OR IGNORE INTO visit_batches VALUES(?,?,?,?) RETURNING seq",
          today,
          report.id,
          report.seq,
          JSON.stringify(report),
        )
        .toArray();
      if (!added.length) return new Response(null, { status: 204 });
    }
    const last = this.sql
      .exec("SELECT counts FROM totals WHERE day=?", today)
      .toArray()[0];
    const previous = last ? JSON.parse(last.counts) : {};
    const totals = batch.length ? addCounts(previous, batch) : previous;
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
    this.sql.exec("DELETE FROM visit_batches WHERE day<=?", today - 30);
    if (this.sql.exec("SELECT 1 FROM totals LIMIT 1").toArray().length)
      await this.storage.setAlarm((today + 1) * dayMs);
  }
}
