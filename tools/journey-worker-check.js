import assert from "node:assert/strict";
const url = process.argv[2] || "http://127.0.0.1:8791/api/journey";
const headers = {
  Origin: "https://jussisaurio.github.io",
  "Content-Type": "application/json",
};
const pre = await fetch(url, { headers, method: "OPTIONS" });
assert.equal(pre.status, 204);
assert.equal(pre.headers.get("access-control-allow-origin"), headers.Origin);
async function post(data, fields = headers) {
  return fetch(url, {
    headers: fields,
    method: "POST",
    body: JSON.stringify(data),
  });
}
assert.equal(
  (await post([], { ...headers, Origin: "https://other.invalid" })).status,
  403,
);
assert.equal((await post({ query: "{routes{id}}" })).status, 400);
assert.equal((await post("z".repeat(300))).status, 413);
const future = await fetch(url + "?api=999999", {
  headers,
  method: "POST",
  body: "[]",
});
assert.equal(future.status, 409);
assert.equal((await future.json()).error, "update_server");
const result = await post([60.172992, 24.942044, 60.220358, 24.946913]);
assert.equal(result.status, 200);
assert.equal(result.headers.get("access-control-allow-origin"), headers.Origin);
const journeys = await result.json();
assert(journeys.some((j) => j.legs.some((l) => l.from.stop?.gtfsId)));
console.log(
  "Passed preflight, origin, query and body restrictions.",
  journeys.length,
  "real journeys returned.",
);
