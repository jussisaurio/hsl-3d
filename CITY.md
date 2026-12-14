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
