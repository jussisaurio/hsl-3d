import { incompatible, countsPath, transitOperation } from "../api-contract.js";

export function cors(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "3600",
    "Cache-Control": "no-store",
  };
}

// Public POSTs negotiate the protocol before any body is consumed. The
// authenticated counts reader is a separate, Worker-only transport.
export function classify(
  url,
  method,
  contentType,
  { allowCounts = false } = {},
) {
  const operation =
    allowCounts && url.pathname === countsPath
      ? "counts"
      : transitOperation(url.pathname);
  const conflict = incompatible(url.searchParams.get("api"));
  // Let an old cross-origin browser see the POST version conflict even
  // when its operation no longer exists. Origin checks precede this step.
  if (method === "OPTIONS") return { status: 204 };
  if (conflict) return { status: 409, conflict };
  if (!operation) return { status: 404 };
  const expected = operation === "counts" ? "text/plain" : "application/json";
  if (
    method !== "POST" ||
    contentType?.split(";")[0].trim().toLowerCase() !== expected
  )
    return { status: 400 };
  return { operation };
}

export async function boundedJSON(stream, maxBytes) {
  try {
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let text = "",
      size = 0;
    for await (const chunk of stream) {
      const bytes =
        typeof chunk === "string" ? new TextEncoder().encode(chunk) : chunk;
      size += bytes.byteLength;
      if (size > maxBytes) return { status: 413 };
      text += decoder.decode(bytes, { stream: true });
    }
    return { value: JSON.parse(text + decoder.decode()) };
  } catch {
    return { status: 400 };
  }
}
