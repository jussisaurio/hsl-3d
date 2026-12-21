// HSL destination labels can include the landing after the island name.
export const ferryServices = new Map([
  [
    "19",
    {
      doubleEnded: true,
      berths: [
        { destination: /^Kauppatori$/, lat: 60.16725, lon: 24.95579 },
        { destination: /^Suomenlinna/, lat: 60.14927, lon: 24.98389 },
      ],
    },
  ],
]);

// Suomenlinna II can be identified before AIS metadata arrives.
const publicMmsi = new Set([230985490]);
// https://suomenlinnanliikenne.fi/kalusto/ lists the public ferry fleet.
// Ignore both Finnish and AIS ASCII spellings. HSL already owns these models.
export function publicFerry(mmsi, name) {
  if (publicMmsi.has(mmsi)) return true;
  if (!name) return false;
  name = name
    .toUpperCase()
    .replace(/^M\/?S\s+/, "")
    .trim();
  return /^(SUOMENLINNA (II|2)|SUOKKI|EHRENSV(A|Ä|AE)RD|TOR)$/.test(name);
}
