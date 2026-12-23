# Helsinki aerial textures

[Orthophotographs of Helsinki](https://hri.fi/data/en_GB/dataset/helsingin-ortoilmakuvat) from the City of Helsinki, Urban Environment Division / City Survey Services, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The [public credits](public/ortho/credits.txt) include the photographic and map sources.

The 56 tiles cover approximately 9.73 × 8.51 km in columns 9323–9330 and rows 4739–4745 at zoom 14. The City of Helsinki WMS renders the 2025 layer `Ortoilmakuva_2025_5cm` into EPSG:3857 bounds matching the map exactly. The four central textures are 4096 pixels square (about 30 cm per pixel on the ground). The other 52 are 3072 pixels square (about 40 cm). A 1024-pixel preview of each tile lives under `public/ortho/low/`. The offline tools read these photos for roofs, trees and road markings. The renderer draws the ground from the map instead and requests none of them.

The WebP alpha channel records how far each pixel can be trusted. A soft mask based on the project's [OpenStreetMap](https://www.openstreetmap.org/copyright) geometry excludes roads, track centres, mapped bus stations, parking areas and water. A gradual fade around the outer 76 metres blends into adjacent terrain. Photos can still show vehicles where the data is incomplete or a vehicle is outside the covered area. The imagery also contains daylight shadows, roof displacement and features that may have changed since 2025.

Run `node bake-ortho.js /tmp/hsl-ortho` after installing the project's dependencies. The script caches source JPEGs in the supplied directory. To regenerate only the central station tile use `node bake-ortho.js /tmp/hsl-ortho 9327-4742`.

## Residential trees

Run `node bake-yard-trees.js /tmp/hsl-canopy` after baking building finishes and props. The script caches [HSY’s 2024 land cover survey](https://www.hsy.fi/maanpeiteaineisto/) as metre-resolution canopy masks. On outer tiles with at least 35 timber footprints, it estimates tree locations near those buildings from four height classes. It filters out streets, water, buildings and nearby trees and packs three bytes per candidate into the tile props. Individual trunks, species and heights are estimates. The survey predates the photos by a year.

Helsingin seudun maanpeiteaineisto © HSY ja alueen kunnat 2024; tausta-aineistot: © Maanmittauslaitos 2024, © Väylävirasto, Digiroad 2024 ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).

## Packaging

Each build still splits the 56 WebP images into 896 pages of 304 metres square with a gutter of 12 or 16 source pixels. The Pages build hashes each encoded file and loads separate directories for the centre and Suomenlinna, the west and the east. No client requests the pages any more, so a later release can drop them.

## Station road markings

The Kaivokatu road markings in `station-paint.js` are a manual vector interpretation of the same licensed 2025 orthophoto. The [source frame](https://kartta.hel.fi/ws/geoserver/avoindata/wms?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS=Ortoilmakuva_2025_5cm&STYLES=&FORMAT=image/jpeg&SRS=EPSG:3857&BBOX=2776192.8673176016,8437328.378195167,2777222.755698707,8438036.426457178&WIDTH=5120&HEIGHT=3520) covers part of tile 9327-4742. Divide pixel column and row by 10, then add 304 to the row to obtain simulation coordinates. The browser does not download the reference frame.

This tracing estimates the angular alignment, dimensions and spacing of zebra bars, stop lines, cycle markings, lane arrows, the yellow box, speed roundels and sections of the carriageway. Occluded and shadowed markings are partly inferred. The rendering is approximate and may differ from the current street arrangement.
