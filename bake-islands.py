# /// script
# requires-python = ">=3.10"
# dependencies = ["osmium>=4.0"]
# ///
"""Mapped boarding islands with explicit tram use."""
import json, sys
import scene_grid as geo
import osmium as osm

def project(n):
    return [round(v, 2) for v in geo.project(n.lat, n.lon)]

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
