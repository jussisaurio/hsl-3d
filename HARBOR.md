# Port and shoreline geometry

[OpenStreetMap contributors](https://www.openstreetmap.org/copyright) supply the mapped ways and point locations under ODbL via [HSL's regional extract](https://karttapalvelu.storage.hsldev.com/hsl.osm/hsl.osm.pbf). The extract used for the bundled geometry was accessed in December 2026.

- The four connected shoreline runs use 14 selected OSM ways around South Harbour, Katajanokka, West Terminal 2 and Suomenlinna, covering 4.86 km. The stone coping follows the directed coast, with the sea on its right.
- 255 mapped pier and quay features around central Helsinki provide footprints or centre lines. 22 of them, such as the sea pool deck with its three basins and the jetties off Eira, are mapped as relations and come from the vector tiles. Line-only piers default to 2.1 m wide where a width is unavailable. The 98 life ring symbols use OSM point locations.
- Quay and deck heights follow the terrain except at the two ferry platforms on Iso Mustasaari. Their flat surfaces sit at an estimated 2.13 m to avoid dips where the 16 m terrain grid averages land and water. The western ramp slopes towards the water. Stonework, planks, iron bollards, fenders, deck pile spacing and object dimensions are illustrative. This layer is unsuitable for navigation or locating emergency equipment.

Use `uv run bake-harbor.py /path/to/hsl.osm.pbf` to regenerate the data from the same regional extract used to bake transit stops. Then run `node bake-piers.js` to add the piers that only the vector tiles hold; they carry numbers below zero. Check the listed shoreline way IDs after updating the data. `domain/pier-area.js` holds the area in which every pier has a deck: the ground maps draw no pier there, so run `node bake.js && node region.js` after changing it. Run `node tests/harbor.test.js` to verify the four connected runs, dimensions, mesh attributes and representative draw counts.

## Shorelines, fortress walls and sea marks

`uv run bake-shore.py /path/to/hsl.osm.pbf` writes `public/shore.json` from the same extract: every coast outside the surveyed quays, with the distance its bank may reach inland before a path, a building or the end of the mapped rock. Coast within four metres of a mapped `natural=bare_rock` or a small uninhabited island becomes rock. Long straight edges become a plain stone face, the rest a rubble bank. Beaches keep the drawn shore. Then `node bake-shore-edges.js` turns a rubble bank into a plain wall where a mapped square or promenade reaches the water (707 m); a second run changes nothing. The file also holds breakwaters, the retaining walls of Suomenlinna, 153 buoys and beacons with their charted colours and quarters, and seven portal cranes.

The positions are mapped. The shape of the rock, the height of the walls (from the terrain on either side), the rubble, the crane model and the rhythm of the lights are illustrative. Do not navigate by them. `shore-meshes.js` builds the geometry in the harbour worker and shares the quay shader. From afar each strip draws a sparser index over the same vertices, and loose stones leave at 240 m.

`moorings.js` puts small boats at the mapped piers. Nobody publishes which berths are taken, so the boats are invented and carry no names. About one berth in eight is occupied in winter, most of them under a tarpaulin. The boats keep clear of the ferry landings and Market Square.

Ship models follow the AIS type and dimensions: car ferry, cruise ship, coaster, container ship, tanker, tug, day boat, workboat, fast craft, launch and sailing boat. Hull paint comes from the MMSI number and never from an operator.

## Route 19

In Live, search for **19** and choose **Ride**. Near the destination pier the app can use the existing harbour feed when HSL stops sending positions. **Live · AIS** identifies a position supplied by [Fintraffic / Digitraffic](https://www.digitraffic.fi/en/marine-traffic/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). The last HSL report supplies the line and destination. Stepping ashore is simulated. A low reported speed near a mapped landing does not confirm that a gangway is open.

The handover requires two distinct HSL and AIS matches within four metres and 0.75 seconds, using a recognised Helsinki ferry. Only route 19 at its destination is eligible. The harbour layer does not create an HSL trip, prolong a disconnected HSL feed or start another network subscription. It stops supplementing positions if the most recent HSL report or match exceeds four minutes. An interruption, late report, missing heading or implausible movement can prevent the handover.

Open [day](http://localhost:5173/?crossing=day) or [night](http://localhost:5173/?crossing=night) at the local development server for the approach to Kauppatori. Add `&view=deck` for the promenade, with `&from=island` for departure or `&from=arrival` for the final approach. These views skip the live subscription. The recording continues through the stop and the onward tram ride. Return to [the main map](http://localhost:5173/) to restore the full feed.

The model uses [ILS's dimensions for Suomenlinna II](https://ils.fi/en/portfolio/lautta-alus-suomenlinna-ii/) and [reference photographs from ABB](https://new.abb.com/news/fi/detail/126151/abbn-taajuusmuuttajateknologian-paivitys-pidensi-helsingin-suomenlinna-ii-lautan-kayttoikaa). Deck layout, fittings and lighting are illustrative. The six seated figures are simulated and convey no occupancy data. The Deck camera shares the vessel’s pitch, roll and vertical motion, with the eye 1.66 metres above the promenade. The [operator runs several vessels](https://suomenlinnanliikenne.fi/kalusto/). All ferry reports use this representative model. The projected waterline is at sea level. The submerged hull is simplified.

The 20 December 2026 [recording](public/crossing.json) pairs [HSL HFP](https://digitransit.fi/en/developers/apis/5-realtime-api/vehicle-positions/) service identifiers and tram 2 positions with [Fintraffic / Digitraffic](https://www.digitraffic.fi/en/marine-traffic/) AIS positions for Suomenlinna II, both under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The vessel keeps reporting between scheduled journeys. The AIS reference heading flips while moored, so the replay keeps one physical end as its camera reference and switches the wake to the trailing end on departure. Times are original Unix seconds. Speeds are converted to metres per second. Lighting, people and walking guidance are illustrative.

To capture a similar sailing, start `node tools/record-quay.js /tmp/quay` before Suomenlinna II departs the island. After capture, use `node tools/bake-quay.js /tmp/quay > /tmp/crossing.json`. Check the vessel match, stop positions, date attribution and transfer with `node tools/quay-transfer-check.js --crossing --hold --board` after installing the recording in public and rebuilding.

The main map estimates movement along the reported heading for up to nine seconds after the last live fix, smoothing small corrections over 1.5 seconds. The estimated position can drift during turns. The recorded crossing interpolates the original samples directly.

The bench shader uses the [Wood Table 001](https://polyhaven.com/a/wood_table_001) diffuse texture from Poly Haven under [CC0](https://polyhaven.com/license). The [1K source](https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/wood_table_001/wood_table_001_diff_1k.jpg) is stored as `public/ferry-wood.jpg`. It loads on the first detailed ferry. The shader adds board joints, hardware, grit and contact shading in ship coordinates.

A worker builds the 256 × 256 periodic wave field once per load using a deterministic inverse Fourier transform. Its Gaussian coefficients have different phases from the NumPy reference. The streaming tests compare channel amplitude, spatial variation on both axes and correlation with elevation. Run python3 bake-waves.py with NumPy to regenerate the worker failure fallback public/waves.bin. The four channels store two slopes, elevation and crest curvature. Water samples three moving wave bands plus a slower wind field for distant streaks. Wake shape and deck motion are simulated. Compact devices reserve a 224 × 160 shoreline reflection for ferry tracking, refreshed at most once every 180 ms during steady motion. Abrupt camera cuts, projection changes and lighting changes can trigger an immediate refresh. It switches off when adaptive quality falls below 0.75. Close daylight views reuse a depth map rendered in ship coordinates as long as the heading stays within half a degree.

`sea-shader.js` draws the open sea for both the street tiles and the regional backdrop, so the two meet without a seam. One slope variance is shared between the waves that are wider than a pixel and the rest, which sets the Fresnel reflection and the sun glitter (Cox and Munk's Gaussian slopes). Each wave band is skipped once it is smaller than a pixel. `shoal.js` paints the distance from the drawn shoreline into the day map, and the shader tints shallows and laps foam from it. That depth is an estimate from the shoreline, not a sounding. Wind patches, whitecaps, wakes and lamp glitter are simulated.

The wind comes from the weather station when the weather is on: `sea-wind.js` hands the direction and the force to the shader, and without a reading the sea keeps the breeze it was tuned in. A new direction passes through a calm, because the waves are laid out along the wind and would otherwise swing around as one. Water behind houses and hills upwind lies calmer. That lee is an estimate from the open share of the sky in the light field, not a wind model.

Shadows of houses and clouds take the sparkle of the sun and part of the light that comes back out of the water, less the lower the sun stands. The mirrored sky is not shaded.

At night `lamp-paths.js` draws the path of light of each lamp near the water into the shoreline reflection, for lamps that no roof hides from it, for the wheel at Katajanokka and for the domes of Uspenski. The lamps are those of the street map, the length and the width of a path follow the slope of the waves.

`shore-glow.js` bakes the light that the lamps ashore throw on the water into the green channel of the night maps, up to 460 m out and weakened by houses. `bake.js` and `region.js` call it. The shader fades it near the eye, where the single paths take over, and from high up three wide lookups gather the light of whole quarters into long soft reflections. The brightness is chosen by eye, not measured.

The wake has two arms of feathered crests, waves across the track, a race of torn foam behind the propellers and a smooth pale lane that stays behind. The foam is fixed to the water and thins with the distance astern. All of it is simulated.

With settled snow the shader adds thin ice to sheltered water. The ice is simulated from the shape of the shore and the snow cover. It is not an ice chart and says nothing about where ice is safe or present.

Run `npm run test:deck` to check the direct camera link, sky and timber downloads, procedural fallbacks and frame times. Run npm run test:ferry to capture desktop, compact and moored views. Run node tests/ferry.test.js for geometry, movement and wake checks.

## Kauppatori

Open [Market Square](http://localhost:5173/?harbor=day&view=market), [the stalls](http://localhost:5173/?harbor=day&view=fruit), [textile stands](http://localhost:5173/?harbor=day&view=knits), [the aisle](http://localhost:5173/?harbor=day&view=aisle) or [Keisarinnankivi](http://localhost:5173/?harbor=night&view=obelisk). Search for Kauppatori from the main map for the same cameras with the current lighting.

The 94 canopy locations and colour groups in [the Kauppatori survey](domain/kauppatori.js) were traced from the [2025 municipal orthophoto](ORTHO.md), attributed to the City of Helsinki, Urban Environment Division / City Survey Services under CC BY 4.0. The source crop spans local coordinates (750,726) to (910,790) at 10 cm per pixel. Each group uses a regularised grid and an estimated three-metre roof width. Opening the market in day mode and clearing it in night mode is a visual convention. The survey is a single snapshot. Sellers, prices, products, shoppers and foot traffic are fictional. Use node bake-market.js to regenerate the Finnish sign atlas.

The location of [Keisarinnankivi](https://www.openstreetmap.org/node/1376320190) comes from the same regional extract as the quays. [Helsinki Art Museum](https://www.hamhelsinki.fi/veistos/keisarinnankivi/) provided the material and sculpture reference. The dimensions, ornament and lighting are approximations.

Run node tests/market.test.js for geometry and aisle clearance checks. Run npm run test:market to render all six views in desktop and compact Chrome, including day and night transitions.

The central tile worker also generates a 1280 × 512 two-channel light map at eight samples per metre. The first channel estimates ambient occlusion below the canopy, counter, storage bench and pole feet. The second varies the warm reflected light with fabric colour. The daylight shader blends both channels into the terrain before applying the sun's cast shadows. Both effects turn off when the stalls are removed. GPU storage is approximately 1.67 MiB including mipmaps, released with the central tile.

The market has two simulated displays, with berry trays under orange fabric and folded textiles under cream and white. Both share the same draw call. Close-up signs load from the local atlas once the detailed stall mesh is first drawn. The positions of displayed goods are illustrative. No live vendor information is used.

## West Terminal 2

See the [entrance](http://localhost:5173/?district=day&view=arrivals), [departure lounge](http://localhost:5173/?district=night&view=lounge) and [full pier](http://localhost:5173/?district=day&view=port). The southern row from `city_south.py` includes the building and elevated galleries. The mesh contains surfaces with no photo. For those surfaces the viewer uses a local coordinate system aligned with the terminal to shade the glazing, concrete, pine and marine aluminium, informed by [PES-Architects](https://pesark.com/westterminal2.html). The terminal dimensions and changes in roof slope come from the municipal geometry. The entrance layout, signs, structural supports, metalwork, light strips, interiors and paving beneath the overhangs are visual interpretations. The glass uses a view-dependent projection of a second interior wall. The two new quay ways, 653692302 and 1136150350, join beside the end of the pier.

Run `npm run test:port` to verify the supports and front frames against both meshes, exercise the shoreline and render day and night views with camera motion in Chrome.

### Island bridges

[Inspect Pikku Mustasaaren silta](http://localhost:5173/?district=night&view=span). The three timber service bridges follow the endpoints of OSM ways [24448975](https://www.openstreetmap.org/way/24448975), [117390374](https://www.openstreetmap.org/way/117390374) and [117426272](https://www.openstreetmap.org/way/117426272) from the same extract. Their coordinates live in `bridge-model.js` separately from the pier bake. Update them using the projection in `bake-harbor.py` when revising the extract. Width, rise, approach length, piles, railings and light spacing are estimates. The two ways tagged as lit have simulated lamp pools. A shared deck profile gives pedestrians their walking height and the ground material restores water beneath the crossings.

### Shoreline reflections

[Compare the bridge view](http://localhost:5173/previews/roofs.html#span) or [rotate the camera above the water](http://localhost:5173/?district=day&view=span). At the previous angle the reflection showed blocks of flats through a wooded island. The water camera now shares the terrain mesh and tree transforms with the main view. Only land slopes facing the reflected eye contribute. A pair of triangles per tree represents each crown. The capture uses a separate shader to avoid sampling the water target during its own render.

The wave footprint sets the amount of filtering on the reflection. The shader blends premultiplied colour and coverage so transparent areas in the capture preserve the sky as the footprint broadens. The reflection still approximates the surface with a single horizontal plane. Trees, rocks, and marine wind patterns in the reflection are estimates. Running `node tests/reflection.test.js` checks resource sharing, pass isolation, the capture cache and in-place turns.

## Harbour watch berth views

**Ship tracks & berth visits** shares the port board’s reader, cooldown and expiry. A fresh AIS antenna position can match a visit by MMSI with compatible IMO even when vessel dimensions or heading are unavailable. The chart reports approximate straight-line separation from the assigned quay centre rounded to 10 m. It does not infer a route, speed to berth or occupancy. **Show ship** requires a visible model. Selecting a contact without metadata can use the next available lookup slot without changing the six-per-minute limit.

Use **Ship** for a vessel’s own visits or a berth code to focus on that quay. **Next** cycles between visits. Each visit uses times from one port record. A reported arrival takes priority over future crossings. Ship view prefers a recent departure to a future crossing, while berth view favours upcoming visits. Actual departures drop away after 90 minutes. Upcoming arrivals are limited to six hours. The port panel is current even if you scrub an older AIS antenna report.

“View berth” centres the camera on a quay even when a ship has no current AIS model. “Find ship” still requires a recent visible vessel matching the port call. A berth assignment in [Fintraffic port calls](https://www.digitraffic.fi/en/marine-traffic/) ([CC BY 4.0](https://www.digitraffic.fi/en/terms-of-service/)) does not establish occupancy. Never infer assignments from ferry names or use the harbour-area coordinate as a berth.

The [FIHEL registry](https://meri.digitraffic.fi/api/port-call/v2/ports/FIHEL) lists berth codes. The Port of Helsinki's [South Harbour](https://www.portofhelsinki.fi/wp-content/uploads/2025/04/2025_Etela-ja-Nokka-esitekartta_GK25.pdf) and [West Harbour](https://www.portofhelsinki.fi/wp-content/uploads/2026/03/2026-03-Lansi-esitekartta_GK25.pdf) diagrams identify the quay for each code. The camera targets come from the corresponding OpenStreetMap walls in `public/harbor.json`, rounded to metres. No diagram artwork is bundled.

| Area | Berth | Quay | OpenStreetMap way |
| --- | --- | --- | --- |
| ES | EK6 | Katajanokka | [123367030](https://www.openstreetmap.org/way/123367030) |
| ES | EO2 | Olympia Terminal | [499729192](https://www.openstreetmap.org/way/499729192) |
| LS | LJ7 | West Terminal 2 east | [1136150350](https://www.openstreetmap.org/way/1136150350) |
| LS | LJ8 | West Terminal 2 west | [653692302](https://www.openstreetmap.org/way/653692302) |

Portnet must supply both the area and berth code. NEMO must supply the matching full codes (for example `FIHEL-LS` and `FIHEL-LS-LJ7`). Other berths remain text only. Verify against updated port diagrams after quay works. Run `node --test tests/ais-port.test.js` after rebaking the shoreline to catch displaced targets.
