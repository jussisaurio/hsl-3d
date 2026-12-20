# HSL 3D architecture and migration plan

## Decision

The app should support a new vehicle, service, map region or camera mode by changing its owner and adding a fixture. A renderer should never need to know which passenger seat the player picked. A service should survive a change of view. A feature must be safe to close before its code finishes loading.

Keep source facts as data with units, provenance and validation. Derive indices, coordinates, shader parameters and user-facing labels from that data. Keep genuinely different behaviour in named strategies. Avoid extracting a bag of constants, passing a giant application context, or adding a generic event bus. Every mutable resource needs an owner and an explicit lifetime.

## Starting evidence

Audit of revision `55dec39`. The runtime, world and data reviews were separate. These are source findings unless a test is named. Reproduce suspected runtime failures before relying on them.

- The source scan from main and the API found 372 JS modules, 318 reachable on the page including 181 static, 16 browser workers and six backend modules. Counts overlap. The service worker is now also scanned. No static cycles surfaced. The three largest coordinators had 62, 49 and 32 direct JS dependencies. There is no goal to minimize file count.
- `cabin.js` assigned detailed trim to seat 8 and special occupancy to 12 and 14. `cab-view.js` manually reconstructed the player row. `bus-transfer.js` separately calculated the door centres. Changing a model invalidates the camera and boarding without a type or test failure.
- `main.js` accepted an exact service at getOn, then kept a partial identity and checked the previous frame before read. Search, Walk and Fly could all write the camera. A lazy openTrips had no cancellation between import and display.
- `world.js` published a group, lamps, walkers and rails before mount completed. A thrown setup or failed worker could leave registrations or capacity behind. `vehicles.js` derived available buses after detail selection. `crowd.js` and `bus-transfer.js` tied transfer state to visibility and filters.
- Live samples have 14 fields in `hfp-batch.js`. `replay-columns.js` retained ten. `feed.js` also conditioned telemetry on live status. Historic recordings cannot establish door activity. Route ids and timestamps in player setup were repeated across feed and UI.
- Coordinate formulas and the station tile appeared across the browser, workers and asset builds. Feed and path pulled projection from the renderer. API routes were repeated across Vite, Node, Worker and clients. The release commands omitted the Worker, journey API and analytics integration suites. A service worker update can remove a previous tab's lazy dependencies.

## Ownership and dependencies

| Owner | Owns | Contract with other systems |
| --- | --- | --- |
| Domain | Coordinate frames, service identity, timetables, vehicle layouts, scenario records | Pure values and transforms. No DOM, WebGL, storage, clock or network. |
| Adapters | HFP, AIS, weather, routing, replay, workers, persistent stores | Validate on entry. Supply provenance, units, timestamps and explicit unknowns. Keep wire formats and credentials here. |
| Simulation | Rail alignment, traffic, transfers, crowd, navigation and environmental state | Advance on one sampled clock. Publish read-only observations. Reuse typed buffers internally. |
| Application | Session, input commands, camera intent, selected service, overlay stack, feature lifecycle | Validate transitions against the current sample. Own asynchronous cancellation and teardown. |
| Presentation | Scene, camera transforms, audio, HUD, search, planner and secondary features | Read snapshots and submit intents. Detail level and frame culling affect presentation only. |
| Infrastructure | Tile residency, worker pool, asset catalog, cache, analytics transport, release | Lease resources to consumers. Reject stale generations and release exactly once. |

The browser entry point wires adapters to consumers. Worker entry points own their transports and share pure code. The backend imports only server adapters and shared contracts. Build scripts consume those same domain and codec modules. Keep expensive optional features at dynamic import boundaries. Hot frame paths may borrow buffers until the next sample. Deferred work copies the few stable fields it needs.

## Delivery order and acceptance

During the overhaul, batch related changes into a release candidate. Run focused functional tests and contracts as each subsystem changes. Record performance and size concerns for the final candidate. Run the full performance suite at release time and investigate repeatable regressions then. Keep the public URLs, attribution, observed versus simulated labels, input mappings, privacy settings and release gates intact. Add a failing case first for each production bug. Migrate consumers and delete the old source of truth in the same change.

