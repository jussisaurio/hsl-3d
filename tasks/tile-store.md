# Do not build a block twice
status: active
priority: high
area: streets
branch: r8/tile-store

A tile worker takes 343 ms for a block on average and 1,500 ms in the dense ones, on the Mac. All 56 take 19.2 s. The result depends only on the block, the heights under it, the kind of device and the snow, but it was built again on every visit, and again for whoever came back from the flat map after 4 s on a phone.

Done when: coming back from the flat map builds nothing near the camera again, a second visit reads its blocks in place of building them, a kept block is byte for byte the built one, and a browser that refuses to keep anything works as before.

## Where a block can be kept

Six dense blocks, 89 MB, read by a worker, in ms. Second reading of a profile on the disk, busy Mac, one run each:

| | Chromium | WebKit (Playwright, Mac) |
| --- | --- | --- |
| Private file system, plain | 39 | 129 |
| Private file system, gzip | 216 | 346 |
| IndexedDB, plain | 97 | 596 |
| IndexedDB, gzip | 263 | 309 |
| Cache Storage, plain | 189 | 320 |
| Cache Storage, gzip | 200 | 192 |

gzip makes 35 MB of the 89, but takes 1.7 to 3.4 s. So: private file system, plain. Not measured on an iPhone.

- **Quota.** Safari allows one origin up to 60 % of the disk and removes the origins that were not used for longest, always as a whole ([WebKit](https://webkit.org/blog/14403/updates-to-storage-policy/)). We stop at 250 MB, some twenty blocks. The oldest file goes first.
- **Private window.** WebKit refuses the folder with an UnknownError. The worker asks once and then builds.

## What was built

- **Under the flat map** the nearest blocks stay, up to 60 MB on the card on a phone and 200 MB elsewhere (`domain/kept-tiles.js`, `keptRoom` in `world.js`). About three of the five blocks round the centre. The aim of 150 MB on the card cannot be met by this: with all blocks gone 134 to 177 MB remain.
- **On the device** (`infrastructure/tile-store.js`, `packet-bytes.js`). The name holds block, kind of device, snow and a sum of the heights. The folder is the worker's script, whose name changes with the code and the table of the city's files. Older folders go with the first block that a new release writes.
- **When it is written.** After three seconds without a gesture, a missing block or one at work, one block, and half a second later at the earliest the next. A pinch stops it, at most the one block that is being written goes on, in the worker.
- **What waits** in a worker until then is limited to 24 MB and one block, so a first visit keeps only some of its blocks. The next visit reads those and has room for others.
- **Memory of dropped blocks** (`gpu/context.js`, r8/let-go). It came back with the next submission. Under the flat map there may be none for a long time when the page is slow, so whatever is deleted now sees to its own submission.

`node tools/tile-store-check.js` runs in the release: byte for byte the same, an older folder gone, a quota of 3 MB, a browser that refuses. `--webkit` runs the first part in the real WebKit, passed on the Mac.
