"""Offline proposals for repeated windows on 16-pixel/metre rectified walls."""

import cv2 as cv
import numpy as np


def _signals(rgb, mask):
    g = cv.GaussianBlur(
        cv.cvtColor(rgb, cv.COLOR_BGR2GRAY).astype(np.float32), (3, 3), 0.7
    )
    m = cv.erode(mask, np.ones((7, 7), np.uint8)) > 0
    m[:3] = m[-3:] = False
    m[:, :3] = m[:, -3:] = False
    dx = (np.roll(g, -2, axis=1) - np.roll(g, 2, axis=1)) * m
    dy = (np.roll(g, -2, axis=0) - np.roll(g, 2, axis=0)) * m
    return g, m, dx, dy


def _peaks(v, distance=4, floor=0):
    top = cv.dilate(
        np.asarray(v, np.float32).reshape(-1, 1),
        np.ones((2 * distance + 1, 1), np.uint8),
    )[:, 0]
    return np.flatnonzero((v >= top - 0.0001) & (v > floor))


def _choose(candidates, gap):
    """Select non-overlapping intervals of maximal joint evidence."""
    items = sorted(candidates, key=lambda r: r[1])
    if not items:
        return []
    value = np.zeros(len(items) + 1)
    back = np.zeros(len(items), int)
    ends = np.array([b for a, b, *_ in items])
    starts = np.array([a for a, b, *_ in items])
    previous = np.searchsorted(ends, starts - gap, side="right")
    for i, (_, _, score, *_) in enumerate(items):
        gain = value[previous[i]] + score
        if gain > value[i]:
            value[i + 1] = gain
            back[i] = previous[i]
        else:
            value[i + 1] = value[i]
            back[i] = -1
    chosen = []
    k = len(items) - 1
    while k >= 0:
        if back[k] < 0:
            k -= 1
        else:
            chosen.append(items[k])
            k = back[k] - 1
    return chosen[::-1]


def _rows(g, m, dx, dy, limit):
    coverage = m.mean(axis=1)
    # A window band has repeated jambs over its full height, separated
    # from the adjacent floors by relatively plain spandrels.
    activity = np.minimum(abs(dx), 36).mean(axis=1)
    edges = np.minimum(abs(dy), 42).mean(axis=1)
    rise = np.roll(activity, -3) - np.roll(activity, 3)
    peaks1 = _peaks(edges + 1.6 * rise, 4, 2.4)
    peaks2 = _peaks(edges - 2.2 * rise, 3, 2.4)
    rows = []
    for a in peaks1:
        if a < 8 or a + 16 > limit or coverage[a] < 0.5:
            continue
        for b in peaks2[(peaks2 - a >= 16) & (peaks2 - a <= 52) & (peaks2 < limit + 1)]:
            if coverage[b] < 0.5:
                continue
            above = np.median(activity[max(a - 13, 1) : a - 3])
            below = np.median(activity[b + 4 : b + 14])
            middle = np.median(activity[a + 3 : b - 2])
            gain = middle - 0.5 * (above + below)
            if gain < max(1.05, 0.12 * middle) or min(edges[a], edges[b]) < 2.8:
                continue
            score = (
                (gain + 2.7) ** 0.58
                * np.sqrt(max(0, (edges[a] + rise[a]) * (edges[b] - 2.2 * rise[b])))
                * (b - a) ** 0.15
            )
            score *= min(1.0, (activity[b - 5 : b - 1].mean() + 1.0) / (middle * 0.9))
            rows.append((int(a), int(b), float(score)))
    rows = _choose(rows, 12)
    return [
        r
        for r in rows
        if any(
            34 <= abs((a + b - r[0] - r[1]) / 2) <= 102
            and 0.57 < (b - a) / (r[1] - r[0]) < 1.78
            for a, b, s in rows
        )
    ]


