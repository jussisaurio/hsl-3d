# The checklist, item by item, 25 December 2026

Every item of [audits/CHECKLIST.md](../CHECKLIST.md), with the verdict of the first audit (d2bf1d9f) and of this one (a4da35bc). The numbers and pictures are in the [report](README.md).

**Exists** means the fault or limit is there, **absent** means it is not. **Unverified** means that nobody has looked closely enough to say. "Read" means that only the source was looked at, which is weaker than "calculated" or "measured". Change is empty where nothing worth a word happened.

The 149 items of sections 1 to 9: 74 absent, 56 exist, 12 unverified, 7 do not apply. Of all of them 16 are solved, 17 better, 28 unchanged faults or limits, 10 worse, 1 new. The first audit counted 152, because it had three rows of its own that are not in the list. Several items here can be one fault in the report, so these numbers differ from the 60 there.

## 1. Geometry and rendering

| Item | 24 December | 25 December | Change | Why |
| --- | --- | --- | --- | --- |
| Z-fighting | absent | absent |  | Roads lie 0.02 m over the ground at all 812,410 road triangles (calculated) |
| Depth buffer precision | exists | exists | unchanged | Steps of 0.35 to 0.50 m at 1 km in walking and cabin views (calculated) |
| Floating-point precision loss | exists | absent | solved | At most 0.01 px at Kerava and the airport (calculated) |
| Clipping plane issues | absent | absent |  | The planes have not changed, only that the near one now stays at 0.12 m close to people (read) |
| Backface culling | exists | exists | better | No slit is left between halves of a house in the bundled tiles, streamed tiles still have it |
| Inverted normals | absent | absent |  | 0 of 385,153 triangles of the mapped houses face the wrong way (calculated) |
| Mesh cracks and seams | exists | exists | better | No step at any of the 573 joints of the bundled tiles (calculated). Streamed tiles are not evened out |
| Geometry intersections | exists | exists | unchanged | 174 mapped houses overlap surveyed roofs, same data and threshold |
| Non-manifold geometry | exists | exists | unchanged | 78,481 open edges in the survey, no visible effect found |
| T-junctions | absent | absent |  | 0 height differences at the edges of tiles and of the 20 coarse patches (calculated) |
| Object popping | exists | exists | unchanged | Tiles still appear whole, without a fade (read) |
| LOD popping | exists | exists | unchanged | The ground still rises by a median of 3.7 m when a fine tile replaces the backdrop |
| Incorrect bounding volumes | absent | **unverified** |  | The bounds of tiles are held by a test. Those of the new benches, bridges and trees were not looked at |
| Scale inconsistencies | absent | **unverified** |  | Not measured again. The sizes of vehicles were not part of this repeat |

## 2. Image quality and aliasing

| Item | 24 December | 25 December | Change | Why |
| --- | --- | --- | --- | --- |
| Aliasing | exists | exists | better | Phones and tablets with a touch screen now have four samples a pixel (read). Not measured on a phone |
| Temporal aliasing | unverified | exists | better | Still visible in motion. Over the rooftops a third of what it was, in the street as much as before (measured) |
| Specular aliasing | exists | exists | unchanged | The same exponents. At rest the collected image averages the glints |
| Moiré patterns | exists | exists | unchanged | Slats of car grilles have no filter (read) |
| Texture shimmering | absent | absent |  | Paving in a slow turn differs by 1.1 of 255 from picture to picture (measured), its filter is the same |
| Insufficient anisotropic filtering | absent | absent |  | Still 8 on paving and signs, 4 on ground and vehicles, 2 on leaves (read) |
| Incorrect mipmapping | absent | **unverified** |  | Many textures are new. Their smaller steps were not looked at one by one |
| Texture bleeding | unverified | absent | solved | The leaf pictures did touch each other. The new ones end before the edge of their cell (calculated) |
| Texture stretching | absent | **unverified** |  | Not looked at again |
| Visible texture tiling | absent | **unverified** |  | Not looked at again |
| Colour banding | exists | exists | unchanged | The noise still comes after the rounding, so it cannot hide the bands in the sky (read) |
| TAA ghosting | absent | absent |  | Now there is a collected image. Whatever moves is kept out of it by its design (read). Two leftovers were found this morning and repaired in a4da35bc. Nobody has judged it in motion for long |
| Excessive post-processing | absent | **unverified** |  | Haze, glow and sharpening are new. That is a matter of taste, and was not judged |
| Incorrect pixel ratio | exists | exists | better | A view at rest has the full resolution of the screen, a moving one does not. Phones still get 17 % |

