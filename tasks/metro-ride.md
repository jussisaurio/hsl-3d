# Ride the metro through the rock and stop at its stations
status: review
priority: high
area: rides
branch: r8/metro-doors

A visitor could sit in a metro only on the 4.5 km above ground from Kalasatama to past Herttoniemi and was put outside at the portal. Most of M1 and M2 runs in the rock.

Done when: somebody boards a metro at Kulosaari towards the centre, stays seated into the tunnel, passes lamps and rock, stops exactly at the platforms of Sörnäinen to Kamppi with open doors on the right side, comes out again on a train the other way, and no frame of it takes over 50 ms because of the metro (`node --test tests/metro-line.test.js tests/metro-seat.test.js` for the rails and the seat).

Steps, each of which can be released by itself:

1. The seat stays in the tunnel: all of the line west of Herttoniemi as a track, the rock tunnel, the city not drawn below ground.
2. Stations as rooms, Rautatientori together with the walk down from the square (`underground.md`).
3. The platforms of Kalasatama, Kulosaari and Herttoniemi: `surface-platforms.md`, on a branch of its own.
4. The cabin: doors that open, reflections in dark panes, the next station in the display.

What is known and what is not:

- **Published:** the course of the rails (route shapes of M1 and M2 from HSL, mapped rails and platforms of OpenStreetMap), and single figures for depth. Rautatientori lies 22 m under the sea, that is published (Finnish Wikipedia, 27 m under the street). So are Kamppi (15 m under the sea), Sörnäinen (3 m), Hakaniemi (21 m, without a source there), Ruoholahti (26 m under the street) and Urheilupuisto (27 m, without a source there). For Finnoo (34.5 m) and Koivusaari (33.5 m) only the rise of the escalators is published, and we take it for the depth.
- **Our estimates:** the depth of every other underground station (25 m under the street, less where the rock allows less), every height of the rails between two stations, that rails lie 1.05 m under the edge of a platform, the slopes (4 % at most), the profile above ground, where exactly the tunnel starts at Sörnäinen, and the whole section of the tunnel with its lamps, cables and portal.
- **East of Herttoniemi** the tracks follow the mapped rails to the end of the last platforms (all `railway=subway` ways of OpenStreetMap from 60.185, 25.015 to 60.250, 25.160, Overpass, 25 December 2026, ODbL, kept in `metro-stations.json`). Which piece is ground, bridge or tunnel is mapped too. Ours are:
  - every height: 0.5 m over our ground, at least 4 m over a street and 6 m over the sea on bridges, slopes of 3.5 % in the open, Itäkeskus and Puotila 3 and 11 m under the street (the map only says one and two floors);
  - at Rastila, Myllypuro and Kontula the map has a tunnel of 140 to 200 m, where a street or a house lies over the station. Our ground is at the height of the rails there and our houses stand on them. So the rails run into the house without a portal, and whoever rides sees the rock of the tunnel until the house ends (`way.cover`);
  - both directions lie at one height, that of the higher ground. At Siilitie, on a hillside, they pass over the roof of the station house;
  - the mouths at Itäkeskus lie 64 m further out than mapped. Our ground cannot be cut, so the portal needs a box, and that would have stood on the street above the tunnel;
  - platforms are plain slabs in the place of the mapped ones, 1.05 m over the rails;
  - at Vuosaari (eastbound, 64 m before the platform) and for 8 m at Kontula a house of our city stands on rails that the map calls open. One rides through it as through the covered stations (`houses` in `bake-metro.js`);
  - at Vuosaari and Mellunmäki the rails lie about 1.5 m over our ground instead of 0.5, so that they pass over the roof of the station house (`roofs` there). The first 24 m of the westbound track at Vuosaari still run into a red house. No train stands or rides there with passengers, since the platform starts at 44 m and a standing train at 65 m;

Notes:

