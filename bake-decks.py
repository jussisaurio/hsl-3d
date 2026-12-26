# /// script
# requires-python = ">=3.10"
# dependencies = ["laspy[lazrs]", "mapbox-vector-tile", "numpy", "pyproj", "shapely"]
# ///
"""Bake the decks of the bridges into public/decks.json.

uv run bake-decks.py survey <cache>   measure the decks that deck-survey.json lacks in the laser scans, about 2 GB
uv run bake-decks.py ground           lower the terrain where a street below a deck has no headroom, into terrain-cuts.json
uv run bake-decks.py                  build public/decks.json from the survey, deck-facts.json and the bundled tiles

The outlines are the man_made=bridge areas of the vector tiles. See DECKS.md.
"""
import gzip
import json
import math
from pathlib import Path
import subprocess
import sys

import mapbox_vector_tile
import numpy as np
import shapely
from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import linemerge, unary_union
from shapely.validation import make_valid

import scene_grid as geo
from terrain_file import lower, read_terrain, write_terrain

ROOT = Path(__file__).parent
KNOWN = json.loads((ROOT / "deck-facts.json").read_text())
# Those on land follow a common pattern: beams whose depth and supports are estimated.
FACTS = KNOWN["bridges"] + [{"structure": "beam", "finish": "concrete", "land": True, **f} for f in KNOWN["land"]]
widths = {"motorway": 14, "trunk": 13, "primary": 12, "secondary": 10, "tertiary": 9, "minor": 7, "service": 4}
SURVEY = ROOT / "deck-survey.json"
CUTS = ROOT / "terrain-cuts.json"
# Room that a street needs below a deck, and that a train needs to its wire.
headroom = {"path": 2.7, "transit": 5.6, "rail": 5.9}
# The thinnest deck on land.
thin = 0.6


def layer(name):
    for path in sorted((ROOT / "public/tiles").glob("*.pbf")):
        x, z = geo.tile_origin(path.stem)
        tile = mapbox_vector_tile.decode(path.read_bytes(), default_options={"y_coord_down": True}).get(name)
        for f in tile["features"] if tile else []:
            k = geo.tile_size / tile["extent"]
            shape = shapely.transform(shapely.geometry.shape(f["geometry"]), lambda a: a * k + (x, z))
            yield f["properties"], shape, box(x, z, x + geo.tile_size, z + geo.tile_size)


WAYS = [(p, s.intersection(tile)) for p, s, tile in layer("transportation") if "Line" in s.geom_type]


def areas(shapes, pad):
    return unary_union([make_valid(s).buffer(pad) for s in shapes])


def cross(outline, p, n):
    """The part of the deck under a line across it, as signed distances from p."""
    hit = outline.intersection(LineString([p - 70 * n, p + 70 * n]))
    best = None
    for part in getattr(hit, "geoms", [hit]):
        if part.length < 0.5:
            continue
        a, b = sorted(float((np.array(c) - p) @ n) for c in (part.coords[0], part.coords[-1]))
        gap = max(0, a, -b)
        if best is None or gap < best[0] or (gap == best[0] and b - a > best[2] - best[1]):
            best = (gap, a, b)
    return best and best[1:]


def heading(outline):
    """The direction of the ways on a deck. A short bridge can be wider than it is long."""
    total = np.zeros(2)
    for way, line in WAYS:
        if way.get("brunnel") != "bridge" or not line.intersects(outline):
            continue
        for part in getattr(cut := line.intersection(outline), "geoms", [cut]):
            if part.length > 2:
                e = np.array(part.coords[-1]) - np.array(part.coords[0])
                total += e if e @ total >= 0 else -e
    return total / np.hypot(*total)


def axis(outline):
    """Middle line of a deck, from cuts across the direction of its ways, refined three times."""
    corners = np.array(outline.minimum_rotated_rectangle.exterior.coords)
    edges = corners[1:] - corners[:-1]
    longest = np.argmax(np.abs(edges @ heading(outline)) / np.hypot(*edges.T))
    u, length = edges[longest] / np.hypot(*edges[longest]), np.hypot(*edges[longest])
    start = corners[longest] + (corners[longest - 1 if longest else 3] - corners[longest]) / 2
    line = np.array([start + u * t for t in np.linspace(-5, length + 5, 41)])
    for turn in range(4):
        tangent = np.gradient(line, axis=0)
        tangent /= np.hypot(*tangent.T)[:, None]
        found = []
        for p, (a, b) in zip(line, tangent):
            n = np.array([-b, a])
            cut = cross(outline, p, n)
            if cut:
                found.append((p + n * sum(cut) / 2, cut[1] - cut[0]))
        # A cut near an end can clip a corner, which would bend the line back on itself.
        usual = np.median([w for _, w in found])
        path = LineString([q for q, w in found if w > 0.8 * usual or len(found) < 6])
        points = np.array([path.interpolate(t, normalized=True).coords[0] for t in np.linspace(0, 1, 41)])
        line = points.copy()
        line[1:-1] = (points[:-2] + 2 * points[1:-1] + points[2:]) / 4
        first, last = line[0] - line[4], line[-1] - line[-5]
        if turn < 3:
            line = np.vstack([line[0] + first / 4, line, line[-1] + last / 4])
    # Smoothing draws the ends in. Run on to the edges of the outline.
    reach = [line[k] + 60 * (line[k] - line[j]) / np.hypot(*(line[k] - line[j])) for k, j in ((0, 6), (-1, -7))]
    path = LineString([reach[0], *line, reach[1]]).intersection(outline)
    return max(getattr(path, "geoms", [path]), key=lambda g: g.length)


