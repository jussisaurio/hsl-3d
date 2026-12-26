# Draw the city with WebGPU, so that nothing freezes when it is first seen
status: ready
priority: critical
area: performance
branch: r8/gpu

WebGL stops the picture for 0.43 to 0.5 s when a large shader is drawn for the first time, WebGPU does not (`tasks/webgpu-trial.md`). To hide that, the loading screen draws every program once and has become long. The owner decided on 25 December 2026: the city moves to WebGPU, WebGL does not have to survive, and browsers without WebGPU get a short, friendly page.

The cut is below Three: `gpu/context.js` has the methods of a WebGL2 context and speaks WebGPU underneath. Scene, materials and passes stay as they are. The contracts are in `gpu/interface.js`.

Done when: the city runs on WebGPU alone with the same picture as `main` in the views of the comparison tool, by day, dusk, night, rain and snow, outside and on board. On a cold first visit the loading screen lasts a few seconds and no gap between two pictures is over 50 ms on the opening, on the way down to the station and while the sky dial turns. WebGL and what only served it are deleted.

Steps, each committed and compared with WebGL from the same view:

- (a) opening view and street by day in the real app with streaming
- (b) shadows, mirrors, temporal pass, finish, air
- (c) dusk, night, rain, snow, rides, great hall, people, signs, sprites, points
- (d) phones, loss of the device, resize, memory
- (e) switch over, delete WebGL

| Files | Owner | Branch |
| --- | --- | --- |
| `gpu/interface.js`, `gpu/context.js`, `gpu/textures.js`, `gpu/vertices.js`, `renderer.js`, merging | webgpu | r8/gpu |
| `gpu/wgsl.js`, `gpu/words.js`, its worker, the table made at build time, points, their tests | shaders | r8/gpu-wgsl |
| `discard` out of opaque shaders: `island-walls.js`, `world.js`, `presentation/street-surface.js`, `presentation/city-lines.js` and the meshes | unseen | r8/gpu-discard |
| Every pass: `optics.js`, `temporal.js`, `finish.js`, `aerial-cache.js`, shadows, mirrors. First a table of what each needs, then checking each against WebGL, then what WebGPU can do cheaper | sharp | r8/gpu-passes |
| `tools/`: test browser, comparison view by view, tools that read pixels | engine | r8/gpu-tools |
| `gpu/calls.md` and `gpu/calls.json` (what the city really calls), `tools/gl-calls.js`, `tools/gl-listen.js`, `tools/gl-cases.js`, `tools/gl-proof.js` (each call on WebGL2 and on the context, pixels compared), script time of the context | clouds | r8/gpu-proof |
| Page for browsers without WebGPU, phones, lost device, resize, `main.js` around the title, the readiness code that exists only because of WebGL | opening | r8/gpu-visitors |

Notes:

Step (a), 25 December 2026. The first run already drew the city with live traffic, two hours after the interface was written down. What was wrong in it, and is repaired:

- Three.js asks for 10.58 levels of a texture with 768 rows. WebGL cuts that off, WebGPU made one level too many invalid and the whole submit with it: the sea was grey.
- The coach passes 18 values between its shaders, a default device allows 16. The translator packs small ones together now.
- Bytes with a sign that arrive as whole numbers (`face`) need `i32` in the shader, not `u32`.
- The full-screen passes are now linked by drawing into an empty scissor. The finish had no matrix at that time (`eyeToWorld`), which stopped the picture with an error.

Same picture, by looking at sheets of `tools/compare.js --gpu --switch`: street, rooftop and aerial by day. About 90 % of the pixels differ, nearly all by little: thin edges, leaves, some clouds. How large the small differences are is not counted yet.

Step (c) on board and near people, 7035bce0, both pages at the same instant. Clear means more than 8 of 255:

