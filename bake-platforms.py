# /// script
# requires-python = ">=3.10"
# dependencies = ["osmium>=4.0"]
# ///
"""Extract the nineteen platform faces of Helsinki Central from an HSL PBF."""

import json

outlines = {}
import osmium as osm, math, sys

for w in (
    osm.FileProcessor(sys.argv[1])
    .with_locations()
    .with_filter(osm.filter.EntityFilter(osm.osm.WAY))
    .with_filter(osm.filter.TagFilter(("railway", "platform")))
):
    if not w.nodes or not w.nodes[0].location.valid():
        continue

    def p(n):
        return (
            round((n.lon / 360 * 16384 + 8192 - 9327) * 1216, 2),
            round(
                (
                    8192 * (1 - math.asinh(math.tan(math.radians(n.lat))) / math.pi)
                    - 4742
                )
                * 1216,
                2,
            ),
        )

    x, z = p(w.nodes[0])
    if 0 < x < 205 and -140 < z < 335 and w.tags.get("railway") == "platform":
        outlines[int(w.tags["ref"])] = [p(n) for n in w.nodes]
assert sorted(outlines) == list(range(1, 20))
with open("central-platforms.json", "w") as f:
    json.dump(outlines, f, sort_keys=True)
# Publish the unmodified outlines alongside the other ODbL downloads.
with open("public/central-platforms.json", "w") as f:
    json.dump(outlines, f, sort_keys=True)
