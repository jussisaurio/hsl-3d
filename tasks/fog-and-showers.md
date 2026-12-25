# Sea fog under the cathedral, and a shower that crosses the bay
status: review
priority: high
area: sky
branch: r8/fog

Fog is an even grey in every direction today, and snow or rain falls everywhere at once. The station at Kaisaniemi reports the visibility, and the radar says for every square of about 800 metres how much falls there. Both can be seen: fog as a bank with a top, a shower as a curtain with an edge.

Chosen from four. A rainbow needs a shower first, and the ice at the shore exists already (`sea-winter.js`).

Done when: before and after pictures show
1. fog that fills the harbour with a visible top, the cathedral above it, from the air, from a roof and from the quay, by day and at night,
2. a snow shower over the bay with its edge, sunlit city beside it, where the radar reports it,
3. in fair weather the same picture as before, and no more than 3 % more time while the fog or the shower is there (timed by the coordinating session), without a new pass over the screen.
All tests pass, all shaders link, the opening scripts stay under their limit.

What is known and what is not: the visibility, the wind and the place of the shower are measured. The height of the fog, its shape, the streaks of the curtain and the height of the cloud above are simulated, and README.md says so.

Allowed: `sky-uniforms.js`, `look.js`, `cloud-sky.js`, `clouds.js`, `lighting.js`, `air.js`, `optics.js` (the call of the haze), the weather modules (`weather-*.mjs`, `atmosphere.mjs`, `radar-cell.mjs`), the weather links in `main.js`, `lit-shader.js` (uniforms), their tests, README.md. New: `weather-air.js`, `showers.mjs`. One or two lines each, because these draw without the shared haze and stood dark in the fog: `car-paint.js`, `catenary.js`, `crowd-paint.js`, `vehicles.js`, `streets.js`, `root-shade.js` (the shade under trees), `presentation/city-lines.js`; and `sea-shader.js`, so that the water mirrors the fog and the shower.

## Second round, on WebGPU
The first version (r8/sea b4b6d20c) put the bank into the haze that every material draws. That was one more thing for each material to know, and it had no light inside. The coordinating session then asked for the picture first, so the third condition above no longer holds as written: there is now a pass of its own, and only while there is fog or a shower.

`fog-air.js` marches the bank and the curtains at a quarter of the resolution in 14 steps, and `finish.js` lays the result over the finished picture by depth. No material knows of fog any more, and `car-paint.js`, `catenary.js`, `crowd-paint.js`, `vehicles.js`, `root-shade.js`, `city-lines.js`, `lit-shader.js`, `look.js`, `air.js` and `lighting.js` are as they were on r8/christmas. `fog-map.js` holds the height of the bank: high over water, lower over the town. No compute pass is in it. rain builds the light of the lamps in the air as a compute volume on r8/air, and `nearLamp()` in `fog-air.js` is the one place where it goes in.

## What it costs
Time of the card for each pass (`tools/pass-times.js` with these views, medians of 40 pictures, two runs each, M4 Pro). The machine was busy, so the times of whole pictures ran from 3.4 to 11.5 ms and prove nothing. The two new passes were steadier:

| | march | settle | whole picture at best |
| --- | --- | --- | --- |
| fog, 2880x1800 | 0.11 to 0.21 ms | 0.01 to 0.04 ms | 3.4 to 5.9 ms |
| shower, 2880x1800 | 0.02 ms, 0.11 in a disturbed run | 0.02 ms, 0.09 disturbed | 7.5 ms, disturbed |
| fog, phone size 390x844 at 3, on the Mac | 0.07 to 0.10 ms, 0.27 disturbed | 0.01 ms, 0.34 disturbed | 1.1 to 1.7 ms |
| shower, phone size, on the Mac | 0.02 ms | 0.01 ms | 2.0 ms |

- So fog takes about 3 to 4 % of the picture on the desktop and about 7 % at phone size, more than the 3 % first asked for. A shower stays below 2 %. In fog the march of `air.js` rests, which gives a little back.
- What laying the veil over the picture adds to the last passes is not measured: it is lost in the noise (up to 0.2 ms at 2880x1800, nothing seen at phone size).
- When fog or a shower comes, the phone draws one new map of clouds in 15 tiles, as with any change of weather.
- In fair weather the passes are the same as before, and `collect` and the last pass take the same time in both builds. The rest of that comparison was too noisy. One street view was compared as a picture: 0.01 % of the pixels differ clearly. That was before the last changes, which touch the fair picture only through one lookup in the water at night.
- Not measured on a real phone. An iPhone needs many times longer for a picture than this Mac, so there it may be 1 to 2 ms. That is a guess.

## What failed on the way
- The bank applied to the sky below the horizon gave a white strip there. From above, the sky is now left alone and the haze closes the bank.
- Billows of 40 to 600 m looked like regular ripples from far away. Longer waves, and each one fades with the length of a pixel along the sight.
- An even density that follows the measured visibility was far too thin from above: the harbour lay open under it. Fog now holds more water the higher it reaches, and only its top is torn.
- The town drowned to the roofs at the height that suits the bay. The bank is 23 m high over the town and 36 m over water.
- The street at night was orange throughout. Lamps in the fog are weaker and paler, and weaker still for an eye inside.
- The first shower was a dark blue slab with a cut edge. The second leaned like beams of light and had a kink at the ground. The third trails in a curve and is upright where it lands. On WebGPU it was a blue pane again until its colour became a neutral grey.
- From the quay the clouds showed through the shower. The guess that a steep sight has too short a way through it was wrong, and a cloud at the top changed no pixel. The haze in front of a far shower made it thinner instead of paler, so a tenth of the bright clouds came through.
- The streaks of the lamps on the far shore stood on the water while the lamps themselves were hidden. The mirrored sky now carries in its alpha how much of them is left. They come from two places in `sea-shader.js`, the night map and the captured image of the shore, and the first attempt dimmed only one.

## Weak, and not looked at
- The height of the bank, its billows and the streaks of the curtain are simulated. The density in the picture is higher than the measured visibility alone would give, by eye. The bank covers the whole map alike, because one station reports the visibility.
- A shower throws no shadow on the city below it, and the water does not mirror it.
- What writes no depth fades like what is behind it: gulls over the bay stay dark in front of the bank.
- Seen only in previews (`?fog`, `?shower`). No live fog or shower was at hand, so the way from the station and the radar to the picture is covered by tests alone.
- How the weather comes and goes, and the picture on a real phone, were not watched.
- A screen without the last passes gets an even haze, without a bank.