| View | clearly different pixels | what differs |
| --- | --- | --- |
| compass-level | 0.00 % | nothing |
| bus-driver-rain | 0.02 % | nothing to the eye |
| train from the front, by day | 0.05 % | single points far away |
| tram-seat | 0.06 % | single points far away |
| market square with its crowd, by day | 0.10 % | single points |
| train compartment in low sun, train-window | 0.15 % | twigs and water behind the pane |
| December crowd at dusk | 1.40 % | trees that WebGL leaves out |
| ferry-deck | 14 % | the crossing was at another second in the two pages, repaired in `tools/stage.js`. WebGPU repeats itself since then to 0.00 %, WebGL was not run again |
| metro-tunnel | 47 % | the head sat differently, repaired. The light on the rock differed as well, not explained |

stop-day and hall were equal by eye in an older build (18:35), with no numbers. Never compared: tram and bus compartment at dusk and night, and ferry, metro and train from outside.

Times on the M4 Pro, 99f6b396, 2880x1800, by day, the camera stands still, median of 200 pictures in turns, quiet machine:

| View | until the card is done, WebGL | WebGPU | script, WebGL | WebGPU |
| --- | --- | --- | --- | --- |
| street | 11.1 ms | 9.9 ms | 3.2 ms | 3.7 ms |
| rooftop | 12.1 ms | 10.8 ms | 3.8 ms | 4.1 ms |
| aerial | 4.3 ms | 4.0 ms | 1.9 ms | 2.0 ms |

The context costs the page 0.1 to 0.5 ms of script more. What WebGL does in Chrome's own process is not in these numbers.

## What went with WebGL

r8/no-webgl, 25 December 2026. The switch, the draw gate `ready-draw.js` and the opening `first-minute.js`, the questions whether programs link in parallel and draws can be joined, `renderer.hold` and `adopt`, the polled fence of `phone-pace.js`, `webgpu-trial/`, `compare.js --gpu`, `link-check.js`, `shader-cost.js`, `shader-scope.js`, `canvas-check.js`, `context-cost.js`, `gl-calls.js`, `survey-batch-check.js`, and `--exact` of `long-frames.js`. `webglcontextlost` stays: `gpu/card.js` sends it, and Three stops drawing. Nobody sends `webglcontextrestored` any more, because the page loads again, so the six listeners for it are gone.

`tools/browser.js` lets the calls of `gpu/context.js` go through `WebGL2RenderingContext.prototype`, so the tools that count or change calls there still work.

Still there, and why:

| File | Why | What to do |
| --- | --- | --- |
| `gl-cases.js`, `gl-proof.js`, `gl-listen.js`, `wgsl-check.js`, `gpu/calls.json` | Compare the context with real WebGL2, the only proof that context and translator are right | Keep. `gl-calls.js`, which made the list of calls, is gone |
| 18 methods of `gpu/context.js` that nobody calls by name | webgpu has work in that file | webgpu takes them out |
| `frame-monitor.js`, `gpu-stages.js`, `gesture-load.js`, `regional-timer.js` and the profiles that use them | Timer queries of WebGL, so the GPU column stays empty for the city | Write anew on `timestamp-query`, or delete |
| `perf-lab.js`, `ride-render-lab.js` | Read pixels at once, which WebGPU cannot | Use `context.read()` as `color-check.js` does |
| `grove-transition.js` | Draws with a WebGL renderer of its own | Move to the context |
| `modestGPU` in `device.js` | Repaired in 9293ee52: asks WebGPU for vendor and architecture (`modestFamily`) and takes the full name from a short WebGL context only where that says too little, as with AMD. No such laptop was at hand | Try it on a laptop with an Intel UHD |

Cold visits, `tools/long-frames.js --cold --scenes=open,twilight` (opening, then the sky dial through four lights), 1512x945 at double density. Late is a picture after more than 34 ms:

| Version | Runs | Title left after | Longest gap, opening | Longest gap, sky dial |
| --- | --- | --- | --- | --- |
| WebGL, 91664c41 | 1 | 18.8 s | 850 ms, 61 late | 767 ms, 70 late |
| WebGPU, 91664c41 | 3 | 13.1 to 13.9 s | 3.3 to 3.7 s | 2.0 s, 2.0 s and once 12 s |
| WebGPU, 8940076f | 6 | 4.1 to 4.9 s, 8.3 s with one pipeline at a time | 50 to 83 ms, 1 to 3 late | 33 ms, none late |

