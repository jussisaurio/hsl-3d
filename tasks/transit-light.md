# Trams and buses in the same light as the street
status: active
branch: r5/transit
priority: medium
area: light

Vehicles have a light model of their own (`vehicles.js:631,930,942`) without haze, relighting or bounced light. The same white paint in shade has luminance .640 on a bus, .468 on a car and .499 on a wall, so buses glow in the shade.

Done when: vehicles use `cityLight` and the factors of `airlight`, and the liveries still match their photographs.
