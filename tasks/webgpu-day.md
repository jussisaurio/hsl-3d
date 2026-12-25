# The city by day on WebGPU, the same picture as on WebGL

- status: doing
- priority: 1
- area: rendering
- branch: r8/gpu-day

The day views of `tools/switch-views.js` drawn twice from one build, `?webgpu` against WebGL: houses, roofs, panes, streets, marks, squares, parks, harbour and sea, from the street, the roof and the air. The largest fault first, its cause and not the symptom.

Done when: every day view was looked at in full size, and what still differs is written down here with its reason.

    node tools/compare.js . --gpu --switch --only street-day --no-time --png --keep <folder> --out <folder>

## Found and repaired

- **The shade in corners threw an error at the start.** On WebGPU a pass has to be drawn once before its first use, because the pipeline depends on its target. `optics.js` had no matrix for `eyeToWorld` at that moment, so the draw threw, and the passes after it were not prepared.

## Still open