def _find_rows(g, m, dx, dy, limit):
    rows = _rows(g, m, dx, dy, limit)
    if len(rows) < 2:
        return []
    edges = np.minimum(abs(dy), 42).mean(axis=1)
    activity = np.minimum(abs(dx), 36).mean(axis=1)
    median_height = np.median([b - a for a, b, s in rows])
    spans = []
    for i, (a, b, s) in enumerate(rows):
        if len(spans) >= 2:
            y1, _ = spans[-1]
            y0 = spans[-2][0]
            target = y1 * 2 - y0
            if (
                target + median_height < limit
                and abs(target - a) < 15
                and edges[target - 2 : target + 3].max() > edges[a] * 1.65
            ):
                a = int(target - 2 + edges[target - 2 : target + 3].argmax())
                b = int(a + median_height)
        if b - a > median_height * 1.35:
            center = int(a + median_height)
            b = int(center - 4 + edges[center - 4 : center + 5].argmax())
        # If both sash rail and sill recur, prefer the outer edge.
        if b - a < 23 and b + 10 < limit and activity[b + 3 : b + 7].mean() > 3:
            j = int(b + 4 + edges[b + 4 : b + 9].argmax())
            if (
                edges[j] > edges[b] * 0.6
                and activity[b + 1 : b + 4].mean()
                > activity[j + 2 : j + 5].mean() * 1.7
            ):
                b = j
        if spans and ((a + b - sum(spans[-1])) < 74 or a - spans[-1][1] < 8):
            continue
        spans.append((a, b))
    return spans


