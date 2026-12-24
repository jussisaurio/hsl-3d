# Shadows after a graphics restart
status: ready
priority: low
area: light

The sun map, light field and deck light have no `webglcontextrestored` listener, so they stay empty until a tile arrives or the view snaps. Read from the code.

Done when: a lost and restored context gives the same picture as before.
