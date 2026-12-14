# Street materials

Two [Poly Haven](https://polyhaven.com/) CC0 scans supply texture detail.

- [Asphalt 01](https://polyhaven.com/a/asphalt_01) photographed by Charlotte Baglioni and processed by Dario Barresi.
- [Concrete Pavement 02](https://polyhaven.com/a/concrete_pavement_02) by Charlotte Baglioni.

The imagery illustrates material properties. It was not captured on these Helsinki streets. Road placement, curvature, tram paths, terrain elevations and crossing data still come from the map. The surface treatment, paving sizes, utility covers, grates and wear patterns are inferred.

## Rebuild

Download the 1K JPG diffuse and OpenGL normal images for each material. The filenames use the pattern `asphalt_01_diff_1k.jpg`, `asphalt_01_nor_gl_1k.jpg` and the corresponding `concrete_pavement_02` names. Run `node bake-paving.js /path/to/downloads`. The WebP files in `public/paving` are the only maps needed at runtime.

Each texel stores reflectance relative to the average in luminance and the two tangent plane slopes in chroma. The maps are data and must be sampled without sRGB conversion. The shader uses the ground and road colours for overall illumination. Shading changes with the angle of the stone surface and the direction of the sun. At the station the canopy strip and lantern groups add local highlights at night.

The shader assigns each paving stone one of 36 scanned faces. The screen-space texture gradients come from the continuous surface coordinates so the shuffled tile boundaries do not blur adjacent rows. Asphalt repeats every four local metres to preserve phase across 1216 m tile boundaries.

Both maps are shared across the city and loaded on the first approach within a 540 m camera range. At 1024 × 1024 with mipmaps they use about 10.7 MiB of RGBA texture memory together. The compact rendering profile loads only the 512 × 512 versions (about 2.7 MiB) and uses lower anisotropy. Run `npm run test:paving` to check lazy loading and log frame times while rotating in Chrome.
