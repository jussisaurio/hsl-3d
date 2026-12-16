"""Find repeated, approximately rectangular windows in municipal wall photos."""

import cv2 as cv
import numpy as np
from pathlib import Path
import json
import sys

root = Path("public/city")
pixels = 16
# Reviewed display windows in the same 16 px/m wall coordinates as windows().
# Negative ids store group and type in the same 32-byte opening record.
storefronts = json.loads(Path("storefronts.json").read_text())


def project(v, span, image):
    # Recover the 2D facade plane, rejecting folds, sloped roofs and seams.
    a, b, s, t, u, w = span[:6]
    v = v[a : a + b].astype(float)
    xyz = v[:, :3].reshape(-1, 3, 3)
    weights = np.cross(xyz[:, 1] - xyz[:, 0], xyz[:, 2] - xyz[:, 0])
    axis = weights.sum(axis=0)
    if np.linalg.norm(axis) < 50:
        return
    axis /= np.linalg.norm(axis)
    if abs(axis[1]) > 0.015:
        return
    n = axis[[0, 2]]
    n = n / np.linalg.norm(n)
    right = np.array([n[1], -n[0]])
    ground = v[:, [0, 2]]
    depth = ground @ n
    if np.ptp(depth) > 0.04:
        return
    p = ground @ right
    top = v[:, 1].max()
    xy = np.stack([p - p.min(), top - v[:, 1]], axis=1) * pixels
    width, height = np.ceil(xy.max(axis=0)).astype(int)
    if min(width, height) < 60:
        return
    uv = (v[:, 3:5] * [s, t] + [u, w]) * image.shape[1::-1] - 0.5
    # Interpolate within each original triangle. Ground vertices can have
    # been lowered to meet the terrain, so one affine fit is insufficient.
    tex = np.full((height, width, 2), -1, dtype=np.float32)
    mask = np.zeros((height, width), np.uint8)
    for tri, coords in zip(xy.reshape(-1, 3, 2), uv.reshape(-1, 3, 2)):
        if abs(cv.contourArea(tri.astype("f"))) < 1:
            continue
        M = cv.getAffineTransform(tri.astype("f"), coords.astype("f"))
        x, y, dx, dy = cv.boundingRect(tri.astype("f"))
        dx = min(width - x, dx)
        dy = min(height - y, dy)
        if dx <= 0 or dy <= 0:
            continue
        region = np.zeros((dy, dx), np.uint8)
        cv.fillConvexPoly(region, np.rint(tri - [x, y]).astype("int32"), 255)
        j, i = np.nonzero(region)
        tex[j + y, i + x] = np.column_stack([i + x, j + y]) @ M[:, :2].T + M[:, 2]
        mask[j + y, i + x] = 255
    rgb = cv.remap(image, tex, None, cv.INTER_LINEAR)

    def world(x, y):
        gx, gz = n * depth.mean() + right * (p.min() + x / pixels)
        return gx, top - y / pixels, gz

    return rgb, mask, n, world


def detect(rgb, mask):
    gray = cv.cvtColor(rgb, cv.COLOR_BGR2GRAY).astype(np.float32)
    gray = cv.GaussianBlur(gray, (3, 3), 0.67)
    outer = cv.boxFilter(gray, -1, (49, 37))
    inside = cv.erode(mask, np.ones((7, 7), np.uint8))
    # A window is darker than its masonry surround. Close narrow muntins
    # but retain solid pilasters between openings.
    found = []
    for threshold in [0.235, 0.145, 0.32, 0.075, 0.405]:
        dark = ((gray < outer * (1 - threshold) - 1.2) & (inside != 0)).astype(np.uint8)
        dark = cv.morphologyEx(dark, cv.MORPH_CLOSE, np.ones((5, 5), np.uint8))
        dark = cv.morphologyEx(dark, cv.MORPH_OPEN, np.ones((5, 5), np.uint8))
        _, _, stats, _ = cv.connectedComponentsWithStats(dark)
        for x, y, w, h, area in stats[1:]:
            if not (
                10 <= w <= 46
                and 16 <= h <= 60
                and 0.29 < w / h < 1.46
                and area > 0.63 * w * h
            ):
                continue
            if inside[y : y + h, x : x + w].min() == 0:
                continue
            if any(
                abs(x + w / 2 - a - c / 2) < (w + c) * 0.46
                and abs(y + h / 2 - b - d / 2) < (h + d) * 0.46
                for a, b, c, d in found
            ):
                continue
            found.append([int(x), int(y), int(w), int(h)])
    for x, y, w, h in found:
        along = 0
        stack = 0
        for a, b, c, d in found:
            if a == x and b == y:
                continue
            if not (0.57 < w / c < 1.76 and 0.61 < h / d < 1.64):
                continue
            if abs(y + h / 2 - b - d / 2) < h * 0.24 and abs(a - x) < 155:
                along += 1
            if abs(x + w / 2 - a - c / 2) < w * 0.36 and abs(y - b) < 166:
                stack += 1
        if along + stack >= 3 and along >= 1 and (stack > 0 or along >= 3):
            yield x, y, w, h


