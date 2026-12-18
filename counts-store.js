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
export class CountDays {
  constructor(storage) {
    this.storage = storage;
    this.sql = storage.sql;
    this.sql.exec(
      "CREATE TABLE IF NOT EXISTS totals(day INTEGER PRIMARY KEY, counts TEXT NOT NULL)",
    );
  }
  async fetch(request) {
    const today = Math.floor(Date.now() / 86400000);
    if (request.method === "GET") {
      return Response.json(
        this.sql
          .exec(
            "SELECT * FROM totals WHERE day > ? ORDER BY day DESC",
            today - 30,
          )
          .toArray()
          .map((r) => ({
            date: new Date(r.day * 86400000).toISOString().slice(0, 10),
            ...JSON.parse(r.counts),
          })),
        { headers: { "Cache-Control": "no-store" } },
      );
    }
    const length = Number(request.headers.get("content-length"));
    if (!length || length > 1024) return new Response(null, { status: 413 });
    const batch = await request.json().catch(() => null);
    if (!addCounts({}, batch)) return new Response(null, { status: 400 });
    const last = this.sql
      .exec("SELECT counts FROM totals WHERE day=?", today)
      .toArray()[0];
    const totals = addCounts(last ? JSON.parse(last.counts) : {}, batch);
    this.sql.exec(
      "INSERT OR REPLACE INTO totals VALUES(?,?)",
      today,
      JSON.stringify(totals),
    );
    if (!last) await this.storage.setAlarm((today + 1) * 86400000);
    return new Response(null, { status: 204 });
  }
  async alarm() {
    const today = Math.floor(Date.now() / 86400000);
    this.sql.exec("DELETE FROM totals WHERE day<=?", today - 30);
    if (this.sql.exec("SELECT 1 FROM totals LIMIT 1").toArray().length)
      await this.storage.setAlarm((today + 1) * 86400000);
  }
}
