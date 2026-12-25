# Do not draw what nobody can see
status: active
priority: critical
area: performance
branch: r8/unseen

Before Central Station at eye height by day the city draws 869,000 triangles, 247,000 more for one redraw of the sun's shadow and 280,000 for the mirror in the wet ground (`node tools/scene-cost.js --view forecourt --detail`, r5/join eee03d41). 213,000 of the first belong to draws that change no pixel at all. That counts whole draws, so whatever is hidden inside a draw that shows a corner comes on top. There is culling by the edges of the view (`survey-view.js`), but none for what stands behind a house (`audits/2026-12-24/runtime.md`, "Occlusion culling").

Suspects by size: 129,000 triangles in one draw of `streets.js`, 78,000 for the crowd at its *far* step against 55,000 near the camera, 97,000 in ground and backdrop sheets that are fully hidden, and the shadow and mirror passes, which nobody has looked at in this way.

The city stands still and loading may take longer, so what can be seen from where can be worked out before the build.

Done when: the table of `scene-cost.js` before and after shows it for forecourt, esplanadi, harbour and tram, the quiet queue shows milliseconds of the card saved for street and rooftop, and a comparison along a walk, a ride and a flight finds no pixel that differs because something visible was left out.

Notes:

## What was done (r8/unseen)

- **Lamps** (`presentation/lamp-view.js`): one lamp was 1,274 triangles, both families in every one with half of it collapsed, and every lamp within 190 m was drawn, also behind the camera. Now each family has three steps by size on the screen (412/104/34 and 862/270/64 triangles) and only lamps in the view are sent.
- **Behind houses** (`bake-solids.js`, `domain/behind-houses.js`, `behind-houses.worker.js`, `presentation/behind-houses.js`): see ARCHITECTURE.md, "What houses hide". From the bake alone 74 to 91 % of the survey pieces of the nine centre tiles are hidden for an eye at street level, 27 to 71 % at 20 m, 1 to 5 % at 45 m.
- **Tools**: `tools/hidden-work.js` counts and times what reaches no pixel, `tools/hidden-check.js` looks for anything that is missing.

## Before and after

**Time**, quiet machine, `tools/compare.js`, 7596ef8d against 88badb9f, day, 1440x900 at density 2:

| View | picture before | picture after | | whole frame |
| --- | --- | --- | --- | --- |
| street | 4.29 ms | 4.06 ms | -5.3 % ± 0.1 | -3.6 % ± 0.8 |
| rooftop, eye 108 m up | 5.03 ms | 5.06 ms | +0.4 % ± 0.2 | +0.2 % ± 0.3 |

Triangles of the whole picture there: street 992,000 to 557,000, rooftop 948,000 to 869,000 (without some pieces of monuments, in both versions). Hiding switched off and on in one page (`tools/hidden-work.js`): street 4.32 to 4.08 ms, forecourt (-58,440,24,.1,.55) 3.70 to 3.66 ms, about 1 %.

**Triangles by `tools/scene-cost.js`: no valid table yet.** Until 555f0262 the tool left out the pieces that a sheet sends in a multi-draw after its first draw. Hiding makes more such pieces, so the first table (forecourt 886 to 550, tram 891 to 484, esplanadi 807 to 695, harbour 726 to 722) was too good and must not be quoted. The commit message and forum post #1605 still have it. With the repaired tool, thousands of triangles, 7596ef8d against 88badb9f:

| View | main before | main after | buffers MB | |
| --- | --- | --- | --- | --- |
| esplanadi, eye 122 m up | 947 | 832 | 117, 118 | one run each |
| harbour, eye 79 m up | 932 | 928 | 121, 121 | one run each, not in the same series |
| forecourt | 731 or 771 | 732 | 111 or 89, 111 | contradictory: no gain in this count. Not explained |
| tram, on board | 1000 or 389 | 570 or 267 | 136 or 138, 126 or 138 | the tram was not in the same place |

Pages with much less than 115 MB of buffers had not finished loading when they were counted. Look at that column before using a row.

From above 60 m houses hide next to nothing, so esplanadi and harbour gain by the lamps alone. The street view of `hidden-work.js` (245,420,22,.225,1.53) went from 983 to 556, of which 389 still reach no pixel: roof equipment 55, the edges of street strips 51, station concourse, walls and trees about 25 each. They stand in the view beside something that shows, or are smaller than a pixel.

`tools/hidden-check.js`, both pictures of the same instant, any difference counts: a walk on Kaivokatu (300 pictures), a ride beside tram 40-434 (260), a flight from the station over the Esplanade (267), and 60 eyes each at the harbour, in Kallio, in Kruununhaka and in Kamppi at night, 30 on Kaivokatu, four directions each. **No pixel differs.** Along the ways 99 to 100 % of the pictures had an answer in time, but the tool gives the worker more time than a real 60 Hz ride does.

## What does not pay, or did not work

- **Front to back, or a depth pass.** The scenery costs 61 % of the picture on the street, 69 % on the rooftop and 57 % at the forecourt. Drawn again over its own finished depth it still costs 49, 49 and 50 %. So pixels that something later covers cost at most about 12, 20 and 7 %, before the price of the pass itself. Not tried further.
- **Leaner people** gain little: the picture without any people is 2.3 % faster on the street and about 1 % on the rooftop. The far figure is now with r8/figures.
- **Roof equipment** cannot be seen from the street, but without all of it the picture is only 1.8 % faster (street), so its list was not cut by what houses hide.
- **Simulation out of view**: cars, cyclists and walkers together take about 0.6 of 4.4 ms script a frame on the street (Chrome profile, busy machine). People and cars outside the view steer those inside, so at most a part of that can go. Not touched.
- A sample by random boxes finds no fault with an answer that holds for three metres. The geometry says it is too far (comment in `domain/behind-houses.js`), so it holds for two.
- `tools/compare.js` shows 94.7 % changed pixels for bca82c98 against itself on the street, so it cannot judge this work there. `tools/hidden-check.js` draws both pictures in one page at the same instant.
- The first timing ran in the working folder while a part of the culling was already in it. Its "before" is not one. Time a copy.

## Open

Stopped on 25 December because the usage limit was reached, not because it was finished.

- The table of `scene-cost.js`: repeat all four views, one run at a time, two or three visits each, complete pages only. Find out why the forecourt shows no fewer triangles there.
- r5/join has this work up to 93609fee. Not merged yet: 88badb9f and what lies before it (everything is drawn once before a house may hide it, `seenInto` for halls one can look into) and 555f0262 (the repaired count in `tools/scene-probe.js`, monuments report all their triangles).
- The full tests passed on 855681c8 (1,447). For 555f0262 only the tests next to the change ran.
- `tools/hidden-check.js` along the ways ran on c76e2a22, not on later commits.
- Lamps were not looked at close up in their three steps, nor at night.
- Whoever changes houses in the bundled city runs `node bake-solids.js`. A test compares one tile only.
- `hidden-work.js` once reported "glMultiDrawElementsANGLE: Insufficient buffer size" while it left out pieces. Probably the tool's own doing, not proven. `hidden-check.js` never reported it.
- Still drawn behind houses: roofs, wires, stops, track ends, parts of the harbour and far lamps.
