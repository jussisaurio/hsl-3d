import { incompatible } from "./api-contract.js";
import { DurableObject } from "cloudflare:workers";
import { journeyRouter } from "./journey-api.js";

export class JourneyGate extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.route = journeyRouter(env.DIGITRANSIT_KEY);
  }
  async fetch(request) {
    return this.route(request.body, (status, data = []) =>
      Response.json(data, { status }),
    );
  }
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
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
    if (
      request.method !== "POST" ||
      request.headers.get("Content-Type") !== "application/json" ||
      !request.body
    )
      return new Response(null, { status: 400, headers });
    const conflict = incompatible(url.searchParams.get("api"));
    if (conflict) return Response.json(conflict, { status: 409, headers });
    if (url.pathname !== "/api/journey")
      return new Response(null, { status: 404, headers });
    const gate = env.JOURNEYS.getByName("hsl");
    const result = await gate.fetch(request);
    return new Response(result.body, {
      status: result.status,
      headers: { ...headers, "Content-Type": "application/json" },
    });
  },
};
