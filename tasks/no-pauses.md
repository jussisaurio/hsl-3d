# No pauses
status: active
branch: r6/smooth
priority: high
area: performance

The oldest complaint of all: the picture stops, above all on the way from the air down to the station and the bus square, and when the light changes.

Done when: no frame above 33 ms on a desktop and 50 ms in the phone profile on five paths, or a clear note about what is left and why. (1) The first 20 s of a visit. (2) From the opening view down to the station square. (3) From the air into a district nobody has looked at. (4) Day, dusk and night, rain on and off. (5) Into a tram and out again.

Measure: `node tools/long-frames.js [--cold] [--phone] --scenes=open,rest` and the scenes `dive`, `away`, `twilight`, `rain`, `board`, `street,day,night`. It names what held up each late frame.

Causes found and solved, longest frame before and after. Single runs on a machine that others used at the same time, so the cause is certain and the number is not.

| Path | Before | After | Cause |
| --- | --- | --- | --- |
| Down to the station, desktop | 317 ms | 33 ms | Above 500 m a moving map draws what moves into an image without multisampling. That needs a second set of pipelines, and nobody had built it. `presentation/moving-layer.js` builds it at rest, and until then the map draws as it does lower down. |
| To Pasila, desktop | 183 ms | none late | Four vertex layouts of the cabin program in one frame. `ready-draw.js` now counts pipelines, not only programs. |
| At rest after a cold load | 1,133 ms | 17 ms in one run, see below | The hidden regional map linked its programs and asked for the result at once. `overview-programs.js` |
| Sky dial, desktop | 450 ms | 150 ms | A material on screen changed to a twilight program that was not linked. It now keeps its light until it is (`lit-shader.js`). |
| Sky dial, phone | 1,883 ms | 367 ms | Twilight was never built ahead where the city goes straight to the canvas. `presentation/unseen.js` |
| Into a tram, desktop | 150 ms | 33 ms | The shadow maps waited for kinds of objects that were new to them. |

Left:
- One pipeline of a large shader holds up the driver for 50 to 400 ms, and WebGL can only build it at a draw. On a first visit the opening shows some thirty of them. They can be moved and spread, not avoided.
- In one cold run a single new pipeline of the vehicles took 883 ms at 14 s.
- On foot in the phone profile: 100 and 117 ms when walkers, street furniture and paving arrive together.
- A 9 MB texture goes up in one piece at dusk (36 to 63 ms).
