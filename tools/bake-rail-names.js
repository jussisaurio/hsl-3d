// Fintraffic / digitraffic.fi, CC BY 4.0. Reduce the station register to
// passenger station names for the board and remove the trailing "asema".
import { readFileSync, writeFileSync } from "node:fs";
const stations = process.argv[2]
  ? JSON.parse(readFileSync(process.argv[2]))
  : await fetch("https://rata.digitraffic.fi/api/v1/metadata/stations", {
      headers: { "Digitraffic-User": "jussisaurio/hsl-3d" },
      signal: AbortSignal.timeout(10000),
      redirect: "error",
    }).then((r) => {
      if (!r.ok) throw Error(r.status);
      return r.json();
    });
const names = Object.fromEntries(
  stations
    .filter((s) => s.passengerTraffic)
    .map((s) => [s.stationShortCode, s.stationName.replace(/ asema$/, "")]),
);
if (
  names.HKI !== "Helsinki" ||
  !names.LEN ||
  !names.PSL ||
  Object.keys(names).length < 150
)
  throw Error("Incomplete rail register");
writeFileSync("rail-names.json", JSON.stringify(names, null, 2) + "\n");
