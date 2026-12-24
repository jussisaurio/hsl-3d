# Clouds with volume that light and shade the city
status: review
priority: high
area: sky
branch: r6/clouds

The sky fills a third of every view at street level, and its clouds are a flat picture. Clouds with volume, marched rarely and a small piece at a time into a sky map, would move, catch the sun at their edges, burn at sunset, carry the glow of the city at night and draw their shadows over streets, sea and roofs.

Done when: the sky holds up in still pictures and in a minute of motion at noon, sunset, night, snow and rain, its clouds and the shadows on the ground agree, the weather data decides how much cloud there is, and the time per drawing stays within 3 % of today's with no frame that is longer because of it.

What there is now:
- A block of noise, made in a worker, is marched into a map of the sky, one tile a frame. The map fades in over the last one about every six seconds. Sky, sea, windows and car paint look the same map up, stars, moon and aurora stand behind it.
- The shadows on the ground come from the same deck. `streetLight()` applies them once for every material through `cloudSun(p)`.
- Share, height, thickness, wind and mist follow the observations (`deckOf()` in `weather-sky.mjs`). Without them it is a quiet day, as before. Without a map the sky is clear.
- The photograph, its bake script and 287 KB of downloads are gone.

Checked: 1205 offline tests on b53f9e7d, all programs linked by day, at dusk and at night, in the street, on board and in snow. Over a minute of 600 pictures the change from one to the next stays even. A version compared with itself differs by at most one step of 255.

What failed:
- Two textures for the sky and one for the ground: 18 in some materials, 16 are allowed. The shadows are a strip of the sky map now, only the sky itself blends two maps, and buses, trams and their cabins ask in the vertex stage (`CLOUD_ABOVE`). It shows only with snow on them, so only the link check finds it.
- A march that starts at a random depth looks like sand. Finding the skin of the cloud first cured it, longer blur did not.
- The grain that frays the edges hung on the next map and jumped every four seconds. No still picture showed it, a series of differences did.
- The first sky had the city in a gap between clouds: no shadow on the centre for an hour, found only from the air. The wind starts from the best of 169 places now.
- With a fade of 1.6 s after a jump of the clock, `tools/compare.js` caught two pages in different states and found 15 to 23 % of the pixels changed. After a jump the fade takes 0.7 s.
- The first version of the look was too dark and too hard: storm grey undersides at noon, outlines cut into the night. More light scattered through, light thrown back by the ground and a density that rises slowly at the rim cured it.
- Rims looked like a comb. A texel was eight pixels wide on the screen and only two high, and the lookup was linear. Two rows for the lowest 15 degrees and a cubic lookup removed it, fraying the lookup only hid it.
- Eroding the base of a heap like its top made cotton balls. The base is left alone now.
- The shade of a cloud was lightened everywhere, also where no sun had been: water rose above its sunlit tone and a street in the shade of a house got brighter when a cloud came. It follows the sunlight that was taken away now. By the formula a roof keeps 60 to 66 % at noon and water 71 to 82 %.
- A page that had just been opened started its wind at zero, so the same instant had two skies. A test holds it now.

Weak:
- Time per drawing has not been measured (forum #404). The first sky takes four tiles a frame and a jump of the clock seven, look at that with `tools/long-frames.js`.
- Phones run the small map. It was looked at in a phone sized window with the small map, not on a real phone.
- In a closed deck, straight up, a hollow can show a faint edge.
- The sea mirrors about 8 % of the sky even from above, so water that mirrors a white cloud can be lighter than the photograph made it.
- An overcast sky was seen only in the test page of the sky, not over the city: the app shows one only when the observations say so.
- Looking into the sunset from the Market Square, the glare of the finished picture washes most of the clouds out, as it did with the photograph.
- Mirrors take the next map at once, without the fade.
- Without weather data a low winter sun meets much more cloud than a high one, so the centre can lose its sun for a while under a sky that is mostly blue.
- One deck for the whole city: a shower on the radar does not darken only its own part of the sky.
- Seen from above the clouds there are only their shadows. Nothing is drawn beneath the camera.

What comes next: the time, a real phone, then the sky of `radar-cell.mjs` for showers with an edge.
