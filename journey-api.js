import { incompatible } from "./api-contract.js";
// Fixed operation shared by local Vite and a standalone Node backend.
const query = `query Journey($a: CoordinateValue!, $b: CoordinateValue!, $c: CoordinateValue!, $d: CoordinateValue!) {
  planConnection(
    origin: {location: {coordinate: {latitude: $a, longitude: $b}}}
    destination: {location: {coordinate: {latitude: $c, longitude: $d}}}
    first: 3
  ) {
    edges { node { duration legs {
      mode distance route { shortName } headsign
      start { scheduledTime estimated { time } }
      end { scheduledTime estimated { time } }
      from { name lat lon stop { code gtfsId } }
      to { name lat lon stop { code gtfsId } }
    } } }
  }
}`;
export function journeyApi(key, origin) {
  const route = journeyRouter(key);
  return async (req, res) => {
    const send = (status, data = []) => {
      res.writeHead(status, {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      });
      res.end(JSON.stringify(data));
    };
    if (origin && req.headers.origin === origin) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Access-Control-Allow-Headers", "Content-Type");
      res.setHeader("Access-Control-Allow-Methods", "POST");
      if (req.method === "OPTIONS") return send(204);
    } else if (origin || req.headers["sec-fetch-site"] === "cross-site")
      return send(403);
    if (
      req.method !== "POST" ||
      req.headers["content-type"] !== "application/json"
    )
      return send(400);
    const conflict = incompatible(
      new URL(req.url || "/", "http://localhost").searchParams.get("api"),
    );
    if (conflict) return send(409, conflict);
    return route(req, send);
  };
}

// A single router owns the rolling request window for this key.
export function journeyRouter(key) {
  let recent = [],
    inflight = 0;
  return async (stream, send) => {
    if (!key) return send(503);
    let variables;
    try {
      const decoder = new TextDecoder();
      let body = "",
        size = 0;
      for await (const part of stream) {
        size += part.length;
        if (size > 256) return send(413);
        body += typeof part === "string" ? part : decoder.decode(part);
      }
      const coords = JSON.parse(body);
      if (!Array.isArray(coords) || coords.length !== 4) return send(400);
      const [a, b, c, d] = coords;
      if (
        ![a, b, c, d].every(Number.isFinite) ||
        Math.min(a, c) < 59.9 ||
        Math.max(a, c) > 60.7 ||
        Math.min(b, d) < 23.8 ||
        Math.max(b, d) > 25.8
      )
        return send(400);
      variables = { a, b, c, d };
    } catch {
      return send(400);
    }
    const now = Date.now();
    recent = recent.filter((t) => now - t < 1000);
    if (recent.length >= 5 || inflight >= 6) return send(429);
    recent.push(now);
    inflight++;
    try {
      const result = await fetch(
        "https://api.digitransit.fi/routing/v2/hsl/gtfs/v1",
        {
          method: "POST",
          signal: AbortSignal.timeout(12000),
          redirect: "manual",
          headers: {
            "Content-Type": "application/json",
            "digitransit-subscription-key": key,
          },
          body: JSON.stringify({ query, variables }),
        },
      );
      if (!result.ok)
        return send([403, 429].includes(result.status) ? 429 : 502);
      const data = await result.json();
      const edges = data.data?.planConnection?.edges;
      if (!Array.isArray(edges)) return send(502);
      return send(
        200,
        edges.map((edge) => edge.node),
      );
    } catch {
      return send(502);
    } finally {
      inflight--;
    }
  };
}
