# Street-level stop details

The map uses 6,492 bus and tram stops matched between [HSL via Digitransit](https://www.digitransit.fi/en/developers/apis/1-routing-api/stops) and the [OpenStreetMap extract published by HSL](https://www.hsl.fi/hsl/avoin-data). Retrieved 20 December 2026. HSL stop and service metadata are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The derived spatial database in `public/stops.json` is available under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

Run `uv run bake-stops.py` with Node 22.12+ and a Digitransit key set in the project's `.env.local`. The script downloads the HSL map extract into temporary storage. To reuse an extract, supply its .osm.pbf path as an argument. Run `node tests/stops.test.js` to validate references, placements and batch capacity.

The builder matches active stop codes and checks location proximity. Orientation follows nearby road or tram segments. A mapped road under construction can supply the bearing at a matched stop. This does not open the road to simulated traffic. Signs can move up to 3.5 m toward the pavement to clear the rendered carriageway. The builder omits uncertain or obstructed stops. Shelters require an explicit OSM shelter tag. Of 3,217 shelters, 45 use the nearest compatible mapped roof centre. The rest use estimated offsets along the platform with clearance checks against nearby roads and rails. Bench, bin and electronic display details follow mapped amenities. The shapes, proportions and materials are illustrative. Search and Walk use the full list of lines. Printed panels show up to seven line numbers from the data snapshot and do not display departure predictions.

Rows contain projected x and z in metres, road bearing in radians measured from the x axis toward increasing z, flags, stop code, name, line numbers and optionally the shelter centre x and z. Flag values are 1 for tram, 2 for shelter, 4 for bench, 8 for electronic display and 16 for bin.

## Stop displays and people

The Rautatientori shelter uses [a Helsinki City Museum view of the side glass and mounts](https://www.finna.fi/Record/hkm.bb9759fe-417a-4668-a39d-0653e89b4dfb) and [a view of the bench and canopy](https://www.finna.fi/Record/hkm.26234f67-130b-4b9e-9cb3-e46566451bda) as visual references. Other shelters reuse the proportions. Seating, phone use and foot traffic are simulated. The seat height and leg lengths determine the hip and knee angles. Walkers make a detour around nearby shelter footprints.

Run `npm run bake:boards` after rebuilding the stop and route data. The four nearest shelters within 62 m of the camera target share a single sheet of route panels. Each panel uses a representative route pattern with the same mode, line and stop name within 13 m of the stop position. The snapshot matched 3,031 shelters. The panel lists destinations and as many as eight subsequent stops on the first matched line. Different trips and diversions can have different stop sequences. These are illustrative displays without live departure times.

The reverse face at 128 central shelters shows a shared [street map](public/stop-map.webp) with a red pin at each display location. It uses local OpenFreeMap tiles, © OpenStreetMap contributors, and tram and metro paths from the December 2026 HSL / Digitransit snapshot. The artwork and label selection are original. The actual posters at each stop were not surveyed. The display is for the simulation only.

## Open roofs

Run `uv run bake-canopies.py /path/to/hsl.osm.pbf` with the same HSL extract. The derived OSM database [canopies.json](public/canopies.json) is available under ODbL 1.0, © OpenStreetMap contributors. It stores projected bounding rectangles of mapped roof structures, carports and shelters by tile. A building may share a vector feature with many unrelated buildings. We match individual footprints to those rectangles with a 0.63 m tolerance. Low matches are rendered with a thin canopy and estimated columns. Some roofs may remain enclosed where geometry or coverage differs between the two data sources.

## Tram boarding islands

[islands.json](public/islands.json) contains 47 closed railway platform outlines tagged for trams from the HSL OpenStreetMap extract, © OpenStreetMap contributors, ODbL 1.0. Rebuild with `uv run bake-islands.py /path/to/hsl.osm.pbf`. The renderer divides each polygon into strips at most 2.5 m long along its principal direction and samples terrain along both edges. A test compares the resulting deck area with the source polygon and checks both Rautatientori shelters. The 18 cm rise, paving, granite kerbs and tactile bands are illustrative. Open lines and platforms without an explicit tram tag are excluded.

## Rautatientori entrances K and L

The centres and orientations in [subway-entry.js](subway-entry.js) follow nodes 315285956 and 189440704 and building ways 86361765 and 86361769 from the HSL OpenStreetMap extract, © OpenStreetMap contributors, ODbL 1.0. Ways 28684711, 1266803794, 18379178 and 1266803795 supplied the direction, type and lower endpoints of the stairs and escalators. The City of Helsinki orthophoto supplied roof context. [Kaupunkiliikenne’s photograph of the main entrance](https://kaupunkiliikenne.fi/metroasemat/rautatientorin-metroaseman-paasisaankaynnin-liukuportaat-uusitaan-loppuvuoden-aikana/) informed the station sign colours and metalwork. It shows a different entrance.

The glazing, sign artwork, tread spacing and speed, passage interiors and underground elevations are illustrative. The landing geometry stops just beyond the stairs. This scene does not indicate current access or equipment status. The station flank walls use Helsinki 3D+ mesh alignment with inferred repeated bays and simulated hall lighting.

### People using the escalators

The commuters at K and L are simulated. No live passenger, occupancy or escalator operation data is used. Eighteen commuters share the existing crowd batches. They merge with other walkers on the plaza and follow fixed paths at the landings. The underground paths end behind the passage dividers. Nobody is routed along the fixed stairs at L yet.

Both the vertex shader and pedestrian solver use a common tread phase. The centre of the shoe sole tracks a 38 cm step. A two-segment arm pose reaches for the inner handrail unless the same hand is holding a phone. The polished sides approximate blurred reflections using rider positions and coat colours. No additional scene render is required.

`node tests/station-flow.test.js` covers a full simulated cycle, including mixed pedestrian traffic, step phase, reach targets and unloading. The test checks the animation inputs. Small visual errors such as clothing intersections and foot slip while changing gait still require review in motion.

### Close pedestrian materials

The faces in `public/commuters.webp` are generated fictional portraits. The four fabric samples in `public/outerwear.webp` were generated for this scene. The two sheets together use 610,988 bytes. They load on demand and decode at 640 pixels wide on devices reporting at most four logical cores or at most 4 GB of memory. Either sheet can independently fall back to procedural shading.

Each portrait has measured eye and mouth landmarks in `portrait.js`. The shader maps them onto an animated head and simulates blinking. Glasses, hair, hats, scarves and bags are geometry that each figure shows or hides. Coats and mittens give way to sweaters in spring and to shirts and shorts in July. Fabric follows the torso and sleeves in their rest coordinates. Detailed pedestrians share one indexed instanced draw with a limit of 64 people. Distant figures use simpler geometry.

Run `npm run test:portraits` to capture matching daylight and night poses in Chrome. This review uses a tighter 13° lens and a fixed animation phase in the test browser. Run `node tools/portrait-check.js fallback --fallback` to simulate both requests failing. Use `npm run test:crowd` for moving views through the normal camera. The compact test throttles the CPU on the host GPU, so it only approximates performance on a phone.

## Stop Watch and next-stop reports

Run `node bake-stop-ids.js` after rebuilding the stop register. It uses the same local Digitransit configuration and stores only a public pole-code to GTFS stop ID lookup. The snapshot retrieved on 20 December 2026 matches 6,485 of the 6,492 mapped poles to unique IDs by code, mode and location. The distance tolerance includes the original platform matching radius and the pavement adjustment. Ambiguous and unmatched poles keep sightings only. The lookup in `public/stop-ids.json` uses HSL stop metadata under CC BY 4.0. The Pages build combines it with the on-demand stop search data, dropping shelter coordinates from that download. Street rendering continues to use the original spatial pages.

The [HFP v2 topic](https://www.digitransit.fi/en/developers/apis/5-realtime-api/vehicle-positions/high-frequency-positioning/) carries a numeric next-stop ID until the vehicle passes or leaves that stop. Stop Watch uses the same time sample as the displayed vehicle. End-of-line, missing and stale reports cannot produce a next-stop label. The distance is straight-line, not an arrival forecast. Run `npm run test:stop-search` for packaged browser tests including two vehicles at opposite poles.

## Bilingual stops

The [HSL GTFS feed](https://infopalvelut.storage.hsldev.com/gtfs/hsl.zip) published on 17 December 2026 supplies Swedish stop names under CC BY 4.0. Run `python3 bake-stop-names.py /path/to/hsl.zip` after rebuilding routes. Exact Finnish names match 3,378 of 3,420 distinct names in the route files. The list omits repeated names and leaves unmatched stops untranslated. The dictionary loads on demand when opening the stop list or listening to a ride.

The simulated announcements use local speech voices only. Train wording and cadence are illustrative. [HSL describes the tram announcements](https://www.sttinfo.fi/tiedote/68504181/pysakkikuulutuksia-testataan-neljassa-raitiovaunussa-keskiviikkona-jarjestelman-laajentaminen-tavoitteena-viela-kesan-aikana?publisherId=4396) as bilingual with English at certain tourist destinations. The simulation currently adds English on trains only.

## Station and pier search

Run `python3 bake-platform-stops.py /path/to/hsl.zip` with the same HSL GTFS feed as the Swedish names. The script joins stops, trips, routes and stop times by ID, keeping each stop's line list over the feed period. The finder projects the HSL coordinates and includes only locations within the map. The December snapshot adds 106 rail stops, 60 metro stops and six ferry piers. Track numbers and ranges come from the feed. A blank track field falls back to the public stop code. The line list does not reflect last-minute track changes. The metro view shows the surface above the station.

Some train platforms share a public code. For those, shared links and saved stops append the GTFS stop ID, as in [Käpylä track 4](https://jussisaurio.github.io/hsl-3d/?stop=H0072-1250551). Searching the bare code returns both directions. HSL supplied Swedish aliases for 6,379 street stops and all 172 new locations. Name searches reuse the optional ride dictionary. Line and code searches work without it.

## Selecting stops on a route

Run `node bake-route-stops.js` with the local Digitransit configuration after
refreshing routes, platform stops and pole IDs. The source is the HSL routing
API stop register, queried on 20 December 2026. Match mode, name and the
five-decimal coordinates used in the route files. The first map selection
loads the hashed coordinate-to-GTFS lookup. This avoids inferring the platform
from the position of a 3D sign, which can move to clear a road.

Of 30,518 in-bounds route stop entries, 30,415 map to a single ID and 87
have multiple IDs at the same position. The other 16 open a name search.
Several dots can overlap at wide zooms, so a tap may also offer a list of
nearby platforms. Search and Stop Watch include 295 additional in-bounds
bus and tram stops without modeled signs. Additional stops that share a
code use an ID suffix to preserve existing links. Run
`node tests/route-poles.test.js` to audit every pattern and
`npm run test:stop-search` to exercise the packaged map and cards.

## Short paths in Walk

The [district files](footpaths/) are a derived database © OpenStreetMap contributors, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Rebuild after stops with `uv run bake-footpaths.py /path/to/hsl.osm.pbf` using the [HSL map extract](https://karttapalvelu.storage.hsldev.com/hsl.osm/hsl.osm.pbf). Each gzip sheet covers a 2,432 m square plus a 300 m overlap. Little-endian uint32 node count precedes pairs of signed int16 offsets in decimetres and then edges of two uint16 indices and a flag byte (1 crossing, 2 steps). Nodes retain their distinct identities even at identical positions.

Only shared OSM nodes join links. Use ground-level paths, pedestrian streets, living streets, steps and explicitly walkable cycleways. Exclude bridges, tunnels, indoor ways, area polygons and restricted access. This omits many squares and roads without separate pavement lines. Snap the player within 10 m and the pole within 12 m. These dotted joins are estimates and can cross unmapped obstacles. A* penalises steps and estimated joins. Reject long detours and retry around camera-blocking roofs. This is a short game cue, unsuitable for real-world navigation. Run `node tools/foot-coverage.js` for connectivity, `node --test tests/foot-route.test.js` for routing and `node tools/foot-route-check.js` for browser behaviour.
