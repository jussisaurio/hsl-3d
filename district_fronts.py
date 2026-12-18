"""Reviewed openings on rectified survey elevations at 16 pixels per metre.

Coordinates describe openings, not tenants. Skip infill on these façades.
The shape check guards against stale triangle numbers after a new City bake.
"""
iso = "9327-4743-17-74616-37944"
viis = "9327-4743-17-74617-37945"
reviewed = {iso: {372, 662, 765}, viis: {486}}


def bays(name, patch, shape):
    if name == viis and patch == 486:
        assert shape == (378, 882)
        # Paired narrow windows flank the three taller ornamental bays.
        for x in (41, 128, 155, 208, 235, 284, 310, 366, 424, 482,
                  544, 571, 619, 646, 697, 724, 810):
            broad = x in (41, 366, 424, 482, 810)
            width = 25 if broad else 19
            yield x, 124, width, 43
            yield x, 188, width, 42
        for x in (42, 129, 155, 208, 234, 284, 310, 366, 424, 482,
                  544, 571, 618, 646, 696, 724, 811):
            yield x, 61, 20, 33
        for x, w in [(30, 42), (127, 46), (205, 47), (281, 47), (356, 42),
                     (416, 40), (475, 42), (544, 47), (698, 46), (800, 46)]:
            yield x, 260, w, 31
            yield x, 299, w, 51, 0
        yield 630, 278, 25, 68, 2
    elif name == iso and patch == 372:
        assert shape == (310, 150)
        for y in (67, 114, 161, 206):
            for x, w in ((8, 24), (40, 27), (82, 29), (117, 27)):
                yield x, y, w, 27
        for x in (11, 48, 85):
            yield x, 254, 34, 48, 0
        yield 122, 254, 20, 48, 2
    elif name == iso and patch == 662:
        assert shape == (296, 286)
        for y in (73, 128, 185):
            for x in (35, 54, 86, 105, 124, 143, 162, 181, 213, 232):
                yield x, y, 17, 29
        for x in (34, 88, 140, 192, 230):
            yield x, 251, 33, 40, 0
    elif name == iso and patch == 765:
        assert shape == (261, 572)
        for y in (21, 71, 122):
            for x in range(9, 551, 40):
                yield x, y, 38, 21
        for x in (9, 104, 190, 252, 331, 412, 493):
            yield x, 174, 76 if x != 190 else 36, 28, 3


# Reviewed false positives from repeated rows in distorted survey photos.
skip_grid = {
    iso: {634},  # roof projected onto wall
    viis: {141},  # roof
    "9326-4743-17-74615-37944": {22},  # piers between windows
    "9326-4743-17-74614-37945": {106},  # balcony edges
    "9326-4743-16-37307-18973": {24, 1073, 1579},  # balconies
}