The stops of seconds in 91664c41 were Chrome's own drawing of the page, which waited in the graphics process. It looked as if it stood behind our 100 pipelines in the compiler of macOS. That is not the reason: 8940076f has no such stop with 100 at once either. What removed them came with the merges in between, most likely the new start that no longer draws everything once under the title. How that made Chrome wait is not known.

Three pipelines at a time stays: as fast as 100 and what the newest picture misses goes first. One at a time only makes the title longer.

Still open: about 250 pipelines are first needed after the title, and while the dial turns something is missing for up to 2.8 s in a row.

## Safari, 25 December 2026

Tried in a window with the WebKit of macOS (621, like Safari 18.6), WebGPU switched on. "Read" is from the sources of branch 7626.1, which is most likely Safari 27.2 on the owner's iPhone. That match is inferred from numbers and dates.

What waits, and what that cost:

| What | How we know | Answer |
| --- | --- | --- |
| A pipeline compiles in the queue that the pictures wait in (621). In 7626.1 it compiles beside it | Measured: own pipelines 134 and 205 ms, with workers that compile first 5 and 4 ms. Time in late pictures 10.0 and 12.5 s, then 2.8 and 4.3 s (two quiet runs each, cold, 58 s) | `gpu/ahead.js` |
| A buffer mapped at its creation asks the graphics process and waits until that has done all else | Measured: 565 to 645 ms while a pipeline is built, 0 with `writeBuffer`, four times each | `writeBuffer` |
| `copyExternalImageToTexture` waits in 7626.1, not in 621 | Read. In the owner's report all uploads of a gap of 446 ms took 7 ms, so it does not look like a cause | stall looks at the tiles |
| A command buffer that is not done 3 s after its commit ends the whole graphics process, also when it only waited for others | Read, `Queue.mm` | `gpu/backlog.js` |
| Every range of indices that is new to a buffer is checked with a draw of its own. A write into the buffer forgets all of them | Measured: 4.3 ms with the same ranges, 9.0 with new ones, 3.2 in blocks that come back (3.9 million triangles). While the map is dragged only 3 % of our triangles are new, so it is not what stutters | `gpu/ranges.js` on `r8/gpu`, not merged |

When the graphics process dies, `device.lost` gives "destroyed" as the reason, as for a device that the page destroyed itself, and the page gets no new adapter. We took it for our own doing and the city stood still for good. Tried by ending the process under the running city: now the page loads again at the same place.

Memory at phone size after 47 s, one run each, finished builds: graphics process 1070 MB with 423 pipelines and two workers that stay, 648 MB with 177 and one worker that ends. The page held 969 and 816 MB, but it varied by 500 MB between runs after 20 s.

Holes after the title. In WebKit 621 at phone size, every shader cold, release 92bc7ec4, busy machine (load 17 to 73), at least 45 s after the title with a zoom in. Counted are draws left out for pipelines of the shipped list:

| Title waits for | One worker | Two workers |
|---|---|---|
| two pictures without a gap (one run each) | 783 left out, title 12.1 s | 255, 6.1 s |
| also `context.opening`, but gives up after 8 s without progress (two runs each) | 2 and 25, 18.1 and 14.8 s | 31 and 0, 19.5 and 23.9 s |
| `context.opening`, progress counts what is built (one and two runs) | 0, 16.3 s | 0 and 0, 18.5 and 18.2 s |

The first row counts a few draws from before the title too. They were all in the list and asked for before the title, only late. The progress in the first two rows did not move while the list was built, so the title gave up. What is not in the list was left out once for each pipeline although it took up to a second to build. So no later picture wanted it: it is the warm-up for dusk and snow, off screen. The last two rows are test copies of 92bc7ec4, not the commit that is released.

Memory of the graphics process in the last row: two workers 768 and 787 MB at most, 763 and 784 at 68 s; one 782 and 740. So it does not fall after the title, and one worker saves nothing that can be seen. One worker probably stays through the first minute, since the warm-up asks for a pipeline every two seconds (not measured).

The longest submits while zooming in to Kluuvi, Chrome on the Mac, two runs on a noisy machine: 13.8 and 10.2 ms, ordinary whole pictures. The 170 ms of the owner's iPhone did not show here.

