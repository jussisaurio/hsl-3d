# Roof equipment

These fittings are estimates derived from the [City of Helsinki 3D Urban model](CITY.md) and [2025 orthophotos](ORTHO.md). Both are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The [public credits](public/roofs/credits.txt) document processing and sources.

Run `python3 bake-roofs.py` with NumPy and Pillow installed after regenerating the municipal base and detail geometry and orthophotos. The script detects local contrast peaks on upward-facing roof triangles. It estimates skylights from dark patches, ventilation cabinets from broad highlights on flat roofs, and capped flues from smaller bright features. Shadows, repairs and image displacement can cause misclassifications. These are illustrative objects, not a surveyed inventory.

The script rejects steep or narrow surfaces, filters out designated historic landmarks including Central Station and both cathedrals, and checks each proposed footprint against the uppermost roof mesh. The centre and all four corners must be within 35 mm of the fitted plane in both base and replacement geometry. This is a mesh consistency threshold and does not indicate real-world accuracy.

The browser draws three instanced batches per municipal tile, moving fittings below the roof plane between 430 and 750 m. Run `node tests/roofs.test.js` to validate attachment, landmark exclusions and cleanup.

## Kaivokatu

The long copper roof opposite Helsinki Central uses a dedicated [City of Helsinki WMS image](https://kartta.hel.fi/ws/geoserver/avoindata/wms?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS=Ortoilmakuva_2025_5cm&STYLES=&FORMAT=image/jpeg&SRS=EPSG:3857&BBOX=2776402.0633950136,8437690.448329149,2776595.167466471,8437738.724347014&WIDTH=1536&HEIGHT=384) from the 2025 orthophoto, retrieved on 14 December 2026. Save that image as `public/roofs/kaivokatu.jpg` to refresh it. The 1536 × 384 image covers 96 × 24 projected metres. It is sampled directly on the two roof slopes. The nearby camera prioritises the photo pages at the bottom of the view within its existing page budget.

The rooftop lattice, walkway and machinery in `kaivokatu.js` are visual estimates based on this image. One instanced draw adds 315 pieces while the camera is nearby. The equipment replaces one of the automatic fittings. Tests check the centres of 104 upright supports and equipment bases against both municipal meshes.

## Survey imagery for aerial views

[Kaartinkaupunki](http://localhost:5173/?district=day&view=solar) and [Jätkäsaari](http://localhost:5173/?district=day&view=evening) show where this makes the biggest difference. The 2025 orthophoto captures real panel rows, seams and skylights. Their appearance can include shadows from the survey flight. The photos alone do not add elevation, and recently changed buildings or high parapets can still show misalignment.

Run `python3 bake-roof-survey.py /tmp/hsl-roofs` from the project root with NumPy, OpenCV and curl after building the municipal meshes. The cache holds the WMS JPEGs. Use `--resume` to skip complete sets of four output pages or `--cached-only` to avoid network requests. The baker selects 56 of 88 squares with at least 3,000 two-metre cells above six metres in the city masks. Each 608 m square uses 4096 pixels across, about 15 cm per pixel in the simulation. The WMS layer name describes the original 5 cm survey.

The baker estimates local image shifts from roof edges on an 8 × 8 grid, rejects weak matches, and masks out streets, greenery and uncertain eaves. It writes 224 transparent 304 m pages in `public/roofs/survey` and their keys to `roof-pages.json`. The renderer samples 117 sightlines to favour foreground pages, biases toward resident images and fades between selections. At most four 2048² pages are resident on desktop or three 1024² pages in compact mode. With mipmaps the respective RGBA8 budgets are about 85.3 MiB and 16 MiB. Run `npm run test:roof-survey` to check the files, page eviction, day and night rendering, and rotation timings in Chrome.

The Pages build downsamples the masked survey to 1024² WebP at quality 92 for compact clients. A separate content-hashed detail index selects those files at first use after GPU detection. If encoding would increase a page's size, the build keeps the original for that key. Desktop and local development retain the 2048² sources. The compact texture resolution and the resident page limit stay the same.
