# Shadows after a graphics restart
status: done
priority: high
area: light

The sun map, light field and deck light have no `webglcontextrestored` listener, so they stay empty until a tile arrives or the view snaps. Confirmed: `WEBGL_lose_context`, restored after 1.5 s, leaves the city almost black for at least 10 s, buildings entirely.

Done when: a lost and restored context gives the same picture as before.

Notes: The field is switched off and solved again on `webglcontextrestored`. Pictures before and after a forced loss match by day. The deck light on ships was not checked.
