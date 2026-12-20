"""Extract window groups from the remaining packed Helsinki detail pages."""

import sys
import json
from pathlib import Path
import cv2 as cv
import numpy as np
from openings import project, detect, root, pixels
from repeated_openings import regular_grid
from district_fronts import reviewed, bays, skip_grid


def patches(data):
    tri = data.reshape(-1, 3, 5)
    v = tri[:, :, :3].astype(float)
    normal = np.cross(v[:, 1] - v[:, 0], v[:, 2] - v[:, 0])
    length = np.linalg.norm(normal, axis=1)
    normal /= np.maximum(length[:, None], 1e-8)
    valid = (np.abs(normal[:, 1]) < 0.015) & (length > 0.005)
    valid &= np.all(np.ptp(tri[:, :, 3:], axis=1) > 0, axis=1)
    # Disconnected, coplanar buildings need separate rectangles. Municipal
    # triangles share both XYZ and UVs at each internal edge of a photo.
    groups = {}
    parent = {}

    def leader(i):
        while parent[i] != i:
            parent[i] = parent[parent[i]]
            i = parent[i]
        return i

    for i in np.flatnonzero(valid):
        parent[i] = i
        for vertex in tri[i]:
            key = vertex.tobytes()
            j = groups.get(key)
            if j is not None and normal[i] @ normal[j] > 0.99999:
                parent[leader(i)] = leader(j)
            groups[key] = i
    patches = {}
    for i in parent:
        patches.setdefault(leader(i), []).append(i)
    for indices in patches.values():
        if len(indices) < 2 or length[indices].sum() < 100:
            continue
        yield indices[0], tri[indices].reshape(-1, 5)


def recover(rgb, mask, found, clearance=4 * pixels):
    """Test row/column intersections against the photograph, never extrapolate a floor."""
    if len(found) < 8:
        return []
    gray = cv.cvtColor(rgb, cv.COLOR_BGR2GRAY)
    centers = np.array([(x + w / 2, y + h / 2, w, h) for x, y, w, h in found])

    def groups(axis, tolerance, minimum):
        for v in np.unique(centers[:, axis]):
            aligned = centers[np.abs(centers[:, axis] - v) <= tolerance]
            if len(aligned) >= minimum and v == aligned[:, axis].min():
                yield aligned

    columns = list(groups(0, 5, 2))
    extra = []
    for row in groups(1, 5, 3):
        cy = np.median(row[:, 1])
        for column in columns:
            cx = np.median(column[:, 0])
            if min(abs(row[:, 0] - cx)) > 108 or min(abs(column[:, 1] - cy)) > 102:
                continue
            w = int(np.median(column[:, 2]))
            h = int(np.median(row[:, 3]))
            if not (0.32 < w / h < 1.46):
                continue
            if any(
                abs(cx - x - a / 2) < (a + w) * 0.49
                and abs(cy - y - b / 2) < (b + h) * 0.49
                for x, y, a, b in found + extra
            ):
                continue
            x, y = round(cx - w / 2), round(cy - h / 2)
            if (
                min(x, y) < 6
                or y + h > len(gray) - clearance
                or x + w + 6 > gray.shape[1]
            ):
                continue
            if mask[y - 5 : y + h + 5, x - 5 : x + w + 5].min() == 0:
                continue
            # A dark rectangle bounded on both sides by lighter masonry.
            patch = gray[y : y + h, x : x + w]
            left = gray[y : y + h, x - 6 : x - 1].mean()
            right = gray[y : y + h, x + w + 1 : x + w + 6].mean()
            center = patch.mean()
            if min(left, right) < center * 1.065 + 2:
                continue
            lintel = gray[y - 6 : y - 1, x : x + w].mean()
            sill = gray[y + h + 1 : y + h + 6, x : x + w].mean()
            if (
                max(lintel, sill) < center * 1.09 + 3
                or min(lintel, sill) < center * 0.94
            ):
                continue
            b, g, r = rgb[y : y + h, x : x + w].mean(axis=(0, 1))
            if g > max(r, b) + 6:
                continue
            extra.append((x, y, w, h))
    return extra


def ruusulankatu():
    # Rectified photo at 16 px/m. Recesses to the right of each balcony
    # are projected shadows. White blinds defeat the contrast detector.
    for y in [29, 75, 120, 166, 211, 256]:
        for x in [178, 360, 542]:
            yield x - 17, y - 11, 34, 22
        for x in [29, 750]:
            yield x - 11, y - 14, 22, 30
        yield 705, y - 11, 9, 22
        if y > 29:
            for x in [89, 274, 456, 638]:
                yield x - 9, y - 12, 18, 33
            for x in [220, 403, 585]:
                yield x - 13, y - 10, 26, 22


