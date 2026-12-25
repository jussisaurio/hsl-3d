# Sea fog under the cathedral, and a shower that crosses the bay
status: active
priority: high
area: sky
branch: r8/sea

Fog is an even grey in every direction today, and snow or rain falls everywhere at once. The station at Kaisaniemi reports the visibility, and the radar says for every square of about 800 metres how much falls there. Both can be seen: fog as a bank with a top, a shower as a curtain with an edge.

Chosen from four. A rainbow needs a shower first, and the ice at the shore exists already (`sea-winter.js`).

Done when: before and after pictures show
1. fog that fills the harbour with a visible top, the cathedral above it, from the air, from a roof and from the quay, by day and at night,
2. a snow shower over the bay with its edge, sunlit city beside it, where the radar reports it,
3. in fair weather the same picture as before, and no more than 3 % more time while the fog or the shower is there (timed by the coordinating session), without a new pass over the screen.
All tests pass, all shaders link, the opening scripts stay under their limit.

What is known and what is not: the visibility, the wind and the place of the shower are measured. The height of the fog, its shape, the streaks of the curtain and the height of the cloud above are simulated, and WEATHER.md says so.

Allowed: `sky-uniforms.js`, `look.js`, `cloud-sky.js`, `clouds.js`, `lighting.js`, `air.js`, `optics.js` (the call of the haze), the weather modules (`weather-*.mjs`, `atmosphere.mjs`, `radar-cell.mjs`), the weather links in `main.js`, `lit-shader.js` (uniforms), their tests, WEATHER.md.
