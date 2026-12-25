# Everything around the WebGPU renderer: who gets in, the title, a lost card, phones
status: active
priority: critical
area: performance
branch: r8/gpu-visitors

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
- **A lost card**: `gpu/card.js`. The page loads again at the same place, once somebody looks at it, and gives up when the card goes twice within seconds of a load. Going on in the same page was built and taken out again: after it the sea had no reflections, and after the end of the browser's graphics process signs and paint were blank. What was selected or a walk is lost, a ride in the address is not. `tools/lost-card-check.js` does both for real. `context.adopt()` has no caller any more.
- **The title with WebGPU**: `presentation/first-whole.js`, instead of `first-minute.js`. It lifts when the city has arrived and two pictures in a row had no gap. Then rain, vehicles from inside and the other light are built beside the page.
- **`?report`**: `presentation/phone-report.js`, a panel for a screenshot from a phone. Sends nothing. A row for each ten seconds of the first ninety: late pictures, longest gap, longest drawing, longest wait for the card, pipelines, shaders translated, megabytes uploaded without uniforms, tiles.
- **Release steps**: `refusal-check.js` and `lost-card-check.js` run with the other checks of `dist-pages`.

## Open: the iPhone stutters for the first minute

Reported by the owner, 25 December. Cause unknown. The page that was live that evening (shader mark 0373597c) had no table of translated shaders, so the phone translated them all. In a build of fad31cdb without a table, a window of 402 x 700 on the Mac translated 154 in about 100 s, 80 of them in the first ten seconds, and had no late picture after 20 s. Whether this is what the phone suffers from has to come from a screenshot of `?report`.

webgpu, 25 December, cold, quiet machine, r8/gpu 8940076f, one run (forum #2236): title gone after 4.5 s, longest stop while opening 50 ms, 33 ms on the sky dial.

My first numbers, before that, one cold visit each, 9 Mbit/s, page slowed four times, busy machine, before the pipelines were shipped with the release: title gone after 17.9 s with WebGPU, 37.5 s with WebGL. The longest stop after it was 0.97 s and 0.42 s. With an unslowed page WebGPU took 13.5 s and stopped for 1.4 s, without any script of ours running. webgpu found the likely cause: Chrome's own drawing waits behind our pipelines.

## The readiness code: what goes when the context draws

| File | Then |
| --- | --- |
| `presentation/ready-draw.js` | gone, `whole-picture.js` instead. `program-ready.js` stays, it asks for the pipelines of the passes |
| `presentation/first-minute.js` | gone. The title waits for a whole first view, `buildBeside` does the rest behind the visitor's back |
| `variant-warmup.js` | shrinks to a list of things to build for another light or snow |
| `application/opening-shot.js` | keeps the camera, loses the limits of 85 s and the wait for `complete` |
| `presentation/rehearsal.js`, `light-change.js`, `presentation/moving-layer.js` | lose the waiting for the driver |
| `overview-programs.js` | **stays**. The regional overview is drawn by MapLibre, which has a WebGL context of its own |

## What cannot be tested on this Mac

- **Safari and every iPhone.** macOS 15.7.3 has Safari 18.6, and Playwright's WebKit 27.2 has no `navigator.gpu` here. It needs macOS 26 or a device.
- Any phone and any card but this one.
- **50 tools use Playwright's WebKit as their phone.** With WebGPU it shows only the refusal, so after the switch they need Chrome with touch and the size of a phone. That tests layout and touch, not Safari.

What can be tested: the refusal in that same WebKit, the default limits, a loss of the card, a phone's size, density and touch in Chrome.
