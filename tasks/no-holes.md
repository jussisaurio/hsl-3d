# Walls and streets without holes: less work for the card, above all with WebGPU
status: review
priority: high
area: performance
branch: r8/gpu-discard

A shader that says `discard` keeps the card from skipping what lies behind. `tasks/webgpu-trial.md` found that this costs 19 to 28 % of the main pass in WebGPU. Our wall shader said it for one arch on Suomenlinna and for the tile edge, the street shader for the tile edge, the distance, kerbs and marks.

Done when: no shader of walls, ground or streets says `discard`, the pictures are the same but for a few pixels at edges, and a test names every shader that still says it, with the reason.

Notes:

## What it is worth

Measured on 25 December 2026, quiet machine, main pass alone in WebGPU, captures of `webgpu-trial/`, 4 samples, median of 6 rounds, twice. Milliseconds. The word was only taken out of the captured shaders, nothing was cut instead.

| Without `discard` | street | rooftop |
| --- | --- | --- |
| nowhere (before) | 2.98 | 3.45 |
| walls | 2.41 | 3.07 |
| walls and all street strips | 2.22 | 3.05 |
| everything that is not blended | 2.15 | 2.94 |

So walls bring most. Everything that moves brings 0.07 to 0.10 ms together. **Not measured:** the finished branch in WebGPU, and aerial.

## What was done

- Houses and the first skyline are cut at the tile edge in the worker, the arch is cut into the wall. Triangles that lay outside are gone: 2 to 4 % of the skyline, 6 % of the street strips of the station tile. No download changes.
- Street strips end at the tile edge and at the three bridges of Suomenlinna. They are three meshes for each tile now, two with holes and one without. That is up to two more draws for a tile within 520 m, and one more program.
- Signal lenses, market signs and stops lost theirs to the vertex shader or because it did nothing.

## What a visitor could notice

- The sun now shines into the King's Gate, and a wrong shadow on the sheds by the dock is gone. Both came from walls that were invisible but still threw shadows.
- Between 360 and 460 m the streets turn into the colour that the ground has there, instead of ending in a ring at 470 m.

## What still has holes

`tests/holes-in-shaders.test.js` has the list. Trams, buses and trains (wheel housings, rear windows), cars and cycles that fade in. To clear them would take a second program each for less than 0.1 ms in all, so I left them.

## What failed

- **Blending the strips instead** (alpha 0 in place of a hole): 4.7 instead of 2.2 ms on the street.
- **Taking kinds of strips for granted.** The station paints out old lanes with asphalt among its marks. The shader of marks did not know asphalt and drew wheel tracks on it. A test now checks each part of every shipped tile against its shader.
- **Forgetting snow and lamps.** The first version turned the streets into the ground's colour only by day without snow. Under snow plough stripes and tram beds showed past 470 m. Repaired in 3fd721fd.

## Pictures before and after

WebGPU, 2880 x 1800, r8/christmas at fad31cdb against 3fd721fd. Share of pixels that clearly differ:

| View | share |
| --- | --- |
| street, day | 0.02 % |
| 500 m, snow, day | 0.78 % |
| 500 m, night | 0.77 % |
| 500 m, snow, night | 0.92 % |

Looked at: apart from things that move, every difference lies in the ring from 360 to 470 m where the streets now fade. The view from 500 m by day without snow was compared on an older state only, because the run for this pair failed.
