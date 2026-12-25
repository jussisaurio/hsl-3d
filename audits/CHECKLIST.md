# The checklist

What to look for in every audit of the city, as it was given on 24 December 2026. Six words that were damaged in copying are repaired, the rest is unchanged. The answers are in one folder for each date:

- [24 December 2026](2026-12-24/README.md): every item with a verdict, evidence and the first measurements.
- [25 December 2026](2026-12-25/README.md): the same after the work, [item by item](2026-12-25/checklist.md), with the measurements before beside after and ten pairs of pictures.

## 1. Geometry and rendering issues

| Issue | What it looks like |
|---|---|
| **Z-fighting** | Two overlapping surfaces flicker as the renderer struggles to decide which one is in front. Common with roads and terrain. |
| **Depth buffer precision** | Distant surfaces flicker or overlap incorrectly, especially in large environments. |
| **Floating-point precision loss** | Buildings and objects visibly shake when far from the world's origin. |
| **Clipping plane issues** | Objects disappear when too close to or too far from the camera. |
| **Backface culling** | Walls, roofs or other surfaces disappear when viewed from certain angles. |
| **Inverted normals** | Surfaces appear incorrectly lit, dark or invisible. |
| **Mesh cracks and seams** | Visible gaps between adjacent surfaces. |
| **Geometry intersections** | Objects unintentionally pass through one another. |
| **Non-manifold geometry** | Malformed 3D models cause rendering or geometry-processing problems. |
| **T-junctions** | Small cracks appear where differently subdivided surfaces meet. |
| **Object popping** | Objects suddenly appear or disappear as the camera moves. |
| **LOD popping** | Objects visibly change shape when switching between detail levels. |
| **Incorrect bounding volumes** | Objects disappear even though they should still be visible. |
| **Scale inconsistencies** | Buildings, vehicles, trees or people look disproportionate. |

## 2. Image quality and aliasing

| Issue | What it looks like |
|---|---|
| **Aliasing** | Jagged edges on buildings, railings and other objects. |
| **Temporal aliasing** | Fine details shimmer or flicker during camera movement. |
| **Specular aliasing** | Reflective surfaces produce sparkling, unstable highlights. |
| **Moiré patterns** | Strange moving patterns on windows, fences and repetitive textures. |
| **Texture shimmering** | Distant roads and surfaces appear to vibrate. |
| **Insufficient anisotropic filtering** | Roads and ground textures look blurry at shallow viewing angles. |
| **Incorrect mipmapping** | Textures become excessively blurry or noisy at a distance. |
| **Texture bleeding** | Colours from neighbouring textures leak across edges. |
| **Texture stretching** | Materials appear unnaturally stretched across geometry. |
| **Visible texture tiling** | Repeating patterns make large surfaces look artificial. |
| **Colour banding** | Visible colour steps in skies, fog and gradients. |
| **TAA ghosting** | Moving objects leave faint trails behind them. |
| **Excessive post-processing** | The image looks overly blurry, glowing, grainy or artificial. |
| **Incorrect pixel ratio** | The scene looks unnecessarily pixelated or consumes excessive GPU resources. |

## 3. Lighting and shadows

| Issue | What it looks like |
|---|---|
| **Shadow acne** | Surfaces are covered with unwanted dark stripes or spots. |
| **Peter Panning** | Shadows appear detached from the objects casting them. |
| **Shadow aliasing** | Shadows have jagged, pixelated edges. |
| **Shadow shimmering** | Shadows move or flicker when the camera moves. |
| **Shadow map resolution issues** | Shadows look blurry or blocky. |
| **Shadow cascade transitions** | Visible boundaries between different shadow detail levels. |
| **Light leaking** | Light passes through walls, roofs or other solid objects. |
| **Missing contact shadows** | Buildings, cars and trees appear to float slightly. |
| **Insufficient ambient occlusion** | Corners and intersections lack natural depth. |
| **Excessive ambient occlusion** | Corners look unnaturally dirty or dark. |
| **SSAO halo artifacts** | Dark outlines appear around objects. |
| **Incorrect exposure** | Scenes are excessively bright or dark. |
| **Incorrect tone mapping** | Colours and brightness look washed out or unnatural. |
| **Incorrect colour space / gamma** | Textures and lighting appear too dark, pale or saturated. |
| **Crushed blacks** | Dark areas lose all visible detail. |
| **Blown highlights** | Bright areas become completely white. |
| **Flat lighting** | Everything looks evenly illuminated and lacks depth. |
| **Inconsistent lighting** | Objects appear to be illuminated by different suns or environments. |
| **Missing indirect lighting** | Shadowed areas look unnaturally dark or lifeless. |

