# /// script
# requires-python = ">=3.10"
# dependencies = ["osmium>=4.0"]
# ///
"""uv run bake-stops.py [path-to-hsl.osm.pbf]

Regenerate the street furniture from HSL's Digitransit feed and HSL's OSM
extract. Source details and licences are recorded in STOPS.md.
"""

from pathlib import Path
import math
import json
import sys
import subprocess
import tempfile
import urllib.request
from collections import defaultdict, Counter
import osmium as osm

PBF = "https://karttapalvelu.storage.hsldev.com/hsl.osm/hsl.osm.pbf"
DIGI = "https://api.digitransit.fi/routing/v2/hsl/gtfs/v1"
query = "{stops{code name lat lon vehicleMode routes{shortName}}}"


def project(lon, lat):
    return (
        ((lon / 360) * 16384 + 8192 - 9327) * 1216,
        (8192 * (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) - 4742) * 1216,
    )


def services():
    # Keep the subscription key in the server-side build environment.
    request = """
        fetch(process.argv[1], {method:'POST',
          headers:{'Content-Type':'application/json','digitransit-subscription-key':process.env.DIGITRANSIT_KEY},
          body:JSON.stringify({query:process.argv[2]})
        }).then(res=>res.json()).then(data=>console.log(JSON.stringify(data.data.stops)))
    """
    raw = subprocess.check_output(
        ["node", "--env-file=.env.local", "-e", request, DIGI, query]
    )
    return {
        s["code"]: s
        for s in json.loads(raw)
        if s["code"] and s["routes"] and s["vehicleMode"] in ("BUS", "TRAM")
    }


def cell(x, z):
    return math.floor(x / 32), math.floor(z / 32)


def dot(a, b):
    return a[0] * b[0] + a[1] * b[1]


def minus(a, b):
    return a[0] - b[0], a[1] - b[1]


def move(a, b, s):
    return a[0] + b[0] * s, a[1] + b[1] * s


def normal(u):
    return -u[1], u[0]


def segment(a, b):
    d = math.dist(a, b)
    if d < 0.05:
        return
    return a, ((b[0] - a[0]) / d, (b[1] - a[1]) / d), d


def nearest(p, line):
    a, u, d = line
    return move(a, u, min(d, max(0, dot(minus(p, a), u))))


def extract(path, stops):
    # Keep only road sections close to serviced platforms.
    platforms = {}
    dependencies = defaultdict(list)
    shelters = defaultdict(list)
    widths = {
        "busway": 2.8,
        "service": 2,
        "primary": 6,
        "secondary": 5,
        "tertiary": 4.5,
        "residential": 3.5,
        "unclassified": 3.5,
        "trunk": 6.5,
        "motorway": 7,
        "living_street": 3,
    }
    query = osm.filter.TagFilter(
        ("highway", "bus_stop"),
        ("highway", "construction"),
        ("public_transport", "platform"),
        ("shelter_type", "public_transport"),
        ("railway", "tram"),
        ("railway", "light_rail"),
        *(("highway", k) for k in widths),
    )
    process = (
        osm.FileProcessor(str(path))
        .with_locations("sparse_mem_array")
        .with_filter(query)
    )
    for way in process:
        tags = way.tags
        if way.is_node():
            key = tags.get("ref")
            if key not in stops:
                continue
            p = project(way.location.lon, way.location.lat)
            if not (-23 * 1216 < p[0] < 17 * 1216 and -22 * 1216 < p[1] < 10 * 1216):
                continue
            stop = stops[key]
            if math.dist(p, project(stop["lon"], stop["lat"])) > 60:
                continue
            if tags.get("tunnel") == "yes" or tags.get("level", "0").startswith("-"):
                continue
            platforms[key] = (p, dict(tags))
            a, b = cell(*p)
            for x in range(a - 1, a + 2):
                for z in range(b - 1, b + 2):
                    dependencies[x, z]
            continue
        if not way.is_way() or tags.get("tunnel") == "yes":
            continue
        rail = tags.get("railway") in ("tram", "light_rail")
        width = 1.55 if rail else widths.get(tags.get("highway"))
        # Construction centre lines are geometry, not evidence that a
        # road is open. Only use them near a separately confirmed platform.
        if tags.get("highway") == "construction":
            width = widths.get(tags.get("construction"))
        shelter = tags.get("shelter_type") == "public_transport"
        if not width and not shelter:
            continue
        points = [project(v.lon, v.lat) for v in way.nodes if v.location.valid()]
        if shelter:
            # One candidate per footprint, not one for each edge of its roof.
            edges = [segment(a, b) for a, b in zip(points, points[1:])]
            longest = max(filter(None, edges), key=lambda l: l[2], default=None)
            if longest and 2.2 < longest[2] < 12:
                corners = points[:-1] if points[0] == points[-1] else points
                mid = tuple(sum(values) / len(corners) for values in zip(*corners))
                shelters[cell(*mid)].append((mid, longest[1]))
            continue
        for a, b in zip(points, points[1:]):
            line = segment(a, b)
            if not line:
                continue
            i, j = cell(*a)
            k, l = cell(*b)
            for u in range(min(i, k), max(i, k) + 1):
                for v in range(min(j, l), max(j, l) + 1):
                    if (u, v) in dependencies:
                        dependencies[u, v].append((line, rail, width))
    return platforms, dependencies, shelters


