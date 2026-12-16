# Helsinki aerial textures

[Orthophotographs of Helsinki](https://hri.fi/data/en_GB/dataset/helsingin-ortoilmakuvat) from the City of Helsinki, Urban Environment Division / City Survey Services, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The [public credits](public/ortho/credits.txt) include the photographic and map sources.

The 56 tiles cover approximately 9.73 × 8.51 km in columns 9323–9330 and rows 4739–4745 at zoom 14. The City of Helsinki WMS renders the 2025 layer `Ortoilmakuva_2025_5cm` into EPSG:3857 bounds matching the map exactly. The four central textures are 4096 pixels square (about 30 cm per pixel on the ground). The other 52 are 3072 pixels square (about 40 cm). A 1024-pixel preview of each tile lives under `public/ortho/low/`.

The WebP alpha channel tells the renderer how much photographic detail to retain. A soft mask based on the project's [OpenStreetMap](https://www.openstreetmap.org/copyright) geometry excludes roads, track centres, mapped bus stations, parking areas and water. A gradual fade around the outer 76 metres blends into adjacent terrain. Photos can still show vehicles where the data is incomplete or a vehicle is outside the covered area. The imagery also contains daylight shadows, roof displacement and features that may have changed since 2025.

Run `node bake-ortho.js /tmp/hsl-ortho` after installing the project's dependencies. The script caches source JPEGs in the supplied directory. To regenerate only the central station tile use `node bake-ortho.js /tmp/hsl-ortho 9327-4742`. The client reads prebuilt WebP files and needs no WMS credentials.

## Residential trees

Run `node bake-yard-trees.js /tmp/hsl-canopy` after baking building finishes and props. The script caches [HSY’s 2024 land cover survey](https://www.hsy.fi/maanpeiteaineisto/) as metre-resolution canopy masks. On outer tiles with at least 35 timber footprints, it estimates tree locations near those buildings from four height classes. It filters out streets, water, buildings and nearby trees and packs three bytes per candidate into the tile props. Individual trunks, species and heights are estimates. The survey predates the photos by a year.

Helsingin seudun maanpeiteaineisto © HSY ja alueen kunnat 2024; tausta-aineistot: © Maanmittauslaitos 2024, © Väylävirasto, Digiroad 2024 ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).

## Ground texture streaming

Each build splits the 56 WebP images into 896 pages, each covering 304 metres square. Each page includes a gutter of 12 or 16 source pixels for filtering. The Pages build hashes each encoded file and loads separate directories for the centre and Suomenlinna, the west and the east. Outer directories include the preview URLs so they stay out of the startup manifest. The original full-resolution sheets remain available locally for offline tools.

The renderer keeps the base image visible underneath a moving 2 × 2 window. A 4 × 4 page table per tile selects the layer in a single shared texture array. It uses four 1056-pixel layers on desktop or four 528-pixel layers on compact devices, including gutters. A slot keeps the same layer when an adjacent page changes. Hysteresis reduces replacements near a boundary. The source resolution still limits detail on the outer sheets. Re-encoding can change individual pixels.

Run `node tests/ortho-stream.test.js` to check movement across tile boundaries, cancelled requests, context restoration and eviction. Run `node tools/ortho-check.js` after `npm run build:pages` to verify digests, download size, shader table entries and GPU mip readback.

## Station road markings

The Kaivokatu road markings in `station-paint.js` are a manual vector interpretation of the same licensed 2025 orthophoto. The [source frame](https://kartta.hel.fi/ws/geoserver/avoindata/wms?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS=Ortoilmakuva_2025_5cm&STYLES=&FORMAT=image/jpeg&SRS=EPSG:3857&BBOX=2776192.8673176016,8437328.378195167,2777222.755698707,8438036.426457178&WIDTH=5120&HEIGHT=3520) covers part of tile 9327-4742. Divide pixel column and row by 10, then add 304 to the row to obtain simulation coordinates. The browser does not download the reference frame.

This tracing estimates the angular alignment, dimensions and spacing of zebra bars, stop lines, cycle markings, lane arrows, the yellow box, speed roundels and sections of the carriageway. Occluded and shadowed markings are partly inferred. The rendering is approximate and may differ from the current street arrangement.