def _columns(g, m, dx, dy, spans, rgb=None):
    ids = len(spans)
    if ids < 2:
        return [], None
    # Stable jambs are visible over most of each vertical edge, even
    # when adjacent blinds alternate between light and dark.
    edges = np.stack([dx[a + 3 : b - 2].mean(axis=0) for a, b in spans])
    outside = np.stack(
        [
            0.5
            * (
                abs(dx[a - 7 : a - 3]).mean(axis=0)
                + abs(dx[b + 4 : b + 8]).mean(axis=0)
            )
            for a, b in spans
        ]
    )
    inner = np.stack([g[a + 3 : b - 2].mean(axis=0) for a, b in spans])
    trim = np.stack(
        [
            0.5 * (g[a - 7 : a - 3].mean(axis=0) + g[b + 4 : b + 8].mean(axis=0))
            for a, b in spans
        ]
    )
    lintel = np.stack([abs(dy[a - 3 : a + 4]).max(axis=0) for a, b in spans])
    sill = np.stack([abs(dy[b - 3 : b + 4]).max(axis=0) for a, b in spans])
    chroma = np.ptp(rgb, axis=2) if rgb is not None else np.zeros_like(g)
    tint = np.stack([chroma[a + 3 : b - 2].mean(axis=0) for a, b in spans])
    darkness = np.stack([g[a + 3 : b - 2][m[a + 3 : b - 2]].mean() for a, b in spans])
    profile = (np.minimum(abs(edges), 116) - np.minimum(outside, 74) * 0.56).mean(
        axis=0
    )
    peaks = _peaks(profile, 3, 5.0)
    pairs = []
    h = np.median([v - u for u, v in spans])
    for a0 in peaks:
        if a0 < 5:
            continue
        for b0 in peaks[(peaks - a0 >= 11) & (peaks - a0 <= 42)]:
            if b0 > g.shape[1] - 5:
                continue
            if not 0.36 < (b0 - a0) / h < 1.6:
                continue
            a, b = int(a0), int(b0)
            sg1 = edges[:, a]
            sg2 = edges[:, b]
            cx = inner[:, a + 2 : b - 1].mean(axis=1)
            back = trim[:, a + 2 : b - 1].mean(axis=1)
            side1 = inner[:, a - 4 : a - 1].mean(axis=1)
            side2 = inner[:, b + 2 : b + 5].mean(axis=1)
            polarity = np.sign(cx - 0.5 * (side1 + side2))
            support = np.minimum((cx - side1) * polarity, (cx - side2) * polarity)
            signed = (cx - back) * polarity
            ends = np.minimum(sg1 * polarity, -sg2 * polarity)
            top = lintel[:, a + 2 : b - 1].mean(axis=1)
            bottom = sill[:, a + 2 : b - 1].mean(axis=1)
            # Opposing jambs, plus an independent response at one horizontal edge.
            horiz = np.maximum(top, bottom)
            side = np.sqrt(np.minimum(abs(sg1), 60) * np.minimum(abs(sg2), 60))
            v = signed.clip(-20, 50)
            hard = (ends >= 4) & (v > 3) & (horiz > 8) & (support > 2)
            weak = ((ends > 1) & (v > 7) & (horiz > 7)) | (
                (support > 5) & (v > 6) & (horiz > 10) & (side > 4)
            )
            weak |= (ends > 12) & (v > -5) & (horiz > 15) & (support > 6)
            # Some panes have dark blinds on one side and pale blinds on the other.
            mixed = (
                (horiz > 11)
                & (side > 7)
                & (abs(cx - back) > 8)
                & (abs(sg1) > 4)
                & (abs(sg2) > 4)
            )
            valid = np.array([m[u + 1 : v - 1, a:b].all() for u, v in spans])
            ok = (weak | hard | mixed) & valid
            certain = (weak | hard) & valid
            if certain.sum() < 1 or ok.sum() < 2:
                continue
            score = (
                side.clip(0, 70) * 0.55
                + ends.clip(0, 84) * 0.92
                + support.clip(0, 40) * 0.34
                + v.clip(0, 40) * 0.63
                + np.minimum(top, bottom).clip(0, 36) * 0.3
            )
            # Tinted plaster and brick between the openings can mimic window
            # geometry in contrast-inverted photos. Reward coherent lintels,
            # neutral glass and recesses more than broad patches of masonry.
            saturation = tint[:, a + 2 : b - 1].mean(axis=1)
            glass = 1 - np.clip((saturation - 13) / 29.0, 0, 0.84)
            head = np.clip((top + 4.0) / (bottom + 8.0), 0.25, 1.0)
            neutral = np.clip(1.0 - (cx - darkness) / 85.0, 0.60, 1.35)
            score *= glass * head**0.38 * neutral**0.6
            score = (score * (0.14 + 0.56 * ok + 0.30 * certain) * valid).sum() * (
                (b - a) / 20
            ) ** 0.57
            pairs.append((a, b, float(score), ok, certain.sum()))
    if not pairs:
        return [], None
    histogram = np.zeros(50)
    for a, b, score, ok, count in pairs:
        histogram[b - a] += score * count
    kernel = np.array([0.1, 0.5, 1, 0.5, 0.1])
    frequency = np.convolve(histogram, kernel, mode="same")
    frequency /= frequency.max()
    pairs = [
        (
            a,
            b,
            score
            * (0.8 + 0.6 * frequency[b - a])
            * (0.82 if (b - a) / h < 0.57 or (b - a) / h > 1.3 else 1.0),
            ok,
        )
        for a, b, score, ok, count in pairs
    ]
    chosen = _choose(pairs, 2)
    if len(chosen) >= 9:
        sizes = np.array([b - a for a, b, s, ok in chosen])
        median = np.median(sizes)
        if np.mean(abs(sizes - median) < median * 0.18) >= 0.62:
            chosen = _choose(
                [
                    (
                        a,
                        b,
                        s
                        * max(
                            0.18,
                            1.0 - max(0.0, abs((b - a) / median - 1.0) - 0.18) * 1.6,
                        ),
                        ok,
                    )
                    for a, b, s, ok in pairs
                ],
                2,
            )
    return chosen, edges


