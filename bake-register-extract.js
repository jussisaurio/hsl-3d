// node bake-register-extract.js [saved register response]
// Keeps what the city register says about each bundled footprint in
// register-extract.json: record, use, year, material, frame, storeys and type. No address and
// no name is in it. The bake of the kinds and its test read this file, so that
// neither needs the service. Run it again when the footprints change.
import "./tools/in-turn.js";
import { writeFileSync as save } from "node:fs";
import { buildingFootprints } from "./building-footprints.js";
import { tileKeys, tileLayers } from "./building-survey.js";
import { localTile } from "./domain/grid.js";
import { polled, registerLookup, winner } from "./register-lookup.js";

const find = await registerLookup(process.argv[2], true), lines = [];
for (const key of tileKeys()) {
  const [a, b] = localTile(key), rows = [];
  for (const house of buildingFootprints(tileLayers(key).building)) {
    const p = winner(polled(find, house, a, b).votes);
    if (p) rows.push([house.id, p.tietopalvelu_id, p.c_kayttark ?? 0, +(p.c_valmpvm?.slice(0, 4) ?? 0), +(p.c_julkisivu ?? 0), +(p.c_rakeaine ?? 0), p.i_kerrlkm ?? 0, p.tyyppi_koodi]);
  }
  lines.push(JSON.stringify(key) + ":" + JSON.stringify(rows));
}
save("register-extract.json", '{"source":"City of Helsinki building register, avoindata:Rakennukset_alue_rekisteritiedot",\n"dataset":"https://hri.fi/data/dataset/helsingin-rakennukset","publisher":"Helsingin kaupunkiympäristön toimiala / Kaupunkimittauspalvelut",\n"licence":"CC BY 4.0, https://creativecommons.org/licenses/by/4.0/","retrieved":"' + new Date().toISOString().slice(0, 10) + '","changed":"matched to map footprints and shortened to the fields below",\n' +
  '"fields":["footprint","tietopalvelu_id","c_kayttark","year of c_valmpvm","c_julkisivu","c_rakeaine","i_kerrlkm","tyyppi_koodi"],\n"tiles":{\n' + lines.join(",\n") + "}}\n");
