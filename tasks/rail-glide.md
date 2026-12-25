# Trains and metro on a path along their rails
status: active
priority: medium
area: vehicles
branch: r8/glide

`tram-jumps` gave trams a path along their rails, trains and metro still pick the nearest rail anew: 183 pictures of trains above 3 m/s2 (4 of 39 trains, steps of up to 15 cm, one with fixes that leap by 200 m), 338 jumps of the metro of up to 0.89 m, whose reported speeds do not fit its positions.

Done when: `node tools/glide-check.js` and `--live` show no jump above 10 cm for trains and metro, they stop at their platforms, and carriages follow the curve. Placing all vehicles costs at most 0.15 ms a picture on the main thread on a quiet machine, trams and buses included (0.2 to 0.3 today), the first picture at most 8 ms.
