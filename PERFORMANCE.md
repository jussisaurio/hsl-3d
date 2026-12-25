# Performance checks

The client no longer draws survey photographs. The WebGPU experiment and the detail page decoder below were removed with them. Check out commit b89aaf68 to repeat those measurements. `node tools/scene-cost.js` prints what each system costs today.

Run `npm run perf:gate` with desktop Chrome on the reference Mac, hardware acceleration enabled, a quiet machine and a 60 Hz browser animation clock. Allow a few minutes. Deployments do not run it. Run it before merging changes to rendering, shaders or frame scheduling. This builds the production app, checks the budget assertions themselves, drives two off-centre trackpad runs and measures wake-up, idle and sustained panning. A separate 180-frame regional pan checks the dense transit overlay with MapLibre active. A nonzero exit means the run failed. A missing GPU timer, browser error, incomplete trace, frozen pinch or lower resolution fails the run. The script does not reset thresholds automatically. Diagnose the trace before changing a limit.

Use the same display and power settings for comparisons. The throttled preset reports four hardware threads and slows JavaScript 4× on the same GPU. It does not emulate another GPU or measure heat or fan noise. Each browser context starts cold. The tests block the live HSL socket and use the bundled recording. They exercise the regional map, which can still contact OpenFreeMap. The city lighting is fixed during the gestures. Crowd density varies with Helsinki time.

## What is in here

Each line leads to its sections, new and old. The numbers are those of the day they were measured, and most sections were written while the city was drawn with WebGL: take the method, not the milliseconds.

