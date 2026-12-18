# Helsinki as a living, observable city

A rider at a Helsinki stop should recognise the scene outside their window. A visitor should be able to explore how the city works, play with it and tell what is happening now, what was recorded and what the app has inferred.

## Current work

- Live vehicle radio reconstructs door intervals from timestamp-ordered, same-stop DOO and DOC events. Only a matching ARS and DEP pair supports a complete stop-area timeline. Gold spans mark observed pairs. The area interval includes motion and must never be treated as time stationary. Disconnects and hidden tabs break pending matches. Priority reply times compare HSL source timestamps.
- In a 36-second sample 228 bus arrivals, 306 area departures, 206 door openings and 194 closes arrived. Three bus door events lacked stop IDs. A local browser observed tram 4 toward Katajanokka at Kauppiaankatu H0411 from 15:02:47 to 15:03:15. Doors opened at 15:02:49 and closed at 15:03:04. The UI showed 15 s open across 28 s. A screenshot caught the global section rule overlapping the event list. The regression test now checks both bounds. Next assess how many stop visits can be reconstructed across wider journeys without treating incomplete samples as representative.
- Pages 47c0fca published a47e7f6. Verified six live deceleration readings on bus 600 toward Rautatientori, plus controlled night tram lighting in public Chromium and mobile WebKit. Opening scripts measured 422,524 compressed bytes. Desktop street GPU p95 median 7.744 ms against controls of 7.587 and 8.794 ms.

- Release attempt 0443771 stopped on a 48.8 ms night tram submission. A separate 30-ride comparison had zero late frames but flagged Train I and Tram 1T GPU p95. Moved the spill multiplier to a shared three-float uniform and kept grade dimensions positive. Unit checks cover two neighbouring lights with swapped brake states. All rendered fixture checks passed. The new comparison passed with zero late frames on 18 candidate rides. Train I median 7.226 ms versus 7.567 and 6.002 ms, Tram 1T 6.827 ms versus 8.232 and 8.124 ms. Variable clocks prevent attributing the difference to the edit.

- Live bus and tram deceleration drives rear lamps, night spill on nearby surfaces, and red dots on Trip recorder. A 21 s HFP sample on 18 Dec covered 18,210 bus and 9,559 tram positions. Of moving fixes with acceleration ≤ −0.65 m/s² and a one-second predecessor, 1,302 of 1,305 bus and 175 of 175 tram reports lost more than 0.15 m/s. Many tram samples lacked that predecessor. This indicates slowing, never pedal state. Recheck low speeds and winter noise over a longer window.
- `npm run test:brakes` exercises selected and ordinary route codes, road lighting, Chrome and mobile WebKit with controlled telemetry. In the day bus and night tram scenes the lamps rose and fell on signal loss. The first tram run had excessive pink spill so the projected red contribution was halved. Both browsers showed nine marked readings in the recorder fixture. Next test adjacent vehicles braking independently.
- Pages 6362817 published 3673bb7 with 422,259 compressed opening script bytes. Verified the public build against HTML, service worker, entry, finder, journey and reach files. Both browsers returned three real Digitransit options from the map to Pasila H0093 and retained the destination on close.

- Check live now connects the scheduled reach map to the existing planner. Tested with `VITE_JOURNEY_ENDPOINT=/api/journey npm run build` then `node reach/check.mjs --planner --shots`. Chrome and mobile WebKit sent no requests while browsing, then one per explicit action. Verified Pasila H0093 as destination and as origin for H0070 against packed GTFS coordinates. The local test intercepts the planner response.

- Harbour watch now has a rendered regression check for Find ship → close. The published client with a controlled 192 m ferry retained bright deck coverage of 58% in Chrome and 35% in mobile WebKit in the central sample. Explicitly turning ships off reduced that to under 1% and 8% respectively. Verified the full screenshots. The check rejects blank frames.

