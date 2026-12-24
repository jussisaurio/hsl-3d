# /// script
# requires-python = ">=3.10"
# dependencies = ["osmium>=4.0", "pillow", "numpy", "scipy"]
# ///
"""uv run bake-shore.py /path/to/hsl.osm.pbf

Shorelines outside the surveyed quays of bake-harbor.py, for shore-meshes.js.
Each run follows the coast with the sea on its right and says, for every
station, how far the bank may reach inland before it meets a path, a building,
the end of the mapped rock or the opposite shore. Lengths are decimetres.
"""
import json
import math
import re
import sys
import numpy as np
import osmium as osm
from PIL import Image, ImageDraw
from scipy import ndimage

import scene_grid as geo

W, N, E, S = -2650, -2250, 3950, 4350
ROCK, WALL, RUBBLE = 0, 1, 2
quays = re.search(r"QUAYS = \{(.*?)\}", open("bake-harbor.py").read(), re.S)[1]
QUAYS = {int(n) for n in re.findall(r"\d+", quays)} | {117426265}


def project(n):
    return tuple(geo.project(n.lat, n.lon))


def near(points, pad=0):
    return any(W - pad < x < E + pad and N - pad < z < S + pad for x, z in points)


class Mask:
    def __init__(self):
        self.image = Image.new("L", (E - W, S - N))
        self.pen = ImageDraw.Draw(self.image)

    def area(self, points, value=1):
        if len(points) > 2:
            self.pen.polygon([(x - W, z - N) for x, z in points], fill=value)

    def line(self, points, width):
        self.pen.line([(x - W, z - N) for x, z in points], fill=1, width=max(1, round(width)))

    def array(self):
        return np.asarray(self.image)


roads = {"footway": 3, "path": 2, "cycleway": 4, "steps": 3, "track": 3, "pedestrian": 5,
         "service": 5, "residential": 9, "unclassified": 9, "tertiary": 10, "secondary": 12, "primary": 14}
rock, busy, built = Mask(), Mask(), Mask()
coast, walls, moles, marks, cranes, beach = [], [], [], [], [], []
for f in osm.FileProcessor(sys.argv[1]).with_locations("sparse_mem_array"):
    t = f.tags
    if f.is_node():
        sea, crane = t.get("seamark:type", ""), t.get("man_made") == "crane"
        if not (sea or crane):
            continue
        x, z = project(f.location)
        if not near([(x, z)]):
            continue
        if crane and t.get("crane:type") == "portal_crane":
            cranes.append((x, z))
        elif sea.startswith(("buoy_", "beacon_")):
            kind = sea.split("_", 1)[1]
            about = t.get(f"seamark:{sea}:category", "")
            colour = t.get(f"seamark:{sea}:colour", "")
            # Region A: red to port, green to starboard. Cardinals by quarter.
            code = {"lateral": 1 if "starboard" in about or colour == "green" else 0,
                    "cardinal": {"north": 2, "east": 3, "south": 4, "west": 5}.get(about, 2),
                    }.get(kind, 6)
            marks.append((x, z, code, int(sea.startswith("beacon_")), int(any(k.k.startswith("seamark:light") for k in t))))
        continue
    if not f.is_way():
        continue
    natural, made, barrier = t.get("natural"), t.get("man_made"), t.get("barrier")
    road, building = t.get("highway"), t.get("building")
    if not (natural or made or barrier or road or building):
        continue
    try:
        p = [project(n) for n in f.nodes]
    except osm.InvalidLocationError:
        continue
    if len(p) < 2 or not near(p):
        continue
    if natural == "coastline":
        coast.append((f.id, p))
    elif natural == "bare_rock":
        rock.area(p)
    elif natural == "cliff":
        rock.line(p, 5)
    elif natural in ("beach", "shingle"):
        beach.append(p)
    elif made == "breakwater":
        moles.append(p)
    elif barrier in ("retaining_wall", "city_wall"):
        walls.append(p)
    if building:
        built.area(p)
    elif road in roads and t.get("bridge") != "yes" and t.get("tunnel") != "yes":
        busy.line(p, roads[road] + 1)

