# Would a renderer of our own on WebGPU make the city faster and end the stutters?
status: done
priority: high
area: performance
branch: r8/webgpu

The graphics card is the limit, not our scripts: in 13 views it needs up to 16.65 ms for the slowest 5 % of frames, JavaScript at most 4.8 ms (`audits/2026-12-24/README.md`). Most pauses that are left come from the driver, which builds a WebGL program when it is first drawn. So faster scripts (Rust in WebAssembly) can win little, and a renderer that uses the card better might win a lot. WebGPU offers what WebGL lacks: pipelines built beside the page (`createRenderPipelineAsync`), compute shaders that cull small groups of triangles on the card, indirect draws, and room for a visibility buffer that shades every pixel once.

A trial, not a port: one page outside the release build that draws the buildings and the ground around the station from the shipped files, in WGSL written by hand.

Done when: a table answers, on the reference Mac in the quiet queue, for street, rooftop and aerial by day at the same number of pixels and samples: (1) milliseconds of the card for the same picture of the same content in WebGL and in WebGPU, (2) the longest pause when a pipeline as large as the wall shader is built while the camera moves, cold, (3) milliseconds of script, and a recommendation says port, port a part, or drop, with its price in work and the browsers that would be left out.

Notes:

## Answer

**Decided otherwise on 25 December 2026:** the owner wants the port and gives up WebGL, which removes the main price below (two renderers). See `webgpu-renderer.md`.

**Do not port now, and do not port a part.** The same picture costs the card about the same in WebGPU. WebGPU does end the pause when a shader is built, and it could save 19 to 28 % of the main pass once `discard` is out of our opaque shaders. That is worth having, but the price is a renderer of our own beside the present one.

Measured on 25 December 2026 on the M4 Pro (macOS 15.7.3, Chrome 159) in the quiet queue: by day, 1766 × 1104 (aerial 1254 × 784), 4 samples. Milliseconds of the main pass alone, median. Repeats in one page mostly stayed within 0.1 ms of the median, 0.22 ms at worst.

| | Street | Rooftop | Aerial |
| --- | ---: | ---: | ---: |
| **Card, same picture:** WebGL2 | 3.02 | 3.68 | 3.86 |
| Card, same picture: WebGPU | 3.00 | 3.46 | 4.22 |
| Without `discard` in opaque shaders: WebGL2 | 2.83 | 3.65 | 3.85 |
| Without `discard` in opaque shaders: WebGPU | **2.16** | **2.94** | **3.12** |
| Culling on the card, as built: WebGPU | 2.98 | 3.57 | 4.38 |
| Only groups of 32 triangles that are seen (ceiling): WebGL2 | 2.51 | 3.59 | 3.73 |
| Only groups of 32 triangles that are seen (ceiling): WebGPU | 2.30 | 3.23 | 4.00 |
| Both, seen groups and no `discard`: WebGPU | 1.54 | 2.66 | 2.95 |
| **Script,** bare calls without Three.js: WebGL2 | 1.55 | 1.38 | 1.40 |
| Script, recorded once and replayed: WebGPU | 0.08 | 0.09 | 0.08 |

| Longest gap between pictures while the wall shader is built, camera moving, cold, street | Run 1 | Run 2 |
| --- | ---: | ---: |
| WebGL2 as the app does it (parallel, fence, one triangle first) | 497 ms | 434 ms |
| WebGL2, parallel, then used | 463 ms | 448 ms |
| WebGL2, used at once | 440 ms | 461 ms |
| WebGPU, `createRenderPipelineAsync` | **17.6 ms** | **17.7 ms** |
| WebGPU, ordinary call | 789 ms | 768 ms |

| Walls and ground alone | Street | Rooftop | Aerial |
| --- | ---: | ---: | ---: |
| WebGL2 | 2.24 | 2.69 | 3.40 |
| WebGPU | 1.87 | 2.33 | 3.59 |
| WebGPU without `discard` | 1.31 | 1.87 | 2.54 |
| WebGPU, visibility buffer, each pixel shaded once | 1.56 | 1.90 | 1.38 |

## What the numbers say

- **Pauses: a clear yes.** In WebGL the parallel build covers only half of the work. The rest comes with the first draw, and one triangle out of sight only moves the pause. In WebGPU no picture was late. The shader was ready after 0.84 and 0.95 s.
- **Speed: only with `discard` gone.** Without it the picture changes in 0.8 % (street) to 2 % (rooftop) of the pixels, because one arch on Suomenlinna (`island-walls.js:95`) and tile edges (`world.js:168`, `world.js:638`, `presentation/street-surface.js`, `presentation/city-lines.js:48`) are cut that way. They would have to be cut into the meshes. In WebGL that work gains 0.01 to 0.2 ms.
- **Culling is no reason for WebGPU.** The version built here (groups of 32, depth of the last picture, indirect draws) saves nothing: its own steps cost 0.2 ms and it does not touch instances.
- **Compared with r8/unseen (93609fee), not with the old state:** in a street captured from that version, the most that culling could still save is 0.48 ms in WebGL2 (2.76 to 2.28) and 0.53 ms in WebGPU (2.59 to 2.06). What r8/unseen itself saves cannot be read from this trial: its capture and that of its parent are two visits with different clouds and sign sheets, and the one with culling came out 0.15 ms slower. Its own measurement decides.
- **A visibility buffer pays only from the air,** and there at most. It loses on the street and is even on the roof. It shades one sample, so edges are not smooth (7.5 % of the aerial pixels are clearly different), and it ignores `discard`. A finished one costs more than these numbers.
- **Script is not the limit** (`audits/2026-12-24/README.md`), so the 1.3 to 1.5 ms saved there would not show in most views.

