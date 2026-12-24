# /// script
# requires-python = ">=3.10"
# dependencies = ["laspy[lazrs]", "mapbox-vector-tile", "numpy", "pyproj", "shapely"]
# ///
"""Bake the decks of the bridges over water into public/decks.json.

uv run bake-decks.py survey <cache>   measure the decks in the laser scans, about 1.4 GB, into deck-survey.json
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
from shapely.ops import unary_union
from shapely.validation import make_valid

import scene_grid as geo

ROOT = Path(__file__).parent
FACTS = json.loads((ROOT / "deck-facts.json").read_text())["bridges"]
widths = {"motorway": 14, "trunk": 13, "primary": 12, "secondary": 10, "tertiary": 9, "minor": 7, "service": 4}
SURVEY = ROOT / "deck-survey.json"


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


def terrain():
    data = np.frombuffer(gzip.decompress((ROOT / "public/terrain.bin").read_bytes()), np.int8)
    rows, columns = geo.terrain_shape
    out, at = np.empty(rows * columns, np.int32), 0
    marks = np.flatnonzero(data == -128)
    # An exception is a marker and two bytes. A marker inside another exception is data.
    skip, last = [], -3
    for m in marks:
        if m - last > 2:
            skip.append(m)
            last = m
    skip = np.array(skip)
    keep = np.ones(len(data), bool)
    keep[skip + 1] = keep[skip + 2] = False
    values = data.astype(np.int32)
    values[skip] = (data[skip + 1].astype(np.int32) & 255) | (data[skip + 2].astype(np.int32) << 8)
    grid = values[keep].reshape(rows, columns).cumsum(0).cumsum(1) * 0.1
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
    for fact in FACTS:
        if "ways" in fact:
            # A viaduct without a mapped outline. Take its carriageways and the gap between them.
            want = fact["ways"]
            lines = [s for p, s, tile in layer("transportation") if p.get("brunnel") == "bridge" and p.get("class") == want["class"] and p.get("layer") == want["layer"]]
            yield fact, max(getattr(shape := unary_union([s.buffer(want["half"] + 8, cap_style="flat") for s in lines]).buffer(-8), "geoms", [shape]), key=lambda g: g.area)
            continue
        outline = min(outlines.geoms, key=lambda g: g.distance(Point(fact["at"])))
        if outline.distance(Point(fact["at"])) > 25:
            raise SystemExit(f"No outline near {fact['name']}")
        yield fact, outline


# --- survey ---

def survey(cache):
    import laspy
    from pyproj import Transformer
    west, north = geo.mercator_corner(0, 0)
    k = geo.tile_size / geo.mercator_span
    found = list(bridges())
    kinds = {
        "nls2008": (3067, 10, 3000, "https://www.nic.funet.fi/index/geodata/mml/laserkeilaus/2008_latest/2008/L413/"),
        "city2021": (3879, 17, 500, "https://ptp.hel.fi/DataHandlers/Lidar_kaikki/Default.ashx?q="),
    }
    out = {}
    for source, (epsg, code, sheet, base) in kinds.items():
        to = Transformer.from_crs(3857, epsg, always_xy=True)
        back = Transformer.from_crs(epsg, 3857, always_xy=True)
        # The newest bridges stand in neither scan. Take the ground at their ends.
        used = [(f, o if f["heights"] == source else shapely.MultiPoint(axis(o).coords[::len(axis(o).coords) - 1]))
                for f, o in found if f["heights"] == source or (source == "city2021" and f["heights"] in ("ends", "published"))]
        area = unary_union([o.buffer(30) for _, o in used])
        shapely.prepare(area)
        names = set()
        for _, outline in used:
            ring = shapely.transform(unary_union(outline.buffer(30)).segmentize(20),
                                     lambda a: np.c_[to.transform(west + a[:, 0] / k, north - a[:, 1] / k)])
            for e, n in shapely.get_coordinates(ring):
                if source == "city2021":
                    e, n = int(e // sheet), int(n // sheet)
                    names.add(f"{n // 2 % 1000}{e // 2 % 1000}" + "abcd"[e % 2 + 2 * (n % 2)])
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
            out[fact["name"]] = measure(outline, cloud, code)
            print(source, fact["name"], *out[fact["name"]]["ends"], "|", *out[fact["name"]]["heights"])
    SURVEY.write_text(json.dumps({"about": "Deck heights along each axis in N2000 metres, from the laser scans that deck-facts.json names. Null where the scan has no deck point.", "decks": out}, ensure_ascii=False, indent=1) + "\n")


def measure(outline, cloud, code):
    at, p, u = nodes(outline)
    deck, land = cloud[cloud[:, 3] == code], cloud[cloud[:, 3] == 2]
    deck = deck[shapely.contains_xy(outline.buffer(-0.6), deck[:, 0], deck[:, 1])]
    heights = []
    for q, d in zip(p, u):
        # Cars and rails lie above the surface, so the lower part of the points counts.
        near = np.abs((deck[:, :2] - q) @ d) < 3
        z = deck[near, 2]
        heights.append(round(float(np.percentile(z, 35)), 2) if len(z) > 5 else None)
    ends = []
    for q, d in ((p[0], -u[0]), (p[-1], u[-1])):
        r = land[:, :2] - q
        along, side = r @ d, np.abs(r @ np.array([-d[1], d[0]]))
        z = land[(along > 0.5) & (along < 12) & (side < 6), 2]
        ends.append(round(float(np.median(z)), 2) if len(z) > 5 else None)
    return {"heights": heights, "ends": ends}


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


def approach(ground, ways, q, d, h):
    """Nodes from the end of a deck along its road, until a grade of 5% has met the ground."""
    out = []
    step = 6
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
        if best:
            d = d * 0.5 + best[1] * 0.5
            d /= np.hypot(*d)
        q = q + step * d
        out.append([*q, *d, ground(*q)])
        if h - out[-1][4] < 0.05 * step * i or i == 15:
            break
    total = step * len(out)
    if h - out[-1][4] < 0.15:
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


def build():
    ground = terrain()
    measured = json.loads(SURVEY.read_text())["decks"]
    ways = WAYS
    water = areas([s for p, s, _ in layer("water")], 0.05)
    decks = []
    found = list(bridges())
    for fact, outline in found:
        at, p, u = nodes(outline)
        n = np.c_[-u[:, 1], u[:, 0]]
        length = at[-1]
        edge = np.array([ground(*p[0]), ground(*p[-1])])
        rows = measured.get(fact["name"])
        if fact["heights"] not in ("ends", "published"):
            seen = np.array([np.nan if v is None else v for v in rows["heights"]])
            ok = ~np.isnan(seen)
            h = smooth(at, np.interp(at, at[ok], seen[ok]))
        else:
            h = level(fact, at, p, [
                e if e is not None else rows["ends"][1 - i] if fact["heights"] == "ends" else max(2, ground(*(q + 15 * d)))
                for i, (e, q, d) in enumerate(zip(rows["ends"], (p[0], p[-1]), (-u[0], u[-1])))])
        # Widen the outline where the drawn carriageways would hang over its edge.
        cuts = [cross(outline, q, m) or (0, 0) for q, m in zip(p, n)]
        # The last cut lies on the edge itself. Take the one before it.
        cuts[0], cuts[-1] = cuts[1], cuts[-2]
        lo, hi = np.array([c[0] for c in cuts]), np.array([c[1] for c in cuts])
        over = 0
        for way, line in ways:
            half = widths.get(way.get("class"), 0) / 2
            if way.get("subclass") in ("tram", "light_rail"):
                half = 1.7
            if not half or way.get("brunnel") != "bridge" or line.intersection(outline).length < 5:
                continue
            half += 1.35 if 3.5 <= half <= 6 else 0.3
            for i in range(len(p)):
                hit = line.intersection(LineString([p[i] + lo[i] * n[i], p[i] + hi[i] * n[i]]))
                if hit.is_empty:
                    continue
                s = float((np.array(hit.centroid.coords[0]) - p[i]) @ n[i])
                over = max(over, s + half - hi[i], lo[i] - s + half)
                lo[i], hi[i] = min(lo[i], s - half), max(hi[i], s + half)
        # A curve or a grade break in the ground must not break through the deck.
        for i in range(len(p)):
            land = max(ground(*(p[i] + s * n[i])) for s in np.linspace(lo[i], hi[i], 5))
            h[i] = max(h[i], land + 0.06)
        under = []
        for i in range(1, len(p)):
            if at[i] < 5 or at[i - 1] > length - 5:
                continue
            a, b = i - 1, i
            quad = Polygon([p[a] + (lo[a] + 1) * n[a], p[a] + (hi[a] - 1) * n[a], p[b] + (hi[b] - 1) * n[b], p[b] + (lo[b] + 1) * n[b]])
            if any(not w.get("brunnel") and w.get("class") not in ("ferry", "pier") and s.intersects(quad) for w, s in ways):
                under.append(i - 1)
        def station(q):
            i = int(np.argmin(np.hypot(*(p - np.array(q)).T)))
            return float(at[i] + (np.array(q) - p[i]) @ u[i])
        depth = fact.get("depth")
        if depth is None and "clearance" in fact:
            depth = round(float(h.max() - fact["clearance"]), 2)
        depth = depth or round(min(1.6, max(0.6, length / 30)), 2)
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
        piers = sorted(round(t, 1) for t in piers if fact.get("piers") or support(t))
        roads = [s for w, s in ways if w.get("brunnel") != "tunnel" and w.get("class") not in ("ferry", "pier", "rail")
                 and s.distance(outline) < 100 and (w.get("class") != "path" or length < 160 and np.median(hi - lo) < 8)]
        away = lambda a, b: (b - a) / np.hypot(*(b - a))
        # Where the next bridge begins there is no ramp.
        joined = lambda q: any(o is not outline and o.distance(Point(q)) < 8 for _, o in found)
        before = [] if joined(p[0]) else approach(ground, roads, p[0], away(p[3], p[0]), h[0])[::-1]
        after = [] if joined(p[-1]) else approach(ground, roads, p[-1], away(p[-4], p[-1]), h[-1])
        line = [(x, z, y, lo[0], hi[0]) for x, z, *_, y in before]
        line += [(*p[i], h[i], lo[i], hi[i]) for i in range(len(p))]
        line += [(x, z, y, lo[-1], hi[-1]) for x, z, *_, y in after]
        deck = {"name": fact["name"], "finish": fact["finish"], "structure": fact["structure"], "depth": depth, "piers": piers,
                "fill": [len(before), len(after)], "under": under,
                "line": [round(100 * float(v)) for row in line for v in row]}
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
    target.write_text(json.dumps(decks, ensure_ascii=False, separators=(",", ":")) + "\n")
    print(target, target.stat().st_size, "bytes", len(gzip.compress(target.read_bytes())), "gzip")


def align(decks):
    """Where two bridges meet, the edges of one run into those of the other."""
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
    else:
        build()