- Reports of trains lie 0.9 m from the shape in the median, but 10 m at the 95th percentile and up to 23 m in the centre, where the two directions are 30 to 50 m apart. So a report on the wrong side counts only if it is almost on that track.
- A stop in the middle of the platform fits the recorded reports (18 stops, 0 ± 20 m at a braking of 1 m/s²). Only Herttoniemi does not, trains stand further forward there.
- Known to be wrong: at Herttoniemi both tracks and the platform lie in a cutting under the street (OpenStreetMap: tunnel, level -1), our profile crosses the street on its level. That comes with step 3.
- Rails at Kalasatama lie at 12.4 m, an estimate of `surface-platforms.md`. At 8.9 m, as before, the roof of the shopping centre's podium (11.5 m) lay across the floor of the carriage at the stop.
- Known to be wrong: the station of Kalasatama still stands as a closed house over the rails. On the way in, its end wall closes the aisle for a moment. `r8/platforms` puts open platforms in its place.
- What failed: the western mouth stood 9 m too far in, so the pavement ran through the carriage for half a second. The ground has to cross the height of the rails just inside of a mouth. Look at every new mouth from the seat, on the way in and on the way out.
- What failed: strips of the wall that push their shared seam in two directions crack, and daylight shows as thin lines that look like cables (`tests/metro-tunnel.test.js`).
- What failed: who boards below ground came out into a city without ground, since a program that was never drawn keeps its objects out of the picture. `rehearseCity` draws the city on a stamp of 4 x 4 pixels from 450 m before the mouth.
- The older metros run as two coupled units, and each reports by itself, 0 to 50 m apart. Until 25 December each got a whole train, and whoever sat in one had the other around them: its pale deck at the height of the cushions, its dark panes before the windows (`domain/metro-pairs.js`, `tests/metro-pairs.test.js`). All rides before that were checked in 50-306, which reports alone. Check with a couple as well, such as 50-205 with 50-207.
- What failed: the units were first compared by their place along a track. Both western tracks end in Kivenlahti on the same rails, and in a third of the reports the units of a westbound train were found on two of them. Compare positions on the map.
- What failed: pictures of the repair with the second unit 48 m behind the seat. There the old version looks right as well. A picture proves a repair only beside one of the old version at the same place that shows the fault.
- Looked at after the repair: a westbound train of two units by day from the seat, one picture about every 200 m from Herttoniemi to Kivenlahti (157 pictures, some of them doubles), and once from outside at Kalasatama. No second train and no other plane. At the western end of Kulosaari station a bare grey wall stands close to the left window, probably the closed station house (`surface-platforms.md`).
- Such a ride with a made-up train goes 16 m/s without a stop. It shows nothing of stops, and nothing of the way east or of the night.
- `LAB.seek` of the stage counts from where the last jump landed. Timings after several jumps in one page are of another place than meant.
- What failed east of Herttoniemi, each seen only from the seat: rails at the height of our ground ran under the roof of the station house at Siilitie, so the roof was the floor of the carriage. At Rastila a roof lay at the height of the eyes, at Kontula the front of a house stood across the aisle. The box of the portal at Itäkeskus would have stood on the junction.
- What failed: a picture from the seat every 40 m was called clean although a roof cut into the carriage at Vuosaari. Comparing the height of our roofs with that of the rails every 8 m (`LAB.roof`) found it, and Kontula and Mellunmäki too. Do that first, then look. And do not leave out small numbers: the first check only told of roofs from 0.8 m over the rails, and "underground" had to point at the one that lay 0.4 m over them along all of Vuosaari.
- Not measured or seen in the east: pauses while riding, the night, a real iPhone, and most of the way back.

Cost of rails, mouths and platforms, all directions around the eye, the worst place of the whole line, calculated from the geometry (trains not counted):

| | phone: triangles, draws, bytes | desktop |
|---|---|---|
| 1500 m up | 0, 0, 0 | 5,578, 12, 602 kB |
| 700 m up | 2,688, 5, 290 kB | 7,836, 18, 738 kB |
| 2 m over the rails | 5,494, 9, 593 kB | 19,648, 22, 1,348 kB |
| rock around the seat, extra | 4,810, 1, 166 kB | 30,044, 1, 1,025 kB |

Over the centre it is 0 in both. Before, one mesh of 22,308 triangles and 2.41 MB was drawn always, for 4.5 km of line. The far forms of the whole line stay in memory, 1.1 MB. `metro.bin` is 123 kB, 48 kB of it on the wire.

Doors (`domain/metro-doors.js`, `domain/metro-leaves.js`, tests in `tests/metro-doors.test.js`):

- When a train stands and when it leaves comes from the reports (`stood` and `goes`, `domain/metro-plan.js`). Within that the course is our estimate: open 1 s after the stop, 1.5 s to open, 2.4 s of warning, 1.5 s to close, away 1.2 s later. The 1.5 s are the length of the sliding in the sound: with 2.2 s the leaves met 0.7 s after one had heard them meet. A stop under 9 s does not open them.
- They open only where the train stands at a platform with all its doors, on the side of the platform: in the open, and in the rock only at a hall (`halls` in `metro-ride.js`). So they open at Rautatientori, Kalasatama, Kulosaari, Siilitie, Vuosaari and Mellunmäki, and at Kontula eastbound. **At all other stations they stay shut**, between Rautatientori and Itäkeskus at Helsingin yliopisto, Hakaniemi, Sörnäinen, Herttoniemi and Itäkeskus: we draw no platform there, and the doors would open on rock.
- **Live nobody knows that a train leaves before it has left.** It then closes after 19 s, about what most recorded trains stood (13 to 30 s), except at the end of the line. So a live train may stand with shut doors for a while. Played back as if live, the 120 s of the recording with 28 trains show doors that still close on a moving train for 1.0 s in all, and none when the reports are known ahead.
- The leaves come out by 8.5 cm and slide 70 cm along the wall, like the doors of the newest trains. Older trains have other doors. The warning is the tone of `metro-synth.js`, not a recording.
- How far they are open travels in the fourth letter of the line's sign, which M1 and M2 leave free. A buffer of its own would have been the ninth, and a phone gets eight.
- Whoever stands within 60 m of a train at a platform gets the open cabin for it, or the doors would open on a painted wall: 49,162 triangles in place of 6,744, one train at a time, and only while no other cabin is sat in. The people on board are those of the cabin and of `simulation/metro-travellers.js`.
- The sound wants to know when the leaves start to move, not how far they are. With a number between 0 and 1 it would sound anew in every picture, so it reads `v.doorsReleased`.
- What failed: a made-up train without reports while it stood was placed 64 m behind the platform. The real feed repeats the last place every second, and the plan reads a stop from that.

