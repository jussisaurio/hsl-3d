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

`node tools/scene-cost.js`, thousands of triangles, r5/join 2be76b4b against r8/unseen with the same r5/join inside. *Unseen* are whole draws that change no pixel. The sun is one redraw of its map and did not change, nor did the mirrors.

| View | main before | main after | unseen before | unseen after | draws before | draws after |
| --- | --- | --- | --- | --- | --- | --- |
| forecourt | 886 | 550 | 241 | 41 | 204 | 186 |
| esplanadi, eye 122 m up | 807 | 695 | 25 | 30 | 196 | 195 |
| harbour, eye 79 m up | 726 | 722 | 112 | 110 | 216 | 213 |
| tram, on board | 891 | 484 | 384 | 221 | 176 | 152 |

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
