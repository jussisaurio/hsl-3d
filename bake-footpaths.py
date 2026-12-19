# /// script
# requires-python = ">=3.10"
# dependencies = ["osmium>=4.0"]
# ///
"""uv run bake-footpaths.py /path/to/hsl.osm.pbf

Keep OSM node identity even when two distinct points round to the same
coordinate. Duplicate boundary links to allow a short walk across tiles.
"""
from pathlib import Path
import math
import json
import gzip
import struct
import sys
import osmium as osm

size = 2432
margin = 300
tiles = {}
for x, z, *_ in json.loads(Path("public/stops.json").read_text()):
    tiles[math.floor(x/size), math.floor(z/size)] = ({}, bytearray(), bytearray())
types = ("pedestrian", "footway", "path", "living_street", "steps", "cycleway", "platform")
allowed = ("yes", "designated", "permissive", "official")


def accessible(t):
    return t.get("foot", t.get("access", "yes")) in allowed


def point(n):
    return (
        n.ref,
        ((n.lon / 360) * 16384 + 8192 - 9327) * 1216,
        (8192 * (1 - math.asinh(math.tan(math.radians(n.lat))) / math.pi) - 4742) * 1216,
    )


blocked = set()
crossings = set()
for n in osm.FileProcessor(sys.argv[1], osm.osm.NODE).with_filter(
    osm.filter.KeyFilter("barrier", "access", "foot", "highway")
):
    t = n.tags
    if not accessible(t) or t.get("barrier", "") not in ("", "bollard", "kerb", "cycle_barrier", "entrance"):
        blocked.add(n.id)
    if t.get("highway") == "crossing":
        crossings.add(n.id)


def link(a, b, flags):
    _, x, z = a
    _, u, v = b
    if math.hypot(u-x, v-z) > margin:
        return
    for i in range(math.floor((max(x,u)-margin)/size),math.floor((min(x,u)+margin)/size)+1):
        for j in range(math.floor((max(z,v)-margin)/size),math.floor((min(z,v)+margin)/size)+1):
            if (i,j) not in tiles:
                continue
            ids, nodes, edges = tiles[i,j]
            for ref, px, pz in (a,b):
                if ref not in ids:
                    ids[ref] = len(ids)
                    nodes.extend(struct.pack("<hh",round((px-i*size)*10), round((pz-j*size)*10)))
            edges.extend(struct.pack("<HHB",ids[a[0]],ids[b[0]],flags))


# A short estimated walk inside pedestrian area 457948795 at Kauppatori.
# Connect the terminal footway to the through path across the square.
market = {7840043432: None, 8341108996: None}
for w in osm.FileProcessor(sys.argv[1]).with_locations("sparse_mem_array").with_filter(
    osm.filter.TagFilter(*(("highway", k) for k in types))
):
    if not w.is_way():
        continue
    t = w.tags
    if not accessible(t) or any(t.get(k,"no") != "no" for k in ("tunnel","bridge","indoor","area","construction")):
        continue
    if t.get("layer","0") != "0" or t.get("level","0") != "0":
        continue
    kind = t.get("highway")
    if kind == "platform" and (w.is_closed() or t.get("public_transport") != "platform" or t.get("railway")):
        continue
    if kind == "cycleway" and t.get("foot") not in allowed:
        continue
    flag = 2 if kind == "steps" else int(t.get("footway") == "crossing" or t.get("cycleway") == "crossing")
    prev = None
    for n in w.nodes:
        current = point(n) if n.location.valid() and n.ref not in blocked else None
        if current and n.ref in market:
            market[n.ref] = current
        if prev and current:
            crossing = prev[0] in crossings or current[0] in crossings
            link(prev, current, flag | int(crossing))
        prev = current

if all(market.values()):
    a, b = market.values()
    if math.hypot(a[1]-b[1], a[2]-b[2]) < 20:
        link(a, b, 4)
        # Alternate aisle through open shelter 93640909. The padded wall
        # grid of the ticket office clips the mapped centreline. Use
        # estimated links and keep the original centreline for routing.
        gate = (-1, 923.7, 777.1)
        aisle = (-2, 923.7, 762.0)
        link(gate, aisle, 4)
        link(aisle, a, 4)

out = Path("footpaths")
out.mkdir(exist_ok=True)
sizes = []
for (i,j),(ids,nodes,edges) in tiles.items():
    if not ids:
        continue
    blob = gzip.compress(struct.pack("<I",len(ids)) + nodes + edges, compresslevel=9, mtime=0)
    (out / f"{i}_{j}.pack").write_bytes(blob)
    sizes.append(len(blob))
print(len(sizes),"tiles",sum(sizes),"bytes",max(sizes),"largest", max(len(t[0]) for t in tiles.values()),"max nodes")
