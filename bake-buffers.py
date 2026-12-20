# /// script
# requires-python = ">=3.10"
# dependencies = ["osmium>=4.0"]
# ///
"""uv run bake-buffers.py /path/to/hsl.osm.pbf"""
import json
from central_survey import faces, point, verify
import sys
from pathlib import Path
import osmium as osm

ids = {face["buffer"] for face in faces}
nodes = []
for node in osm.FileProcessor(sys.argv[1]).with_filter(
    osm.filter.TagFilter(("railway", "buffer_stop"))
):
    if not node.is_node():
        continue
    if node.id in ids:
        nodes.append([node.id, *point(node.location)])
verify([row[0] for row in nodes], "buffer")
# East to west, removing the slight skew of the station.
nodes.sort(key=lambda p: p[1] - .054*p[2], reverse=True)
for path in ('central-buffers.json', 'public/central-buffers.json'):
    Path(path).write_text(json.dumps(nodes) + '\n')
