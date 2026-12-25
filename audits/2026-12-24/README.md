# Technical audit, 24 December 2026

## Verdict

On an M4 Pro Mac the app holds 60 frames per second in every city view tested, and no frame took longer than 16.8 ms. The graphics card is the limit. In 13 city views it needs up to 16.65 ms for its slowest 5% of frames, while JavaScript needs at most 4.8 ms. Nothing pointed to memory or streaming as the limit.

The faults that matter most are in the picture, not in the speed:

- **Shadows point the wrong way.** By day, the shadows of nearby trams and buses, of people's legs and of train roof gear are 126° off the sun.
- **Bridges lie on the water.** 7.75 km of mapped road and rail bridges have no height, among them Kruunusillat, Kulosaari and Länsiväylä.
- **70, 72 and 75 Hz screens get 30% of the pixels.** The quality control mistakes normal frame timing for missed frames and drops to its floor in about 5 seconds.
- **The picture is soft.** A Retina MacBook gets a third of its pixels, and phones get 17% with no edge smoothing.

Of 152 checklist items, 60 exist as faults or limits, 69 were checked and are not a problem, 8 do not apply, and 15 are still unverified.

## Priorities

The order weighs what a visitor sees against cost and risk. *Measured* means timed or photographed in the running app. *Calculated* means computed from the shipped data or by running the app's own modules. *Read* means found in the source only.

### Fix first

| Fix | Finding and evidence | Gain | Frame cost | Effort |
| --- | --- | --- | --- | --- |
| Full quality on 70–75 Hz screens | Quality falls from 1.00 to 0.55 in 5.2 s with perfect timing (calculated, `pacing.js`) | Large on those screens | More pixels, on machines that have room | Low |
| Vehicle and leg shadows that follow the sun | Three shaders keep an old, fixed sun direction (read, checked twice: `road-light.js`, `crowd-paint.js`, `vehicles.js`) | Large at street level | None | Low |
| Sharper picture where the card has room | Canvas capped at 1.95 million pixels. At 5.18 million, the street still took 10.6 ms at the 95th percentile (measured) | Large everywhere | Only spare time is spent. Rooftop and aerial views pass 20 ms at full size, so the cap must adapt | Medium |
| Motion at the screen's own rate | The 60 FPS cap gives uneven steps at 75, 90, 144 and 165 Hz (calculated) | Even motion | Up to 50% more frames at 90 Hz | Low to medium |
| Smooth edges on phones | Phones get no multisampling and no filter (read, `renderer.js`) | Large on phones | Unknown until timed on a phone | Low |
| Bridges above the water | 7.75 km of bridges drawn at sea level (calculated; Lauttasaari seen in a picture) | Large: landmarks return | A few thousand triangles | High |

### Next

| Fix | Finding and evidence | Gain | Frame cost | Effort |
| --- | --- | --- | --- | --- |
| Trams and buses in the street's light | White paint in shade is 0.64 on a bus and 0.47 on a car (calculated) | Vehicles stop glowing in shade | One light lookup | Medium |
| Wires and lamp halos under grey sky | The cloud layer is drawn over them, 77–99% opaque (read, `weather-sky.mjs`) | Medium on grey days | None | Low |
| Corner shade that respects fog | Shading in corners is about 5 times too strong in fog at 300 m (calculated, `finish.js`) | Clean fog | None | Low |
| Shadows over the whole aerial view | Cast shadows end 860–1,014 m from the centre of view (read, `light-field.js`) | Medium from the air | One small texture | Medium |
| No light rebuild for far tiles | Each evicted tile restarts the whole light calculation, though it cannot change the result (read, `world.js`) | None visible | Removes a burst of about 30 frames | Low |
| Quality changes that keep the city | One quality step can discard up to 20 loaded tiles at once (calculated) | No missing far blocks | Shorter worst frame, more memory held | Low |
| Ground all the way to the haze | Gaps start 4.2–5.1 km from Kalasatama, Lauttasaari, Pasila and Itäkeskus on a fresh start (calculated) | Medium | 1–3 more draws | Low |
| Real heights in the suburbs | 60% of buildings outside the survey have a default height of 5 m. Where it can be checked, they are 10.8 m too low (calculated) | Real skyline | None | Medium |
| Long winter shadows | Shadows of people, cars and trees stop at 1.3 m per metre of height. A 14° sun needs 4.0 (read) | Medium in low sun | More blended area | Medium |
| Steady cabins on suburban trains | Rounding moves a cabin surface by up to 5 pixels at Kerava and 0.03 (typical) in the centre (calculated) | Steady rides | None | Medium |
| Steady live rides | Live vehicles and the camera use two clocks (read, `feed.js`) | Medium on rides | None | Low |

