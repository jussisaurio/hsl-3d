# Tram wires and lamp halos under a grey sky
status: review
branch: r5/join
priority: medium
area: light

The cloud layer has `renderOrder` 100.5 (`weather-sky.mjs:93-99`), after wires, vehicle glass, route lines and lamp halos, which write no depth. Against the sky the cloud covers them by 89 % at cover .64 and 97 % at .8.

Done when: the cloud is the first transparent object, stars and aurora keep their order, and an overcast picture shows the wires.