def nodes(outline):
    path = axis(outline)
    count = max(2, round(path.length / (8 if path.length > 60 else 4)))
    at = np.linspace(0, path.length, count + 1)
    p = np.array([path.interpolate(t).coords[0] for t in at])
    u = np.gradient(p, axis=0)
    u /= np.hypot(*u.T)[:, None]
    return at, p, u


def crosses(way, line, outline):
    """Whether a way runs on the ground below a deck, and the parts that do."""
    if way.get("brunnel") or way.get("class") in ("ferry", "pier", "aerialway") or line.distance(outline) > 0:
        return []
    cut = line.intersection(outline)
    return [g for g in getattr(cut, "geoms", [cut]) if g.geom_type == "LineString" and g.length > 2]


def shape(fact, outline):
    """Stations, points, directions and both edges of a deck."""
    if not fact.get("land") or fact.get("long"):
        at, p, u = nodes(outline)
        cuts = [cross(outline, q, m) or (0, 0) for q, m in zip(p, np.c_[-u[:, 1], u[:, 0]])]
        # The last cut lies on the edge itself. Take the one before it.
        cuts[0], cuts[-1] = cuts[1], cuts[-2]
        return at, p, u, np.array([c[0] for c in cuts]), np.array([c[1] for c in cuts])
    carried = []
    for way, line in WAYS:
        if not line.intersects(outline) or "follow" in fact and way.get("class") not in fact["follow"].split():
            continue
        if way.get("class") != "rail" if fact.get("rail") else way.get("brunnel") != "bridge" or way.get("layer", 1) != fact.get("layer", way.get("layer", 1)):
            continue
        cut = line.intersection(outline)
        carried += [c for c in getattr(cut, "geoms", [cut]) if c.geom_type == "LineString" and c.length > 3]
    if "follow" in fact or "line" in fact:
        # A long or winding deck keeps to a given line or to the longest way of its kind.
        path = LineString(fact["line"]) if "line" in fact else unary_union(carried)
        path = max(linemerge(path).geoms if path.geom_type == "MultiLineString" and linemerge(path).geom_type != "LineString" else [linemerge(path) if path.geom_type == "MultiLineString" else path], key=lambda g: g.length)
        count = max(3, round(path.length / 8))
        at = np.linspace(0, path.length, count + 1)
        p = np.array([path.interpolate(t).coords[0] for t in at])
        for _ in range(2):
            p[1:-1] = (p[:-2] + 2 * p[1:-1] + p[2:]) / 4
        at = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]
        u = np.gradient(p, axis=0)
        u /= np.hypot(*u.T)[:, None]
        most = fact.get("within", 40)
        cuts = np.array([np.clip(cross(outline, q, m) or (-2, 2), -most, most) for q, m in zip(p, np.c_[-u[:, 1], u[:, 0]])])
        cuts[0], cuts[-1] = cuts[1], cuts[-2]
        return at, p, u, cuts[:, 0], cuts[:, 1]
    # A short deck is a rectangle along its traffic. It runs past an abutment that stands
    # askew, over ground that has the height of the deck anyway.
    total = np.zeros(2)
    for c in carried:
        e = np.array(c.coords[-1]) - np.array(c.coords[0])
        total += e if e @ total >= 0 else -e
    d = total / np.hypot(*total)
    n = np.array([-d[1], d[0]])
    corners = shapely.get_coordinates(outline)
    along, side = corners @ d, corners @ n
    length = np.ptp(along)
    count = max(3, round(length / (8 if length > 30 else 4)))
    at = np.linspace(0, length, count + 1)
    middle = (side.min() + side.max()) / 2
    p = np.array([(along.min() + t) * d + middle * n for t in at])
    # Corners that stick out, such as stairs, would widen all of it.
    cuts = [c for q in p[1:-1] if (c := cross(outline, q, n))]
    lo, hi = (np.full(count + 1, f([c[i] for c in cuts])) for i, f in ((0, min), (1, max)))
    return at, p, np.tile(d, (count + 1, 1)), lo, hi


def terrain(grid=None):
    if grid is None:
        grid = read_terrain() * 0.1
    west, north = -geo.bounds["west"] * geo.subdivisions, -geo.bounds["north"] * geo.subdivisions

    def height(x, z):
        gx, gz = x / geo.terrain_step + west, z / geo.terrain_step + north
        i, j = int(gx), int(gz)
        a, b, c, d = grid[j, i], grid[j, i + 1], grid[j + 1, i], grid[j + 1, i + 1]
        r, s = gx - i, gz - j
        return a + (b - a) * r + (c - a) * s if r + s <= 1 else d + (c - d) * (1 - r) + (b - d) * (1 - s)

    return height