### What the graphics process holds

WebKit 621 on the Mac, phone size, `footprint` of the window's own process. The older figures above took the newest WebKit process, which could be somebody else's.

| What | Cost | How sure |
|---|---|---|
| Parsed text of 176 shaders, kept for ever | 166 MB, gone since 515fbf31 | Empty page: 218 MB with the modules, 52 without, one run each |
| 176 compiled pipelines | about 25 MB | The same runs, 27 MB with none |
| Any animated canvas | about 110 MB, at a quarter of the size too, a still one nothing | One run each |
| Triangles, see below | 85 to 159 MB in the city | City without our draws: 7 MB, one run |
| Textures and buffers | Booked to the page, at most 7 MB here for 100 MB of them | One run each |
| Interface, blur, 2D canvases | No difference beyond the spread | One run each |

The driver sets memory aside for the triangles of a pass. A page that draws only small triangles, 495x879, no shared corners:

| Triangles in one pass | Numbers for each corner | Memory |
|---|---|---|
| none | 4 | 6 MB |
| 150,000 | 4 | 35 MB |
| 500,000 | 4 | 101 MB |
| 1,000,000 | 4 | 197 MB |
| 2,000,000 | 4 | 387 MB |
| 500,000 | 32 | 328 MB |
| 500,000, no samples | 4 | 79 MB |
| twice 250,000 in two passes | 4 | 55 MB |

None, 500,000 and 1,000,000 were measured twice and gave the same. So the largest pass counts, not the sum, and what a corner hands on counts as much as the number of triangles. How large this is on an iPhone is not known. A guess: if its card has less room for it, it has to draw a large pass in several goes, which would be slow as well.

In the city about 100 MB of "accelerator" memory are still without an explanation. They are there without our draws too.

Tried and dropped: letting worker and page take turns at the compiler after the title. Four pairs, no difference to be seen.

Not known: why the iPhone lost its card after 32 s. Memory and the limit of 3 s both fit.

## Less work on the page, 26 December 2026

State: the worker of the cars is finished on r8/retained and measured. The opening and kept draws are open, see the next step.

**What a picture costs the page.** 71aa4523, dev server, Chromium at phone size, page 5 times slower, quiet machine, one run, ms a picture. The profiler ran along.

| | Opening | Pinch | Street |
| --- | ---: | ---: | ---: |
| Page busy | 21.6 | 26.4 | 18.3 |
| Drawing, Three and our layer | 6.9 | 8.2 | 7.2 |
| Own steps of the city | 11.0 | 14.9 | 10.2 |
| of these cars, solving | 2.0 | 1.6 | 1.1 |
| of these people, solving | 0.1 | 1.9 | 1.4 |
| of these cyclists, before cf558316 | 0.1 | 1.3 | 0.9 |
| of these motion of the fleet | 1.3 | 1.4 | 1.1 |

An earlier quiet run of the same code gave 32.5 and 28.0 ms for pinch and street. Single runs do not show a gain of 2 ms, compare in turns.

**Draws.** 97 to 110 a picture, 78 to 83 % of them the same as in the picture before (object, shape, range, place; the uniforms were not compared). A picture has 62 to 75 materials, so joining draws by material brings a factor of 1.5 at most. Keeping the repeated ones could save 5 ms at the very most in the first run, 3 to 4 is a guess. Second in line, not begun. 70 to 80 draws have an `onBeforeRender`, that is the hard part.

**Done**
- The bind group of a draw is found without a text (71aa4523). In Node on a fake card 150 draws take about 10 % less, two pairs. The whole suite passed on it.
- The worker of the cars was asked 0, 9 and 0 times in an opening, a pinch and a drag at the street (464, 305 and 565 pictures at normal speed). People, a new radius or an uneven clock sent the page back to its own solver. It now keeps the state of all cars, takes 20 steps a second, and the page rolls each car along its lane between two answers. Counted afterwards: 79, 127 and 514 questions in 438, 377 and 1,497 pictures. While somebody walks through the city the page still solves the cars.

