# /// script
# dependencies = ["laspy[lazrs]", "numpy", "pyproj"]
# ///
"""Heights of the rails at the metro stations in the open air east of Herttoniemi.

uv run tools/bake-station-ground.py survey <station> <cache directory>
    downloads the city's laser scan of 2021 there and writes the bed of the tracks into domain/station-ground.json
uv run tools/bake-station-ground.py ground <station> ...
    fits the terrain grid to the bed of the tracks, into terrain-cuts.json and public/terrain.bin

Afterwards: node bake-metro.js. Sheets of the scan have about 120 MB each and are deleted once read.
"""
import json
import math
import sys
import urllib.request
from pathlib import Path

import numpy as np

ROOT = Path(__file__).parent.parent
sys.path.insert(0, str(ROOT))
import scene_grid as geo

FILE = ROOT / "domain" / "station-ground.json"
CUTS = ROOT / "terrain-cuts.json"
SCAN = "https://ptp.hel.fi/DataHandlers/Lidar_kaikki/Default.ashx?q="
ABOUT = ("Bed of the metro tracks at stations in the open air: metres along the platform from its western end, and metres over the sea (N2000). "
         "City of Helsinki, laser scanning data 2021, classes ground and bridge deck, CC BY 4.0. Platform: what the scan shows of it.")
# Metres along the platform that are read, and the width of a track.
WEST, EAST, STEP, BAND = -220, 225, 10, 2.6
FARTHER = {"Myllypuro": 400, "Kontula": 420}
# The platforms in the scan, read off by hand between their benches. At the three from
# Myllypuro on a roof hides it: 1.24 m over the bed, as at the others.
PLATFORMS = {"Siilitie": 13.47, "Myllypuro": 24.3, "Kontula": 31.48, "Mellunmäki": 20.57, "Rastila": 8.27, "Vuosaari": 9.85}
# Streets over the tracks beside a hall, read off likewise: [along, along, across, across, height].
# Where one does not reach over the tracks they run below a bridge, and only its ends are raised.
STREETS = {"Myllypuro": [[156, 204, -18, 18, 27.95]], "Kontula": [[154, 228, -14, 17, 35.75]], "Mellunmäki": [[155, 200, -16, 16, 24.55]],
           "Rastila": [[-44, 16, 22, 48, 12.6], [-44, 16, -48, -18, 12.5], [156, 178, 24, 44, 13.95]], "Vuosaari": [[172, 208, -60, 60, 13.95]]}


def frame(name):
    """Origin at the western end of the platform and the direction of its longest side."""
    p = np.array(json.loads((ROOT / "metro-stations.json").read_text())["platforms"][name][0]["points"])
    k = int(np.argmax(np.hypot(*np.diff(p, axis=0).T)))
    u = p[k + 1] - p[k]
    u = u / np.hypot(*u)
    u = u if u[0] > 0 else -u
    every = np.vstack([q["points"] for q in json.loads((ROOT / "metro-stations.json").read_text())["platforms"][name]])
    a, w = every @ u, every @ (-u[1], u[0])
    middle = (w.min() + w.max()) / 2
    return np.array([a.min() * u[0] - middle * u[1], a.min() * u[1] + middle * u[0]]), u


def tracks(origin, u):
    """The mapped rails as lines of (along, across), and whether they lie on a bridge."""
    for rail in json.loads((ROOT / "metro-stations.json").read_text())["rails"]:
        p = np.array(rail["points"]) - origin
        yield np.c_[p @ u, p @ (-u[1], u[0])], rail["way"] == "raised"


def crossings(lines, a, land=False):
    out = []
    for q, bridge in lines:
        if land and bridge:
            continue
        for (a0, w0), (a1, w1) in zip(q[:-1], q[1:]):
            if min(a0, a1) <= a < max(a0, a1):
                out.append(w0 + (w1 - w0) * (a - a0) / (a1 - a0))
    return [w for w in out if abs(w) < 30]


