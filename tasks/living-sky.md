# Clouds with volume that light and shade the city
status: review
priority: high
area: sky
branch: r6/clouds

The sky fills a third of every view at street level, and its clouds are a flat picture. Clouds with volume, marched rarely and a small piece at a time into a sky map, would move, catch the sun at their edges, burn at sunset, carry the glow of the city at night and draw their shadows over streets, sea and roofs.

Done when: the sky holds up in still pictures and in a minute of motion at noon, sunset, night, snow and rain, its clouds and the shadows on the ground agree, the weather data decides how much cloud there is, and the time per drawing stays within 3 % of today's with no frame that is longer because of it.

What there is now:
- A block of noise, made in a worker, is marched into a map of the sky, one tile a frame. The map fades in over the last one every four seconds. Sky, sea, windows and car paint look the same map up, stars, moon and aurora stand behind it.
- The shadows on the ground come from the same deck. `streetLight()` applies them once for every material through `cloudSun(p)`.
- Share, height, thickness, wind and mist follow the observations (`deckOf()` in `weather-sky.mjs`). Without them it is a quiet day, as before. Without a map the sky is clear.
- The photograph, its bake script and 287 KB of downloads are gone.

Checked: 1158 offline tests, all programs linked by day, at dusk and at night, in the street, on board and in snow. Shown with four eighths of cloud, 47 % of the ground is in shadow. Over a minute of 600 pictures, no picture changes more than its neighbours.

What failed:
- Two textures for the sky and one for the ground: 18 in some materials, 16 are allowed. The shadows are a strip of the sky map now, only the sky itself blends two maps, and buses, trams and their cabins ask in the vertex stage (`CLOUD_ABOVE`). It shows only with snow on them, so only the link check finds it.
- A march that starts at a random depth looks like sand. Finding the skin of the cloud first cured it, longer blur did not.
- The grain that frays the edges hung on the next map and jumped every four seconds. No still picture showed it, a series of differences did.
- A page that had just been opened started its wind at zero, so the same instant had two skies. A test holds it now.

Weak:
- Time per drawing has not been measured (forum #404). The first sky takes four tiles a frame, look at that with `tools/long-frames.js`.
- Phones run the small map in theory only. Nobody has looked at one.
- Near the horizon the map has few rows, a strong zoom shows level streaks there.
- In a closed deck, straight up, a hollow can show a faint edge.
- Mirrors take the next map at once, without the fade.
- One deck for the whole city: a shower on the radar does not darken only its own part of the sky.
- The camera above the clouds still sees them from below. Nothing is drawn beneath it.

What comes next: the time, a phone, then the sky of `radar-cell.mjs` for showers with an edge.
