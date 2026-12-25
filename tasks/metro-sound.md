# Hear the metro: drive, rock, doors and platform
status: review
priority: high
area: sound
branch: r8/metro-sound

A ride on the metro sounded like a ride on a commuter train in the open. Wish of the owner: realistic sounds of the underground.

Done when: `node tools/street-sound-check.js metro300 metro200 metro100 metroline platform --out=folder` passes and writes the rides to listen to, `node --test tests/metro-sound.test.js` passes, and somebody who knows the Helsinki metro has listened to them.

What is published:

- **M100** (cars 101 to 184): Strömberg SAMI inverter with thyristors, 8 motors of 125 kW, wheels 840 mm, bogie wheelbase 2.2 m. **M200** (201 to 224): IGBT inverter, 8 x 115 kW, wheels 850 to 760 mm. **M300** (301 to 325): CAF IGBT inverter, 12 x 230 kW, gear 7.44 : 1, wheels 850 to 760 mm. (Wikipedia: HKL Class M100, M200, M300)
- Noise inside a metro in Guangzhou: 64 to 65 dB(A) at rest, 70 to 71 at 40 km/h, 76 to 77 at 80 km/h, peaks at 160 and 800 Hz, a quick fall above 1250 Hz (mdpi.com/1660-4601/17/8/2807).

What is our estimate, not measured in Helsinki: gears of M100 and M200, all switching frequencies and the speeds of the shifts, teeth of the gears, distance of the bogies (15 m), tone and rhythm of the door warning, the sound of the doors, the echo of tunnel and halls. No recording of a Helsinki train was compared.

Notes:

- The first mix rose 21 dB(A) from rest to full speed, the published one 12. Rolling noise came down, rumble and ventilation went up. Now the renders rise about 15 in the tunnel and 10 in the open.
- Two playheads in one noise buffer came back audibly in the numbers (correlation 0.3 after 8.7 s), four at fixed speeds still did. Four that change speed by themselves every 1 to 3 s do not (below 0.04).
- Brakes as separate partials sounded like an organ in the spectrum. One shaking of the caliper moves all partials together.
- The echo of the hall took up to 5 ms to set up at 2.6 s, so it is 2.2 s long and has an update of its own.
- `closing` starts the warning, `doors` going to 0 the leaves. The next station is spoken by the device, only with a Finnish voice, otherwise nothing is said.
