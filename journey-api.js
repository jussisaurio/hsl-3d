import { boundedJSON, classify, cors } from "./backend/request.js";
import { operations, lookup } from "./backend/digitransit.js";
import { transitPolicy } from "./backend/transit-policy.js";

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
      for (const [name, value] of Object.entries(cors(origin)))
        res.setHeader(name, value);
    } else if (origin || req.headers["sec-fetch-site"] === "cross-site")
      return send(403);
    const url = URL.parse(req.url, "http://localhost");
    if (!url) return send(400);
    const { status, conflict, operation } = classify(
      url,
      req.method,
      req.headers["content-type"],
    );
    if (status) return send(status, conflict);
    return route(req, send, operation);
  };
}

// Lifetime is one Node server or one named Durable Object for this key.
export function journeyRouter(key) {
  const schedule = transitPolicy();
  return async (stream, send, name) => {
    if (!Object.hasOwn(operations, name)) return send(404);
    if (!key) return send(503);
    const { status, value } = await boundedJSON(stream, 256);
    if (status) return send(status);
    const operation = operations[name];
    const input = operation.parse(value);
    if (!input) return send(400);
    const request = () => lookup(key, operation, input.variables);
    const [code, data] = await schedule(name, input, request);
    return send(
      code,
      code === 200 && operation.present ? operation.present(data, input) : data,
    );
  };
}
