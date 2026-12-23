# Street materials

`node bake-paving.js` synthesises every ground material from a height field and writes one stack of squares to `public/paving/surfaces.webp`, plus a half-size stack for the compact profile. There is nothing to download. `domain/paving-layers.js` lists the squares, the ground each one covers and the surface classes. The browser and the bake share it.

| Square | Content |
| --- | --- |
| `asphalt` | crushed granite in binder |
| `rows` | nupukivi, setts in straight courses |
| `fan` | noppakivi, small cubes in segmental arcs |
| `slabs` | sixteen 60 cm concrete slabs with bevelled joints |
| `gravel` | stone dust with loose pieces, also track ballast |
| `turf` | short grass |
| `wear` | cracks and tar in luminance, leaves in red chroma, patched trenches in blue chroma |

Each texel holds reflectance around its mean in luminance and the two slopes of the surface in chroma. The bake removes everything broader than about a dozen stones. The last mips are then flat, so no square shows as a repeat from the air and no joint shimmers in the distance. The maps are data and must be sampled without sRGB conversion.

## Where each material lies

`ground-cover.js` runs in the tile worker and paints the classes from the vector map: parks and beds, pedestrian squares, footpaths, rail yards and a typical pavement beside every street. A class is three channels that are either full or empty, so one filtered lookup gives a crisp boundary and the distance to it. The terrain shader uses that distance for granite edging and for dirt. `showCover` uploads a tile's classes (1.1 MiB) only within 200 m of the camera.

`presentation/ground-surface.js` shades the terrain within 190 m. The aerial photograph supplies brightness and the colour of greenery. It is never sampled finer than 1.4 m, because its own pixels would only blur the modelled stones. Beyond 190 m the terrain uses the map, the photograph and two noise lookups.

`presentation/street-surface.js` shades the road strips. The road is the reference plane and the pavement stands 12.5 cm above it. The shader follows the view ray to the kerb face or the flags, so the kerb has height and parallax without extra triangles. The vertical face fades out at 130 m. `road-strips.js` lays plain asphalt over the mouth of each side street, where a wider road would otherwise draw its kerb. `crossings.js` adds a lowered kerb and warning studs to zebra crossings.

In rain the ground darkens and mirrors its surroundings. The night map already has a bright spot under every lamp. `wetLamps` looks that spot up where the reflected ray reaches lamp height.

Street positions, parks, squares and crossings come from the map. Stone patterns, pavement widths, kerbs, utility covers, drains, patches, cracks and leaves are illustrative.

## Cost

The stack is 512 × 512 × 7 texels, 9.3 MiB with mipmaps, or 2.3 MiB in the compact profile. It loads on the first approach within 540 m. `npm run test:paving` checks lazy loading. `node tests/paving.test.js` checks that the squares are neutral and even.