## 3. Lighting and shadows

| Item | 24 December | 25 December | Change | Why |
| --- | --- | --- | --- | --- |
| Shadow acne | absent | absent |  | Same offset, same map (read) |
| Peter Panning | exists | exists | unchanged | A gap of 16 to 29 cm at the foot of thin posts, same offset (read) |
| Shadow aliasing | absent | absent |  | The filter of 2 to 14 samples has not changed (read) |
| Shadow shimmering | absent | absent |  | The map still moves in whole points (read) |
| Shadow map resolution issues | absent | absent |  | Still 2,048 points, 8 cm to 1 m each (read) |
| Shadow cascade transitions | exists | exists | unchanged | One map that changes its width at three distances (read) |
| Light leaking | unverified | exists | unchanged | Only through wings thinner than 4.4 m, at most 35 % (calculated). It was so before, now it is known |
| Missing contact shadows | absent | absent |  | Shadows under people, cars and trees are there, and now follow the sun |
| Insufficient ambient occlusion | absent | absent |  | Corner shade is on in all clear views (read) |
| Excessive ambient occlusion | exists | exists | better | Scaled by what shows through the haze. It still darkens direct sun |
| SSAO halo artifacts | no row | **unverified** |  | Not a row in the first audit. A crew member reports dark smears beside balconies, not explained yet |
| Incorrect exposure | exists | exists | unchanged | Fixed, by design |
| Incorrect tone mapping | exists | exists | unchanged | Slope 0.30 at white, 0.29 before (calculated) |
| Incorrect colour space / gamma | exists | exists | unchanged | Light multiplies encoded colours, by design |
| Crushed blacks | exists | exists | better | A grey of .10 leaves as 19.8 of 255, 15.8 before (calculated) |
| Blown highlights | absent | absent |  | The curve over white is almost the same (calculated) |
| Flat lighting | absent | absent |  | Sun and shade differ in all pictures of the pairs |
| Inconsistent lighting | exists | absent | solved | One sun direction for all, and trams and buses in the light of the street (read, measured) |
| Missing indirect lighting | absent | absent |  | The light field with one bounce is still there and reaches further (read) |

## 4. Materials, glass, water, reflections

| Item | 24 December | 25 December | Change | Why |
| --- | --- | --- | --- | --- |
| Incorrect PBR materials | exists | exists | unchanged | Still tuned by hand, up to 18 % apart (read) |
| Incorrect roughness | exists | exists | unchanged | Fixed gloss for all but sea and wet ground (read) |
| Incorrect metalness | not applicable | not applicable |  | There is no such parameter |
| Incorrect normal maps | not applicable | not applicable |  | There are no normal maps |
| Missing environment maps | exists | exists | unchanged | One small cube for vehicles, buildings only (read) |
| Incorrect reflections | exists | exists | better | Wet streets mirror the real picture now. Windows still show made-up houses, all but one |
| Screen-space reflection artifacts | not applicable | exists | new | Wet streets have mirrored the picture since d114682c, so they cannot mirror what is outside it. The code goes on along the edge of the picture instead (read). Not judged in rain |
| Transparency sorting | exists | exists | better | Clouds no longer cover wires and lamps. Glass of vehicles is still unsorted |
| Alpha blending artifacts | exists | exists | unchanged | Overlapping vehicle glass blends in the order of the list (read) |
| Alpha testing aliasing | exists | exists | better | Leaves on phones have soft edges now (read). Not seen on a real phone by this audit |
| Incorrect Fresnel effect | absent | absent |  | Same rule for fronts and sea in the parts that were read. Wet ground has its own |
| Water shoreline artifacts | unverified | exists | better | Rock and quays hide the edge in many places. Where neither stands, the old edge is left |
| Water reflection clipping | absent | absent |  | The mirror of the shore has not changed (read) |
| Material uniformity | absent | absent |  | Tone and wear for each slab, block and house are still there |