## 4. Materials, glass, water and reflections

| Issue | What it looks like |
|---|---|
| **Incorrect PBR materials** | Surfaces look plastic, artificial or physically implausible. |
| **Incorrect roughness** | Materials are too shiny or too matte. |
| **Incorrect metalness** | Non-metallic surfaces look metallic or vice versa. |
| **Incorrect normal maps** | Surface details appear inverted or strangely illuminated. |
| **Missing environment maps** | Glass and metal have little or nothing to reflect. |
| **Incorrect reflections** | Reflections do not match the surrounding environment. |
| **Screen-space reflection artifacts** | Reflections disappear near screen edges or when objects leave the view. |
| **Transparency sorting** | Windows, water and transparent objects render in the wrong order. |
| **Alpha blending artifacts** | Transparent edges have unwanted outlines or halos. |
| **Alpha testing aliasing** | Trees, bushes and fences have harsh, flickering edges. |
| **Incorrect Fresnel effect** | Water and glass reflect unrealistically at different angles. |
| **Water shoreline artifacts** | Water visibly cuts through land or leaves unnatural gaps. |
| **Water reflection clipping** | Reflected buildings or boats are partially missing. |
| **Material uniformity** | Every building or surface looks unnaturally clean and identical. |

## 5. Large-scale city and geographical issues

**These are particularly important for your Helsinki simulation.**

| Issue | What to investigate |
|---|---|
| **Large-world coordinate precision** | Whether real-world geographical coordinates cause visual instability. |
| **Floating origin / origin rebasing** | Whether the coordinate system should move with the camera to maintain precision. |
| **Coordinate reference system mismatch** | Whether different geographical datasets align correctly. |
| **Map projection distortion** | Whether distances, shapes and proportions are geographically accurate. |
| **Elevation datum mismatch** | Whether terrain, buildings, bridges and sea levels use compatible height references. |
| **Terrain tile seams** | Whether neighbouring terrain sections have visible gaps. |
| **Terrain LOD cracks** | Whether different terrain detail levels connect correctly. |
| **Terrain morphing artifacts** | Whether the ground visibly changes shape as the camera approaches. |
| **Floating buildings** | Whether buildings sit above the terrain. |
| **Sunken buildings** | Whether buildings are partially buried underground. |
| **Road–terrain Z-fighting** | Whether roads flicker against the underlying ground. |
| **Road draping issues** | Whether roads follow terrain elevation correctly. |
| **Road marking flickering** | Whether lane markings, crossings and tram tracks flicker. |
| **Bridge and tunnel layering** | Whether infrastructure crosses at the correct elevations. |
| **Building footprint misalignment** | Whether buildings match their geographical locations. |
| **Incorrect building heights** | Whether the skyline and individual structures have realistic heights. |
| **Shoreline alignment** | Whether the Baltic Sea, islands, harbours and quays meet correctly. |
| **Tile loading gaps** | Whether empty areas appear while navigating the city. |
| **Atmospheric perspective** | Whether distant buildings fade naturally into the atmosphere. |
| **Horizon rendering** | Whether the edge of the simulated world is visible. |
| **Sun position accuracy** | Whether sunlight matches Helsinki's latitude, date and time. |
| **Seasonal consistency** | Whether vegetation, daylight, snow, ice and weather agree with one another. |

## 6. GPU and rendering performance

| Issue | Why it matters |
|---|---|
| **Excessive draw calls** | Rendering thousands of separate objects creates significant overhead. |
| **Excessive triangle count** | The GPU processes unnecessarily detailed geometry. |
| **Missing instancing** | Identical objects such as trees and streetlights are rendered individually. |
| **Missing geometry batching** | Compatible objects are unnecessarily submitted separately. |
| **Poor Level of Detail (LOD)** | Distant objects use more detail than the viewer can see. |
| **Missing hierarchical LOD (HLOD)** | Entire distant neighbourhoods are rendered as individual detailed buildings. |
| **Ineffective frustum culling** | Objects outside the camera view are unnecessarily rendered. |
| **Missing occlusion culling** | Objects hidden behind buildings are unnecessarily rendered. |
| **Overdraw** | The GPU repeatedly draws pixels that are later covered. |
| **Fill-rate bottlenecks** | Rendering too many pixels overwhelms the GPU. |
| **Excessive device pixel ratio** | High-resolution displays cause disproportionate rendering costs. |
| **Expensive shaders** | Materials perform excessive calculations for every pixel. |
| **Excessive material count** | Too many different materials increase rendering overhead. |
| **Shader variant proliferation** | Slightly different materials create unnecessary shader programs. |
| **Shader compilation stutter** | The simulation freezes briefly when new materials first appear. |
| **Excessive dynamic shadows** | Recalculating shadows consumes substantial GPU time. |
| **Excessive dynamic lights** | Streetlights and other light sources become expensive to calculate. |
| **Expensive post-processing** | Effects such as bloom, SSAO and reflections reduce frame rate. |
| **Unnecessary render passes** | The same scene is rendered multiple times without sufficient benefit. |
| **Excessive double-sided rendering** | Surfaces are rendered from both sides unnecessarily. |
| **GPU readback stalls** | Retrieving GPU results forces the CPU to wait. |
| **Oversized render targets** | Offscreen rendering consumes excessive memory and processing power. |

