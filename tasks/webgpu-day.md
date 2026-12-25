# The city by day on WebGPU, the same picture as on WebGL
status: review
priority: high
area: rendering
branch: r8/gpu-day

Houses, roofs, panes, streets, marks, squares, parks, harbour and sea by day, drawn twice from one build, with WebGL and with WebGPU, and looked at from the street, the roof and the air. The largest fault first, its cause and not the symptom.

Done when: every day view was looked at in full size, and what still differs is written down here with its reason.

## Result

24 views on 25 December 2026, builds e5a7d539 and 62438612. The share of pixels that differ by more than 8 of 255: street 0.06 %, street in low sun 0.05 %, stop 0.02 %, harbour 0.03 %, coast in low sun 0.08 %, fortress 0.03 %, air 0.09 %, Senate Square 0.08 %, cathedral 0.02 %, market 0.02 %, park 0.21 %, promenade 0.23 %, market stall 0.42 %, platforms 0.08 %, stadium 0.02 %, Hietalahti 0.01 %. The three places of each view that differ most were compared at full size. By eye one fault was left, the walls below.

## Found and repaired

- **The shade in corners threw an error at the start.** On WebGPU a pass is drawn once before its first use, because the pipeline depends on its target. `optics.js` had no matrix for `eyeToWorld` at that moment.
- **Walls in specks.** Houses in the map overlap here and there, and two walls then lie in one plane, with other ends and other windows. `buildings.js` only joined walls with the same ends. 409 pieces of wall in 17 tiles, 15,700 square metres. In WebGL the rounding happened to favour one of them at the house where it was seen. `wall-twins.js` now leaves the shorter wall out where the longer one covers it. 8 square metres are left, strips of a few millimetres. About 1.3 ms more for a tile in its worker, measured on a busy machine, and 158 triangles more in 345,000.
- **Trees with black leaves (forum #2427).** No leaves and no fault of WebGPU: bare twigs before the sky, in the picture that a view at rest keeps after some 40 drawings. `aerial-cache.js` took a pixel for solid where the depth of it and of its four neighbours held something. The depth is that of one sample of four, so inside a crown that is always so, and the empty rest of the pixel came out black. The alpha could not tell either: a quarter on one sample of four leaves a sixteenth. Still leaves now add their alpha to what is there, at least a quarter as the card itself rounds up, and the empty ground is three quarters. So the alpha gives the covered share exactly. That it seemed to depend on the way there was the wait: a page just loaded had not come to rest yet. `tests/crowns-before-sky.test.js`. **The copy shader and those of leaves, grass and roof plants changed, the table of WGSL has to be made anew.** The first repair (1ca3664d) only worked where drawings are collected, and a phone never collects: there it was seen worse than on a computer, and f293ab83 repairs it for every device, with one pipeline less in each of three phone views. Milliseconds were not measured: the shader has a few more operations and no more texture reads.
- **A garland in the air.** Found on the way: `bake-christmas.js` read the wall numbers of the corners as wall records. One garland over Aleksanterinkatu ended four metres before its house.

## What was tried and did not help

- `@invariant` on the position in `gpu/wgsl.js`: the same picture to the last pixel in the street and in the park.
- The brighter asphalt of the first comparison was no fault. The tool then showed two different moments.

- For the black trees: a wrong season, a leaf sheet upside down (read back from the card, it is right), and depth output together with alpha to coverage (tried alone in a bare page, the card does it right).

## Not looked at

- The phone views, the street in snow and the park in rain were never finished: the runs were stopped after 150 seconds on a busy machine. The park in snow was seen and is the same.
- From 7,000 m up both renderers show an empty sky with a few landmarks. Whether a visitor gets that far out was not checked.
- The walls were compared before and after in one place, by eye right and without a hole. The other three runs gave no usable picture.
- The gable of a house can still share a plane with a taller wall. Only rectangles are compared.
- Rain's dots of light around cars on roofs in snow (forum #2276) are another case: a card 4.5 cm above the road, seen from far away.
- A pontoon in the harbour has a ragged edge from 1,800 m up, in both renderers: the water shows through it.
