import { maxBytes, reportCounts } from "../counts-store.js";
import { boundedJSON } from "./request.js";

export async function submitCounts(request, env, headers) {
  const { status, value: batch } = await boundedJSON(request.body, maxBytes);
  if (status) return new Response(null, { status, headers });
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