def nearby(index, p):
    i, j = cell(*p)
    return [
        r
        for x in range(i - 1, i + 2)
        for z in range(j - 1, j + 2)
        for r in index.get((x, z), [])
    ]


def bake(stops, platforms, roads, roofs):
    outputs = []
    flags = Counter()
    occupied = defaultdict(list)
    for code, (platform, tags) in sorted(platforms.items()):
        stop = stops[code]
        tram = stop["vehicleMode"] == "TRAM"
        adjacent = nearby(roads, platform)
        candidates = [
            (math.dist(platform, nearest(platform, line)), line, width)
            for line, rail, width in adjacent
            if rail == tram
        ]
        if not candidates:
            continue
        distance, lane, width = min(candidates)
        if distance > 18:
            continue
        forward = lane[1]
        if dot(minus(platform, nearest(platform, lane)), normal(forward)) < 0:
            forward = (-forward[0], -forward[1])
        out = normal(forward)
        # GTFS stops may mark the vehicle centre. Use the matched platform
        # and move toward the pavement only when the rendered roadway overlaps.
        shift = max(0, (2.25 if tram else width + 0.45) - distance)
        if shift > 3.5:
            continue
        sign = move(platform, out, shift)

        def clear(p, extra=0):
            return all(
                math.dist(p, nearest(p, line)) > extra + (1.92 if rail else 1.77)
                for line, rail, _ in adjacent
            )

        # A temporary platform can border both a roadway and tram tracks.
        # Try a small lateral adjustment, keeping the road and rail margins.
        if not tram and not clear(sign) and any(rail for _, rail, _ in adjacent):
            for delta in (0.5, -0.5, 1, -1):
                candidate = move(sign, out, delta)
                if (abs(shift + delta) <= 3.5
                        and math.dist(candidate, nearest(candidate, lane)) >= width + 0.45
                        and clear(candidate, 0.1)):
                    sign = candidate
                    break
        if not clear(sign) or any(
            math.dist(sign, other) < 1.9 for other in nearby(occupied, sign)
        ):
            continue
        occupied[cell(*sign)].append(sign)
        furnishings = int(tram)
        center = None
        if tags.get("shelter") == "yes":
            explicit = sorted(
                (math.dist(pos, sign), pos)
                for pos, u in nearby(roofs, sign)
                if abs(dot(u, forward)) > 0.91 and abs(dot(minus(pos, sign), out)) < 2.1
            )
            placements = [p for d, p in explicit if d < 12 and d > 2.45]
            placements += [
                move(move(sign, forward, f), out, s)
                for s in (0.44, 0.05, 0.92)
                for f in (-2.85, 2.85)
            ]
            for p in placements:
                if any(math.dist(p, q) < 2.33 for q in nearby(occupied, p)):
                    continue
                if not all(clear(move(p, forward, x), 0.69) for x in (-1.96, 0, 1.96)):
                    continue
                center = p
                occupied[cell(*p)].append(p)
                furnishings |= 2
                if tags.get("bench") == "yes":
                    furnishings |= 4
                if tags.get("departures_board") == "realtime":
                    furnishings |= 8
                if explicit and p == explicit[0][1]:
                    flags["matched roof"] += 1
                break
        if tags.get("bin") == "yes" or tags.get("waste_basket") == "yes":
            furnishings |= 16
        name = stop["name"]
        lines = sorted(
            {r["shortName"] for r in stop["routes"] if r["shortName"]},
            key=lambda k: (len(k), k),
        )
        row = [
            round(sign[0], 2),
            round(sign[1], 2),
            round(math.atan2(forward[1], forward[0]), 4),
            furnishings,
            code,
            name,
            " ".join(lines),
        ]
        if center:
            row.extend([round(center[0], 2), round(center[1], 2)])
        outputs.append(row)
        flags["tram" if tram else "bus"] += 1
        for bit, label in [(2, "shelter"), (4, "bench"), (8, "display"), (16, "bin")]:
            if furnishings & bit:
                flags[label] += 1
    print(len(outputs), "stops", dict(flags))
    Path("public/stops.json").write_text(
        json.dumps(outputs, ensure_ascii=False, separators=(",", ":"))
    )


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as tmp:
        if len(sys.argv) > 1:
            source = Path(sys.argv[1])
        else:
            source = Path(tmp) / "hsl.osm.pbf"
            urllib.request.urlretrieve(PBF, source)
        stops = services()
        bake(stops, *extract(source, stops))
