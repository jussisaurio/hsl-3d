# /// script
# requires-python = ">=3.10"
# dependencies = ["osmium>=4.0"]
# ///
"""uv run bake-buffers.py /path/to/hsl.osm.pbf"""
import json
import math
import sys
from pathlib import Path
import osmium as osm

nodes = []
for node in osm.FileProcessor(sys.argv[1]).with_filter(
    osm.filter.TagFilter(("railway", "buffer_stop"))
):
    if not node.is_node():
        continue
    lon, lat = node.location.lon, node.location.lat
    x = (lon / 360 * 16384 + 8192 - 9327) * 1216
    z = (8192 * (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) - 4742) * 1216
    if 15 < x < 205 and 0 < z < 345:
        nodes.append([node.id, round(x, 2), round(z, 2)])
assert len(nodes) == 19
# East to west, removing the slight skew of the station.
nodes.sort(key=lambda p: p[1] - .054*p[2], reverse=True)
for path in ('central-buffers.json', 'public/central-buffers.json'):
    Path(path).write_text(json.dumps(nodes) + '\n')
