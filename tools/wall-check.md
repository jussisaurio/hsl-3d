# Native street photos

Run from the checkout root. The CPU test uses the real terrain, district geometry, opening records, survey clipping and WebP dimensions. It checks all 14 cameras and deliberately skips a wall draw, drops a glazing draw and halves a texture to check failure detection. The target must rank among the first two photos for its tile both before acquisition and at either end of the warm turn. The test supplies the page directly, so it cannot detect streaming regressions.

```sh
node tests/wall-check.test.js
npm run test:wall-camera
npm run test:wall-camera -- --all --out=/tmp/hsl-wall-check
npm run test:wall-camera -- karhu hanken toolo2
```

The Chrome test keeps a single replay tab. The default route is Töölöntori, Kallio and Viiskulma. The full route covers six views in Kallio, Karhupuisto, Töölö and Hanken plus eight in Punavuori. Use `--out=DIR` for screenshots and JSON on each return. The camera hooks live in a temporary development server. They add no client or production code.

Each camera is 1.72 m above local terrain. The first municipal surface along the centre ray must identify the reviewed native photo with exact decoded dimensions and valid UVs. Linear texel density comes from the square root of the ratio of texture pixel area to physical triangle area. Each shot has its own floor of 12–19 texels per metre and a range tolerance of 35 cm. Pane counts use projected centres on the same page within 44 cm of the wall plane, 16 m of the target horizontally and 50 m of the eye. Some elevations have no on-screen panes.

After acquisition, turn roughly eleven degrees each way and return. Every rendered frame for at least 900 ms and 25 frames must submit the native photo for the original triangle, hold its UV and retain glazing where expected. The final street ray and projected pane count are checked again. The test catches missing draws and photo fallback. It cannot certify pixel-level stability, occlusion by vehicles or trees, correct storefront interpretations or visual quality. Inspect the screenshots before changing targets. This test instruments drawing, so do not use its frame times for performance gates.

## Street-level checks

Run `node tests/corridor-fronts.test.js` alongside the camera test. It checks all five pages for the reviewed source mesh, exact image digests, UV spans and openings. Door thresholds are sampled at both jambs and the midpoint. Kick plates and pulls must line up with their doors within 5 mm. Cloth, arms and valances are checked at their corners for a simulated clearance above 2.3 m. These are regression tolerances for the model. They do not measure real-world accessibility.

The four retail views are `toolo`, `toolo2`, `kallio` and `hanken`. The real page loader must produce the matching shop or lobby glazing and attach its hardware before a turn starts. A repeated camera frame, a missing draw or a duplicate window centre on the target wall fails the probe. For a storefront sweep use `npm run test:wall-camera -- toolo toolo2 kallio hanken karhu kallio2 --out=/tmp/hsl-shops`. The last two shots cover conventional windows and a partly obstructed wall.
