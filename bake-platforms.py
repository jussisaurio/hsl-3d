# /// script
# requires-python = ">=3.10"
# dependencies = ["osmium>=4.0"]
# ///
"""Extract the nineteen platform faces of Helsinki Central from an HSL PBF."""

import json

import sys
import osmium as osm
from central_survey import layout, point, verify

area = layout["survey"]
outlines = {}

for w in (
    osm.FileProcessor(sys.argv[1])
    .with_locations()
    .with_filter(osm.filter.EntityFilter(osm.osm.WAY))
    .with_filter(osm.filter.TagFilter(("railway", "platform")))
):
    if not w.nodes or not w.nodes[0].location.valid():
        continue

    x, z = point(w.nodes[0])
    if area["west"] < x < area["east"] and area["north"] < z < area["south"]:
        ref = int(w.tags["ref"])
        if ref in outlines:
            raise ValueError(f"Duplicate platform {ref}")
        outlines[ref] = [point(n) for n in w.nodes]
verify(outlines, "ref")
with open("central-platforms.json", "w") as f:
    json.dump(outlines, f, sort_keys=True)
# Publish the unmodified outlines alongside the other ODbL downloads.
with open("public/central-platforms.json", "w") as f:
    json.dump(outlines, f, sort_keys=True)
