# No pauses
status: review
priority: high
area: performance
branch: r8/title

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
- A new size of the drawing buffer costs 64 to 83 ms.

Done since, on r7/opening. Single runs in the phone profile, on a machine that others used too:
- The bounding sphere at the first shadows was the street furniture, 96,000 reserved points, 16.9 and 17.4 ms. `street-kit.js` now sets it from the range of the furniture, and the calculation no longer appears.
- The 9 MB texture is the night photograph of a block. Two went up in one frame, 16.4 ms. Now 256 rows go up in each frame, 0.3 to 2.3 ms (`presentation/night-ground.js`), and the finished texture is the same byte for byte. The 36 to 63 ms named here before did not come back in any run. `long-frames.js` still reports 9 MB for each strip, because it counts the whole picture.
- Cold load on phones, after the opening: 1,700 ms before, 167 ms after. The first rest asked for the program that keeps the resting city before it was linked, and waited 1,661 ms. Desktops linked it ahead, phones did not (`main.js`, `aerial-cache.js`).

What is left of these three: the opening itself, 467 and 500 ms on a cold phone profile and 367 to 400 ms on a slow line. Nearly all of its long frames are first draws, so pipelines in the driver. The traffic lights (`signals.js`) wait 146 to 166 ms for their program on a cold phone. The sky dial still stops for up to 567 ms, also in first draws.

What failed: a limit on new pipelines per frame first kept programs out of the queue that links them, so nothing appeared. It may only count linked ones. Drawing a whole object to build its pipeline ran its hooks twice and gave `GL_INVALID_OPERATION`. One triangle with the hooks off does the same job.

A trap in the tool: starting the recording stops a throttled page for a third of a second. Phone runs before 24 December, 21:25 show that as a 300 to 400 ms frame at the start of a scene.

Done since, on r8/title: what WebGL can only build at a draw is drawn under the title now, for every light, snow, rides and the street. Numbers are in PERFORMANCE.md, "Every program under the title". The program of a district that leaves is kept (walls: 78 to 256 ms when they came back), and a tile of known kinds appears whole instead of ground first and one to four houses a picture.

The stop on the way up from the street (117 and 133 ms in the second audit) fits the programs for the view from above 627 m, which were linked but never drawn. They are drawn under the title now. In my own runs of that path the old version had no such frame on a quiet machine and one of 83 ms at another program on a busy one, so the cause is likely, not proven.

What failed on this branch:
- Samples for the view from above were built, and `compileCity` left them out without a word, because under the title everything needs a turn (`warmup.choose`). The same held for the vehicles from inside.
- A list of samples for each street object would have been long and soon out of date. The camera goes down to the street behind the title instead and loads the real ones.
- A hard limit cut the work off in the middle, and what the driver had in hand stopped the first pictures for up to 0.7 s. So no new work starts some seconds before it.
- Not tried, only read in Three: raising the count of a program alone would not bring it back. Three finds it by a number for the source, and that number goes with the last material. So the source has to stay as well.
- Drawing each program once was not enough. The same program with another blending is another pipeline, and the check in the title did not know that.
- The cold tour does not fit into a render slot of 150 s while others draw: the title alone took 64 to 80 s.

- The brake under the title did not work in the light turns: `asVariant` dropped the number of pipelines drawn. And one thing drawn in four ways went to the driver as a whole.
- "No frame above 50 ms" was wrong. The page's clock ran on while the screen stood still for 111 ms. `long-frames.js` counts the screen now.
- The stop when the sky dial opens is not caused by linking twilight at the same time. The dial is painted first since 041a7528, and it still took 160 ms.

- A return visit had no title at all, so everything was built in view. And with several pipelines for each thing the queue went round in turns, nothing got done for 8 s, and the title took that for a hang and left.

Open on r8/title:
- The goal is not met everywhere. Cold at dusk: 76 ms down to the square, 235 ms to Pasila, 575 ms at the dial. PERFORMANCE.md names the programs.
- Next, by what a visitor meets first: the two programs of the great hall and the balconies under the title, then the wall and sky programs that noon asks for after dusk.
- Chrome's own shaders at the dial and probably at the search. A trace with `disabled-by-default-skia.shaders` names them, look for `$1DBlur16`. The text shadow of the footer is not the cause.
- The title is long, about 78 s cold in December and 53 to 64 s with kept shaders, and can stand still for 2.5 s. A return visit is short, 8 s, but only while the driver has kept its pipelines, see PERFORMANCE.md, "Return visits". After a release that changes any shader the whole title comes again.
- Not measured: a real phone and the phone profile, a return visit with a kept browser profile, the film, a ride by `r`, and the memory of the added pipelines.
- `late-check.js` ran into its limit of 150 s, and its pictures differ from visit to visit, see `same-still-picture.md`.
- With snow, buses and trams ask for 17 textures where the card allows 16 (`snowLamps`). Three warns about it under the title. Not traced further, and older than this branch.