**Checked for the worker:** 58 tests of traffic, cycling and boarding, the browser check in Chromium and WebKit, three pictures of a street on a desktop. Longer steps let the traffic flow a little slower, at two places 4.53 and 4.32 m/s with 17 ms, 4.29 and 4.16 with 50 ms, and 4.31 and 4.17 with 33 ms, what a phone at 30 pictures a second had before. Four more places did not finish.

**Does a car jump?** An answer that came after its own time was once added twice, up to 1.5 m in one picture. Repaired, and the test fails with the old code. Counted in the app at phone size, dev server, 12 s each: at the street, there with the page 5 times slower, there with every third answer meant to come 200 ms late, and at 1,300 m with the page 5 times slower. 319,000 steps of a car from one picture to the next, at most 0.08 m farther than it drives, no solid car gone at once, no picture solved by the page. Counted again with a counter on the delay: 62 and 60 answers really came 200 ms late, at the street and at 1,300 m, 193,000 steps, at most 0.06 m farther than a car drives, no picture solved by the page. At 1,300 m one solid car went at once in that run. Why was not looked into, a car hidden under a live bus does the same.

**Page time a picture.** Release builds of 861bf858 and 47bf8a31, phone size, page 5 times slower, quiet machine, no profiler, six runs in turns for each scene, ms, mean of three runs a side.

| | Median | Mean | 99 of 100 | Over 16.7 ms |
| --- | ---: | ---: | ---: | ---: |
| Street at rest | 17.9 to 16.5 | 16.2 to 15.4 | 24.3 to 24.4 | 106 to 104 of 210 |
| Drag at the street | 18.7 to 17.2 | 18.7 to 17.1 | 24.8 to 22.6 | 353 of 388 to 287 of 432 |
| 1,300 m at rest | 8.2 to 7.4 | 8.5 to 7.8 | 14.8 to 13.9 | 0 to 0 of 210 |
| Drag at 1,300 m | 14.3 to 11.9 | 14.5 to 12.4 | 27.5 to 25.5 | 63 of 496 to 24 of 512 |

- In a drag every run with the worker has a lower median and mean than every run without. That is over the limit of 1 ms.
- At rest the mean falls by 0.7 ms only, and at the street the slowest pictures stay as they were.
- The first pair, on another afternoon, gave 13.1 and 11.6 ms for the street at rest. Only runs of one set can be compared.
- Taking all answers of all workers costs the page 0.06 to 0.09 ms a picture, at 1,300 m it was 0.48 before. Copying the request before it is sent is not in that number.
- Two sets before this one were disturbed by programs outside the queue and are not used.

