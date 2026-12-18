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
const boardQuery = `query Board($id:String!) { stop(id:$id){code stoptimesWithoutPatterns(numberOfDepartures:8){serviceDay scheduledDeparture realtimeDeparture realtime realtimeState headsign trip {route{shortName}}}}}`;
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
    return route(req, send, req.url?.split("?")[0] === "/api/departures");
  };
}

// A single router owns the rolling request window for this key.
export function journeyRouter(key) {
  let recent = [],
    inflight = 0;
  const boards = new Map();
  return async (stream, send, board = false) => {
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
      if (board) {
        if (!Number.isInteger(coords) || coords < 1000000 || coords > 9999999)
          return send(400);
        const id = "HSL:" + coords;
        const entry = boards.get(id);
        if (entry && Date.now() - entry.time < 25000) return send(200, entry);
        variables = { id };
      } else {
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
      }
    } catch {
      return send(400);
    }
    const now = Date.now();
    recent = recent.filter((t) => now - t < 1000);
    if (recent.length >= (board ? 3 : 5) || inflight >= (board ? 4 : 6))
      return send(429);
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
          body: JSON.stringify({
            query: board ? boardQuery : query,
            variables,
          }),
        },
      );
      if (!result.ok)
        return send([403, 429].includes(result.status) ? 429 : 502);
      const data = await result.json();
      if (board) {
        const stop = data.data?.stop;
        if (!Array.isArray(stop?.stoptimesWithoutPatterns)) return send(502);
        const entry = {
          time: Date.now(),
          code: stop.code,
          rows: stop.stoptimesWithoutPatterns.map((t) => {
            const live = t.realtime && Number.isFinite(t.realtimeDeparture);
            return {
              line: t.trip?.route?.shortName,
              to: t.headsign,
              live: !!live,
              cancelled: t.realtimeState === "CANCELED",
              // Keep the timetable key stable when a live estimate moves.
              scheduledAt: t.serviceDay + t.scheduledDeparture,
              at:
                t.serviceDay +
                (live ? t.realtimeDeparture : t.scheduledDeparture),
            };
          }),
        };
        boards.delete(variables.id);
        if (boards.size >= 512) boards.delete(boards.keys().next().value);
        boards.set(variables.id, entry);
        return send(200, entry);
      }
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
