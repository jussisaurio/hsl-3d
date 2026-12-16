"""Find missing panes in existing surveyed rows without moving old openings.

Run after openings.py and district_openings.py. Use --inspect to review the
proposed additions on rectified survey images without changing any tiles.
"""

from concurrent.futures import ProcessPoolExecutor
from itertools import repeat
from hashlib import sha256
import json
from pathlib import Path
import sys

import cv2 as cv
import numpy as np

from district_openings import patches, recover
from openings import detect, pixels, project, root

native = json.loads((root / "walls/index.json").read_text())
ledger = Path("window-infill.json")
previous = json.loads(ledger.read_text()) if ledger.exists() else {}
# These walls have fitted geometry, obstructions or manually surveyed openings.
custom = {
    "18-149234-75875": {21, 258, 279, 656},
    "17-74619-37937": {777},  # scaffolding and dark spandrels
    "17-74618-37940": {0},
    "17-74618-37941": {522, 948},
    "9326-4741-15-18652-9482": {256},
}


def frames(name):
    data = np.fromfile(root / "detail" / (name + ".bin"), "<f4").reshape(-1, 5)
    if name in native:
        for i, group in enumerate(native[name]):
            image = cv.imread(str(root / "walls" / (group["key"] + ".webp")))
            for span in group["spans"]:
                yield i, span[0], project(data, span, image)
    else:
        image = cv.imread(str(root / "detail" / (name + ".webp")))
        for i, patch in patches(data):
            yield i, i, project(patch, (0, len(patch), 1, 1, 0, 0), image)


def existing(rows, group, n, world, width):
    # A native texture page can hold several disjoint walls. Project only
    # openings on this plane, including door and shop masks for exclusion.
    ids = rows[:, 0].astype(int)
    index = np.where(ids < 0, ~ids >> 2, ids)
    x, y, z = world(0, 0)
    same = rows[(index == group) & (rows[:, 4:6] @ n > 0.9999)]
    result = []
    for _, a, b, c, _, _, w, h in same:
        if abs((a - x) * n[0] + (c - z) * n[1]) > 0.04:
            continue
        u = ((a - x) * n[1] - (c - z) * n[0] - w / 2) * pixels
        if -1 <= u <= width:
            result.append(
                (round(u), round((y - b - h / 2) * pixels), w * pixels, h * pixels)
            )
    return result


def lower_floor(rgb, mask, upper):
    # Require two matching windows above and a repeat on the same storey.
    # This leaves shop displays, doorways and isolated shadows alone.
    row = []
    for x, y, w, h in detect(rgb, mask):
        clearance = len(mask) - y - h
        if not 19 <= clearance < 4 * pixels:
            continue
        offsets = [
            y - b
            for a, b, c, d in upper
            if abs(x + w / 2 - a - c / 2) < 4
            and 0.73 < w / c < 1.38
            and 0.76 < h / d < 1.32
            and b + d < y - 3
        ]
        if len(offsets) < 2 or min(offsets) > 86:
            continue
        blue, green, red = rgb[y : y + h, x : x + w].mean(axis=(0, 1))
        if green > max(red, blue) + 6:
            continue
        row.append((x, y, w, h))
    for x, y, w, h in row:
        if (
            sum(
                abs(y - b) < 5 and abs(y + h - b - d) < 6 and abs(x - a) < 170
                for a, b, c, d in row
            )
            >= 3
        ):
            yield x, y, w, h


def fill(name, inspect):
    path = root / "openings" / (name + ".bin")
    source = path.read_bytes()
    rows = np.frombuffer(source, "<f4").reshape(-1, 8)
    # Never promote predicted panes into anchors on a second bake. A fresh
    # upstream photo extraction has a different hash and starts a new base.
    if name in previous:
        count, digest = previous[name]
        if sha256(source).hexdigest() == digest:
            rows = rows[:count]
    extra = []
    for group, key, frame in frames(name):
        if frame is None or key in custom.get(name, ()):
            continue
        rgb, mask, n, world = frame
        if len(mask) < 142:
            continue
        found = existing(rows, group, n, world, mask.shape[1])
        upper = [r for r in found if r[1] + r[3] <= len(mask) - 4 * pixels]
        if len(upper) < 6:
            continue
        # The district bake already runs recover. Apply the same four-sided
        # masonry contrast check to gaps in downtown upper floors.
        boxes = recover(rgb, mask, upper) if name in native else []
        lower = list(lower_floor(rgb, mask, upper))
        boxes.extend(lower)
        # Fill a gap in a confirmed lower row only if all four edges are
        # supported by masonry. Never infer a new floor from columns alone.
        if len(lower) >= 3:
            for x, y, w, h in recover(rgb, mask, upper + lower, clearance=19):
                if y + h > len(mask) - 4 * pixels and any(
                    abs(y - b) < 5 and abs(y + h - b - d) < 6 and abs(x - a) < 110
                    for a, b, c, d in lower
                ):
                    boxes.append((x, y, w, h))
        accepted = []
        for x, y, w, h in boxes:
            if h < 19 or w < 10:
                continue
            if any(
                min(x + w, a + c) > max(x, a) and min(y + h, b + d) > max(y, b)
                for a, b, c, d in found + accepted
            ):
                continue
            accepted.append((x, y, w, h))
            extra.append(
                [group, *world(x + w / 2, y + h / 2), *n, w / pixels, h / pixels]
            )
            if inspect:
                cv.rectangle(rgb, (x, y), (x + w, y + h), (0, 195, 255), 1)
        if inspect and accepted:
            cv.imwrite(str(inspect / f"{name}-{key}.jpg"), rgb)
        if accepted:
            print(
                name,
                key,
                len(accepted),
                np.round(world(accepted[0][0], len(mask)), 1),
                np.round(n, 3),
                flush=True,
            )
    return rows.tobytes(), np.asarray(extra, dtype="<f4").tobytes()


if __name__ == "__main__":
    cv.setNumThreads(1)
    inspect = Path("/tmp/infill") if "--inspect" in sys.argv else None
    if inspect:
        inspect.mkdir(exist_ok=True)
    index = Path("district-openings.json")
    district = json.loads(index.read_text())
    names = [s for s in sys.argv[1:] if not s.startswith("--")]
    names = names or [*native, *district]
    with ProcessPoolExecutor(
        max_workers=4, initializer=cv.setNumThreads, initargs=(1,)
    ) as pool:
        updates = dict(zip(names, pool.map(fill, names, repeat(inspect))))
    if not inspect:
        for name, (base, extra) in updates.items():
            path = root / "openings" / (name + ".bin")
            result = base + extra
            if result != path.read_bytes():
                path.write_bytes(result)
            if extra:
                previous[name] = [len(base) // 32, sha256(result).hexdigest()]
            else:
                previous.pop(name, None)
            if name in district:
                district[name] = len(result) // 32
        index.write_text(json.dumps(district, indent=2, sort_keys=True) + "\n")
        ledger.write_text(json.dumps(previous, indent=2, sort_keys=True) + "\n")
