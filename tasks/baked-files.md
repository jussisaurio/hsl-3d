# Baked city files that do not collide
status: review
branch: r6/suburbs
priority: medium
area: tools

`public/props/*.json` holds yards, ridges, roofs, finishes, kinds, lamps and trees of a tile in one file. Two branches that each add a field change the same 48 files, and every merge needs a script (24 December: 52 conflicts, no real one among them).

Done when: a merge of two bakes that touch different fields needs no hand, for example one source file per topic that the build joins into the tile, without another request or byte for the visitor.

Change. `props/<topic>.json` holds one topic with one line for each tile, `tile-props.js` reads, writes and joins them. The build joins, so the page asks for the same files as before. All 56 packed tiles have the same bytes as before the split, so nobody loads them again. `building-styles.json` was a second copy of the finishes and is gone. A topic from a branch that still writes `public/props` moves over with one `saveTopic(topic, { tile: value })`.

Tried and dropped: topics in alphabetical order. It cost 22 bytes for each tile and changed every name.

Weak: two branches that bake the same topic still conflict, in the lines of the tiles they both changed. Then run the bake again.
