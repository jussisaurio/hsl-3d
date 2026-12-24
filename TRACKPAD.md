# Mac trackpad performance

The frame monitor records the requested cadence in `targetFPS`. The quiet aerial view deliberately leaves time between draws. Compare the raw `gap` to the current and preceding frame targets when changing between idle and active views. The monitor reports a late frame when the gap exceeds the slower target interval by more than 8.33 ms. The active gesture tests below use the 60 FPS target.

Chrome on macOS, 1512 × 945 CSS pixels at 2× scale, production build, bundled replay. The driver sends nine bursts of 90 pixel wheel events each, including diagonal momentum and Ctrl-wheel pinch, through Chrome's input pipeline. Each burst takes about a second with a 380 ms settling period. The script starts at Home after a five-second warmup. It zooms from the 100 m scale to 5 m and crosses the regional map boundary twice in each direction.

These are synthetic gestures. The slower preset limits Chrome to four reported cores and throttles CPU execution 4× on the same GPU. Frame gaps measure requestAnimationFrame cadence. They exclude hardware touch sampling and display presentation. Each column represents one run and includes settling time.

## Repeated off-center zoom

Run `npm run build` and then `node tools/trackpad-profile.js --stress --deep --inspect --monitor zoom`. Add `--slow` for the throttled preset. This version moves the pinch point 190 pixels right and 53 down and adds two more out-and-in pairs before street panning. It records camera distance in metres. The driver checks direction and reports stationary frames in the middle 80% of each logarithmic scale change. This catches interruptions in motion even when the browser keeps rendering.

The first throttled stress test showed 12 gaps above 25 ms, with six on the first deep pinch, five on the first transition to the regional view and one on the last return. Subsequent deep pinches were smooth. The initial pinch had a 67 ms maximum, and event age through submission reached 122 ms at the 95th percentile. The corresponding regional figures were 67 ms and 150 ms.

| Repeated zoom test | Throttled before | Throttled after | Desktop after |
|---|---:|---:|---:|
| Frames over 25 ms | 12 | 2 | 0 |
| Longest frame | 67 ms | 33.4 ms | 16.8 ms |
| First deep pinch event age p95 | 122 ms | 92 ms | 52 ms |
| First regional event age p95 | 150 ms | 54 ms | 52 ms |

The updated runs measured 1,094 throttled and 1,092 desktop frames. Both recorded zero stationary frames in the middle of all six zoom sweeps. Both throttled misses occurred during the first dive around 568 m and 516 m camera distance. The preceding CPU times were 42.5 and 25.8 ms, with 2.8 and 5.9 ms of GPU rendering. The first spent 36.8 ms submitting the render and the second spent 11.1 ms in street updates and 12.5 ms submitting the render. Preparing signal meshes did not eliminate this first-use cost. A previous run without that preparation had one miss. A single run cannot distinguish that difference from ordinary variation.