- Pages 29e4d95 published 6c53b0b. Verified destination stop search, departure comparison and the walking and transfer breakdown on the public app in Chromium and WebKit. Opening scripts were 422,221 compressed bytes.
- Desktop street profiling found buildings and landmarks the largest tested layer cost, about 0.90 ms of 4.73 ms per frame in alternating omission tests. Skipping zero-weight tangent samples and roof seams matched the reference pixels. With six-frame ABBA intervals, mean GPU savings were 0.090 and 0.080 ms by day, −0.339 and 0.004 ms at night. Dropped the change. Keep measuring both draw orders and avoid trading night performance for a small daytime gain.

- Pages d57c1c6 published e2c6552. Verified Follow ship with KOKAR at 1.4 knots on the public site. Opening JavaScript grew by 133 compressed bytes. Desktop street GPU p95 median 7.647 ms against 7.776 and 7.471 ms controls.
- Reachability now compares the same stop across three scheduled departure times. A 320 px WebKit test selected Pasila H0093 at 08:00, changed to 08:30 and retained the destination and predicted duration. Worker tests independently recompute alternatives. Walking, boarding gaps and riding times sum to the predicted arrival for all reachable transit stops in the morning test. Check late-night frequency and longer transfers on future feed updates.

- Pages c2febca published d7ba833 with map-owned ship rendering. Verified the deployed assets and saw PILOT L153 still visible after closing the controls. The desktop street GPU p95 median was 7.709 ms versus live controls of 7.699 and 8 ms.
- The optional ship camera uses the same smoothed position as the rendered vessel. The readout shows reported speed and fix age. Tracking ends on pan, change of destination, loss of hull or an abrupt displacement of at least 80 m. Chrome and mobile WebKit exercised zoom, stop, reopening and drag release with a moving fixture. Live Chrome showed VOIMA stationary. Check an extended moving track across AIS corrections.

- Pages 5f7a020 published 48a8a99. Verified the public weather bundle, service worker, entry and HTML. In Weather room, select FMI live and Helsinki to inspect the local radar and visit a square. Both live browsers used two WFS requests and one radar image. Preview rain and snow requested no FMI data.
- Ship rendering now belongs to the map. Closing Harbour watch removes the panel, pin and port lookup. A live local Chrome test found Viking XPRS at 9.1 knots, dismissed the panel and retained the hull, wake and selection. Mobile WebKit used a 192 m fixture. Keep AIS independent of port board activity and never retain expired positions.

- Pages b71dcc5 published 0b4e614. Verified the public race and harbour chunks, a recorded tram 12 start at Rautatientori, and berth navigation with test calls. The paired desktop street GPU p95 median was 7.714 ms against 7.741 and 7.861 ms for the deployed control. Opening JavaScript measured 421,700 gzip bytes.
- Weather room can inspect a selected FMI square and visit it in 3D. Helsinki mode reuses the City pulse image on demand. All 16,384 grid centres round-trip. A simulated wet to dry camera jump now resamples within one frame without a new request. Test new precipitation on a wet day and distinguish native radar resolution from displayed grid spacing.

- Pages 2e21877 published a06f2c1 through the full checks. Matched HTML, service worker, entry script, City pulse, timetable and archive photograph on the public site. Street GPU p95 measured 7.828, 4.564 and 6.186 ms against controls of 3.958 and 5.799 ms. The initial warning merits further investigation. No release exception.

- Pages 1ae3b8e published 9eb8b8e. The municipal imagery replacements cover selected pages around Punavuori, Kallio and Töölö. The near-wall ranking applies across districts. Pasila still needs the southern crossing at Pasilansilta.
- The production Worker at 34958c3 serves localized HSL notices. Verified 12 notices and three journeys. Distinguish publication windows from disruption dates. Check future accessibility notices and shared stop codes with different platforms.
- The 18 December release includes City pulse, Streets, Harbour watch port calls, Weather room wet roads and observations, scheduled reachability and 14 museum images. Verified 15 port movements against source reports. Check availability after the Portnet transition and refresh the reach timetable before 14 February 2027. Extend shoreline checks and test outlying transfers.
- Tram 4 reported G619 acknowledgement 999 ms after the request. Acknowledgement cannot establish a green light. On tram 7, predicting a turn beside a district wall accessed a missing camera position. Read translation from the predicted world matrix. Mobile WebKit exercised this branch 40 times with no errors after the fix.
- Added 85 street openings on ten elevations. All 14 wall camera checks passed. Continue selecting physically matched survey photos and inspecting shop entrances at walking height. Passenger movement remains simulated. Measure actual safe boarding opportunities before changing proximity filters.
- Cold surprise rides now wait for the seat and nearby scene. Keep a last reported pose across gaps and renew the reconnect window after page restoration. Retest real iOS suspension and memory eviction separately.
- Opening JavaScript measured 421,437 compressed bytes on Pages, down from 428,951. Keep the 17 new map, timetable and archive files out of startup.