# Join the coastline across way boundaries, keeping the surveyed quays apart.
starts = {}
for i, p in coast:
    starts[p[0]] = (i, p)
chains, used = [], set()
ends = {p[-1] for _, p in coast}
for i, p in sorted(coast, key=lambda c: c[1][0] in ends):
    if i in used:
        continue
    used.add(i)
    line, tags = list(p), [i in QUAYS] * (len(p) - 1)
    while line[-1] in starts and starts[line[-1]][0] not in used:
        j, q = starts[line[-1]]
        used.add(j)
        line += q[1:]
        tags += [j in QUAYS] * (len(q) - 1)
    chains.append((line, tags))

# Which side of the coast is land, from the coast itself.
seeds = np.zeros((S - N, E - W), np.int8)
edge = Mask()
for line, _ in chains:
    edge.line(line, 1)
barrier = edge.array() > 0
labels, count = ndimage.label(~barrier)
votes = np.zeros((count + 1, 2), np.int64)
for line, _ in chains:
    for a, b in zip(line, line[1:]):
        d = math.dist(a, b)
        if d < 3:
            continue
        x, z = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
        nx, nz = (b[1] - a[1]) / d, -(b[0] - a[0]) / d
        for side, s in ((0, 2.5), (1, -2.5)):
            i, j = int(x + nx * s - W), int(z + nz * s - N)
            if 0 <= i < E - W and 0 <= j < S - N:
                votes[labels[j, i], side] += 1
land = (votes[:, 0] > votes[:, 1])[labels]
land[barrier] = True
inside = ndimage.distance_transform_edt(land)
islands, count = ndimage.label(land)
sizes = np.bincount(islands.ravel())
houses = built.array() > 0
lived = np.bincount(islands.ravel(), weights=houses.ravel(), minlength=count + 1)
stone, taken = rock.array() > 0, (busy.array() > 0) | houses
stone_near = ndimage.binary_dilation(stone, iterations=4)
sand = Mask()
for p in beach:
    sand.area(p)
    sand.line(p, 4)
sandy = ndimage.binary_dilation(sand.array() > 0, iterations=2)
propped = Mask()
for p in walls:
    propped.line(p, 8)
propped = propped.array() > 0


def at(mask, x, z, default=0):
    i, j = int(x - W), int(z - N)
    return mask[j, i] if 0 <= i < E - W and 0 <= j < S - N else default


