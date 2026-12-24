# Bridges that stand above the water
status: review
branch: r5/bridges
priority: high
area: streets

Road, tram and light-rail bridges have no deck height: `road-strips.js:77` uses `brunnel` only for tunnels, and vehicles take the bare-earth height (`vehicles.js:1274`). 7.75 km of bridge centreline (each carriageway and track) crosses mapped water where the terrain is 0 m. Worst at Kruunusillat, Kulosaari, Hakaniemi and Lansivayla. Overpasses on land become level crossings. Only the metro viaduct and three footbridges have height.

Done when: the named bridges have baked deck profiles, and strips, vehicles, walkers, stops, shadows and the camera use the same deck-aware height. Pictures of each from the shore and from a tram on it.

Notes: Every caller of `heightAt` needs care. The metro viaduct sections may be reusable. Do not invent clearances: take them from the city model or open data.

### What was done

26 bridges over water in the bundled area, all the named ones among them, have a baked profile in `public/decks.json`. `DECKS.md` tells what is measured, published and estimated, with sources. In short:

- Measured in open laser scans (NLS 2008, City of Helsinki 2021): the surface of 21 bridges, the masts and stays of Crusellinsilta, the arch of Isoisänsilta.
- Published: clearances of Kruunuvuorensilta (20 m), Finkensilta (6.9 m), Merihaansilta (2.5 m) and Hakaniemensilta (4.7 m), and the pylon, spans and cable pairs of Kruunuvuorensilta. Deck = clearance + girder depth, and the depth is estimated (3, 2, 1.2 and 2.6 m).
- Atlantinsilta is level at the one end the scan saw (5.7 m).
- Estimated: most girder depths, supports that nobody maps (evenly spaced), railings, cable spacing along Kruunuvuorensilta, ramps at up to 5%.

`heightAt` stays bare earth. `surfaceAt(x, z, dx, dz, reach)` and `roadAlong(dx, dz)` in `terrain.js` add the decks. Strips, overhead wires, lamps, signals, stops, trams, buses, simulated cars, bicycles, walkers, route line, labels, weather, vehicle reflections and the camera use them. Trains, metro, ferries, moorings and vegetation do not. Where a mapped way passes below a deck, the direction of the caller decides.

### What failed or was dropped

- The mapped clearance of 4.6 m at Länsiväylä, Katajaharju contradicts the scanned deck at 3.6 m. It is not used.
- One published grade for both approaches of Kruunuvuorensilta made a dip at the eastern shore, which is higher. That side now falls to its own ground.
- A camera that follows the surface at once jumped 13 m at the edge of a deck. It glides now.
- Painted bridges had to go from the day and night ground, or they lay on the water below the deck. The strips then lost their night light, so over water they take the tone of a street.
- The pylon was a building on both sides of a tile edge. Both halves are hidden now.

### Not done

- About 75 bridge outlines on land, mostly overpasses, and all railway bridges still lie on the terrain.
- Simulated walkers have no footpaths on the bridges. Simulated cars cross only in the central tiles.
- Ramps end on the 16 m terrain grid, which is coarse at embankments.

### Measured

Milliseconds per drawing at 1440 × 900 with two pixels per CSS pixel, 40 drawings per number, two turns each on a quiet machine, before (280c4cef) and after:

| View | Before | After |
| --- | --- | --- |
| Pitkäsilta, day | 4.39, 4.40 | 4.13, 4.11 |
| Pitkäsilta, night | 3.88, 3.88 | 3.73, 3.76 |
| Kruunuvuorensilta, day | 2.68, 2.60 | 2.94, 2.80 |
| Kulosaarensilta, day | 3.36, 3.48 | 3.45, 3.46 |
| A street in the centre | 4.89, 4.90 | 4.92, 4.93 |

First download: about 0.3 KB gzip more JavaScript. The bridges are 12 KB of data and 4 KB of code on demand, 23,000 triangles in all, and 28,000 more in posts that only show within 260 m. No new shader program or texture.