1. **Enforce boundaries and unify space.** Scan actual imports including workers. Isolate grid math from rendering. Share projection, tile addressing and extents across live feed, terrain, routes, map, workers and packaging. Check negative seams, reference landmarks, round trips, worker output and backend contracts. Continue through remaining offline compilers, spatial patches and shader grids. Place-specific exceptions need keyed records with source and scope.
2. **Make vehicles data driven.** Describe sections, sides, bays, seating, accessibility space, doors and running gear once. Compile seat anchors, clearances, camera mounts, passenger placement, meshes, GPU motion and culling bounds from it. Give every seat of a design the same geometry and material policy. Test altered dimensions and bay arrangements, both facings, every row, camera clearance and render cost with the existing triangle limits. Extend to trains and ferries with their own layouts.
3. **Own the session and frame order.** Sample once, resolve commands against current service identity, advance simulation, resolve camera, present. Replace competing mode flags with explicit states and transitions. Keep Walk until boarding commits. Test changed destination, vehicle reuse, lost feed, cancelled loads, tab resume, mode switches and stale camera presets.
4. **Separate UI lifetimes.** Give the top overlay Escape, focus return and disposal. Invalidate pending feature opens on navigation. Extract input, selection, ride controls and overlay drawing from main. Test keyboard, trackpad, phone gestures, delayed imports, failed retries and repeated mount/unmount. Apply the same rules to the planner, search, games, harbour and weather.
5. **Make streaming transactional.** Separate scheduling, decoding, resource ownership and scene publication. Handle worker errors and stale replies. Roll back in reverse registration order. Fault-inject every mount stage, reload and eviction. Assert zero leaked meshes, bitmaps, lamps, rail entries and worker leases.
6. **Separate simulation from draw budgets.** Derive boarding eligibility from service, stop and layout before culling. Give actors a single lifecycle. Replay the same input under different filters, mesh capacity, LOD and camera positions. Check identical transfers, no ghosts and deterministic re-entry. Apply the boundary to weather, audio and traffic.
7. **Unify observations and scenarios.** Version live and recorded samples with compatibility readers. Centralize replay service, chapter, boarding, stop and transfer metadata. Test full telemetry round trip, missing trip, short recording, unknown data and a different ferry-to-tram connection. Avoid manufacturing observations for legacy files.
8. **Consolidate network contracts.** Define operations once for clients, dev server and deployed Worker. Separate validation, caching, privacy, limits and upstream adapters. Verify endpoint variations, deployment skew, CORS, unsupported versions and analytics expiry with mocked upstream calls.
9. **Prove upgrades and finish the migration.** Test an old tab loading a lazy feature after a release. Retain compatible assets or restore the session safely on recovery. Inventory every test, separate offline, browser, network and performance suites, and wire deterministic checks into release. Audit all remaining modules, including generated inputs, offline tools and secondary features. Remove compatibility shims after consumers migrate.

## Verification and progress

- `npm run architecture` follows literal relative JS module edges from page, API and service worker, including lazy imports and Worker URLs. It enforces acyclic static imports, domain isolation, worker boundaries and feed/path independence from scene entry points. It does not measure bundle bytes or identify every runtime dependency.
- `npm run test:contracts` runs the dependency checks and grid, Worker, analytics and planner tests before the existing release gates. Node 22.12 needs the SQLite experiment enabled for the store test.
- For every migrated subsystem add a boundary rule or regression test, compare browser behaviour and record the affected startup, frame time, heap or asset costs for release verification. The deploy script remains authoritative for production. Review the rendered result as well as automation.
- Completion requires checking each row of the ownership table and each acceptance case against the migrated code, test output and production build. Passing the import scan alone is insufficient.

## Migration record

- **Space and contracts.** `domain/grid.js` owns the projection and tile frame. `domain/map-source.js` owns vector coverage and source selection. Rail alignment retains the station survey independently of rendering. The packaged tile workers survived successful requests, failures and reuse in Chrome and WebKit. Offline compilers and remaining geographic exceptions still need an audit.
- **Bus and tram interiors.** Edit section plans in `domain/coach.js`. The compiler derives the two-seat banks, forward passenger window, nominal axles, driver, door centres and signage. The renderer and the boarding model consume the same geometry. The driver slot is reserved by the face shader contract. `coach-doors.js` encodes leaf paths for geometry, shaders and visibility. `coach-seat.js` builds one template per facing. The illustrative seating load reserves the player window and does not force an occupant into a numbered seat.
- `npm run test:contracts` exercises a longer bus with relocated doors, a reverse-facing bank, a different camera seat and an updated boarding point. It also checks the actual meshes for uniform pad and handle coverage. `npm run test:doors` covers the GPU door attribute, and `npm run test:seats` switches seats across modes. `node tools/passenger-view-check.js` captures the window and aisle in both browsers. Add `--night` for the lighting check. The simulated floor plans are nominal designs. The rail and ferry interiors, movement of actors independent of rendering, and the session controller remain separate migration work.
- **Deferred boarding.** `domain/boarding-request.js` snapshots the service identity and source. Resolve against the newly sampled feed before committing the ride. Walk stays active during preparation. The browser test forces a changed destination during loading and checks that the player remains on foot.
- **Release follow-up.** The combined grid and coach build at `b7e7fa3` measured 431,374 gzip bytes of opening JavaScript against 430,000. Separate the optional interior assembly dependencies from the opening shell worker and verify both built workers against the fleet geometry fixtures before publication. Desktop street GPU p95 measured 7.055 ms against 7 ms and cleared the live comparison.