## 7. CPU, JavaScript and Three.js performance

| Issue | Why it matters |
|---|---|
| **Excessive scene graph complexity** | Three.js spends too much time managing individual objects. |
| **Unnecessary matrix updates** | Static buildings and scenery have their transformations recalculated every frame. |
| **Per-frame memory allocations** | Constant creation of temporary objects causes performance spikes. |
| **Garbage collection stutter** | JavaScript periodically pauses to reclaim memory. |
| **Expensive raycasting** | Object selection and collision detection become slow. |
| **Missing spatial indexing** | The simulation searches through unnecessarily large numbers of objects. |
| **Missing BVH acceleration** | Geometry intersection tests take longer than necessary. |
| **Main-thread blocking** | Loading and processing city data freezes the interface. |
| **Insufficient Web Worker usage** | Heavy background calculations interfere with rendering. |
| **Redundant per-frame calculations** | Unchanged information is repeatedly recalculated. |
| **Unnecessary buffer uploads** | Geometry data is repeatedly transferred to the GPU. |
| **Excessive React re-renders** | If using React Three Fiber, interface updates can interfere with rendering. |
| **Inefficient animation loops** | Multiple or unnecessary animation loops waste processing power. |
| **CPU–GPU synchronization stalls** | One processor spends excessive time waiting for the other. |

## 8. Memory, asset loading and streaming

| Issue | Why it matters |
|---|---|
| **Memory leaks** | Performance deteriorates the longer the simulation runs. |
| **GPU memory leaks** | Removed objects continue consuming graphics memory. |
| **Missing Three.js resource disposal** | Geometries, materials, textures and render targets remain allocated after removal. |
| **Texture memory bloat** | Oversized textures consume excessive GPU memory. |
| **Duplicate assets** | Identical models and textures are loaded multiple times. |
| **Uncompressed textures** | Textures consume unnecessary bandwidth and graphics memory. |
| **Uncompressed geometry** | Large 3D models increase download times. |
| **Excessive initial loading time** | Too much of Helsinki loads before the simulation becomes usable. |
| **Inefficient asset streaming** | Assets load too late or in the wrong order. |
| **Missing tile prioritization** | Distant areas load before nearby visible areas. |
| **Missing tile eviction** | Previously visited neighbourhoods remain in memory indefinitely. |
| **Cache thrashing** | Assets are repeatedly unloaded and reloaded. |
| **Excessive network requests** | Thousands of small downloads slow the simulation. |
| **Asset decoding stalls** | Processing downloaded models and textures causes freezes. |
| **Texture upload stalls** | Transferring textures to the GPU causes frame drops. |
| **WebGL context loss** | The graphics renderer crashes or goes blank, potentially due to resource pressure. |

## 9. Camera, movement and simulation quality

| Issue | What it looks like |
|---|---|
| **Camera jitter** | Small unwanted vibrations during movement. |
| **Camera clipping** | The camera passes through buildings or underground. |
| **Frame rate dependent movement** | Movement speed changes depending on computer performance. |
| **Frame pacing issues** | Movement looks uneven despite a high average frame rate. |
| **Microstuttering** | Frequent tiny pauses interrupt smooth movement. |
| **Delta time spikes** | Objects suddenly jump after a slow frame or browser tab switch. |
| **Simulation timestep instability** | Physics and movement become inconsistent. |
| **Missing interpolation** | Vehicles and animated objects move in visible steps. |
| **Gimbal lock** | Camera rotation behaves unexpectedly at certain angles. |
| **Incorrect field of view (FOV)** | Streets and buildings look unnaturally stretched or compressed. |
| **Near-plane clipping** | Nearby objects are visibly sliced open. |
| **Input latency** | Camera movement feels delayed. |
| **LOD thrashing** | Objects rapidly switch between detail levels near a threshold. |
| **Collision tunnelling** | Fast-moving objects pass through solid surfaces. |