def bridges():
    outlines = areas([s for p, s, _ in layer("transportation") if p.get("class") == "bridge" and "Polygon" in s.geom_type], 0.05)
    met = {}
    for fact in FACTS:
        if "ways" in fact:
            # A viaduct without a mapped outline. Take its carriageways and the gap between them.
            want = fact["ways"]
            lines = [s for p, s, tile in layer("transportation") if p.get("brunnel") == "bridge" and p.get("class") in want["class"].split() and p.get("layer") == want["layer"]]
            met[fact["name"]] = max(getattr(shape := unary_union([s.buffer(want["half"] + 8, cap_style="flat") for s in lines]).buffer(-8), "geoms", [shape]), key=lambda g: g.area)
            yield fact, met[fact["name"]]
            continue
        outline = min(outlines.geoms, key=lambda g: g.distance(Point(fact["at"])))
        if outline.distance(Point(fact["at"])) > 25:
            raise SystemExit(f"No outline near {fact['name']}")
        if "joins" in fact:
            # The rest of a bridge whose other part follows its carriageways.
            outline = max((outline - met[fact["joins"]]).geoms, key=lambda g: g.area) if (outline - met[fact["joins"]]).geom_type == "MultiPolygon" else outline - met[fact["joins"]]
        yield fact, outline


# --- survey ---