### Later

- Smooth night skies: noise is added after the 8-bit rounding that causes the bands.
- Roofs that meet at tile edges: 58% of 141 split buildings differ by 0.5 m or more.
- Walls under the round roof in Hakaniemi, which hangs in the air.
- Less graphics memory: the light maps hold about 84 MB, of which 25 MB is used only while light is recalculated.
- Trees that cast shadows on walls, cars and people.

## Baseline measurements

Every view held 60 frames per second. The slowest frame in any of them was 16.8 ms, and the average of the slowest 1% was 59.5 FPS.

The app redraws a resting rooftop view 30 times a second and an aerial view 12 times, so most refreshes there cost little. A machine with half this graphics power would miss frames in the aerial views first.

| View | Graphics, median / 95th (ms) | JavaScript, median / 95th (ms) | Draw calls | Triangles (thousand) | Textures (MB) | JS heap (MB) |
| --- | --- | --- | --- | --- | --- | --- |
| Street, centre, day | 6.72 / 7.29 | 1.8 / 2.3 | 147 | 828 | 290 | 222 |
| Street, centre, night | 6.25 / 10.52 | 2 / 2.5 | 158 | 876 | 274 | 231 |
| Street, Kumpula, day | 2.95 / 6.15 | 1.4 / 2.7 | 81 | 626 | 239 | 176 |
| Rooftop, centre, day | 8.08 / 9.73 | 2.5 / 3.1 | 145 | 866 | 263 | 221 |
| Rooftop, centre, night | 6.6 / 10.08 | 2.6 / 3.5 | 154 | 911 | 243 | 229 |
| Coast, day | 7.48 / 8.69 | 1.6 / 1.8 | 107 | 734 | 270 | 176 |
| Street, turning around | 7.95 / 12.38 | 2.1 / 3 | 129 | 772 | 392 | 327 |
| Street flight, 40 m/s | 7.12 / 10.73 | 1.9 / 2.6 | 124 | 758 | 343 | 284 |
| Rooftop flight, 120 m/s | 7.56 / 11.6 | 2.7 / 4.1 | 165 | 961 | 364 | 353 |
| Zoom from street to aerial | 5.98 / 13.9 | 2.5 / 4.1 | 137 | 855 | 377 | 310 |
| Street, processor 4× slower | 6.92 / 8.23 | 6 / 7.9 | 149 | 847 | 290 | 223 |
| Aerial, day | 2.03 / 16.65 | 1.5 / 4.8 | 11 | 14 | 281 | 252 |
| Aerial, night | 4.99 / 15.94 | 1.1 / 3.7 | 19 | 61 | 273 | 260 |
| Aerial coast, day | 2.52 / 15.81 | 1.3 / 3.6 | 11 | 14 | 262 | 215 |

Draw calls and triangles are medians, so the resting aerial views show a refresh with little to draw.

### Loading

From a local server, the first city picture appears 197–218 ms after the start, over 3 runs. One task blocks the page for 76–90 ms. The visit makes 228 requests and transfers 5.9–7.6 MB. A real network adds the download time.

### Extended navigation

Memory grows slightly, and this test cannot tell a slow leak from caches that are still filling. It visited 12 places within about 4 km of the centre, 3 times each. On the third lap the JavaScript heap was about 3 MB higher than on the second at 11 of the 12 stops, and there were 8–25 more graphics buffers. Texture memory and shader programs stayed level. A longer tour has to settle it.

### Picture size

More pixels fit at street level, but not everywhere. At the screen's full 5.18 million pixels, the 95th percentile was 10.6 ms at street level, 20.2 ms over the rooftops and 24.1 ms from the air.

### Graphics restart

After the browser took the graphics context away and gave it back, the daytime city stayed almost black for at least 10 seconds.

