# Bridges that stand above the water
status: active
branch: r5/bridges
priority: high
area: streets

Road, tram and light-rail bridges have no deck height: `road-strips.js:77` uses `brunnel` only for tunnels, and vehicles take the bare-earth height (`vehicles.js:1274`). 7.75 km of bridge centreline (each carriageway and track) crosses mapped water where the terrain is 0 m. Worst at Kruunusillat, Kulosaari, Hakaniemi and Lansivayla. Overpasses on land become level crossings. Only the metro viaduct and three footbridges have height.

Done when: the named bridges have baked deck profiles, and strips, vehicles, walkers, stops, shadows and the camera use the same deck-aware height. Pictures of each from the shore and from a tram on it.

Notes: Every caller of `heightAt` needs care. The metro viaduct sections may be reusable. Do not invent clearances: take them from the city model or open data.