## 5. Large-scale city

| Item | 24 December | 25 December | Change | Why |
| --- | --- | --- | --- | --- |
| Large-world coordinate precision | exists | absent | solved | See rounding in section 1 |
| Floating origin / origin rebasing | not applicable | not applicable |  | No moving origin, and none is needed since vehicles are drawn relative to the eye |
| Coordinate reference system mismatch | absent | absent |  | Mapped houses fit the surveyed roofs best without a shift, or with 1 m, at 12 tiles (calculated) |
| Map projection distortion | exists | exists | unchanged | North to south is 0.17 % too long. Nothing visible depends on it |
| Elevation datum mismatch | absent | absent |  | Same data for ground and survey. 79 bridges have heights of their own now |
| Terrain tile seams | exists | exists | unchanged | Heights match exactly, the shading steps at 5.5 % of edge points (calculated) |
| Terrain LOD cracks | absent | absent |  | The coarse level still lies at least 2.00 m under the fine one (calculated) |
| Terrain morphing artifacts | not applicable | not applicable |  | Two fixed levels, nothing changes shape |
| Floating buildings | unverified | absent | solved | 10 parts hung in the air. Eight have walls now, one lies on a hall, one is so on the map |
| Sunken buildings | exists | exists | unchanged | 13.2 % have a corner more than 1 m deep (calculated) |
| Road–terrain Z-fighting | absent | absent |  | See Z-fighting in section 1 |
| Road draping issues | absent | absent |  | The strips still lie 0.02 m over the ground everywhere (calculated) |
| Road marking flickering | unverified | exists | better | A little flicker is left, a fifth to a third less (measured) |
| Bridge and tunnel layering | exists | exists | better | 0.18 km of bridge over water still lies on the water, 7.8 before (calculated) |
| Building footprint misalignment | absent | absent |  | See coordinate systems, within 1 m (calculated) |
| Incorrect building heights | exists | exists | better | 1,335 bundled houses with a made-up height, 5,113 before (calculated). None measured in Espoo and Vantaa |
| Shoreline alignment | exists | exists | better | The ground still climbs over the sea at 2.1 % of points, but quays and rocks hide it |
| Tile loading gaps | exists | absent | solved | No hole inside the haze (test). In the first 5 to 7 seconds the horizon still has its gap |
| Atmospheric perspective | absent | absent |  | Still a haze by distance, now with beams and glow |
| Horizon rendering | absent | absent |  | The far edge has not changed (read) |
| Sun position accuracy | absent | absent |  | At most 0.006 degrees off in 2024 to 2029 (calculated) |
| Seasonal consistency | absent | absent |  | The rule for leaves, turf and ice has not changed (read) |

## 6. Graphics performance

| Item | 24 December | 25 December | Change | Why |
| --- | --- | --- | --- | --- |
| Excessive draw calls | unverified | exists | worse | 187 to 234 draws in motion, 119 to 165 before. At rest 23 instead of 145 (measured) |
| Excessive triangle count | unverified | exists | worse | 790,000 to 1.0 million in motion, 5 to 12 % more (measured). r8/unseen found 213,000 at the station that change no pixel |
| Missing instancing | absent | absent |  | Cars, people, trees and lamps are still drawn in batches (read) |
| Missing geometry batching | absent | **unverified** |  | The harbour alone is now 51 draws instead of 8 (read by the work on it). Whether they could be joined was not looked at |
| Poor Level of Detail (LOD) | exists | exists | unchanged | Every triangle of a far house is drawn |
| Missing hierarchical LOD (HLOD) | exists | exists | unchanged | No merged far city |
| Ineffective frustum culling | absent | absent |  | The code that sorts by the view has not changed (read) |
| Missing occlusion culling | unverified | **unverified** |  | There is none. What it would save is the work of r8/unseen, which also does the timing |
| Overdraw | unverified | **unverified** |  | Timing belongs to r8/unseen as well |
| Fill-rate bottlenecks | exists | absent | solved | Each step down in quality now shades fewer pixels (calculated) |
| Excessive device pixel ratio | exists | exists | better | No loss at 70 to 85 Hz any more. The cap for each drawing is the same |
| Expensive shaders | unverified | exists | worse | Coast +61 and +63 %, harbour from the air about +40 %, centre from the air by day +10 and +23 % (measured). Rooftops by day are 13 % cheaper |
| Excessive material count | absent | absent |  | Many materials still share few programs, see the next row |
| Shader variant proliferation | absent | absent |  | 87 programs at the station, 76 before, at most 108 (measured). More, but few |
| Shader compilation stutter | absent | exists | worse | No late frame in the street. A first visit on a phone takes about a second longer (measured by the work itself). See also microstutter in section 9 |
| Excessive dynamic shadows | absent | absent |  | The map holds what stands still. New are the shadows of the three nearest coaches, worked out in the shader (read) |
| Excessive dynamic lights | not applicable | not applicable |  | No lights of Three.js. Lamps are worked out in the shaders, now also those on the sea |
| Expensive post-processing | absent | **unverified** |  | The parts were not timed one by one. The image in full resolution is new |
| Unnecessary render passes | exists | absent | solved | Tiles out of reach no longer start the light again |
| Excessive double-sided rendering | exists | exists | unchanged | Survey and roofs |
| GPU readback stalls | absent | absent |  | No `readPixels`, `finish` or `getError` in the app (searched) |
| Oversized render targets | exists | exists | worse | About 94 MB of new images at the station |