def survey(name, cache):
    import laspy
    from pyproj import Transformer
    origin, u = frame(name)
    west, north = geo.mercator_corner(0, 0)
    k = geo.tile_size / geo.mercator_span
    to, back = (Transformer.from_crs(*p, always_xy=True) for p in ((3857, 3879), (3879, 3857)))
    a, w = (v.ravel() for v in np.meshgrid(np.arange(WEST - 5, FARTHER.get(name, EAST) + 6, 20), (-30, 30)))
    x, z = origin[0] + a * u[0] - w * u[1], origin[1] + a * u[1] + w * u[0]
    names = set()
    for e, n in np.c_[to.transform(west + x / k, north - z / k)]:
        e, n = int(e // 500), int(n // 500)
        names.add(f"{n // 2 % 1000}{e // 2 % 1000}" + "abcd"[n % 2 + 2 * (e % 2)])
    cache.mkdir(parents=True, exist_ok=True)
    found = []
    for sheet in sorted(names):
        target = cache / f"{sheet}.laz"
        urllib.request.urlretrieve(f"{SCAN}{sheet}&y=2021", target)
        cloud = laspy.read(target)
        x, y = back.transform(np.asarray(cloud.x), np.asarray(cloud.y))
        q = np.c_[(x - west) * k, (north - y) * k] - origin
        q = np.c_[q @ u, q @ (-u[1], u[0]), cloud.z]
        found.append(q[(abs(q[:, 1]) < 30) & (q[:, 0] > WEST - 5) & (q[:, 0] < FARTHER.get(name, EAST) + 5) & np.isin(cloud.classification, (2, 17))])
        target.unlink()
    keep(name, origin, u, np.vstack(found))


def keep(name, origin, u, cloud):
    lines, start = list(tracks(origin, u)), PLATFORMS[name] - 1.23
    levels = {}
    for a in range(WEST // STEP * STEP + STEP, FARTHER.get(name, EAST) + 1, STEP):
        near = cloud[abs(cloud[:, 0] - a) < 2]
        levels[a] = [np.sort(near[abs(near[:, 1] - w) < 0.8][:, 2]) for w in crossings(lines, a)]
    # From the middle of the platform outwards the level that goes on from the last one:
    # streets lie below the bridges and roofs above the rails.
    bed = {}
    middle = min(levels, key=lambda a: abs(a - 70))
    for way in (1, -1):
        last, seen = start, middle
        for a in sorted((a for a in levels if (a - middle) * way >= 0), key=lambda a: a * way):
            # A roof can hide the bed for a while. It may fall or rise by 1.2 % meanwhile.
            z = [v[abs(v - last) < 0.35 + 0.012 * abs(a - seen)] for v in levels[a]]
            z = [np.median(v) for v in z if len(v) > 4]
            if z:
                bed[a] = last = float(np.mean(z))
                seen = a
    # Under a roof up to the end of the line nothing of the bed is seen: as at the platform.
    every = np.vstack([q["points"] for q in json.loads((ROOT / "metro-stations.json").read_text())["platforms"][name]])
    end = float(((every - origin) @ u).max())
    if max(bed) < end - 20:
        bed[round(end)] = PLATFORMS[name] - 1.24
    known = json.loads(FILE.read_text())["stations"] if FILE.exists() else {}
    known[name] = {"origin": [round(float(v), 2) for v in origin], "along": [round(float(v), 5) for v in u], "platform": PLATFORMS[name],
                   "bed": [[a, round(bed[a], 2)] for a in sorted(bed)]}
    rows = ",\n".join(f"  {json.dumps(n, ensure_ascii=False)}: {json.dumps(v)}" for n, v in sorted(known.items()))
    FILE.write_text(f'{{\n "about": {json.dumps(ABOUT)},\n "stations": {{\n{rows}\n }}\n}}\n')
    print(name, "platform", PLATFORMS[name], "bed", known[name]["bed"])


def ground(names):
    from terrain_file import lower, read_terrain, write_terrain
    grid = read_terrain()
    known = json.loads(CUTS.read_text())
    cuts = {(c, r): v for c, r, v in known["points"]}
    west, north = -geo.bounds["west"] * geo.subdivisions, -geo.bounds["north"] * geo.subdivisions
    for name, row in json.loads(FILE.read_text())["stations"].items():
        # Fitting twice moves a point a little further, so only those asked for.
        if name not in names:
            continue
        origin, u = np.array(row["origin"]), np.array(row["along"])
        lines, (at, bed) = list(tracks(origin, u)), np.array(row["bed"]).T
        spots = []
        for a in np.arange(at[0], at[-1] + 0.1, 2):
            w = crossings(lines, a, land=True)
            if not w or any(p - 8 < a < q and left < 0 < right for p, q, left, right, _ in STREETS.get(name, [])):
                continue
            # Between the tracks too, where the platform stands, and a little under the bed.
            for across in np.arange(min(w) - BAND, max(w) + BAND + 0.1, 1.3):
                p = origin + a * u + across * np.array([-u[1], u[0]])
                spots.append([p[0] / geo.terrain_step + west, p[1] / geo.terrain_step + north, 10 * float(np.interp(a, at, bed)) - 2])
        for a0, a1, w0, w1, high in STREETS.get(name, []):
            for a in np.arange(a0, a1, 3):
                for across in np.arange(w0, w1, 3):
                    p = origin + a * u + across * np.array([-u[1], u[0]])
                    spots.append([p[0] / geo.terrain_step + west, p[1] / geo.terrain_step + north, 10 * high])
        x, z, goal = np.array(spots).T
        c, r = x.astype(int), z.astype(int)
        s, t = x - c, z - r
        corners = [(r, c, (1 - s) * (1 - t)), (r, c + 1, s * (1 - t)), (r + 1, c, (1 - s) * t), (r + 1, c + 1, s * t)]
        points = sorted({(int(i), int(j)) for rows, columns, _ in corners for i, j in zip(rows, columns)})
        index, before = {q: n for n, q in enumerate(points)}, np.array([grid[q] for q in points], float)
        share = np.zeros((len(spots), len(points)))
        for rows, columns, k in corners:
            for n, (i, j, v) in enumerate(zip(rows, columns, k)):
                share[n, index[int(i), int(j)]] += v
        # As near to the bed as the 16 m grid can be, and else as the land was. A spot over
        # the bed would lie on the rails, so those count again until there is none.
        weight = np.ones(len(spots))
        for _ in range(60):
            left = np.vstack([share * weight[:, None], 0.35 * np.eye(len(points))])
            height = np.linalg.lstsq(left, np.r_[goal * weight, 0.35 * before], rcond=None)[0]
            over = share @ height - goal
            if over.max() < 1:
                break
            weight[over > 1] *= 1.4
        height = np.floor(height).astype(int)
        for q, v, old in zip(points, height, before):
            if abs(v - old) > 1:
                cuts[q[1], q[0]] = int(v)
                grid[q] = v
        print(name, int((abs(height - before) > 1).sum()), "points, from", (height - before).min() / 10, "to", (height - before).max() / 10, "m; over the bed at most", round(float((share @ height - goal).max()) / 10 - 0.2, 2), "m, under it", round(float((goal - share @ height).max()) / 10 + 0.2, 2))
    known["points"] = [[c, r, v] for (c, r), v in sorted(cuts.items())]
    known["about"] = known["about"].split(" At the metro")[0] + " At the metro stations of domain/station-ground.json also points beside the rails, see tools/bake-station-ground.py."
    CUTS.write_text(json.dumps(known, separators=(",", ":")) + "\n")
    write_terrain(lower(read_terrain(), known["points"]))


if __name__ == "__main__":
    if sys.argv[1] == "survey":
        survey(sys.argv[2], Path(sys.argv[3]))
    else:
        ground(sys.argv[2:])