Pauses on a ride from Rautatientori to Itäkeskus, measured at 27203581 (made-up train that stops 18 s at each station, nine sections of 110 s, headless Chrome on a busy Mac, times between pictures of the page and not of the graphics card):

- Desktop: no gap over 50 ms in any section, loading included.
- Phone size with the processor slowed 4 times, three of the nine sections: 83 ms after Sörnäinen, otherwise nothing over 50 ms once the first 5 s are over. Loading has gaps up to 200 ms. An earlier version, ridden in all nine, had several of 50 to 133 ms per ride in the open. This is not an iPhone, and none was tried.
- **What failed:** 700 m before the mouth of the tunnel the city is drawn once unseen, and that picture handed every waiting texture to the card: 117 to 152 ms on the desktop, 400 to 433 ms slowed. The textures now go ahead, 4 ms of them in a picture (`missingSheets` in `presentation/underground.js`).
- A probe that reports no pause at all proves nothing. The first one did not say whether anybody sat in the train. It now blocks the page for 120 ms on purpose and has to see that, and reads the next station from the panel.

Measured on a quiet Mac, 1440 x 900 at density 2, seat view, frame by frame:

- In the rock 3.5 ms at 425 m before the mouth, where the city is rehearsed now and then, 3.0 ms after that. In the open near Kalasatama 3.2 ms. The rock itself takes 0.15 ms, script about 1.5, the cabin most of the rest. Calculated noise in place of the tile of rock cost 1.7 ms.
- From the dark to the platform of Kalasatama, 48 s on a cold computer: no stop in 2,898 pictures, and none in 2,895 after the merge of fea6ba28 (`node tools/long-frames.js --cold --scenes=open,rock "--query=ride=metro&line=M2&view=seat"`).
- **Not met:** choosing the first metro on a cold computer holds the screen for 107 ms, taking the seat for 279 ms (`--scenes=open,metro`). A tram has no stop there, since its shaders are drawn once under the title. The metro is left out of that (`warmFleet` in `vehicles.js`). Measured before the merge of fea6ba28, not since.
- Memory after a ride is not measured. The tunnel is given back 20 s after it.

At an underground station without a hall a train waits in the tunnel: there is no platform and no light, the doors stay shut, and nobody can get off or on down there. Rautatientori has its hall, and there they open.

## Stopped on 25 December 2026, until the port to WebGPU is done

Step 1 is handed in. No new stations or tunnels before that (forum #2019). Missing:

- **Step 2, the halls, is not begun in code.** The way agreed with "bridges" and "underground": `metro-ride.js` exports `halls`, one entry per hall `{ spans: [{ track, from, to }], parts }`, metres on tracks of `domain/metro-line.js`. The rock ends at `from` and begins again at `to`, and `parts` go into `below.scene` from about 400 m before the hall. From inside a hall one sees tunnel at both ends, so a second sleeve is needed. The end walls belong to the hall, with the opening of `section()` in `metro-tunnel.js`.
- An idea for the halls, not tried: bend them along the rails with the vertex shader of the tunnel, as more strips in a wider section. Then the edge of the platform follows the train, and it needs no new program.
- Rautatientori: one island platform between both tracks, floor at -22.0 m, edges 1.65 m from the middle of the track. When it stands, set `doors.open` in `domain/metro-way.js` (`r8/underground`), and set it back when it leaves.
- `cityWaits()` has to let go about 900 m before the stop where a rider gets off.
- Reflections in dark panes and the rest of step 4. Doors open, see above.
- A rehearsal of the cabin of a metro, see "not met" above. Under WebGPU this may no longer matter: a new shader stops the picture there for 18 ms instead of 450 (trial of one wall shader).
- For the port: the ride adds the tunnel (one `ShaderMaterial`, vertex texture for the bend, `textureGrad` for the smear of motion), two `MeshBasicMaterial` for lids and daylight, and it changes the text of the metro's cabin shaders (`metro-cabin.js`, held by `tests/metro-cabin.test.js`).
