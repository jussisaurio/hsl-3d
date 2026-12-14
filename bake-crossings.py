# /// script
# requires-python = ">=3.10"
# dependencies = ["osmium>=4.0"]
# ///
"""Extract marked pedestrian crossings from the HSL OSM PBF."""

import json
import math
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
    x = (node.location.lon / 360 * 16384 + 8192 - 9327) * 1216
    z = (
        8192 * (1 - math.asinh(math.tan(math.radians(node.location.lat))) / math.pi)
        - 4742
    ) * 1216
    if not (-23 * 1216 < x < 17 * 1216 and -22 * 1216 < z < 10 * 1216):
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
        for i in range(math.floor((x - 8) / 1216), math.floor((x + 8) / 1216) + 1):
            for j in range(math.floor((z - 8) / 1216), math.floor((z + 8) / 1216) + 1):
                tiles[f"{9327 + i}-{4742 + j}"].append(
                    [round(x - i * 1216, 2), round(z - j * 1216, 2)]
                )
print(len(seen), "road crossing nodes", sum(map(len, tiles.values())), "tile entries")
Path("public/crossings.json").write_text(json.dumps(tiles, separators=(",", ":")))
