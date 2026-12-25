# Everything around the WebGPU renderer: who gets in, the title, a lost card, phones
status: active
priority: critical
area: performance
branch: r8/gpu-visitors

Part of `tasks/webgpu-renderer.md`. The city will need WebGPU. A visitor without it should learn so at once and in a friendly way, and a visitor with it should wait a few seconds, not up to 85.

Done when: (1) a browser without WebGPU shows the title with who has it and downloads nothing else, (2) a lost graphics card comes back without a reload, or the page reloads at the same place, (3) on a cold first visit the title leaves as soon as the first view has no gap, and nothing after it stops the picture, (4) the release steps check what can be checked here, and this file says what cannot.

Must not go live before the switch.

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

- `index.html` asks for the card and shows the refusal, with other advice where WebGPU exists but no card answers. `infrastructure/gated-page.js` makes every module, preload, worker and opening file of the release page wait. The answer took 1.4 ms in a Chrome window and 17 ms without a window (one try each).
- `gpu/card.js`: `openCard()`, and `keepCard()` which brings a lost card back. Tested with stand-ins only.
- `presentation/whole-picture.js`: what takes the place of the readiness code. Not in use yet.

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

- **Safari and every iPhone.** macOS 15.7.3 has Safari 18.6, and Playwright's WebKit 27.2 has no `navigator.gpu` here. It needs macOS 26 or a device.
- Any phone, any card but this one, a real loss of the card by the system.

What can be tested: the refusal in that same WebKit, the default limits, a loss by `device.destroy()`, a phone's size and density in Chrome.
