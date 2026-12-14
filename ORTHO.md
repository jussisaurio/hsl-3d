# Helsinki aerial textures

[Orthophotographs of Helsinki](https://hri.fi/data/en_GB/dataset/helsingin-ortoilmakuvat) from the City of Helsinki, Urban Environment Division / City Survey Services, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The [public credits](public/ortho/credits.txt) include the photographic and map sources.

The 20 central Web Mercator tiles cover approximately 4.86 × 6.08 km around the city centre, from columns 9325–9328 and rows 4740–4744 at zoom 14. Three more tiles (9329-4744, 9329-4745 and 9328-4745) extend the 23-tile mosaic over Suomenlinna. The City of Helsinki WMS renders the 2025 layer `Ortoilmakuva_2025_5cm` into EPSG:3857 bounds matching the map exactly. The four central textures are 4096 pixels square (about 30 cm per pixel on the ground). The other nineteen are 3072 pixels square (about 40 cm). A 1024-pixel preview of each tile lives under `public/ortho/low/`.

The WebP alpha channel tells the renderer how much photographic detail to retain. A soft mask based on the project's [OpenStreetMap](https://www.openstreetmap.org/copyright) geometry excludes roads, track centres, mapped bus stations, parking areas and water. A gradual fade around the outer 76 metres blends into adjacent terrain. Photos can still show vehicles where the data is incomplete or a vehicle is outside the covered area. The imagery also contains daylight shadows, roof displacement and features that may have changed since 2025.

Run `node bake-ortho.js /tmp/hsl-ortho` after installing the project's dependencies. The script caches source JPEGs in the supplied directory. To regenerate only the central station tile use `node bake-ortho.js /tmp/hsl-ortho 9327-4742`. The client reads prebuilt WebP files and needs no WMS credentials.

## Station road markings

The Kaivokatu road markings in `station-paint.js` are a manual vector interpretation of the same licensed 2025 orthophoto. The [source frame](https://kartta.hel.fi/ws/geoserver/avoindata/wms?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS=Ortoilmakuva_2025_5cm&STYLES=&FORMAT=image/jpeg&SRS=EPSG:3857&BBOX=2776192.8673176016,8437328.378195167,2777222.755698707,8438036.426457178&WIDTH=5120&HEIGHT=3520) covers part of tile 9327-4742. Divide pixel column and row by 10, then add 304 to the row to obtain simulation coordinates. The browser does not download the reference frame.

This tracing estimates the angular alignment, dimensions and spacing of zebra bars, stop lines, cycle markings, lane arrows, the yellow box, speed roundels and sections of the carriageway. Occluded and shadowed markings are partly inferred. The rendering is approximate and may differ from the current street arrangement.
