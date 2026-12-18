import assert from "node:assert/strict";
const endpoint = process.argv[2] || "http://127.0.0.1:8791/api/alerts";
const origin = "https://jussisaurio.github.io";
const post = (body, version = "1", site = origin) =>
  fetch(endpoint + "?api=" + version, {
    method: "POST",
    headers: { Origin: site, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
assert.equal((await post({ query: "{alerts{id}}" })).status, 400);
assert.equal((await post("en", "999")).status, 409);
assert.equal((await post("fi", "1", "https://other.invalid")).status, 403);
const a = await post("en");
assert.equal(a.status, 200);
assert.equal(a.headers.get("access-control-allow-origin"), origin);
const en = await a.json();
assert(Array.isArray(en.rows) && Math.abs(Date.now() - en.time) < 90000);
for (const row of en.rows) {
  assert(["en", "fi", "sv"].includes(row.lang) && row.title);
  assert(Array.isArray(row.scopes));
  assert(row.periods.every((p) => p.to === null || p.to > en.time));
  assert(!Object.hasOwn(row, "languages"));
}
const fi = await (await post("fi")).json();
assert(Array.isArray(fi.rows));
console.log(
  "Fixed operation, origin, version and localized notices passed.",
  en.rows.length,
  "notices. Shared snapshot",
  fi.time === en.time,
);
