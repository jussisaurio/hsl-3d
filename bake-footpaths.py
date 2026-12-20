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

from scene_grid import project, tile_size

domain = Path(__file__).parent / "domain"
layout = json.loads((domain / "footpaths.json").read_text())
gates = {g["osm"]: g for g in json.loads((domain / "landings.json").read_text())["gates"]}
size = layout["tilesPerSheet"] * tile_size
margin = layout["overlapMetres"]
scale = layout["unitsPerMetre"]
bits = layout["flags"]
if (size + margin) * scale > 32767:
    raise ValueError("Footpath sheet exceeds signed 16-bit local coordinates")
tiles = {}
for x, z, *_ in json.loads(Path("public/stops.json").read_text()):
    tiles[math.floor(x/size), math.floor(z/size)] = ({}, bytearray(), bytearray())
types = ("pedestrian", "footway", "path", "living_street", "steps", "cycleway", "platform")
allowed = ("yes", "designated", "permissive", "official")


def accessible(t):
    return t.get("foot", t.get("access", "yes")) in allowed


def point(n):
    return n.ref, *project(n.lat, n.lon)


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
                    nodes.extend(struct.pack("<hh",round((px-i*size)*scale), round((pz-j*size)*scale)))
            edges.extend(struct.pack("<HHB",ids[a[0]],ids[b[0]],flags))


# Match OSM node identities, including where two nodes quantize to one point.
anchors = {link[k]: None for link in layout["terminalLinks"] for k in ("fromNode","toNode")}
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
    flag = 0
    if kind == "steps":
        flag = bits["stairs"]
    elif t.get("footway") == "crossing" or t.get("cycleway") == "crossing":
        flag = bits["crossing"]
    prev = None
    for n in w.nodes:
        current = point(n) if n.location.valid() and n.ref not in blocked else None
        if current and n.ref in anchors:
            anchors[n.ref] = current
        if prev and current:
            crossing = prev[0] in crossings or current[0] in crossings
            link(prev, current, flag | (bits["crossing"] if crossing else 0))
        prev = current

# The padded building grid can clip a mapped centreline under an open
# shelter. Keep the centreline and add a surveyed aisle as an estimated link.
synthetic = -1
for patch in layout["terminalLinks"]:
    a = anchors[patch["fromNode"]]
    b = anchors[patch["toNode"]]
    gate = gates[patch["gate"]]
    if not a or not b or math.dist(a[1:], b[1:]) >= patch["maxSpanMetres"]:
        continue
    link(a, b, bits["estimated"])
    previous = (synthetic, gate["x"], gate["z"])
    synthetic -= 1
    for x, z in patch["via"]:
        point_on_path = (synthetic, x, z)
        synthetic -= 1
        link(previous, point_on_path, bits["estimated"])
        previous = point_on_path
    link(previous, a, bits["estimated"])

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
