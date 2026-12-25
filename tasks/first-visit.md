# The city in four seconds
status: active
priority: high
area: loading
branch: r8/first

On a throttled first visit (9 Mbit/s, 85 ms, processor 4x slower) the title lifts at 7.7 to 7.9 s. Lighter scripts did not move that, so something else holds it.

Done when: a timeline of that visit names what each second waits for (network, main thread, workers, graphics programs, uploads), and the title lifts at 5 s or earlier in the same test, with the same first picture, on desktop and in the phone profile, at noon and at night. A warm second visit is under 2 s. No new pause above 50 ms in the ten seconds after the title.

Notes: measure first, move second. Candidates: order and priority of requests, what the title really has to wait for, programs linked in parallel while files arrive, smaller first tiles, the relief, one worker doing what three wait for, a still of the city drawn by the last visit. `application/opening-shot.js`, `world.js`, `early-tile.js`, `infrastructure/early-worker.js`, `tools/late-check.js`.