def windows(key, start, rgb, mask):
    # Three surveyed street elevations have strong shadow, scaffolding or
    # attached signs. Coordinates measured on the 16 px/m rectified walls.
    if key == "17-74618-37940" and start == 0:
        assert rgb.shape[:2] == (459, 714), rgb.shape
        for y, h in [(115, 37), (186, 35)]:
            for a in [46, 280, 357, 434, 668]:
                for offset, width in [(-20, 11), (0, 17), (20, 11)]:
                    yield a + offset - width / 2, y, width, h
            for x in [107, 144, 182, 219, 495, 532, 570, 607]:
                yield x - 10, y, 20, h
        for x in [106, 145, 182, 220, 266, 296, 344, 374, 421, 451, 495, 533, 570, 606]:
            yield x - 10, 252, 20, 36
        return
    if key == "17-74618-37941" and start == 522:
        assert 470 <= rgb.shape[1] <= 480
        for y, h in [(34, 31), (87, 29), (141, 31), (196, 31), (250, 31), (305, 30)]:
            for j in range(15):
                yield 18 + j * 30.25, y, 14, h
        return
    if key == "17-74618-37941" and start == 948:
        assert 482 <= rgb.shape[1] <= 490
        for y in [22, 76, 130, 184, 238]:
            for x in [20, 55, 89, 134, 170, 204, 249, 283, 318, 364, 398, 433]:
                if y == 238 and x >= 249:
                    continue
                yield x, y, 30, 36 if y == 22 and x <= 170 else 44
        return
    yield from detect(rgb, mask)


def process(name, groups, debug):
    data = np.fromfile(root / "detail" / (name + ".bin"), "<f4").reshape(-1, 5)
    results = []
    for number, g in enumerate(groups):
        image = cv.imread(str(root / "walls" / (g["key"] + ".webp")))
        for span in g["spans"]:
            wall = project(data, span, image)
            if wall is None:
                continue
            rgb, mask, n, world = wall
            for x, y, w, h, *kind in storefronts.get(name, {}).get(str(span[0]), []):
                assert 0 <= x < x+w <= mask.shape[1]+.01 and 0 <= y < y+h <= mask.shape[0]
                style = ["display", "sign", "door", "lobby"].index(kind[0] if kind else "display")
                group = ~(4 * number + style)
                results.append([group, *world(x+w/2, y+h/2), *n, w/pixels, h/pixels])
            for x, y, w, h in windows(name, span[0], rgb, mask):
                if y + h > rgb.shape[0] - pixels * 4:
                    continue
                b, g, r = rgb[int(y) : int(y + h), int(x) : int(x + w)].mean(
                    axis=(0, 1)
                )
                if g > r + 6 and g > b + 6:
                    continue
                results.append(
                    [number, *world(x + w / 2, y + h / 2), *n, w / pixels, h / pixels]
                )
                if debug and "--raw" not in sys.argv:
                    cv.rectangle(
                        rgb,
                        (round(x), round(y)),
                        (round(x + w), round(y + h)),
                        (0, 128, 255),
                        1,
                    )
            if debug and rgb.shape[1] > 300 and (span[8] > 705 and span[8] < 820):
                cv.imwrite("/tmp/diag-" + name + "-" + str(span[0]) + ".jpg", rgb)
    return np.array(results, dtype="<f4")


if __name__ == "__main__":
    index = json.loads((root / "walls/index.json").read_text())
    debug = "--inspect" in sys.argv
    folder = root / "openings"
    folder.mkdir(exist_ok=True)
    for name, groups in index.items():
        if debug and name not in ("17-74618-37940", "17-74618-37941"):
            continue
        rows = process(name, groups, debug)
        print(name, len(rows), flush=True)
        if not debug:
            rows.tofile(folder / (name + ".bin"))