Trackpad scale changes accumulate in logarithmic units. New motion uses a 17 ms time constant, applying about 62% on the next 60 Hz frame. Motion left from earlier frames uses 7.5 ms. See [the six-sweep measurement](PERFORMANCE.md#trackpad-camera-response). This trades a small settling tail for continuity between uneven wheel events. The map reuses shadow and stop-label data through short zooms and delays large uploads for up to 720 ms. Detail can take a moment to sharpen. Idle preparation can allocate the regional map's second WebGL context and fetch tiles before the user visits it. It skips speculative regional loading when the browser reports data saver mode. The stress test starts after five seconds, so it does not represent a gesture during startup.

## What a hand on the map does

A drag, a two-finger pan and a pinch act on the same frame. The ground under the pointer stays under it, except in a very flat view, where it would run off to the horizon. `application/camera-motion.js` adds motion only after the hand has let go, and for commands without a hand:

- A released map glides on at the speed it had and slows down exponentially. A hand that rested before it let go leaves the map still. Touching the map stops everything at once.
- Wheel notches add up to one zoom on the point under the pointer. Buttons and keys turn, tilt and zoom through a critically damped spring, so they cannot overshoot.
- Going to a place flies there, and any touch on the map interrupts the flight.
- With reduced motion there are no flights, no blends between views and no head movement. The camera cuts instead.

The module loads after the first frames. Until then, and in automated browsers without `?motion`, each command takes effect at once. That keeps the picture tests deterministic.

## Earlier centered benchmark

### Frames longer than 25 ms

| Gesture | Throttled before | Throttled after | Desktop after |
|---|---:|---:|---:|
| Pan and reverse | 0 | 0 | 0 |
| First deep pinch | 4 | 5 | 0 |
| Street pan | 0 | 0 | 0 |
| Back to city scale | 0 | 1 | 0 |
| First regional view | 4 | 2 | 0 |
| Return to 3D | 5 | 0 | 0 |
| Second regional view | 0 | 0 | 0 |
| Second return to 3D | 9 | 0 | 0 |
| **Total** | **22** | **8** | **0** |
| Worst interval | 133 ms | 67 ms | 17 ms |

The largest repeatable improvement came from preserving the 3D scene across brief regional excursions. After four seconds on compact devices or eight on desktop, the map gradually releases those blocks. Longer trips can still need a rebuild.

Before the final shader warmup, in a separate throttled monitor run, the 95th percentile during active 3D gestures was 16.8 ms between frames, 11.8 ms of application CPU time and 4.46 ms of GPU rendering. The 83 ms pinch gap followed a frame with 76.8 ms CPU time, including 64.1 ms in rendering, and 4.21 ms on the GPU. WebGL inspection showed a cluster of first-use shader checks during the pinch. The regional transition also produced 50 ms gaps despite about 6 ms inside the main application callback. MapLibre has its own rendering context and callbacks. The current timers cannot identify all of that cost.

The centered benchmark build schedules compilation for hidden street materials during idle time on browsers with parallel shader compilation. The worst deep pinch dropped to 33 ms in both the inspection run above and a second monitored run. There were four or five shorter pinch misses compared with two before warmup. The monitored run had seven total gaps above 25 ms and a 50 ms maximum on the regional transition. During active 3D gestures the 95th percentiles were 16.8 ms between frames, 10.2 ms CPU and 3.73 ms GPU. On one missed frame, CPU submission took 31.1 ms with 1.8 ms of GPU rendering. The samples point to first-use CPU work and the regional view transition as priorities. They do not establish the cost of each individual shader or the native compositor.

## Assets and memory

The full build is about 494.5 MB. City detail pages account for 186.3 MB, photographed wall crops 125.3 MB and roof surveys 52.8 MB. These load on demand. The 61 base meshes and masks shrink from 37.0 to 8.88 MB and decompress byte-for-byte in a worker. Smaller WebP sheets add 9.19 MB to the build so the 25.6 MB original set can be reserved for nearby desktop buildings.

Summed response Content-Length for the throttled route fell from 165.1 to 44.3 MB. The desktop run requested 58.5 MB. Cached or repeated responses may count more than once, and responses without a length contribute zero. Use a network trace for actual wire bytes.

After forced collection, Chrome reported 40 → 41 MiB of used JS heap and 153 → 167 MiB of backing storage at the end of the throttled route, comparing the original and updated versions. Keeping tiles available for quick returns trades memory for smoother transitions. These numbers exclude GPU memory.

A separate development build sampling pass on a shallower route estimated 24.8 → 8.4 MB of cumulative allocations in overlay drawing. The timeline sampler previously accounted for 39.4 MB and dropped out of the largest 18 sites after pose reuse. Crowd updates led the later sample at 24.3 MB. Garbage collection accounted for 123 and 119 CPU samples respectively. Allocation sampling is approximate and adds overhead.

## Physical trackpad capture

Open [the local monitor](http://localhost:5173/?perf) and click the bottom-left timing button after moving around. The CSV covers up to 3,600 frames. Values are milliseconds except heap in MiB, drawing buffer width in pixels, resource counts and flags. Compare a long gap with the **previous** row's CPU stages. GPU timing covers the 3D draw only and is blank when unavailable or unresolved. Input age measures the oldest delivered gesture event through frame submission, including browser queuing. Synthetic input age includes automation overhead. See [the reproduction commands](README.md#performance-check).
