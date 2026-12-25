"""Pack the drivable streets of OpenStreetMap, with their lanes, for bake-traffic.js.

python3 bake-lanes.py roads.json    (Overpass, [out:json], `out geom`, see QUERY)

Junctions keep their OSM node identity. Lane counts, turn arrows and the place
of the lanes beside the mapped line come from the tags. Nothing is guessed here:
a street without a lane count says 0 and the baker decides.
© OpenStreetMap contributors, ODbL.
"""

import json
import math
import re
import sys
from pathlib import Path

QUERY = """[out:json];(way[highway~"^((motorway|trunk|primary|secondary|tertiary)(_link)?|unclassified|residential)$"](BBOX);
node[highway=traffic_signals](BBOX););out geom qt;"""
ROOT = Path(__file__).parent
grid = json.loads((ROOT / "domain/grid.json").read_text())
half = 2 ** grid["zoom"] / 2
classes = ["minor", "tertiary", "secondary", "primary", "trunk", "motorway"]


def project(lat, lon):
    x = (lon / 180 * half + half - grid["originX"]) * grid["tileSize"]
    z = (half * (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) - grid["originZ"]) * grid["tileSize"]
    return round(x * 10), round(z * 10)


def number(text):
    found = re.match(r"\d+", text or "")
    return int(found[0]) if found else 0


def for_cars(tags, side, count):
    """Which of these lanes a private car may use, from left to right."""
    lanes = tags.get(f"psv:lanes{side}") or tags.get(f"bus:lanes{side}")
    marks = lanes.split("|") if lanes else []
    if len(marks) == count:
        return "".join("0" if mark == "designated" else "1" for mark in marks)
    buses = number(tags.get(f"lanes:psv{side}") or tags.get(f"lanes:bus{side}"))
    # Without a list, the lane of the buses is the one at the kerb.
    return "1" * (count - buses) + "0" * buses if 0 < buses < count else ""


def main(source):
    streets, lights = [], []
    for item in json.loads(Path(source).read_text())["elements"]:
        tags = item.get("tags", {})
        if item["type"] == "node":
            lights.append([item["id"], *project(item["lat"], item["lon"])])
            continue
        if tags.get("access") in ("no", "private") or tags.get("motor_vehicle") in ("no", "private", "destination"):
            continue
        if tags.get("area") == "yes" or tags.get("surface") == "unpaved":
            continue
        kind = tags["highway"].removesuffix("_link")
        link = tags["highway"].endswith("_link")
        points = [project(p["lat"], p["lon"]) for p in item["geometry"]]
        nodes = item["nodes"]
        way = tags.get("oneway", "yes" if tags.get("junction") == "roundabout" or kind == "motorway" else "no")
        if way == "-1":
            points.reverse()
            nodes = nodes[::-1]
        one = way in ("yes", "1", "-1", "true")
        lanes = number(tags.get("lanes"))
        if one:
            there, back = lanes, 0
        else:
            there, back = number(tags.get("lanes:forward")), number(tags.get("lanes:backward"))
            if lanes and not (there and back):
                there = there or (lanes - back if back else (lanes + 1) // 2)
                back = max(0, lanes - there)
        street = {"class": classes.index(kind) if kind in classes else 0, "nodes": nodes, "xz": [v for p in points for v in p]}
        if one:
            street["one"] = 1
        if there or back:
            street["lanes"] = [there, back]
        level = "tunnel" if tags.get("tunnel", "no") != "no" else "bridge" if tags.get("bridge", "no") != "no" else None
        if level:
            street[level] = 1
        if link:
            street["link"] = 1
        if way != "-1" and tags.get("placement") and re.fullmatch(r"(left_of|right_of|middle_of):\d", tags["placement"]):
            street["place"] = tags["placement"]
        turns = [tags.get("turn:lanes" + side) or "" for side in ((":forward", ":backward") if not one else ("",))]
        if any(turns):
            street["turns"] = turns
        cars = [for_cars(tags, side, count) for side, count in zip(("",) if one else (":forward", ":backward"), (there, back))]
        if any(cars):
            street["cars"] = cars
        streets.append(street)
    streets.sort(key=lambda s: (s["xz"][0], s["xz"][1], s["nodes"][0], s["nodes"][-1]))
    # Node numbers only have to agree with each other.
    order = {}
    for street in streets:
        street["nodes"] = [order.setdefault(n, len(order)) for n in street["nodes"]]
    lights = sorted([order[n], x, z] for n, x, z in lights if n in order)
    out = ROOT / "street-lanes.json"
    rows = ",\n".join(json.dumps(s, separators=(",", ":")) for s in streets)
    out.write_text('{"source":"© OpenStreetMap contributors, ODbL","classes":%s,"lights":%s,"streets":[\n%s\n]}\n' % (json.dumps(classes), json.dumps(lights, separators=(",", ":")), rows))
    print(len(streets), "streets", len(lights), "lights", out.stat().st_size, "bytes")


main(sys.argv[1])
