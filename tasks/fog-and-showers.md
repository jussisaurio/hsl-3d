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

What is known and what is not: the visibility, the wind and the place of the shower are measured. The height of the fog, its shape, the streaks of the curtain and the height of the cloud above are simulated, and README.md says so.

Allowed: `sky-uniforms.js`, `look.js`, `cloud-sky.js`, `clouds.js`, `lighting.js`, `air.js`, `optics.js` (the call of the haze), the weather modules (`weather-*.mjs`, `atmosphere.mjs`, `radar-cell.mjs`), the weather links in `main.js`, `lit-shader.js` (uniforms), their tests, README.md. New: `weather-air.js`, `showers.mjs`. One or two lines each, because these draw without the shared haze and stood dark in the fog: `car-paint.js`, `catenary.js`, `crowd-paint.js`, `vehicles.js`, `streets.js`, `root-shade.js` (the shade under trees), `presentation/city-lines.js`; and `sea-shader.js`, so that the water mirrors the fog and the shower.

## What failed on the way
- The bank applied to the sky below the horizon gave a white strip there. From above, the sky is now left alone and the haze closes the bank.
- Billows of 40 to 600 m looked like regular ripples from far away. Longer waves, and each one fades with the length of a pixel along the sight.
- Contact shadows, wires, lamp posts, road dashes and headlights showed dark or bright through the fog. They now thin out with `airClear()`.
- The first shower was a dark blue slab with a cut edge. The second leaned like beams of light and had a kink at the ground. The third trails in a curve and is upright where it lands.
- At night the bank was as dark as the sea. The lit city now shines into it from below; how strongly is chosen by eye, not measured.

## Weak, and not looked at
- The height of the bank, its billows and the streaks of the curtain are simulated. The bank covers the whole map alike, because one station reports the visibility.
- A shower throws no shadow of its own on the city below it.
- Inside the bank by day, the lower clouds still show faintly through the top.
- Seen only in previews (`?fog`, `?shower`). No live fog or shower was at hand, so the way from the station and the radar to the picture is covered by tests alone.
- How the weather comes and goes was not watched in a browser.
