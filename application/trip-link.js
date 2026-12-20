// Pick a single foreground activity. A ride in the same URL is the camera
// underneath it, and must finish selecting its vehicle first.
export function tripLink(query) {
  const seed = query.get("challenge");
  if (/^[a-z0-9]{1,12}$/i.test(seed ?? "")) return { kind: "challenge", seed };
  if (query.get("ships") === "1") return { kind: "ships" };
  if (query.get("sheet") === "1") return { kind: "sheet" };
  return null;
}