## Integration queue

Finish the current release and verify it on Pages before starting another batch. Use extra workers only for a specific deliverable that can be integrated. No automatic slot filling.

| Work | Evidence and next decision |
| --- | --- |
| Beat the tram | Shipped 1,463 candidate lanes. Keyboard and touch finishes passed in Chrome. Check a variety of live matches when trams are running. |
| Harbour watch | Shipped views of EK6, EO2, LJ7 and LJ8 quays. Three matches checked against moored AIS positions. LJ8 uses the port plan and shoreline. A berth assignment never establishes occupancy. |
| System sleep | A three-minute wall clock jump with frozen timers left an empty live map. The reconnect fix passed a simulated sleep. Retest on a real sleeping device. |
| Parked | City bikes reported 956 bikes at 456 closed stations. Require pickup and return flags before showing availability. Keep historical flow separate from current status. |
| Parked | Reproduce context loss and validate restoration before changing WebGL. Assess spatial rain gradients against the actual resolution of the radar. |

| Priority | What people should be able to see or do | Next evidence to collect |
| --- | --- | --- |
| 1 · Vehicle telemetry | See doors move, people board, hear braking and stop announcements, and see priority requests and replies on a cab instrument. | Align doors and acceleration to the buffered map time. Test missing reports, motion, changes of service, replay and reconnect. Verify stop and priority events before animating them. |
| 2 · Harbour | Watch real ferries, freighters and smaller vessels approach, berth and depart, leaving wakes. | Check bounded AIS coverage, licences, stale fixes, heading conventions, harbour coordinates and duplicate HSL ferries. Validate a crossing against observed positions. |
| 3 · Weather | See radar precipitation move across neighbourhoods, rain wet streets, vehicles throw spray and snow accumulate. | Verify FMI timestamps, projections and cache terms. Compare ground conditions at two different sites. Measure the cost of reflections, particles and cabin effects on phones. |
| 4 · Useful transit | Track disruptions, accessibility, bike availability, platform changes and realistic alternatives from a selected stop or ride. | Connect alerts to affected trips, stops and time windows. Exercise cancellations, diversions, missing accessibility data and expiry in the planner and street displays. |
| 5 · Nervous system | Follow departures, signals and delay waves through a legible night view. | Reuse the event timeline, test a corridor first, show source and age. Keep inferred passenger flows visibly distinct. |
| 6 · Travel times | Compare reachable areas in 10, 20, 30 and 60 minutes from any map position at different times. | Prototype local GTFS routing in a worker. Cross-check routes with Digitransit including transfers, overnight trips and service exceptions. |
| 7 · Beat the tram | Race a real service on foot, explore events and learn something unexpected along the way. | Pick a walkable route and shared finish. Test on touch and keyboard. Void races with invalid reports. Keep the Finnish humour dry. |
| 8 · Time machine | Explore different eras at street level with maps, old photos, transport networks and dated buildings. | Confirm historical sources, image rights and alignment at one recognisable location. Date and attribute each layer. Flag reconstructed geometry. |

## Development loop

- In each production announcement, name the new features, where to find them and how to try them. Distinguish reported data from simulation and keep unshipped work separate.

