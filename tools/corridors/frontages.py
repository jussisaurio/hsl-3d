"""Street bays reviewed against rectified crops and the local terrain profile.

A band gives top, bottom, then x intervals. Horizontal and vertical endpoints
are exclusive on the far edge. All coordinates use 16 pixels per metre.
Only infer architecture. No survey sign is interpreted as a current tenant.
"""

from bays import hanken, karhu, north, south, toolo

DISPLAY, DOOR, LOBBY = 0, 2, 3


def band(style, top, bottom, *bays):
    for left, right in bays:
        yield left, top, right - left, bottom - top, style


def frontage(page, triangle):
    if page == north and triangle == 160:
        yield from band(
            LOBBY,
            351,
            387,
            (24, 56),
            (90, 122),
            (127, 155),
            (224, 255),
            (288, 325),
            (357, 389),
        )
        yield from band(DOOR, 358, 393, (67, 81))
        yield from band(DOOR, 357, 391, (199, 213))
        yield from band(DOOR, 355, 388, (400, 414))
        yield from band(LOBBY, 346, 381, (489, 521), (555, 586))
    if page == toolo and triangle == 515:
        yield from band(LOBBY, 279, 318, (7, 39), (55, 87))
        yield from band(
            LOBBY, 279, 329, *[(x, x + 33) for x in (151, 200, 248, 296, 344, 392, 440)]
        )
        yield from band(DOOR, 279, 338, (104, 135))
        yield from band(DOOR, 279, 335, (488, 520))
    if page == toolo and triangle == 646:
        yield from band(LOBBY, 302, 327, (13, 46), (126, 155), (400, 435))
        yield from band(DOOR, 303, 346, (55, 72))
        yield from band(DISPLAY, 303, 341, (74, 113))
        yield from band(DISPLAY, 304, 346, (161, 202), (205, 225), (228, 272))
        yield from band(DISPLAY, 307, 350, (278, 323), (347, 390))
        yield from band(DOOR, 308, 353, (325, 344))
    if page == south and triangle == 597:
        yield from band(DISPLAY, 447, 492, (1, 51), (56, 109), (123, 160))
        yield from band(DISPLAY, 448, 497, (180, 197), (199, 234), (259, 292))
        yield from band(DOOR, 448, 502, (236, 257))
        yield from band(DOOR, 448, 504, (300, 328))
        yield from band(DISPLAY, 448, 499, (335, 400), (402, 423), (425, 452))
    if page == south and triangle == 1445:
        yield from band(LOBBY, 407, 438, (2, 39), (72, 124))
        yield from band(DOOR, 407, 443, (42, 70))
    if page == hanken and triangle == 1246:
        yield from band(DISPLAY, 255, 296, (15, 64), (76, 120), (142, 197), (209, 255))
        yield from band(DISPLAY, 261, 294, (268, 298), (325, 370))
        yield from band(DOOR, 261, 298, (300, 312))
        yield from band(LOBBY, 252, 286, (451, 495))
    if page == karhu and triangle == 386:
        # Keep the existing single panes in bays 4, 5 and 8.
        yield from band(DISPLAY, 273, 301, (8, 46), (73, 96), (101, 147))
        yield from band(DOOR, 273, 308, (54, 71))
        yield from band(
            DISPLAY, 273, 310, (241, 283), (308, 332), (393, 431), (457, 482)
        )
        yield from band(
            DISPLAY, 281, 320, (492, 533), (542, 580), (591, 636), (645, 684)
        )
    if page == karhu and triangle == 423:
        yield from band(LOBBY, 248, 287, (18, 52), (54, 99), (144, 183))
        yield from band(DOOR, 254, 291, (110, 141))
        yield from band(LOBBY, 250, 284, (248, 283), (286, 304))
        yield from band(LOBBY, 254, 307, (502, 555))
    if page == karhu and triangle == 600:
        # Rectangular residential openings only. Exclude both arched portals.
        yield from band(None, 337, 375, (17, 49))
        yield from band(
            None, 335, 372, (200, 232), (258, 290), (316, 348), (430, 462), (497, 529)
        )
    if page == karhu and triangle == 634:
        yield from band(LOBBY, 282, 312, (97, 151), (153, 203))
        yield from band(DOOR, 282, 314, (205, 224))
        yield from band(LOBBY, 282, 306, (248, 288), (290, 332))