def survey(cache):
    import laspy
    from pyproj import Transformer
    west, north = geo.mercator_corner(0, 0)
    k = geo.tile_size / geo.mercator_span
    done = json.loads(SURVEY.read_text())["decks"]
    found = [(f, o) for f, o in bridges() if f["name"] not in done]
    kinds = {
        "nls2008": (3067, 10, 3000, "https://www.nic.funet.fi/index/geodata/mml/laserkeilaus/2008_latest/2008/L413/"),
        "city2021": (3879, 17, 500, "https://ptp.hel.fi/DataHandlers/Lidar_kaikki/Default.ashx?q="),
    }
    out = done
    for source, (epsg, code, sheet, base) in kinds.items():
        to = Transformer.from_crs(3857, epsg, always_xy=True)
        back = Transformer.from_crs(epsg, 3857, always_xy=True)
        # The newest bridges stand in neither scan. Take the ground at their ends.
        used = [(f, o if f["heights"] == source else shapely.MultiPoint(axis(o).coords[::len(axis(o).coords) - 1]))
                for f, o in found if f["heights"] == source or (source == "city2021" and f["heights"] in ("ends", "published"))]
        if not used:
            continue
        area = unary_union([o.buffer(35) for _, o in used])
        shapely.prepare(area)
        names = set()
        for _, outline in used:
            ring = shapely.transform(unary_union(outline.buffer(35)).segmentize(20),
                                     lambda a: np.c_[to.transform(west + a[:, 0] / k, north - a[:, 1] / k)])
            for e, n in shapely.get_coordinates(ring):
                if source == "city2021":
                    e, n = int(e // sheet), int(n // sheet)
                    names.add(f"{n // 2 % 1000}{e // 2 % 1000}" + "abcd"[n % 2 + 2 * (e % 2)])
                else:
                    # L4133 starts at 380/6666 km. Letters are squares of 6 km, digits of 3 km, both north before east.
                    e, n = int((e - 380000) // sheet), int((n - 6666000) // sheet)
                    names.add("L4133" + "ABCDEFGH"[e // 2 * 2 + n // 2] + str(1 + n % 2 + 2 * (e % 2)))
        clouds = []
        for name in sorted(names):
            crop = cache / f"{source}-{name}.npy"
            if not crop.exists():
                target = cache / f"{name}.laz"
                urls = [f"{base}{name}&y=2021"] if source == "city2021" else [f"{base}{part}/{name}.laz" for part in (1, 2)]
                if not target.exists() and not any(subprocess.run(["curl", "-fsSL", "--retry", "2", u, "-o", str(target)]).returncode == 0 for u in urls):
                    raise SystemExit(f"Cannot download {name}")
                las = laspy.read(target)
                x, y = back.transform(np.asarray(las.x), np.asarray(las.y))
                x, z = (x - west) * k, (north - y) * k
                kept = np.isin(np.asarray(las.classification), (2, code))
                kept[kept] = shapely.contains_xy(area, x[kept], z[kept])
                np.save(crop, np.c_[x[kept], z[kept], np.asarray(las.z)[kept], np.asarray(las.classification)[kept]])
                target.unlink()  # A city sheet can be 120 MB.
            clouds.append(np.load(crop))
        cloud = np.concatenate(clouds)
        for fact, outline in [(f, o) for f, o in found if f in [u[0] for u in used]]:
            out[fact["name"]] = measure(fact, outline, cloud, code)
            print(source, fact["name"], *out[fact["name"]]["ends"], "|", *out[fact["name"]]["heights"])
    SURVEY.write_text(json.dumps({"about": "Deck heights along each axis in N2000 metres, from the laser scans that deck-facts.json names. Null where the scan has no deck point. `below` lists points of the ways under a deck on land: x, z, the ground there and the room its traffic needs.", "decks": out}, ensure_ascii=False, indent=1) + "\n")


def measure(fact, outline, cloud, code):
    at, p, u, lo, hi = shape(fact, outline)
    west, north, east, south = outline.buffer(40).bounds
    cloud = cloud[(cloud[:, 0] > west) & (cloud[:, 0] < east) & (cloud[:, 1] > north) & (cloud[:, 1] < south)]
    deck, land = cloud[cloud[:, 3] == code], cloud[cloud[:, 3] == 2]
    deck = deck[shapely.contains_xy(outline.buffer(-0.6), deck[:, 0], deck[:, 1])]
    level = np.median(deck[:, 2]) if len(deck) else np.inf

    def reading(points, q, d, a, b):
        r = points[:, :2] - q
        side = r @ np.array([-d[1], d[0]])
        # Cars and rails lie above the surface, so the lower part of the points counts.
        z = points[(np.abs(r @ d) < 3) & (not fact.get("land") or (side > a) & (side < b)), 2]
        return round(float(np.percentile(z, 35)), 2) if len(z) > 5 else None
    rows = list(zip(p, u, lo, hi))
    heights = [reading(deck, *row) for row in rows]
    if fact.get("land"):
        # A reading far from its neighbours comes from the ground below or from a gantry.
        near = [[v for v in heights[max(0, i - 3):i + 4] if v is not None] for i in range(len(p))]
        heights = [v if v is None or abs(v - np.median(m)) < 1 else None for v, m in zip(heights, near)]
        # Beside a skewed abutment the road lies on the ground, at the height of the deck.
        beside = land[~shapely.contains_xy(outline, land[:, 0], land[:, 1])]
        for order in (range(1, len(p)), range(len(p) - 2, -1, -1)):
            for i in order:
                last = heights[i - 1 if order.step > 0 else i + 1]
                if heights[i] is None and last is not None:
                    heights[i] = reading(beside[np.abs(beside[:, 2] - last) < 0.6], *rows[i])
    ends = []
    for q, d in ((p[0], -u[0]), (p[-1], u[-1])):
        r = land[:, :2] - q
        along, side = r @ d, np.abs(r @ np.array([-d[1], d[0]]))
        z = land[(along > 0.5) & (along < 12) & (side < 6), 2]
        ends.append(round(float(np.median(z)), 2) if len(z) > 5 else None)
    out = {"heights": heights, "ends": ends}
    if fact.get("land"):
        out["below"] = []
        for way, part in lower_ways(fact, outline.buffer(4), at, p, u):
            for t in np.arange(1, part.length, 6):
                x, z = part.interpolate(t).coords[0]
                y = land[np.hypot(land[:, 0] - x, land[:, 1] - z) < 3.5, 2]
                if len(y) > 3 and (v := float(np.percentile(y, 25))) < level - 2:
                    out["below"].append([round(x, 1), round(z, 1), round(v, 1), headroom.get(way["class"], 4)])
    return out


def turn(fact, outline, at, p, u, h, ground):
    """How closely something must follow a deck to be on it: between the deck and what passes far below."""
    most = 0
    for way, line in WAYS:
        # Who walks has no direction and stays below.
        if fact.get("rail") and way.get("class") == "rail" or way.get("class") not in (*widths, "transit", "rail"):
            continue
        for part in crosses(way, line, outline):
            q = np.array(part.interpolate(0.5, normalized=True).coords[0])
            e = np.array(part.coords[-1]) - np.array(part.coords[0])
            i = int(np.argmin(np.hypot(*(p - q).T)))
            along = abs(e @ u[i]) / max(1e-6, np.hypot(*e))
            if h[i] - ground(*q) > 2.5 and along < 0.95:
                most = max(most, along)
    return round(max(0.6, (1 + most) / 2), 2)


def lower_ways(fact, outline, at, p, u, limit=0.8):
    """Ways on the ground below a deck. Whatever runs along it counts as carried by it."""
    for way, line in WAYS:
        for part in crosses(way, line, outline):
            e = np.array(part.coords[-1]) - np.array(part.coords[0])
            i = int(np.argmin(np.hypot(*(p - np.array(part.interpolate(0.5, normalized=True).coords[0])).T)))
            if abs(e @ u[i]) < limit * np.hypot(*e):
                yield way, part


# --- build ---

def level(fact, at, p, ends):
    """Deck surface for the bridges that no open scan has seen yet."""
    length = at[-1]
    if fact["heights"] == "ends":
        return ends[0] + (ends[1] - ends[0]) * at / length
    if "crown" in fact:
        # A vertical curve over the two main spans, then the grade that the published pier heights give.
        middle = at[np.argmin(np.hypot(*(p - fact["pylon"]["at"]).T))]
        d, span = np.abs(at - middle), fact["spans"]
        drop = (fact["crown"] - fact["side"]) * np.minimum(d, span) ** 2 / span ** 2
        # The eastern shore is higher than that grade would reach, so there it only falls to the ground.
        land = np.where(at < middle, ends[0], ends[1])
        run = np.where(at < middle, middle, length - middle) - span
        return fact["crown"] - drop - np.maximum(0, d - span) * np.minimum(fact["grade"], (fact["side"] - land) / run)
    # The published clearance holds in the middle, over the fairway. From there a crest curve leads into a
    # straight grade, no steeper than light rail climbs. Where the ground is lower still, the ramp goes on.
    crown, half = fact["clearance"] + fact["depth"], length / 2
    d, curve = np.abs(at - half), half * 0.45
    fall = np.where(d < curve, d ** 2 / (2 * curve), d - curve / 2) / (half - curve / 2)
    drop = np.minimum(crown - np.where(at < half, *ends), 0.055 * (half - curve / 2))
    return crown - drop * fall


def approach(ground, ways, q, d, h, lo, hi, grade=0.05):
    """Nodes from the end of a deck along its road, until its grade has met the ground."""
    out = []
    step = 6
    # The grid can dip between two nodes or beside the axis.
    lowest = lambda q, d: min(ground(*(q + s * np.array([-d[1], d[0]]))) for s in (lo / 2, 0, hi / 2))
    dip = max(h - lowest(q + t * d, d) for t in (0.5, 2, 4, 6))
    for i in range(1, 16):
        ahead = q + step * d
        best = None
        for line in ways:
            if line.distance(Point(ahead)) > 14:
                continue
            for part in getattr(line, "geoms", [line]):
                if part.length < 2:
                    continue
                t = part.project(Point(ahead))
                a, b = (np.array(part.interpolate(v).coords[0]) for v in (max(0, t - 3), min(part.length, t + 3)))
                e = (b - a) / max(1e-6, np.hypot(*(b - a)))
                e = e if e @ d > 0 else -e
                gap = part.distance(Point(ahead)) + 20 * (1 - e @ d)
                if e @ d > 0.9 and (best is None or gap < best[0]):
                    best = gap, e
        if best is None and i > 3 and grade > 0.05:
            break  # The road has turned away.
        if best:
            d = d * 0.5 + best[1] * 0.5
            d /= np.hypot(*d)
        q = q + step * d
        out.append([*q, *d, ground(*q)])
        if h - lowest(q, d) < grade * step * i and (i > 2 or dip < 0.15) or i == 15:
            break
    total = step * len(out)
    if h - out[-1][4] < 0.15 and dip < 0.15:
        return []
    for i, row in enumerate(out):
        t = step * (i + 1) / total
        # Leave the deck on its own grade and settle on the ground without a kink.
        t = t * t * (3 - 2 * t) * 0.5 + t * 0.5
        row[4] = max(row[4], h + (out[-1][4] - h) * t) + 0.02
    return out


def smooth(at, h):
    """Local straight fits over 24 m, so that a stray car in the scan does not make a bump."""
    out = []
    for t in at:
        w = np.maximum(0, 1 - np.abs(at - t) / 26) + 1e-6
        a, b = np.polyfit(at - t, h, 1, w=w)
        out.append(b)
    return np.array(out)


def lower_ground():
    """Give the grid the measured height of a street where the blur of its banks leaves no headroom."""
    grid = read_terrain()
    rows = json.loads(SURVEY.read_text())["decks"]
    known = json.loads(CUTS.read_text())["points"] if CUTS.exists() else []
    cuts = {(c, r): v for c, r, v in known}
    west, north = -geo.bounds["west"] * geo.subdivisions, -geo.bounds["north"] * geo.subdivisions
    for fact, outline in bridges():
        if not fact.get("land"):
            continue
        row = rows[fact["name"]]
        at, p, u, lo, hi = shape(fact, outline)
        ok = [i for i, v in enumerate(row["heights"]) if v is not None]
        # Ground that would break through a deck.
        west_x, north_z, east_x, south_z = outline.bounds
        for i in range(math.ceil(west_x / geo.terrain_step + west), math.floor(east_x / geo.terrain_step + west) + 1):
            for j in range(math.ceil(north_z / geo.terrain_step + north), math.floor(south_z / geo.terrain_step + north) + 1):
                q = np.array([(i - west) * geo.terrain_step, (j - north) * geo.terrain_step])
                if not outline.contains(Point(q)):
                    continue
                k = int(np.argmin(np.hypot(*(p - q).T)))
                top = round(10 * float(np.interp(at[k] + (q - p[k]) @ u[k], at[ok], [row["heights"][n] for n in ok]))) - 2
                if grid[j, i] > top:
                    cuts[i, j] = min(cuts.get((i, j), 9999), top)
        for x, z, floor, room in row["below"]:
            i = int(np.argmin(np.hypot(*(p - (x, z)).T)))
            top = float(np.interp(at[i] + ((x, z) - p[i]) @ u[i], at[ok], [row["heights"][k] for k in ok])) - thin - 0.1
            if top - terrain(grid * 0.1)(x, z) > room:
                continue
            # No lower than the traffic needs, and never below the measured street.
            level = round(10 * max(floor, top - room))
            c, r = x / geo.terrain_step + west, z / geo.terrain_step + north
            for i in (int(c), int(c) + 1):
                for j in (int(r), int(r) + 1):
                    if grid[j, i] > level:
                        cuts[i, j] = min(cuts.get((i, j), 9999), level)
    points = [[int(c), int(r), int(v)] for (c, r), v in sorted(cuts.items())]
    CUTS.write_text(json.dumps({"about": "Points of the terrain grid below bridges: column, row, decimetres. Heights of the ground class in the scans of deck-survey.json. The 16 m grid blurs a street there with its banks.", "points": points}, separators=(",", ":")) + "\n")
    write_terrain(lower(grid, points))
    print(len(points), "points lowered")


def mouths(decks):
    """Edges that lie on another deck at the same height carry no railing: segment times two, plus one for `hi`."""
    rows = [np.array(d["line"], float).reshape(-1, 5) / 100 for d in decks]
    quads = []
    for k, n in enumerate(rows):
        for a, b in zip(n, n[1:]):
            e = (b - a)[:2] / np.hypot(*(b - a)[:2])
            m = np.array([-e[1], e[0]])
            quads.append((k, Polygon([a[:2] + (a[3] + 1) * m, a[:2] + (a[4] - 1) * m, b[:2] + (b[4] - 1) * m, b[:2] + (b[3] + 1) * m]), (a[2] + b[2]) / 2))
    for k, (deck, n) in enumerate(zip(decks, rows)):
        out = []
        for i in range(deck["fill"][0], len(n) - 1 - deck["fill"][1]):
            a, b = n[i], n[i + 1]
            e = (b - a)[:2] / np.hypot(*(b - a)[:2])
            q, y = (a + b)[:2] / 2, (a[2] + b[2]) / 2
            for side in (0, 1):
                edge = Point(q + (a[3 + side] + b[3 + side]) / 2 * np.array([-e[1], e[0]]))
                if any(o != k and abs(h - y) < 0.8 and quad.contains(edge) for o, quad, h in quads):
                    out.append(2 * i + side)
        if out:
            deck["open"] = out


def build():
    ground = terrain()
    measured = json.loads(SURVEY.read_text())["decks"]
    ways = WAYS
    water = areas([s for p, s, _ in layer("water")], 0.05)
    decks = []
    found = list(bridges())
    shapes = [shape(*pair) for pair in found]
    tips = [(k, q) for k, (_, p, *_) in enumerate(shapes) for q in (p[0], p[-1])]
    for index, (fact, outline) in enumerate(found):
        at, p, u, lo, hi = shapes[index]
        n = np.c_[-u[:, 1], u[:, 0]]
        on_land = fact.get("land")
        length = at[-1]
        edge = np.array([ground(*p[0]), ground(*p[-1])])
        rows = measured.get(fact["name"])
        if fact["heights"] not in ("ends", "published"):
            seen = np.array([np.nan if v is None else v for v in rows["heights"]])
            ok = ~np.isnan(seen)
            if fact.get("rail") and ok.sum() > 5:
                # A track has no kinks. Readings off its line are platforms, trains or the ground beside it.
                a = np.nonzero(ok)[0]
                b = [(seen[j] - seen[i]) / (at[j] - at[i]) for i in a for j in a if j > i]
                line = np.median(b) * at
                line = line + np.median((seen - line)[ok])
                ok &= np.abs(seen - line) < 0.3
                seen = np.where(ok, seen, line)
                ok[:] = True
            h = smooth(at, np.interp(at, at[ok], seen[ok]))
        else:
            h = level(fact, at, p, [
                e if e is not None else rows["ends"][1 - i] if fact["heights"] == "ends" else max(2, ground(*(q + 15 * d)))
                for i, (e, q, d) in enumerate(zip(rows["ends"], (p[0], p[-1]), (-u[0], u[-1])))])
        # Widen the outline where the drawn carriageways would hang over its edge.
        over = 0
        for way, line in ways:
            half = widths.get(way.get("class"), 0) / 2
            if way.get("subclass") in ("tram", "light_rail"):
                half = 1.7
            if not half or way.get("brunnel") != "bridge" or on_land and way.get("layer", 1) != fact.get("layer", way.get("layer", 1)) or line.intersection(outline).length < 5:
                continue
            half += 1.35 if 3.5 <= half <= 6 else 0.3
            for i in range(len(p)):
                hit = line.intersection(LineString([p[i] + lo[i] * n[i], p[i] + hi[i] * n[i]]))
                if hit.is_empty:
                    continue
                s = float((np.array(hit.centroid.coords[0]) - p[i]) @ n[i])
                if on_land and max(s + half - hi[i], lo[i] - s + half) > 2.5:
                    continue  # A ramp that leaves the deck.
                over = max(over, s + half - hi[i], lo[i] - s + half)
                lo[i], hi[i] = min(lo[i], s - half), max(hi[i], s + half)
        # A curve or a grade break in the ground must not break through the deck.
        for i in range(len(p)):
            spots = [p[i] + s * n[i] for s in np.linspace(lo[i], hi[i], 5)]
            # A rectangle over a skewed bridge reaches past it, where the ground may lie on top.
            land = [ground(*q) for q in spots if not on_land or outline.distance(Point(q)) < 1]
            h[i] = max([h[i], *(v + 0.06 for v in land)])
        # The rectangle can reach past a skewed abutment, and so does the street in front of it.
        least = turn(fact, outline.buffer(8), at, p, u, h, ground)
        below = list(lower_ways(fact, outline.buffer(8), at, p, u, least)) if on_land else []
        under = []
        for i in range(1, len(p)):
            if not on_land and (at[i] < 5 or at[i - 1] > length - 5):
                continue
            a, b = i - 1, i
            quad = Polygon([p[a] + (lo[a] + 1) * n[a], p[a] + (hi[a] - 1) * n[a], p[b] + (hi[b] - 1) * n[b], p[b] + (lo[b] + 1) * n[b]])
            if on_land:
                # A street is below with its whole width, its kerbs and lamps.
                if any(part.distance(quad) < widths.get(w["class"], 3) / 2 + 3 for w, part in below):
                    under.append(i - 1)
            elif any(not w.get("brunnel") and w.get("class") not in ("ferry", "pier") and s.intersects(quad) for w, s in ways):
                under.append(i - 1)
        def station(q):
            i = int(np.argmin(np.hypot(*(p - np.array(q)).T)))
            return float(at[i] + (np.array(q) - p[i]) @ u[i])
        depth = fact.get("depth")
        if depth is None and "clearance" in fact:
            depth = round(float(h.max() - fact["clearance"]), 2)
        depth = depth or round(min(1.6, max(0.6, length / 30)), 2)
        for x, z, floor, room in rows.get("below", ()) if on_land else ():
            free = float(np.interp(station((x, z)), at, h)) - max(floor, ground(x, z)) - room
            depth = round(min(depth, max(thin, free)), 2)
        def support(t):
            q = [float(np.interp(t, at, p[:, k])) for k in (0, 1)]
            return float(np.interp(t, at, h)) - depth - ground(*q) > 0.7
        piers = []
        if fact.get("piers"):
            piers = [station(q) for q in fact["piers"]]
            # One pier of the eastern row is not mapped. The published span of 260 m places it.
            middle = station(fact["pylon"]["at"])
            for side in (-1, 1):
                if not any(abs(t - middle - side * fact["spans"]) < 25 for t in piers):
                    piers.append(middle + side * fact["spans"])
        elif fact["structure"] == "beam":
            count = fact.get("rows") or max(0, round(length / fact.get("every", 18)) - 1)
            piers = [length * (i + 1) / (count + 1) for i in range(count)]
        if on_land:
            # Supports stand clear of whatever passes below, as near to an even spacing as that allows.
            def clear(t):
                q, d = (np.array([np.interp(t, at, v[:, k]) for k in (0, 1)]) for v in (p, u))
                m = np.array([-d[1], d[0]])
                line = LineString([q + np.interp(t, at, lo) * m, q + np.interp(t, at, hi) * m])
                return all(part.distance(line) > widths.get(w["class"], 3) / 2 + 1.2 for w, part in below)
            free = [t for t in np.arange(4, length - 3.5, 0.5) if clear(t)]
            piers = sorted({min(free, key=lambda f: abs(f - t)) for t in piers if any(abs(f - t) < 7 for f in free)})
        piers = sorted(round(t, 1) for t in piers if fact.get("piers") or support(t))
        roads = [s for w, s in ways if w.get("brunnel") != "tunnel" and w.get("class") not in ("ferry", "pier", "rail")
                 and s.distance(outline) < 100 and (w.get("class") != "path" or length < 160 and np.median(hi - lo) < 8)]
        if fact.get("rail"):
            roads = [s for w, s in ways if w.get("class") == "rail" and s.distance(outline) < 100]
        away = lambda a, b: (b - a) / np.hypot(*(b - a))
        # Where the next bridge begins there is no ramp.
        joined = lambda q: "branch" in fact and np.allclose(q, p[0]) or any(k != index and np.hypot(*(r - q)) < 9 for k, r in tips) if on_land and not fact.get("joins") else any(
            o is not outline and (not f.get("land") or "joins" in f) and o.distance(Point(q)) < 8 for f, o in found)
        grade = 0.08 if on_land and not fact.get("rail") else 0.05
        before = [] if joined(p[0]) else approach(ground, roads, p[0], away(p[min(3, len(p) - 1)], p[0]), h[0], lo[0], hi[0], grade)[::-1]
        after = [] if joined(p[-1]) else approach(ground, roads, p[-1], away(p[-min(4, len(p))], p[-1]), h[-1], lo[-1], hi[-1], grade)
        line = [(x, z, y, lo[0], hi[0]) for x, z, *_, y in before]
        line += [(*p[i], h[i], lo[i], hi[i]) for i in range(len(p))]
        line += [(x, z, y, lo[-1], hi[-1]) for x, z, *_, y in after]
        deck = {"name": fact["name"], "finish": fact["finish"], "structure": fact["structure"], "depth": depth, "piers": piers,
                "fill": [len(before), len(after)], "under": under, "turn": least,
                "line": [round(100 * float(v)) for row in line for v in row]}
        if on_land:
            deck["land"] = "rail" if fact.get("rail") else "road"
        meets = [k for k, q in enumerate((p[0], p[-1])) if joined(q)]
        if meets:
            deck["joined"] = meets
        if "pylon" in fact:
            foot = station(fact["pylon"]["at"])
            deck["pylon"] = {**fact["pylon"], "at": round(foot, 1), "median": median(outline, at, p, u, foot, fact["spans"])}
        if "mast" in fact:
            deck["mast"] = mast(fact, outline, at, p)
        if "ribs" in fact:
            r = fact["ribs"]
            deck["ribs"] = ribs(r, outline, at, p, u)
        if "arches" in fact:
            wet = [t for t, q in zip(at, p) if water.contains(Point(q))]
            deck["arches"] = {"count": fact["arches"], "from": round(wet[0], 1), "to": round(wet[-1], 1)}
        decks.append(deck)
        print(f"{fact['name']:24} {length:6.0f} m wide {np.median(hi - lo):5.1f} (+{over:.1f}) deck {h[0]:.1f}..{h.max():.1f}..{h[-1]:.1f}"
              f" ground {edge[0]:.1f}/{edge[1]:.1f} fill {len(before)} {len(after)} depth {depth} piers {len(piers)} under {len(under)}/{len(p) - 1}")
    align(decks)
    target = ROOT / "public/decks.json"
    mouths(decks)
    # Those over the open metro stations come from tools/station-decks.js.
    decks += [d for d in json.loads(target.read_text()) if "station" in d]
    target.write_text(json.dumps(decks, ensure_ascii=False, separators=(",", ":")) + "\n")
    print(target, target.stat().st_size, "bytes", len(gzip.compress(target.read_bytes())), "gzip")


def straighten(deck, k, other, m):
    """Bend the last metres of a deck into the line of the one that it meets."""
    line, far = np.array(deck["line"], float).reshape(-1, 5), np.array(other["line"], float).reshape(-1, 5)
    line, far = line if k == 0 else line[::-1], far if m == 0 else far[::-1]
    q, d = far[0, :2], (far[0, :2] - far[3, :2]) / np.hypot(*(far[0, :2] - far[3, :2]))
    # Sides count from the direction of the nodes, which may run the other way.
    n = np.array([-d[1], d[0]]) * (1 if k == 0 else -1)
    s = np.r_[0, np.cumsum(np.hypot(*np.diff(line[:, :2], axis=0).T))]
    for row, t in zip(line, s):
        w = min(1, max(0, 1 - (t - 2500) / 3500))
        if w:
            move = (q + d * t - row[:2]) * w
            row[:2] += move
            row[3:] -= move @ n
            row[2] += (far[0, 2] - line[0, 2]) * w if t else 0
    line[0, 2] = far[0, 2]
    deck["line"] = [round(v) for row in (line if k == 0 else line[::-1]) for v in row]


def align(decks):
    """Where two bridges meet, the edges of one run into those of the other."""
    for deck in decks:
        for k in deck.get("joined", ()):
            mine = np.array(deck["line"][:2] if k == 0 else deck["line"][-5:-3])
            for other in decks:
                for m in other.get("joined", ()):
                    theirs = np.array(other["line"][:2] if m == 0 else other["line"][-5:-3])
                    if other is not deck and np.hypot(*(theirs - mine)) < 1200 and len(deck["line"]) > len(other["line"]):
                        straighten(deck, k, other, m)
    ends = [(deck, k) for deck in decks for k in deck.get("joined", ())]
    def rows(deck, k):
        n = len(deck["line"]) // 5
        order = range(n) if k == 0 else range(n - 1, -1, -1)
        return [5 * i for i in order][:6]
    def corners(deck, k):
        line, (a, b) = deck["line"], rows(deck, k)[:2]
        q, r = np.array(line[a:a + 2], float), np.array(line[b:b + 2], float)
        u = (r - q if k == 0 else q - r) / np.hypot(*(r - q))
        n = np.array([-u[1], u[0]])
        return q, n, [q + n * line[a + 3], q + n * line[a + 4]]
    found = [(deck, k, *corners(deck, k)) for deck, k in ends]
    for deck, k, q, n, own in found:
        near = [c for other, _, o, _, c in found if other is not deck and np.hypot(*(o - q)) < 2500]
        if not near:
            continue
        sides = [float((c - q) @ n) for c in near[0]]
        lo, hi = min(sides), max(sides)
        line, a = deck["line"], rows(deck, k)
        wider = min(0, lo - line[a[0] + 3]), max(0, hi - line[a[0] + 4])
        for i, at in enumerate(a[:-1]):
            f = 1 - i / (len(a) - 1)
            line[at + 3] = round(line[at + 3] + wider[0] * f)
            line[at + 4] = round(line[at + 4] + wider[1] * f)


def rectangle(outline):
    corners = np.array(outline.minimum_rotated_rectangle.exterior.coords)
    edges = corners[1:] - corners[:-1]
    longest = np.argmax(np.hypot(*edges.T))
    return np.array(outline.centroid.coords[0]), edges[longest] / np.hypot(*edges[longest])


def median(outline, at, p, u, foot, span):
    """Side offset of the gap between the tracks and the paths, where the cables come down."""
    out = []
    for t in np.linspace(foot - span, foot + span, 11):
        q, d = (np.array([np.interp(t, at, v[:, k]) for k in (0, 1)]) for v in (p, u))
        n = np.array([-d[1], d[0]])
        cut, sides = LineString([q - 15 * n, q + 15 * n]), {"transit": [], "path": []}
        for way, line in WAYS:
            if way.get("brunnel") == "bridge" and way.get("class") in sides and line.distance(outline) < 1:
                for hit in getattr(where := line.intersection(cut), "geoms", [where]):
                    if hit.geom_type == "Point":
                        sides[way["class"]].append(float((np.array(hit.coords[0]) - q) @ n))
        rail, path = sides["transit"], sides["path"]
        if rail and path:
            gap = (max(rail), min(path)) if np.mean(rail) < np.mean(path) else (max(path), min(rail))
            out.append([round(t, 1), round(sum(gap) / 2, 2)])
    return out


def mast(fact, outline, at, p):
    # The scan was read along the long side of the outline, with the mast at +28 m and the longer span before it.
    centre, u = rectangle(outline)
    along = (p - centre) @ u
    foot = float(np.interp(19, along if along[-1] > along[0] else along[::-1], at if along[-1] > along[0] else at[::-1]))
    return {**fact["mast"], "at": round(foot, 1), "toward": 1 if along[-1] > along[0] else -1}


def ribs(r, outline, at, p, u):
    centre, axis_u = rectangle(outline)
    along = (p - centre) @ axis_u
    flip = along[-1] < along[0]
    out = []
    for i, top in enumerate(r["tops"]):
        s = r["from"] + r["step"] * i + 1.5
        t = float(np.interp(s, along[::-1], at[::-1])) if flip else float(np.interp(s, along, at))
        if s > along.max():
            t = (at[0] - (s - along.max())) if flip else at[-1] + s - along.max()
        out.append([round(t, 1), top, round(max(0, s - r["splitAt"]) * r["spread"], 2)])
    return out[::-1] if flip else out


if __name__ == "__main__":
    if sys.argv[1:2] == ["survey"]:
        cache = Path(sys.argv[2])
        cache.mkdir(parents=True, exist_ok=True)
        survey(cache)
    elif sys.argv[1:2] == ["ground"]:
        lower_ground()
    else:
        build()
