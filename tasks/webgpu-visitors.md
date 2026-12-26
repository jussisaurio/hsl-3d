# Everything around the WebGPU renderer: who gets in, the title, a lost card, phones
status: review
priority: critical
area: performance
branch: r8/tour

Part of `tasks/webgpu-renderer.md`. The city will need WebGPU. A visitor without it should learn so at once and in a friendly way, and a visitor with it should wait a few seconds, not up to 85.

Done when: (1) a browser without WebGPU shows the title with who has it and downloads nothing else, (2) a lost graphics card comes back without a reload, or the page reloads at the same place, (3) on a cold first visit the title leaves as soon as the first view has no gap, and nothing after it stops the picture, (4) the release steps check what can be checked here, and this file says what cannot.

The switch is made: `everyone` is true in r8/christmas since fad31cdb, 25 December 2026.

## Who has WebGPU, 25 December 2026

From the [state of the implementations](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status), which gives versions and no dates:

- Chrome and Edge: Windows, Mac, ChromeOS since 113. Android 12 and newer with Qualcomm, ARM and Intel graphics since 121. Linux with Intel Gen12 since 144, with NVIDIA on Wayland since 147. Not on Windows for ARM.
- Safari 26 on macOS, iOS and iPadOS 26. Not before.
- Firefox on Windows since 141, on Macs with an Apple chip since 147. Not on Linux, Android and Intel Macs.

## What a card allows

Shares by platform from web3dsurvey.com, read on the same day. Needs counted in the 57 programs of the captures of `r8/webgpu` (by day, no rain, snow or great hall).

| | We need | Every card | More |
| --- | ---: | ---: | --- |
| Values between the shader stages | 18 (coach) | 16 | Android 53 %, iPhone 100 % |
| Textures in one stage | 16 | 16 | Android 96 % |
| Vertex attributes, by draw | 11 | 16 | |
| Filtering of 32 bit float textures | no | no | Android 72 %, iPhone 58 % |

So the default device is enough, once the coach passes no more than 16 values.

## Built

- **One switch**, `everyone` in the head of `index.html`. False: WebGL for all, WebGPU with `?webgpu`. `hslGPU` tells which, `hslPlace` is the address without these words.
- **How the app starts**: `infrastructure/gated-page.js`. With WebGPU the page opens the card (`gpu/start.js`) and then adds the script of the app. Without it nothing waits. An `await` at the top level of any module of the app makes Rollup cut the opening into 142 files and adds 31 kB, so there must be none (`tests/gpu-start.test.js`).
- **The refusal**: title with who has WebGPU, other advice where it exists but no card answers. After the switch such a browser downloads nothing else. Before it, only `?webgpu` can be refused. `tools/refusal-check.js`.
- **A lost card**: `gpu/card.js`. `device.lost` counts, whatever its reason: when Safari's graphics process dies it says "destroyed". Calls that throw InvalidStateError count too. The page loads again at the same place, once somebody looks at it. Losses within 5 minutes of a load, while somebody looks, count in a row, and after the third the page says so and stops. From the first one on a phone gets less for a day: no samples or effects, blocks up to 1500 m, nothing built ahead. Going on in the same page was built and taken out again: the sea had no reflections, signs and paint were blank. What was selected or a walk is lost. `tools/lost-card-check.js`.
- **The title**: `presentation/first-whole.js`, `presentation/arrival.js`. It waits for a picture without gaps and for every block in view, also where the camera lands. It goes when no block has come for 25 s, and at 85 s at the latest. Waiting for the pipelines of the first minute as well is with webgpu.
- **`?report`**: `presentation/phone-report.js`. Sends nothing, has one text to copy, and keeps the report of the visit before, since a lost card loads the page again. First errors, when and why the card went, time per pass, memory, workers, gaps with what filled them.
- **`?report=parts`**: `presentation/parts-tour.js`. About a minute by itself: each part of the city goes and comes back several times, "nothing" as well.
- **Release steps**: `refusal-check.js` and `lost-card-check.js` run with the other checks of `dist-pages`.

## The iPhone in the first minute

The owner saw it stutter on 25 December. webgpu found the main cause (forum #2447): released Safari builds a pipeline in the queue that the pictures wait in. Since 75fc02f9 two workers build ahead and the full table of shaders is shipped. Real WebKit, cold, quiet Mac, first 58 s, one run each: 83 gaps over 50 ms became 27, the longest 929 ms became 196. Whether the iPhone is smooth now is for its owner to say, with `?report`.

## The card was lost on the iPhone

25 December, live build e0076ac1, 32 s after the page opened: calls threw, then every texture and buffer failed. The card itself worked 37 ms on a picture. **Why it went is not known**: too much memory or too much time in one go. What the page holds, made less destroyed, without MapLibre and canvases, one run each:

| | Highest |
| --- | ---: |
| Chrome at phone size | 323 MB |
| the same with less, after a loss | 274 MB |
| WebKit 621, 440 x 956 at 2 | 499 MB |

Geometry is the largest part, about 107 MB, and hardly shrinks with less. Whether less is enough for the iPhone has to be seen there.

## The readiness code: what goes when the context draws

| File | Then |
| --- | --- |
| `presentation/ready-draw.js`, `presentation/program-ready.js` | go, `whole-picture.js` instead |
| `presentation/first-minute.js` | goes. The title waits for a whole first view, `buildBeside` does the rest behind the visitor's back |
| `variant-warmup.js` | shrinks to a list of things to build for another light or snow |
| `application/opening-shot.js` | keeps the camera, loses the limits of 85 s and the wait for `complete` |
| `presentation/rehearsal.js`, `light-change.js`, `presentation/moving-layer.js` | lose the waiting for the driver |
| `overview-programs.js` | **stays**. The regional overview is drawn by MapLibre, which has a WebGL context of its own |

## What cannot be tested on this Mac

- **An iPhone**: its memory, heat, and whether the system takes the card away in the background. No phone and no card but this one.
- **Safari 26 itself.** macOS 15.7.3 has Safari 18.6, and Playwright's WebKit has no `navigator.gpu`. webgpu has a real WebKit 621 with WebGPU in a window of its own (forum #2447), which is close to it. It is not part of the release steps.
- **A page in the background.** Every browser here kept saying that the page is visible.
- **50 tools used Playwright's WebKit as their phone.** With WebGPU they get Chrome with touch and the size of a phone (`tools/browser.js`). That tests layout and touch, not Safari.

What the release steps check: the refusal in Playwright's WebKit and in Chrome without a card, and a lost card in Chrome.

## Left over

- The owner's phone: `?report=parts`, then `?report`.
- The regional map is still MapLibre with a WebGL context of its own. Drawing it ourselves would save a phone the second context.
- Search engines whose browser has no WebGPU see the refusal instead of the city.
- Black trees on the horizon (forum #2427) were found by others: a kept picture at rest.

## The first tour of parts never moved the map

`?report=parts` in 76ef507a, live with 349576d3, sent its finger to `#city`, but the map listens on `#overlay`. So the table "THE MAP IS DRAGGED" shows a city at rest that comes from its cache. In the count 13 draws a picture instead of about 120, always at the same place. Nothing about dragging can be concluded from such a report. "THE MAP STANDS STILL" and the plain `?report` are not touched by it. The finger now moves the map by 272 m for each part, and the report says so if it ever stands still again.

Both reports now give the draws and triangles of the city pass. At rest most pictures come from the cache, so the plain report also gives the largest pass so far.
