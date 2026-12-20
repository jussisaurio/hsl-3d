// Surveyed public access points in local grid metres. The terminal gate
// takes precedence over nearby decks when the ferry is alongside it.
export const ferryAccess = {
  gates: [
    { osm: "563881952", x: 923.7, z: 777.1,
      connection: { mode: "tram", line: "2", pole: "H0431" } },
  ],
  decks: [
    { osm: "443717286", points: [[914, 820], [915, 834]] },
    { osm: "443717287", points: [[879, 820], [880, 834]] },
    { osm: "117426287", points: [[2492, 2787], [2494, 2786]] },
  ],
};

export function resolveConnection(connection, rows) {
  if (!connection) return;
  const { mode, pole, line } = connection;
  const row = rows.find(r => r[4] === pole &&
    (r[3] & 1 ? "tram" : "bus") === mode && r[6].split(" ").includes(line));
  if (row) return { mode, line, row };
}
