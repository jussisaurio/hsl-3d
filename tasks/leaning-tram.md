# Trams stand upright on their track
status: review
priority: medium
area: vehicles
branch: r7/hunts

A tram of line H leaned about 15 degrees near -1184, -1727 while the lamps beside it stood straight (forum #634).

Done when: `tests/road-tilt.test.js` passes. It drives every tram and bus line of the recording over the real ground and bridges.

Notes:
- `coachGrade` took the cross slope from two heights of the scanned ground two metres apart and used it as it was. On all 55,000 places of the tram lines 8 % leaned more than 4 degrees and 1.2 % more than 10, up to 81 at the end of a bridge, where one of the two points lies below the deck. Buses and cars did the same. Bicycles do not bank, trains and ferries have poses of their own.
- `domain/road-tilt.js` holds the rule now: a gentle cross slope passes, a steep one counts less the steeper it is, because then it is a bank or a wall beside the road and not the road. Pitch only levels out at a limit (8 degrees for trams, 11 for buses).
- What stays: where the drawn ground itself is that steep, wheels on one side stand up to about 20 cm off it. That is the ground under the track, not the tram, and would have to be levelled there.