- **Measure and release:** [Which tool answers which question](#which-tool-answers-which-question), [Release timing confirmation](#release-timing-confirmation), [What fails the run](#what-fails-the-run), [Finding an expensive pass](#finding-an-expensive-pass), [Calls and loops in large shaders](#calls-and-loops-in-large-shaders), [Release verification](#release-verification), [Rendering quality under a browser refresh cap](#rendering-quality-under-a-browser-refresh-cap), [Desktop camera stops and GPU stage measurements](#desktop-camera-stops-and-gpu-stage-measurements), [GPU performance states and estimated energy](#gpu-performance-states-and-estimated-energy), [Diagnosing desktop GPU timing failures](#diagnosing-desktop-gpu-timing-failures), [Comparing packaged ride builds](#comparing-packaged-ride-builds), [Paired trackpad power diagnostics](#paired-trackpad-power-diagnostics), [Street timing repeatability on 2be891f](#street-timing-repeatability-on-2be891f)
- **The first minute and loading:** [First pan after opening the map](#first-pan-after-opening-the-map), [Mobile loading during a drag](#mobile-loading-during-a-drag), [Lossless replay and loading input](#lossless-replay-and-loading-input), [First street activation](#first-street-activation), [Main-thread task attribution during mobile loading](#main-thread-task-attribution-during-mobile-loading), [Lossless atlas prediction](#lossless-atlas-prediction), [Reload contention and first-visit caching](#reload-contention-and-first-visit-caching), [Close-up asset lookup and bookshop loading](#close-up-asset-lookup-and-bookshop-loading), [Touch delivery while loading at 30 Hz](#touch-delivery-while-loading-at-30-hz), [Offline municipal scene compilation](#offline-municipal-scene-compilation), [Compiled municipal base geometry](#compiled-municipal-base-geometry), [Municipal worker scratch space](#municipal-worker-scratch-space), [Route geometry and startup index](#route-geometry-and-startup-index), [Live worker startup cost](#live-worker-startup-cost), [Compiled map layers and packaged gesture replay](#compiled-map-layers-and-packaged-gesture-replay), [Every program under the title](#every-program-under-the-title), [Return visits](#return-visits), [Repeat navigation after the compression change](#repeat-navigation-after-the-compression-change), [Shared Pages geometry modules](#shared-pages-geometry-modules)
- **The finished picture:** [The image in the resolution of the screen](#the-image-in-the-resolution-of-the-screen), [Desktop canvas multisampling](#desktop-canvas-multisampling), [Native-spacing desktop pan captures](#native-spacing-desktop-pan-captures), [Phones with the passes of a desktop](#phones-with-the-passes-of-a-desktop), [The sea at the coast and over the harbour](#the-sea-at-the-coast-and-over-the-harbour), [Clouds with volume](#clouds-with-volume), [Incremental sunlight depth rendering](#incremental-sunlight-depth-rendering), [Compact aerial shadow reuse](#compact-aerial-shadow-reuse), [Compact daylight cache dimensions](#compact-daylight-cache-dimensions)
- **Day, night and dusk:** [Switching between night and day](#switching-between-night-and-day), [Slow night pinches](#slow-night-pinches), [Night aerial panning](#night-aerial-panning), [Desktop night pan](#desktop-night-pan), [Daylight terrain program](#daylight-terrain-program), [Night contact shading and first boarding](#night-contact-shading-and-first-boarding)
- **Streets, ground and lamps:** [Street geometry](#street-geometry), [Sustained street movement](#sustained-street-movement), [Roof queries and allocation sampling](#roof-queries-and-allocation-sampling), [Street lamp transforms](#street-lamp-transforms), [Road mesh construction during travel](#road-mesh-construction-during-travel), [Ground page streaming](#ground-page-streaming), [Local terrain submission](#local-terrain-submission), [A city at rest](#a-city-at-rest), [Stationary street scenery on single-sample devices](#stationary-street-scenery-on-single-sample-devices), [Traffic at 60 FPS over cached scenery](#traffic-at-60-fps-over-cached-scenery)
- **Houses, stations and landmarks:** [Forecourt reflections](#forecourt-reflections), [Repeated trips and façade memory](#repeated-trips-and-façade-memory), [Short references in municipal geometry](#short-references-in-municipal-geometry), [Central Station material and UV storage](#central-station-material-and-uv-storage), [Central Station tower and cathedral material storage](#central-station-tower-and-cathedral-material-storage), [Street-level wall visibility](#street-level-wall-visibility), [Road and station batches](#road-and-station-batches), [Central Station assembly](#central-station-assembly), [Nearby branch submissions](#nearby-branch-submissions), [Raster cost and station terrain](#raster-cost-and-station-terrain), [Distant buildings on compact devices](#distant-buildings-on-compact-devices), [Filtering distant crowns on nearby tiles](#filtering-distant-crowns-on-nearby-tiles), [Shorter gaps in multi-draw city geometry](#shorter-gaps-in-multi-draw-city-geometry), [First distant ferry during a street pan](#first-distant-ferry-during-a-street-pan), [Removing periodic skips at native refresh](#removing-periodic-skips-at-native-refresh), [Street allocation and program setup at Central Station](#street-allocation-and-program-setup-at-central-station), [Harbour and fleet preparation during a drag](#harbour-and-fleet-preparation-during-a-drag), [Harbour worker peak storage](#harbour-worker-peak-storage), [Station and window visibility experiment](#station-and-window-visibility-experiment), [Tree visibility and buffer reuse](#tree-visibility-and-buffer-reuse), [Opening pan and high-altitude building shaders](#opening-pan-and-high-altitude-building-shaders), [Building depth prepass](#building-depth-prepass)
- **Rides, vehicles and stops:** [Surprise Ride](#surprise-ride), [Regional map and 3D handoff](#regional-map-and-3d-handoff), [Repeated travel and regional terrain storage](#repeated-travel-and-regional-terrain-storage), [First two ride frames](#first-two-ride-frames), [Empty vehicle batches](#empty-vehicle-batches), [Stop uploads on boarding](#stop-uploads-on-boarding), [Ride submission timing and night lighting](#ride-submission-timing-and-night-lighting), [Background regional rendering during boarding](#background-regional-rendering-during-boarding), [Vehicle submissions in street reflections](#vehicle-submissions-in-street-reflections), [Vehicle model construction](#vehicle-model-construction), [Per-frame rail matching](#per-frame-rail-matching), [Ride startup and stalls](#ride-startup-and-stalls), [Ride GPU diagnostics and visibility](#ride-gpu-diagnostics-and-visibility), [Bus and tram cabin visibility](#bus-and-tram-cabin-visibility), [Indexed street signals](#indexed-street-signals), [Whole-frame GPU comparisons on a moving ride](#whole-frame-gpu-comparisons-on-a-moving-ride), [Desktop tree submission during rides](#desktop-tree-submission-during-rides), [Moving aerial traffic and static tile transforms](#moving-aerial-traffic-and-static-tile-transforms), [Avoid empty render submissions](#avoid-empty-render-submissions), [Reuse identical survey transforms and remove redundant clipping planes](#reuse-identical-survey-transforms-and-remove-redundant-clipping-planes), [Window reflection branch visibility](#window-reflection-branch-visibility), [Night boarding trace](#night-boarding-trace), [Stop signs during ride changes](#stop-signs-during-ride-changes), [Matched ride rendering and energy](#matched-ride-rendering-and-energy), [Cold electronic stop panels](#cold-electronic-stop-panels), [Buffered ride prediction](#buffered-ride-prediction), [Ride exception for short multi-draw gaps](#ride-exception-for-short-multi-draw-gaps), [Sustained Bus 67 replay on the Pages build](#sustained-bus-67-replay-on-the-pages-build), [Ride shader readiness](#ride-shader-readiness)
- **People and traffic:** [Portrait street geometry and pedestrian animation](#portrait-street-geometry-and-pedestrian-animation), [Pedestrian terrain sampling and garbage collection](#pedestrian-terrain-sampling-and-garbage-collection), [Street pan and pedestrian ground queries](#street-pan-and-pedestrian-ground-queries), [Predicting road traffic at idle](#predicting-road-traffic-at-idle), [Close pedestrian geometry](#close-pedestrian-geometry), [Interleaved pedestrian draws](#interleaved-pedestrian-draws)
- **Maps, routes and labels:** [Selected route overlay](#selected-route-overlay), [Route paint and forecourt replay on f7cf3a0](#route-paint-and-forecourt-replay-on-f7cf3a0), [Regional marker experiments](#regional-marker-experiments), [Regional label connectors](#regional-label-connectors)
- **Touch, trackpad and zoom:** [Repeated zoom experiment](#repeated-zoom-experiment), [Station staging during mobile panning](#station-staging-during-mobile-panning), [Trackpad camera response](#trackpad-camera-response), [Host cadence and mobile WebKit](#host-cadence-and-mobile-webkit), [Touch input cadence control](#touch-input-cadence-control), [Predicting municipal detail requests](#predicting-municipal-detail-requests), [Geometry and GPU utilization during gestures](#geometry-and-gpu-utilization-during-gestures), [Settled compact aerial views](#settled-compact-aerial-views), [Prediction during continuous camera movement](#prediction-during-continuous-camera-movement), [Forecasting a Fly descent](#forecasting-a-fly-descent), [Faster manual flight](#faster-manual-flight)
- **Energy, heat and idle:** [Live feed and idle cost](#live-feed-and-idle-cost), [Sustained energy and thermal measurements](#sustained-energy-and-thermal-measurements), [Host GPU utilization during rides](#host-gpu-utilization-during-rides), [Diagnosing skipped animation frames](#diagnosing-skipped-animation-frames), [Sustained GPU workload](#sustained-gpu-workload), [Isolating GPU costs during sustained street movement](#isolating-gpu-costs-during-sustained-street-movement), [Primary raster cost and progressive pedestrian geometry](#primary-raster-cost-and-progressive-pedestrian-geometry), [Street GPU cost and distance-based survey shading](#street-gpu-cost-and-distance-based-survey-shading), [Idle cost of packaged scenes](#idle-cost-of-packaged-scenes), [Street replay at comparable GPU clock states](#street-replay-at-comparable-gpu-clock-states)
- **History**, about drawing with survey photographs and an earlier trial of WebGPU, both gone: [Survey visibility during movement](#survey-visibility-during-movement), [WebGPU survey culling](#webgpu-survey-culling), [Batched survey visibility](#batched-survey-visibility), [Survey plane order during camera motion](#survey-plane-order-during-camera-motion), [Compact survey shading](#compact-survey-shading), [WebGPU detail streaming and stable survey indices](#webgpu-detail-streaming-and-stable-survey-indices), [WebGL survey detail without index rewrites](#webgl-survey-detail-without-index-rewrites), [Reserving WebGPU draws while requests are in flight](#reserving-webgpu-draws-while-requests-are-in-flight), [Reusing WebGPU visibility across moving frames](#reusing-webgpu-visibility-across-moving-frames), [Captured ride cameras and visibility costs](#captured-ride-cameras-and-visibility-costs), [Throttled 3D handoff costs](#throttled-3d-handoff-costs), [Flat survey normal experiment](#flat-survey-normal-experiment), [WebGPU survey texture filtering](#webgpu-survey-texture-filtering), [Irregular WebGPU detail pages](#irregular-webgpu-detail-pages), [Hardware filtering for WebGPU page generation](#hardware-filtering-for-webgpu-page-generation), [Mixed-width WebGPU survey indices](#mixed-width-webgpu-survey-indices), [Sharing detail corners across hard edges](#sharing-detail-corners-across-hard-edges), [Indexed detail in the city renderer](#indexed-detail-in-the-city-renderer), [Indexed detail worker workspace](#indexed-detail-worker-workspace), [Reusing WebGPU geometry storage across detail pages](#reusing-webgpu-geometry-storage-across-detail-pages), [Streaming detail across moving WebGPU views](#streaming-detail-across-moving-webgpu-views), [Triangle-at-a-time position decoding](#triangle-at-a-time-position-decoding)

## Which tool answers which question

| Question | Command |
| --- | --- |
| Does my version look different, and does it cost more? | `node tools/compare.js main . --views street,rooftop` |
| Do all shaders link, by day, at dusk, at night and in snow? | `node tools/link-check.js` |
| Which shader costs what, and does one call a function that slows it down? | `node tools/shader-scope.js . main --views rooftop,street --time` |
| Which system costs what: draws, triangles, memory, script? | `node tools/scene-cost.js` |
| Which triangles reach no pixel, and what do they cost? | `node tools/hidden-work.js --views street,rooftop` |
| Is anything missing that houses should not hide? | `node tools/hidden-check.js --at 245,420 --at 460,740` |
| Which frames arrive late during a visit, and why? | `node tools/long-frames.js` |
| What does a first visitor on a slow link wait for? | `node tools/first-visit.js <build> <other build>` with folders from `node build-pages.js` |
| Is the city the same whenever its late parts arrive? | `node tools/late-check.js`, with `--only=roofs --view=rooftop` for one part and one place |
| May it be released? | `npm run perf:gate` |

`tools/compare.js` takes two versions, each a folder with a checkout or anything git knows, and never uses a development server. It makes a production build of both with a handle for the tool, which exists only in these temporary builds. A build takes about 20 MB, because the city data comes from `public/` or straight from git. The head of the file lists the flags.

- Both pages wait until no request is open and the counts of tiles, geometries, textures and programs have stood still for two seconds. Then the tool sets the clock, the second of the recording and the places of cars, cyclists and walkers, and lets both draw the same 90 frames. A version compared with itself gives the same picture, apart from a few pixels now and then.
- The timer queries of the graphics card gave contradictory numbers whenever the load of the machine changed. So the tool draws 40 times within one frame, then waits for the card once, and takes turns between the versions. `draw` is the city image with nothing reused from the last one. `frame` is a whole frame of the app while the camera turns, script included.
- The card also changes its speed: on 24 December the same view of the same version took 3.5 ms in one run and 4.2 in the next, and once two pages of one version stayed 14 % apart. So both versions are opened three times, in changing order, and only neighbouring readings are compared, as a ratio. The figure after ± is the larger of the disagreement between the three and the uncertainty of the middle. Do not compare milliseconds of different runs.
- Time on a quiet machine only.
- Both tools need a real graphics card and were tried on a Mac only. In Chrome's software renderer two of the three visits of the link check did not come to rest within a minute. The offline tests need neither and run anywhere. They check that `main.js` still has the names the handle uses.

## Release timing confirmation

The release runs each power, trackpad, ride and sustained street profile
once. A GPU frame timing above target logs a warning. Any GPU miss or
a CPU miss of at most 15% triggers four more runs of that profile in
this order.

1. Deployed source
2. Candidate
3. Deployed source
4. Candidate

The initial result counts. For each GPU frame timer in a replayed profile
and each CPU metric that triggered confirmation, the release fails if
the median of three candidate readings exceeds the slower of the two
controls by both 10% and 0.25 ms. Absolute GPU frame targets alone never
block publication. A profile passing on its first run skips the control
unless explicitly requested with `--compare`.

Each CPU median must still meet its original ceiling. Any individual
candidate CPU timing more than 15% above budget fails the profile.

Only pan median CPU/GPU, trackpad CPU p95/p99 and GPU median/p95, and
ride and street CPU/GPU p95 qualify. Missing samples, different routes,
stalls, dropped-frame limits, resolution, input delay, memory, asset
budgets, idle cost and all mobile checks keep their single-run rules.
A hard failure in either build aborts confirmation.

The control is a temporary Vite production build of the source commit
named by the fetched Pages deployment. Both versions use the current
test driver, the same installed dependencies and a fresh Chrome process
per run. A changed lockfile or an unidentifiable control stops comparison.
No browser requests go to the deployed site for this test. Each profile
prints the compared samples, median and limit. Keep the release log.
The trackpad CSV and JSON files hold the last replay.

Run `node tests/release-timing.test.js` to test the decision logic.
After `npm run build`, use `node tools/release-profile.js day --compare` to
force the comparison even on a passing first run. Standalone commands
such as `node tools/ride-profile.js --gate --day` still use one run.

## What fails the run

- The gesture driver sends 13 bursts of 90 wheel events each, with a pause after each burst. It crosses the 3D boundary four times. Each burst needs 78 submitted frames or more, a 60 FPS target, continued motion through pinches and an adequate number of input samples. Frame gaps come from actual submissions matched to the animation clock. The initial idle interval is excluded.
- [Gesture budgets](perf-budget.js) include maximum frame gap, number of gaps above 25 ms, worst burst p95 input age, p95 time from event handler to submission, p95 and p99 CPU, median and p95 GPU, minimum pixel width, peak texture and geometry counts, retained heap and backing storage after forced GC, total requested bytes and repeated bytes. The browser's event timestamp includes time spent waiting for delivery. Neither metric includes display scanout.
- [Idle budgets](tools/power-check.js) cover the first rendered frame, idle cadence and CPU/GPU milliseconds per second, plus first-frame latency and throughput on wake. The idle test uses a 1440 × 900 viewport at 1.5×. The gesture test uses 1512 × 945 at 2×.
- A shader change makes the first run of each profile compile GPU pipelines from scratch. macOS keeps them afterwards. Both the old and new builds stall for 300 to 470 ms in a cold night ride, so run the profiles once before the gate after changing shaders.
- The throttled first street frame may take 33 ms. The dated sky adds about 2.5 ms at 4× slowdown.
- The GPU timer covers the WebGL city context. It excludes the separate MapLibre context, compositor and Canvas overlay. Heap counters exclude GPU allocations. Requested bytes use response Content-Length and can include cache hits or omit responses without a length. They are a reproducible proxy for asset demand on Vite preview, not a network bill.

For a failed run inspect `/tmp/trackpad-desktop.json` and `/tmp/trackpad-desktop.csv` (or `throttled`). Run `node tools/trackpad-profile.js --stress --deep --monitor --inspect --slow debug` after a build for slow uploads and shader events. See [the original protocol](TRACKPAD.md) for the history.

## Finding an expensive pass

Run `node perf-lab.js` to build a temporary instrumented production app. Use `VIEWS=overview,street node perf-lab.js --short` for full-scene timing only. Add `--compact` for the smaller renderer. The full lab repeats its omissions in reverse order to reduce drift. The renderer hook adds CPU cost, so use the production gate to confirm a change. Individual omissions alter occlusion and overlap. Their effects cannot be added.

The early reference run at Home measured 4.05 ms GPU per frame, 2.68 ms with postprocessing bypassed, 3.69 ms with contact shading disabled and 2.31 ms without materials that use the façade atlas. At the station the corresponding times were 4.00, 3.21, 4.07 and 3.82 ms. Removing instanced draws there took the result to 3.14 ms. These are diagnostic experiments. Production keeps the artwork and lighting.

## Calls and loops in large shaders

`tools/shader-scope.js` hands the Metal text of every program to the compiler of macOS and reads its statistics, through an option of Xcode that Apple does not document. Measured on one M4, so other cards may differ:

- **A function that is not inlined** slows down the whole program. `distantRoom()` runs at night only. It crossed the limit of the compiler (cost 760, limit 744, six callers), and roofs by day took 30 % longer. The tool predicted which variants would be slow before they were timed: +30, 0 and 0 %, measured +29.6, +0.4 and +1.6 %.
- **One loop** did the same, also where it never ran: the edges of a roof in `roofing()`. Written out, rooftops went from 10.9 to 7.3 ms, the street from 8.4 to 6.4, the aerial view from 7.9 to 7.1 (quiet machine, one page, median of about 300 pairs, readings include JavaScript). Running that loop less often gained 1 %.
- **That is not a rule about loops.** Tried the same way: the 12 taps of the sun changed nothing in three views. The three coaches in `road-light.js` written out made the street 24 % slower and changed nothing from the air. The boats written out cost 3 % from the air. Why the loop of the roofs was dear and these are not is unknown, so time each case before you change it.
- The compiler unrolls short loops itself if their count is constant and nothing leaves them early. `break`, or a count from a uniform, keeps them. `continue` in place of `break` was not enough for bodies of 30 lines.
- Size, registers and spilled bytes explained none of this. A program that returned early with all its code left was as quick as one without the code.

The tool says what to look at, not how many milliseconds it costs. `--time` turns one program off at a time for that. On a busy machine its ratios were good to about 3 %.

## First pan after opening the map

Run `node tools/cold-pan.js` against the public site or `HSL_PAN_BUILD=dist-pages node tools/cold-pan.js --slow` after a Pages build. An explicit URL may also be supplied. The tool opens the default view and Kumpula in separate Chrome contexts and repeats each visit with the same caches. It uses ordinary app traffic. A cold context clears site storage but Chrome may retain driver or shader caches. The optional slow preset applies 4× CPU throttling only.

Each run sends four continuous wheel gestures at 13 ms intervals. Chrome can coalesce them. The output separates startup, gesture and settling intervals, including a 100 ms tail in the gesture. Times are milliseconds. `late` counts browser animation intervals over 25 ms during the gestures. `input95` covers dispatch to an event listener and includes CDP scheduling. Neither measures physical screen presentation. `slowLinkMs` sums observed calls to WebGL program diagnostics taking over 2 ms. `tileLinkMs` is the subset for terrain, streets, surveyed buildings and generated walls. These CPU waits can include work already queued on the GPU. The tool makes no additional driver queries.

Use `HSL_PAN_BUILD=dist-pages node tools/cold-pan.js --opening` to begin the first gesture 70 ms after dispatching the station tile to a worker. The test follows all eight transferred bitmaps into WebGL by identity. `stationTrace` separates dispatch, return of the decoded tile and each transfer. `stageMs` runs from the worker reply until the station joins the scene, including waits for shader compilation and GPU upload slots. The total station time also includes network and worker time. After building Pages, `npm run test:opening-pan` checks that all eight sheets transferred in order and the station joined the scene within 1.2 seconds of its worker reply. Append `-- --slow` for the CPU-throttled run. The `--station` option keeps the usual one-second delay and skips Kumpula.

Use `--sample` for a separate diagnostic run. It aligns Chrome CPU samples to the navigation clock and prints the most frequent sampled stacks during long frames. Profiling adds overhead. Inspect the script, texture and program records alongside those samples before attributing a stall to network activity.

## Switching between night and day

Run `node tools/long-frames.js --night --cold --scenes=open,high,day,night --gate=50`, and once more with `street` for `high`, with `--phone`, and without `--night` for the way from day to night (`--scenes=open,rest,night,day`). `--gate` also counts the opening, so read the lines of the last two scenes. `--cold` alters each shader, because a new browser profile alone still finds what macOS compiled earlier.

A dusk needs a second set of programs. Handing all of them to the driver at once and then asking about any one stopped the map for 2.4 s. The switch therefore dissolves from one picture to the other on screen unless that set exists already. Before that, `light-change.js` builds what only the day needs, one pipeline at a time, and `city-light.js` solves the light of the day while it is still night. A live or dialled dusk keeps the settled programs until the other set is ready.

## Repeated zoom experiment

The initial 13-burst trace requested 77.55 MB including 28.47 MB of repeat responses. A short hold on existing nearby photos and roof pages brought demand to 66.18 MB. Keeping all in-flight city builds inside the eviction radius reached 52.88 MB but raised retained backing storage from 171 to 208 MiB, so that variant was discarded. Deferring the start of distant tile builds during brief scale reversals brought demand to 47.26 MB including 1.03 MB of repeats and returned backing storage to 171 MiB. The hold expires after 2.8 seconds. Foreground builds continue and long gestures can still stream.

The fleet transfer test re-expands indexed triangles and checks the original attributes bit for bit. All tiers together use 12.14 MB of geometry instead of 24.00 MB. The tree test counts submitted vertices at eight positions, from 988,384 to 253,654. Those are local resource reductions. Home panning remained at 60 FPS and GPU demand fluctuated across runs.

## Street geometry

To attribute individual slow frames, run `node tools/trackpad-profile.js --stress --deep --monitor --slow --hot stacks` after building. This correlates CDP CPU samples with the actual callback start and end. Use it for attribution only, since sampling itself has a cost.

On the first pinch the reference trace spent 34 ms of a 53 ms frame scanning 147,702 lane vertices for bounds. Worker-generated bounds removed that stack. The station paint fixture went from 134,784 to 82,368 geometry bytes. [The test](tests/tile-bounds.test.js) re-expands the mesh, compares every float bit and verifies the bounding sphere against Three for both index widths. Throttled runs with stack sampling went from five long frames in the initial pan and pinch to one, with 150 MiB of backing storage at the end. Warm street profiles still include pedestrian steering, uploads and WebGL program setup.

The background texture experiment moved region, low map and sky image decode to the existing worker. With 4× CPU slowdown the largest startup texture call in one instrumented run fell from 42.7 to 16.7 ms. Program setup can still stall. Alternating the full façade shader and the branch that skips fully faded effects saved 0.20 ms at Home by night and 0.17 ms by day. Dense regional overlay work changed only modestly, from 0.703 to 0.662 ms per frame on average.

## Release verification

The first road release attempt stopped on a 133 ms display gap. The previous submitted frame used 1.5 ms of JS and 9.8 ms of measured GPU time. The gap did not recur on the diagnostic run, so its specific cause is unresolved. The harness now retains long-task entries and writes both traces before failing a stalled pinch. Turning off driver diagnostics moved blocking time from the shader log to the program status query and was discarded. Inspecting all linked programs exposed three unused shader variants that failed during early warm-up. Initializing instance colours before compilation fixed those errors. Exporting a trace checks every retained linked program, including materials that have yet to draw.

## Live feed and idle cost

Run `node tools/live-profile.js` after building to compare live and recorded playback, exercise page suspension and measure Chrome main-thread task time. This diagnostic needs the public broker. It is separate from the repeatable release gate. The gate instead checks that a synthetic 1,600-report second crosses the worker boundary in 17 ordered batches, that bursts flush at 192 rows and that invalid input produces no messages.

With 1,084 vehicles before and 1,081 after, the live idle page used 105.47 then 43.44 ms of main-thread task time per second. Suppressing draws while leaving the subscription active gave 79.48 then 12.13 ms/s. The original socket delivered about 1,579 frames/s. The worker sent 1,453 accepted rows/s in 16 batches/s. These are separate real-time samples with different traffic. Worker CPU is excluded, so the difference measures renderer headroom, not whole-machine energy savings.

A short idle sample after the throttled workload measured 43 ms/s of instrumented render CPU against the 42 ms/s limit and stopped publication. A standalone sample measured 30. The gate now takes 8.5 seconds of idle samples after ten seconds of settling before running the gesture workloads. The limit is unchanged. The render timer measures less than the entire main thread.

## Surprise Ride

Run `node tools/ride-profile.js --gate` against a production build. Three fresh Chrome contexts board from the overview 3.3 seconds after the monitor appears, then change rides three seconds later. Each uses a different deterministic selection from the replay. The test samples the first 2.8 seconds after **each** key press. It checks the vehicle ID change, attached camera, street distance, full render width, at least 162 frames, GPU coverage and browser errors. The key-to-updated-card check runs on the animation clock and excludes display scanout. Budgets include 30 ms CPU for the boarding frame, 32 ms maximum CPU, two gaps above 25 ms at most, a 34 ms maximum gap and 9/10 ms p95 CPU/GPU. Add `--inspect` separately to attribute WebGL stalls. The wrappers add overhead.

The diagnostic bus run spent 32.5 ms on the fleet and 39.2 ms on drawing during an 81 ms first frame. The tracked ride was rendering and copying a hidden portrait. Other stalls included synchronous first use of street programs and uploads of 2048 and 3072 pixel building atlases. The ride now skips the hidden draw, warms programs for the city output colour space, stages the environment probe after the cut and transfers large building textures in strips while preserving the previous level of detail. Use `node tools/surprise-check.js` for desktop and mobile look-around, recenter, unlock and exit controls.

## Portrait street geometry and pedestrian animation

Run `node tests/survey-view.test.js` on the municipal fixture. The renderer tests padded bounds in 32-triangle blocks. It skips interior gaps of at least 1,536 retained triangles, drawing the visible ranges in source order without rebuilding the index buffer. Bounds cost 24 bytes per block, about 0.56 extra bytes per source triangle on full blocks compared with the original 128-triangle blocks.

| Portrait camera distance | Original triangles | Smaller blocks | Interior gaps skipped | Extra draws |
| --- | ---: | ---: | ---: | ---: |
| 1,370 m | 221,121 | 212,288 | 116,064 | 21 |
| 400 m | 176,013 | 146,087 | 59,559 | 22 |
| 60 m | 129,637 | 97,983 | 22,111 | 18 |
| 10 m | 110,210 | 78,559 | 17,983 | 13 |

The test checks each rejected triangle against the camera frustum, including indexed page replacements. Both portrait street views must submit less than 12% of the candidate triangles. Each test camera allows at most 25 extra draws across the fixture. These counts cover the survey alone.

Run `node tests/crowd-hours.test.js` to check that offscreen walkers remain available to traffic, skip leg poses outside both views and receive valid poses when visible in a reflection. The walking and station tests check foot placement and separation.

The throttled production trace before skipping interior gaps recorded 7.4 ms CPU p95 and 4.785 ms GPU p95 with one 33.3 ms interval. A same-session control built from ecdfdc4 recorded 7.9 and 4.562 ms respectively. Both exceeded the 4.5 ms GPU limit. The reduced geometry count is reproducible. These traces do not establish an overall frame-time gain. An experiment to skip more municipal shader samples reached 4.93 ms GPU p95 and was removed. Idle crowd preparation also failed to consistently reduce the first pinch spike and was removed.

After skipping interior gaps, the throttled trackpad run recorded CPU p95 of 8.0 ms and GPU p95 of 4.497 ms. One interval lasted 33.4 ms. This passes the gate narrowly. Extra draw calls have a CPU cost. Geometry savings are most pronounced on narrow portrait screens and do not imply an equivalent gain in frame rate.

## Mobile loading during a drag

Run `node build-pages.js --loading-lab`, then `node tools/mobile-profile.js --pan` and `node tools/mobile-profile.js --constrained --pan`. The optional local build records callbacks around the station handover and any label-to-label interval of 30 ms or more. Each number runs from the named probe to the next probe in milliseconds. This includes browser scheduling between callbacks. Use `npm run build:pages` to restore the normal build without the probes. The release gate measures the normal build.

A 4× CPU trace measured 5.8 ms of street lighting at station handover and 11.2 ms on a neighboring tile. Storing flat lamp coordinates, writing shared yaw transforms and deferring an out-of-range lighting field reduced the measured station lighting work to 0.1–1.2 ms. The camera can approach from above without moving the focus, so the deferred field is checked on every frame until refreshed. The station label interval measured 29.3 ms before and 19.4 ms after at 10 Mbps, and 19.8 ms after at 4 Mbps. These individual traces include scheduling noise. A separate 48.1 ms gap during traffic startup still needs investigation. The mobile gate allows less than 36 ms across the station handover.

## Sustained street movement

After `npm run build`, run `node tools/sustained-profile.js --gate` and `node tools/sustained-profile.js --desktop --gate`. Both are part of the release gate. The first uses four reported cores and 4× CPU throttling. The second uses the desktop renderer. The camera pans back and forth at the station forecourt for one warm-up and five measured round trips (1,200 animation ticks, about 20 seconds). The recorded feed stays on the animation clock while a weekday 08:00 Helsinki wall clock drives rush-hour pedestrian density. The checks require real focus travel, the correct resolution, 60 FPS target, GPU timer coverage and bounded frame times and memory growth. They do not measure device temperature or battery drain.

The previous release 6c5cde0 with the same focus telemetry and the candidate both covered 26.07 m on the throttled route. Neither recorded a gap above 25 ms.

| Metric | Previous | Candidate |
| --- | ---: | ---: |
| Street simulation mean | 2.772 ms | 1.827 ms |
| Feed mean | 0.641 ms | 0.355 ms |
| Render submission mean | 2.423 ms | 2.797 ms |
| Total frame CPU mean | 6.462 ms | 5.582 ms |
| CPU p95 | 7.9 ms | 6.7 ms |
| GPU p95 | 2.588 ms | 2.790 ms |
| JS heap after collection | 19.89 MiB | 20.76 MiB |
| Heap growth during motion | 0.32 MiB | 0.30 MiB |

Preallocating the motion fields retains more memory per person. In separate development profiles with the evening population, sampled allocations attributed to updateCrowd fell from 99.7 to 33.5 MB and steer from 46.8 to 6.8 MB. Run `node tools/sustained-profile.js --profile` for current CPU and allocation samples. Sampling adds overhead and the harness now fixes the crowd at rush hour. Treat single-run timing differences as estimates. The replay has no live batch arrivals. Live updates invalidate the moving fleet cache, so the feed saving depends on report frequency.

## Station and window visibility experiment

Compared with the 84bead2 release run, the same rush-hour pan with indexed road and station clipping and reflection-aware actor updates passed both sustained gates. Run `node tools/sustained-profile.js --gate` and `node tools/sustained-profile.js --desktop --gate` after building.

| Profile | Mean frame CPU | CPU p95 | GPU p95 | Gaps |
| --- | --- | --- | --- | --- |
| Desktop | 2.407 → 2.289 ms | 3.0 → 2.8 ms | 5.320 → 4.957 ms | 1 → 1 |
| Four threads, 4× CPU slowdown | 5.656 → 5.358 ms | 6.9 → 7.0 ms | 3.019 → 2.999 ms | 0 → 1 |

Both profiles use desktop Chrome and the same GPU. Single runs suggest less average CPU work with no clear reduction in stalls. The station transfer grows by 69,528 bytes. The forecourt geometry test checks 58,921 omitted station triangles individually against the camera. Use `VIEWS=street node perf-lab.js --compact --short --draws` for submission counts.

## Tree visibility and buffer reuse

Run `VIEWS=street,overview node perf-lab.js --groves --compact` for twelve samples per path in alternating order. Each sample waits nine frames, measures 34 and drains GPU queries for five. "whole" draws complete distant tiles. "full" uses the shipping renderer. This is a fixed-view test with a compact profile on the host GPU, separate from the throttled motion gate.

The first version added ~1.9 MiB of backing storage at desktop resolution and moved desktop GPU medians by at most 0.04 ms in either direction. Discarded that variant. Only compact devices now filter distant tiles. They reuse the branch buffers when branches are out of range. The full grove stays available for other cameras. Fine tree selection on both profiles caches candidates within a 40 m movement allowance and still checks exact distances.

| Compact view | Whole → filtered triangles | GPU median | GPU p95 | CPU median |
| --- | --- | --- | --- | --- |
| Forecourt | 812k → 761k | 1.65 → 1.51 ms | 4.01 → 3.56 ms | 1.9 → 2.0 ms |
| Overview | 741k → 676k | 1.69 → 1.68 ms | 3.93 → 3.03 ms | 1.5 → 1.6 ms |

Timing differences near 0.1 ms can be noisy. Geometry counts depend on the replay sample. The release suite checks omitted crowns against the register, compares fine tree transforms to a full scan, and tests shared buffer contents across repeated primary and secondary camera switches.

## Regional map and 3D handoff

The regional style now supplies the layer list for both production builds. Of 2,481,685 source bytes in 26 bundled level 10–11 tiles, 1,555,126 remain (37.3% smaller). The 180-frame regional route requested six unique tiles totalling 588,282 bytes, previously 869,210. These are file sizes before transport compression. The initial city view and remote level 12–13 tiles on the deep trackpad route are unaffected. Run `node tests/regional-pack.test.js --built` after building both variants to check every geometry, ID and property for all 5,843 retained features and compare both outputs including the Pages digests. Run `node tools/pages-check.js --live --region` to check offline tile digests.

Use `node tools/trackpad-profile.js --stress --deep --monitor --atlas atlas` to collect separate MapLibre timings in Chrome. Add `--slow` for the constrained CPU. The opt-in timer measures from the first GL clear through the end of the animation callback in the atlas context. CPU covers the callback. Timing from a different context must not be added to the city timer as if both ran serially.

The final regional draw sometimes shares a display tick with the first city draw. Forcing a synchronous vector redraw removed that overlap, exceeded the camera CPU budget and left first-city GPU spikes of 19.29 and 19.75 ms. Rejected. Removing default canvas MSAA kept four samples on the 3D target and improved median return GPU time from 6.01 to 3.46 ms in an alternating comparison, but city GPU p95 rose from 4.42 to 5.90 ms. Removing default depth too raised median return time from 4.01 to 5.48 ms in a second comparison. Both changes were discarded.

Run `node tools/boundary-profile.js` after a production build for twelve repeated deep pinch returns. With the original rendering path, 1,444 frames included two gaps over 25 ms. Median city GPU time was 2.98 ms, median return 4.09 ms and maximum return 8.14 ms. This synthetic route has shorter regional dwell than the trackpad stress route. Its timings do not rule out larger spikes during normal navigation.

## Lossless replay and loading input

The two Pages replay assets dropped from 270,489 to 147,628 compressed bytes. The opening went from 44,119 to 27,022 bytes. The continuation went from 226,370 to 120,606 bytes. The build also omits a 1,701,975-byte archival JSON duplicate that was never fetched at startup. The source remains available to local tools.

The decoder reconstructs numeric fields from per-service differences and keeps float64 literals when scaling would change a value. The opening sample test compares 15,288 interpolated states. The Pages ride test compares all 21,146 reports and checks bus, tram and train deep links against the two hashed resources. The continuation publishes atomically, retaining cursor updates made during decode. The release gate requires completion within 6 s of first draw and a peak continuation slice under 16.7 ms.

Single before/after Chrome runs used 4× CPU slowdown, 80 ms latency and the same host GPU. Times in ms are measured from navigation. The continuation column measures network completion.

| Profile | First draw | Continuation | Station ready |
| --- | --- | --- | --- |
| 10 Mbps cold | 996 → 994 | 1752 → 1425 | 3508 → 3456 |
| 4 Mbps cold | 1928 → 1895 | 4452 → 3235 | 7689 → 7430 |
| 10 Mbps warm | 470 → 471 | 499 → 500 | 1442 → 1450 |

The measured benefit is primarily bandwidth. Cold and warm retained JS heap increased by about 0.24 and 0.31 MiB respectively in this pair. Continuation decoding and projection took six to eight slices, peaking at 3.7 ms across these loads and both touch traces. This excludes the initial header parse. Touch movement at 10 Mbps still had a 42.6 ms frame gap around 3340 ms, after the replay was ready at 1449 ms. These are emulated results, with no physical iPhone timing or thermal measurements.

## First street activation

The release of b36215c stopped before Pages on the throttled first pinch. Worst burst input p95 was 95.7 ms (90 ms limit). Street work in the first three frames below 540 m took 22.6, 19.0 and 17.3 ms. This route uses the local JSON fixture and bypasses the Pages replay codec. Chrome stack sampling located the cost in the walker scan.

Separated the scan from pose packing. Initializing fractional motion fields with floating point zeros and keeping optional route coordinates numeric helps avoid object representation changes as the first crowd starts moving. In sampled 4× CPU runs the split alone took 64.3 ms for the three frames, motion field changes took 31.2 ms and the full change took 12.9 ms. All three sampled runs ended with 30 MiB of JS heap after collection. The samples support the timing improvement. The engine's exact internal transitions were not measured.

The trackpad gate now checks the combined street work of those three frames, which can disappear from whole-run p99. Desktop has a 10 ms budget and throttled has 30 ms. To additionally exercise morning traffic, run `node tools/trackpad-profile.js --stress --deep --monitor --slow --rush --gate rush` after building. The uninstrumented rush-hour run (frame monitor only) measured 19 ms across the three frames, 57.3 ms worst burst input p95 and no gaps above 25 ms.

## Survey visibility during movement

The desktop rush-hour sampling run attributed 162 CPU samples to the survey render callback, the largest application function in that run. Each mesh now keeps a bounding box per 16 complete blocks (512 triangles). A failed group test skips the whole group. Partial groups and boundary cases use the original individual tests. The 39 raw city sheets add 22,200 bytes of typed array data for these bounds. Roads and station sections also use the shared code.

To compare with the previous implementation, export it into the project directory and run the paired benchmark.

```sh
git show 24fd480:survey-view.js > .survey-original.mjs
node tools/survey-profile.js ./.survey-original.mjs
```

All ordered draw ranges matched across 13,865 mesh visits. Median CPU time for 240 cameras per distance over 24 alternating Node runs fell from 9.79 to 2.63 ms at 30 m, 8.45 to 3.64 ms at 400 m and 6.35 to 3.65 ms at 1,370 m. This isolates visibility and excludes WebGL submission.

Both production sustained gates passed. Against the 24fd480 release run, desktop mean frame CPU moved from 2.334 to 2.286 ms and throttled from 4.181 to 4.099 ms. GPU p95 rose from 4.36 to 6.27 ms and 3.51 to 3.84 ms respectively. Both candidate runs had one gap above 25 ms. These are single runs with unchanged draw ranges. They establish a faster visibility calculation but do not establish smoother animation or a GPU improvement.

## Roof queries and allocation sampling

The street GPU lab (`VIEWS=street node perf-lab.js --draws`) measured 3.06 ms median on desktop, 2.00 ms bypassing postprocessing, 2.51 ms omitting terrain and 2.98 ms omitting instanced draws. Removing terrain changes occlusion and bypassing postprocessing also changes the render target. These are leads for further investigation. All passes remain enabled.

The desktop allocation profile attributed 17.4 MB to roof queries. Label and camera rays now reuse the previous tile key while reading the current active entry at every step. Distant rays skip the island landmark distance calculation. A local comparison matched 150,128 queries across boundaries, replacements, evictions and landmarks. The three-view browser audit found all 624 expected vehicle appearances.

Run `node tools/sustained-profile.js --desktop --profile` for the total sampled bytes including collected objects. A 1,200-tick pair on the development build measured 300.85 → 274.40 MB (250,712 → 228,665 bytes per tick). Mean CPU was 2.225 → 2.236 ms and retained JS growth 0.81 → 0.84 MiB. Both runs had zero gaps over 25 ms. Sampling estimates temporary allocation pressure and adds overhead. A separate crowd function split redistributed allocations among helpers and was discarded.

## Station staging during mobile panning

The local loading lab now reports per-sheet texture upload, synchronous preparation and the enclosing label interval. Run the two loading drag profiles above. The interval includes waiting between callbacks. Other tiles may also start streaming before the station mark.

In paired 4× CPU traces at 10 and 4 Mbps, third-sheet setup took 20.2 and 21.8 ms, and fourth-sheet setup took 17.1 and 17.6 ms. The corresponding photo uploads took 0.7–1.9 ms. On the compact eight-sheet parallel compilation path, move the façade to slot six and prepare walkers and grass in slots seven and eight. The station still appears in one piece. Other paths retain the previous order.

Third-sheet setup then took 11.2 and 10.6 ms and fourth-sheet setup took 8.4 and 8.3 ms. Fourth-sheet label intervals fell from 36.4 and 38.8 ms to 30.0 and 28.6 ms. The first sheet still needed 17–20 ms of setup. In uninstrumented runs against the prior release gate, worst drag gaps moved from 38.3 and 37.3 ms to 30.3 and 31.0 ms. These are individual runs in Chrome emulation. Earlier gaps outside station staging and physical phone performance remain open.

## Ride shader readiness

Release 5d836ba stopped before Pages on bus 611 with 30.7 ms first-frame CPU (30 ms limit), including 21.7 ms in rendering. The exact spike did not repeat under inspection. Two instrumented tram 1T runs recorded 13.1 and 10.2 ms of synchronous terminal and port terrain program diagnostics roughly 300 ms after boarding. Link this tile's detached group during survey staging, and use the city pass output colour space during initial shader compilation. The subsequent instrumented tram run had neither port call above 2 ms. It still had one late frame. A separate 3.4 ms pedestrian shadow shader wait on the bus motivated prioritizing shared instanced actors over local detail in the idle queue. These samples do not prove the cause of the original 30.7 ms spike.

## Main-thread task attribution during mobile loading

After a normal Pages build, run `node tools/mobile-profile.js --pan --tasks` for Chrome task and CPU samples. A shared performance mark aligns the main thread with district label draws. For gaps of at least 27 ms the output lists sampled stacks (function, one-based line and zero-based column) and timeline spans (event, name, column, offset and duration in ms). Nested spans overlap. The sampler adds overhead. Use uninstrumented runs for release decisions.

A 37.2 ms gap near 1.46 seconds included a 24.9 ms task. A separate CPU trace at that point sampled surround grid decoding and platform construction. The 47 platform meshes now reuse shared rows and prepare in short tasks after the grid decode. Publication of the geometry and stop elevation masks remains atomic. The platform test re-expands every triangle and compares the original attributes. Buffer size fell from 711,144 to 348,828 bytes and height queries from 25,398 to 3,548.

A separate station setup gap sampled computeVertexNormals. The tile worker now accumulates normals in the same order, transferring a 71,148-byte buffer per tile in place of building that buffer on the main thread. The release suite compares all 7,589,120 normals against Three.js across 1,280 map tiles.

Four uninstrumented 10 Mbps local touch runs had p99 label intervals of 22.4, 22.7, 23.3 and 23.0 ms and maxima of 30.0, 27.6, 36.1 and 30.9 ms. The prior release measured 24.0 and 37.9 ms respectively. The 4 Mbps candidate measured 20.4 and 28.5 ms. The release gate now requires p99 below 28 ms alongside its existing limits. These are Chrome simulations. An instrumented run still recorded a 42.8 ms interval around initial touch delivery, including idle samples, so worst-case latency remains open.

## Lossless atlas prediction

HSL3 retains the position dictionary and triangle order. For each block of 128 new texture coordinates the packer estimates a local texture grid separately for U and V. It stores a signed step count and the exact correction to the predicted Float32 word. Large corrections use a separate variable-length stream. The decoder still accepts HSL1, HSL2 and raw sheets. Run `node tests/mobile-assets.test.js` for byte comparisons, malformed payload tests and the compressed-size budget.

| Payload | HSL2 | HSL3 |
| --- | ---: | ---: |
| 39 sheets, gzip bytes | 6,322,494 | 5,351,303 |
| Eight station sheets, gzip bytes | 1,281,544 | 1,109,039 |
| Eight station sheets, inflated input bytes | 2,212,857 | 2,028,043 |
| Station request group, browser transfer bytes | 1,924,943 | 1,752,691 |

The first prototype used four bytes per correction and increased inflated station input to 2,628,249 bytes. Storing only exceptional corrections out of line avoided that cost. In 32 alternating Node iterations over the eight already inflated sheets, median decoding took about 3.36 → 3.80 ms. This measures codec work alone on the host. A separate local comparison decoded all 39 prior HSL2 sheets with the updated reader.

Compared with the previous release gate, one local Chrome drag per profile reached station readiness in 3,527 → 3,424 ms at 10 Mbps and 7,476 → 7,342 ms at 4 Mbps. Timing varies with worker scheduling. The byte savings are deterministic. The mobile gate limits station traffic to 1,770,000 bytes and survey compression to 64% of directly gzipped source geometry.

### Repeat navigation after the compression change

The release run measured 983 ms cold and 506 ms warm. Six local comparisons against the previous Pages artifact 56c6654, alternating which build went first after three pairs, measured warm draws of 401, 399, 395, 399, 388, 398 ms previously and 396, 502, 458, 401, 436, 507 ms now. This is a repeat navigation in the same tab immediately after the touch tests, with Chrome network throttling and the service worker blocked.

The profiler now prints the navigation request, HTML response, DOM and Three.js module times. In a follow-up sequence of new, previous and new, warm HTML requestStart was 114, 22 and 66 ms. The respective first draws were 492, 406 and 445 ms. From first Three.js request to draw took 264, 274 and 267 ms. The delay in these runs occurred before sending the HTML request. This does not isolate its cause or establish what happens on device. Retain the full navigation budget. Check connection contention during repeat navigation separately.

## Reload contention and first-visit caching

Use `node tools/mobile-profile.js --navigation` for the HTTP/1.1 document timing and outstanding resource list, add `--http2` for multiplexing or `--settle` for an idle comparison. Keep the end-to-end gates unchanged. Two HTTP/1.1 runs with 16 pending requests waited 101 and 50 ms to send the HTML request and drew in 481 and 433 ms. With no pending requests the wait was under 1 ms and the draw took 377 ms. HTTP/2 with 16 requests pending sent in under 1 ms and drew in 381 ms. This supports connection contention in the local busy reload. It does not prove a regression on Pages or Safari.

The HTTP/2 preview pins its temporary loopback public key in the isolated test browser. Broad certificate-error suppression had caused repeat downloads instead of cache revalidation. Multiplexed background photos can still be transferring at screenshot time. Wait for the resource records or the existing 4,650 ms deadline, then check their actual response times against that same limit.

The production service worker takes control after the initial modules and data begin loading. On the first controller change the client schedules a single cache-only pass for the deployment's hashed startup assets. The worker skips unsupported modes, misses, redirects and existing entries. This keeps the initial HTML and live traffic network-only. It does not make a full offline launch possible.

The additional release check `node tools/mobile-profile.js --http2 --worker-cache --pages-cache` emulates the observed Pages ten-minute HTTP lifetime and omits Vite's extra Origin cache variation. It verifies one server request per startup asset and offline retrieval before the first reload. This covers the renderer, entry script, stylesheet, asset manifest and seven opening files. Chrome page throttling does not reliably constrain service worker traffic. Use this test for cache coverage and the worker-blocked tests for timing comparisons. Verify the public deep link with `node tools/pages-check.js --live --region --opening`.

## Trackpad camera response

Run the two trackpad commands in `npm run perf:gate`. In the first desktop trace, the median event age at handler entry during the first deep pinch was 21.1 ms. The throttled median was 36.8 ms. These include synthetic input delivery in Chrome. The app must still cancel native Ctrl-wheel page zoom. The camera also smooths scale changes, which event-to-submission timing misses.

The monitor now sums delivered Ctrl-wheel deltas in log scale per frame. Across six deep sweeps it integrates the absolute difference between requested and rendered log scale over the frame intervals, then divides by total requested motion. This estimates the mean added delay from smoothing after delivery. Each sweep must travel 2.85 log units and finish within 0.001 of its target. Variation is the RMS change between successive log steps divided by RMS step size. Lower values mean more even motion on this fixed 60 Hz trace.

| Chrome replay | Smoothing delay | Variation | Worst burst p95 event age through submission |
| --- | --- | --- | --- |
| Desktop | 10.008 → 7.013 ms | 0.302 → 0.267 | 36.1 → 36.1 ms |
| Four cores, 4× slowdown | 10.007 → 7.013 ms | 0.302 → 0.258 | 55.6 → 55.3 ms |

Both builds had zero held frames during the middle of the sweeps and 16.8 ms maximum frame gaps. The new filter drains older motion faster while preserving the first response. The gate caps smoothing delay at 8.5 ms and variation at 0.44, with separate reversal tests at 60 and 120 Hz. These single runs cover desktop Ctrl-wheel input. Native WebKit gestures and touch pinch use separate paths. No display or hardware sampling delay is measured.

## Desktop canvas multisampling

The desktop renderer rasterizes geometry with four samples into the scene target. Its last draw covers the entire canvas with one triangle. Keep that canvas single-sampled. Vehicle cards and the reduced-quality mode still need coverage at edges, so they now resolve their own geometry before an exact texel copy. Devices initially selected for compact rendering continue to draw directly. A desktop classified as integrated after context creation retains a multisampled scene target and now pays for a copy. That case needs separate hardware measurements.

Run `VIEWS=street,overview node perf-lab.js --passes` on desktop. The lab compares RGBA readbacks from the same composition shader on single-sampled and four-sample targets. All bytes matched at 1766 × 1103 in both scenes. It then repeats one stage eight extra times with the normal scene still running. In the street test, total median GPU time was 3.15 ms without extra work, 3.54 with repeated gather, 4.41 with repeated blur pairs, 7.44 with repeated multisampled composition and 3.77 with repeated single-sample composition. These are offscreen workloads. Driver batching, target changes and resolves make them estimates. Separate timer queries inside a frame produced inconsistent totals and were discarded.

Run `VIEWS=street node perf-lab.js --canvas-pair` to alternate canvas settings on the same build with scene samples fixed. Four Chrome sessions ran in on/off/off/on order. Compare matching scene complexity because the surrounding streamed geometry varied even after the eight central sheets arrived.

| Calls | Approximate triangles | GPU median on → off | GPU p95 on → off |
| --- | --- | --- | --- |
| 259 | 1.415 million | 3.51 → 2.85 ms | 5.86 → 4.45 ms |
| 139 | 875 thousand | 3.54 → 3.20 ms | 5.02 → 7.08 ms |

These runs support lower median GPU cost. Tail latency varied. The production replay with 13 gesture bursts had 2.874 ms median GPU time, 5.359 ms p95 and no gaps above 25 ms. The release suite now runs `node tools/canvas-check.js` to check a diagonal test shape in both portrait and reduced-quality views at two sizes. The compact path must retain its direct draw and the desktop must preserve partially covered edges.

## Forecourt reflections

The first canvas release attempt stopped on 7.01 ms desktop GPU p95 against the 7 ms sustained limit. Run `node tools/sustained-profile.js --desktop --passes` after a production build to group GPU samples by additional viewports. Bits 1 and 4 indicate desktop and compact reflection sizes, 2 and 8 indicate the corresponding sun targets. This identifies target dimensions only. A harbour capture can use the same size as glazing. The diagnostic wraps WebGL calls and runs separately from the gate.

An initial trace measured 7.231 ms p95 on 1,059 frames with a 640 × 384 pass and 6.195 on 130 without it. A further ten frames included a shadow update. The mirror had been drawing all pedestrians visible in the forward camera. Each of three batches now ends at its last potentially reflected instance. The upload still includes the whole main view. The camera restores the original counts after the mirror pass.

Two instrumented runs measured 505,697 → 396,927 mean indexed instance triangles in reflection-sized passes over 1,069 and 1,070 frames. GPU p95 in reflection-only frames was 5.752 → 5.923 ms, and in frames without extra passes 4.944 → 5.708 ms. The geometry reduction is measurable, with no established GPU timing gain for this change in isolation. The crowd tests cover an empty mirror, a partial view and full overlap, including unchanged buffer versions on restoration.

## Repeated travel and regional terrain storage

Run `node tools/travel-profile.js` after the normal build. Add `--compact` for a 390 × 844 touch viewport at 3× density, or `--pages` to test the Pages build after `npm run build:pages`. This diagnostic needs access to regional map data. It uses the search UI for three trips from the station forecourt through Tapiola and the airport and back. Each return must load all eight central sheets again. After forced collection it reports main-thread heap, backing storage in MiB and live city WebGL object counts via weak references. The counts exclude other contexts, GPU bytes and device memory. Later station returns must stay within 3 MiB of the first return's heap and 6 MiB of backing storage.

A browser heap snapshot identified the full elevation grid as the largest retained buffer. The regional worker now packs 8 × 8 blocks in signed decimetres using just the minimum on flat blocks, byte deltas on moderate slopes and full signed values on steep slopes. The initial Pages crop and worker failure fallback stay dense. No terrain assets change. The release suite compares all 7,398,753 heights, 100,000 interpolated positions including clamped edges, and the 20 regional grids. The packed buffer budget is 6,600,000 bytes. Measured size fell from 14,797,506 to 6,570,190 bytes.

| Normal desktop build, backing storage after GC | Before (MiB) | Packed (MiB) |
| --- | ---: | ---: |
| Initial station | 120.19 | 112.34 |
| First Tapiola | 103.73 | 95.88 |
| First airport | 106.97 | 99.13 |
| Station after three trips | 165.61 | 157.77 |

The non-Pages build starts on the full grid. On Pages the saving applies after expanding beyond the initial crop. In a local Node comparison, packing took about 23 ms and briefly held the extra 6.57 MB in the worker. Median times for 250,000 aligned lookups were 2.92 → 3.28 ms and fractional lookups 3.36 → 5.01 ms. These test repeated positions in one tile. No claim of faster height calculation or lower peak worker memory. Station textures went from 105 to 107 across the three desktop returns, so this short run cannot establish a long-term plateau.

The compact Pages build began at 90.41 MiB of backing storage with no regional grid request. Subsequent station returns measured 118.59, 118.65 and 118.65 MiB. The browser received one successful full-grid response over all three trips. The diagnostic resolves hashed paths from the Pages asset manifest and counts successful browser responses including cache hits. It cannot infer network transfer bytes from response counts.

## Repeated trips and façade memory

Run `node tools/travel-profile.js --long --inspect` after a production build for ten round trips. Inspection records texture allocations and shader signatures and can affect timing. Before releasing the façade pixels, desktop Chrome returned to the station with 107 textures, 69 programs and 157.77 MiB of backing storage on trips three through ten. This checks for continued growth along this route only.

After `npm run build:pages`, run `node tools/travel-profile.js --pages --compact`. Opening station backing storage fell from 90.41 to 84.41 MiB and the last return from 117.30 to 111.30 MiB. The worker path releases 6,290,064 decoded bytes after upload and holds a 683,464-byte compressed Blob for recovery. The fallback loader keeps the pixels. These counters exclude GPU storage and do not establish peak or total process savings.

The façade atlas is gone. Walls are laid out in workers and drawn from six texels each, so the figures above describe earlier releases. `node tools/canvas-check.js` still checks stop sign uploads and offline recovery after forced WebGL context loss.

## First two ride frames

Run `node tools/ride-profile.js --passes --inspect` to build a temporary instrumented app and time the first two frames of each ride. Each seed starts a fresh page and boards twice. The four timing objects are in frame order. The city entry measures CPU time in renderCity, including driver calls. WebGL inspection reports individual calls over 2 ms and adds overhead. Use the normal uninstrumented production build for the release gate.

In the initial trace, bus 611 and tram 1T spent 2.7 and 2.1 ms in pedestrian shadow program diagnostics. Resolve the uniforms in idle time after the worker delivers the crowd meshes. Neither call exceeded 2 ms in two candidate traces. First-frame CPU on the bus was 18.7 → 14.8 and 15.7 ms, on the tram 24.4 → 21.5 and 21.4 ms. Train I went from 11.0 to 12.7 ms in the final pair. The initial trace had no gaps over 25 ms and each candidate had one on the tram. These small samples support reducing a particular shader wait. They do not demonstrate fewer missed frames overall.

Daylight now skips writing the hidden glow buffer and sampling terrain for distant bulbs. The lamp rebuild still took about 3 ms on the bus. Splitting its packing loop by tile did not help and was discarded. Run `node tests/street-irradiance.test.js` to check glow restoration and identical hardware transforms across lighting changes.

The first release gate for d49843c stopped at a 550 ms gap on bus 611 with consecutive render times of 535.2 and 411.5 ms. A subsequent inspected run had a 516.6 ms gap on tram 1T despite a maximum measured frame CPU of 29.7 ms. The precise cause remains unknown. The ride gate and inspection mode now print Chrome long animation frame events including script and blocking durations before checking budgets.

In a subsequent instrumented comparison of 13d31d8 and d49843c, first-frame CPU was 21.0 → 16.9 ms on bus 611, 23.8 → 18.6 ms on tram 1T and 13.8 → 11.7 ms on train I. Both builds had two late frames in six rides. Three consecutive full ride gates on the candidate then passed with two late frames total in 18 rides, both on tram 1T. No budgets were adjusted. These samples cannot rule out a rare prolonged stall.

## Empty vehicle batches

The 6281ddf gate stopped on a desktop pinch with 74 submitted frames. Two 133 ms gaps occurred during pinch and re-entry. No single cause was established. A subsequent throttled trace spent 16.1 ms in a program check during pinch. Separate traces caught vehicle shader checks during re-entry, though their timing varied.

Run `node tools/trackpad-profile.js --stress --deep --monitor --inspect programs`. In `/tmp/trackpad-programs.json`, uploads records every getProgramInfoLog call. Item 3 is duration in ms and item 6 contains shader snippets and defines from source and attachment calls. The probe uses weak keys and adds no GL queries. Inspection adds CPU overhead.

Six CABIN, CARRIAGE and GLAZING checks at startup took 54.1 ms combined on desktop. Previously the empty batches could draw during asynchronous compilation and compile against a different output colour space. Keep the opaque shells until the cabin and glazing programs link against the city target. Combined diagnostics took 2.6 ms on desktop and 5.2 ms with 4× CPU slowdown after the change. These figures measure synchronous waits, not total driver work or page load. Also warm the shared pedestrian body program with the shadow program. Both instrumented gesture runs had zero late frames on pinch and re-entry. Desktop and compact seat checks and the missing-lightmap driver fallback passed.

## Street lamp transforms

Two indexed templates share a shader. A pole needs only its ground position and a horizontal rotation. Dynamic hardware buffers total 240,000 bytes for the two 6,000-pole capacities, down from 1,824,000 for 24,000 box transforms and colours. Both templates can accommodate the entire selection, avoiding partial fixtures at the old part limit. The night glow and light field remain separate.

In `VIEWS=street,overview node perf-lab.js --draws --short`, the forecourt submitted 290 nearby and 522 distant poles. Both versions drew 29,928 triangles per pass. The update ranges for a rebuild total 16,240 bytes instead of 189,544, at the cost of one additional draw per pass. A synthetic Chrome comparison of 2,603 input points, alternating the centre by 100 m and averaging 500 rebuilds after 100 warmups, measured 0.101 → 0.034 ms. This isolated fixture uses flat terrain. Lamp time on the first bus frame remained about 3 ms. Street GPU median moved from 2.98 to 3.89 ms on dissimilar workloads (259 versus 140 calls, with different reflection work). Overview measured 2.73 → 2.68 ms. No overall GPU improvement is established.

Eight isolated 1000 × 700 day and night image comparisons differed at up to 419 pixels per image with GPU rotation and precomputed face colours. The release gate checks geometry, colour, buffer capacity, update ranges, near and far selection, and switching lighting. `node tools/lamp-check.js` disables and restores the actual lamp field in four views. A test-only Vite plugin allows draws at a frozen simulation timestamp. Without it the frame limiter prevented both screenshots from updating. The custom Kirjatalo facade now samples street light on its exterior, fading into the arcade.

Frozen lighting tests also bypass the parked aerial snapshot so the same cached skyline cannot serve both halves of a comparison. The production renderer keeps its normal cadence and cache. The desktop, compact and waterline window checks all passed with nine comparisons. The lamp test passed on bus, tram, bookshop and junction views.

## Stop uploads on boarding

The earlier surprise ride command used a light query that the app reads only for direct ride links. The fresh browser context defaulted to night. This corrects the lighting assumption for the earlier boarding traces. The release gate now sets and checks the saved preference on fresh pages for both night and day. The frame CSV appends rideFrame to identify the actual camera cut. The previous time window could include a frame of the outgoing ride on second boardings.

Run `node tools/ride-profile.js --passes --inspect` and add `--day` for daylight. The diagnostic build records up to 32 slow draw submissions (at least 0.25 ms) on each first frame. Inspection also records texture and buffer uploads during the first 60 ms from keydown. The first tram stop draw took 4.6 ms and included the 1024 × 1536 district map and two 1024 × 1024 sheets. Prime the map in its existing upload slot when the overview has prepared the stops. Publish the timetable sheet after painting, avoiding its initial blank upload. Only update populated stop instances. The stop draw took 1.1 ms in the next trace. A one-time desktop idle solve of the pending night field reduced the first tram lighting update from 3.3 to 1.3 ms in a subsequent pair. The compact profile retains deferred lighting.

Two night runs each on d36f6a2 and the candidate without draw instrumentation measured 19.2 and 17.8 → 12.7 and 13.8 ms of first-frame CPU for tram 1T. Both baseline tram boardings had a 33.3 ms gap. The candidate held gaps to 16.8 ms across the 12 night rides and six additional day rides. These comparisons used the original timing window. The tram was the first ride on a fresh page each time. This sample does not rule out rarer stalls.

## Close-up asset lookup and bookshop loading

The Pages build moves 1,686 close-up asset hashes to a 30,820-byte content-addressed pack. The initial JS table drops from 55,446 to 23,185 gzip bytes. The first detailed block requests the shared pack alongside its directory. A failed request can retry. The opening profile rejects a pack download during normal mobile startup.

In one local Chrome replay pair at 10 Mbps, cold first draw was 1,006 → 972 ms, cold station readiness 3,309 → 3,282 ms and warm first draw 450 → 497 ms. This establishes a transfer saving. Timing changes are too small and mixed to infer a general startup speedup. At 4 Mbps the candidate drew at 1,832 ms and reached station readiness at 7,048 ms.

Run node tools/detail-pages-check.js after the Pages build. In a desktop Chrome direct visit to Kirjatalo at 80 ms latency and 3.5 MB/s, the shop print previously downloaded from 6,552 to 8,136 ms. Splitting the table alone gave 6,888 to 8,409 ms. Starting the print alongside the building yielded 4,229 to 5,883 ms with the bitmap uploaded at 6,840 ms. The building photo itself finished at 6,692 ms versus 6,418 ms originally. The test checks the actual worker bitmap at upload, one request per resource and overlapping downloads. These times describe this link and network profile only.

## Pedestrian terrain sampling and garbage collection

Walking surfaces now reuse the four terrain vertices under the one-metre footprint. Both halves of the diagonal still interpolate independently. Edges and the island bridges retain the five individual probes. The terrain tests check packed and dense heights, slopes on both axes, bridge decks and approaches. Steering uses squared distances for rejection and takes square roots only when needed. The release runs the gait, separation and station-flow checks.

After a production build, run `node tools/sustained-profile.js --gc` with and without `--desktop`. The trace covers the five measured round trips between forced collections. It totals renderer main-thread MinorGC and MajorGC event durations and the decrease in used heap across those events. This estimates temporary allocation pressure and excludes unreclaimed objects. The release uses separate `--allocation-budget` passes with 305 MB desktop and 245 MB throttled limits so tracing does not change the normal frame-time gate.

| 1,200 ticks, baseline 88d4842 → candidate | Desktop | Four cores and 4× slowdown |
| --- | ---: | ---: |
| Reclaimed MB | 328.86 → 268.02 | 263.05 → 215.70 |
| Minor collections | 131 → 114 | 116 → 103 |
| Total minor GC ms | 32.90 → 27.33 | 73.86 → 62.98 |
| Longest minor GC ms | 0.617 → 0.555 | 1.521 → 1.308 |
| Mean street CPU ms | 0.640 → 0.594 | 1.356 → 1.295 |
| Frames over 25 ms | 1 → 1 | 0 → 0 |

No major collections occurred. The intermediate terrain change alone measured 289.66 and 236.14 MB reclaimed. Separate development desktop sampling with `--profile` estimated 308.67 → 235.50 MB in total and 62.83 → 23.88 MB attributed directly to writeCrowd. Attribution can move between functions. These single pairs support lower allocation volume. They establish neither fewer missed frames nor a device battery saving.

## Ride submission timing and night lighting

Run `node tools/ride-profile.js --tram` after building to repeat the Tram 1T → Bus 69 switch in three fresh contexts. Add `--day` for daylight or `--passes` for a temporary diagnostic build with individual draw, light accumulation and texture packing timings. The release still runs all seeds in both lighting modes. The monitor records callback delay from the rAF clock. Adding that delay and frame CPU time to the timestamp estimates when JS finished submitting the frame. It excludes GPU completion, compositing and display latency.

The release limits keydown handling to under 5 ms, first submission after the key to under 50 ms, subsequent submission intervals to 45 ms, and street work on the first frame to 8 ms on initial boarding and 5.5 ms on switching. These checks complement the existing 34 ms animation-clock gap limit. Preparing the stop sheet directly on keydown moved about 3 ms into the handler with inconsistent key-to-boarding results, so that experiment was discarded.

The stop furniture now shares a yaw-only matrix calculation and a small colour palette. A local comparison over 100 positions matched 3,146,346 matrix, colour and surface attribute values. A separate comparison matched all bytes of 100 seeded light fields. The lighting calculation now accumulates one lamp at a time and packs one row at a time in separate functions. The first field on Bus 69 took 7.6, 7.6 and 6.7 ms in the original diagnostic runs versus 0.5, 0.6 and 0.4 ms after the split. The following field was already cheap.

In three uninstrumented night repeats on d473cae with callback monitoring, first-frame CPU for Bus 69 measured 14.7, 12.5 and 12.1 ms versus 8.1, 8.5 and 8.1 ms. The corresponding tram measurements were 12.6, 14.5 and 13.1 ms versus 12.4, 11.8 and 15.2 ms. These pairs show a faster switch to the bus. They do not establish that the intermittent tram hitch is resolved.

## Background regional rendering during boarding

Run `node tools/ride-profile.js --trace` after a production build. Chrome traces the first 500 ms after each keydown. The diagnostic sums main-thread FunctionCall events from the separate overview bundle, including worker-message handlers. It also reports time inside ImplementationBase::WaitForCmd during the longest such call. Run separately from the gate because browser tracing changes timings.

In a local Chrome comparison against 67f7d98, the original hidden MapLibre view began a 24.092 ms callback 84.678 ms after boarding Tram 1T. GPU command waits consumed 20.912 ms of that call. The city's next animation callback started 12 ms after its clock timestamp. There was no animation-clock gap above 25 ms, yet JS submissions were 27.5 ms apart. On Train I, a 13.460 ms regional callback included 10.241 ms of GPU waits.

| First boarding | Total regional callback ms | Longest regional callback ms | Largest city submission interval ms |
| --- | ---: | ---: | ---: |
| Bus 611 | 10.671 → 1.542 | 1.954 → 0.316 | 20.9 → 20.6 |
| Tram 1T | 38.086 → 2.468 | 24.092 → 0.389 | 27.5 → 21.5 |
| Train I | 25.605 → 2.506 | 13.460 → 0.403 | 19.7 → 19.6 |

These single traces isolate one source of interference. Network timing, the initial city draw and compositor scheduling still vary. The hidden view now coalesces repaint requests and rechecks camera state in idle time. Approaching the regional boundary restores ordinary MapLibre scheduling. Loading code and data can continue while following a vehicle.

The release runs `node tests/overview-schedule.test.js` and `node tools/overview-ride-check.js`. The latter requires a background warmup and holds real bundled vector responses until after boarding. In the candidate six responses arrived during the ride with zero additional regional GL clears or draws. Reopening the regional view produced 161 additional draws. The separate 180-frame foreground pan still measures regional rendering under motion.

## Vehicle submissions in street reflections

The mirror now skips trailing out-of-view instances in each transit batch, including shared glazing. It uses the original instance buffers and draw order. The primary view is restored even on a failed render. Geometry tests check bounds against the worker models, including rotating tram sections. Train bounds expand with the bogie offsets and grades.

In the five-round-trip desktop street trace (`node tools/sustained-profile.js --desktop --passes`), mean indexed instanced triangles per mirror draw fell from 396,933 to 352,437 (11.2%). Those traces had 1,070 and 1,069 reflected frames. This counts only the instanced part of that pass. Separate runs had substantial timing variation even on frames without the mirror.

`node perf-lab.js --mirror-pair --short` gates eight 640 × 384 forecourt mirrors during rush-hour replay. Each compares two full draws and a trimmed draw on the same frame and checks for visible content, identical RGBA bytes and reduced geometry. The lab freezes the sky animation clock during readback because even the two original draws differed by 92–192 channel values as time advanced. With time fixed, all eight comparisons matched and each mirror went from 718,312 to 689,032 total triangles.

Omit `--short` for alternating normal animated timings without readbacks. Across ten 34-frame windows per variant, full to trimmed frame GPU median was 3.26 → 3.19 ms, p95 5.60 → 6.10 ms, CPU median 2.2 → 2.2 ms. The geometry reduction is repeatable. Frame time gains remain inconclusive.

A separate discarded experiment invalidated temporary framebuffer attachments after use. Desktop street GPU median/p95 in ms was 3.12/7.20 for control, 3.44/6.35 for multisample only, 3.16/5.79 for mirror depth only and 2.96/6.42 for both. The mixed changes did not justify adding renderer-specific framebuffer handling.

## Host cadence and mobile WebKit

The first 4bb45c5 release attempt stopped on the throttled trackpad return sweep. The first ten sweeps rendered at 60 Hz. The final three received only 42, 43 and 43 browser callbacks with intervals of 33.2 ms or longer. The target stayed at 60. A blank visible Chrome tab subsequently measured 30 Hz over 120 intervals. An independent regional trace at that cadence recorded 42 callbacks per sweep from the outset and regional GPU maxima below 2.5 ms. The mobile loading pan also failed with only 102 samples over 206 frames. These runs cannot establish 60 Hz performance.

Run `node tools/display-check.js` to check a fresh blank Chrome tab. This runs before the desktop gate. It rejects a capped host early and keeps all gesture and submission budgets unchanged. Passing the preflight does not guarantee that the host will maintain its cadence throughout the tests.

The mobile gate now tests local Playwright WebKit as well as throttled Chrome. On the rebuilt Pages bundle, WebKit measured 159/87 ms cold/warm first WebGL submission, 186/113 ms to selectable markers and 663/593 ms to station geometry. A separate local Chrome run with 4× CPU slowdown, 10 Mbps and 80 ms latency measured 998/481 ms first submission. WebKit uses an unthrottled desktop processor, local network and mobile viewport. It provides engine coverage and does not predict physical iPhone timing. First submission precedes display presentation.

## Shared Pages geometry modules

Previously the page and the cabin worker each bundled Three geometry and the vehicle builders. Pages now emits both entries from one Rollup graph. The worker imports Three core without the DOM renderer. The page retains its synchronous geometry fallback, and worker messages still transfer the same typed arrays. Standalone Vite builds continue to use a conventional worker.

The opening JavaScript graph went from 483,107 to 421,884 bytes (−12.7%) using gzip level 9 on each unique file. The baseline counts the main script, renderer, asset table and self-contained worker. The new graph includes all seven static modules, including the landmark dependency. The Pages build rejects a graph above 430,000 bytes or a worker importing the renderer. The service worker retains the static graph on first visit. The local HTTP/2 cache check verified 15 offline resources with one server request each, including the shared geometry modules and the cabin worker.

| Local mobile Chrome, 4× CPU slowdown | 3ac2971 | Shared modules, two runs |
| --- | ---: | ---: |
| 10 Mbps HTTP/2 cold draw, ms | 960 | 895, 902 |
| 10 Mbps HTTP/2 selectable markers, ms | 988 | 924, 928 |
| 10 Mbps HTTP/2 warm draw, ms | 316 | 312, 335 |
| 4 Mbps cold draw, ms | 1,824 | 1,728, 1,727 |
| 4 Mbps selectable markers, ms | 1,857 | 1,759, 1,756 |
| 4 Mbps station, ms | 7,280 | 7,243, 7,203 |

These runs used a 30 Hz host and 80 ms simulated latency. Cold startup improved in both profiles. Warm results were mixed. Local unthrottled WebKit drew at 155/83 ms cold/warm. These results cover startup only. The 60 Hz release gate still applies.

After `npm run build:pages`, run `node tests/fleet-buffers.test.js --pages` to test the emitted worker without a DOM against the source models. The comparison covers all transferred geometry attributes and indices. Use `node tools/mobile-profile.js --http2 --worker-cache --pages-cache --waterfall` for the HTTP/2 check, `node tools/mobile-profile.js --constrained` for 4 Mbps and `node tools/mobile-profile.js --webkit` for engine coverage. The six compact colour checks in `node tools/color-check.js` also passed.

## Short references in municipal geometry

HSL4 uses one byte per triangle in each of the position and UV reference streams. Three base-six digits select new data, one of the last four corners, or a longer dictionary reference. The latter uses the existing variable-length encoding in a separate stream. A small lookup expands the digits, and the worker allocates one slot per unique literal in each dictionary. Vertex positions, UVs and order are bit-exact. Older HSL1–3 packets and unpacked geometry remain readable.

| Local measurement | HSL3 | HSL4 |
| --- | ---: | ---: |
| 39 compressed sheets, bytes | 5,351,303 | 4,999,433 |
| Eight compressed station sheets, bytes | 1,109,039 | 1,029,248 |
| Station geometry after inflation, bytes | 2,028,043 | 1,714,978 |
| Temporary dictionary arrays allocated across station sheets, bytes | 1,191,420 | 667,308 |
| Station request group in Chrome, bytes | 1,752,691 | 1,673,011 |
| Station ready at 4 Mbps, two cold runs in ms | 7,243 / 7,203 | 7,046 / 7,070 |

The readiness mark fires when the tile replaces the opening mesh. The browser comparison uses a mobile Chrome viewport at 4× CPU slowdown, 80 ms latency and a 30 Hz host. The timing samples are indicative. The byte counts are deterministic. Dictionary allocation is cumulative and excludes decoded output and other worker buffers. In Node, 52 alternating measured passes after eight warmups over already inflated station sheets took a median 3.66 → 3.60 ms. A simpler digit decoder initially took 4.17 ms.

Run `node tests/mobile-assets.test.js` for all 39 exact comparisons, malformed references, older versions and size budgets. The complete set must fit below 59% of directly gzipped source geometry. Station geometry must stay below 1,040,000 bytes compressed and 1,730,000 inflated. After `npm run build:pages`, run `node tools/mobile-profile.js --constrained --waterfall` for the 1,690,000-byte station group limit and request ordering.

## Touch delivery while loading at 30 Hz

The map uses pointer capture and CSS touch-action and overscroll control. Chromium can now process a map drag without waiting for cancelable touch listeners. WebKit gesture environments and browsers missing those CSS controls retain the explicit touch guards. Synthetic cancellation checks in `tools/mobile-profile.js` cover one- and two-touch starts and moves in both engines. The Chrome mobile profile also exercises actual browser-dispatched pans and pinch and checks the page scroll and viewport scale.

In an alternating local comparison at 10 Mbps and 4× CPU slowdown on a 30 Hz host, the previous cancelable listeners were reattached for the first and fourth runs. The driver awaits each Chrome input acknowledgement before sending the next move. This test measures browser delivery and map response together. It cannot predict physical iPhone latency.

| Drag while loading | With listeners | CSS and pointer events |
| --- | ---: | ---: |
| Label position changed, run A | 88/207 | 202/205 |
| Label position changed, run B | 89/207 | 200/205 |
| Oldest event to label draw p95, ms | 104.8, 104.4 | 68.2, 69.2 |

A preliminary CSS run had only 129 input samples on 206 frames with 104.1 ms p95. The improvement varied across runs. A separate raw pointer probe got events earlier but reached the same label draw, so the app retains normal pointer events.

The final check counts a moved frame only when fresh input preceded a change of more than 0.01 CSS pixels in the projected district label. It measures from pointer capture through the label draw. At 10 and 4 Mbps respectively, 201/205 and 292/295 frames moved, with 8.0 and 5.3 ms p95 after delivery. Event creation through draw took 67.3 and 67.4 ms p95. Neither interval includes display presentation.

On a host independently confirmed to deliver 30 Hz, run `node tools/mobile-profile.js --pan-30` and repeat with `--constrained`. These separate probes require movement on over 80% of frames. The release still runs `--pan` at 60 Hz with its original limits, plus 90% movement per input sample and under 16.7 ms p95 from delivery to draw.

## Central Station material and UV storage

Run `node tools/travel-profile.js --pages --compact --inspect` after building Pages. The inspector now tracks allocations for live WebGL vertex and index buffers and uses weak references to count unique CPU source buffers still alive after collection. It reports requested buffer storage, excluding driver overhead, textures and other WebGL allocations. CPU backing storage reported by Chrome includes those source buffers, so these numbers overlap. Inspection queries GL bindings and should stay out of latency tests.

The platform and entrance fixtures contained 39 and 41 distinct pigment records respectively. Each section now keeps up to 64 exact four-float records in a vertex uniform array with a one-byte selector per vertex. Unit-corner UVs use unsigned bytes, with fractional and negative coordinates retained as floats. Single-colour parts keep just their tint until the worker fills their final selector range. CPU copies remain available for context recovery.

| Compact Chrome, three station–Tapiola–airport round trips | Before | Packed |
| --- | ---: | ---: |
| Station fixture transfer, bytes including bounds and palettes | 9,797,628 | 6,494,475 |
| Opening backing storage, MiB | 82.94 | 79.58 |
| Last station return backing storage, MiB | 111.18 | 107.82 |
| Last station return live GL buffer allocations, bytes | 57,331,045 | 53,803,703 |

The trip comparison used the packed representation before removing the worker's temporary per-part pigment arrays. An independent comparison on uneven terrain matched the original positions, normals, indices, bounds, colours and UVs exactly. Over 18 alternating Node samples after four warmups the original and final station builders took 56.0 and 54.1 ms median respectively. This is a memory improvement with no established FPS gain.

`node tests/station.test.js` checks the expanded colour and UV digest against the original fixture and caps transferred geometry at 6,550,000 bytes. After a Pages build, `node tools/color-check.js --station` draws the entrance and west tracks in daylight and at night. It first verifies that hiding the station changes pixels, then compares the packed shader against expanded Float32 attributes at the same instant. All four views matched across 778,800 channels each. Both checks run in the mobile release suite.

The separate 30 Hz drag probe remains intermittent. At 10 Mbps, two runs moved on 130/207 and 129/206 frames, below the 80% floor. On the second run, all 129 delivered moves changed the next label, with 7.5 ms p95 after delivery but 103.4 ms p95 including delivery. The driver waited a median 65.9 ms for each input acknowledgement. At 4 Mbps, 291/295 frames moved and acknowledgements took 33.3 ms median. A blank 2D canvas delivered 203 moves over 206 frames twice. Delaying hidden map and shader warmup through slow drag reversals produced one failure and one pass, so that experiment was removed. Similar variability preceded the geometry change. The probe now prints acknowledgement latency and sample counts before station arrival. The cause of the cadence shift remains open.

## Rendering quality under a browser refresh cap

On a host delivering one callback every 33.3 ms even on a blank tab, the old controller counted every active callback as late. During a loading drag in the compact viewport, the 3D canvas dropped from 480 to 386 to 343 pixels wide while the browser stayed at 30 Hz. The trace also recorded a fall from 15 to 8 touch samples per 15 frames before the first resize. This leaves the cause of the intermittent input delay unresolved.

The page now observes up to twelve animation timestamps during download. The controller also samples intervals after skipped idle draws. Six regular 32–35 ms intervals without a city draw establish a 30 Hz cap. A faster tick clears that classification. Under a confirmed cap, intervals over 42 ms still count as missed frames. The existing 25 ms threshold remains in place for an unconfirmed cap, including a renderer missing every other refresh. The requested active rate stays at 60. A warm load with too few observations can still adapt downward until the app has enough idle samples.

Run `node tests/pacing.test.js` for cold, warm, recovery, overload and high refresh simulations. On an independently confirmed 30 Hz Chrome host, add `--pan-trace` to `node tools/mobile-profile.js --pan-30` to see canvas width, input delivery and label timing every 15 frames. The 30 Hz probe checks the 480-pixel compact width throughout the drag. The 60 Hz release thresholds are unchanged.

| Compact Chrome, 4× CPU slowdown | Width in pixels | Moving frames | Event to label p95 |
| --- | --- | ---: | ---: |
| 10 Mbps before | 480 → 343 | 129/207 | 104.0 ms |
| 10 Mbps after | 480 | 201/205 | 68.4 ms |
| 10 Mbps repeat | 480 | 202/205 | 67.7 ms |
| 4 Mbps after | 480 | 292/295 | 67.5 ms |

The new controller avoided both resolution changes and kept nearly twice as many pixels at the end of the drag. This preserves detail at a higher shading cost. The observed touch improvement also occurred intermittently on the old build, so the comparison does not establish a latency fix.

## Central Station tower and cathedral material storage

The four landmark meshes share 30 distinct colours and surface selectors across 79,612 vertices. A byte per vertex plus a single 64-entry Float32 texture reduces the worker's finish payload from 1,273,792 to 80,636 bytes (93.7%). The same arrays back the scene on desktop and compact renderers. This counts typed arrays only. The driver may pad uploads and texture storage. Frame time and device memory savings remain unmeasured.

Run `node tests/fleet-buffers.test.js --pages` after the Pages build. It transfers the actual worker buffers, checks that the palette is shared and hashes the expanded Float32 data against the original vertex stream. The cap is 81,000 bytes. `node tools/color-check.js --landmarks` hides the meshes to prove visibility, then compares the packed and expanded shaders in a frozen clock-tower view. In local Chrome both day and night matched across all 778,800 channels per view. A discarded dynamically indexed uniform array changed 471 channels in the first daytime comparison, despite identical expanded data. A nearest-filtered Float32 texture with integer texel addresses passed the same test.

## Indexed street signals

The central tile worker counts the parts for 40 mapped poles, allocates the final interleaved vertices and indices, and transfers both buffers. It reuses the primitive indices and welds the repeated cylinder cap centres before placement. The renderer keeps one draw and all 12,812 triangles in order. Vertex records fell from 38,436 to 16,924. Including indices, the payload fell from 1,537,440 to 753,832 bytes. Actual vertex shader invocations depend on GPU cache reuse. Removing the main-thread copy of the builder and site data reduced opening JavaScript from 422,473 to 421,235 gzip bytes.

In 52 alternating local Node runs after eight warmups per version on the same sinusoidal terrain, median mesh generation took 2.26 ms at 85167ab and 0.60 ms with indices. A separate pair measured 1.82 and 0.52 ms. These are isolated builds in one process, excluding transfer and rendering.

`node tests/signals.test.js` checks transfer, mapped locations, braking and the original Float32 stream after expanding the index on sloped terrain. It requires at most 17,000 records and 755,000 bytes. After the Pages build, `node tools/color-check.js --signals` compares the indexed and expanded geometry in the same frozen scene. The compact Kaivokatu day and junction night views matched in every channel. Hiding the signals changed 3,107 and 447 channels respectively.

## Road mesh construction during travel

The tile worker reuses intersection records within each road strip and clipping lists at each recursion depth. It writes into growing typed buffers and compares all six Float32 bit patterns before sharing nearby vertices. The original drawing order, junction priority and terrain interpolation are preserved. The index widens before using the WebGL2 restart value.

`node tests/tile-bounds.test.js` covers both index widths and hashes the expanded road mesh of all 56 bundled tiles on a reproducible uneven grid against 7b03fc8. The central mesh retained 147,702 triangle corners and fell from 62,338 to 52,324 vertex records. All tiles combined went from 1,025,684 to 851,912 records and 29,680,308 to 25,509,780 bytes for vertices and indices. This is cumulative worker output. Only a subset is resident at once. The test caps total bytes at 25.6 million and central records at 52,500.

With the central marked strips and test terrain, 22 alternating local Node calls per version after five warmups measured median draping time of 10.30 vs 3.98 ms. A separate Node comparison included the original index conversion, used eight warmups, forced collection before timing, then ran 40 builds in each fresh process with GC tracing. In original/new/new/original order elapsed times were 524/165/159/474 ms. Minor collection counts were 78/5/5/78 and major counts 9/0/0/8. These are isolated CPU workloads. They exclude vector decoding, culling bounds, GPU upload and rendering.

## Touch input cadence control

Run `node pan-control.js` to compare serial input and a paced stream of up to four outstanding Chrome commands on a blank 2D canvas. Both use the mobile probe's viewport, device scale and 4× CPU slowdown. Add `--pan-stream` to `node tools/mobile-profile.js --pan-30 --pan-trace` for the same alternate input on the loading map. The serial release gates remain unchanged.

On the 30 Hz host, the serial canvas moved on 122/125 frames and the streamed canvas on 123/125. Their p95 handler-to-draw delays were 0.2 and 34.1 ms. The same two input patterns on the 10 Mbps map moved on 130/207 and 169/207 frames, with 7.5 and 32.7 ms p95 handler-to-label delay. The serial map failed the moving-frame floor and streamed input failed the handler budget. The blank canvas reproduces the streamed scheduling delay. It does not explain the map's missing moves. The serial map slowed near 3.1 s, before the station transition at 3.7 s. Both probes are synthetic and neither establishes physical iPhone response.

## Harbour and fleet preparation during a drag

In a 10 Mbps mobile loading trace at 4× CPU slowdown, 46 frame intervals listed harbour quad or post construction among their eight most sampled main-thread stacks. A dedicated worker now builds all 66 LOD sections using a copy of the central elevation grid, returning indexed geometry and bounds by transfer. The frame-sliced fallback remains available. The Pages opening budget includes the worker and its script is eligible for cache retention. Counted JavaScript grew from 421,234 to 425,622 gzip bytes against a 430,000 limit. This includes a new shared bounds module and the changes to the vehicle worker.

`node tests/harbor.test.js` checks transfer and the fallback. It compares all expanded geometry, centres and LOD distances with the pre-change digest, casts rays against the ferry ramp and verifies the bridges against walking heights. All 127,028 triangles remain. Geometry buffers fell from 8,002,764 to 6,613,020 bytes including indices, capped at 6,650,000. The temporary terrain copy is 761,378 bytes. These figures exclude worker runtime and temporary construction memory.

Moving harbour generation alone removed the sampled construction stacks but left the 30 Hz drag below its movement threshold. Three also scanned positions while sorting newly linked instanced models. The vehicle worker now returns exact bounding spheres before the first upload. `node tests/fleet-buffers.test.js --pages` compares them against Three on all packaged model types. The mobile probe requires the actual harbour worker to finish.

| Local Chrome drag at 30 Hz | Moving frames | p95 event to label, ms | Largest label gap, ms |
| --- | ---: | ---: | ---: |
| 61aa813, traced, 10 Mbps | 127/207 | 103.7 | 45.8 |
| Harbour change alone, traced, 10 Mbps | 126/207 | 104.7 | 49.0 |
| Both changes, traced, 10 Mbps | 201/205 | 68.0 | 41.7 |
| Both changes, untraced, 10 Mbps | 201/205 | 67.8 | 43.0 |
| Both changes, untraced, 4 Mbps | 291/295 | 67.5 | 42.6 |

Use `node tools/mobile-profile.js --pan-30 --pan-trace`, adding `--tasks` for sampling or `--constrained` for 4 Mbps. The previous intermittency makes these single comparisons insufficient to attribute all latency changes to the bounds calculation. Headless WebKit reached the first draw at 170/81 ms cold/warm and mounted the worker-built harbour at 241/151 ms. These measurements do not establish device performance or 60 Hz readiness.

The separate 10 Mbps `--pan-stream` stress probe moved on 203/204 frames. Its p95 oldest event to label interval was 61.9 ms. It still failed the 16.7 ms handler-to-label limit at 33.3 ms, close to the blank canvas measurement of 34.1 ms on this capped display. Desktop waterfront navigation rendered all three views in both lighting modes without reported shader or page errors.

## Harbour worker peak storage

The Pages build counts vertices, indices and UV ranges per harbour cell before hashing the JSON. The worker now writes directly into final typed arrays, reusing radial and ring coordinates. Local builds without counts use the same placement rules to derive them. Only sections whose UVs are exactly zero or one use byte coordinates. All other sections retain Float32 coordinates.

Run `node --expose-gc tools/harbor-profile.js --pages` after the Pages build. The probe samples Node heap plus ArrayBuffer storage at generator boundaries on the first construction and subtracts a collected baseline. The output remains live throughout construction. Timings use 15 separate runs after four warmups with GC before each timed section. Two fresh processes per version ran in original/candidate/candidate/original order against the same terrain.

| Harbour geometry | b7ef621 | Preallocated Pages version |
| --- | ---: | ---: |
| Sampled peak growth, decimal MB | 51.89, 62.45 | 10.05, 7.78 |
| Median build time, ms | 28.88, 30.19 | 9.96, 10.18 |
| Transferred buffers, bytes | 6,613,020 | 5,283,852 |
| Harbour JSON, bytes | 47,620 | 48,523 |
| Counted opening JS, gzip bytes | 425,622 | 426,162 |

These samples exclude worker startup, input decoding, terrain snapshot, rendering and driver memory. GC timing affects peaks and the probe can miss allocations between yields. A separate run reading the actual Pages file measured 9.44 MB and 10.11 ms. Local gzip of the two JSON files grew by 397 bytes.

`node tests/harbor.test.js --pages` verifies the packed asset, fallback, transfer and expanded Float32 digest, with limits of 53,000 source bytes (49,000 before the 22 piers from the vector tiles, which add 4.1 KB, 1.7 KB compressed) and 5,300,000 geometry bytes. `node tools/color-check.js --harbor` compared byte UVs with Float32 in the same frozen scene. The daytime quay and night market matched across 778,800 channels each. Hiding those details changed 512 and 204 channels. Both checks run in the mobile gate. A 10 Mbps drag at 4× CPU slowdown moved on 202/205 frames with 67.8 ms p95 event-to-label time on the capped 30 Hz host.

## Vehicle model construction

Vehicle builders now write triangle attributes directly into final buffers and reuse repeated shapes and passenger topology within a build. After building Pages, run `node tools/fleet-profile.js --pages` for fresh desktop Chrome workers on a static page. Each column gives median milliseconds across seven groups after one discarded group. Times include loading cached modules, indexing, layout and transfer. Rows within a worker are cumulative from worker creation.

| Worker and last result | 99f8f07 | Run 1 | Run 2 |
| --- | ---: | ---: | ---: |
| Exterior through opening ferry | 16.0 | 15.0 | 15.2 |
| Exterior through pedestrians | 59.2 | 51.6 | 50.9 |
| Road through bus | 47.6 | 39.9 | 39.5 |
| Road through tram | 95.7 | 72.5 | 71.3 |
| Rail through train | 82.4 | 56.1 | 56.6 |

These isolate worker latency. They exclude city contention, WebGL upload and display. Use `node --expose-gc tools/fleet-profile.js` for builder timing alone. The Pages opening JavaScript grew from 426,162 to 426,791 gzip bytes. Packed geometry remains 12,460,708 bytes. `node tests/fleet-buffers.test.js --pages` also checks the pre-change digest of the expanded model attributes and train lighting layout. Blank Chrome still measured 30 Hz during these trials, so full 60 Hz interaction checks remain pending.

## Street pan and pedestrian ground queries

On 65b1b93 a separate desktop Chrome replay of the central tile took 5.2 ms for 2,400 chase-camera decisions and 13.8 ms for 2,400 side-camera decisions including roof probes. This was small compared with the recurring street simulation cost. The sustained desktop profile instead highlighted ground sampling for pedestrians outside the view.

The renderer now checks both side planes against a vertical segment covering possible pedestrian sphere centres before sampling terrain. The full survey ranges from 0 to 118.4 m. The terrain test enforces headroom for bridge approaches. Both the main and reflecting camera have to miss before skipping a walker. The simulation still runs steering, traffic avoidance and station interactions for those walkers.

Run `node tools/crowd-profile.js --check` to compare against full sphere checks in a fresh process. The 480-frame forecourt rotation with a counter-rotating mirror every fourth frame retained all 65,909 actor updates. The SHA-256 digest of rendered instance data matched for the mirror and forward passes. Exact sphere checks fell from 80,119 to 24,924. The desktop gate requires identical results and fewer than 40% of the original checks. In separate Node timing runs with three warmups and eleven measured sweeps, median milliseconds in exact/early/early/exact order were 19.50/18.45/18.63/19.34.

A desktop development Chrome pair using `node tools/sustained-profile.js --profile --desktop` covered 1,200 pan frames each at width 971 on the 30 Hz host. Mean street CPU fell from 1.256 to 1.029 ms, mean total CPU from 3.538 to 3.296 ms and sampled allocation from 487.38 to 456.92 MB. The sum attributed to cellFooting, sampleCell and metres fell from 61.20 to 30.88 MB. Sampling adds overhead and attribution can move between functions. Both runs had 1,200 intervals above 25 ms. These are diagnostic results only. The full-resolution 60 Hz gate and physical iPhone performance remain unverified. Counted Pages opening JS grew by 112 gzip bytes to 426,903.

## Per-frame rail matching

Each feed stream now owns its alignment position and bend buffer. Train axles are sampled once per offset. Platform ranking skips distant candidates before computing exact distance. A stopped vehicle can reuse its pose only when the previous alignment left its continuity inputs unchanged, its report position and angle repeat, the time gap is recent, and the graph revision and platform list still match. Missed matches clear continuity.

Run `node tools/track-benchmark.js --check` for the release check. Against d5e1673 on the reference Mac, SHA-256 matched for 3,186 individual reports and a separate 1,200-tick replay of 80 local streams with 92,329 successful matches. The latter hashes IDs, positions, headings, tram hinges and train offsets at 60 simulated ticks per second. The tram tests also cover storage identity, rewinds, gaps, changed bearings, graph eviction, platform replacement and concurrent streams.

Run `node --expose-gc tools/track-benchmark.js` for three warmups and eleven timed runs, collecting before each. In baseline/candidate/candidate/baseline order, median milliseconds per 1,200 ticks were 24.03/16.60/16.43/23.53. Separate runs with `--trace-gc-nvp` summed V8 allocated bytes between forced collections including the closing collection. Median decimal MB were 53.15/11.13/11.13/53.15 with 33/0/0/33 minor collections across the eleven measured windows. This measures temporary JS allocation in Node 22.12, excluding browser rendering and retained memory. The isolated CPU saving averages around 0.006 ms per tick. Compact Chrome bus, tram and train checks passed in daylight and at night. Counted Pages opening JS grew by 277 gzip bytes to 427,180.

## Predicting municipal detail requests

The camera target is sampled at the tile update cadence. Two consistent movements project a free pan 0.85 s ahead or a ride 2.5 s ahead, capped at 145 m. Where the route matches direction and position, the ride prediction walks its polyline around corners. The normal ranking runs against a translated view. Predictions do not change the current ranking, decoded page count or mesh replacement policy.

One low-priority mesh and WebP pair may start after two consecutive page nominations, once current municipal page demand has settled. The next demand for that page takes the existing promise. There is no speculative bitmap decode or GPU upload. Unclaimed transfers expire after 4 s and completed pairs after 25 s, checked at tile updates. Disposal releases the slot, and a miss incurs a 10 s cooldown. Predictions skip the first five seconds, distant views, offline or hidden pages, data saver and reported slow connections. Bandwidth estimates are unavailable in some browsers. A wrong guess can still download a full pair.

Run `node tests/page-lookahead.test.js` for the deterministic mobile release check. The compact portrait camera follows a straight sweep, three recorded trams and a bus through the central tile. The test samples every 180 ms using local geometry, stub bitmap decode and a fixed delay for each pair. With zero delay both versions produced the same active page sequence and decode counts. At 540 ms delay the number of requested detail pages absent at each tick summed to 147 before and 65 after. The sweep contributed 39 → 11 and the rides 108 → 54. The trace adopted 29 predictions and requested one extra pair, 23,058 source bytes on top of 42,980,842. Source sizes exclude HTTP compression and cache hits. The gate requires at least 25 adoptions, under 55% of baseline missed samples and at most 1% extra source bytes. This isolates scheduling and cannot predict device frame rate or real transfer latency.

Counted opening JS grew from 427,180 to 428,084 gzip bytes. The local Pages build reached first draw in 195/82 ms cold/warm in Playwright WebKit. Compact Chrome bus and tram checks passed at both lighting settings. The earlier WebKit release attempt at 7a49fcd recorded a 1,007 ms cold outlier and failed the unchanged 1,000 ms budget.

## Offline municipal scene compilation

The Pages build now compiles 305 close-up municipal meshes. The compiler joins placeholder walls, bakes facade coordinates, cuts the Kirjatalo arcade, removes solid canopy walls, opens the station hall and computes all visibility boxes and global bounds. The HSD1 header stores the bookshop flag and Float64 bounds. Float32 culling boxes precede an HSL4 stream preserving every corrected vertex and UV in original triangle order. Native window and wall ranges therefore remain valid. The worker reconstructs flat normals directly from the decoded triangles. A trial storing one exact normal per triangle in transposed byte lanes added 6.66 MB compressed. Applying only the baked UV and site edits to the opening base atlas also increased its station payload from 1,029,248 to 1,078,662 bytes, so the opening atlas keeps its current encoding.

After `npm run build:pages`, run `node --expose-gc tests/packed/compiled-detail.test.js --profile`. The release test loads every hashed file through the emitted decoder with bitmap creation stubbed, compares each field and the transfer list, and checks a reference digest from 83d6da7 across 694,975 triangles. It also checks malformed files, 10 MB compressed and 14.5 MB inflated input ceilings. Run `node tools/detail-pages-check.js` with and without `--fallback` to verify the Kirjatalo shop upload in Chrome using the decoder worker or an injected mesh message failure.

| Local measurement | Original source processing | Offline compilation |
| --- | ---: | ---: |
| Geometry downloads across all pages | 14,027,736 bytes | 9,951,161 bytes |
| Geometry input after gzip expansion | 41,698,500 bytes | 14,391,327 bytes |
| Median processing time across all pages | 205.71 ms | 83.61 ms |
| Opening JS gzip bytes | 428,084 | 427,985 |

The timing comparison alternates order, discards three warmups and measures seven passes per format with explicit collection before each. It includes Node gzip expansion, Blob creation, decode, normals and bounds. It excludes network, images, GPU work and browser scheduling. Geometry totals span the whole map. Individual views fetch only their working set. Raw local builds use the source path for editing.

## Street-level wall visibility

Loading facade photos regroups triangles by material. The old visibility boxes still described the original triangle order, so camera motion could hide visible walls. Refitting both levels of boxes in place when the order changes keeps culling enabled and adds no work to frames with unchanged batches.

In the 67 Torpparinmäki driver replay, compare 13 camera positions from 51 to 52.97 seconds at 1920 × 1080 against the same view with survey culling disabled for photo walls. In the 840 × 330 wall crop starting at (130, 0), 77,904 to 106,069 pixels per sample differed by more than 45 in at least one color channel before the fix. All 13 samples had zero pixels above that threshold after the fix.

Run `node tests/native-walls.test.js` to check bounds and draw ranges across 45 pages, five texture states including restoration, and eight camera angles per state.

## WebGPU survey culling

Run `npm run test:survey-gpu` on hardware Chrome with timestamp queries. The laboratory path uploads all 39 municipal sheets and their photographs, binds a shared index buffer, and records the draw commands in a reusable WebGPU render bundle. One compute dispatch uses the existing 32-triangle survey boxes to set 20-byte indexed indirect commands. Each workgroup uses a 128-bit visibility mask. Contiguous ranges draw from the original index buffer. Fragmented ranges reserve space in a shared scratch area and copy the retained clusters in source order using bit counts. Scratch offsets can vary by scheduling, but draw order stays fixed. If a reservation exceeds the budget, the command retains the original interval between the first and last visible clusters. A page refit replaces the corresponding bounds and indices together. Production WebGL remains independent.

The check compares 1152 × 720 RGBA pixels with an uncropped reference in five fixed and 36 moving views, including an empty view, index permutation and restoration. It also checks submitted ranges, compacted index order and coverage of potentially visible clusters. Binding only the source portion forces every reservation to fall back for the interval control. The default scratch budget adds 1,445,376 bytes to the 5,780,352-byte index store. Readback is for validation and measurement only.

The following Apple Metal 3 Chrome run used 481,127 input triangles, 30 samples after six warmups and alternating order. Each timed command buffer repeats eight passes to reduce the impact of the roughly 0.066 ms timestamp granularity. Times are median GPU milliseconds per pass, including compute through the last render for the indirect paths. This compares a simple textured shader, excluding full scene shading, live vehicles, streaming, presentation and WebGL interoperability.

| View | Interval triangles | Compacted triangles | Full draw | CPU culling | GPU interval | GPU compact |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 287,017 | 259,657 | 0.238 | 0.164 | 0.180 | 0.172 |
| Approach | 174,348 | 138,156 | 0.213 | 0.090 | 0.115 | 0.106 |
| Street | 153,021 | 109,469 | 0.213 | 0.082 | 0.115 | 0.090 |
| Reverse | 176,726 | 135,926 | 0.279 | 0.106 | 0.147 | 0.131 |

Mean JS command recording in these views measured 27–35 microseconds for CPU culling and 1–2 microseconds for indirect bundles. The batch shares one frustum upload. Single-pass measurements are coarser. Only the street view improved by three timer ticks across the batch. CPU culling still used less GPU time.

## Sustained energy and thermal measurements

Run `npm run build` then `npm run profile:energy` for five minutes of the recorded bus 67 seat view. Set `PROFILE_SECONDS` between 12 and 7000 to change the run length. Use `npm run profile:energy -- --portrait` for desktop WebKit with an emulated phone viewport. The printed temporary directory contains `frames.csv` and, on macOS with Swift installed, `host.csv`. The two files share Unix millisecond timestamps.

On a physical phone, open `?ride=bus&view=seat&light=day&perf=energy` on the served build. Keep the tab visible and tap the timing button to export up to two hours of five-second windows. Record power and thermal data separately on the device and align it to `startUnixMs`. The web trace alone cannot measure temperature or wattage. No trace is uploaded. Normal `?perf` still exports individual frames.

Compare steady intervals at the same target FPS and canvas width. Separate initial loading, interrupted windows, regional mode, and the final partial window. CPU time is elapsed time inside the frame callback. The GPU timer covers the main WebGL context. Blank GPU time means at least one timer sample was missing. Mac host samples include thermal pressure and low-power mode. Battery power estimates use instantaneous pack voltage and discharge current for the whole laptop. Charging, unavailable, and invalid readings stay blank. Other running programs, brightness and battery state all affect this measurement.

On the development Mac, a 95-second Chrome run recorded 19 windows at width 1766. Four late frames occurred during the first window (maximum gap 116.7 ms) and one in the fifth (33.4 ms). The remaining windows held approximately 60 FPS. Thermal state stayed nominal. A 35-second desktop WebKit portrait run at width 480 recorded 13 late frames in the first window (503 ms maximum gap) and two more around 25 seconds (142 ms maximum). WebKit supplied no GPU timer samples. The laptop was on AC power throughout. These short checks verify the instrumentation and identify stalls. They cannot establish sustained phone temperatures or battery drain.

## Predicting road traffic at idle

For an idle aerial camera above the street simulation, a worker predicts one traffic step at a time. It uses the same road solver as the main thread and extrapolates nearby buses and trams by one tick. The display checks the predicted cars against the latest transit poses before drawing. The main thread keeps a checkpoint and takes over when the camera moves, pedestrians enter the simulation, a worker fails, or a reply is late. Close views always use current pedestrian positions. The extra code loads on demand after six seconds and respects Save-Data.

Run `node tests/traffic-ahead.test.js` to compare deterministic positions, speed, opacity, braking and final checkpoints across 360 frames with stationary transit, including moves and delayed replies. A separate case jumps a tram onto a predicted car. Real GPS trajectories can diverge from predictions between ticks.

After a production build, `node tools/power-check.js --traffic-pair` alternates synchronous fallback, worker, worker, synchronous fallback on identical desktop Chrome settings. In the spatial lookup run the four idle street costs were 7, 5, 7 and 8 main-thread ms/s. Total idle frame costs were 36, 36, 37 and 39 ms/s. Both worker runs submitted 150 steps with one initial reset. The earlier linear scan measured 7, 5, 5 and 7 street ms/s, and 36, 36, 34 and 34 overall. The spatial lookup bounds work in dense traffic. Total improvement is small relative to run-to-run variation. This measures main-thread headroom only. Worker CPU, duplicated route samples and battery costs are excluded.

## Ground page streaming

The deep trackpad replay on the reference Mac requested 8,503,680 orthophoto bytes on desktop and 8,370,044 under CPU throttling before paging. With the shared array these totals were 4,112,232 and 3,978,596, including low resolution tiles. Each run requested four distinct high pages. The replay now checks that at least four high pages arrive and rejects any request for a full sheet. The hashed-build test also requires four GPU uploads at the intended resolution and checks mip levels and page table entries on both profiles.

| Profile | GPU median / p95 (ms) | CPU p95 (ms) | Longest frame (ms) | All response bytes |
| --- | ---: | ---: | ---: | ---: |
| Desktop | 2.751 / 5.683 | 2.7 | 16.8 | 42,170,057 |
| Throttled | 2.457 / 4.388 | 6.0 | 16.8 | 30,555,680 |

High-resolution storage including mipmaps is about 22.7 MiB on desktop or 5.7 MiB on compact devices, independent of how many tile boundaries intersect the window. A previous single 4096² texture required about 85.3 MiB. Both paths also use base imagery. This estimate excludes driver overhead and decoded bitmaps. Overlapping gutters and re-encoding add about 10 MB to the complete hosted dataset. A trip covering every page can download more than the old sheets.

Four separate high samplers missed the desktop GPU gate. The shared array selects one layer per fragment. During a cold horizontal pan the first use of the West Terminal pavement shader coincided with a stall. Wait for the parallel compile before mounting that single-sheet tile, bounded at 24 animation frames. No timing threshold was raised. Run the uninstrumented trackpad gate to measure performance and use `--inspect` separately to identify synchronous program checks.

## Local terrain submission

The 76 × 76 cell grid keeps every original triangle and diagonal. Groups of 4 × 4 cells follow a Hilbert curve so the survey visibility code can skip contiguous offscreen blocks. The terrain and its reflected bank share both draw callbacks. Tile eviction detaches the shared index and UV attributes before disposing the tile's private vertex buffers.

Run `node tests/terrain-blocks.test.js` to compare 72 views against row clipping. At 1,370 m, 500 m and 40 m camera distances the original means were 89,756, 30,755 and 5,548 submitted terrain triangles. The new means were 69,521, 14,399 and 480 with 4.67, 3.04 and 1 additional draws respectively. The test checks each skipped triangle against the view frustum. These are geometry counts, not frame-rate ratios.

After a Pages build, `node tools/terrain-stream-check.js` counted nine local position uploads and a single upload each of the 69,312-byte index and 47,432-byte UV arrays on the touch route. This saves 933,952 bytes across nine tiles before accounting for new culling bounds on the CPU.

Use `node tools/ride-profile.js --tram --targets` separately from the release gate to compare GPU timer samples by auxiliary viewport. The output shows route, bit mask, sample count, median and p95 in milliseconds. Bit 1 indicates a 640 × 384 window or water reflection, bit 2 a 256 × 256 vehicle probe and bit 4 the 2048 × 2048 sun map. The monitor records the full frame. Matching target dimensions does not isolate a pass duration. In three fresh contexts Tram 1T frames with both reflections had 10.305, 3.464 and 3.492 ms p95. Frames with neither had 9.394, 3.371 and 3.803 ms p95. This variation persisted without overlapping reflections.

## The image in the resolution of the screen

On a desktop the canvas has the pixels of the screen, up to 5.2 million, and `temporal.js` fills it. A drawing has at most 1.95 million pixels, each with four samples, and is shifted by a part of a pixel. At rest the last 64 drawings are averaged in the size of the screen. A moving view is drawn with 75 % of the pixels in each direction, and the collected image follows the camera by the depth of each place. Compact devices still draw straight to the canvas.

A window of 1440 × 900 with two pixels for each CSS pixel, on the reference Mac, 25 December. The canvas had 1766 × 1103 pixels before and has 2880 × 1800 now.

| Milliseconds per drawing | Before | Now |
| --- | ---: | ---: |
| Street, at rest | 2.95 | 4.26 |
| Street, moving | 2.51 | 3.38 |
| Rooftop, at rest | 3.51 | 5.04 |
| Rooftop, moving | 2.95 | 4.08 |
| Overview from 1,800 m, at rest | 4.71 | 5.04 |
| Overview, moving | 4.20 | 5.15 |
| Overview, sweeping sideways | 1.70 | 3.24 |

Measured on 76ffd06c, 40 drawings within one frame, five times each. The figures at rest are for a drawing with all its scenery, see the next section for how seldom that is.

From 500 metres up a resting view is drawn with 71 % of the pixels in each direction, because the time is shortest there. `held < 6` in `temporal.js` decides what counts as motion.

`npm run test:temporal` compares a resting view with one drawn in all the pixels of the screen, on a scale of 255 and without the places that move by themselves. Edges are the sum of the steps between neighbouring pixels, as a share of the native ones.

| View | Mean difference | More than 32 levels away | Edges |
| --- | ---: | ---: | ---: |
| Station by day | 4.0 | 1.1 % | 91 % |
| Station at night | 3.0 | 0.7 % | 90 % |
| Overview | 5.3 | 0.8 % | 87 % |

- **Memory, calculated from the sizes and not measured.** The two collected images take 41.5 MB, the four images of the first pass about 31 MB, and each buffer of the canvas 13 MB more than before. The history used to take 4.4 MB.
- **Wires and rain** count their width in pixels. Where a drawing is smaller than the canvas they have to ask `renderer.drawnShare`, or they break into dots.
- **An earlier version** fed its own result back into the next drawing and went soft. The average at rest does not, because each drawing enters once and the weight falls with their number.
- **Two samples per pixel** instead of four saved about 10 % at rest in an early version. Nobody has judged the picture yet, so the city keeps four. Half precision in the passes saved nothing.

## A city at rest

After 42 drawings the image of a resting view is complete. From then on the scenery comes from the cache of `aerial-cache.js` and only what moves is drawn over it. The scenery is drawn anew ten times a second, and 20 times below 110 m, where a flag would be seen to step, or where water fills more than 3 % of the picture. Below 110 m with that much water nothing is kept, the waves would stutter. While a tram or bus moves its shadow or its lamps through the picture, the rectangle they can reach is drawn anew each time, and for half a second after. Above 40 % of the picture that is a whole drawing.

Under a moving thing the image keeps the street as it was, so that it is there when the thing has passed. That holds for a complete image only. Before, a parked car's shadow kept the first colours it was drawn over, often sunlit asphalt from before the houses had shadows, and showed them as a bright line round its thin rim. The rim, up to 5 % of cover, is collected like the street now.

Contact shade takes other directions in each drawing. Its share of a still wall used to pass for a change of the scenery, and the wall followed every drawing. At a facade on Pohjoisesplanadi 1.47 % of the pixels changed by more than 8 of 255 from one picture to the next, 4.3 % without the cache. The survey now allows for all the shade may come to, and 0.003 % do. Right behind a passing tram the street is up to 0.9 of 255 darker for that, and it fades.

| Milliseconds per drawing | All drawn | Kept | Kept, a tram passing | Average without a tram, before | Now |
| --- | ---: | ---: | ---: | ---: | ---: |
| Street by day | 4.15 | 1.34 | 2.09 | 4.0 | 1.8 |
| Street at night | 3.92 | 1.29 | 2.20 | 4.0 | 1.7 |
| Rooftop | 5.04 | 1.23 | 1.67 | 2.7 | 1.8 |

Measured on 81a9e5be with this change, 2880x1800, 40 drawings within one frame, five times each, before and after in turns. The averages are calculated for ten scenery drawings a second: at 60 pictures a second 15 % of them draw it. With the 20 a street has now it is a third, which makes 2.3 ms by day and 2.2 at night. Before it was all of them on the street and a third on the rooftop. In the case with a tram one moves in the middle of the view and its rectangle is drawn anew each time. A tram ride never rests and costs the same as before (4.42 and 4.35).

- **The cache used to start at 110 m**, because the extra resolve cost more than it saved while the scenery was drawn anew every third time. One in six pays.
- **Two clocks** for the age of the cache drew the scenery twice with the same shift. `temporal.js` alone decides now.
- **A sphere around each tram** with the reach of its lamps kept half of the pictures by day and three quarters at night from the cache. The rectangle follows the limits in `roadResponse()`.
- **At night little is gained while trams pass.** The lamps light the road 22 m ahead and 7 m to each side, which is two thirds of a street view.
- **The trail of a shadow.** A moving tram left a band of its shadow in the collected image, for more than a second. `presentation/coach-trail.js` compares the shadow with the one two drawings ago and starts the image anew where it differs.

## Batched survey visibility

Run `npm run test:survey-batch` on hardware Chrome. For municipal sheets with WEBGL_multi_draw, the renderer excludes interior gaps of at least 256 triangles and submits all ranges after the first in one call. Three.js binds the geometry and program with the first range. The remaining byte offsets use the same index array. Other passes and browsers without the extension retain the 1,536-triangle threshold. The pixel test guards the assumption that Three leaves that binding intact through onAfterRender.

The CPU fixture checked 4,107,966 rejected triangles including index compaction for detail replacement. The GPU fixture renders all 39 sheets with basic photographic materials at 960 × 600, two camera aspects, four distances and five headings. Both paths matched the uncropped reference byte for byte across all 40 views, including 16-bit and 32-bit indices. Relative to the previous culler, batching saved 673,376 triangles and 204 submissions overall. At 10 m the five wide views fell from 72,507 to 17,531 triangles and the five narrow views from 67,611 to 16,187.

GPU timings cover just the survey pass at the last heading per distance and aspect. The test alternates order and measures six renders per query, discarding six warm-up pairs before taking 30 paired samples. On the development Mac, wide 400 m fell from 284 to 240 microseconds and narrow 1,370 m from 247 to 228 microseconds. Wide 1,370 m changed little at 472 versus 466 microseconds. CPU medians increased by up to 17 microseconds in four cases. Only the full gesture and ride profiles measure end-to-end effects.

Use `VIEWS=home,street node perf-lab.js --compact --batch-pair` to alternate multi-draw and the fallback in ABBA order for 480 frames per scene. On the reference Mac the full compact replay moved from 1.55 to 1.47 ms GPU median at home and 1.93 to 1.86 ms at the forecourt. GPU p95 changed from 2.29 to 2.47 ms and 3.81 to 3.76 ms respectively. The initial counter for batched ranges reported index counts as triangles. These measurements use the corrected counter. This profile overrides the logical core count and runs without CPU throttling.

## Close pedestrian geometry

The worker preserves the order of the original triangles, removes 204 collapsed triangles after baking normals and merges only bit-identical vertex records. This takes the close figure from 5,094 to 4,320 vertices, 6,828 to 6,624 triangles and 203,976 to 177,984 bytes across the shared mesh buffers. The buffers are shared by all instances. Run `node tests/fleet-buffers.test.js` for the worker transfer round trip, independent expanded vertex comparison and size limit. Run `npm run test:crowd` for desktop and throttled compact playback with the morning crowd.

## Host GPU utilization during rides

On Apple Silicon, `host.csv` also records device, renderer and tiler utilization percentages from AGXAccelerator performance statistics alongside each thermal sample. Unsupported readings remain blank. These are whole-host snapshots that include the compositor and unrelated apps. They cannot establish GPU frequency, power draw, per-tab GPU time or phone thermal performance.

A 95-second WebKit portrait ride on the development Mac at width 480 recorded 8 late frames in the first five seconds (235 ms maximum) and 5 after that, including a 152 ms pause in the 45–50 second window. The 19 host samples stayed nominal, with device utilization ranging from 12 to 28 percent and a median of 26 percent. No battery discharge or WebGL timer readings were available.

## Ride startup and stalls

After `npm run build`, run `npm run profile:ride-stalls` for a 54-second WebKit phone-viewport replay on bus 67. Each directory printed holds the per-frame CSV and local resource and timing events. Use `-- --gl` to instrument first-use programs, draw counts, synchronous WebGL calls of at least 3 ms and timer interruptions. Use `-- --passes` for a temporary build that timestamps street and fleet preparation. Both probes add overhead. The CSV ring holds 3,600 frames. The check rejects a missing startup frame.

Use `npm run profile:ride-stalls -- --pair` for eight short WebKit starts with the canvas readback hint disabled, enabled, enabled, disabled in fresh contexts. The first frame CPU times in the matched test were 65–69 ms without the hint and 54–55 ms with it. The gap to the second frame fell from 79–86 to 70–71 ms. The same change on Chrome raised CPU time from 49–55 to 57 ms, so the hint applies only to Apple WebKit. With that restriction in place, a four-run WebKit retest measured 65 and 68 ms versus 54 and 55 ms. This measures a cold direct ride on local assets, separate from a surprise ride or normal map navigation.

An instrumented WebKit run had a 91 ms pause 46 seconds into the ride, with 2 ms of frame callback time on either side. No slow intercepted WebGL calls or resource completions landed inside that gap. A second 54-second run did not reproduce it. The cause remains unresolved.

## Night aerial panning

Run `node perf-lab.js --pan-pair --images` and repeat with `--portrait`. Chrome reports four logical cores on the reference Mac. The benchmark checks the night theme, compares 48 frames to native renders at identical poses, then times 400 frames in alternating five-frame ABBA blocks without readback. The image check requires at least nine samples per path, mean absolute channel error ≤3/255, at most 0.15% of pixels with average channel error above 70, and at most 1% above 30 in the outer eight columns on each side.

In the original one-frame diagonal pan, landscape mean GPU time fell from 2.88 to 1.75 ms and portrait from 1.63 to 1.04 ms. The more expensive capture frames raised p95 from 4.27 to 4.79 ms and 2.17 to 2.46 ms respectively. Reconstructed frames averaged 2.32 and 1.97 levels of error. The day trial exceeded the limit at 3.79, so daytime stays native. These measurements cover the compact rendering path on a Mac. Phone GPU and battery savings remain unmeasured.

The renderer now reuses the idle scenery buffer with a 24-pixel margin. Both subsequent frames sample the original depth and colour, with a 37 ms expiry and a perspective bound on accumulated motion. The lab checks fresh, first and second frames separately. Mean errors on the two reconstructed frames were 2.33 and 2.28 in landscape and 1.95 and 1.86 in portrait. Compared with native, GPU means fell from 3.38 to 1.91 ms and 2.03 to 1.25 ms respectively, with capture costs raising p95 from 4.30 to 4.83 and 2.63 to 3.46 ms.

Run `node perf-lab.js --cadence-pair --images` to isolate the extra frame with the same overscan. Over 480 frames in six-frame ABBA blocks the one-reuse control (full) and two-reuse candidate (cache) averaged 1.668 and 1.331 ms with p95 of 4.53 and 4.34 ms. Transit and other moving objects still draw on every frame. Street views, fast swipes, rotations, stale captures and changes to projection or tile membership cannot reuse motion history. Use `?nativePan` to disable motion reconstruction.

## Compiled municipal base geometry

Run `npm run build:pages` then `node tests/packed/compiled-sheet.test.js --bench`. The Pages build stores the station openings, whole-sheet bounds and connected facade ranges in each HSM1 payload. The worker applies the shared floor and eaves heights to the original UV dictionary, then builds normals, visibility clusters and the final index. Precomputing the entire indexed stream increased the payload substantially in trials.

The mobile gate compares every packed sheet with the raw-data path, including vertex order, indices, normals, cluster bounds and sphere. Across 39 sheets (481,127 triangles, including 48,400 fitted wall triangles) the compressed geometry grew from 4,999,433 to 5,041,875 bytes. Station geometry grew from 1,029,248 to 1,035,517 bytes. The test caps total growth at 1% and keeps the original station budgets.

The local Node benchmark alternates the order over 16 timed iterations after two warmups. Median aggregate processing across all sheets fell from 115.4 to 46.7 ms. This includes survey decoding, repairs and geometry preparation. It excludes gzip inflation, network transfer, image decoding and GPU upload. Only the Pages build uses this format.

## Diagnosing skipped animation frames

Run `npm run build` then `node tools/trackpad-profile.js --stress --deep --monitor --trace diagnostic`. Add `--slow` for the throttled preset. Tracing is diagnostic only and cannot run with `--gate`. It can perturb timings.

For each gap over 25 ms within a gesture and the worst callback delay in each gesture, the trace lists overlapping main-thread and GPU events longer than 0.5 ms. Each tuple contains the event name, start relative to the preceding animation timestamp in ms, and duration inside the window in ms. Nested events overlap, so their times cannot be summed. The window includes the delay before the preceding callback because Chrome can deliver a late callback with its original timestamp, then skip the following ticks. In a separate validation with a 65 ms timer stall the report identified TimerFire in both the delayed callback and the subsequent 50 ms gap.

## Road and station batches

Run `VIEWS=overview,street,cab node perf-lab.js --surface-pair` on desktop Chrome. Add `--short` to skip timings. This isolates road and opaque station section batching while leaving the municipal batches enabled. Each of five frames compares two reference readbacks and the optimized output with sky and wind time frozen. The check rejects a changing control, any differing channel, more geometry, or missing savings at the forecourt. The fallback stays available without WEBGL_multi_draw.

The overview matched with no change in submitted triangles. The street and cab checks skipped 128,960 and 252,576 triangles over five main views respectively, with zero differing bytes. Across all passes the median station call count dropped from 242 to 228 and the cab from 151 to 138. GPU medians of 5.24 versus 5.16 ms and 7.15 versus 7.16 ms give little evidence of a frame-time change. Finer terrain batching exceeded the terrain draw-call budget, so it remains disabled.

### Municipal worker scratch space

Each Pages tile worker reuses up to 2 MiB for expanded municipal corners, normals and the dictionary. After decoding, the same dictionary storage serves as the vertex hash table. Larger sheets use temporary buffers. The compacted attributes and indices stay independently transferable. The compiled sheet test transfers each result before decoding the next sheet and verifies every output byte.

Across 39 sorted sheets in one Node worker, instrumenting explicit ArrayBuffer and typed-array constructors counted 63,000,522 bytes before and 35,287,298 on a cold pass after the change (33,190,146 on a repeat). This excludes slice allocations for final output and measures allocation volume, not peak memory. Alternating both implementations for 28 measured passes after four warmups gave medians of 46.85 and 45.77 ms. The main gain is allocation reduction.

### Geometry and GPU utilization during gestures

Run `node tools/trackpad-profile.js --stress --deep --monitor --slow --load workload` after a production build. The diagnostic writes `/tmp/trackpad-load.csv` with the frame monitor's timestamps, WebGL submissions and triangle counts including instancing and multi-draw. On Apple Silicon the nearest whole-device utilization sample within 125 ms is included. Blank fields mean missing readings. Multiple frames share one reading. The counters include other applications and do not measure clock frequency or watts. The diagnostic cannot run in the release gate.

On a throttled run, 937 matched nonregional samples with GPU timing and utilization gave Pearson correlations with GPU time of 0.79 for triangles, 0.04 for calls and 0.57 for device utilization. The opening pan submitted roughly 650k triangles compared with 405k at street level. This suggests prioritizing aerial geometry in further experiments. Varying screen coverage and shading cost also affect the timings.

A repeat with the timestamp join at microsecond precision matched 937 samples and gave correlations of 0.71 for triangles, 0.14 for calls and 0.57 for device utilization.

### Central Station assembly

The tile worker writes beams, window frames and other rectangular parts into the final section buffers using one box template per section. It preserves the Float32 rounding at each rotation and translation, reuses normals for matching orientations, and merges custom parts in their original order. In alternating Node runs on the real terrain grid, 12 measured builds after two warmups took a median 50 ms with the old constructors and 32 ms with the shared template. This is worker time only. GPU triangle counts are unchanged.

Run `node tests/station.test.js && node tests/station-portal.test.js`. The two transfer stream hashes cover all attributes, indices, palettes and cluster bounds against the original constructors for flat and surveyed ground.

## Ride GPU diagnostics and visibility

Run `node tools/ride-profile.js --train --targets` after a build to repeat Train I and Tram 3. Add `--day` for daylight. A declaration order bug prevented the target probe from starting. Three night runs recorded Train I p95 between 7.75 and 8.43 ms with and without vehicle environment updates among the slower frames.

Run `node tools/ride-profile.js --train --gpu-stages` separately. The temporary build rotates the existing timer across auxiliary work, scene rendering, contact shading and bloom, and composition. Each stage has about 42 samples per boarding. No nested queries or readbacks are needed. Intervals include driver scheduling and may include other queued work. Do not sum them. Train I median intervals for the scene were 4.31, 5.53 and 6.53 ms, largest in each run. These diagnostic modes cannot replace release measurements.

The cabin worker supplies 128-triangle cluster bounds for the detailed Sm5. The renderer expands the camera planes using the four bogie displacements, retains a range if any train needs it, and submits contiguous ranges in source order. The fallback uses ordinary indexed instanced draws. `node tests/fleet-buffers.test.js` checks over 1.47 million omitted triangle instances on graded, curved tracks with both submission paths. Carriage browser checks identify the actual indexed carriage and glazing programs.

Use `node perf-lab.js --train-pair --short` and `node perf-lab.js --crown-pair --short` for matched pixel checks. Drop `--short` for 480 timed frames per view. The singleDraws control uses the unculled batch for the selected experiment. Five window, seat and exterior draws each matched exactly. The train saved 246,960, 116,400 and 108,720 triangles respectively across each five-frame set. In a separate window run, GPU median/p95 moved from 3.36/10.50 to 3.31/10.00 ms.

Fine trees retain their original selection and fade flags. Each camera separately compacts visible instances in source order. `node tests/branchwork.test.js` checks the wind, droop and pine taper bounds. Five matching renders saved 624,602, 902,638 and 1,206,128 triangles in the same three views with no channel differences. A window trial with a looser crown bound reduced the median total from 1.274 to 1.125 million triangles and GPU median/p95 from 4.30/9.07 to 4.17/8.54 ms. These are individual Chrome trials, not additive frame-time guarantees.

## Settled compact aerial views

Input keeps the 60 Hz target awake for 1.3 seconds. Above 850 m after warmup, a compact view with an unchanged eye and orientation can reuse the saved scenery and depth for less than 100 ms during this interval. Dynamic objects and the overlay draw on each tick. The usual projection, viewport, lighting and tile invalidations still apply. The test in tests/aerial-cache.test.js covers turns in place, small translations and expiry.

Run `node perf-lab.js --settle-pair --images` and repeat with `--night --portrait`. In Chrome on the reference Mac with four logical cores reported, alternating stationary intervals reduced median GPU time from 3.86 to 0.44 ms in daylight landscape and from 1.39 to 0.32 ms in night portrait. Capture overhead raised p95 from 4.03 to 4.25 and 2.30 to 2.60 ms respectively. Each comparison covered 8 captures and 40 reuses. Reused images differed from native by 0.045 and 0.052 mean absolute RGB levels out of 255. These are stationary intervals on the compact path, not physical phone timings or whole-gesture speedups.

In a separate throttled trackpad run across all 13 gestures, the candidate had no gaps and GPU median/p95 of 2.34/4.315 ms. A draw-count trace averaged 484k submitted triangles across 1,007 nonregional 60 Hz samples with GPU readings versus 574k across 1,005 in an earlier trace. The traces were recorded at different times and include other changes.

## Desktop camera stops and GPU stage measurements

Run `node tools/trackpad-profile.js --stress --deep --monitor --gpu-stages` for the desktop pipeline. This and the ride diagnostic share a temporary build transform. Each nonregional frame times one interval, rotating through auxiliary work, scene, contact shading plus bloom and composition. Blank samples are missing, while a timer reading of zero is common for an empty auxiliary pass. GPU scheduling can charge adjacent work to a query, so these numbers cannot be added. In the opening pan before desktop reuse, scene p95 was 5.61 ms versus 2.89 for contact and bloom and 2.86 for composition. The stage probe cannot run in release gates.

Run `node perf-lab.js --settle-pair --images --desktop` and repeat with `--night`. Desktop retains the multisampled scene and postprocessing. The resolved scenery and depth persist between draws at the same camera pose for up to 100 ms while input remains awake. Both paths use the existing idle cache. In the stationary overview, GPU median/p95 fell from 3.44/5.18 to 1.58/4.90 ms by day and 3.48/3.79 to 1.59/3.66 ms at night. Each comparison covered nine captures and 39 reuses. Mean absolute RGB errors on reuses were 0.024 and 0.017 levels out of 255. The desktop 13-gesture replay separately recorded zero gaps and GPU median/p95 2.287/3.620 ms. Cache savings only apply once motion stops.

## Slow night pinches

Run `node perf-lab.js --zoom-pair --images` and repeat with `--portrait`. The lab dispatches off-centre pinches in both directions around the 1370 m home view, using the same image tolerances as panning. A compact night view can reuse the original scenery for two frames within 37 ms when net scale motion is at most 0.2% per frame and range stays between 850 and 2300 m. The existing camera translation, rotation, viewport, height and overscan bounds still apply. The test in tests/aerial-cache.test.js projects a fixed point before and after each of two height and range changes.

In Chrome with four reported logical cores, 400 frames per orientation included 120 reuses among the 200 candidate frames. GPU means fell from 1.596 to 0.938 ms in landscape and 1.247 to 0.833 ms in portrait. GPU p95 moved from 3.32 to 2.84 and 2.41 to 2.54 ms respectively. Mean RGB error out of 255 on the first and second reuses was 2.01 and 2.27 in landscape and 1.71 and 2.01 in portrait. Daytime pan trials with a sharper bilinear kernel still exceeded the 3/255 error limit and increased high-contrast outliers, so daylight motion remains native.

## Bus and tram cabin visibility

The cabin worker builds bounds for each 128-triangle run of the opaque bus and tram interiors. Wheel and steering bounds enclose the complete sweep. The tram expands each camera plane by a bound on the displacement from its two current hinge angles. Every instance must miss before a run can be omitted. Glazing and projected road lighting keep their existing draws.

Run `node tests/fleet-buffers.test.js` to check the worker output and exercise both multi-draw and fallback paths. Independent vertex projections checked 814,376 bus and 1,276,548 tram triangle omissions across 12 directions, single and paired vehicles, moving wheels and articulated bends. Run `node perf-lab.js --coach-pair --short` to compare rendered frames. Five matched frames in each of the bus seat, tram seat and bus exterior views had identical pixels. The totals saved were 192,680, 186,510 and zero triangles respectively.

Run `node tools/ride-profile.js --tram --passes` to count submitted cabin geometry on repeated switches. In three runs Bus 69 submitted 7,552 of 26,820 opaque triangles per batch and Tram 1T submitted 8,704 of 46,006. These reductions apply only to the cabin. Whole-frame Bus 69 GPU p95 varied from 8.15 to 11.78 ms with instrumentation. A separate uninstrumented night ride gate recorded 8.91 ms and zero late frames for Bus 69.

## Sustained GPU workload

Run `node tools/sustained-profile.js --desktop --load` after a production build. The diagnostic joins the five measured street sweeps with draw calls, triangle counts and device-wide GPU utilization in `/tmp/hsl-street-load.csv`. Omit `--desktop` for the throttled preset. Instanced multi-draw counts include both index and instance offsets. Use `node tests/gesture-load.test.js` to check the counters. Draw wrappers are excluded from release timings. Device utilization includes other apps, is sampled at 250 ms intervals on Apple Silicon and cannot establish power consumption or clock frequency.

Four Chrome runs in deployed-source, candidate, candidate, deployed-source order compared revisions 8c41df4 and 4eae621 using the same diagnostic. Each had 1,199 measured frames at width 1766. Mean submitted geometry in millions of triangles per frame was 1.400, 1.398, 1.398 and 1.397. GPU p95 was 10.517, 9.293, 7.739 and 6.010 ms respectively. Mean device utilization was 50%, 42%, 41% and 34%. Both revisions exceeded the 7 ms threshold at least once. This comparison does not isolate a regression in the candidate.

A separate experiment compacted close pedestrian poses into a second instance buffer for window reflections. All eight 640 × 384 images matched exactly while omitting 132,480 triangles per mirror at a fixed forecourt view. Across a moving 1,199-frame trace the average savings were about 38k triangles per frame. In a 480-frame alternating comparison while panning, median/p95 GPU time went from 5.69/8.05 to 5.59/8.06 ms and CPU p95 stayed at 4.6 ms. The stationary comparison moved from 3.43/6.31 to 3.58/6.73 ms. The additional buffer was discarded.

### Isolating GPU costs during sustained street movement

Run `node tools/street-cost.js glass`, `node tools/street-cost.js effects` and
`node tools/street-cost.js city` separately. The temporary Vite build alternates
full and reduced scenes in Chrome during the same 26 m forecourt sweep.
After one warmup, the order is ABBA then BAAB, 240 animation ticks per
sweep. The last ten frames of each sweep are excluded for GPU query latency.
The diagnostic checks distance, frame count, render width and available
timer samples. Each summary averages four per-sweep statistics, so its p95
is not the pooled percentile used by the production gate.

The glass cut drops the shared window capture and its extra actors. Effects
drops the optical pipeline effects. City bypasses the main city draw including
its effects, leaving auxiliary passes and simulation work. These cuts overlap.
Compare each cut only against its paired full scene, since device load and
clock rates change between sessions. No cut is available to the shipping app.

A discarded desktop depth reprojection experiment reused captures for less
than 30 ms over at most 30 cm of camera motion. In 16 matched station hall
frames per lighting mode, summed maximum-channel error against fresh renders
fell 45% by day and 46% by night versus holding the old reflection still.
Daytime reuse still produced 242,878 pixel differences over 20 levels across
those frames. Protecting large panes then left inconsistent timing gains.
The normal renderer keeps fresh moving reflections.

Chrome, 1766 px drawing width, morning replay on 14d87bb, milliseconds.
Each cell shows full scene → omitted pass.

| Omitted pass | Mean GPU | Mean of sweep GPU p95 |
| --- | ---: | ---: |
| Window reflections | 5.968 → 5.260 | 7.790 → 7.660 |
| Optical effects | 4.219 → 3.723 | 8.502 → 7.806 |
| Main city including effects | 5.395 → 1.446 | 7.566 → 2.033 |

The primary draw warrants further isolation. Skipping either reflections
or effects alone still exceeded 7 ms. The separate unmodified desktop
sustained gate recorded 9.634 ms GPU p95 and one gap in 1,199 frames.

### Primary raster cost and progressive pedestrian geometry

The moving street diagnostic now accepts `msaa` (single-sample scene target)
and `raster` (one-pixel scissor on the main city draw, retaining submissions).
In two separate alternating sweeps, GPU means were 6.132 → 5.600 ms and
6.029 → 4.657 ms respectively. The scissor also changes the image entering
postprocessing and may eliminate work before fragment shading. Both cuts
are diagnostic only. The app retains the original multisampling.

At the first forecourt sample 32 close figures accounted for 211,968
triangles. Run `node compile-walker.js --write` after changing the figure,
then `node compile-walker.js` to verify the committed index buffer.
The offline compiler uses meshoptimizer via Three, splitting at every
change of articulated part and side. It targets 6 mm of simplification
error in model space. This is an estimate, not a bound after animation.
The 17,664-byte file gets a Vite content hash and loads on approach to
people alongside portraits. The full model remains available throughout.
Both tiers share the same rest positions, normals and joint attributes.
The new tier draws 2,944 triangles with 2,382 referenced vertices versus
6,624 and 4,320 close up. Full detail enters at 25 m and exits at 30 m.
The combined budget remains 64 instances and all retain animated shadows.

- `node tests/crowd-hours.test.js` checks pose preservation on asset arrival,
  shared vertex data, reflection trimming, restoration and actor counts.
- `VIEWS=street node perf-lab.js --walker-pair --short` substitutes only
  the index buffer in matched primary draws. Five frames saved 276,000
  triangles. Repeated controls matched exactly. 66,850 of 38,957,960 RGBA
  channel values changed, including 2,220 by more than 20 levels.
- `node tools/sustained-profile.js --desktop --load` averaged 1,280,632 submitted
  triangles across 1,199 moving frames, down from 1,397,844 before the change.
- `node tools/street-cost.js walkers` alternates the original two tiers with all
  three tiers. Mean GPU time was 5.559 → 5.386 ms. Mean sweep p95 was
  7.933 → 8.082 ms. The triangle reduction is clearer than the time saving.

### Whole-frame GPU comparisons on a moving ride

Run each command separately in hardware Chrome. The train seed boards
Train I and then Tram 3 in each of three fresh contexts. Add `--day` for
a daylight run. Each variant keeps the normal full-frame GPU timer.

```sh
node tools/ride-profile.js --train --optics
node tools/ride-profile.js --train --scene-cost
node tools/ride-profile.js --train --world-cost
node tools/ride-profile.js --train --tree-cost
node tools/ride-profile.js --train --grove-pair
```

All five commands use temporary builds. Combining a diagnostic with
`--gate` is rejected before creating the build directory. For the cost breakdowns, four variants
rotate in forward and reverse order across eight frames. Each receives
about 42 samples per ride. The comparison rejects changing frame widths
and fewer than 36 timed samples per variant. Camera motion continues, so
adjacent samples see slightly different poses. Use these tests to rank
possible savings, then verify matched pixels and normal frame timings
separately. Never sum the differences or compare across browser sessions.

- Optics compares the full scene with contact shading disabled, the two
  wide bloom blur passes omitted, and the final effects replaced by an
  exact scene colour copy. It keeps scene multisampling.
- Scene compares opaque cabins drawn early, cabin glass omitted and only
  the cabin layers selected for the primary draw. Auxiliary work remains.
- World masks individual groups for the primary draw only. The terrain
  group includes road strips. The survey group includes remaining meshes
  using survey clipping. A layer mask survives Three's LOD visibility
  updates. Omitted occluders may reveal other geometry.

Two experiments were discarded. One applied the existing 470 m road
shader cutoff to translated road cluster bounds. It saved 134,540
triangles across five forecourt draws, 1,120 at the market and 311,196
in a cab. Every output byte matched. The moving street GPU mean rose
from 3.494 to 3.637 ms and the mean of the three Tram 3 GPU means rose
from 5.253 to 5.279 ms. Another grouped the same 12 contact samples into
three four-lane sets. In six matched half-resolution alpha comparisons
the largest difference was one level. Repeating the gather six times per
frame still showed no consistent timing benefit on Tram 3.

### Desktop tree submission during rides

Tree cost separates the detailed crowns, medium and distant boughs, and
ground shadows. The old visibility experiment underestimated the cost
because LOD updates could turn hidden meshes back on. With layer masks,
omitting all trees reduced mean Tram 3 GPU time from 6.159 → 4.562,
5.241 → 4.129 and 6.726 → 4.792 ms. In a separate set of runs, omitting
only the medium and distant crowns saved 0.537, 0.915 and 0.704 ms.

The desktop camera now uses the same conservative 6 × 6 cell filter as
compact devices for distant trees, borrowing idle branch buffers. There
is no second set of tile-sized instance matrices. The new metadata includes
one cell ID per tree and up to 36 expanded bounds per tile. Near trees,
other cameras, crossfades, shading and wind are unchanged.

The grove pair compares two variants in ABBA order, around 84 GPU samples
per variant per ride. Each number below is the mean of three Chrome runs.
Train I showed no clear improvement. Tram 3 improved in all three pairs.

| Ride | GPU mean, whole → filtered (ms) | Average of ride p95s (ms) |
| --- | ---: | ---: |
| Train I | 5.182 → 5.203 | 8.104 → 8.014 |
| Tram 3 | 5.107 → 4.717 | 9.050 → 8.090 |

`VIEWS=street,cab,night,rail,overview node perf-lab.js --grove-pair --short`
matched every output byte over five frames per view. The respective total
triangle savings were 269,500, 248,940, 356,250, 299,600 and 322,200.
`node tests/grove-view.test.js` checks 69,666 conservative omissions over 128
camera poses, source order and buffer reuse after branch uploads.

## Survey plane order during camera motion

Each mesh computes the positive corner offsets once per plane. A rejected
cluster moves its separating plane to the front of the scratch frustum
for the next cluster. The next mesh rebuilds all six planes. No visibility
result survives a camera change, reflection or wall refit.

Compare with a local copy of cb2b39d's survey-view.js using
`node tools/survey-profile.js ./previous.js` and repeat with `--multi`.
The benchmark checks the order, offsets and lengths of every submitted
range before timing 24 alternating pairs. Each distance covers 240 camera
headings with alternating landscape and portrait projections.

| Distance | Ordinary draws, old → new (ms) | Multi-draw, old → new (ms) |
| --- | ---: | ---: |
| 30 m | 2.236 → 1.679 | 2.630 → 2.111 |
| 400 m | 3.135 → 2.535 | 4.789 → 4.234 |
| 1,370 m | 3.209 → 2.844 | 6.085 → 5.916 |

These are median **totals across 240 cameras** for the municipal sheets
alone. The simulated extension measures CPU range preparation only.

`node tools/street-cost.js groves` separately toggles tree filtering during
the station pan. Across eight alternating windows, the average CPU p95
was 4.65 ms with full tiles and 4.40 ms filtered. Mean CPU time went from
2.778 to 2.827 ms and mean GPU time from 2.944 to 3.170 ms. This view
did not show the consistent GPU benefit measured on Tram 3.

## Nearby branch submissions

The primary camera excludes branches outside a padded frustum, preserving
the order of the remaining trees. The cache expires at 40 m of travel or
when a plane could admit a previously hidden crown. For a centre within
294 m of the new eye, its distance to the saved eye is at most 334 m.
The change in signed distance at the saved eye plus 334 times the length
of the normal change bounds the increase at that centre. Secondary views
use the original distance test.

`node tests/grove-view.test.js` covers 360 poses with 75 refits and checks
587,635 in-range omissions against 32 m spheres. Run
`VIEWS=street,cab,night,rail,overview node perf-lab.js --branch-pair --short`.
All 25 frames matched exactly. Five-frame triangle savings were 76,424,
34,030, 114,308, 109,798 and zero respectively.

In `node tools/ride-profile.js --train --branch-pair` the three paired Tram 3
GPU means fell from 4.819, 3.673 and 5.250 ms to 4.761, 3.629 and
5.076 ms. Train I was mixed, averaging 4.653 → 4.753 ms. Alternating
forces extra instance uploads at each switch. The reliable gain is in
submitted geometry. End-to-end timing still requires the release suite.

## Opening pan and high-altitude building shaders

Run `node tools/trackpad-profile.js --stress --deep --monitor --world-cost` and
repeat with `--optics`. The two opening sweeps rotate four treatments in
forward and reverse order within the same camera path. Each timer covers
a whole frame. The first run averaged 5.863 ms full, 5.796 without trees,
4.481 without terrain and roads, and 3.865 without the remaining survey
meshes. The separate optics run averaged 2.712 ms full, 2.519 without
contact shading, 2.453 without bloom blur and 2.313 with copy only.
Compare within each run. These experiments include changes to occlusion
and subsequent pixel work. They cannot run as release gates.

On desktop, compile the aerial variant during idle time when the browser
supports parallel compilation. Camera height must exceed the sheet's
highest point by 627 m. At that height the original shader already skips
all close wall and roof treatments. Making this choice a compile-time
constant removes those code paths. The original source and uniform
objects remain available for detail pages, reflections and descents.

`node perf-lab.js --atlas-pair` checks five matched frames in each light
and repeats eight 60-frame pan cycles per view in ABBA order. Full uses
the specialized path when eligible. SingleDraws selects the ordinary
shader with unchanged draws. Each cycle pans out and back. The two
runs below each cover 240 frames per treatment per lighting condition.

| Lighting | Mean GPU ms, ordinary → aerial | p95 GPU ms, ordinary → aerial |
| --- | ---: | ---: |
| Night 1 | 6.036 → 5.751 | 11.10 → 11.35 |
| Night 2 | 3.343 → 3.132 | 5.92 → 5.56 |
| Day 1 | 5.003 → 4.774 | 7.56 → 7.11 |
| Day 2 | 5.932 → 5.863 | 10.99 → 10.51 |

The matched views differed in 55 night and 105 day channels out of
38,957,960 per view. None differed by more than 20 levels. The comparison
rejects more than 0.01% changed channels or any difference above 20.

## Raster cost and station terrain

Run `node tools/trackpad-profile.js --stress --deep --monitor --raster-cost`.
The opening pan averaged 4.891 ms GPU at full quality, 1.487 ms with a
one-pixel scene scissor and 3.166 ms with single-sample rendering. The
scissor also changes the image entering postprocessing. Single sampling
changes foliage coverage. Copying scene colour instead of applying the
effects averaged 4.199 ms with depth resolve and 4.001 without it.
These are whole-frame diagnostics with 32–34 samples per treatment.
The release renderer keeps four desktop samples. A separate two-sample
trial with weaker sharpening on strong edges increased moving-edge error
from 2.79 to 4.91 levels versus ordinary two-sample shading in daylight.

`node compile-entrances.js --write` intersects the two Rautatientori
stairwells with the original 16 m terrain grid. Run without the flag to
check the committed topology. The patch replaces eight triangles, adds
16 vertices and appends 18 triangles in a separately bounded cluster.
The station can now use multisample coverage at the openings and skips
the per-fragment discard tests over the whole tile. Adjacent-frame GPU
comparisons averaged 5.259 → 5.135 ms at night and 2.895 → 2.889 by
day. Longer alternating sweeps went the other way. No consistent GPU
speedup was established for that change.

The tile worker writes terrain coordinates, attribute data and visibility
bounds into transferable buffers. An ordinary tile transfers 79,812 extra
bytes (5,929 XYZ positions and 361 boxes) without copying those buffers.
The UI retains shared UV and element buffers except on the station tile.
`node tests/entrance-patch.test.js` checks transfer, bounds, winding, cracks,
rim length, removed area and two-sided rays on sloping terrain.

`node terrain-profile.js` compares the original and new main-thread
assembly paths in alternating order over 96 ordinary tiles. On the
reference Mac the median batch took 2.145 → 0.262 ms across 32 measured
pairs. This excludes the worker, message delivery and GPU uploads.

## Moving aerial traffic and static tile transforms

After an idle view has started the traffic worker, a steady aerial pan
can reuse it at 60 Hz. The predictor projects one frame of camera motion
up to 16 m. A miss greater than 25 cm, a clock error of 2 ms or more,
a late reply or a transition to pedestrian simulation restores the
synchronous solver. Live transit still overrides simulated cars.
Prediction adjusts the simulation centre, never the displayed camera.

`node tests/traffic-ahead.test.js` matched the synchronous solver at every
frame and the final checkpoint with stationary transit across 240 moving
frames. The worker supplied 229 frames including the reversal and
interruption sequence. `node tools/power-check.js --traffic-pair` observed
96 hits over 100 pan ticks in both worker runs. In synchronous / worker /
worker / synchronous order, the street stage used 16 / 12 / 14 / 18
main-thread ms per second. Total main-thread costs were 133 / 97 / 123 /
137 ms per second. GPU medians varied from 4.48 to 6.07 ms. These timings
exclude worker CPU cost and do not establish an energy saving.

For fixed tiles, update world matrices at mount and when a complete detail
subtree is attached. Adding or removing details also invalidates the
saved aerial frame. Instance buffers, animated objects outside tile roots
and camera-dependent visibility still update normally.
`node tests/aerial-cache.test.js` checks attachment, removal and dynamic siblings.
`node perf-lab.js --tile-pair --short` draws cached transforms first,
then forces a full recomputation twice. All RGBA bytes and triangle counts
matched on five frames in each of seven views.

### Avoid empty render submissions

Three can bind a material before discovering an empty range. Test the
union of static survey and terrain cluster boxes after the sphere test,
and hide empty car batches until populated. In sampled frames from
`VIEWS=home,street node perf-lab.js --short --draws`, empty submissions
fell from 4 and 12 respectively to zero. Street reflection passes vary
between frames, so these counts do not measure a frame time improvement.
The survey and translated terrain tests rejected 150 and 135 whole sheets
respectively with no surviving ranges. All 40 survey GPU comparison
views matched the uncropped reference.

### Reuse identical survey transforms and remove redundant clipping planes

Compared with acc5193 using tools/survey-profile.js and its --multi mode,
all draw ranges matched. Median totals for 240 cameras at 30, 400 and
1,370 m changed from 1.821/2.784/3.184 to 1.659/2.523/2.459 ms
for ordinary draws and 2.155/4.394/6.208 to 2.070/3.947/4.144 ms
for batched draws. All 40 GPU survey views matched the uncropped
reference. Matrix values are checked on each draw, including when a
camera object is reused. Desktop pan still measured 2.4 ms median CPU
in tools/power-check.js at 60 FPS. Compact measured 1.1 ms at 60 FPS.

### Desktop night pan

Run `node perf-lab.js --pan-pair --desktop --images`. The reference
has its own pipeline so it cannot overwrite the multisample capture.
For slow night movement above 500 m the existing desktop scene buffer
holds scenery with 34 pixels of overscan per edge fitted inside its
original dimensions. The dynamic pass draws at full resolution into
the existing single-sample cache, then runs the ordinary effects.
This gives up some scenery sharpness and dynamic edge multisampling
during motion. A fresh capture can serve two further frames within
37 ms. Changes to projection, terrain, rotation beyond tolerance,
large moves and other uses of the same target invalidate reuse.

A first version with an extra copy raised GPU p95 from 7.52 to
9.69 ms. With the borrowed buffer, two alternating 400-frame runs
measured native → cached median CPU 2.6 → 1.8 and 2.6 → 1.6 ms,
mean GPU 2.955 → 1.476 and 4.407 → 2.325 ms, p95 GPU 4.02 → 3.58
and 9.82 → 8.24 ms. Each comparison includes 200 candidate frames.
48 matched captures and reuses averaged 2.58, 2.61 and 2.63 absolute
RGB levels of error by age. Run `node tests/aerial-cache.test.js` for the
target ownership, age, rotation and return-to-idle checks.

### Window reflection branch visibility

The off-axis glazing camera now uses the conservative branch frustum
already used by the forward camera. Other passes keep their full
in-range set. Run `node tests/vegetation.test.js` for interleaved views and
`node perf-lab.js --tree-mirror --short` to hold vehicle filtering fixed
while comparing tree batches. Eight station images matched byte for
byte at 640 × 384, with 542,719 → 524,679 triangles per reflection.

In `node tools/street-cost.js reflectionTrees`, alternating rush-hour
sweeps measured GPU mean 4.866 → 4.809 ms and average per-sweep
p95 6.615 → 6.470 ms. This difference is small relative to variation
between runs. A standalone desktop gate still measured 9.348 ms GPU
p95. A second whole-grove test saved no further geometry at this view
and increased average CPU time. Skipping terrain texture samples below
opaque forecourt paving also failed to improve average GPU time.
Both experiments were removed.

### Street GPU cost and distance-based survey shading

`node tools/street-cost.js adjacent` rotates eight workloads in forward and
reverse order, shifting the assignment by one each sweep. Each workload
covers the 26 m route. This diagnostic adjusts layer masks around the
window and main draws, keeping simulation active. Groups overlap in
screen space, and removing one can expose another. Skipping the window
update leaves the previous image. Do not sum the differences or use the
instrumented run as a release measurement.

With 229–231 samples per workload, mean GPU time in ms was 3.981 for
the full scene and 3.036 omitting survey, station and landmark meshes,
3.399 omitting terrain and road markings, 3.529 bypassing optics,
3.580 skipping the window draw, 3.645 omitting pedestrian bodies,
3.664 omitting trees and 3.763 omitting transit bodies.

At street level the renderer can now reuse its precompiled aerial
material on a municipal sheet if the nearest point of its bounding box
is over 627 m from the actual drawing camera. All close-up effects
have zero weight past 625 m. The existing altitude shortcut remains.
Run `node tests/optics.test.js` for threshold, diagonal and camera-change
cases. Run `node perf-lab.js --street-atlas` and repeat with
`--reverse`. Each order matched five daytime forecourt and five
nighttime market frames byte for byte. Mean GPU time in ms for the
station was 5.099 → 4.647 and 6.116 → 5.868. The market was slightly
slower, 3.975 → 4.143 and 5.089 → 5.160. The reversed comparison
observed 48 uses around the station readbacks and only two at the market.

### Native-spacing desktop pan captures

The desktop MSAA target reserves 18 pixels per side by day and 34 at
night. At 1766 × 1103 this adds about 4 and 7.6 MiB respectively for
four samples plus the resolved colour/depth pair at eight bytes per pair.
Direct draws use the original viewport. The target stays allocated across
motion and idle, and changes size with lighting or viewport changes.
Desktop daylight now reconstructs terrain using five bilinear colour taps.
The maximum motion since capture is halved relative to night. All modes
still reject fast swipes, rotations outside tolerance, stale depth and
changed projections. Dynamic layers continue at canvas resolution without
multisampling on reconstructed frames. Compact daylight remains native.

Run `node perf-lab.js --pan-pair --images --desktop --day`, repeat with
`--gentle`, then replace `--pan-pair` with `--zoom-pair` for pinches.
Omit `--day` for the night control. At standard daytime speed the cumulative
bound allows only one reuse. Gentle and pinch tests require two reuse ages.
Measurements are individual paired 400-frame replays. The in-run control
uses the same padded allocation. These are averages during slow movements,
not improvements across all gestures.

| Test | Mean GPU ms, direct → cached | GPU p95 ms | Max mean RGB error by age / 255 |
| --- | ---: | ---: | ---: |
| Day pan | 2.584 → 1.656 | 2.79 → 2.78 | 2.898 |
| Gentle day pan | 2.608 → 1.497 | 3.28 → 3.02 | 2.945 |
| Day pinch | 2.742 → 1.567 | 3.69 → 3.34 | 2.901 |
| Night pan | 3.245 → 1.849 | 4.99 → 5.35 | 2.132 |

The earlier squeezed daytime capture exceeded 4.28 levels even before
reuse. A wider daytime motion allowance exceeded 3 levels on second
reuse. Run `node perf-lab.js --border-pair --short` to compare against
unmodified viewport dimensions. Across seven scenes and 35 frames, no
channel changed by more than 20 levels. The target lifetime and clipping
tests run in `node tests/aerial-cache.test.js`.

## Distant buildings on compact devices

Compact views now schedule the distant building program on idle once
the requested base tiles are mounted. The general program still works
during loading and on devices without parallel shader compilation.
Run `node tests/optics.test.js` for direct-canvas compilation, disposal,
distance thresholds and the startup guard.

Run `node perf-lab.js --atlas-pair --compact`, then repeat with
`--reverse` or `--portrait`. Landscape trials forced availability of the
shader to measure its cost. Portrait used the final deferred scheduling.
Each row compares 240 frames per treatment in Chrome on a Mac with four
reported cores. Timings include the whole GPU frame, including frames
that reuse scenery.

| View | GPU mean ms, general → distant | GPU p95 ms, general → distant |
| --- | ---: | ---: |
| Night | 1.115 → 1.102 | 4.07 → 3.92 |
| Night reversed | 1.068 → 1.109 | 4.14 → 3.87 |
| Day | 3.111 → 3.003 | 4.19 → 4.01 |
| Day reversed | 3.577 → 3.517 | 4.13 → 4.03 |
| Night portrait | 0.910 → 0.877 | 2.31 → 2.23 |
| Day portrait | 2.052 → 2.022 | 2.89 → 2.78 |

Night means were mixed. Five matched frames per view changed at most
40 of 15,992,340 landscape channels and 15 of 8,766,000 portrait channels.
No channel differed by more than 20 levels. A separate attempt at daytime
motion reconstruction with five Catmull-Rom taps on the single-sample
compact path failed first-reuse image checks at 3.71 and 3.15 RGB levels
in landscape and portrait. Compact daylight motion stays native.

## GPU performance states and estimated energy

After `npm run build`, run `sh gpu-profile.sh` on Apple Silicon. Add
`--slow` for the throttled replay. Use `sh gpu-profile.sh --sustained`
for the five-minute bus ride, optionally with `--portrait` or the
`PROFILE_SECONDS` environment variable. The script prints a temporary
directory for each run. These diagnostics are separate from release checks.

The C helper uses the private macOS IOReport interface. It needs the
GPUPH OFF/P1…Pn layout and a GPU Energy channel in nJ. It refuses to run
when either is unavailable. No administrator access is required on the
reference host. These estimates include the compositor and unrelated GPU
work. They cannot establish per-tab watts or actual MHz. The helper is
never loaded by the site.

Each sample covers about 250 ms. Divide total nanojoules by total
sampled milliseconds and 1,000,000 to get estimated mean watts.
`busyPct` measures residency outside OFF. `activePct` gives the share
of that residency at P1, P2, etc. The analysis drops samples straddling
the reported interval's boundaries and uses only matching timed city
draws. Host counters include regional rendering where the city timer
has no data. Run `node tests/gpu-residency.test.js` to check boundaries,
duration weighting and missing measurements.

Three desktop replays on the same build with draw tracing enabled gave
the following results across the 13 gestures.

| Run | Timed frames | Mean calls | Mean kTri | GPU median / p95 ms | Estimated GPU W | Outside OFF | P1 share |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 942 | 94 | 492 | 3.576 / 7.121 | 0.868 | 42.8% | 47.3% |
| 2 | 922 | 95 | 496 | 3.799 / 5.676 | 0.512 | 29.6% | 25.1% |
| 3 | 926 | 94 | 493 | 3.381 / 6.764 | 0.737 | 34.3% | 36.7% |

Street draws averaged 98 calls and 324k triangles in all three runs.
GPU medians were 4.520, 3.313 and 5.525 ms. Runs 1 and 3 both spent
100% of active time in P1. Power state alone therefore does not explain
the variance. The opening pan peaked at 10.387 ms p95 in run 3, with
605k triangles per frame and 83% of active residency at P1 or P2. Use
matched within-run comparisons for proposed changes. Separate replays
cannot reliably isolate small shader savings.

A 32-second bus 67 smoke test recorded nominal thermal pressure. In
two consecutive five-second intervals at width 1766, GPU timer totals
fell from 347 to 179 ms/s while estimated whole-GPU power rose from
1.068 to 3.353 W and P15 residency rose from 0% to 73% of active time.
Frame rates were 60.0 and 59.8 FPS. The latter interval included one
33.4 ms gap. This short check validates the time alignment and illustrates
why reduced GPU time alone cannot establish an energy saving.

## Daylight terrain program

On desktop the terrain shader can omit close paving, forecourt stone,
grass, coach lighting and shoreline reflections when the camera is more
than 247 m above the highest tile vertex and the two lighting inputs
are inactive. The longest removed effect ends at 245 m. Keep survey
pages, sunlight, terrain relief, the market, port, waves and ferry wakes.
Recheck eligibility for each draw. Run `node tests/optics.test.js` for the
height boundary, camera cuts, lighting inputs and program disposal.

Run `node perf-lab.js --ground-pair` and repeat with `--reverse`.
Add `--sweep` for five times the wheel motion. Each comparison alternates
eight 60-frame blocks in Chrome. It times the whole frame, including
scenery reuse during the slower pan. The singleDraws control keeps the
general terrain program and leaves the building optimization enabled.

| Desktop day | Mean GPU ms, general → distant | GPU p95 ms, general → distant |
| --- | ---: | ---: |
| Pan | 2.796 → 2.587 | 8.06 → 6.50 |
| Pan reversed | 3.080 → 2.988 | 7.51 → 7.78 |
| Sweep | 5.630 → 5.129 | 8.40 → 8.28 |
| Sweep reversed | 2.777 → 2.670 | 3.57 → 3.32 |

At most 25 of 38,957,960 channels changed per five-frame desktop
comparison. No channel changed by more than 20 levels. An experimental
night sweep went from 2.639 to 2.675 ms mean. The two daylight compact
sweeps went from 3.073 to 3.033 and 3.140 to 3.338 ms with identical
images. Keep night and compact on the existing program. The lab can
still force the compact candidate with `--ground-pair --sweep --compact`.

## Incremental sunlight depth rendering

Desktop aerial pans scroll the existing 2048² sun depth texture in
128 m steps. Keep the light's depth origin and the overlapping seven
eighths of the texture. A narrow orthographic frustum and scissor redraw
the incoming strip. Split it in two if it straddles the wrap boundary.
Depth comparison uses repeat wrapping after the logical edge test.
A change of scale, invalidation, long jump, descent below 850 m or
excessive drift from the light's anchor triggers a full refresh on the
next eligible draw. Compact devices have a separate threshold below.

Run `node tests/sunlight.test.js` for all 256 seam/direction combinations,
projection stability, invalidation and interrupted updates. Run
`node perf-lab.js --sun-pair --sweep` to compare nine images against
independent full redraws before a timed pan. Use `--sun-steps` instead
to alternate eight forced updates with a stationary eye and repeat with
`--reverse`. Each treatment covers 240 frames. Mean shadow submissions
fell from 266,824 to 77,496 triangles in both orders. Whole-frame GPU
means moved from 6.005 to 4.933 ms and 4.670 to 4.790 ms. In ordinary
sweeps the two means moved from 3.524 to 3.532 and 3.454 to 4.350 ms.
The geometry savings are more consistent than frame timings.

After a build, `node tools/trackpad-profile.js --stress --deep --monitor --load sun`
records sunCalls and sunTriangles in /tmp/trackpad-load.csv using the
depth-only color mask and viewport dimensions. The opening pan and
reverse pan each had zero gaps. Across both, 24 shadow updates submitted
4,892,515 triangles before and 2,679,572 after. GPU time on those frames
averaged 6.286 and 4.194 ms. Frames without shadow updates also shifted
from 4.317 to 3.532 ms between these runs.

Nine final desktop readbacks changed 274 of 70,124,328 channels with
none above 20 levels. An experimental 1024² scrolling pass exceeded
that limit on two channels. The final compact comparison
(`node perf-lab.js --sun-pair --compact --short --near-sun`) confirmed zero scrolling
updates and zero changed channels out of 28,786,212.

### Night boarding trace

Run `node tools/ride-profile.js --bus --trace` to repeat Bus 611 followed by
Tram H in three fresh pages. The release gate still requires all ride
types and disallows tracing. For each of the first 500 ms after boarding,
the trace reports renderer main-thread task count and tasks longer than
16 ms with up to six nested events. Durations overlap.

The 21fe922 release attempt stopped on a 113.8 ms Bus 611 submission
interval at night. The nearby long-frame entry had no script attribution.
Six independent traced repeats on this build recorded longest bus
intervals of 20.7, 20.4, 20.0, 20.4, 20.1 and 21.8 ms with no late frames.
The final three also captured Chrome's qualified RunTask event names.
The original cause remains unresolved.

### Stop signs during ride changes

Run `node tools/ride-profile.js --bus --passes --inspect` to separate worker hits
from synchronous painting. In three night runs each, median first-frame CPU
time fell from 13.8 to 11.9 ms on Bus 611 and from 8.0 to 5.5 ms on Tram H.
All three runs used prepared labels for all 33 and 30 changed signs respectively.
Base-level uploads fell from 4 MiB per switch to 2.06 and 1.88 MiB.
Mipmaps still regenerate for the whole array. These runs do not establish
the cause of the earlier 113.8 ms submission interval.

Idle work uses loaded stop records only and retains at most 448 compressed
labels on desktop or 128 on compact devices. Cache misses paint immediately.
`node tests/stops.test.js` checks lossless restoration of 429 central labels
(5,148,276 bytes packed vs 28,114,944 raw on the test machine), stable
layers at rest and reuse after movement. `node tools/canvas-check.js` checks GPU
readback after offline context restoration with one changed layer.

### Compact survey shading

Run `node tools/trackpad-profile.js --stress --deep --monitor --slow --survey-cost survey`
for a temporary production build. The experiment alternates full materials,
photos alone, solid geometry and hidden municipal meshes. The sun pass
stays enabled. These simplified scenes cannot run inside a release gate.
Wide zoom samples exclude regional frames and the opening pan and use a
camera range above 850 m. The four GPU medians were 3.541, 2.636, 2.402
and 2.207 ms there, and 3.374, 2.589, 2.366 and 2.013 ms on opening pans.
These are whole-frame comparisons across adjacent frames. Treat the
differences as estimates, since the camera, shadows and GPU clocks vary.

An experimental daylight-only variant of the distant building shader
saved little. In 240 frames per treatment and order, GPU p95 moved from
4.05 to 4.02 and 4.10 to 3.99 ms. Means moved from 3.346 to 3.316
and 3.426 to 3.415 ms. Ten of 15,992,340 channels changed in each
five-frame check, none by more than 20 levels. The full throttled run
still missed the GPU budgets at 2.861 ms median and 4.726 ms p95 with
zero frame gaps. That run does not isolate a causal regression. The
variant and a slower flat-normal experiment were both discarded.

### Compact aerial shadow reuse

The compact 1024² map now scrolls only from 1300 m until dynamic shadows
fade out at 1550 m. At 1300 m the shadow weight is already below 30%.
Below this threshold, refresh any partially rendered map once, even on a
moving pinch or after returning to the original cell. The city, vehicle
and street passes retain their original resolution and cadence.

Run `node tests/sunlight.test.js` for the threshold and return-to-origin cases.
Run `node perf-lab.js --sun-steps --compact` and repeat with `--reverse`.
The nine image comparisons force a shadow range of 1300 m with the eye
at the home view. Both orders changed 21 of 28,786,212 channels, none by
more than 20 levels. On a stationary camera with 240 forced light updates
per treatment at 1370 m, the average shadow triangle count fell from
266,824 to 77,496. Whole-frame GPU means in ms moved from 4.041 to 3.832
and 3.797 to 3.258. P95 moved from 5.01 to 4.90 and 4.13 to 3.76.
This isolates updates. Ordinary gestures also include frames with no
shadow changes, camera motion and full invalidations.

## Filtering distant crowns on nearby tiles

The central tile can be 1,216 metres across even when the camera is inside
it. Previously, enabling the branch pass also disabled the crown filter.
Keep the six-by-six visibility test active on the primary camera. If both
batches need writable arrays, allocate the second set once per tile and
release it with the tile. The incremental backing storage is 76 bytes per
tree on those tiles, plus GPU buffers. Borrow the original branch arrays
until that first overlap. Preserve the far-before-near creation order for
Three's equal-depth sort. Swapping the order changed six colour channels
on a five-frame rail replay.

Run `node tests/grove-view.test.js` and `node tests/vegetation.test.js`. Eight central
tile poses now submit 73,374 branch and crown vertices versus 161,314
previously. The baseline with neither filter submits 988,384.
`VIEWS=street,cab,night,rail,overview node perf-lab.js --near-grove-pair --short`
matched every channel in 25 frames. Savings in triangles per frame were
21,890, 22,370, 6,220, 50,860 and zero respectively. Repeat with
`--compact --portrait` for the four street and ride views. Twenty frames
matched. Cumulative additional typed arrays per page were 90,592 bytes
each for street, cab and night and 311,676 for rail. This counter measures
allocations during the sample, excluding GPU storage.

`node tools/ride-profile.js --tram --day --near-grove-pair` and
`node tools/ride-profile.js --train --near-grove-pair` alternate the two paths.
Both use the same filtering on distant tiles. Each row averages three
paired runs of 84 samples per treatment. The p95 column averages the three
per-run percentiles. Host clock changes are large relative to these gains.

| Ride | Mean GPU ms before → after | GPU p95 ms before → after |
| --- | ---: | ---: |
| Tram 1T | 5.508 → 5.319 | 8.066 → 7.903 |
| Bus 69 | 5.861 → 5.700 | 8.864 → 8.604 |
| Train I | 4.921 → 4.883 | 7.732 → 7.701 |
| Tram 3 | 4.907 → 4.773 | 8.404 → 7.848 |

The additional buffer path runs only with a locked vehicle camera.
`node tools/street-cost.js nearGroves` forces the experiment on the ordinary
station camera. Two eight-sweep comparisons found GPU means of
5.663 → 5.708 and 4.641 → 4.715 ms. GPU p95 changed from 8.723 → 8.470
and 6.192 → 6.527 ms. Neither run improved the mean. Free navigation
retains the original branch buffers and distant-only filtering.
The nearby comparison in perf-lab forces the experiment for non-ride
controls and checks that real rides activate it and submit fewer triangles.

## WebGPU detail streaming and stable survey indices

Run `npm run test:survey-gpu`. This is a hardware Chrome experiment,
separate from the production WebGL renderer. The node test checks the
original municipal manifest ranges against the indexed sheets. All 305
pages together cover 481,127 base triangles exactly once. The 353
positive cases include individual replacements, interleaved pages for
each district, and holes that cut the first and last cluster of a command.
The largest single page added three commands.

A page transition publishes a new ordered list of eight-byte ranges.
Each range stores its first cluster and the precise head and end offsets
within up to 128 clusters. Culling and compaction preserve these offsets
even when the first cluster is rejected or the scratch allocator falls
back to the contiguous interval. Source geometry and bounding boxes stay
resident. The base indirect bundle is recorded again only when a sheet's
command boundaries change. The lab reserves 32 extra command slots. If a
plan exceeds capacity the existing plan remains valid. A production
streamer would have to defer the page or increase capacity before
publishing it.

The hardware check loads five station detail meshes and photos, then
evicts each in arrival order. Both indirect variants matched a direct
render from manifest offsets at every transition. Nine views differed
from the initial image, and the final one restored it exactly. A second
test hides every sheet, splits a cluster and a workgroup, and restores
the full index ranges. Ten transitions sent 11,720 bytes of base range
metadata and required nine base bundle changes. Rewriting the touched
base sheet index arrays once per transition would total 5,337,696 bytes
at their original typed-array widths. This is a calculated upload
comparison. It excludes the detail geometry, photographs, command encoding,
and any driver coalescing of WebGL updates.

With all five pages resident, Chrome on Apple Metal 3 measured the
following median GPU times for culling and drawing, in milliseconds.
Each sample repeats eight passes, with six warmups followed by 30
alternating samples per variant.

| Run | Separate compute passes | Shared compute pass |
| --- | ---: | ---: |
| 1 | 0.245760 | 0.180224 |
| 2 | 0.270336 | 0.237568 |
| 3 | 0.253952 | 0.188416 |

The shared pass binds independent buffers and dispatches once per batch.
This comparison uses the prototype's simple textured shader. On the
original street view with no detail pages the CPU-selected draw ranges
still measured 0.074 ms GPU time versus 0.090 ms for compacted indirect
draws. No production performance improvement follows from this test alone.

## WebGL survey detail without index rewrites

The WebGL renderer now leaves the indexed municipal sheets intact while
close-up pages load and retire. Each dirty sheet retains sorted references
to the manifest's original triangle ranges. The visibility pass subtracts
these cuts while it emits draws, in source order. The first draw binds
the sheet as before. Further ranges use WEBGL_multi_draw where available
and ordinary Three draws otherwise. Each cut adds at most one range. The
current four-page residency limit can add up to nine per sheet, so the
renderer reserves those slots and grows the arrays for larger workloads.

Run `npm run test:survey-batch`. The Node sweep exercises both widths of
view and deliberately fragments the draws beyond their initial capacity.
The browser test compares an independently compacted index buffer with
the immutable one across five Central Station page arrivals and five
evictions. The base pass is isolated so the new photos cannot cover stale
triangles. All 40 colour and packed-depth comparisons matched on Chrome,
including single draws and multi-draw. After first upload, instrumented
ELEMENT_ARRAY_BUFFER writes were 5,337,696 bytes on the compacted
reference and zero on both immutable paths. The trace excludes initial
geometry and the replacement pages themselves. The tradeoff is additional
draw ranges on visible sheets, especially without multi-draw. This byte
saving alone does not establish a frame-rate improvement.

### Reserving WebGPU draws while requests are in flight

The WebGPU lab now sizes each sheet's indirect command list from the
pending page ranges before any response arrives. For each possible hole,
a small dynamic program finds the largest draw count up to that hole
over every possible preceding hole. This bounds every completion order,
including cancellations. A prediction only reserves space. Only resident
meshes can hide base triangles. Unused slots write zeroed indirect draws.
Unexpected arrivals can grow a sheet or reclaim unused capacity by
repacking the batch. Oversized real requests still fail before publication.

Run `npm run test:survey-gpu`. Across 305 sliding manifest windows of up
to five requests, all 7,716 subsets fit without changing sheet boundaries.
A separate miss case forces the batch to surrender its reserved slots.
On the same ten station transitions as above, the results were

| Base command policy | Bundle changes | Range bytes written |
| --- | ---: | ---: |
| Original tightly packed | 9 | 11,720 |
| Retain slots and write only the changed window | 4 | 5,656 |
| Also reserve the five pending requests | 1 | 2,824 |

The last row includes the initial reservation. The five request identities
are supplied by the test. This measures the benefit of knowing the queue,
not the accuracy of route prediction. Every transition matched direct
rendering. After eviction, 151 retained versus 142 packed commands both
measured 0.049152 ms median GPU time at the station in three Apple Metal 3
runs at the available timestamp resolution. On the street view, GPU
selection took 0.082–0.090 ms versus 0.074 ms with CPU selection, while
encoding took 2–3 versus 27–38 microseconds. These are survey-only
measurements. The public renderer continues to use WebGL.

### Reusing WebGPU visibility across moving frames

The survey lab can retain indirect commands and compacted indices between
frames. It renders from the current camera on every frame. A refresh
expands all six culling planes by six metres. For each later camera, the
change in signed distance to a plane is affine, so its maximum over the
loaded bounds occurs at the corner selected by the signs of the normal
difference. Reuse is safe when all six maxima remain within the margin.
The comparison stays anchored to the last refresh. Refits, changed range
data, other visibility dispatches and batch changes invalidate reuse.
Call invalidate if the encoded work is discarded before submission.

Run `npm run test:survey-gpu`. The plane test agreed with exhaustive
corner checks on 1,001 views. A 96-frame street path translates, gradually
steers, then turns abruptly. All 96 views matched the uncropped reference
pixel for pixel, with coverage checks on the actual indirect commands.
The forward path refreshed 31 times, the reverse 32. The test also checks
refits and range changes with a stationary camera.

Mean GPU milliseconds for the survey on Apple Metal 3 Chrome, over four
traversals per run with balanced direction and mode order

| Run | Recalculate every frame | Reuse | CPU selection |
| --- | ---: | ---: | ---: |
| 1 | 0.11093 | 0.08574 | 0.09254 |
| 2 | 0.11012 | 0.07889 | 0.08437 |
| 3 | 0.09643 | 0.09124 | 0.10136 |

Each frame repeats the same decision eight times for timestamp precision,
including eight dispatches on a refresh. CPU selection uses the same
WebGPU render pipeline. Timings exclude JS encoding. Individual traversals
varied enough to reverse the ordering. These are small absolute differences
for a synthetic path using the simple survey shader. Full-scene GPU time
and sustained energy use still require separate testing.

### Captured ride cameras and visibility costs

Run `npm run profile:survey-rides` with hardware Chrome. For the WebGL
CPU experiment alone, run `node tools/survey-ride-profile.js`. A temporary Vite
transform captures the main seat camera and the actual batched survey
draws (including roads) during replay. It excludes auxiliary cameras and
meshes with custom callbacks. The three routes run independently. The
capture starts 4.5 seconds after boarding, so timing can shift the path.

The CPU experiment replays 180 frames synchronously at each margin,
rotating order across 24 sweeps and discarding the first six. It uses
the WebGL selection code with a counting multi-draw stub. On a hit it
credits the previous triangle count and skips the callbacks. This
estimates potential CPU savings before cached draw submission, driver
costs, additional GPU work or maintaining separate auxiliary-pass caches.
A separate untimed replay checks the intervals for overlap, hidden faces
and coverage of every potentially visible cluster at all four margins.

The WebGPU experiment loads all 39 base sheets in a fresh document and
uses the captured camera matrices. It checks every image against direct
rendering and checks command coverage, then repeats the four traversals
described above. The geometry and shader differ from the live scene.
Compare timings within each experiment only.

Chrome on Apple Metal 3, median WebGL selection microseconds per frame
and mean triangles for the captured draws in the validated run

| Ride | Current µs | 6 m cache µs | Current triangles | 6 m triangles |
| --- | ---: | ---: | ---: | ---: |
| Bus | 25.56 | 4.44 | 220181 | 222020 |
| Tram | 25.00 | 1.67 | 229868 | 232002 |
| Train | 16.11 | 1.67 | 189389 | 191111 |

Mean WebGPU milliseconds per frame, two independent captures per ride.
All 540 images in each capture contained geometry and matched exactly.

| Ride | Fresh compute | Reuse | CPU selection | Refreshes per 180 forward frames |
| --- | ---: | ---: | ---: | ---: |
| Bus | 0.133 / 0.120 | 0.101 / 0.106 | 0.106 / 0.096 | 43 |
| Tram | 0.122 / 0.124 | 0.113 / 0.103 | 0.106 / 0.108 | 3 |
| Train | 0.115 / 0.116 | 0.094 / 0.089 | 0.080 / 0.078 | 5 |

Reuse reduced GPU time against fresh compute in all six samples. CPU
selection still won both train runs and the bus and tram ordering changed
between captures. The WebGL opportunity was under 0.024 ms per frame
with about 1% more triangles at six metres. Keep this experiment outside
the public renderer while investigating larger costs.

### Throttled 3D handoff costs

Run `node tools/trackpad-profile.js --stress --deep --monitor --slow --survey-light-cost --handoff lighting`.
Repeat with `--reverse-cost` to reverse the assignment of treatments to
frames. Substitute `--world-cost` or `--survey-cost` for the layer and
municipal comparisons. The handoff group selects nonregional city draws
above 850 m during region, return, repeat and reenter. It excludes the
MapLibre context. The experiment is unavailable inside release gates.

Chrome with four reported cores and 4× CPU throttling, mean / p95 GPU ms
for the whole city frame. The first two comparisons ran separately.

| Handoff | Full | First omission | Second omission | Third omission |
| --- | ---: | ---: | ---: | ---: |
| Scene | 2.52 / 5.91 | Trees 2.39 / 6.09 | Local ground and roads 2.34 / 5.98 | Remaining survey draws 1.32 / 2.99 |
| Municipal | 2.95 / 7.97 | Photos alone 1.48 / 2.92 | Solid 1.41 / 2.64 | Hidden 1.12 / 2.24 |

The lighting diagnostic keeps the base geometry, material defines and
distance-dependent program choice, changing one fragment operation at a
time. The shadow variant retains the horizon fallback and skips the sun
depth lookup. The generated-surface variant bypasses the placeholder
facade and roof replacement block. The third variant bypasses airlight.

| Handoff mean GPU ms | Full | No sun lookup | No airlight | No generated surfaces |
| --- | ---: | ---: | ---: | ---: |
| Forward | 1.296 | 1.337 | 1.441 | 1.507 |
| Reverse | 3.003 | 2.951 | 2.727 | 2.785 |

Each treatment had 47–49 samples. The large baseline variation and
reversal of the differences preclude attributing the cost to any one
effect. These adjacent-frame tests estimate opportunities only.

An alternative classified runs of constant or fitted UVs separately
from photographed surfaces and specialized the distant program for each.
Five matched compact frames at the home pose differed on 10 of 15,992,340
channels, none by more than 20 levels. On timed pans the mean fell from
2.896 to 2.720 ms in one order but rose from 2.242 to 2.608 in reverse.
Draw calls increased from 93–94 to 163. Rebatching disjoint ranges within
a material run still gave handoff p95 of 7.126 vs 6.058 ms on the paired
trackpad replay. The split implementation was discarded.

### Compact daylight cache dimensions

Daylight gestures on the single-sample path draw natively. The stationary
colour and depth textures therefore need no overscan. Night retains its
24-pixel border so starting a pan does not resize the target.

Run `node perf-lab.js --padding-pair --images` with and without
`--portrait`. The control keeps the old border. The lab checks the actual
border and separates GPU timers by capture age. The timing run below
omitted readback (`--images`) and used Chrome on Mac with four reported
cores. Each treatment covered 272 frames.

| View | Target pixels | Captures | Capture mean ms | Restore mean ms |
| --- | ---: | ---: | ---: | ---: |
| Portrait | 508956 → 438300 | 42 → 41 | 1.779 → 1.515 | 0.272 → 0.252 |
| Landscape | 890145 → 799617 | 42 → 42 | 2.532 → 2.358 | 0.456 → 0.495 |

The nominal eight bytes per colour/depth pair save 552 KiB and 707 KiB
respectively before driver alignment. Overall timings varied. Portrait
p95 rose from 1.77 to 1.93 ms in the image run and fell from 2.11 to
1.69 ms in the timing run. All 96 stationary comparisons passed with
mean absolute RGB error below 0.03 for each group. A separate experimental
daylight pinch using five-tap reconstruction failed at first reuse
(3.14 RGB levels and 0.206% large errors). It remains disabled.

### Building depth prepass

Run `node tools/trackpad-profile.js --stress --deep --monitor --slow --handoff --survey-depth-cost`
and `node tools/ride-profile.js --survey-depth-cost --day`. Repeat the latter
with `--reverse-cost` in place of `--day` for night. The experiment
draws the selected ranges of each municipal sheet into depth before
running its colour shader. It preserves replacement cuts and multi-draw.
On the Apple GPU, mean whole-frame GPU milliseconds increased from
2.322 to 2.354 for opening pans, 2.377 to 2.600 for wide zooms and
2.635 to 2.757 for the return from the regional map. Nine of twelve
ride means increased. The extra pass stays in the lab.

### Diagnosing desktop GPU timing failures

Run `node tools/release-profile.js desktop --compare` after building. Explicit
comparisons retain any candidate CPU retry-band violation and report it after
all five observations. A hard failure such as incomplete coverage still
stops immediately. See the release timing policy above for GPU comparisons.
Each trackpad profile logs the count of valid city GPU samples, p95 and
number over the preset's p95 limit for each gesture. These diagnostics
use the same selected frames and percentile convention as the overall gate.

For df8b149, a paired desktop replay measured candidate p95 values of
7.283, 7.205 and 7.098 ms against 6.894 and 3.832 ms for f9475c5. All
had zero gaps. The candidate median exceeded 6.5 ms. On the last candidate
trace the two opening pans contributed 35 of 88 over-limit observations
and street movement contributed 33. The trackpad suite uses the local
Vite build, which serves original imagery on both versions. The compact
Pages transfer reduction is measured separately.

### Stationary street scenery on single-sample devices

After warmup, a stopped map camera between 22 and 850 m can retain
terrain colour and depth for less than 46 ms at a target of 30 Hz or
higher. The renderer still draws vehicles, pedestrians and overlays
every tick. Nearby scenery such as foliage and water can update at
20 Hz at a steady 60 FPS or 15 Hz at 30 FPS. Motion, turns, projection
changes and tile attachment invalidate reuse. Walk, rides, active
gestures and very close map views stay native.

Run `node perf-lab.js --street-settle --images --portrait` and repeat with
`--night --short` in place of `--portrait` for landscape image checks.
On a Mac running Chrome with four reported cores, all 384 comparisons
passed. Each view and lighting group averaged less than 0.074 levels of
absolute RGB error on restored frames. Daylight portrait timings include
both captures and restores at the lab's 60 Hz target.

| View | GPU mean ms, native → cached | GPU p95 ms, native → cached |
| --- | ---: | ---: |
| Station forecourt | 1.829 → 0.970 | 2.22 → 2.15 |
| Junction | 1.236 → 0.596 | 1.36 → 1.73 |
| West platforms | 1.181 → 0.969 | 2.60 → 2.84 |
| Market | 1.118 → 0.693 | 1.52 → 1.46 |

The extra resolve for multisampled scenery raised night p95 from 8.13
to 9.33 ms at the station and 6.97 to 8.09 ms at the market. That
experiment stays behind `--street-settle --desktop` in the lab. Run
`node tests/aerial-cache.test.js` for exact capture expiry and movement tests.

### Traffic at 60 FPS over cached scenery

A view at rest used to draw 30 pictures a second from 110 m and 12 from
500 m, so vehicles stepped. Now it draws 60 (30 on compact devices) up to
1,550 m and 15 beyond, where a car at 50 km/h moves about half a CSS pixel
from one picture to the next. The scenery comes from the cache: drawn
again 20 times a second below 500 m, 10 times below 850 m, twice above.
Measured on an M4 Pro at 2880x1800, whole frames with a wait for the card
after each, milliseconds for one second of city:

| View at rest | Pictures and scenery a second | ms, processor alone |
| --- | --- | --- |
| Rooftop, 260 m | 30 and 30, now 60 and 20 | 430 to 424, 99 to 134 |
| 700 m | 12 and 12, now 60 and 9 | 118 to 377, 25 to 59 |
| Opening view, 1,370 m | 12 and 2, now 60 and 2 | 83 to 221, 17 to 67 |

So the rooftop view costs what it did, and no view at rest costs more than
that one. In the cached picture the city covers part of a pixel against the
sky, and shadows under vehicles have a depth offset, because the cache has
one depth for each pixel. 0.03 % of the pixels differ visibly from a native
picture. Overhead wires no longer cross a train in front of them, since they
leave no depth.

### Matched ride rendering and energy

Run `node tools/ride-profile.js --tram --compare-render=f9475c5 --images` to
compare the current renderCity call and pipeline with that revision on
the same scene and camera. Each pipeline draws twice. The lab checks
pixels, submitted work and clock stability at four poses per boarding.
Omit `--images` for alternating ABBA timing without readbacks. Asset
selection and simulation use the current code throughout. The release
gate still tests whole builds separately.

Moving the shared clock out of the sky draw made 24 matched Tram 1T and
Bus 69 poses byte-identical across four passes each. Before that change
two consecutive renders of the same boarding frame differed in 277,141
channels as readback advanced wall time. Eight mirror comparisons and
ten city surface comparisons passed without the lab clock freeze.

After building on Apple Silicon, `sh gpu-profile.sh --rides --tram`
pairs whole meter intervals with the ride GPU timers. The recorded GPU
power includes other processes. Three Tram 1T runs on one build measured
1.640, 1.679 and 2.444 W at GPU p95 of 9.843, 6.135 and 5.034 ms.
The lowest two active states accounted for 51.5%, 37.5% and 9.3% of
active residency. All three full runs had 168 frames with no late frames.
This shows the variation in operating conditions. It cannot attribute
all timing differences to clock speed.

### Flat survey normal experiment

Run `node perf-lab.js --flat-pair --compact --sweep` and repeat with
`--reverse`. Both versions use the distant shader. The full treatment
disables perspective interpolation of the per-triangle normal. In both
orders all ten matched frames were identical. Mean GPU ms changed from
2.325 to 2.684 and 3.117 to 2.603 at night, 2.319 to 2.820 and 1.611
to 1.654 by day. The experiment stays out of the public renderer.

### WebGPU survey texture filtering

Run `npm run test:survey-gpu` for the exact visibility suite followed by
`node tools/survey-gpu-check.js --mips`. The latter builds RGBA8 mip chains on
arrival for the 39 base sheets and five streamed station replacements.
Each 8×8 workgroup can generate three successive levels in shared memory.
Odd dimensions use area weights and single-level dispatches to retain
the last row and column. The smallest dimension can reach one first.
The original CPU comparisons covered every mip channel on five shapes
and permitted 1.5 levels of rounding error. The largest error was one.

At revision 5529330, Chrome on Apple Metal 3, 48 compute passes per method in ABBA order,
mean GPU milliseconds excluding image decode, upload and JS encoding

| Size | Dispatches per chain | One level per dispatch | Fused when aligned |
| --- | ---: | ---: | ---: |
| 512² | 9 → 3 | 0.0396 | 0.0205 |
| 1024² | 10 → 4 | 0.0860 | 0.0546 |
| 1024 × 937 | 10 → 10 | 0.0724 | 0.0765 |

The last shape runs identical kernels. Timer granularity is about 0.066 ms.
The additional levels on 39 base sheets at 512² cost about 13 MiB before
driver alignment.

The image check compares the original base-level sampler with trilinear
filtering and up to 4× anisotropy, using the same indirect draw plan.
Reference RGB averages 16 jittered base-level renders on a 4×4 grid.
Motion measures RMS channel change after shifting each axis by 0.125
pixel. It includes genuine edge motion. Only fully covered samples count.
Both errors must stay within 1% of baseline, with at least 2% improvement
in reference error at home. Timing uses 64 samples per mode, eight draws
per sample, including culling, without readback.

| View | Reference RMS | Motion RMS | Mean GPU ms |
| --- | ---: | ---: | ---: |
| Home | 9.03 → 8.41 | 10.55 → 9.81 | 0.193 → 0.181 |
| Approach | 6.06 → 5.80 | 7.13 → 6.80 | 0.110 → 0.113 |
| Street | 3.82 → 3.82 | 4.96 → 4.96 | 0.091 → 0.094 |
| Station with detail | 4.67 → 4.23 | 5.77 → 5.31 | 0.254 → 0.202 |
| Façade with detail | 0.79 → 0.64 | 0.99 → 0.90 | 0.330 → 0.304 |

Filtered colour was sensitive to draw order and the first repeated draw
on this GPU. The original level-zero test still requires byte-exact
output across visibility modes. Filtered comparisons separately validate
coverage, command contents and reconstruction error. These are survey
lab results only. The public WebGL renderer already uses mipmaps.

### Irregular WebGPU detail pages

Run `node tests/survey-mips.test.js` for the dispatch schedule. It reads all
detail manifests and the dimensions from each WebP header, checks group
alignment and checks every width and height from 1 through 128. For a
single upload of each of the 305 detail photos, dispatch counts fell on
every page. Resized heights here are estimates rounded to the nearest
pixel. Actual image decoding can round differently.

| Width | Previous dispatches | Current dispatches |
| --- | ---: | ---: |
| 1024 | 2848 | 1547 |
| 1536 | 2780 | 1460 |
| Native | 3109 | 1705 |

All source pages have even width. For an odd height of 2h+1 the first
reduction uses three row weights proportional to h−p, h and p+1 at
output row p. Up to two further reductions share the same workgroup
when the intermediate dimensions halve exactly. A single 16×16 group
finishes the final four levels in 8 KiB of alternating working storage.
Square power-of-two atlases retain the original dispatch schedule.

Run `node tools/survey-gpu-check.js --mips` and repeat with `--reverse`.
The control now uses the earlier three-level schedule with the general
area filter for odd dimensions. The candidate uses the new schedule.
Each column gives mean GPU ms for 48 synthetic page builds per treatment
on Apple Metal 3 Chrome. The test excludes pipeline compilation, dispatch
encoding, image decoding and upload. The two square rows run identical
kernels in each comparison and illustrate timing noise.

| Texture | Dispatches | ABBA | BAAB |
| --- | ---: | ---: | ---: |
| 512² | 3 → 3 | 0.0314 → 0.0396 | 0.0369 → 0.0505 |
| 1024² | 4 → 4 | 0.0806 → 0.0887 | 0.0710 → 0.0737 |
| 1024 × 937 | 10 → 4 | 0.1652 → 0.0751 | 0.0983 → 0.0519 |
| 1024 × 130 | 8 → 4 | 0.0328 → 0.0177 | 0.0396 → 0.0287 |
| 1024 × 253 | 10 → 6 | 0.0655 → 0.0314 | 0.0792 → 0.0423 |
| 1024 × 1012 | 10 → 5 | 0.0765 → 0.0532 | 0.1352 → 0.0969 |
| 1024 × 931 | 8 → 5 | 0.1980 → 0.0915 | 0.0969 → 0.0560 |
| 1536 × 1406 | 10 → 7 | 0.1516 → 0.1092 | 0.1993 → 0.1297 |

The reverse run includes CPU readback checks at all six irregular sizes.
Every channel of every generated level was within 1.01 of the reference
at these sizes. The suite also checks smaller odd textures and collapsed
axes with the original 1.5 tolerance. These savings apply to texture
generation on page arrival in the WebGPU lab. Public WebGL is unchanged.

### Prediction during continuous camera movement

Run `node tests/page-lookahead.test.js`. Held travel requests tiles roughly
every 180 ms but defers alternate detail scans. Previously the skipped
tick erased the first prediction, so none of four Fly crossings issued
a speculative request. Keep the candidate only while the forecast
remains valid, the 550 ms confirmation window is open and demand is
idle. A skipped scan cannot count as confirmation. The next actual
ranking still has to choose the same page. One speculative pair remains
the global limit. The regular pan and route horizons are unchanged.

Four level flights cross the central tile at 38.4 m/s in both directions
along each axis with two resident detail slots. The test uses a mock
decoder and real manifests, source sizes and geometry. At zero transfer
delay the active sequences and decode counts match demand-only loading.
At a simulated 540 ms delay the following counts sum wanted but absent
pages every 180 ms. They do not measure displayed frames.

| Forecast after deferral | Missing samples | Adopted pairs | Extra source bytes |
| --- | ---: | ---: | ---: |
| Previously | 170 | 0 | 0 |
| 0.85 s | 105 | 30 | 0 |
| 1.05 s | 83 | 32 | 0 |
| 1.20 s | 77 | 33 | 6020 |
| 1.35 s | 79 | 32 | 360836 |

The release test requires at least 30 adoptions, at most 55% of
demand-only misses and at most 1% extra bytes. The existing recorded
rides and pan still measured 147 → 65 missing samples.

Run `node tools/fly-stream-check.js` for the Chrome integration check. A
temporary Vite hook sets the initial eye once. A held W key drives the
rest of the flight. The browser reports an eligible 10 Mbps connection
to the scheduler and loads local assets at normal speed. The check
counts both skipped and completed scans and requires actual adoption.
Two early requests were adopted after 733 and 366 ms in one run.

### Forecasting a Fly descent

At the original orbit pitch, holding W over level ground keeps the map
focus stationary. The planar velocity test alone issued zero speculative
requests on 72 simulated descents. The Fly predictor now measures the eye
and range on two consecutive intervals, rejecting turns, stalls, sideways
motion and implausible speeds. Fly speed scales with range, so the
forecast uses the measured logarithmic rate of change. Page ranking tests
the translated frustum, projected foreground roof intersection and
predicted distance. The current view and demand ranking stay unchanged.

Run `node tests/page-lookahead.test.js` for six central-tile locations, four
headings and three pitches. Each trace starts at a range of 290 m.
At zero transfer delay, the active sequences and decode counts match.
With 540 ms simulated transfers and 180 ms ticks, 720 missing samples
preceded movement in each group. The table excludes those cold samples.
The test caps additional source bytes at 1% in each group separately.

| Held W time | Missing samples during motion and settling | Additional source bytes | Adopted requests |
| --- | ---: | ---: | ---: |
| 3.60 s | 334 → 312 | 0 | 10 |
| 1.08 s | 82 → 80 | 1,074,496 | 1 |
| 1.62 s | 111 → 99 | 1,089,282 | 6 |
| 2.16 s | 305 → 287 | 0 | 8 |

Each of the two shorter runs with extra bytes had one unused prediction
in 72 traces. The fixed 550 ms forecast trades some lead for less waste.
A 1.05 s forecast reduced the longest group's total by 127 samples but
requested 19,989,658 extra bytes on 1.62 s stops, about 12% of demand.
The simulation estimates scheduling on flat terrain. It does not measure
the duration of an on-screen artifact or device frame time.

Run `node tools/fly-stream-check.js --dives` for four held-W descents in
Chrome over real terrain. The fixture injects each starting pose, then
the normal Fly camera and collision checks run. Two early requests in
one run were adopted after 368 and 367 ms. Without the flag the original
level crossing still runs.

### Faster manual flight

Fly covers one camera range per second with a 20 m/s floor. Shift triples
that speed. Near buildings a single step stays within the 180 m swept
collision test. Walk and run speeds remain 1.7 and 5 m/s. Run
`node tests/camera.test.js` for diagonal speed, both Shift keys, 30/60/120 Hz
integration and a two-metre obstacle. In `node tools/navigation-check.js`,
Chrome measured 1.00, 3.00 and 1.00 ranges per second before, during
and after Shift while strafing.

The earlier 38.4 m/s and slow descent traces remain as regression cases.
At sustained speeds over 60 m/s, eligible Fly forecasts refresh municipal
detail selection on the intervening tile tick with a 660 ms lookahead.
Upload spacing remains unchanged. Four 80 m/s crossings at 540 ms transfer
delay adopted 29 requests, reducing missing samples from 174 to 93
without extra source bytes. Faster dives require one additional tick
of continued descent after the second page vote. In 72 approaches per
stop time, 0.72, 0.90 and 1.08 s stops recorded 802 → 802, 960 → 921
and 1004 → 957 missing samples including cold demand. There were no
extra source bytes in these groups. Run `node tests/page-lookahead.test.js`
for both sets. The Chrome `--dives` fixture now includes six descents
because each one crosses the model in fewer ticks.

### Hardware filtering for WebGPU page generation

Run `node tools/survey-gpu-check.js --mips` and repeat with `--reverse`.
Both treatments now use the same fused schedule above. A uses explicit
loads and B uses hardware linear filtering. A 2×2 block needs one
sample. A 2×3 block needs two overlapping bilinear samples, each
contributing half of the result. Odd widths, collapsed heights and
the four-level tail retain the general filter.

On Apple Metal 3 Chrome, summing the mean GPU time of one build at
each of the eight sizes above (48 builds per size per treatment)

| Order | Explicit loads | Linear sampler | Reduction |
| --- | ---: | ---: | ---: |
| ABBA | 0.5980 ms | 0.5448 ms | 8.9% |
| BAAB | 0.6308 ms | 0.5830 ms | 7.6% |

14 of 16 comparisons improved. The 1024×1012 ABBA and 512² BAAB
samples slowed by 0.0027 and 0.0055 ms respectively. All 32 test
dimensions passed CPU readback within 1.5 channel units at every
level. Five rendered views passed the coverage, image error and
subpixel motion checks in both orders. These measurements cover page
generation in the WebGPU experiment only. They exclude upload and
pipeline creation and do not predict frame rate in public WebGL.

### Mixed-width WebGPU survey indices

The 39 base sheets contain 481,127 triangles. Four need 32-bit indices.
The other 35 now keep their original 16-bit indices in GPU memory.
Wide clusters occupy the beginning of the shared allocation. Render
bundles still issue commands in manifest order. The compute pass uses
one cluster boundary and reserves temporary space in 16-bit units.
Partial final words are padded outside the draw range. The scratch
fraction remains 25% of source storage rounded up to a whole narrow
cluster. The separate reservation counter gained four bytes for the
boundary.

| Allocation | All 32-bit bytes | Mixed bytes |
| --- | ---: | ---: |
| Cluster-aligned indices | 5,780,352 | 3,802,176 |
| Compaction scratch | 1,445,376 | 950,592 |
| Combined | 7,225,728 | 4,752,768 |

Run the checks in `npm run test:survey-gpu`. Chrome on Apple Metal 3
read back all source indices against CPU originals and forced fragmented
draws with odd final triangles in both formats. The moving reorder and
restore sequence and ten detail transitions also passed.
`npm run profile:survey-rides` matched all 540 captured views with
nonempty direct draws. Mean GPU milliseconds with visibility reuse
were 0.116, 0.125 and 0.114 for bus, tram and train. CPU selection
took 0.101, 0.099 and 0.085 respectively. The 34.2% saving applies to
index and scratch storage in the experiment. No frame rate improvement
or change to public WebGL is implied.

### Sharing detail corners across hard edges

Run `node tests/detail-flat.test.js` and `node tools/survey-batch-check.js --detail-flat`.
Repeat each with `--first` for the
[WebGL first vertex convention](https://registry.khronos.org/webgl/extensions/WEBGL_provoking_vertex/).
The browser experiment owns its WebGL context. It selects the convention
once before drawing. The normal comes from a private corner on each
triangle. Other corners share exact position and UV bits within the
same native texture span. No triangles are rotated or reordered.

The CPU fixture expands both versions and checks all 2,084,925 corners
against the original XYZUV and Float32 normals. It also checks span
ownership and every culling box. Every page shrank. The totals below
sum all 305 pages, which are never all resident at once. They exclude
textures, staging buffers, visibility data and temporary upload memory.

| Layout | Vertices | Attribute and index bytes |
| --- | ---: | ---: |
| Original | 2,084,925 | 66,717,600 |
| Last corner | 1,105,259 | 39,538,138 |
| First corner | 1,296,191 | 45,647,962 |

Chrome on Apple Silicon rendered five station pages into a 960×600
target. All 18 views matched byte for byte in shaded photographic
colour, face normals and packed depth for both conventions. Each run
averaged 24 timed groups of eight draws of the scene per treatment
per distance after warmup. The six headings repeat in alternating
treatment order. The table gives paired changes in mean GPU µs per
scene relative to unindexed geometry in three independent runs.
Negative values are faster.

| Convention | 25 m | 120 m | 400 m |
| --- | --- | --- | --- |
| Last | +18.1 / +25.0 / +24.4 | −9.6 / −2.1 / −15.3 | −17.4 / −9.1 / −10.2 |
| First | −2.9 / −3.5 / −2.4 | −13.2 / −17.6 / −6.1 | −10.9 / −0.9 / −3.8 |

The first corner is the candidate for integration. The default convention
repeatedly lost at close range. This test uses a simple lighting shader,
fixed photographs and an isolated context. It excludes compilation time,
live wall regrouping, auxiliary cameras and the full municipal lighting
path. The public renderer still uses unindexed detail.

### Indexed detail in the city renderer

The decode worker now selects first-corner indexing when the renderer
exposes WEBGL_provoking_vertex. Unsupported devices and local decoding
retain the original layout. Only indexed detail meshes switch conventions
during rendering. The final callback restores the WebGL default after all
visibility ranges. Wall photo regrouping retains an immutable copy of the
original corner IDs on its first edit and transforms UVs by vertex ID.
The 31.6% byte reduction above excludes this copy, mutable UVs, textures
and transient worker allocations. It is not a reduction in transfer over
the network. The worker does additional work to compact each page.

Run `node tests/detail-flat.test.js --first` to check that no vertex is shared
across independently transformed texture spans, including all 14,172
native wall islands. The gate now tests this invariant instead of
requiring an extra copy of the wall manifest in each worker. The packaged
worker fixture checks both layouts on every page.

Run `node tools/detail-light-check.js` on hardware Chrome with the extension.
The test borrows live shader uniforms at Kirjatalo and isolates the
building mesh in two scenes. With the municipal shader's daylight flag
off and on, eight views and four photo states (0, 5, 2, 0), all 64
comparisons matched exactly. Native photos changed 28 captures and final
evictions restored the original image. The test checks the WebGL
convention after each render. It excludes other city meshes and
postprocessing. Run `node tools/detail-pages-check.js` after the Pages build
and repeat with `--fallback` to exercise local decode.

Indexed pages also require parallel shader compilation. The first page
starts compiling its material alongside the download, using the city's
render target format. A retained material keeps that program available
until its base sheet is disposed. A desktop gate observed one 50.1 ms
reverse-pinch interval. Two diagnostic runs with
`node tools/trackpad-profile.js --stress --deep --monitor --trace diagnostic`
before and after precompilation both recorded zero late frames. The first
reported a 10 ms GetProgramiv wait on regional re-entry that did not
appear in the second run's peak tasks. Neither trace establishes the
cause of the original gap.

### Indexed detail worker workspace

Run `npm run build:pages`, `node tests/packed/compiled-detail.test.js` and
`node tools/detail-decode-profile.js` in a checkout with commit bb179a3.
The Chrome profile bundles the decode handlers from that revision and
the current source with the same compiler. Each order gets a new
browser worker, one verification sweep, four warmup sweeps and ten
measured sweeps per handler. The 305 HSD1 buffers are already inflated
and resident. The test bypasses bitmap decoding and message delivery.
The packaged worker test separately detaches each transferred output.

| Order | Original median per sweep | Reuse median per sweep |
| --- | ---: | ---: |
| ABBA | 71.15 ms | 61.45 ms |
| BAAB | 69.95 ms | 60.85 ms |

All 46,172,914 bytes of positions, UVs, normals, indices and culling
boxes agreed in each order. The worker now writes one normal per
triangle directly into the final buffer. It reuses the expanded
corner storage and aliases the codec dictionary with a 16-bit vertex
hash table after expansion. A trial carrying both dictionary IDs
through decoding took 70.55 and 71.0 ms and was discarded.

An untimed pass after warmup counts temporary backing bytes requested
by explicit numeric ArrayBuffer and typed-array constructors, excluding
returned arrays. Across all pages these fell from 100,319,798 to 10,980
bytes. The retained workspace grows by powers of two to a maximum of
1,703,936 bytes in the decode worker. These are cumulative allocation
counts, not peak memory or total heap sizes. Unindexed and main-thread
fallbacks keep dedicated output buffers.

### Comparing packaged ride builds

After `npm run build:pages`, run `node tools/release-profile.js day --pages`
or substitute `night`. This extra diagnostic serves dist-pages and
the local origin/gh-pages commit on the actual Pages base path from
separate preview servers in sequence. It forces a five-run comparison
and retains the normal ride checks. Fetch gh-pages first if the local
tracking ref is stale. Regular release profiles continue to build both
source revisions with Vite. Those profiles use raw detail geometry,
so they cannot directly time the compiled HSD1 path.

The first packaged day comparison of d7037b4 against 80607eb gave
Bus 69 median GPU p95 7.863 ms vs 6.269 and 9.188 ms, and Train I
7.874 ms vs 7.362 and 7.935 ms. Both had exceeded the relative
threshold in an earlier raw-data replay. No repeatable slowdown was
observed in this packaged comparison.

### Sustained Bus 67 replay on the Pages build

After building dist-pages, run `sh gpu-profile.sh --sustained --pages`
on Apple Silicon. Repeat separately with `--portrait` for desktop WebKit
with an iPhone viewport. Run `node sustained-energy.js <trace-directory>`
on each output. A browser energy CSV alone also works for the same
five-minute daylight replay without host counters. Run
`node tests/sustained-energy.test.js` for coverage and pairing checks.

Compare five-second windows after startup with windows two replay loops
(176 seconds) later, matching width and target cadence within 1.5 seconds
of the same replay phase. Timing is relative to the monitor start. Inspect
whole-trace and minute totals too, since an interruption or resolution
change can exclude a pair.

On one Mac with build 4ed549f, each comparison covered 16 pairs of
windows, about 80 seconds per pass. Thermal pressure stayed nominal.
GPU watts include all host activity with about 95% sample coverage.

| Browser | Late / total frames | Worst gap | Matched FPS | Host GPU W |
| --- | ---: | ---: | ---: | ---: |
| Chrome, 1766 px | 6 / 18002 | 83.4 ms | 59.99 → 59.99 | 3.78 → 4.19 |
| WebKit, 480 px | 19 / 17907 | 361 ms | 59.73 → 60.00 | 1.45 → 1.38 |

WebKit had 18 late frames in minute one and none in the last two minutes.
Its GPU timer was unavailable. Chrome's measured GPU time fell from 198
to 170 ms/s even as host GPU watts rose. Neither run measures phone
thermals or battery drain.

Use `PROFILE_SECONDS=6 node tools/ride-stalls.js --pages --gl` to investigate
the opening separately. The 361 ms gap did not recur. The first 99 ms
gap followed a 33 ms callback. The next 63 ms gap followed a 52 ms
callback including 21 ms of street work and 23 ms rendering. Another
27 ms interval included three 4 ms texture uploads. These probes add
overhead and do not establish the cause of the original worst gap.

### Cold electronic stop panels

Run `PROFILE_SECONDS=1 RUNS=5 node tools/ride-stalls.js --passes` in desktop
WebKit. The phase trace now covers the first 110 marks so the stop load
can also be seen when it lands on a later frame. With the local Vite
build on bus 67 the time from assigning layers to updating guides was
12, 9, 8 ms before and 6, 5, 5, 5, 5 ms after. Median first frame CPU
was 61 → 56 ms. The next frame gap was 75–81 ms before and 72–91 ms
after. This small, sequential sample supports a saving in sign work,
with no clear improvement in worst frame pacing. It is not a phone test.

Batching canvas readbacks in groups of 8, 16 or 64 gave similar warmed
timings to individual reads. The packaged WebKit GL probe instead found
a 2–3 ms first use of bold monospace on four launches. Only the electronic
half now uses fixed column glyphs written directly to the pixel buffer.
The printed header and route card retain the canvas fonts. No new asset
request. The existing worker packs the same output as the main thread.

Run `node tests/stops.test.js` to check all 6481 names and route lists for
glyph coverage, address bounds and whole route wrapping, and 429 central
signs for byte-exact worker compression. 1434 panels use a second route row.

### Interleaved pedestrian draws

The animated body now uses one 27-float record and its pavement shadow
uses 13 floats. Each starts with translation, scaled yaw, vertical scale,
four joint angles and two pavement slopes. The body and shadow draws
have different ordering because the three body detail levels share a
single shadow batch. Each batch owns a fixed array and a reusable upload
range. The mirror can shorten the draw without shortening the upload
needed for the following main view.

The previous body was 37 floats and its shadow 23. This saves 80 of
240 bytes per person per update. With all three body batches active,
the maximum number of dynamic buffer updates drops from 24 to four.
Static mesh data and draw counts are unchanged.

Run `node tools/crowd-profile.js --check`. The expanded matrix and attribute
digest over 480 frames of main and reflection views matched the previous
layout at 8a3e787 on this Mac, with 65,909 actor samples and SHA-256
`4d506960e4ba9dc29864465a95bff665e9f970a2e2be16f2616351e0313f5692`.
The automated comparison uses exact sphere culling on the same host.
Run `node tests/crowd-hours.test.js` to check stream bounds, LOD transitions
and mirror counts. Walking, station and market tests read origins
directly. Run `npm run test:crowd` for actual instanced draws.

Over one desktop street sweep on each revision, Chrome development
sampling (`node tools/sustained-profile.js --desktop --profile`) attributed
32.53 → 5.88 MB to writeCrowd and 238.57 → 212.57 MB in total.
Separate production runs (`node tools/sustained-profile.js --desktop --allocation-budget`)
reclaimed 257.41 → 223.48 MB in 113 → 102 minor collections over roughly
1200 frames. Neither had a major collection. There was one frame gap
in both production traces. These measurements support lower transient
allocation. They do not establish faster frame times or phone power savings.

### Night contact shading and first boarding

The first interleaved build missed the Bus 611 first-street limit once,
and a paired night profile flagged GPU p95 on buses 611 and 69. Clipping
the physical shadow quad changed one channel by more than 20 levels on
the station comparison. Keep the full quad and depth interpolation.
Pixels beyond both foot capsules and the ambient disc can instead return
transparent black early at night. Daylight still evaluates the full
directional silhouette.

Run `node perf-lab.js --contact-pair --short`. The two night scenes
matched across 38,957,960 channels each, including a duplicate reference
draw. Marking the early return white changed 1,766,793 red samples over
five forecourt frames and 353,500 at the market. This checks coverage,
not the cost of the GPU branch.

Idle warmup now prioritizes instanced geometries alongside InstancedMesh.
Stop boxes avoid rest arrays and only write the eight matrix entries that
can vary for upright furniture. On `node tools/ride-profile.js --passes --bus`
the first stop phase was 1.8/1.8/2.0 ms before and 1.8/1.6/1.4 after.
In `node tools/release-profile.js night --compare` against 8a3e787 the full
Bus 611 boarding street phase was 4.8/6.1/6.8 ms versus 6.7/6.5 ms live.
One of the three Bus 611 runs had a 33.3 ms gap. The comparison passed.

### Reusing WebGPU geometry storage across detail pages

The survey lab rents aligned slices from two lazily created device buffers.
Read-only bounds, range lists and vertex streams share 512 KiB. Writable
indices, compaction scratch, indirect commands and reservation counters
share 96 KiB. Bind the exact byte ranges so WGSL array lengths and index
addresses stay local to each page. Adjacent free spans coalesce on eviction.
A page that cannot fit uses dedicated buffers for the affected streams.
Those buffers and the page photograph retire on eviction. After the last
page leaves, trim can release both shared buffers.

Submit every command buffer that references a page before retiring its
slices. Retire its recorded render bundles at the same time. Later writes
are ordered behind those submissions on the same queue. No per-page GPU
fence or readback is needed for rendering.

Run `npm run test:survey-gpu` and `node tools/survey-gpu-check.js --arena --reverse`.
The allocator test exercises 5000 mixed allocations and evictions. On
Chrome with Apple Metal 3 the station sweep and out-of-order replacements
made 77 requests with two buffers, no spills and 520,404 peak live bytes.
Twelve out-of-order transitions compared full RGBA hashes from dedicated
direct draws against pooled indirect draws. A deliberately tiny arena
also exercised index spill, stale handles and readback after reuse.

The separate throughput test uploads all 305 detail meshes in sorted file
order with five pages resident at once. Each arrival submits visibility
compute and a copy of the page's indirect commands. Read back once per
traversal. All 395 commands matched, 27 nonempty. This isolates geometry
admission and submission. It excludes network, decoding, photographs and
rasterization. The camera replays in `npm run profile:survey-rides` cover
base sheet visibility separately.

| Median of six warmed traversals per mode | Dedicated | Arena |
| --- | ---: | ---: |
| Buffer creations | 2135 | 116 |
| Submit, ms | 14.3 | 14.3 |
| Through readback, ms | 22.95 | 14.90 |
| Submit, reversed test order, ms | 13.9 | 14.1 |
| Through readback, reversed test order, ms | 22.90 | 14.80 |

Peak requested storage was 2,380,608 bytes. Peak reserved storage including
spill buffers was 2,619,228 bytes. These are logical buffer sizes, excluding
driver overhead and in-flight resources. The warmed run saves about 95% of
buffer creations and 35% elapsed time through readback. CPU submission
was effectively unchanged. The public WebGL renderer is unaffected.

### Streaming detail across moving WebGPU views

Run `npm run profile:survey-rides -- --stream` in hardware Chrome. This
correctness check captures the same bus, tram and train cameras as the
base replay. It considers all 305 detail pages across the 39 base sheets.
It extrapolates eye motion by 24 captured frames (capped at 40 m), resets
velocity at cuts, favors the current frustum and gives resident pages a
24 m retention bonus. Up to two geometry/photo pairs can load concurrently.
Keep four pages resident and upload at most one replacement per frame.
The old page stays available while its replacement loads. Obsolete results
are discarded before admission.

Record the actual page transitions and SHA-256 of every 1152 × 720 RGBA
frame. Replay the same transitions with dedicated buffers and direct
draws, then replay without detail to require a visible change on each
ride. Release every slice and verify that trimming frees both slabs.

In one Apple Metal 3 Chrome run all 540 frames matched the dedicated
reference. Visible detail changed 166 bus, 180 tram and 176 train frames
relative to base alone. Nine admissions and five evictions used five
buffer creations for 63 requests with 1,047,444 peak reserved geometry
bytes including spills. Photo textures are separate. Page arrival times
vary. Readback and hashing serialize this experiment, so these numbers
cannot establish a frame rate, prediction benefit or public WebGL speedup.

### Triangle-at-a-time position decoding

After building Pages, run `node tools/detail-decode-profile.js --sheets` and
`node tools/detail-decode-profile.js --codec` with commit 9e3e5de available.
The first measures the compiled base sheet reader in a Chrome worker.
The second measures indexed close-up pages through the decode handler.
Both alternate old and current code on already inflated buffers and
compare all vertex, index, normal and culling box bytes before timing.

| Median per sweep | 9e3e5de | XYZ decoder |
| --- | ---: | ---: |
| 39 base sheets, ABBA | 43.05 ms | 41.40 ms |
| 39 base sheets, BAAB | 43.15 ms | 41.20 ms |
| 305 detail pages, ABBA | 60.50 ms | 57.55 ms |
| 305 detail pages, BAAB | 60.95 ms | 57.20 ms |

The HSL4 position path unpacks three tags per triangle and advances three
integer accumulators with 32-bit wraparound. Texture coordinates and older
formats retain the generic path. The file format and asset data stay the
same. All 27,641,274 base and 46,172,914 detail output bytes matched.
A trial linking corners by dictionary position to replace the base vertex
hash took 45.75–46.25 ms against 42.75–43.5 ms, so the hash stays.
These timings exclude decompression, network, bitmaps, IPC and rendering.

### Buffered ride prediction

Mounted cameras can use position and bearing reports already received
for the next 0.75–2.5 seconds of playback. Sample through a private
cursor, keep the current rail alignment offset and rotate the lens around
the vehicle. Only the speculative ranking sees the transformed frustum.
The route and velocity fallback stays current when the buffer runs out.
The single speculative pair, confirmation, network and cooldown rules
are unchanged.

Run `node tests/page-lookahead.test.js`. Eight central Helsinki bus and tram
recordings use the portrait seat camera over flat ground with raw
headings, a 180 ms scan and two resident pages. The live simulation
withholds fixes beyond playback time plus 2.6 seconds (three seconds
of playback delay less 400 ms reporting delay). The full replay uses
the entire recording. Both use a stub decoder and fixed transfer delay.
At zero delay both match the demand-only active sequences and decode
counts. A separate rail-offset test checks cursor isolation.

| Buffer | Delay | Missing page samples, demand / route / buffered | Extra source bytes vs demand | Speculative bytes never activated |
| --- | ---: | ---: | ---: | ---: |
| Replay | 540 ms | 183 / 106 / 76 | 0 | 0 |
| Replay | 1080 ms | 348 / 202 / 160 | 811602 | 0 |
| Live simulation | 540 ms | 183 / 108 / 96 | 23058 | 23058 |
| Live simulation | 1080 ms | 348 / 207 / 184 | 23058 | 23058 |

Earlier arrivals can expose another wanted page while the camera is
still nearby. The extra replay page at 1080 ms became resident. Source
bytes count raw geometry and photographs before caching and transport
compression. The test caps unactivated speculation at 1% and overall
extra requests at 2% of demand bytes. The two delayed cases must improve
on the route baseline by at least 15% for replay and 5% for simulated
live playback. These counts measure availability at page scans, not FPS.

### Paired trackpad power diagnostics

After `npm run build`, use `sh gpu-profile.sh --compare desktop` or
substitute `throttled` on Apple Silicon. The diagnostic uses the same
five alternating Chrome launches as the forced release comparison. After
each browser closes, preserve the frame monitor CSV and replay JSON in
the meter directory. Join GPU timers by navigation-relative timestamp,
then use the navigation time origin to select only complete meter bins
inside pan through back, and pan through street. Exclude the subsequent
regional handoff. No browser hooks or qualification limits change.
Run `node tests/gpu-residency.test.js` for timestamp and coverage checks.

At cf0bf8d a desktop comparison failed with a median candidate GPU p95
of 5.489 ms against 3.434 and 3.533 ms at c23b547. A second forced
comparison with the meter passed at 3.872 vs 3.642 and 5.284 ms. Within
its shorter city interval the same candidate recorded the following.

| Candidate trial | P15 share of active time | Host GPU mJ/frame | City GPU p95 ms |
| --- | ---: | ---: | ---: |
| 1 | 62.9% | 14.46 | 3.641 |
| 3 | 17.2% | 8.10 | 4.771 |
| 5 | 73.5% | 32.94 | 3.436 |

All figures include system-wide power state changes and other applications.
The timings vary even for identical code. This does not isolate a cause
for the initial miss or show an energy improvement. The optional meter
does not participate in normal releases.

### Route geometry and startup index

The Pages compiler stores each GTFS coordinate as a delta in units of
0.00001 degrees, exactly the precision of the exported route files. It
rejects inputs that would lose digits. Signed variable-length integers
follow a UTF-8 header of headsigns, counts and ordered stop names. Each
line has its own hashed gzip payload. Decode directly into the requested
map projection. Cache the projected patterns across selections. For a
vehicle outside every pattern's 100 m match radius, the distance to the
nearest segment minus 100 m is a safe radius for reusing a miss.

Replay lines and both overview metro lines remain directly indexed.
The 302 other paths share a 5,318 byte hashed directory, requested at low
priority on the first fresh live reports or on demand. Live selections
before the directory arrives may have to wait for this lookup. The
initial module table shrank from 72,850 to 54,979 source bytes. Across
462 lines, 418,016 geometry points and 29,676 stops, gzip level 9 on
the original JSON totals 2,134,481 bytes versus 1,058,495 bytes of
compiled route payloads. A client only downloads selected routes.

After building Pages run `node tests/packed/route-codec.test.js` for hashes, index
coverage, exact round trips, malformed files and route match boundaries.
Run `node tools/route-pages-check.js` for a direct bus 67 seat load and a
simulated live 21N selection via the packaged search UI. The test
replaces only the live report worker and disables service workers.

### Live worker startup cost

The previous opening budget counted 429,803 gzip bytes at 4bf930e but
omitted the MQTT worker loaded on ordinary live visits. Its 351,018 byte
bundle alone compressed to 108,014 bytes at level 9. Include this worker
in the existing 430,000 byte limit and cache-only bootstrap inventory.
The replay shortcut still skips starting this worker.

The dedicated HFP client implements only the clean-session, receive-only
QoS 0 subscription used by the app. It processes complete packets directly
in the incoming WebSocket buffer. Fragmented packets use one lazily
allocated 65,540 byte workspace. Unexpected controls and packet bodies
over 64 KiB close the connection and restart after ten seconds. The
connection timeout is nine seconds, keepalive 60 seconds and ping
interval 30 seconds. The recorder still uses MQTT.js. See the
[MQTT 3.1.1 specification](https://docs.oasis-open.org/mqtt/mqtt/v3.1.1/mqtt-v3.1.1.html)
for packet framing and WebSocket transport.

Run `node tests/hfp-stream.test.js` and `node tests/hfp-batch.test.js` offline.
Use `node tools/hfp-verify.js` for a network diagnostic against the parser
used by MQTT.js on identical WebSocket messages. One 65 second run
matched all 69,857 topics and payloads in order with two ping replies
on one socket. A separate `node tools/live-profile.js` Chrome run recorded
1,085 reports/s in 14 batches/s, verified page suspension and resume
and checked that forced replay received zero reports. The Vite worker
measured 2,387 bytes, 1,242 gzip. Bundle measurements exclude network
protocol overhead, cache hits and unrelated assets.

### Compiled map layers and packaged gesture replay

Pages compiles the five local map layers into ordered rings with signed
coordinate deltas, per-layer style tables and building IDs. External
OpenFreeMap tiles still use the standard vector reader. Each tile worker
borrows one 23,716-byte terrain grid until the last reflection read.
Run `node tests/surface.test.js` and `node tests/tile-package.test.js` for coordinate
and mesh parity across the 56 local tiles. After a Pages build,
`node tools/tile-grid-check.js` checks transfer, failure and reuse in Chrome and
WebKit. Use `node tools/tile-compare.js /path/to/previous/dist-pages` with a
baseline that supports transferred grids. It runs both compact workers
with identical synthetic elevations in Chrome, alternating order by tile,
and hashes the daytime ground pixels and top-level typed arrays.

Compared with bcdd593, the 56 packages shrank from 2,791,633 to 2,433,643
bytes and Central Station from 96,026 to 80,234 bytes. The worker grew by
552 gzip bytes. Five local Chrome pairs gave median total times of 1,665
and 1,593 ms for the 56 worker replies. Median per-tile times were
24.8 and 24.7 ms. These timings include local requests and bitmap work
and exclude the comparison readbacks. They do not measure display FPS.

After `npm run build:pages`, use `node tools/release-profile.js desktop --pages`
or replace desktop with throttled. This compares the built app against
the archived Pages deployment. For system-wide GPU energy and clock
residency on Apple Silicon use `sh gpu-profile.sh --compare desktop --pages`.
The packaged replay measures successful local GET bodies at the preview
server so service worker replies cannot count twice. Remote responses use
browser Content-Length when present. Headers and partial transfers are
excluded. Standalone replay retains its original browser accounting.

### Idle cost of packaged scenes

Unpack a known Pages deployment in a separate directory and run
`node tools/idle-compare.js /path/to/deployment` after building dist-pages.
On Apple Silicon, `sh gpu-profile.sh --idle /path/to/deployment`
also captures system-wide GPU counters. One Chrome process opens fresh
contexts in ABBA BAAB order. Each visit waits eight seconds after
station attachment before measuring 8.5 seconds of replay at rest, 12 FPS
until December 2026 and 60 FPS since.
The renderer thread counter includes tasks outside the frame monitor.
Only complete GPU bins within each measurement window count.

For 89ff23e and f02f0a3, the first four visits per build measured
median renderer thread time of 64.59 and 62.95 ms/s, and frame GPU time
of 35.93 and 49.66 ms/s. A separate metered set of four visits per build
measured 65.22 and 62.08 ms/s of thread time, 43.03 and 42.50 ms/s of
frame GPU time, and 0.72 and 0.71 W of system-wide GPU power. The lowest
two states accounted for 50.25% and 54.59% of active GPU time respectively.
The initial GPU difference did not reproduce. These short desktop replay
samples cannot establish a battery improvement or phone thermal behavior.

### Street replay at comparable GPU clock states

After building Pages, run
`sh gpu-profile.sh --compare desktopStreet --pages` on Apple Silicon.
Omit `--pages` for the standalone release build. Use
`node street-residency.js <trace-directory>` on a complete five-run
capture, including one where the final comparison failed. Timing windows
use only full meter bins. The phase estimate assumes a 240-frame round
trip and may drift after stalls. Pair bins within eight frames, maximizing the number of eligible pairs
at each cutoff and then minimizing total variation distance between
their active clock-state histograms. The report lists window counts
in trial order (candidate, control, candidate, control, candidate)
under `byRun`, available windows in control and candidate order, and
mean clock distribution distance under `meanTV`. Check for a missing
trial before interpreting aggregate frame times.
Use each bin at most once per threshold. GPU timings are excluded from
the pairing decision. This diagnostic leaves release qualification alone.

With 7978b39 against 89ff23e, the packaged street comparison failed at
8.416 ms median GPU p95 against controls of 6.901 and 3.176 ms. Every
run recorded one frame gap. The faster control spent 93.8% of active
time in P15. No candidate bin spent at least 80% in P15. At a 0.20
clock distribution tolerance, 32 matched bin pairs covered 498 control
and 500 candidate frames with p95 of 6.971 and 7.225 ms respectively.
The stricter 0.10 cutoff retained just seven pairs. This partial overlap
cannot establish the cause of the original failure.

A separate contact shader experiment replaced 17 normalized depth reads
with clamped integer texel fetches. Alternating every frame in both
orders gave mean forecourt GPU times of 3.115 to 3.104 and 2.921 to
2.927 ms. Night market means changed from 2.935 to 2.942 and 3.924 to
4.039 ms. The candidate shader was discarded.

### Shorter gaps in multi-draw city geometry

With WEBGL_multi_draw we can skip two consecutive hidden clusters
(64 triangles) within a batch. Separate draw calls retain the 48-cluster
threshold. Run `npm run test:survey-batch` for adversarial fragmentation,
offscreen bounds and pixel parity. With a copy of survey-view.js from
5fd92f5 in the project directory, run
`node tools/survey-profile.js ./previous.js --multi --subset` for containment
and triangle counts, then omit both flags for exact fallback equality.

| Distance | Triangles across 240 cameras, previous → current | Median CPU ms per sweep |
| --- | ---: | ---: |
| 30 m | 1,061,268 → 824,052 | 2.037 → 2.085 |
| 400 m | 14,818,700 → 13,219,148 | 3.986 → 5.670 |
| 1370 m | 46,516,996 → 44,353,988 | 4.046 → 6.817 |

`VIEWS=street,market,cab node perf-lab.js --fine-pair` alternates
thresholds with multi-draw enabled in both paths. Five images per view
matched exactly. Desktop median GPU times in ms were 4.40 → 4.32,
4.46 → 4.29 and 5.72 → 5.66. With `--compact` the same comparisons
were 3.13 → 3.15, 2.30 → 2.27 and 3.95 → 3.93. These small differences
do not establish a frame rate gain.

### First distant ferry during a street pan

After `npm run build`, run `node tools/sustained-profile.js --desktop --inspect`
for WebGL program links and queries, then replace `--inspect` with
`--trace` to capture callback and GPU tasks separately. Each diagnostic
is isolated from release measurements. Times are relative to the start
of the measured motion. Negative links identify warmed vehicle variants.

The first distant ferry triggered an 8.1 ms program log wait at 12.177 s.
Idle compilation with the city render target moved that link to 10.673 s
before motion and eliminated mid-pan program links in the next replay.
A separate trace still recorded one 33.4 ms gap at 11.696 s. The preceding
animation callback took 2.60 ms. Shader preparation alone did not remove
the missed frame.

### Removing periodic skips at native refresh

Set HSL_FRAME_TRACE to a local JSON path with the street trace command
to retain Chrome compositor events around each gap. Before the pacing
fix Chrome delivered all eight BeginFrame events around a 33.3 ms gap.
The app callback on the missing tick ran for just 143 microseconds.
An independent empty WebGL canvas ran 2,200 ticks without a gap.

The 60 Hz deadline advances by 16.666666… ms. At a 16.666 ms refresh
the early arrival accumulates beyond the one millisecond tolerance.
With timestamps rounded to tenths, the old limiter rejected tick 1,428.
We now align early deadlines to consecutive native refreshes within
0.16 ms of the target period. Measure the interval between callbacks,
including skipped ones, so higher refresh rates retain fractional pacing.

Run `node tests/pacing.test.js`. Each near-native simulation requires 18,000
renders from 18,000 callbacks. Faster clocks from 61 to 240 Hz must
remain within one draw of 3,600 per minute. In the first desktop trace
after the change all 1,200 pan frames rendered with zero gaps over 25 ms.

### Ride exception for short multi-draw gaps

Use `node tools/ride-profile.js --train --compare-render=fine` to alternate
the eight-cluster reference and two-cluster candidate on Train I and
Tram 3. Add `--images` separately to compare repeated captures. Across
24 poses all channels matched. On Tram 3 at frame 36 the tighter setting
reduced submitted triangles from 888,385 to 872,193. GPU p95 in ms
changed from 3.484 to 3.412, 6.993 to 7.153 and 7.110 to 7.714.
Train I changed from 7.480 to 7.591, 6.949 to 7.056 and 6.500 to 6.749.
Keep the eight-cluster threshold for ride cameras. The matched runs
did not reproduce the full 7.15 vs 5.22 and 3.78 ms difference between
separate builds in release qualification.

At camera heights of 500 m and above, retain the eight-cluster threshold
as well. The 1,370 m survey sweep matches the original 46,516,996
triangles and every submitted range. Median CPU time across 240 cameras
was 3.909 ms for the original and 3.957 ms with the adaptive threshold.
The 30 and 400 m counts are unchanged from the shorter-gap table.
A separate desktop idle run measured 40 CPU ms/s after a 43 ms/s miss.
The sweep delta is too small to account for that whole difference.

### Street allocation and program setup at Central Station

Run `node tools/sustained-profile.js --desktop --profile --programs` for one
240-tick sweep counting Three.js program parameter requests by material
and instancing layout before ordinary allocation sampling. This hook
requires the Vite development dependency layout. A parameter request
can return an existing shader program without compiling anything.

The Kaivokatu roof used instance colors and ordinary roof fittings did
not. Assigning each layout its own material with shared uniforms reduced
the roof parameter requests from 443 per layout to zero. On the built
app, desktop reclaimed bytes fell from 220.39 MB to 198.92 MB after that
change alone. Walker steering and traffic now reuse scratch lists.
Traffic prediction and synchronous fallback keep separate output lists.
The terrain bounds used for pedestrian culling now reject cars and fleet
outside the entire possible height range before terrain interpolation.
The mirror, nearby vehicle lights and selected vehicles retain their
existing visibility exceptions. The exact sphere test still follows.

Run `node tests/visibility.test.js`, `node tests/terrain.test.js`,
`node tests/roofs.test.js`, `node tools/crowd-profile.js --check`,
`node tests/traffic.test.js` and `node tests/traffic-ahead.test.js`.
After building, run `node tools/sustained-profile.js --allocation-budget`
with and without `--desktop`. The updated ceilings of 215 and 185 MB
respectively supersede the earlier 305 and 245 MB. They cover all
renderer main-thread GC events over 1,200 animation ticks.

| Metric, cef1400 → combined | Desktop | Four cores, 4× slowdown |
| --- | ---: | ---: |
| Reclaimed MB | 220.39 → 184.77 | 182.48 → 153.55 |
| Minor collections | 104 → 118 | 101 → 84 |
| Minor GC ms | 28.52 → 24.69 | 51.74 → 63.07 |
| Longest minor GC ms | 0.504 → 0.416 | 1.287 → 1.692 |
| Frames over 25 ms | 0 → 0 | 0 → 0 |

Neither pair had major collections. These single runs show reduced
temporary memory volume. The throttled pauses grew in this sample.
Use the separate release timing comparisons for responsiveness.

## Selected route overlay

Run `npm run perf:route` to compare the translucent outline with the former
blurred shadow on the same Chrome canvas. The test rotates the camera over
bus 67, train I and bus 788K at 1× and 1.6× resolution. It checks solid line
coverage and white stop pixels, requires identical close-view renders and
compares the sum of median draw times for the four wide views at each scale.
The timed one-pixel readback forces deferred drawing to finish and includes
synchronization overhead. Use this for relative paint comparisons only.
Passenger and chase cameras skip this overlay.

### Route paint and forecourt replay on f7cf3a0

Against a073f91, the four wide views averaged 0.70 → 0.30 ms at 1× and
0.85 → 0.30 ms at 1.6× in the standalone route check, including readback.
Counts of solid route and white stop pixels matched in all four views.
The release street test pans the station forecourt without selecting a
vehicle, so it does not exercise the selected route stroke.

Three desktop street comparisons failed the relative GPU p95 check.
Each row gives candidate samples and both deployed controls in ms.

| Candidate samples | Candidate median | Controls |
| --- | ---: | --- |
| 8.252, 7.684, 5.881 | 7.684 | 3.919, 6.938 |
| 7.801, 7.650, 4.433 | 7.650 | 3.164, 3.190 |
| 7.141, 8.445, 8.349 | 8.349 | 7.548, 6.647 |

A standalone comparison passed at 4.250 ms against 6.970 and 3.822.
The complete Apple GPU meter comparison passed at 6.573 against 3.147
and 7.798. Those two controls spent 94.5% and 5.5% of active GPU time in
P15 respectively. Matching the metered samples with street-residency.js
gave the following partial coverage.

| Clock tolerance | Paired windows | Frames live / candidate | GPU p95 live / candidate, ms |
| ---: | ---: | ---: | ---: |
| 0.10 | 46 | 728 / 733 | 4.569 / 4.125 |
| 0.20 | 66 | 1,043 / 1,051 | 6.632 / 6.624 |
| 0.30 | 105 | 1,662 / 1,669 | 7.033 / 7.343 |

These are different runs from the failed releases. The matched subset
cannot explain the unmatched frames or establish the clock distribution
during those failures. Capture counters during qualification to distinguish
a difference in submitted work from different GPU power states.

Use `HSL_METER_STREET=1 npm run deploy:pages` on Apple Silicon to record
the desktop street gate itself. This requires the optional meter and forces
the full five-run comparison even on a passing first sample. All hard checks
still apply. A failed subprocess stops publication. The log prints the trace
directory for `node street-residency.js`. Other profiles run unchanged.

## Regional marker experiments

The 180-step regional pan in Chrome at 1440 × 900 and 1.5 device scale
made 91,331 vehicle dot draws and 8,341 other overlay image draws in
one instrumented pass. Only four badges needed painting. The timed runs
used the uninstrumented regional profile and alternating builds in the
order candidate, baseline, baseline, candidate, candidate, baseline.

| Experiment | Baseline mean ms | Trial mean ms | Baseline p95 range ms | Trial p95 range ms |
| --- | ---: | ---: | ---: | ---: |
| Shared projection and horizontal collision bands | 0.885 | 0.879 | 1.3–1.4 | 1.4–1.6 |
| Immutable badge bitmaps | 0.874 | 0.853 | 1.3–1.6 | 1.3–1.4 |
| Shared scale for native-size dot draws | 0.865 | 0.908 | 1.4 | 1.5–1.6 |

The mean columns average three run means per build. All these runs had
zero measured map displacement error. Separate baseline runs hit 1.7 and
1.8 ms p95 against the 1.6 ms overlay budget. No candidate showed a
consistent advantage large enough to keep. The existing five immutable
dot sprites and bounded canvas badge cache remain in use.

### Regional label connectors

Putting all five dot colours on one sheet also failed to improve the
regional profile. Instead, draw fixed stems once inside the cached badge.
The metro stem is 31 CSS pixels and the others are 37. A 25 px top inset
leaves room in the existing 64 px sprite. Selected vehicles and 3D views
keep their variable-length connectors. Hit testing still uses the original
projected coordinates.

With the same alternating order as above, the initial taller sprite reduced
mean overlay time from 0.888 to 0.851 ms. Keeping the original sprite size
gave 0.888 to 0.876 ms in a second series. CPU p95 was 2.6, 2.5 and 2.1 ms
in those three candidate runs against 2.3, 2.2 and 2.2 ms. The saving is one
fillRect and two canvas state writes per ordinary regional badge. Timing
varies and the worst run still missed the 2.5 ms CPU budget. Run
`node tests/markers.test.js` and `node tools/regional-profile.js` after a build.


### Street timing repeatability on 2be891f

The ordinary desktop street comparison on the same source revision
produced GPU p95 times of 4.330, 6.615, 6.625, 6.598 and 7.708 ms in
run order, with zero frame gaps. This range spans the 7 ms target.
The comparison passed. A single slow observation does not establish
a regression.

Earlier street reports used greedy matching. Reprocessing seven complete
five-trial desktop traces gave the following numbers of paired windows.
Rows reuse the same traces at different cutoffs.

| Maximum clock distance | Greedy | Maximum coverage |
| ---: | ---: | ---: |
| 0.10 | 192 | 202 |
| 0.20 | 390 | 407 |
| 0.30 | 621 | 658 |

Run `node --test tests/street-pairs.test.js tests/gpu-residency.test.js`
to check assignments against exhaustive search, including one-to-one
matching, clock cutoffs and phase wraparound. These comparisons describe
measurement coverage. They do not measure an application speedup.

For the packaged comparison, all 3,876 local files matched the Git blobs
of Pages revision b85fe3f before running the meter. Five runs of 1,200
frames each recorded zero gaps.

| Run | Role | GPU p95 ms | Active P2 % | Active P15 % |
| ---: | --- | ---: | ---: | ---: |
| 1 | Candidate | 6.617 | 12.32 | 36.77 |
| 2 | Control | 7.670 | 48.30 | 6.55 |
| 3 | Candidate | 3.728 | 2.27 | 42.18 |
| 4 | Control | 7.858 | 48.04 | 2.28 |
| 5 | Candidate | 4.673 | 0.53 | 60.98 |

The candidate median looked 39% faster than the faster control even
though the app bytes were identical. Matching at 0.20 retained just
16 of 152 control windows and 16 of 228 candidate windows. Those subsets
had p95 times of 7.547 and 7.200 ms respectively. The 0.10 and 0.30
cutoffs retained 5 and 40 pairs. The counters cover the whole host and
the unmatched windows dominate. This comparison alone cannot isolate
a cause or estimate the false rejection rate of release checks.

## Clouds with volume

The sky is not marched where it is seen. A map of 3456 by 768 texels (1728
by 384 on compact devices) is marched in 244 pieces of one frame each, 68 on
compact devices. The lowest 15 degrees, where everybody looks, get two rows of
their own. The sky reads a map with four lookups, which hides its texels, and
two maps while they blend. Mirrors read it once. More pieces go into a frame
only in three cases: four until the first sky stands and when the weather or
the light has changed visibly, seven after a jump of the clock.

The two maps with their mipmaps take 28 MB and the noise 0.6 MB. The
photograph they replace took about 22 MB at 4096 by 1024, and 287 KB of
downloads are gone. The noise is made in a worker.

Two things cost picture quality before they were understood. A march that
starts at a random depth lights another depth in every texel, which looks like
sand, so the skin of a cloud is found by bisection first. And a material with
sixteen textures fails to link only in its snow variant, so run
`node tools/link-check.js` after adding a texture to the shared light.

## Phones with the passes of a desktop

Touch screens draw the city with four samples for each pixel and then run the same passes as a desktop: contact shade, glow, haze, sun shafts and, in rain, the wet mirror at half the size along each edge. Devices that report 2 GB of memory or less, and laptops with integrated graphics, stay as they were. The temporal path of desktops is left out.

| At 390 x 844, density 3, quality 0.77 | Pixels |
| --- | --- |
| City | 480 x 1,039, four samples |
| Contact shade and glow | 240 x 520 |
| Blurs | 80 x 174 and 40 x 87 |
| Haze, two passes | 120 x 260 |
| Wet mirror, two passes, in rain | 240 x 520 |

By calculation the images take 16 MB for the four samples of colour and depth, 4 MB for the resolved pair, 1 MB for the passes and 3 MB in rain. The canvas no longer has a depth buffer of its own.

Time of one drawing by the timer of the graphics card, before and after in turns, on an M-series Mac with a phone window:

| Place | Before | After | Change |
| --- | --- | --- | --- |
| Street at night | 4.64 ms | 6.10 ms | +32 % ± 6 |
| Street at night in rain, with mirror | 5.68 ms | 6.50 ms | +12 % ± 4 |
| Opening view | 5.04 ms | 5.61 ms | +16 % ± 34, too noisy to count |

The card ran at a low clock, so the percentages say more than the milliseconds.

Ways down. Behind the title of a first visit `presentation/phone-pace.js` times twelve drawings with a fence, since Safari has no timer for the graphics card. A drawing may take 11 ms, two thirds of a frame, because phones grow warm. Slower devices get fewer pixels, and the next visit remembers that. Below quality 0.6 a phone draws the city with its samples and without the passes.

Other work can only make a drawing look slow. On a busy machine one of three first visits measured 21 ms instead of less than 11 and lost the passes. So a visit that was held back measures again once all is complete, one drawing at a time, and the best result counts.

A phone keeps still scenery from 22 m on from the first still frame. Waiting for `resting`, as desktops do, draws the whole street in every frame just after arriving.

Late time in `long-frames.js --phone`, three visits each, before and after: opening 2250, 2250, 2117 and 2517, 2166, 2299 ms, street 767, 517, 533 and 667, 417, 550 ms. Pan, zoom and rest had no late frame in two visits each. The title leaves about 120 ms later in all three visits, the time of the measurement.

One visit each on more paths, before and after: walk 683 and 567 ms, ride 1500 and 1500, snow 1216 and 867, night 1617 and 0, twilight 33 and 0, dive 533 and 733. The old version ran first and waited for the graphics driver in snow and at night, so these gains are probably shaders that the second run found ready. The dive had 22 single missed frames instead of 16, nearly all on the main thread. One visit does not tell whether that is real.

The first visit with cold shaders got worse with this at first: the title left about a second later and late time after it nearly doubled. So a phone whose driver is slow with the first view keeps the title for traffic, walkers, vehicles and neighbours as well. After it comes one new program for each picture and none under a finger, unless a gap in the city has waited 1.5 s. Three visits each in turns, quiet machine, `long-frames.js --phone --scenes=open`, a4da35bc and with this:

| | Title leaves | Late in the next 4 s | Longest frame |
| --- | --- | --- | --- |
| Cold, before | 3.4, 3.6, 3.6 s | 1.9, 2.2, 2.0 s | 400, 383, 433 ms |
| Cold, after | 7.1, 7.1, 7.2 s | 1.1, 1.4, 1.0 s | 167, 300, 150 ms |
| Warm, before | 2.4, 2.6, 2.9 s | 0.5, 1.1, 1.1 s | 67, 83, 83 ms |
| Warm, after | 2.3, 2.8, 2.7 s | 0.4, 1.0, 0.5 s | 67, 83, 67 ms |

Compare equal stretches: the recording ends 11 s after loading, so a later title alone makes the sum smaller. Whether the driver is cold is told by the time in which it says itself that it is busy: 0.2 to 0.4 s warm, 1.1 to 1.2 s cold. Long frames do not tell it, a slow page has them too.

Asking for `WEBGL_multi_draw` when the context is made frees the main thread for about half a second there.

Do not time this with forty drawings in a row (`time40` in `tools/stage.js`): that showed the new picture 48 % faster, although it draws the same triangles and six passes more. Nobody has measured on a real phone. `node tools/long-frames.js --phone` now reports a touch screen, before that it measured a small laptop.

## Every program under the title

A program costs about 0.1 s when a cold driver first draws with it, a large one up to 0.5 s, and every picture stands still meanwhile. So the title now stays until each kind that the city can need has been drawn once (`presentation/first-minute.js`, `workAhead()` in `main.js`).

The minute after the title on a desktop with cold shaders, one visit each on a quiet machine, eee03d41 and 6846e581: 9 s at rest above the city, 9 s in the street at 245,420, from 25 m up to 2.5 km and back in 10 s, then the sky dial with blue hour, night and noon, and a ride.

| | Frames over 50 ms before | after | Longest before | after |
| --- | --- | --- | --- | --- |
| At rest | 20 | 4 | 367 | 100 |
| Street | 7 | 1 | 417 | 233 |
| Up into the air and back | 0 | 1 | 0 | 67 |
| Sky dial, blue hour, night, noon | 24 | 3 | 383 | 317 |
| Ride | 3 | 1 | 517 | 267 |
| All | 54 | 10 | 517 | 317 |

Programs linked in that minute: 150 before, 19 after. The title left at 3.1 s before and at its limit of 30 s after, which cut off the last work. What was added later and the present limits are below. The process of the graphics card held 496 MB before and 572 MB after.

Main-thread time is not what makes it long: with warm shaders the thread was idle for 89 % of ten seconds of it and waited for the driver.

A pipeline depends on the blending and the format of the image as well as on the program. `long-frames.js` now tells them apart and lists each one that is first needed after the title. That showed 13 at once at blue hour, 467 ms on a busy machine: `temporal.js` blends in another way than the title had drawn. Now each kind is drawn in all its ways, and rain, both kinds of snow light, the ferry and the gulls have a turn.

Cold shaders, one visit each on a quiet Mac (`long-frames.js --cold`). Longest time between two frames of the page, in ms. The live version is 1f5cf30c, before these changes.

| | Title | At rest after it | Down to the station square | Golden hour, blue hour, night, noon | Rain on and off | Snow on and off | Into a tram and out | Harbour |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Live, day | 3.5 s | 700 | 300 | 1000 | 17 | 450 | 267 | 17 |
| f73f40c6, day | 78 s | | 17 | 100 | 17 | 33 | 33 | 17 |

The page's clock hides a part of it: it runs on for some frames while the process of the graphics card is held up. `long-frames.js` now also counts the stops on the screen, from the times at which Chrome shows a picture. The tables above and earlier claims of "none above 50 ms" do not contain them. For f73f40c6 by day they were 58 ms on the way down, 160 at the dial and 76 with snow, and none in the other parts. The live version has no cold run with this count.

6828fbb7 at dusk (14 December, 15:50), cold, one visit. Stops are longer than 34 ms, because two pictures at 60 Hz take 33.3.

| | Longest on the screen | Stops |
| --- | --- | --- |
| Title | 2,514 ms | it leaves after 77.7 s |
| 15 s after it | 17 ms | 0 |
| Down to the station square | 76 ms | 2 |
| To Pasila, not seen before | 235 ms | 3 |
| Into a tram and out | 33 ms | 0 |
| Sky dial | 575 ms | 1 |

What is left there: the balconies on the way down; the two programs of the great hall, 166 and 125 ms, met on the way to Pasila; 235 ms in which Chrome paints its own page; and at noon a program of the walls and one of the clouded sky, 575 ms.

At the sky dial Chrome builds shaders of its own, 160 to 190 ms, also in the live version. Its trace names a blur of 16 steps over a mask (`$1DBlur16`), so a soft shadow that is not a plain box. It is not the text shadow of the footer: without that the same shaders are built.

The price is the title. In December snow counts as near, and its two turns take about 30 s of it. No turn starts after 75 s, which cut off the last one at dusk, and at 85 s the title leaves anyway. With shaders that macOS had kept it was still 64 and 53 s, in a new browser profile and with others on the machine. What was cut is built one by one afterwards, without a late frame in that visit. The longest standstill of the title was 7.0 s, 2.1 s once the light turns were braked too (a970272e), and 1.7 and 2.5 s in the two visits since each pipeline counts.

### Return visits

Until 5874e1af a browser that had seen the present shaders got no title. It keeps them, but the driver still has to take in each one, and that happened in view. Now every visit opens on the title, and the film begins by itself only for newcomers.

One Chrome profile, kept between the visits, desktop, day in December (`long-frames.js --profile=folder --cold=number`). Before: c27d69dd in a render slot, with others on the machine. After: 7f53555c, three visits in one quiet turn. Stops on the screen longer than 34 ms after, 50 ms before.

| | Title | Driver at work | Stops down to the station | Longest |
| --- | --- | --- | --- | --- |
| Before, return visit | none | 5.5 s | 23 | 1,009 ms |
| After, first visit | 83.3 s | 76.8 s | | |
| After, second visit | 8.2 s | 2.6 s | 0 | |
| After, third visit | 8.3 s | 2.7 s | 0 | |

A driver that has everything gets up to eight pipelines a picture, a slow one gets one. After 12 s a return visit begins no turn but the street, the view from above and the way back up.

This holds as long as the driver has kept its pipelines. Four other repeats, made minutes apart with runs of others in between, found little or nothing kept: 43 to 78 s of driver work.

Runs of others do that. macOS keeps the shaders of an application in one store for all its windows and profiles. 60 heavy shaders on a quiet Mac, first draw of each, in the installed Chrome (store of 8.9 GB) and in Chrome for Testing:

| | First draw |
| --- | --- |
| New, in either browser | 260 to 300 ms |
| Again, also in a new profile of the same browser | 1.5 ms |
| Chrome, after 180 others in Chrome for Testing | 1.4 ms |
| Chrome, after 60 others in another Chrome profile | 42 ms |
| Chrome for Testing, after 180 others of its own, busy machine | 4.0 ms, 3 of 60 slow |

So the tools use Chrome for Testing (`tools/browser.js`), and leave the store of whoever browses here alone. `--cold` is as cold as before, because it changes the text of every shader. Return visits (`--profile`) still need a quiet turn: all tools share the store of the test browser, which has been tested with 180 others and not with more.

With a part kept (7.1 s of driver work) the title took 13.0 s, and three stops were left on the way down, the longest 268 ms.

Links have the title too, on a return visit with a part kept: `?station=hall` 13.2 s, `?ride=tram` 16.5 s, both without a new pipeline in the 6 s after it. Whoever clicks the title away at 4 s with most of it kept gets the city at once, 92 pipelines then come in view, and the way down had two stops of up to 86 ms. A first visit that is clicked away was not measured.

## The sea at the coast and over the harbour

Quiet M-series laptop, 1440 x 900 at density 2, one page for each version, readings in turns, whole picture on the graphics card and in script. The 24 December version is d2bf1d9f, before is 2be76b4b, after is ccdceaf6.

| | Coast by day, 804,752,30 | Harbour at night, 1000,1000,700 |
| --- | --- | --- |
| 24 December | 2.21 ms | 2.93 ms |
| Before | 3.48 ms, 169 draws | 4.28 ms, 159 draws |
| After | 3.42 ms, 137 draws | 4.06 ms, 146 draws |
| After, with `?no-upscale` | 2.45 ms | 3.04 ms |

All water together costs 0.17 ms at the coast and 1.08 ms over the harbour, where it covers 41 % of the picture. The three passes of `temporal.js` cost about 1 ms in both views and are most of what is left of the growth.

The waterfront was 538 parts, each with its own levels of detail. `shore-batch.js` joins them in the worker into 13 meshes with 17.9 MB of buffers, and one multi-draw call shows the parts in view at their level. Levels belong to the viewer's eye: when the camera of the sun chose its own, bollards lost their shadows.

`sea-sky.js` paints the sky that the water mirrors into 512 x 256 half floats (1 MB) every 200 ms, so a pixel of water reads it once instead of working out gradients, halo and clouds.

The joined quays carry their texture coordinates as 32 bit floats. `color-check.js --harbor` therefore proves only that they are visible. That the values are the same is tested in `tests/harbor.test.js`.