- Check Git, any active deployment and the last evidence below before resuming. Work on the highest unfinished priority while advancing independent research. Revisit the other tracks regularly. Record findings, discarded experiments and next steps here.
- Compare real reports with a deterministic fixture. Keep missing, stale and future data distinct. Inspect rendered results at street and city scale, in desktop and phone layouts. Preserve keyboard, trackpad and touch controls.
- Measure cold and repeat transfers, frame delivery, GPU, energy and retained memory. Load optional layers on demand. Prefer bounded subscriptions, worker processing, geographic streaming and immutable hashed assets. Keep the existing release checks and investigate failures against live.
- Check terms, attribution, privacy and cost before adding sources or historical collection. Ask the owner for access when needed. Never commit credentials. Explore aggregate dwell times, transfer reliability, delay propagation and weather effects where permitted.
- Publish meaningful verified increments through the Pages release process. Check the deployed artefacts and exercise the live feature. Record what actually shipped separately from prototypes.

## Evidence

### 18 December 2026

- [HSL HFP v2](https://www.digitransit.fi/en/developers/apis/5-realtime-api/vehicle-positions/high-frequency-positioning/) supplies door state and acceleration in position messages. A 15-second sample found 20,064 reports, all with occupancy zero. Treat passenger counts as unknown. In a separate 30 seconds the broker sent 190 door-open messages, 199 door-close messages, 443 priority-request messages and 158 responses. These counts include messages that may repeat. Acknowledgement alone cannot establish a green light.
- The [performance notebook](PERFORMANCE.md) records how much GPU measurements varied on identical builds. Retain the release thresholds. Compare clock-state coverage and missed frames before attributing a change to application code.
- Fleet radar at b72428a passed the Side trips suite in Chromium and phone-sized WebKit. Both selected bus 78 in replay. Range checks counted 25, 85 and 321 reports at 500 m, 2 km and 10 km. Pages ce08943 matched the tested HTML, service worker, radar and entry bundle. Both browser tests boarded bus 78 on the public replay.
- [Digitraffic marine traffic](https://www.digitraffic.fi/en/marine-traffic/) returned 30 fixes within 3 km of 60.16 N, 24.96 E at 07:46 UTC. Ages ranged from 34 to 7,338 seconds. Eight headings were unavailable. Subscriptions scoped to those vessels returned 36 positions and seven metadata messages in 20 seconds. Use timestampExternal in REST, time in seconds for MQTT. Test heading 511, course 360 and speed 102.3 as unavailable. Respect [usage guidance](https://www.digitraffic.fi/en/support/instructions/) and [attribution](https://www.digitraffic.fi/en/terms-of-service/).
- Bus model inspection found solid panels behind the visible leaves. Verify curb-side orientation, camera position, cabin lining, glazing and culling bounds before animating a doorway. HFP reports whether any door is open. Specific door motion and passenger counts must remain labelled as simulated.
- The first instrument increment uses existing position messages. Tram 6 towards Arabia reported closed doors, 17 km/h and −0.17 m/s² through the local browser. Chromium and WebKit fixtures verify open, closed and unknown states and chart layout. Next verify actual bus leaf motion and stop events. Keep animation state separate from door reports.
- Pages e1f97f7 deployed 9198c62 through the full release checks. HTML, service worker, entry and recorder matched byte for byte. Public Chromium and WebKit fixtures passed. Tram 6 toward Arabia at Päärautatieasema reported 26 km/h, +0.52 m/s² and doors closed in the published recorder.
- Bus doors now have two clear apertures in the staged renderer. The stopped 67 fixture opened through 54 distinct positions in Chrome and 71 in phone WebKit, then closed through 60 in each. Road vehicles use a reflected batch with matching cab, passenger, articulation and culling transforms. The first render revealed backwards lettering on the blue panel. Verified the corrected HSL mark visually. Next check a real opening and align waiting passengers with the pavement.
- Staged accessibility prototype from H0070 at 08:00 Helsinki on 18 Dec reached 83, 458, 1,447 and 4,883 scheduled stop points in 10, 20, 30 and 60 min. These are stop points, not unique places. Five trip legs cross-checked against GTFS. Validate barrier handling, snapshot freshness and browser cost before publication.
- Vehicle radio uses six scoped MQTT filters through the existing worker. Local Chrome on tram 5 toward Katajanokan term. at 10:19:19 showed group 395, request 82, ACK. Treat this as a reply only. A separate bounded sample received ACK before the request with the same timestamp. Verified reply ordering, no-request, actual stop vs next stop, replay exclusion and phone layout. The recorder keeps a frozen motion snapshot and appends live events separately.
- The old alongside check watched non-indexed draws and reported zero despite visible cabins. It now follows the uploaded element buffers through WebGL vertex array bindings, including clipped ranges. Desktop replay drew both bus layers 313 times and both tram layers 242 times.
- Playtest found that Walk could cross a closed Z train at Central. Chrome at 980 × 700 now stops a 1.5 s Shift strafe from 3.76 m to 1.92 m off the centre line, just outside the train. Verified clearance between the HUD and service filters, and that all four SISU characters fit. Test with `npm run test:boarding`.
- First release attempt for the door and radio work stopped at a 150 ms ride gap. Paired diagnostics did not reproduce that stall. They found higher night GPU p95 for Bus 69 and Train I. Restoring the curb-side passenger window alone did not resolve the paired result. Recheck after folding mirrored artwork into mesh creation. Preserve the same frame and GPU checks.
- After moving sign UV correction into mesh assembly, the packaged night comparison against e1f97f7 passed with zero late frames over 30 rides. Median of three GPU p95s for Bus 69 was 6.742 ms against 8.396 and 8.703. Train I was 7.129 ms against 8.641 and 8.439. Individual runs varied enough that this does not prove a specific speedup. Chrome and mobile WebKit show legible branding, moving doors, and the passenger and driver on opposite sides.

### Street imagery audit, 18 December

At 15 repeatable street cameras, 12 hit photographed walls and three hit fitted materials. Compared with d0bfd47 the 12 had median paired gain 4.61× in source pixels per metre. Pixel density measures sampling, not image clarity. The rebuilt district has 1,781 more openings. Run `python tools/wall-density.py` from the root with NumPy and Pillow to rank remaining pages by photographed wall area below six pixels per metre. The initial result was 8.54 of 10.86 million square metres across 293 textured pages, including hidden walls. Focus on street-visible sections around Helsinginkatu, Karhupuisto, Töölöntori and Hanken before expanding to entire blocks.

The independent decoder from 83d6da7 agreed on all 305 detail meshes and 716,494 triangles after accounting for the packed finish code. Recomputing visibility boxes in the worker reduced packaged geometry from 10,206,933 to 9,748,369 bytes. The local district indexes now carry their own image URLs. Keep the 10 MB geometry and 32,500 byte detail-index limits when expanding.

### Tram and bus corridors

The first five-page batch adds 34 façades across Kallio, Karhupuisto, Töölöntori and Hanken in 10 locally streamed WebPs (415,244 bytes). Browser raycasts at six mapped street views hit the intended replacements at 12.9–14.0 px/m. See tools/corridors/README.md to reproduce the batch. Next check reconstructed windows, including dark Kallio ground floors and trees in the survey imagery.

If an entire gesture profile suddenly runs at 33.3 ms per frame, run `node tools/display-clock.js`. An empty visible Chrome page measured 30 Hz here while the battery was discharging at 19%, then 60 Hz once charging resumed. Confirm the display cadence before retesting. Keep the independent GPU comparison and all missed-frame gates.

### Production verified 18 December, 12:14 Helsinki

Pages 1ae3b8e published main 9eb8b8e. Matched public HTML, service worker, opening JS, board and transfer chunks and both Punavuori and Kallio image hashes. Chrome visited both Punavuori views and Pasila and reported live IC 13 to Joensuu on track 6, 124 m, with a café. The final trackpad profiles recorded zero gaps. Throttled GPU p95 of 4.855 ms was between deployed controls of 4.711 and 5.312 ms. Compact street median was 4.01 ms. No release exception. The earlier discharging 30 Hz blank-tab result recovered to 60 Hz while charging.

The next visual work should tackle distorted ground floors. The staged storefront and wall-check bundle targets 9eb8b8e. Merge the retail-print test with the newer two-page assertion when applying the bundle. Keep the separately staged larger city release and its server-first instructions distinct from this verified production version.
