# Transit corridor photographs

This is an offline refinement pass for five district pages. It adds 34 municipal photo crops to the native wall loader. The current base atlases remain in place. Assets stream near the camera on supported devices. Rendering, geometry, material styles and opening records remain unchanged. No new runtime server or third-party requests.

| Area | Page | Walls | Triangle area m² | WebP bytes | Original px/m | New px/m |
| --- | --- | ---: | ---: | ---: | --- | --- |
| Northern Kallio | 9327-4740-15-18655-9481 | 11 | 12,066 | 166,406 | 3.23–3.89 | 7.66–14.02 |
| Karhupuisto | 9327-4741-15-18655-9482 | 7 | 5,390 | 115,478 | 2.63–3.16 | 12.99–13.01 |
| Töölöntori north | 9326-4741-15-18652-9482 | 3 | 1,850 | 33,068 | 3.38–4.42 | 12.99–13.04 |
| Töölöntori south | 9326-4741-15-18652-9483 | 5 | 1,581 | 44,696 | 4.03–5.01 | 12.99–13.05 |
| Hanken | 9326-4742-15-18652-9484 | 8 | 2,508 | 55,596 | 3.54–5.14 | 12.69–13.01 |

Density is the square root of the ratio of UV texel area to physical triangle area. Comparisons use the existing native image where available. In total 415,244 compressed bytes, 10 WebPs at most 1024 px per side, 5,473,472 additional image pixels across the whole batch. Budget limits include 170 kB on northern Kallio, 120 kB on each other page, 500 kB and 6.2 million image pixels in aggregate. The bytes are an addition to the base district imagery. No runtime FPS, residency or download latency claims. Two independent generations on main 488371d produced identical WebPs and group metadata. Check the staged rectified comparisons in final.jpg, contact.jpg and wall.jpg. The left image is the previous photograph and the right is the new crop.

## Reproduce

From the repository root, with the same Python environment as district_streets.py and the City of Helsinki 3D tileset hierarchy in CITY_CACHE, run

```sh
D=tools/corridors
export WALL_WORK="$(mktemp -d)"
export PYTHONPATH="$PWD:${PYTHONPATH:-}" OPENBLAS_NUM_THREADS=1
PY=python3
"$PY" -B "$D/batch.py" fetch
"$PY" -B "$D/batch.py" promote
"$PY" -B "$D/batch.py" positions
node "$D/validate.mjs" --all
```

For a portable checkout keep batch.py, corridor.py, positions.py, census.py, promote.py, validate.mjs and corridor-sources.json together in a tool directory. Point D there and use a separate writable WALL_WORK outside the checkout. The fetch step reuses cached files and verifies all 18 City of Helsinki GLBs against pinned SHA-256 digests, 12,975,160 bytes combined. A changed survey requires fresh inspection. Keep GLBs out of the web distribution. Existing output directories can contain old contact sheets, so only install the groups listed in the latest groups.json.

## Integration

When ready to modify the app, set D and WALL_WORK as above and run

```sh
node "$D/validate.mjs" --all --install
node tests/native-walls.test.js
npm run build:pages
node tests/native-walls.test.js --pages
```

The installer validates all pages before writing the 10 images and the two manifests public/city/walls/blocks.json and block-pages.json. It checks the input geometry hash, WebP dimensions, UV bounds, triangle ownership in the compiled layouts, including compact indexed vertex sharing, and rejects partial replacements.

## Assumptions and limitations

Street samples use roughly 10 m cells along the bundled tram route shapes, casting 216 rays from a height of 2.2 m above the local terrain. The display is scored by first hits on the target page out to 50 m. Off-page occlusion, vegetation, temporary obstacles and passenger counts are excluded. Karhupuisto uses tram lines. No bundled tram shapes were within 220 m of Hanken or Töölöntori. There the generator uses bus corridor geometry and actual stop positions instead. The bus route sample covers 20, 30, 37, 40, 41, 42, 69 and 70.

The new image must fit the old UVs or be reprojectable triangle by triangle. Primary registration requires geometry within 1 mm and an affine UV residual below 1.5 native texels. The four additional stop-centred pages also allow matching whole triangles in the same winding to 3 mm horizontally, 12 cm vertically at eaves and up to 80 cm at terrain skirts where level 18 heights differ. Any compact vertex shared with another photo or base triangle prevents promotion. The reviewed exclusion list skips projected roofs and obviously occluded walls. Shadows, foliage, distortion and outdated business signs remain in other photographs. Six street views loaded their intended images in Chrome. Check residency again after changes to camera movement or eviction.

Images and derivatives use the [City of Helsinki 3D Urban model](https://www.hel.fi/en/decision-making/information-on-helsinki/maps-and-geospatial-data/helsinki-3d), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), retrieved 18 December 2026. Cropped, filtered, reprojected and repacked from the [city tileset](https://kartta.hel.fi/3d/datasource-data/e5e7158a-52df-45a1-9be0-1be8f2828abd/tileset.json). Route shapes supplied by HSL via Digitransit.

## Registered window rows

After installing the photographs, use the same environment to rectify the images and reproduce the reviewed 404 additional panes on 20 walls plus 85 street openings on ten elevations.

```sh
"$PY" -B "$D/panes.py"
node "$D/install-panes.mjs" --check
node "$D/install-panes.mjs" --install
node --test tests/district-openings.test.js tests/window-records.test.js tests/corridor-fronts.test.js
```

The installer checks the geometry hash, the old records, the infill ledger and the new records. Repeated installation is a no-op. Use `--undo` on this same plan to reverse only the registered additions. Inspect a fresh projection if a survey update changes a hash. The measured windows inform simulated glass and trim.

Use `--undo-street` to return to the 404-pane batch. The street pass appends 32 display panes, 14 doors, 33 lobby panes and six conventional windows. Orange outlines mark doors in the street review crops. Green marks other additions and blue marks existing openings. Compare the lower edges with the terrain before changing the measurements, since paving often projects onto the wall in the survey. Arched portals, dense vegetation, continuous bands and uncertain shop bays were left out. Awnings and hardware use the existing door batch. Their depth, cloth colours and interior fittings are estimates. No new sign panels or business names are encoded.
