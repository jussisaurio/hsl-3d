# No pauses
status: review
branch: r6/smooth
priority: high
area: performance

The oldest complaint of all: the picture stops, above all on the way from the air down to the station and the bus square, and when the light changes.

Done when: no frame above 33 ms on a desktop and 50 ms in the phone profile on five paths, or a clear note about what is left and why. (1) The first 20 s of a visit. (2) From the opening view down to the station square. (3) From the air into a district nobody has looked at. (4) Day, dusk and night, rain on and off. (5) Into a tram and out again.

Measure: `node tools/long-frames.js [--cold] [--phone] --scenes=open,rest` and the scenes `dive`, `away`, `twilight`, `rain`, `board`, `street,day,night`. It names what held up each late frame.

Longest frames on a desktop, in ms. Single runs on a machine that others used at the same time, so read the causes before the numbers. "New shaders" is the first run after a merge that changed most programs, "again" the run after it, when macOS has kept the pipelines. The old code was only measured with kept ones.

| Path | Before | After, new shaders | After, again | Cause that is gone |
| --- | --- | --- | --- | --- |
| Opening | 83 | 150 | 167 and 117 | none |
| Down to the station | 317 | 217 | 33 | Above 500 m a moving map draws what moves into an image without multisampling. That needs a second set of pipelines, and nobody had built it. `presentation/moving-layer.js` builds it at rest, and until then the map draws as it does lower down. |
| To Pasila | 183 | none late | 67, garbage collection | Four vertex layouts of the cabin program in one frame. `presentation/ready-draw.js` counts pipelines, not only programs. |
| Sky dial through dusk and night | 450 | 367 | 117 | A material on screen changed to a twilight program that was not linked. It keeps its light until it is (`lit-shader.js`). |
| Rain on and off | none late | 33 | 33 | |
| Into a tram and out | 150 | 33 | 33 | Shadow maps waited for kinds of objects that were new to them. Part of the 150 may have been the machine. |
| Day and night | not measured | 33 | | |

Cold load (`--cold`, every shader new): opening 417 before, 400 after. The rest of the first 20 s 1,133 before, nothing late in the last run, but 883 once in between. The hidden regional map linked its programs and asked for the result at once (`overview-programs.js`).

Phone profile (a throttled processor and a small window on the same graphics card, not a phone). There is no run of the old code. The first runs here were made half way through this branch.

| Path | First run | Last runs |
| --- | --- | --- |
| Opening | 317 | 433, 450, 433, 167 |
| Down to the station | 83 | 150, 183 |
| To Pasila | 117 | 133, 183 |
| Sky dial | 1,883 | 383, 383 |
| Rain | | 33, 33 |
| Into a tram and out | | 217, 183 |
| Street view at night | 117 | 67 |
| Day and night | 50 | 33 |
| Cold load, after the opening | | 134 |

So the goal is met on a desktop for rain, trams and the day switch, and for the descent once the pipelines are kept. It is not met for the opening, the sky dial and most of the phone profile. The descent on phones did not get better.

Solved on phones: twilight was never built ahead where the city goes straight to the canvas (`presentation/unseen.js`). The first question about the furniture near the station indexed its whole tile, 115 ms in Node, now by blocks of 32 m with the same answers in 240,000 comparisons (`simulation/pavement.js`). Crossings and benches are looked up one per frame.

What is left:
- One pipeline of a large shader holds up the driver for 50 to 400 ms, and WebGL can only build it at a draw. This is nearly everything that is left. It can be moved and spread, not avoided. Fewer and smaller shader variants would help.
- The sky dial starts to build twilight when it opens, so those pauses fall into the time when somebody uses it. Idea: build at rest before that, at the price of pauses there.
- Into a tram on phones: two waits of 96 and 115 ms for programs that had not linked (a basic material and the trees). Seen in one run of two. Not traced to a pass.
- Phones, street view: a bounding sphere of about 16 ms in the frame that draws the first shadows. The geometry is not identified.
- A 9 MB texture goes up in one piece at dusk (36 to 63 ms), and a new size of the drawing buffer costs 64 to 83 ms.

What failed: a limit on new pipelines per frame first kept programs out of the queue that links them, so nothing appeared. It may only count linked ones. Drawing a whole object to build its pipeline ran its hooks twice and gave `GL_INVALID_OPERATION`. One triangle with the hooks off does the same job.

A trap in the tool: starting the recording stops a throttled page for a third of a second. Phone runs before 24 December, 21:25 show that as a 300 to 400 ms frame at the start of a scene.