## Checklist

The list itself, with what each item looks like, is in [CHECKLIST.md](../CHECKLIST.md).

The lists below give the verdict for all 152 items. The full tables, with file and line, root cause, fix, visual gain, performance effect and complexity for each item are in [geometry.md](geometry.md), [image.md](image.md) and [runtime.md](runtime.md).

### Geometry and geography (36 items)

- **Faults or limits (17):** depth precision far away in walking and cabin views, position rounding on suburban trains, missing wall at tile cuts, mesh seams, overlapping footprints, open mesh edges, tiles that pop in, ground level that changes with detail, map scale (0.17% longer north to south), terrain shading steps, sunken ground floors, bridges without height, default building heights, water that climbs the shore, loading gaps, edge-of-region precision, floating building parts.
- **Not a problem (16):** z-fighting, clipping planes, inverted normals, T-junctions, bounding volumes, scale, coordinate systems, height datum, terrain cracks, roads against terrain, road draping, footprint alignment, haze, horizon, sun position (within 0.006°), seasons.
- **Unverified (1):** flicker of road markings.
- **Does not apply (2):** floating origin, terrain morphing.

### Image, light and materials (50 items)

- **Faults or limits (24):** edge smoothing on phones, pixel limits, glints, fine line patterns, colour bands at night, shadow direction, vehicle light, aerial shadow coverage, shadow length, missing casters, shadow gaps under thin posts, one shadow map for all distances, corner shade in fog, fixed exposure, strong tone curve on pale walls, light computed on screen colours, dark floor, cloud drawing order, glass blending, tree edges on phones, hand-tuned materials, fixed gloss, limited reflections, incorrect window reflections.
- **Not a problem (18):** texture shimmer, anisotropic filtering, mipmaps, stretching, tiling, ghosting, excessive effects, shadow acne, shadow aliasing, shadow shimmer, shadow resolution, contact shadows, blown highlights, flat light, indirect light, Fresnel, reflection clipping, uniform materials.
- **Unverified (5):** shimmer in motion, sharpness step when motion stops, leaf texture bleeding, light leaks through thin wings, shoreline edges.
- **Does not apply (3):** metalness, normal maps, screen-space reflections.

### Speed, memory, camera and simulation (66 items)

- **Faults or limits (19):** pixel load that jumps with quality, quality on 70–75 Hz, light rebuilds, large render targets, texture memory, uncompressed textures, bulk tile drops, eviction by quality, context loss, uneven frame pacing, two clocks on live rides, no distant building detail levels, no merged far city, double-sided walls, small per-frame allocations, whole-buffer uploads, slow walking below 20 FPS, straight-line motion between reports, shader switching at 627 m.
- **Not a problem (35):** 30 from reading the code, among them instancing, batching, culling, shader compile stalls, workers, disposal, streaming order, camera collision and input delay. 5 from measurement: draw calls (at most 300), triangles (at most 1.8 million), stutter, loading and request count.
- **Unverified (9):** slow memory growth in JavaScript and in graphics buffers, occlusion culling, overdraw, cost of the wall shader, scene graph size, garbage collection, repeated loading near quality 0.8, upload stalls at night.
- **Does not apply (3):** dynamic lights, bounding volume hierarchy, React.

## Method and limits

All baseline numbers come from the production build of commit `d2bf1d9f`, in headless Chrome at 60 Hz, with a 1440×900 window at double density. Camera positions were fixed and the sky was set to 21 June 14:00, or to night.

- **One computer.** Nothing was timed on a phone, an older laptop or a screen above 60 Hz. The findings for those come from calculation or code.
- **Scripted movement.** The camera was moved by a script, and the app did not treat all of it as a visitor's gesture. Rooftop flights were therefore drawn at about 40 FPS.
- **Smoothness is not proven everywhere.** A freeze when switching from night to day was reported on the live site. It is not in this baseline and is being investigated separately.
- **Local loading.** Loading times leave out the network.

Two faults were fixed before this report was finished, both in commit `56fa352c`: shadows from the wrong block that blackened the ground from the air, and the black city after a graphics restart. The first came with the new daylight that was already live, so it did not wait. All other fixes start after this report. The same tests will then be repeated for a before-and-after comparison.
