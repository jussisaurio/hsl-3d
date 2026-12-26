# Do not build a block twice
status: review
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

## Measured

Chromium on the Mac, production build, 402 x 714 at 3, page 5 times slower. That slows only the page: the workers ran at the Mac's speed, so a slow phone waits longer for building than here. No iPhone. The before is c86745d2.

**A pinch to the flat map, 10 s there, and back.** Two pairs in opposite order. The queue marked the second as disturbed by other programs, it agrees with the first.

| | Before | First time back | Second time back |
| --- | --- | --- | --- |
| Last block stands after | 4.3 to 6.8 s | 2.6 s | 1.5 s |
| Last block within 1300 m | 3.2 to 5.6 s | 2.5 to 2.6 s | 0.16 to 0.17 s |
| Blocks asked for, of them read | 5, 0 | 3, 1 | 3, 3 |
| One block from the worker | 773 to 1,486 ms | read 82 to 85, built 883 to 1,221 ms | 44 to 75 ms |
| Sent to the card | 45 to 47 MB | 30 MB | 26 to 29 MB |
| New buffers | 344 to 364 | 149 to 161 | 196 to 217 |
| Late pictures (over 34 ms), longest | 9 to 12, 83 to 100 ms | 7 to 10, 83 ms | 9 to 10, 67 to 83 ms |
| On the card after 10 s up there | 221 to 261 MB | 197 to 201 MB | 189 to 191 MB |

Late pictures are about the same: they come from putting blocks together on the page, not from building them.

**Two visits in one profile.** One pair, marked as disturbed. The title left after 6.2 s in both visits before; now after 6.3 s in the first and 3.6 s in the second. Blocks read 0 and 3 of 8. Written 3 and 5. No late picture while a block was written, none was written during ten pinches. Late pictures in all: 6 and 9 before, 4 and 6 now.

## Open

- A first visit keeps about three of its eight blocks, because the others do not fit into the waiting room of 24 MB a worker. Writing each block as soon as it is built would keep all, but that is while the city opens. Not tried.
- Writing was not measured on an iPhone, nor how long Safari keeps the files there.
