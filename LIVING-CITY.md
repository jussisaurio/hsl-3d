# Helsinki as a living, observable city

A rider at a Helsinki stop should recognise the scene outside their window. A visitor should be able to explore how the city works, play with it and tell what is happening now, what was recorded and what the app has inferred.

## Current work

Start with real vehicle behaviour. Follow the same reported vehicle from the live feed through the street, passenger seat and trip recorder. Check the harbour data path in parallel. Keep the planner, Walk, Fly, Fleet radar and surprise rides usable throughout.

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