def _regular(cols, edges):
    if not cols:
        return []
    widths = [b - a for a, b, *_ in cols]
    median = np.median(widths)
    score = np.median([s for a, b, s, _ in cols])
    regular = np.mean(abs(np.array(widths) - median) < median * 0.18) >= 0.65
    result = []
    i = 0
    while i < len(cols):
        a, b, s, ok = cols[i]
        i += 1
        if s < 55:
            continue
        if s < 0.31 * score:
            # Wider ornamental bays can score below the dominant narrow
            # windows. Require two strong jambs on three floors and
            # opposite edge directions on at least one of those floors.
            left, right = edges[:, a], edges[:, b]
            strong = np.minimum(abs(left), abs(right)) >= 8
            if strong.sum() < 3 or not (strong & (left * right < 0)).any():
                continue
        if regular:
            # Merge a tightly spaced pair of half-width lights when this
            # matches the other bays on the same elevation.
            if i < len(cols) and b - a < median * 0.65:
                c, d, _, k = cols[i]
                if c - b <= 6 and abs(d - a - median) < median * 0.14:
                    b = d
                    ok = ok | k
                    i += 1
            if (b - a) > median * 1.72:
                continue
            if (b - a) < median * 0.64:
                # A bright divider can hide one jamb. Look for its outer
                # edge at the independently estimated bay width.
                width = round(median)
                lo = result[-1][1] + 3 if result else 5
                hi = cols[i][0] - 3 if i < len(cols) else edges.shape[1] - 5
                best = 0
                candidate = None
                for x, y in [(b - width + j, b) for j in range(-2, 3)] + [
                    (a, a + width + j) for j in range(-2, 3)
                ]:
                    if x >= lo and y <= hi:
                        value = np.minimum(abs(edges[:, x]), abs(edges[:, y])).clip(
                            0, 35
                        )
                        if (value > 6).sum() >= 2 and value.sum() > best:
                            candidate = x, y
                            best = value.sum()
                if not candidate:
                    continue
                a, b = candidate
        result.append((a, b, s, ok))
    return result


def repeated_windows(rgb, mask, clearance=64):
    """Propose aligned rectified (left,top,width,height) boxes in pixel units."""
    h, w = mask.shape
    if w < 69 or h < clearance + 58:
        return []
    g, m, dx, dy = _signals(rgb, mask)
    rows = _find_rows(g, m, dx, dy, h - clearance)
    cols, edges = _columns(g, m, dx, dy, rows, rgb)
    cols = _regular(cols, edges)
    if len(cols) < 3:
        return []
    accepted = []
    for i, (y, v) in enumerate(rows):
        if sum(int(ok[i]) for x, u, s, ok in cols) < len(cols) * 0.57:
            continue
        strip = []
        for x, u, s, ok in cols:
            if x < 5 or u > w - 5 or v > h - clearance:
                continue
            if not m[y:v, x:u].all():
                continue
            if not ok[i]:
                # Reflections can reverse polarity along a single jamb.
                # A median rejects isolated strong edges across the pane.
                contrast = np.median(abs(dx[y + 2 : v - 2, [x, u]]), axis=0)
                horizontal = np.minimum(
                    abs(dy[y - 3 : y + 4, x + 2 : u - 1]).max(axis=0), 48
                ).mean()
                if horizontal < 8 or ok.sum() < 2:
                    continue
                if min(contrast) < 5 and (
                    ok.sum() < 3 or horizontal < 12 or max(contrast) < 12
                ):
                    continue
            b, gc, r = rgb[y:v, x:u].mean(axis=(0, 1))
            if gc > max(b, r) + 6:
                continue
            strip.append((int(x), int(y), int(u - x), int(v - y)))
        if len(strip) >= max(2, len(cols) * 0.42):
            accepted.append(strip)
    if len(accepted) < 2:
        return []
    return [rect for strip in accepted for rect in strip]


def regular_grid(rgb, mask):
    """High precision fallback for a wall with no accepted window group."""
    boxes = repeated_windows(rgb, mask)
    if len(boxes) < 10:
        return []
    xs = {x for x, y, w, h in boxes}
    ys = {y for x, y, w, h in boxes}
    if len(xs) < 4 or len(ys) < 3 or len(boxes) < 0.8 * len(xs) * len(ys):
        return []
    widths = np.array([w for x, y, w, h in boxes])
    median = np.median(widths)
    if np.mean(abs(widths - median) <= median * 0.25) < 0.8:
        return []
    if any(not (9 <= w <= 46 and 16 <= h <= 60) for x, y, w, h in boxes):
        return []
    return boxes
