# Helsinki municipal buildings

The 20 central tiles in `public/city` cover about 4.86 × 6.08 km around the central Helsinki waterfront and rail approaches. Two more tiles extend the model over Suomenlinna, bringing the total to 22. The [City of Helsinki 3D Urban model](https://www.hel.fi/en/decision-making/information-on-helsinki/maps-and-geospatial-data/helsinki-3d) supplies LoD2 roof geometry and photographed surfaces under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The [source and modification notice](public/city/attribution.txt) ships with the web app. Photographs include shadows and temporary construction present at capture time. The night lighting is simulated.

## Rebuilding the assets

Run these commands from the project root after `npm ci`. The importer needs Python 3.10+, curl, Node and the bundled terrain grid.

```sh
python3 -m venv .venv-city
.venv-city/bin/python -m pip install numpy pillow pyproj
.venv-city/bin/python city_import.py
.venv-city/bin/python city_ring.py
.venv-city/bin/python city_south.py
.venv-city/bin/python city_south.py --islands
```

The importer caches the [city tileset](https://kartta.hel.fi/3d/datasource-data/e5e7158a-52df-45a1-9be0-1be8f2828abd/tileset.json) and compressed GLBs in `~/.cache/hsl3d-city`. Use a fresh `CITY_CACHE` directory to fetch a newer city snapshot. The core pass budgets 60 MiB for source files. The second pass allows 96 MiB of additional downloads. The southern pass builds base and replacement meshes for row 4744. The island pass adds 9329-4744 and 9329-4745, with seven detail pages and 160 feature records. Run all four before [building the close-up photographs](CITY-DETAIL.md). The importer targets the December 2026 snapshot and its translations, hierarchy and landmark tile IDs. Check the tile identifiers if the city changes its exports.

The importer traverses the replacement hierarchy once, selecting higher resolution imagery for Central Station and Helsinki Cathedral. Three.js's bundled Draco and Basis decoders unpack geometry and textures offline. The importer converts Earth-centred coordinates to the local map projection and adjusts low wall corners to meet the ground surface. It clips triangles at each tile edge, preserving texture coordinates across boundaries. The station tile has an eight-atlas budget. The other tiles each have a two-atlas budget.

Each manifest entry lists its number of parts and an approximate feature count. Features can cross tiles or comprise building parts. Each part consists of a 2048 × 2048 WebP atlas and a little-endian Float32 triangle list with world x, elevation, world z, u and v per vertex. UVs start at the upper left. The 608 × 608 byte masks store estimated roof elevations in metres for each 2 m cell, with zero for empty cells.

After regenerating the 2048 × 2048 sheets, run `npm run bake:atlases` to refresh the 1024 × 1024 WebPs in `public/city/base`. Desktop clients fetch an original sheet only for a close view. Compact clients decode the smaller sheet at 512 or 1024 pixels. The Vite city-pack plugin compresses the base mesh and mask files during the build and when serving development requests. The municipal worker accepts both packed and original bytes. Static hosts can serve the build unchanged.

## Surveyed ridges on vector buildings

Outside the 22 textured model tiles, the same City of Helsinki 3D Urban model (LoD2, CC BY 4.0) supplies roof measurements for 729 vector footprints across 30 tiles. Try [Lauttasaari by day](https://jussisaurio.github.io/hsl-3d/?district=day&view=west-roofs).

Run `CITY_CACHE=/tmp/hsl-roof-sources uv run bake-ridges.py` from the repository root after installing the Node dependencies and baking building styles. Use a separate source cache from the textured city import. The script requests level 17 or finer when available for the remaining local map tiles and decodes geometry without transcoding the photographs. It samples the highest surface at one-metre intervals inside each vector footprint, discards isolated height outliers and tries five ridge positions parallel to each substantial wall. Coverage must reach 88% overall, or 68% overall and 96% at least one metre inside the footprint. This accounts for differences in mapped eaves. Both slopes must have samples near the eaves. A gable must explain over 80% of the retained height variance and have under 40 cm RMS error. Scoring penalizes a 6% offset by three percentage points and a 12% offset by six. Complex roofs and incomplete matches can still fall back to the existing estimates.

The tile's optional `ridges` table uses the same polygon order as `finishes`. For 579 fitted roofs the remainder modulo 18,000 encodes the cross-ridge angle from positive X toward positive Z in whole degrees times 100 plus the rise in decimetres. The integer quotient indexes a ridge offset of 0, −6%, +6%, −12% or +12% of the full width along that axis. Both eaves remain level. Zero cancels an inferred gable on 150 nearly level roofs. The peak remains at the vector height. Ridge position, chimney placement and detailing are approximations. The municipal measurements travel inside the existing tile package.