**Next step**
1. The opening, where the worker starts late and anew for each area of traffic.
2. The walkers of the street may follow only if copying costs less than half a millisecond (people, #3704). Measure the way there too.
3. Kept draws, see the next chapter.

**What misled**
- The title and its movement do not play for an automated browser (`navigator.webdriver`). What I first called the opening was not one.
- A dev server on the worktree serves half-written code to a measurement that waits in the queue. Measure exported copies.
- Two of the new tests passed with the code broken on purpose. They are sharper now and fail then.

## The street at rest from a kept list, 26 December 2026

**Where the page's time goes.** Release build with names, phone size, page 5 times slower, quiet machine, profiler on, two runs that agree within 0.1 ms. Ms a picture.

| Owner | At rest | In a drag |
| --- | ---: | ---: |
| Kept city, drawn anew | 4.5 | 0.2 |
| Live scene through Three | 2.6 | 9.4 |
| Handing the passes over | 1.1 | 1.2 |
| People, solving and drawing | 2.7 | 2.7 |
| Vehicles and trains, where they are | 1.75 | 1.6 |
| Vehicles, drawing | 0.5 | |
| Cars | 0.8 | 0.7 |
| Cyclists | 0.35 | 0.4 |
| Clouds, sea and the rest of the sky | 0.4 | 0.3 |
| What houses hide | 0.3 | 0.5 |
| Labels | 0.25 | |
| Rest of the loop | 0.8 | |
| Browser, no function of ours | 3.7 | 2.1 |
| All | 20.4 | 21.4 |

A field without a number was not listed on its own. What repeats: at rest 99.2 % of the 111 draws of the city are the same ones in the same order, and 2 % of the words of their numbers differ. In a drag it is 98 % of 122 draws and 3.6 % of the words.

**Built.** `presentation/kept-draws.js` keeps the draws of the resting city, writes in the numbers that changed, and asks Three only when something else changed. ARCHITECTURE.md, "The kept list of draws", says what ends a list.

**Checked.** `tools/kept-check.js` lets Three draw as well and compares every draw, binding and number in eleven views: day, low sun, dusk, night, rain, snow. The page never does this for a visitor. `tests/kept-draws.test.js` and `tests/kept-city.test.js` have a test for each reason that ends a list.

On the merged state 918 of 918 lists were alike, and the list was in use in every view.

**Page time a picture.** Release builds of f84fe894 and of the kept list on it, phone size, page 5 times slower, quiet machine, no profiler, three pairs in turns, ms, mean of the three.

| | Median | Mean | 99 of 100 | Over 16.7 ms |
| --- | ---: | ---: | ---: | ---: |
| Street at rest | 18.5 to 14.9 | 16.7 to 14.8 | 25.7 to 25.4 | 107 to 44 of 210 |
| Drag at the street | 18.8 to 19.1 | 18.7 to 18.9 | 24.7 to 25.5 | 339 of 369 to 330 of 362 |

- At rest every run with the list is faster than every run without. The guess was 4 ms on average and it is 1.9. Half of the pictures do not draw the city at all, and what the list itself costs (comparing about 600 objects, writing numbers) was not measured on its own.
- The slowest pictures at rest stay as slow. The aim of 8 ms is far off.
- A drag gains nothing. Its mean was higher by 0.04, 0.2 and 0.4 ms in the three pairs, which is less than the runs of one side differ among themselves.
- A set before this one was disturbed by programs outside the queue. It is not used. No phone was measured.

**Not built, begin here**
1. *The drag.* 9.4 ms a picture for 3.6 % of news. Plan: a block's draws stay kept while the camera moves, the camera's numbers are written once a picture, and only new or changed blocks are recorded again. A GPURenderBundle for each block was not tried. A bundle fixes its uniform offsets, so the ring buffer of `gpu/context.js` would have to give way to a fixed place for each draw.
2. The cut by the view inside a mesh has to stay: without it the street has 245,000 to 286,000 triangles instead of about 110,000 (unseen, #4311). It changes ranges in 56 % of the pictures while panning and in 96 % while turning. unseen proposed branch r8/held-ranges: slightly wider cuts, `mesh.clusters.held` and `stillHeld(mesh, camera)`. A mesh that is not held should cost one draw through Three, not the whole list.
3. *Vehicles beside the view*, a guess of 1 ms at rest. `infrastructure/far-motion.js` places every vehicle within 900 m exactly in each picture, 118 of them at the street. Those outside the view could be placed every sixth picture like the far ones: hand `roadView.planes` over with `eye` in `main.js`, ask `outsideView` with 30 m to spare, stay exact within 90 m. A first try placed 18,785 instead of 22,068 in the recording of the test, less than the 20 % its test asked for. It was not measured in the page.
4. Cars that vanished at 1,300 m: with answers held back 200 ms 5 and 12 in 50 s, of which 4 and 4 under a vehicle. Without that 1 and 5, all under a vehicle. The others left over the outer edge of the traffic circle, 30 m beyond its radius (`simulation/traffic-motion.js`). Whether they did so before the worker was not measured.
5. At the door of Myllypuro the kept list is never used at rest, without a reason given (`tools/kept-check.js`: compared 0), also before the glass halls (bridges, #4425). At the street in the same run it was used 58 times. So places exist where the gain is missing.
6. Trees without mixing on the card, see `tasks/card-time.md`.

**What misled**
- A hook that sets something by the clock does not run for a kept draw. The piers stood still, the lamp of the island church and the clocks too would have. Such meshes have `userData.tick` now. The piers read their own clock before, they follow `waveTime` now.
- Mirrors and shadows leave levels of detail and ranges behind as their own camera needed them. Compared naively, no list at the street ever lasted.
- One view with everything alike says little: the piers showed in four views of eleven.
