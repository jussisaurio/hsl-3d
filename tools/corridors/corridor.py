"""Find visible municipal wall photos under a tram corridor byte budget.
Read-only for city assets. Run from repository root with CITY_CACHE set to the
city hierarchy, PYTHONPATH=. and the city_detail Python dependencies.
"""

import json
import math
import os
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image

import city_detail as detail
import city_import as city
import scene_grid as geo
from district_openings import patches

out = Path(os.environ.get("WALL_WORK", Path(__file__).parent))
key = os.environ.get("WALL_PAGE", "9327-4740-15-18655-9481")
tile = "-".join(key.split("-", 2)[:2])
origin = np.array(geo.tile_origin(tile))
base = np.fromfile(detail.out / (key + ".bin"), "<f4").reshape(-1, 5).astype(float)
tri = base.reshape(-1, 3, 5)
world = tri[:, :, :3]
dims = Image.open(detail.out / (key + ".webp")).size
leaf = {}
for jobs in detail.gather(
    set(
        detail.gather({key[10:].replace("-", "/") + ".glb"}, True)[
            key[10:].replace("-", "/") + ".glb"
        ]
    )
).values():
    leaf.update(jobs)
centres = np.array(
    [city.locate(*city.ecef.transform(*xyz, radians=True)[:2]) for xyz in leaf.values()]
)


def nearest(point):
    return list(leaf)[np.argmin(np.linalg.norm(centres - point, axis=1))]


def eyes():
    low = base[:, [0, 2]].min(axis=0) - 50
    high = base[:, [0, 2]].max(axis=0) + 50
    points = {}
    lines = []
    paths = sorted(Path("public/routes").glob("tram*.json"))
    if os.environ.get("WALL_STOP") in ("Hanken", "Töölöntori"):
        paths.extend(
            Path("public/routes") / f"bus{n}.json"
            for n in (20, 30, 37, 40, 41, 42, 69, 70)
            if (Path("public/routes") / f"bus{n}.json").exists()
        )
    for path in paths:
        found = False
        for line in json.loads(path.read_text()):
            lat, lon = np.radians(np.array(line["line"])).T
            pts = np.stack(city.locate(lon, lat), axis=1)
            for i in np.flatnonzero(((pts >= low) & (pts <= high)).all(axis=1)):
                found = True
                if i == 0:
                    continue
                a, b = pts[i - 1 : i + 1]
                dist = np.linalg.norm(b - a)
                if dist > 100:
                    continue
                for p in np.linspace(
                    a, b, max(1, math.ceil(dist / 10)), endpoint=False
                ):
                    points.setdefault(tuple(np.rint(p / 10)), p)
        if found:
            lines.append(path.stem)
    if "WALL_CENTRE" in os.environ:
        at = np.fromstring(os.environ["WALL_CENTRE"], sep=",")
        radius = float(os.environ["WALL_RADIUS"])
        points = {k: p for k, p in points.items() if np.linalg.norm(p - at) <= radius}
        print("route eyes", len(points))
        for x, z, *row in json.loads(Path("public/stops.json").read_text()):
            if row[3] == os.environ["WALL_STOP"]:
                p = np.array([x, z])
                points.setdefault(tuple(np.rint(p / 10)), p)
    print("sampled", len(points), "eyes", lines)
    js = """import fs from 'node:fs/promises';import {loadTerrain,heightAt} from './terrain.js';
global.fetch=async p=>new Response(await fs.readFile('public'+p));await loadTerrain();
console.log(JSON.stringify(JSON.parse(process.argv[1]).map(([x,z])=>[x,heightAt(x,z)+2.2,z])))"""
    return np.array(
        json.loads(
            subprocess.check_output(
                [
                    "node",
                    "--input-type=module",
                    "-e",
                    js,
                    json.dumps(np.array(list(points.values())).tolist()),
                ]
            )
        )
    )


def sight():
    # Project actual rays at 0, 10 and 25 degrees elevation around each
    # track point. Keep the nearest triangle including occluding roofs.
    rays = np.array(
        [
            (np.sin(a), np.tan(np.deg2rad(b)), np.cos(a))
            for a in np.radians(np.arange(0, 360, 5))
            for b in (0, 10, 25)
        ]
    )
    votes = np.zeros(len(tri))
    lo, hi = world.min(axis=1), world.max(axis=1)
    for p in eyes():
        ids = np.flatnonzero(np.max(np.maximum(lo - p, p - hi), axis=1) < 50)
        if not len(ids):
            continue
        a, b, c = world[ids].transpose(1, 0, 2)
        u, v = b - a, c - a
        h = np.cross(rays[:, None, :], v)
        det = (u * h).sum(axis=2)
        det[abs(det) < 1e-10] = np.nan
        f = p - a
        q = np.cross(f, u)
        x = (f * h).sum(axis=2) / det
        y = (rays @ q.T) / det
        depth = (q * v).sum(axis=1) / det
        good = (x >= 0) & (y >= 0) & (x + y <= 1) & (depth > 0.3) & (depth < 50)
        d = np.where(good, depth, 100)
        hit = d.argmin(axis=1)
        np.add.at(votes, ids[hit], d.min(axis=1) < 100)
    return votes


def walls():
    votes = sight()
    result = []
    for i, verts in patches(base):
        # Triangle indices follow the connected patch, not necessarily
        # a contiguous span. Verify by matching the first triangle.
        part = verts.reshape(-1, 3, 5)
        if not np.array_equal(part, tri[i : i + len(part)]):
            continue
        count = votes[i : i + len(part)].sum()
        if count < 3:
            continue
        centre = (verts[:, :3].max(0) + verts[:, :3].min(0))[[0, 2]] * 0.5
        result.append((count, i, verts, centre, nearest(centre)))
    result.sort(key=lambda x: -x[0])
    print(
        "vertical patches",
        len(result),
        "hits",
        sum(r[0] for r in result),
        "all hits",
        votes.sum(),
    )
    for count, i, v, p, src in result[:18]:
        print(i, count, np.round(p, 2), src)
    return result


if __name__ == "__main__":
    walls()
