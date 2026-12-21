# /// script
# requires-python = ">=3.10"
# dependencies = ["osmium>=4.0"]
# ///
"""Extract marked pedestrian crossings from the HSL OSM PBF."""

import json
import scene_grid as geo
import sys
from pathlib import Path
from collections import Counter, defaultdict
import osmium as osm

tiles = defaultdict(list)
candidates = {}
types = Counter()
for node in osm.FileProcessor(sys.argv[1], osm.osm.NODE).with_filter(
    osm.filter.TagFilter(("highway", "crossing"))
):
    crossing = node.tags.get("crossing", "")
    markings = node.tags.get("crossing:markings", "")
    types[crossing, markings] += 1
    if markings not in ("zebra", "ladder", "yes", "zebra:double", "zebra:paired") and (
        markings
        or crossing not in ("zebra", "marked", "traffic_signals", "uncontrolled")
    ):
        continue
    if crossing in ("no", "unmarked") or node.tags.get("foot") == "no":
        continue
    x, z = geo.project(node.location.lat, node.location.lon)
    if not geo.inside_scene(x, z):
        continue
    candidates[node.id] = (x, z)
roads = (
    "unclassified",
    "primary",
    "secondary",
    "tertiary",
    "residential",
    "busway",
    "service",
    "living_street",
    "trunk",
)
seen = set()
ways = osm.FileProcessor(sys.argv[1], osm.osm.WAY).with_filter(
    osm.filter.TagFilter(*(("highway", k) for k in roads))
)
for way in ways:
    if way.tags.get("tunnel") == "yes":
        continue
    for n in way.nodes:
        if n.ref not in candidates or n.ref in seen:
            continue
        seen.add(n.ref)
        x, z = candidates[n.ref]
        for i, j in geo.tiles_touching(x - 8, z - 8, x + 8, z + 8):
            tiles[geo.tile_key(i, j)].append(
                [round(x - i * geo.tile_size, 2), round(z - j * geo.tile_size, 2)]
            )
print(len(seen), "road crossing nodes", sum(map(len, tiles.values())), "tile entries")
Path("public/crossings.json").write_text(json.dumps(tiles, separators=(",", ":")))
