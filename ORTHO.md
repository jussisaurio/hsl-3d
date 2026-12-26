# Helsinki aerial textures

[Orthophotographs of Helsinki](https://hri.fi/data/en_GB/dataset/helsingin-ortoilmakuvat) from the City of Helsinki, Urban Environment Division / City Survey Services, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The [public credits](public/ortho/credits.txt) include the photographic and map sources.

The 56 tiles cover approximately 9.73 × 8.51 km in columns 9323–9330 and rows 4739–4745 at zoom 14. The City of Helsinki WMS renders the 2025 layer `Ortoilmakuva_2025_5cm` into EPSG:3857 bounds matching the map exactly. The four central textures are 4096 pixels square (about 30 cm per pixel on the ground). The other 52 are 3072 pixels square (about 40 cm). A 1024-pixel preview of each tile lives under `public/ortho/low/`. The offline tools read these photos for roofs, trees, road markings and [the ground around houses](PAVING.md#where-each-material-lies). The renderer draws the ground from the map instead and requests none of them.

The WebP alpha channel records how far each pixel can be trusted. A soft mask based on the project's [OpenStreetMap](https://www.openstreetmap.org/copyright) geometry excludes roads, track centres, mapped bus stations, parking areas and water. A gradual fade around the outer 76 metres blends into adjacent terrain. Photos can still show vehicles where the data is incomplete or a vehicle is outside the covered area. The imagery also contains daylight shadows, roof displacement and features that may have changed since 2025.

Run `node bake-ortho.js /tmp/hsl-ortho` after installing the project's dependencies. The script caches source JPEGs in the supplied directory. To regenerate only the central station tile use `node bake-ortho.js /tmp/hsl-ortho 9327-4742`.

## Residential trees

Run `node bake-yard-trees.js /tmp/hsl-canopy` after baking building finishes and props. The script caches [HSY’s 2024 land cover survey](https://www.hsy.fi/maanpeiteaineisto/) as metre-resolution canopy masks. On outer tiles with at least 35 timber footprints, it estimates tree locations near those buildings from four height classes. It filters out streets, water, buildings and nearby trees and packs three bytes per candidate into the tile props. Individual trunks, species and heights are estimates. The survey predates the photos by a year.

Helsingin seudun maanpeiteaineisto © HSY ja alueen kunnat 2024; tausta-aineistot: © Maanmittauslaitos 2024, © Väylävirasto, Digiroad 2024 ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).

## Yard trees

`node bake-yards.js` finds the crowns between the houses of the outer tiles in the orthophotos. For each square metre `yard-crowns.js` measures light, leaf colour, warmth and roughness over five metres, and how dark the spot is against its surroundings. `node yard-crowns.js` fits the weights on every second tile against mapped woods, registered trees, pitches and lawns, and prints how the rest are judged. It takes 76% of HSY's yard trees, 78% of the woods and 59% of the registered trees for crowns, and 3% of the pitches. Of the mapped lawns it takes 34%, many of which do have trees. A second set of weights tells conifers apart. Its limit is strict, because broad trees are more common: it finds 31% of the registered conifers and takes 4% of the broad trees for one. Of a dense group fewer than half the crowns are planted, 9,300 trees in all, because trees near the camera cost the most time. The photographs mask roads and their edges, so trees beside a road are missing.

## Ground

The renderer draws the ground [from the map](PAVING.md) and requests no aerial photographs. The full sheets and the previews stay in the repository as a source for tracing.

## Station road markings

The Kaivokatu road markings in `station-paint.js` are a manual vector interpretation of the same licensed 2025 orthophoto. The [source frame](https://kartta.hel.fi/ws/geoserver/avoindata/wms?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS=Ortoilmakuva_2025_5cm&STYLES=&FORMAT=image/jpeg&SRS=EPSG:3857&BBOX=2776192.8673176016,8437328.378195167,2777222.755698707,8438036.426457178&WIDTH=5120&HEIGHT=3520) covers part of tile 9327-4742. Divide pixel column and row by 10, then add 304 to the row to obtain simulation coordinates. The browser does not download the reference frame.

This tracing estimates the angular alignment, dimensions and spacing of zebra bars, stop lines, cycle markings, lane arrows, the yellow box, speed roundels and sections of the carriageway. Occluded and shadowed markings are partly inferred. The rendering is approximate and may differ from the current street arrangement.

## Setts of the Senate square

`presentation/senate-paving.js` holds the plan of the paving on the Senate square: 35 by 16 fields of red setts between bands of grey stone, and a light square in each of the outermost fields. Angle, spacing and position were fitted to the 2025 orthophoto (`Ortoilmakuva_2025_5cm`). The layers of 2021, 2022 and 2023 give the same within 15 cm. The bands are 0.34 m wide, the squares 1.04 m, and the tones of both come from the same picture, relative to each other.

The orthophoto does not resolve single stones. That they lie in rings around every second crossing, a quarter in each field, and that a band is three stones wide, was read from [Senaatintori Helsinki at night 2022-09-18 01](https://commons.wikimedia.org/wiki/File:Senaatintori_Helsinki_at_night_2022-09-18_01.jpg) (Wikimedia Commons, CC0). Four stone blocks at the southern edge appear there and in the orthophoto of 2022, which tells which crossings are the middles. Seen for the south-eastern part and continued over the whole square. The size of a single stone is that of our other setts, not measured.

The browser downloads neither picture.

## Terrace, benches and lamps of the Senate square

`domain/senate-square.js` holds what else the orthophotos show on the square.

- **Measured** in the layers of 2022 and 2025: the feet of 14 tall masts (four along the western edge, four along the eastern, six along the southern), and round the monument the bed of flowers (5.85 m, the same radius as in the map), the wall (8 m), the flight of steps on each axis, the four pillars between them and the four benches outside the wall. OpenStreetMap has five benches here, which the picture does not show at those places, so the picture decides.
- **Estimated from photographs** on Wikimedia Commons, which are studied and not copied ([11-07-29-helsinki-by-RalfR-140.jpg](https://commons.wikimedia.org/wiki/File:11-07-29-helsinki-by-RalfR-140.jpg), [Denkmal für Alexander II Helsinki.jpg](https://commons.wikimedia.org/wiki/File:Denkmal_f%C3%BCr_Alexander_II_Helsinki.jpg)): that the terrace is raised, its height of 0.8 m, five steps in each flight, the railing, the pillars of granite with branched lanterns, and the wide foot of the pedestal.
- **Illustrative**: the form of the tall masts, which is that of the other squares, and the flowers. Their colours change every year.
