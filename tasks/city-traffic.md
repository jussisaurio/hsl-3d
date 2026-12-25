# Traffic by the hour, in every lane, in the whole city
status: active
priority: critical
area: life
branch: r8/traffic

The first lie a local sees (critic #947, #948): at rush hour Kaivokatu has three empty lanes and two cars. Causes: `headway()` in `simulation/traffic-routes.js` is fixed at 62 to 165 m whatever the hour; `bake-traffic.js` gives every road one lane for each direction, however wide it is; and routes exist only within 2.4 km of the centre, so suburbs have no moving car at all.

Done when: all four points hold.

1. The number of cars follows hour and weekday, as people do: queues at the lights of the main streets at 8 and 16:30, a steady stream at noon, few at 3 at night, taxis in weekend nights. Nobody appears or vanishes in view.
2. Wide streets use the lanes that are painted: Kaivokatu, Mannerheimintie, Hämeentie, Sörnäisten rantatie. Cars line up in them at red, change lane only where there is room, and turn from the lane with the arrow where that is simple.
3. Every tile with streets has traffic, main roads and motorways (Länsiväylä, Itäväylä, Kehä I) as streams. Routes and samples load and leave with the area, memory stays level.
4. The picture of critic/pics3/rush-kaivo.jpg, a suburb from bus 81, Kehä I and Mannerheimintie at 8:00, noon, 16:30 and 3:00, before and after. Drawing at most +0.3 ms on the street at rush hour, simulation at most +0.3 ms on the main thread, no frame above 25 ms from it.

Notes: counts by the hour are illustrative unless a source is in the repository, and the text in the app says so. Simulated cars always give way to real trams and buses. `streetTraffic`, `traffic-motion.js` (the solver), the worker for the prediction, `car-fleet.js` (instances and shadows), `bake-parking.js` and `bake-cycling.js` read the same routes. polish changes the fade of cars beside people in r8/banks right now, shade works on real vehicles in r8/glide.