## Price of a port

Counted in the code:

- The shaders are the cheap part. `webgpu-trial/wgsl.js` (542 lines) turned 98 of 100 different programs from nine captures into WGSL, about 5 ms each. The other two draw points and need `gl_PointCoord`. All 42 of the street compile in WebGPU without a change by hand. 99.9 % (street), 99.8 % (rooftop) and 99.3 % (aerial) of the pixels are within 1 of 255 of WebGL2.
- The renderer is the dear part. Three's own WebGPU renderer takes no `ShaderMaterial` and no `onBeforeCompile` ([manual](https://threejs.org/manual/en/webgpurenderer)), and we have 78 `ShaderMaterial` and 9 `onBeforeCompile`. So all shaders would be rewritten in its node language, or we write a renderer.
- Our own would stand in for `WebGLRenderer` below the same scene: about 15 of its methods, some 30 render targets in 18 files, 17 files that reach into Three's internals and 13 with raw WebGL calls, many of those for measuring.

Guess, not measured: 3,000 to 5,000 new lines, most of the effort in shadows, mirrors, the temporal pass and streaming, none of which this trial drew. WebGL has to stay beside it, so every later change to rendering is tested twice.

**A part alone does not work.** A canvas has one kind of context ([HTML standard](https://html.spec.whatwg.org/multipage/canvas.html)). Carrying the colours of a WebGL canvas into WebGPU costs 0.29 ms at this size, but the depth stays behind, and houses, cars and trees hide each other.

**Browsers left out without WebGL:** 86.7 % of use worldwide has WebGPU in full and 3.3 % in part ([caniuse data](https://raw.githubusercontent.com/Fyrd/caniuse/main/features-json/webgpu.json)). Missing are Firefox on Android, Firefox on Linux by default, Safari on a Mac before macOS 26, and Chrome on part of the Linux machines ([state of the implementations](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status)).

## Smallest step a visitor would feel

Stay in WebGL and draw every program once behind the loading screen, since loading may take longer. That should move the half second to where nobody sees it. Untested here: how many programs are met only later today, how long all of them take, and whether the driver keeps them. If pauses remain after that, the next step is the stand-in renderer behind a switch in the address, with WebGL as the default.

## One sample instead of four, in WebGL2

Asked afterwards: does one sample bring the saving without a port? Yes, **21 to 33 % of the main pass, and `discard` can stay.** Same replay, milliseconds of the card.

| WebGL2 | Street | Rooftop | Aerial |
| --- | ---: | ---: | ---: |
| Four samples, as today | 3.00 | 3.69 | 3.84 |
| One sample, `discard` as today | **2.36** | **2.76** | **2.59** |
| One sample, no `discard` in opaque shaders | 2.22 | 2.70 | 2.52 |
| One sample, no `discard`, depth first | 3.06 | 2.82 | 2.63 |
| For comparison: WebGPU, four samples, no `discard` | 2.15 | 2.94 | 3.11 |

A depth pass first makes it worse and doubles the calls. WebGPU with one sample was not measured, so this is no race between the two.

Open, nothing of it is built or tried:

- **Edges.** `temporal.js` collects only what stands still. What moves by itself has an alpha of zero, is not shifted and never enters the image. So trams, cars and people would lose their smooth edges altogether and need another way to get them. That follows from the comment at the top of the file, no picture was made.
- To look at with whoever owns `temporal.js`: the same picture at rest, and no crawling edges while turning and beside moving trams, above all on wires, railings and window frames.
- Phones: `device.js` and `renderer.js` give them four samples too, because their cards are said to resolve them for little time. Not measured here.
- What the smoothing would cost, and the gain in the whole picture instead of the main pass alone.

## How it was measured

`webgpu-trial/` is not part of the release. `capture.js` takes one drawing of the main pass out of the running city with every draw, buffer, texture and uniform (base 75abe680). `run.js` repeats it in bare WebGL2 and bare WebGPU: forty drawings in a row, one wait for the card, the ways in alternating order. The WGSL was not written by hand as planned but translated from our GLSL, so both sides run the same shaders.

```
node webgpu-trial/capture.js <folder> --views street
node webgpu-trial/run.js <folder> same|pause|ceiling|cull|once|front|share --views street
```

The captures are 300 to 400 MB each and stay out of the repository. `capture.js` and `run.js` may be useful again, for any question about one picture of the city.

## What failed, and what is open

- **Unexplained: why WebGL gains so little without `discard`.** Chrome's translated shaders write a sample mask when the target has several samples, which looked like the reason. With one sample the gain is just as small (street 2.38 to 2.22 ms, others under 0.05), so it is not, or not alone.
- One sample without the copy at the end came out at twice the time (street 5.2 ms). That variant also skips `invalidateFramebuffer`, so it is probably a fault of the test. Do not use it.
- Depth drawn first in WebGL2: street 3.29 ms (worse), rooftop 3.50, aerial 3.36, for 1.1 ms more script. No clear win.
- The first culling mixed up the order of triangles and lost the lines on the road, which lie in the plane of the asphalt. Groups now keep their order. 26 to 104 pixels of the street still differ, 303 to 469 in the other views.
- Two of the three quiet runs began after six minutes of waiting without full quiet, probably because of a test run that went on (seen in the third). The street came out the same as in the first run (3.01 against 3.05 ms).
- Not tested: any other card, phone, browser or system, night and rain, shadows, mirrors and later passes, heat and battery, culling on the card together with shaders without `discard`, a pause inside the real app, and a visibility buffer with smooth edges.
