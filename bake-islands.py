# /// script
# requires-python = ">=3.10"
# dependencies = ["osmium>=4.0"]
# ///
"""Mapped boarding islands with explicit tram use."""
import json, math, sys
import osmium as osm

def project(n):
    return [
        round((n.lon / 360 * 16384 + 8192 - 9327) * 1216, 2),
        round((8192 * (1 - math.asinh(math.tan(math.radians(n.lat))) / math.pi) - 4742) * 1216, 2),
    ]

islands = []
for w in (
    osm.FileProcessor(sys.argv[1])
    .with_locations()
    .with_filter(osm.filter.EntityFilter(osm.osm.WAY))
    .with_filter(osm.filter.TagFilter(("railway", "platform")))
):
    if (w.tags.get("tram") == "yes" and w.is_closed() and len(w.nodes)>3
        and all(n.location.valid() for n in w.nodes)):
        islands.append([project(n) for n in list(w.nodes)[:-1]])
with open("public/islands.json","w") as f:
    json.dump(islands, f, separators=(",",":"))
