# Buildings that look like what they are
status: active
priority: high
area: city
branch: r4/building-kinds

Reported by the owner: buildings that are clearly churches have apartment fronts with rows of windows. Treat it as a class of faults. Any building whose use is known and is not housing or offices can get the wrong front: churches and chapels, halls, sports buildings, stations, depots, warehouses, factories, power plants, silos, garages, kiosks, towers, greenhouses, pavilions.

Done when: a script lists every building in the bundled area whose known use (city register, map tags, survey names) disagrees with the front it is drawn with, the list is empty or each exception has a reason, a test keeps it that way, and pictures show at least ten churches and one of each other kind before and after. Only what the data says: no invented signs, names, crosses or openings where the source does not support the kind of building.

Notes: builds on `r3/houses`, which joined the register to footprints by map position and reports that some steep church spires are drawn as brick.