def thin(p, tolerance):
    if len(p) < 3:
        return p
    a, b = p[0], p[-1]
    d = math.dist(a, b)
    best, k = 0, 0
    for i in range(1, len(p) - 1):
        q = p[i]
        off = abs((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) / d if d > .01 else math.dist(a, q)
        if off > best:
            best, k = off, i
    if best < tolerance:
        return [a, b]
    return thin(p[:k + 1], tolerance)[:-1] + thin(p[k:], tolerance)


def stations(line, step):
    out = [line[0]]
    for a, b in zip(line, line[1:]):
        n = max(1, math.ceil(math.dist(a, b) / step))
        out += [(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n) for i in range(1, n + 1)]
    return out


sys.setrecursionlimit(20000)
runs = []


def emit(kind, island, p):
    closed = math.dist(p[0], p[-1]) < .05
    if closed:
        p = p[:-1]
    if len(p) < (3 if closed else 2):
        return
    depth = []
    for i, (x, z) in enumerate(p):
        a = p[i - 1] if i or closed else p[i]
        b = p[(i + 1) % len(p)] if i < len(p) - 1 or closed else p[i]
        d = math.dist(a, b) or 1
        nx, nz = (b[1] - a[1]) / d, -(b[0] - a[0]) / d
        reach, s = {ROCK: 40 if island else 16, WALL: 1, RUBBLE: 30 if island else 3.5}[kind], 1.
        while s < reach:
            u, v = x + nx * s, z + nz * s
            deep = at(inside, u, v)
            if not at(land, u, v) or deep < s * .9 - 1.2:
                break
            if s > 1.5 and not island and at(taken, u, v):
                s -= 1.2
                break
            if kind == ROCK and not island and s > 5 and not at(stone, u, v):
                break
            s += .5
        depth.append(max(.8, min(s, reach)))
    # A bank does not change its width from one step to the next.
    n = len(depth)
    calm = [min(depth[j % n] if closed else depth[max(0, min(n - 1, j))] for j in (i - 1, i, i + 1)) * .5 + depth[i] * .5 for i in range(n)]
    flat, last = [], (0, 0)
    for x, z in p:
        q = (round(x * 10), round(z * 10))
        flat += [q[0] - last[0], q[1] - last[1]]
        last = q
    runs.append([kind, int(island), int(closed), flat, [round(d * 10) for d in calm]])


for line, quay in chains:
    x, z = line[0]
    mid = line[len(line) // 2]
    # The component of the land just inside the shore.
    best = 0
    for a, b in zip(line, line[1:]):
        d = math.dist(a, b)
        if d < 2:
            continue
        i = at(islands, (a[0] + b[0]) / 2 + (b[1] - a[1]) / d * 1.5, (a[1] + b[1]) / 2 - (b[0] - a[0]) / d * 1.5)
        if i:
            best = i
            break
    small = line[0] == line[-1] and best and sizes[best] < 16000 and lived[best] < 30
    kinds = []
    for i, (a, b) in enumerate(zip(line, line[1:])):
        x, z = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
        d = math.dist(a, b)
        if quay[i] or not near([(x, z)]):
            kinds.append(None)
        elif small or at(stone_near, x, z):
            kinds.append(ROCK)
        elif at(sandy, x, z):
            kinds.append(None)
        elif d > 24 or at(propped, x, z):
            kinds.append(WALL)
        else:
            kinds.append(RUBBLE)
    # Short scraps join their neighbours, so the bank does not flicker.
    length = [math.dist(a, b) for a, b in zip(line, line[1:])]
    for scrap in (12, 30):
        i = 0
        while i < len(kinds):
            j = i
            while j < len(kinds) and kinds[j] == kinds[i]:
                j += 1
            if sum(length[i:j]) < scrap and kinds[i] is not None:
                other = kinds[i - 1] if i else kinds[j] if j < len(kinds) else None
                if other is not None:
                    kinds[i:j] = [other] * (j - i)
            i = j
    i = 0
    while i < len(kinds):
        j = i
        while j < len(kinds) and kinds[j] == kinds[i]:
            j += 1
        if kinds[i] is not None:
            part = line[i:j + 1]
            if small:
                k = len(part) // 2
                part = thin(part[:k + 1], .3)[:-1] + thin(part[k:], .3)
                emit(ROCK, True, stations(part, 2.6))
            elif kinds[i] == WALL:
                emit(WALL, False, thin(part, .15))
            else:
                closed = part[0] == part[-1]
                k = len(part) // 2
                part = thin(part[:k + 1], .5)[:-1] + thin(part[k:], .5) if closed else thin(part, .5)
                emit(kinds[i], False, stations(part, 3.2))
        i = j
short = lambda p: [round(v * 10) for q in p for v in q]
fort = [short(p) for p in walls if any(1700 < x < 3150 and 2500 < z < 4200 for x, z in p)]
data = {
    "runs": runs,
    "moles": [short(stations(thin(p, .4), 3)) for p in moles],
    "fort": fort,
    "marks": [[round(x * 10), round(z * 10), *rest] for x, z, *rest in marks],
    "cranes": [short([c]) for c in cranes],
}
with open("public/shore.json", "w") as f:
    json.dump(data, f, separators=(",", ":"))
for kind in (ROCK, WALL, RUBBLE):
    these = [r for r in runs if r[0] == kind]
    print(kind, len(these), "runs", sum(len(r[4]) for r in these), "stations", "islands", sum(r[1] for r in these))
print(len(data["moles"]), "moles", len(fort), "fortress walls", len(marks), "marks", len(cranes), "cranes")
