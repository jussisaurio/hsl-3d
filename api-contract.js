// Stable handshake. Raise the minimum only after compatible clients are live.
// All endpoints, even retired ones, must check this before parsing the body.
export const apiVersion = 1;
export const supported = { min: 1, max: 1 };
export function incompatible(version, { min, max } = supported) {
  // Requests from before negotiation began use v1.
  if (version === null) version = "1";
  if (!/^[1-9]\d{0,5}$/.test(version)) return { error: "invalid_version" };
  if (+version < min) return { error: "update_client", min };
  if (+version > max) return { error: "update_server", max };
  return null;
}
