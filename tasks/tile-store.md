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
