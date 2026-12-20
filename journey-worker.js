import { CountDays, maxBytes, reportCounts } from "./counts-store.js";
import { incompatible } from "./api-contract.js";
import { DurableObject } from "cloudflare:workers";
import { journeyRouter } from "./journey-api.js";

export class JourneyGate extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.route = journeyRouter(env.DIGITRANSIT_KEY);
  }
  async fetch(request) {
    return this.route(
      request.body,
      (status, data = []) => Response.json(data, { status }),
      new URL(request.url).pathname === "/api/departures",
      new URL(request.url).pathname === "/api/alerts",
    );
  }
}
export class DailyCounts extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.days = new CountDays(ctx.storage);
  }
  fetch(request) {
    return this.days.fetch(request);
  }
  alarm() {
    return this.days.alarm();
  }
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/counts" && request.method === "GET") {
      const auth = request.headers.get("Authorization");
      if (!env.COUNTS_READ_KEY || auth !== "Bearer " + env.COUNTS_READ_KEY)
        return new Response(null, { status: 403 });
      return env.COUNTS.getByName("daily").fetch(
        "https://internal/" + url.search,
      );
    }
    const origin = env.JOURNEY_ORIGIN;
    if (!origin || request.headers.get("Origin") !== origin)
      return new Response(null, { status: 403 });
    const headers = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "3600",
      "Cache-Control": "no-store",
    };
    if (request.method === "OPTIONS")
      return new Response(null, { status: 204, headers });
    if (url.pathname === "/api/counts") {
      if (
        request.method !== "POST" ||
        !request.body ||
        !request.headers.get("Content-Type")?.startsWith("text/plain")
      )
        return new Response(null, { status: 400, headers });
      if (incompatible(url.searchParams.get("api")))
        return new Response(null, { status: 409, headers });
      let body = "";
      for await (const part of request.body) {
        if (body.length + part.length > maxBytes)
          return new Response(null, { status: 413, headers });
        body += new TextDecoder().decode(part);
      }
      let batch;
      try {
        batch = JSON.parse(body);
      } catch {}
      const counts = reportCounts(batch);
      if (!counts) return new Response(null, { status: 400, headers });
      // Drop all caller headers. Only a page load needs the address that
      // Cloudflare supplies. Visit IDs play no part in the IP estimate.
      if (
        request.headers.get("DNT") === "1" ||
        request.headers.get("Sec-GPC") === "1"
      )
        return new Response(null, { status: 204, headers });
      const address =
        counts.includes("loads") && request.headers.get("CF-Connecting-IP");
      const result = await env.COUNTS.getByName("daily").fetch(
        "https://internal/",
        {
          method: "POST",
          headers: address ? { "X-Count-Address": address } : {},
          body: JSON.stringify(batch),
        },
      );
      return new Response(null, { status: result.status, headers });
    }
    if (
      request.method !== "POST" ||
      request.headers.get("Content-Type") !== "application/json" ||
      !request.body
    )
      return new Response(null, { status: 400, headers });
    const conflict = incompatible(url.searchParams.get("api"));
    if (conflict) return Response.json(conflict, { status: 409, headers });
    if (
      !["/api/journey", "/api/departures", "/api/alerts"].includes(url.pathname)
    )
      return new Response(null, { status: 404, headers });
    const gate = env.JOURNEYS.getByName("hsl");
    // Forward only the fixed operation and its bounded request body.
    // The actor does not need origin, referrer, cookies or client address.
    const result = await gate.fetch("https://internal" + url.pathname, {
      method: "POST",
      body: request.body,
    });
    return new Response(result.body, {
      status: result.status,
      headers: { ...headers, "Content-Type": "application/json" },
    });
  },
};