## 7. Processor and JavaScript

| Item | 24 December | 25 December | Change | Why |
| --- | --- | --- | --- | --- |
| Excessive scene graph complexity | unverified | exists | worse | 2,315 objects, 549 before. Going through them takes 0.05 ms, 0.02 before (measured) |
| Unnecessary matrix updates | absent | absent |  | Tiles are still frozen, and the still parts of the harbour are too since 41b50073 (read) |
| Per-frame memory allocations | exists | exists | worse | 90 small collections a minute instead of 25 (measured) |
| Garbage collection stutter | unverified | absent |  | No late frame in 60 s of walking, longest pause 5.9 ms (measured). It was fine before too |
| Expensive raycasting | absent | absent |  | One, on a tap at a ship, none in a frame (searched) |
| Missing spatial indexing | absent | absent |  | The grids are still there (read) |
| Missing BVH acceleration | not applicable | not applicable |  | Nothing would use it |
| Main-thread blocking | exists | absent | solved | At most two tiles are dropped in one call (read) |
| Insufficient Web Worker usage | absent | absent |  | Clouds, harbour, traffic ahead and monuments have their own workers (read) |
| Redundant per-frame calculations | absent | absent |  | A city at rest now keeps its scenery and draws it anew ten times a second (read) |
| Unnecessary buffer uploads | exists | exists | unchanged | Tree colours are still sent whole (read) |
| Excessive React re-renders | not applicable | not applicable |  | There is no React |
| Inefficient animation loops | absent | absent |  | Still one loop for the map (read) |
| CPU–GPU synchronization stalls | absent | absent |  | See readback in section 6. The new wait for the card on phones asks and does not block (read) |

## 8. Memory, loading, streaming

| Item | 24 December | 25 December | Change | Why |
| --- | --- | --- | --- | --- |
| Memory leaks | unverified | absent | solved | There was one, about 1 MB for each lap of twelve places. Now the third lap ends 2 MB above the second (measured) |
| GPU memory leaks | unverified | absent |  | Level from the second lap on (measured). It was so before too |
| Missing Three.js resource disposal | absent | absent |  | Follows from the row above. Not traced again part by part |
| Texture memory bloat | exists | exists | worse | 412 MB at the station, 275 before (measured) |
| Duplicate assets | absent | absent |  | 7 files with the same content twice in the source, as before (counted) |
| Uncompressed textures | exists | exists | unchanged | RGBA8 everywhere |
| Uncompressed geometry | absent | absent |  | Same packed format (read) |
| Excessive initial loading time | unverified | absent |  | First picture after 202 to 243 ms from a local server, 199 to 210 before (measured). Time until the title lifts is not part of this test |
| Inefficient asset streaming | absent | absent |  | Nearest first (read) |
| Missing tile prioritization | absent | absent |  | Same rule (read) |
| Missing tile eviction | exists | absent | solved | The radius no longer follows quality (read) |
| Cache thrashing | unverified | absent | solved | Follows from the row above |
| Excessive network requests | unverified | exists | worse | 281 requests in a visit, 225 to 228 before (measured) |
| Asset decoding stalls | absent | absent |  | Still in workers (read) |
| Texture upload stalls | unverified | absent | solved | No late frame on a night flight, 11 frames with more than 4 MB instead of 22 (measured) |
| WebGL context loss | exists | absent | solved | The street looks as before 10 s after the restart (picture). The light on the ferry deck has no such repair |

