import { apiVersion } from "./api-contract.js";

export async function apiPost(endpoint, data, signal) {
  const url = new URL(endpoint, location.href);
  url.searchParams.set("api", apiVersion);
  const response = await fetch(url, {
    method: "POST",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    headers: { "Content-Type": "application/json" },
    redirect: "error",
    body: JSON.stringify(data),
    signal: AbortSignal.any([signal, AbortSignal.timeout(16000)]),
  });
  if (response.status === 409) {
    const conflict = await response.json();
    if (
      conflict.error === "update_client" &&
      Number.isSafeInteger(conflict.min) &&
      conflict.min > apiVersion
    )
      throw Object.assign(new Error("update_client"), {
        minimum: conflict.min,
      });
    if (conflict.error === "update_server") throw Error("update_server");
  }
  if (!response.ok) throw Error(String(response.status));
  return response.json();
}

// A user gesture starts one cache-busting navigation. No coordinates in the
// URL. Consume the recovery record once even if Pages still has old HTML.
const key = "hsl-api-recovery";
export function refreshApp(feature, minimum, data) {
  const url = new URL(location.href);
  const token = crypto.randomUUID();
  sessionStorage.setItem(
    key,
    JSON.stringify({ feature, minimum, data, token, time: Date.now() }),
  );
  url.searchParams.set("appUpdate", token);
  location.replace(url);
}
export function recoverApp(token) {
  const url = new URL(location.href);
  url.searchParams.delete("appUpdate");
  history.replaceState(history.state, "", url);
  try {
    const record = JSON.parse(sessionStorage.getItem(key));
    if (record?.token !== token) return;
    sessionStorage.removeItem(key);
    if (Date.now() - record.time < 300000)
      return { ...record, ready: apiVersion >= record.minimum };
  } catch {}
}