## 10. Performance metrics your agent should measure

Ask your agent to measure these before and after making optimizations.

| Metric | What it tells you |
|---|---|
| **FPS** | Overall rendering speed. |
| **Frame time** | How long each frame takes to produce. |
| **1% low FPS** | How smooth the simulation feels during slower moments. |
| **0.1% low FPS** | How severe occasional freezes are. |
| **P95 / P99 frame time** | How frequently unusually slow frames occur. |
| **CPU frame time** | Time spent on JavaScript and simulation work. |
| **GPU frame time** | Time spent rendering graphics. |
| **Draw calls** | Number of rendering submissions per frame. |
| **Triangle count** | Amount of geometry rendered per frame. |
| **Active geometries** | Number of geometry resources in use. |
| **Active textures** | Number of texture resources in use. |
| **Shader program count** | Number of compiled shader programs. |
| **GPU memory usage estimate** | Graphics memory consumption. |
| **JavaScript heap usage** | Browser memory consumption. |
| **Time to first rendered frame** | How quickly the user sees the simulation. |
| **Time to interactive** | How quickly the simulation becomes usable. |
| **Long tasks** | Main-thread operations that cause noticeable freezes. |

For reference, the frame time budgets are:

| Target FPS | Maximum time per frame |
|---|---:|
| 30 FPS | 33.33 ms |
| 60 FPS | 16.67 ms |
| 90 FPS | 11.11 ms |
| 120 FPS | 8.33 ms |
| 144 FPS | 6.94 ms |

## 11. Tools your AI agent should know about

- **`renderer.info`** — Three.js rendering statistics.
- **Stats.js** — Real-time performance monitoring.
- **Spector.js** — WebGL frame inspection and debugging.
- **Chrome DevTools Performance** — CPU profiling and stutter investigation.
- **Chrome DevTools Memory** — Memory leak investigation.
- **Chrome DevTools Network** — Asset loading analysis.
- **`EXT_disjoint_timer_query_webgl2`** — GPU timing measurements where supported.
- **three-mesh-bvh** — Accelerated geometry intersection testing.
- **glTF Transform** — 3D asset optimization.
- **Meshopt / Draco** — Geometry compression.
- **KTX2 / Basis Universal** — GPU-friendly texture compression.
- **three.js Inspector / Tweakpane / lil-gui** — Runtime inspection and parameter adjustment.

---

## My recommended priorities for Helsinki

If I were managing this project, I would ask the agent to investigate these 15 areas first.

1. Large-world floating-point precision
2. Z-fighting
3. Terrain, road and building alignment
4. Draw call count
5. Instancing and geometry batching
6. LOD and hierarchical LOD
7. Frustum and occlusion culling
8. City tile streaming and unloading
9. GPU memory consumption and leaks
10. Shadow quality and performance
11. Texture filtering and shimmering
12. Anti-aliasing
13. Frame pacing and microstuttering
14. Atmospheric perspective, lighting and tone mapping
15. Water, glass and reflection quality

## Copy-paste prompt for your AI agent

> Perform a comprehensive technical audit of the Helsinki Three.js simulation using the checklist above.
>
> Investigate each applicable issue through source code inspection, runtime profiling and visual testing.
>
> For each issue, report:
>
> - Whether it exists, is absent, is inapplicable or remains unverified.
> - Severity (Critical, High, Medium, Low).
> - Evidence of the problem.
> - Affected source files and functions.
> - Root cause.
> - Recommended solution.
> - Expected visual improvement.
> - Expected performance impact.
> - Implementation complexity and potential side effects.
>
> Establish a performance baseline before making changes. Test at street level, rooftop level and aerial level, including dense city-centre areas, coastal areas, rapid camera movement and extended navigation across the city.
>
> Identify whether performance is CPU-bound, GPU-bound, memory-bound or limited by asset streaming.
>
> Prioritize fixes by their actual measured impact. Preserve geographical accuracy and visual quality. Avoid unnecessary rewrites and premature optimizations. Clearly distinguish verified problems from theoretical concerns.
>
> Produce a prioritized audit report before implementing fixes. After implementation, repeat the same tests and provide before-and-after measurements and comparison screenshots.
