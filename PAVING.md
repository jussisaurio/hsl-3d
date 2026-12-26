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
| `wear` | hairline cracks in luminance, leaves in red chroma, patched trenches in blue chroma |

Each texel holds reflectance around its mean in luminance and the two slopes of the surface in chroma. The bake removes everything broader than about a dozen stones. The last mips are then flat, so no square shows as a repeat from the air and no joint shimmers in the distance. The maps are data and must be sampled without sRGB conversion.

## Where each material lies

`ground-cover.js` runs in the tile worker and paints the classes from the vector map: parks and beds, pedestrian squares, footpaths, rail yards and a pavement beside every street. `settleStreets` then takes the pavement away between two carriageways and beside a tram reservation, and lays setts on tram beds within 14 m of a carriageway. The map names no paving stone, so the setts are typical, not surveyed. A class is three channels that are either full or empty, so one filtered lookup gives a crisp boundary and the distance to it. The terrain shader uses that distance for granite edging and for dirt. `showCover` uploads a tile's classes (1.1 MiB) within 1250 m of the camera, one tile at a time. The centres of its outer texels lie on the edges of the tile and the painter softens the classes with a filter that carries on straight past the border, so a pavement crosses from tile to tile without a step.

The map is silent about most ground around houses. There `node bake-soil.js` reads lawn, sand and hard ground from the [2025 orthophotos](ORTHO.md) into `props/soil.json`, in cells of 5.4 m. Its limits come from places that the map does name: 73% of the lawns and 85% of the woods count as green, 16% of the paved squares do so by mistake. Shade takes after what lies beside it. In narrow yards the photograph shows leaning roofs, so nothing is read there. Spots under 150 m² are dropped. Drives and small terraces are therefore missing.

`fillGaps` lays lawn where the photograph shows it, then runs pavements up to the walls, then lays sand. A yard closed in by houses and seen as hard gets one of the usual surfaces, which is plausible, not surveyed. Slivers between two pavements join them, and a hard strip under 3.2 m between a pavement and a lawn becomes lawn: the cells of the photograph are too coarse to know better. Larger hard ground stays plain asphalt. Tiles streamed from outside the bundle have no photograph. On land that the map calls residential they get lawn, because 80% of such ground is green in the bundled tiles outside the centre.

A tile in `plotTiles` (`domain/plots.js`) has a survey instead, one kind for each pixel of the cover map. `node bake-plots.js` takes sealed ground, tracks, bare ground, rock and green from [HSY's land cover of 2024](https://www.hsy.fi/maanpeiteaineisto/), which is known in the shade and under crowns too, and tells gravel from asphalt by its warmth in the unmasked orthophotos. Hard ground up to 3.2 m behind a pavement, and remainders under 120 m², join the pavement. So far this is Lauttasaari, 9324-4743. `plot-sources.js` lists the sources and fetches them into a folder outside the repository. A visitor loads the file with the tile, 18 KB, never in the opening.

`tones` in `domain/paving-layers.js` holds one daylight colour per class. The painter turns the classes into the day map of the tile with them, 1.6 m to a pixel, and adds water, bridges and tree crowns. Its alpha channel holds the shadows of houses and trees, which count only where no shadow map reaches. `presentation/ground-tone.js` mixes the same colours from the classes with every edge sharpened to one pixel, and hands over to the day map where a pixel grows from 0.9 to 1.7 m.

`presentation/ground-surface.js` shades the terrain within 150 m. It adds stones, joints, dirt and wear to the same colours, so nothing changes on the way down. `bond` in `paving.js` shifts the slab rows by half a slab and `slabTone` gives single slabs their own shade. Beyond 330 m the terrain reads only the day map, the classes, one broad noise and one shadow comparison. No aerial photograph is involved at any height.

`detail` skips a material once a pixel spans its stones, at about 5 cm of ground for asphalt and 50 cm for slabs. `sunCoarse` replaces four shadow comparisons with one where a pixel spans a shadow texel. Most asphalt is sound. A location hash picks the few yards and street stretches that show cracks and patches.

`presentation/street-surface.js` shades the road strips. The road is the reference plane and the pavement stands 12.5 cm above it. The shader follows the view ray to the kerb face or the flags, so the kerb has height and parallax without extra triangles. The vertical face fades out at 130 m. `mappedKerbs` in `road-strips.js` lays a granite kerb along the outline of a mapped square, footway or platform where it meets asphalt, up to 330 m away. Tram strips carry setts and grooved rails. `openRails` draws the rails again where a crossing or a second track covers them. Each strip settles on the colour of its class as its details become smaller than a pixel. Lane markings and crossings keep their average brightness until the strips end at 470 m. `street-lines.js` lays out dashes, seams, cracks and kerb stones. It joins the pieces of one street, because the map cuts it wherever a property changes. From junction to junction it stretches the metres by up to a sixth, so that the asphalt of a junction begins at a seam and in a gap between two dashes. Every tile edge is a seam too, which is how neighbouring tiles agree without knowing each other. Stretches under 22 m are not stretched. `road-strips.js` lays plain asphalt over the mouth of each side street, where a wider road would otherwise draw its kerb. `crossings.js` adds a lowered kerb and warning studs to zebra crossings.

At night `groundNight` lights the same colours with the lamps of the night map. Only what is brighter than the map's own paint counts as light, so the paving between two lamps stays dark. One texture slot, `base`, holds that map from dusk to dawn.

In rain `wet-street.js` lays a film over road, pavement, square and island, and still water in the hollows. The film darkens the stone and mirrors in tall streaks, the more so at a flat angle, and `amount` says how well each kind of ground holds it. Hollows come from a noise and from the shape of the road, with gutters and wheel tracks lower, so the puddles are plausible, not surveyed. `wet-mirror.js` supplies the mirrored light: after every second drawing it traces the picture itself, at up to 1,080 pixels in width, for every piece of level ground, and adds the street lamps from the lamp field, also those outside the picture. The next drawing looks its own place up in that image. Where the picture knows nothing, the ground mirrors the sky. Phones and drawings without the pipeline always do that. On dry nights `dryLamps` reads one blurred spot instead, for the glow that rough stone scatters towards the viewer.

Street positions, parks, squares and crossings come from the map. Stone patterns, pavement widths, the gravel along houses, the ways to their doors, kerbs, utility covers, drains, patches, cracks, grit and tyre marks are illustrative.

## Houses on lawns

`garden.js` lays two kinds of strip where a wall stands on grass: 55 cm of crushed stone with a granite edge along the wall, and a way of slabs from each door straight ahead to the nearest paving within 26 m. A door that finds none, or whose way would cut through a house, gets a single slab. The doors are the ones the wall shader draws, which are illustrative, and so are the ways. Drives are drawn only where the map has a service road. Hedges are left out, because no source shows them. The strips add about 0.2 MB of street mesh to a tile and nothing to its download.

## Cost

The stack is 512 × 512 × 7 texels, 9.3 MiB with mipmaps, or 2.3 MiB in the compact profile. It loads on the first approach within 540 m. `npm run test:paving` checks lazy loading. `node tests/paving.test.js` checks that the squares are neutral and even.
