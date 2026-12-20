import { CountDays } from "./counts-store.js";
import { countsPath, transitOperation, transitPaths } from "./api-contract.js";
import { classify, cors } from "./backend/request.js";
import { submitCounts } from "./backend/counts.js";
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
      transitOperation(new URL(request.url).pathname),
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
    if (url.pathname === countsPath && request.method === "GET") {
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
    const headers = cors(origin);
    const { status, conflict, operation } = classify(
      url,
      request.method,
      request.headers.get("Content-Type"),
      { allowCounts: true },
    );
    if (conflict) return Response.json(conflict, { status, headers });
    if (status) return new Response(null, { status, headers });
    if (!request.body) return new Response(null, { status: 400, headers });
    if (operation === "counts") return submitCounts(request, env, headers);
    const gate = env.JOURNEYS.getByName("hsl");
    // Forward only the fixed operation and its bounded request body.
    // The actor does not need origin, referrer, cookies or client address.
    const result = await gate.fetch(
      "https://internal" + transitPaths[operation],
      {
        method: "POST",
        body: request.body,
      },
    );
    return new Response(result.body, {
      status: result.status,
      headers: { ...headers, "Content-Type": "application/json" },
    });
  },
};
