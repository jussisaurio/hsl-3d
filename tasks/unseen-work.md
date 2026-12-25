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