station_front = json.loads((Path(__file__).parent / "domain/station-front.json").read_text())


def station_bays(patch):
    front = station_front
    if patch == front["triangle"]:
        assert pixels == front["pixelsPerMetre"]
        for i, name in enumerate(front["bays"]):
            x = round(front["firstLeftPx"] + i * front["pitchPx"])
            for y, h in front["upperLightsPx"]:
                yield x, y, front["widthPx"], h
            lower = front["profiles"][name].get("lowerLightPx")
            if lower:
                y, h = lower
                yield x + 1, y, front["widthPx"], h
    elif patch == 21:
        for i in range(8):
            x = 13 + 56 * i
            yield x, 58, 34, 31
            yield x, 122, 34, 33
            if i < 4:
                yield x, 187, 34, 40
    elif patch == 279:
        # Clock and canopy obscure the last columns. Preserve the stairwell.
        for i in range(6):
            x = 286 + 56 * i
            yield x, 131, 34, 31
            if i < 5:
                yield x, 196, 34, 33
            if i < 3:
                yield x, 262, 34, 41
    elif patch == 656:
        for i in range(6):
            x = 5 + 56 * i
            yield x, 56, 34, 30
            yield x, 120, 34, 34
            yield x, 186, 34, 39


def process(name, inspect=False, repeated=False):
    data = np.fromfile(root / "detail" / (name + ".bin"), "<f4").reshape(-1, 5)
    image = cv.imread(str(root / "detail" / (name + ".webp")))
    results = []
    for i, patch in patches(data):
        frame = project(patch, (0, len(patch), 1, 1, 0, 0), image)
        if frame is None:
            continue
        rgb, mask, n, world = frame
        if i in reviewed.get(name, ()):
            for x, y, w, h, *shop in bays(name, i, mask.shape):
                assert 0 <= x < x + w <= mask.shape[1] and 0 <= y < y + h <= mask.shape[0]
                group = ~(i * 4 + shop[0]) if shop else i
                results.append([group, *world(x + w/2, y + h/2), *n, w/pixels, h/pixels])
            continue
        found = []
        for x, y, w, h in detect(rgb, mask):
            if y + h > rgb.shape[0] - pixels * 4:
                continue
            b, g, r = rgb[y : y + h, x : x + w].mean(axis=(0, 1))
            if g > r + 6 and g > b + 6:
                continue
            found.append((x, y, w, h))
        if name == "9326-4741-15-18652-9482" and i == 256:
            assert rgb.shape[:2] == (338, 776)
            found = list(ruusulankatu())
        elif name == station_front["page"] and i in (21, station_front["triangle"], 279, 656):
            found = list(station_bays(i))
        elif len(found) >= 4:
            found.extend(recover(rgb, mask, found))
        elif repeated and i not in skip_grid.get(name, ()):
            grid = regular_grid(rgb, mask)
            if not grid or any(
                not any(a - 3 <= x + w/2 <= a + c + 3 and b - 3 <= y + h/2 <= b + d + 3
                        for a, b, c, d in grid) for x, y, w, h in found
            ):
                continue
            print("grid", name, i, len(grid))
            found = grid
        else:
            continue
        for x, y, w, h in found:
            results.append(
                [i, *world(x + w / 2, y + h / 2), *n, w / pixels, h / pixels]
            )
            if inspect:
                cv.rectangle(rgb, (x, y), (x + w, y + h), (0, 128, 255), 1)
        if inspect:
            cv.imwrite(f"/tmp/window-{name}-{i}-{len(found)}.jpg", rgb)
    return np.array(results, dtype="<f4")


if __name__ == "__main__":
    cv.setNumThreads(1)
    debug = "--inspect" in sys.argv
    names = [s for s in sys.argv[1:] if not s.startswith("--")]
    if not names:
        native = json.loads((root / "walls/index.json").read_text())
        names = sorted(
            p.stem
            for p in (root / "detail").glob("*.bin")
            if p.stem != "sections" and p.stem not in native
        )
    dest = root / "openings"
    dest.mkdir(exist_ok=True)
    index = {}
    for name in names:
        rows = process(name, debug)
        print(name, len(rows), flush=True)
        if len(rows) and not debug:
            rows.tofile(dest / (name + ".bin"))
            index[name] = len(rows)
    if not debug:
        dest_index = Path("district-openings.json")
        if len(sys.argv) > 1:
            previous = json.loads(dest_index.read_text())
            for key in names:
                if key not in index:
                    previous.pop(key, None)
            previous.update(index)
            index = previous
        dest_index.write_text(json.dumps(index, indent=2, sort_keys=True) + "\n")
