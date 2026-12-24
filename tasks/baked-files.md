# Baked city files that do not collide
status: active
branch: r6/suburbs
priority: medium
area: tools

`public/props/*.json` holds yards, ridges, roofs, finishes, kinds, lamps and trees of a tile in one file. Two branches that each add a field change the same 48 files, and every merge needs a script (24 December: 52 conflicts, no real one among them).

Done when: a merge of two bakes that touch different fields needs no hand, for example one source file per topic that the build joins into the tile, without another request or byte for the visitor.
