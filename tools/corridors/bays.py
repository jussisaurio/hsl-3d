"""Reviewed survey bays. Coordinates are centres in a 16 px/m rectified wall."""

from repeated_openings import repeated_windows

# Exact registered page IDs. Never apply a review to a different district.
north = "9327-4740-15-18655-9481"
karhu = "9327-4741-15-18655-9482"
toolo = "9326-4741-15-18652-9482"
south = "9326-4741-15-18652-9483"
hanken = "9326-4742-15-18652-9484"
pages = [north, karhu, toolo, south, hanken]


def grid(xs, ys, w, h):
    for y in ys:
        for x in xs:
            yield int(x - w / 2), int(y - h / 2), w, h


def proposals(page, i, rgb, mask):
    # Reuse the detector where repeated windows coincide with photo edges.
    # Do not infer openings from continuous bands, awnings, balconies or trees.
    if (page, i) in {
        (north, 2104),
        (north, 2948),
        (north, 2525),
        (karhu, 386),
        (south, 1795),
        (south, 597),
        (hanken, 5415),
    }:
        for x, y, w, h in repeated_windows(rgb, mask, clearance=48):
            if (page, i) == (north, 2104) and x < 170 and y > 240:
                continue
            if (page, i) == (south, 597) and 75 < x < 130:
                continue
            if (page, i) == (hanken, 5415) and y < 40:
                continue
            yield x, y, w, h
        if (page, i) == (south, 597):
            yield from grid([317], [350], 30, 29)
            yield from grid([92], [188, 242, 296, 349, 404], 30, 30)
        return
    # Reviewed grids where low contrast, painted trim or split muntins
    # caused incomplete rows or misidentified the centres of columns.
    if page == north:
        if i == 160:
            yield from grid([40, 107, 174, 240, 307, 374, 440, 506, 572], [40], 23, 24)
            yield from grid(
                [40, 107, 174, 240, 307, 374, 440, 506, 572],
                [91, 145, 200, 254, 309],
                24,
                29,
            )
        if i == 1918:
            yield from grid([64, 212], [88, 141, 194, 246, 299, 351], 23, 26)
            yield from grid([132], [88, 141, 194, 246, 299, 351], 33, 26)
    if page == toolo:
        if i == 515:
            yield from grid(
                [22, 71, 120, 168, 216, 264, 312, 360, 407, 454, 503, 551, 601],
                [33, 88, 141, 194, 247],
                18,
                25,
            )
        if i == 646:
            yield from grid([32, 248, 306, 528], [45, 101, 155, 210, 265], 40, 23)
            yield from grid(
                [90, 141, 192, 367, 418, 469], [46, 101, 155, 210, 265], 22, 22
            )
        if i == 7268:
            yield from grid([50], [23, 74, 127, 180, 233], 20, 22)
    if page == south and i == 1445:
        yield from grid([98], [91, 145, 199, 253, 307, 360], 29, 29)
    if page == hanken:
        if i == 4952:
            yield from grid(
                [51, 113, 177, 240, 304, 368, 432], [60, 110, 162, 212], 23, 26
            )
        if i == 2658:
            yield from grid([52], [78, 127, 178, 229], 22, 25)
        if i == 2568:
            yield from grid([12, 78], [71, 121, 172, 221], 22, 26)
        if i == 7877:
            yield from grid([45], [45, 96, 150, 205], 31, 32)
        if i == 4157:
            yield from grid([15, 33, 96], [43, 100, 151, 207], 13, 30)
        if i == 1246:
            yield from grid([101, 419], [41], 25, 32)
            yield from grid([32, 173, 234, 292, 349, 482], [41, 98, 152, 214], 25, 32)
        if i == 4652:
            yield from grid([41, 110, 176, 231, 278], [59, 111, 164, 215], 19, 25)