## 9. Camera, movement, simulation

| Item | 24 December | 25 December | Change | Why |
| --- | --- | --- | --- | --- |
| Camera jitter | exists | absent | solved | One clock for live rides, under 5 mm (calculated by the work itself) |
| Camera clipping | absent | absent |  | New rules keep the camera behind a tram out of houses. The walker still stops at walls in steps of 0.75 m (read) |
| Frame rate dependent movement | exists | exists | unchanged | Walking slows down below 20 frames a second (read) |
| Frame pacing issues | exists | absent | solved | Even at sixteen rates from 50 to 240 Hz (calculated) |
| Microstuttering | unverified | exists | worse | **The zoom from the street up to the air stops once for 117 and 133 ms, in both runs. Before 17 and 33.** The rooftop flight has one stop of about 0.1 s in one of two runs, as before. All else is even |
| Delta time spikes | absent | absent |  | The loop has not changed. Traffic was rewritten in parts, its limit was not looked at again |
| Simulation timestep instability | absent | absent |  | Same limits in the parts that were read |
| Missing interpolation | exists | exists | better | Smooth between reports, trams no longer jump. Trains still step on 4 of 39 |
| Gimbal lock | absent | absent |  | Same order of turning (read) |
| Incorrect field of view (FOV) | absent | absent |  | Same angles (read) |
| Near-plane clipping | absent | absent |  | Now 0.12 m close to people, whatever moves the camera (read) |
| Input latency | absent | **unverified** |  | Not measured, then or now |
| LOD thrashing | exists | exists | unchanged | No margin at 627 m (read) |
| Collision tunnelling | absent | absent |  | Same steps for walking and flight (read) |

## 10. Metrics

Before is d2bf1d9f, now is a4da35bc. All views are in the [tables of the report](README.md#before-and-after-in-numbers).

| Metric | Verdict | Before | Now |
| --- | --- | --- | --- |
| FPS | same | 60 in every view | 60 in every view |
| Frame time | same | 16.7 ms median | 16.7 ms median |
| 1% low FPS | **worse in the zoom** | 59.5, zoom 55 and 59.5, rooftop flight 43 and 59.5 | 59.5, zoom 36 and 36, rooftop flight 45 and 59.5 |
| 0.1% low FPS | **worse in the zoom** | zoom 30 and 59.5, rooftop flight 9 and 59.5 | zoom 8 and 9, rooftop flight 10 and 59.5. Only recordings of 1,000 frames or more have it |
| P95 / P99 frame time | same | 16.8 / 16.8 ms | 16.8 / 16.8 ms |
| CPU frame time | **worse in motion** | street turn 1.8 to 2.1 ms | 3.0 ms |
| GPU frame time | **mixed** | full drawing: street 4.13, rooftop 5.74, coast 4.22 ms | 4.18, 5.02, 6.71 ms |
| Draw calls | **worse in motion** | street turn 124 to 129 | 192 |
| Triangle count | **worse in motion** | street turn 763,000 to 803,000 | 855,000 to 857,000 |
| Active geometries | **unverified** | Not counted as such. Graphics buffers at the station: 632 to 666 | 991 to 996 |
| Active textures | **worse** | 116 to 125 at the station | 141 to 142 |
| Shader program count | **worse** | 76 to 77 at the station | 87 |
| GPU memory estimate | **worse** | 434 to 451 MB at the station, 593 to 598 in the turn | 582 MB, 722 to 723 |
| JavaScript heap | **worse** | 220 to 222 MB at the station | 258 to 261 MB |
| Time to first rendered frame | a little worse | 199 to 210 ms, local server | 202 to 243 ms |
| Time to interactive | **unverified** | Not measured | Not measured |
| Long tasks | a little worse | None in the views, longest while loading 87 ms | None in the views, longest while loading 106 ms |
