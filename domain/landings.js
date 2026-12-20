// Surveyed public access points in local grid metres. The terminal gate
// takes precedence over nearby decks when the ferry is alongside it.
import ferryAccess from "./landings.json" with { type: "json" };
export { ferryAccess };

export function resolveConnection(connection, rows) {
  if (!connection) return;
  const { mode, pole, line } = connection;
  const row = rows.find(
    (r) => r.code === pole && r.mode === mode && r.services.includes(line),
  );
  if (row) return { mode, line, row };
}
