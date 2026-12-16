# Helsinki region terrain

Contains [Elevation model 2 m](https://www.maanmittauslaitos.fi/en/maps-and-spatial-data/datasets-and-interfaces/product-descriptions/elevation-model-2-m) and [Elevation model 10 m](https://www.maanmittauslaitos.fi/en/maps-and-spatial-data/datasets-and-interfaces/product-descriptions/elevation-model-10-m) data from the National Land Survey of Finland (Maanmittauslaitos), retrieved 13 December 2026 via FUNET under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The processed grid includes the modifications described below. Keep the credit in [terrain.txt](public/terrain.txt) with redistributed data.

## Source and transformations

- Four [2 m GeoTIFFs](https://www.nic.funet.fi/index/geodata/mml/dem2m/2008_latest/L4/L41/) cover 12 × 12 km around Helsinki, including Central Station. The source archive is updated periodically.
- Twelve [10 m GeoTIFFs from the 2019 archive](https://www.nic.funet.fi/index/geodata/mml/dem10m/2019/) supply the rest of the map. Elevation represents bare ground. Earthworks, bridges, tunnels and stations can differ from the current street level.
- The build process mosaics each resolution, transforms ETRS-TM35FIN (EPSG:3067) into map coordinates via Web Mercator and downsamples onto one 3,041 × 2,433 vertex grid. Vertex spacing is 16 project metres. The central 2 m mosaic takes precedence.
- Elevations are N2000 metres, rounded to decimetres. Heights at or below 0.3 m and marine no-data cells are set to zero to give the sea a consistent surface across surveys. The app interpolates along the same triangles that it renders. The grid is an approximation for visualisation.
- The binary uses differences across rows and columns followed by gzip compression. A signed byte records each difference, with −128 introducing a signed 16-bit little-endian exception. The distributed file is about 3.3 MB.

## Rebuilding

Run `uv run bake-terrain.py /tmp/hsl-terrain` from the project directory. This uses the declared Python dependencies, downloads missing sheets via curl and caches them in the specified directory. Omit the directory for a temporary cache. Delete a cached sheet if you want to refresh it from the source archive. The browser only reads `public/terrain.bin`.

Run `node tests/terrain.test.js` to check the decoder, control points, tile edges and triangle interpolation.

## Distant relief

The [Gulf of Finland view](http://localhost:5173/?district=day&view=coast) looks over the limits of the detailed terrain. The surrounding 5 × 4 patches of 9,728 m each use a 64 m grid built on demand from the same NLS samples. Each coarse vertex takes the lowest sample in the four neighbouring coarse cells and sits two metres below it. This conservative surface smooths small hills and avoids breaking through the detailed streets. Adjacent patches read identical data along their shared edge. The sea colour follows the viewing angle and wind field of the nearby water. The horizon uses simplified land cover and skips local wakes and mirror captures.

Run `node tests/terrain.test.js` to check every patch boundary and compare the maximum of each coarse cell against all 25 underlying samples. Run `npm run test:horizon` for the terrain, reflection cache, rotation and ferry deck checks in Chrome. The compact aerial test uses fourfold CPU throttling, a small viewport and a four-core limit on the host GPU.
