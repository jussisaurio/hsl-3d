# How far can I get?

Side trips → Observe → How far can I get? opens the reachability map. The origin is a snapshot of the app position. Map origin re-reads that position. Now, +30m and +1h refresh the departure clock. Tap stop dots or use the arrows for an itinerary and optionally start from the selected point. Search by stop name or code, including unaccented spellings. Choose a stop to compare three scheduled start times at 30-minute intervals. The comparison uses a fixed departure snapshot so selecting a column reproduces the journey shown. Use Now to refresh. The selected stop remains pinned across time and duration changes. Selecting a result outside the visible duration expands the window up to one hour.

The comparison starts only on selection. A worker retains two additional arrival arrays for the same origin and start time. Time spent waiting is the scheduled interval before boarding after subtracting the estimated walk. Transfer waits include the change allowance. The map can miss connections and the real stop may have moved or closed. A duration change locally filters the one-hour result.

The timetable and worker load only when opened. Scheduled route computation runs on device. Only an explicit live check sends the origin and destination coordinates to the planner service and Digitransit. It requests departures at the current Helsinki time even when a later departure is selected. Closing the planner preserves the comparison. The worker uses one packed HSL schedule, including its own stop names and IDs, independently of live vehicles. The shared City pulse map covers the central region. The distance grid and reachable stops extend beyond it.

## Arrive here by

Choose **Arrive here by** to make the fixed blue map point the destination. Enter the next occurrence of a Helsinki time and press **Set time**, or use **Midnight**. Dots show starting platforms with a scheduled departure in the selected window before that deadline. The search covers at most the final hour and leaves out departures already past at calculation time. Tap a dot or search a starting stop. The itinerary shows the latest scheduled start found, the estimated arrival and any time to spare. **Make destination** moves the blue point to the selected stop. **Live · leave now** checks the same direction in the planner at the current time. It does not check the future deadline.

This mode runs the timetable backwards in the same worker, using arrival times for boarding in the reversed search, departure times for alighting, and transposed directed transfer minima. The 850 m walk connects the final alighting stop to the blue point. There is no initial walk from home to the starting platform. Times assume you can board at departure. Arrive early and check disruptions. A missing result does not rule out an earlier trip or a connection beyond the modelled walks.

## Meet a friend

Choose **Meet a friend** and enter a second starting stop. The map uses the same scheduled departure instant for A and B. Dots show stops reachable by both, coloured by the longer trip. **Earliest meeting** minimises the later arrival and breaks ties by shortest wait. **Least waiting** minimises the difference between arrivals among stops within five minutes of the earliest meeting and inside the selected window. This uses the fastest known itinerary from each starting point. It does not delay a departure to make the wait shorter.

The two paths must end at one stop ID. Meetup mode allows one last transfer walk after alighting, including the usual change allowance. The map uses cyan for A, pink for B and a gold ring at the meeting stop. The time comparison shows when both can be there. An explicit **Live from A** or **Live from B** checks only that person's route to the selected stop, leaving now. The two live checks are independent.

## Limits

These are timetable estimates for exploration. The map uses no delay, disruption or accessibility data. Solid segments connect endpoints schematically. Dashed walks use estimated distance times 1.25 at 1.35 m/s. The first walk can cover up to 850 m and transfers up to 350 m. Transfers add 60 s or respect a longer HSL minimum. Same-stop timed transfers receive the same buffer, so some short connections are missed. Walking can still cross barriers or unmapped water. An arrival means reaching a stop directly on foot from the origin or alighting there. Solo mode has no final walk from a different stop. No service is extrapolated outside the feed.

The service calendar includes exceptions and overlapping service days. Service seconds count from Helsinki noon minus 12 hours. The earliest searchable time discounts spill from the preceding omitted service day using the feed's maximum time. The last hour of the feed is reserved for the search horizon. The baker expects HSL's grouped-by-trip CSV export with integer IDs and explicit stop times. Conditional pickup and drop-off are excluded. Single-stop trips cannot contribute any rides. Pattern matching uses stop sequence, timing offsets, restrictions and exact line names. The UI distinguishes the H tram and H train by boarding mode.

## Shoreline estimates

OpenStreetMap water, piers and bridge ways from the bundled OpenFreeMap vector tiles are rasterised at approximately 4.75 m in the centre and 9.5 m in the wider region. Tagged private or off-limits bridges, railways and motorways do not create crossings. We use a straight line on land and bounded A* around water, without cutting diagonally through corners. Reachable detours are drawn on selection. Stop positions up to six cells offshore snap to the nearest pier or land for walking, including ferry berths and a submerged metro platform. Map positions on open water cannot start walks. The worker loads the compressed shoreline mask and precomputed transfer exceptions alongside the timetable. The timetable source digest must match.

Coverage includes 6,933 of the December 18 feed's 8,264 stops. Beyond the bundled tiles the straight-line estimate remains in effect. The raster can miss narrow channels and pedestrian crossings, especially outside the centre. This is a shoreline constraint, not a full pedestrian network. Stop anchoring and bridge clearance are estimates.

After modifying OSM tiles or walking costs, run `node reach/bake-shore.mjs` from the project root and include the updated shore.pack. The schedule refresh command rebuilds both packs and checks them together.

## Updating

Run from the repository root with Python 3.11+ and modern Node. Refresh regularly during data releases, ideally daily. The refresh script downloads HSL's official ZIP into temporary storage, verifies provenance, date, sizes, counts and rollback protection, and tests the replacement before changing tracked assets. Inspect both changes before release.

```sh
python3 -B reach/test_refresh.py
python3 -B reach/refresh-reach.py
node --test reach/reach.test.mjs tests/trip-menu.test.mjs
```

With a fresh local ZIP use `python3 -B reach/refresh-reach.py --zip /path/to/hsl.zip --check` to verify byte reproduction. Historical ZIPs over two days old intentionally fail freshness checks. For historical analysis only, bake to a temporary path with `python3 -B reach/bake-reach.py /path/to/hsl.zip /tmp/old.pack`. Keep source archives out of version control.

Adapted from [Helsingin seudun liikenne (HSL) GTFS](https://www.hsl.fi/en/opendata), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See network.source.json for changes, dates, source URL and SHA-256 digests. Map © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) via OpenFreeMap.
