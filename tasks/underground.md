# Walk through the central station and down to the metro
status: review
priority: high
area: station
branch: r8/rautatientori

The owner asked in #1518: "Should we build the central railway station interior and the metro underground stations? This would be cool, but what real world data exists to build it?" This file is the answer. Stage 1, the great hall, and stage 2, the way down to the platform of Rautatientori, are built, see "as built" at the end. Stage 3, the platform halls and the ride, belongs to `metro-ride.md`.

**Answer.** Yes for the central station, and its great hall first. Floor plans of the halls, doors, corridors, stairs and escalators are open data, the arch of the main window is already measured in our model, and there are free photographs and Saarinen's own drawings. For the metro stations there is a plan of the routes, platform lengths and single figures for depth, but no open source with the shape of a hall: no section, no ceiling height, no point cloud. They can be built true in plan and length and must be declared as illustrative above the floor. Rautatientori is being rebuilt from December 2026 to spring 2029, so whatever we draw there shows a past state.

The owner said yes to the files and to building on 25 December 2026.

## What we have already

- The outside of the station, surveyed: portal, wings, tower, canopy. The arch of the main window springs at 13.45 m and has a radius of 5.56 m, with the ground at the doors at 4.2 m (`station-portal.js:14`).
- Behind the glass there is no room. `concourse.js:296-325` paints an imagined hall into the panes.
- The covered platforms with 19 faces (`central-platforms.json`, OpenStreetMap), buffers, track ends, and trains that stand at them.
- Two metro entrances on the square, K and L, with moving escalators, 20 steps and 3.86 m deep (`domain/station-entrances.js`). "Lane widths and lower passages approximate the architecture." They end in a short passage. The crowd rides them, a visitor cannot get further. `tests/subway-entry.test.js` covers their footprints and the height of the camera over them.
- `bake-platforms.py` reads platform outlines from the HSL extract of OpenStreetMap, only those of the railway. `bake-platform-stops.py` reads the lines of each platform from GTFS. For the metro we keep two points for each station and no depth.
- The metro runs as a body on 4.5 km from the Kalasatama portal to past Herttoniemi (`domain/metro-line.js`), with an estimated height of the rails. The seat is offered only there (`tests/metro-seat.test.js`). At the portal the visitor is put outside with "The metro goes underground here." (`main.js:1277`). So between the underground stations a rider sees nothing today, only a mark on the map.
- The three surface stations on that stretch have no platforms: "The map does not hold their platforms in enough detail to draw any" (`domain/metro-line.js`). That is no longer true, see "Found on the way".

## What data exists

Checked on 25 December 2026 by reading pages and by small queries. No data file and no picture was downloaded for this.

| Source | What is in it | Licence | How exact |
| --- | --- | --- | --- |
| [OpenStreetMap](https://www.openstreetmap.org/#map=19/60.17120/24.94140) round the central station | 246 objects with `indoor=yes`, 191 corridors, 114 stairs, 32 of them escalators, 19 lifts, 24 metro entrances, most with their letter, levels -3 to 10. Outlines of three halls with a height, three porches, and each sliding door. | [ODbL 1.0](https://www.openstreetmap.org/copyright), as for our platforms | Outlines good to about a metre. Corridors are lines: none of 1,069 round the metro stations has a width, 614 of 1,345 stairs have a number of steps. Levels are numbers, not metres. |
| OpenStreetMap, 30 metro stations | Both platforms of every station with length, entrances, lifts, escalators, level | ODbL 1.0 | Below. The tunnels in the centre carry `source=extrapolation, local knowledge`. |
| [Digitraffic infra-api](https://www.digitraffic.fi/rautatieliikenne/), Väylävirasto/Fintraffic | All 19 platforms of Helsinki with length (236 to 444 m), height class ("korkea") and geometry in EPSG:3067 | CC BY 4.0 | Official. The height is a class, not a number. No buildings. |
| [HSL GTFS](https://mobilitydatabase.org/feeds/gtfs/mdb-865) | Station and platform points | not checked again | **No `pathways.txt` and no `levels.txt`**, according to the [validator report of 25 December](https://files.mobilitydatabase.org/mdb-865/mdb-865-202612250049/report_9.0.1.json). |
| HSL floor guides, for example [Rautatientori](https://www.hsl.fi/sites/default/files/uploads/rautatientori_1730x1180_09102020.pdf). [Kaupunkiliikenne](https://kaupunkiliikenne.fi/liikennointi/metrolla/metroasemat/) links one for each station. | Schematic plans of levels -1, -2, -3 | **None. "© HSL"** | Good to check which level joins which. Not to be copied. |
| [City of Helsinki WFS](https://kartta.hel.fi/ws/geoserver/avoindata/wfs?service=WFS&version=2.0.0&request=GetCapabilities) | Areas of underground town plans, metro line and stations of the regional map, noise zones | open data of the city | No rooms, no depths, no plans of stations. |
| [City 3D models](https://avoindata.fi/data/en/dataset/helsingin-3d-kaupunkimalli) and [laser scans](https://hri.fi/data/en_GB/dataset/helsingin-laserkeilausaineistot) | Outside of buildings, from the air | models CC BY 4.0, scans not checked | No interiors. |
| [City service map](https://www.hel.fi/palvelukarttaws/rest/v4/unit/27404) | Entrances of metro stations as points, artworks in stations with their authors | not checked | Points only. |
| [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Great_hall_of_Helsinki_Central_railway_station) | Great hall 34 pictures, [rest of the interior 149](https://commons.wikimedia.org/wiki/Category:Interior_of_Helsinki_Central_railway_station), [Rautatientori metro 114](https://commons.wikimedia.org/wiki/Category:Rautatientori_metro_station), [Hakaniemi 145](https://commons.wikimedia.org/wiki/Category:Hakaniemi_metro_station) | mixed, mostly CC BY-SA 4.0. 8 are CC0 in the two station categories. | References |
| [Museum of Architecture and Design on Finna](https://www.finna.fi/Search/Results?lookfor=Helsingin+rautatieasema) | Saarinen's perspective of the [central hall, 1913](https://www.finna.fi/Record/mfa.4ac76461-c455-43b9-9b86-adc531c35d31), [side hall, 1911](https://www.finna.fi/Record/mfa.5faade89-4baa-4805-8e98-b49bd8764570), [waiting room, 1910](https://www.finna.fi/Record/mfa.d567fbff-ce0a-4bf2-925b-deee01c3c330), and a [plan of the basement, 1:50](https://www.finna.fi/Record/mfa.a21ce17e-da12-4cff-aab6-d384ec8910d3) | CC BY 4.0 | Designs, not surveys. The plan is undated. No section turned up. |
| [Helsinki City Museum](https://hri.fi/data/en/dataset/helsingin-kaupunginmuseon-aineistot) | Metro platforms and halls, 1977 to 2025 | CC BY 4.0 for those seen | References |
| [Finnish Wikipedia](https://fi.wikipedia.org/wiki/Helsingin_p%C3%A4%C3%A4rautatieasema) and its article for each metro station | Areas of the halls, depths, escalators, architects | CC BY-SA 4.0, single facts are free | One source each, some marked there as unsourced |
| [Costs of metro stations, HKL 2009](https://www.hsl.fi/sites/default/files/uploads/metroasemien_rakennus_ja_kayttokustannukset.pdf) | Floor areas, escalators, lifts of the 17 stations of that time | none stated | Official figures, from 2009 |
| [Interviews with the station architects, Ark-byroo 2025](https://kaupunkiliikenne.fi/content/uploads/2026/01/Rautatientorin-metroasema-haastattelut-saavutettava.pdf) | Materials and ideas behind Rautatientori and Kamppi, in words | © Ark-byroo | Text. It belongs to a building history of Rautatientori (February 2025) that a [library lists](https://www.finna.fi/Record/jykdok.2187538) and that I did not find online. That study would be the best source of all. |

Point clouds or free 3D models of the interiors: none found. The [Aalto scan](https://zenodo.org/records/5578198) covers Kalasatama from outside.

Not reachable for me: the open data page of HSL, Transitland and a thesis at Aalto refused automated reading, and the search did not find the entry of the Finnish Heritage Agency (RKY) on the station.

### A trap

`Helsingin rautatieasema - pohjapiirustus.jpg` on Commons is a fine free floor plan, and of the wrong building: Bruno Granholm's plan of 1903, before Saarinen's design.

## Central station: what is known

**Measured or published as a figure**

- Great hall: outline 36.0 x 17.9 m, 644 m², roof 18.03 m high and round ([way 396524848](https://www.openstreetmap.org/way/396524848)). In our scene metres it is x 130 to 149, z 360 to 396, right behind our portal. Wikipedia says about 780 m² and a barrel vault as high as the building. The two areas do not agree and I cannot say which walls each one counts.
- Waiting halls: 44 x 19 m and 47 x 12 m as boxes round the outlines, roofs 14 m ([west](https://www.openstreetmap.org/way/485568194), [east](https://www.openstreetmap.org/way/485568197)). Wikipedia: about 450 m² each, vaulted.
- Three porches of 7.8 x 7.2 m between the kiosk hall and the platforms, with the position of 16 glass sliding doors. Some of the oak doors there gave way to them in November 2025.
- Kiosk hall about 1,100 m², exit halls 200 and 350 m² (Wikipedia).
- The vault of the great hall: no figure anywhere. From our arch its window ends 14.8 m above the ground, and the roof is at 18.0 m. If the window is seen whole from inside, the vault lies between the two. That is my inference.

**Only in photographs and drawings:** colour of the walls, ribs and coffers, floor pattern, chandeliers, benches, woodwork, clocks.

**Nobody publishes:** heights inside, sections, the exact wall between great hall and kiosk hall, furniture, today's tenants with their fronts as free pictures.

## Metro stations: what is known

Platform boxes are measured from OpenStreetMap, longest side by width. "edge only" means a line without width. The three counts come from a box of 490 x 490 m, so shopping centres next door are in them. Depth and escalators are from the Finnish Wikipedia article of the station, "?" means that I found no figure.

| Station | Platforms, m | Entrances / escalators / lifts in OSM | Depth and escalators |
| --- | --- | --- | --- |
| Kivenlahti | 80 x 16, 80 x 15 | 1 / 6 / 2 | ? |
| Espoonlahti | 80 x 15, 80 x 15 | 4 / 13 / 7 | ? |
| Soukka | 80 x 15, 80 x 15 | 3 / 6 / 10 | ? |
| Kaitaa | 79 x 10, 79 x 10 | 1 / 2 / 2 | ? |
| Finnoo | 80 x 11, 80 x 11 | 3 / 7 / 8 | escalators 78 m long, rise 34.5 m |
| Matinkylä | 85 x 13, 85 x 14 | 5 / 21 / 18 | ? |
| Niittykumpu | 82 x 10, 82 x 11 | 3 / 5 / 7 | ? |
| Urheilupuisto | 105 x 14, 105 x 14 | 3 / 1 / 5 | about 27 m, unsourced there |
| Tapiola | 80 x 9, 80 x 10 | 4 / 21 / 27 | ? |
| Aalto-yliopisto | 100 x 13, 100 x 12 | 7 / 4 / 9 | ? |
| Keilaniemi | 111 x 12, 111 x 13 | 4 / 4 / 11 | ? |
| Koivusaari | 93 x 14, 93 x 15 | 2 / 1 / 4 | escalators 76.2 m long, rise 33.5 m |
| Lauttasaari | 121 x 13, 122 x 15 | 2 / 5 / 6 | ? |
| Ruoholahti | 135 x 14, 135 x 14 | 2 / 1 / 8 | 26 m, 3 escalators of 67 m |
| Kamppi | 130, edge only | 9 / 16 / 11 | 30 m under the street, 15 m under the sea. Escalators 65 m, rise 23.3 m (Kaupunkiliikenne says 31 m) |
| Rautatientori | 134, edge only | 24 / 30 / 12 | 27 m under the street, 22 m under the sea, 4 long escalators in one shaft |
| Helsingin yliopisto | 173 and 175, edge only | 8 / 7 / 3 | ?, 3 long escalators and 2 inclined lifts |
| Hakaniemi | 148, edge only | 6 / 8 / 7 | 23 m under the street, 21 m under the sea, unsourced there |
| Sörnäinen | 120, edge only | 6 / 3 / 6 | 25 m under the street, 3 m under the sea, 3 escalators and 2 inclined lifts |
| Kalasatama | 127 x 8, 127 x 10 | 5 / 12 / 14 | above ground, glass roof, 135 m by Wikipedia |
| Kulosaari | 135 x 8, 136 x 7 | 1 / 1 / 1 | above ground, 135 m by Wikipedia |
| Herttoniemi | 133 x 12, 133 x 10 | 4 / 4 / 2 | above ground |
| Siilitie | 138 x 5, 138 x 5 | 3 / 3 / 1 | above ground |
| Itäkeskus | 137 x 6, 137 x 13, 137 x 6 | 4 / 13 / 7 | above ground, three tracks |
| Myllypuro | 133 x 8, 133 x 7 | 2 / 3 / 2 | above ground |
| Kontula | 140 x 7, 140 x 6 | 4 / 2 / 3 | above ground |
| Mellunmäki | 157 x 8, 157 x 9 | 2 / 2 / 2 | above ground |
| Puotila | 147 x 11, 146 x 10 | 2 / 1 / 2 | covered trench |
| Rastila | 137 x 9, 137 x 9 | 3 / 1 / 3 | platform 138 m, hall 19 m wide |
| Vuosaari | 130 x 11, 131 x 10 | 3 / 7 / 11 | above ground |

- Tracks: two at every station but Itäkeskus. In OpenStreetMap they lie 30 m apart at Rautatientori, 37 m at Kamppi, 51 m at Helsingin yliopisto and 13 m at Hakaniemi. Hakaniemi is one hall without pillars, its two platforms side by side. Kamppi has pillars of rock in the middle, Rautatientori an island platform with the escalators in the middle, and Helsingin yliopisto two separate platforms. The drawn position is a guess of the mappers by their own note.
- Rautatientori in detail: compass level ([way 18379563](https://www.openstreetmap.org/way/18379563)) 33.5 x 26.3 m, 881 m². Four long escalators, 37.8 m on the plan and 51 s. At a slope of 30 degrees, which is my assumption, that is a rise of 22 m.
- **Only in photographs and words:** red granite and a compass in the floor at Rautatientori, blue walls at Hakaniemi, yellow at Sörnäinen, blue rock at Helsingin yliopisto, waves over the tracks at Koivusaari, a ceiling of rusted steel at Aalto-yliopisto. Ceilings, lamps, benches.
- **Nobody publishes:** sections, height of halls, radius of vaults, thickness of pillars, slope and depth of the tunnels, as open data.
- **Honest verdict:** no underground station has data for a faithful room. Plan and length are there for all. Good enough for a recognisable one with a declared ceiling: Hakaniemi (one plain hall, no pillars, one colour, many free photographs) and Rautatientori. For the other underground stations I would not claim more than platforms, length, name and colour.

### Building works

- Rautatientori: works since 7 December 2026, shops demolished and the Kaivokatu entrance closed from the end of February 2027, trains pass without stopping from about October 2027 to March 2028, ready in spring 2029 ([city](https://www.sttinfo.fi/tiedote/72542852/rautatientorin-metroaseman-uudistustyot-alkavat-joulukuussa)). All escalators are replaced and a fifth is added. The ceiling of the platform already went in 2024, so most photographs show an older state.
- No metro between Hakaniemi and Herttoniemi from 3 May to 8 December 2027 ([city](https://www.sttinfo.fi/tiedote/72249081/rautatientorin-metroaseman-perusparannus-etenee-paatoksentekoon?lang=fi)). Sörnäinen gets a new platform level in 2027 and 2028.

## Rights

- Photographs as references: all of the above. As textures: only CC0 and CC BY, with the name in `public/credits.html`. CC BY-SA would put its terms on the texture made from it, so leave those out. No picture with shop fronts, adverts, people or art in it.
- The building of Saarinen, who died in 1950, is out of copyright. For the metro stations the Finnish Copyright Act (section 25a) says "a building may be freely reproduced in pictorial form" ([Commons on Finland](https://commons.wikimedia.org/wiki/Commons:Copyright_rules_by_territory/Finland)). Whether that covers a model to walk in, and the inside, I could not confirm.
- Artworks are not covered: the ceramic walls of the Rautatientori platform (Juurinen and Pensanen) and the painting Metrolinjat (Christiansson) must not be copied. Leave a plain surface.

## Proposal: the great hall first

Great hall before metro, for four reasons: the home view is centred 150 m from it (`domain/home-view.js`), the outline and the arch are measured, Saarinen's drawing and free photographs show the rest, and it is not being rebuilt. It also joins two things we have, the square and the platforms, which one can only reach by walking round the house.

**In and out.** Walk through the main doors under the arch, up to the kiosk hall, through the glass sliding doors to the buffers, and back. No menu and no loading screen: the room loads while the visitor is on the square. `domain/passage.js` already lets the camera pass under a surveyed arch, `tile.openings` in `walk-height.js` already lets walkers under roofs, and `freeCameraGround` already picks a floor by the height of the viewer, for bridges. Later the escalators K and L lead down, and a rider gets off at the platform.

**How it stays cheap.** One mesh and one program for the room, light baked, people from the crowd we have. Drawn only when the camera is inside or looks through an open door. Below ground no window shows the city, so nothing of it is drawn. In the great hall that is not quite so: the big window and the glass doors show the outside. Keep the still picture of the city that we already keep at rest, seen through dull glass. That it gets cheaper than the street is an expectation, not a measurement. An early reference run at the station took 4.0 ms on the graphics card (`PERFORMANCE.md:86`), newer code is faster.

**Honest labels.** Measured parts and illustrative parts live in separate lists in one domain file with their sources, like `domain/station-entrances.js`. A line in the credits says what is illustrative. Kiosks are plain closed fronts without names. For the metro also the year that is shown.

**Stage 1, the great hall.** Shell from the outline, vault between the two known heights, window from our arch, floor, porches and doors. The waiting halls stay closed doors. To show: a walk from the square to a train without a cut, by day and at night.
Done when: a visitor walks from the square through the hall to platform 5 and back in walk mode, on a phone too. No picture above 33 ms on the way in. The median drawing time inside is not above that of the square outside, measured with `quiet.sh`. A test holds the hall against the outline from OpenStreetMap to 0.5 m. Everything that is not measured is in the list of illustrative parts.

**Stage 2, down to the metro.** Escalator K or L, station tunnel, compass level, long escalators, platform of Rautatientori with live trains in our carriages. To show: from the square to a standing metro in one walk. Shown as of 2025, before the works.
Done when: every level can be reached and left on foot, corridors join as in OpenStreetMap, no terrain, sea or street shows below ground, and the drawing time on the platform is below that of the square.

**Stage 3, the ride.** The seat stays when the train enters the rock at Kalasatama. A dark tunnel with lamps, then Hakaniemi as the first full station, and Rautatientori, where one can get off and walk up. Sörnäinen and Helsingin yliopisto pass as plain halls with their name and colour. To show: from Herttoniemi over the sea into the rock and out on the station square.
Done when: a rider stays seated from Herttoniemi to Rautatientori in live and recorded traffic, the train stands at the platform when the feed says so, and nothing pauses above 33 ms at the portal or at a station.

If only one stage is wanted, stage 1 is whole by itself.

**Risks**

- The ceiling of the great hall is the thing people know, and its shape comes from photographs. Somebody has to compare from the same standpoint before it goes live.
- One height for each place on the ground is assumed in many places (`heightAt`). Three levels under the square touch walk mode, crowd, shadows, sound and rain. This is the largest piece of work in stage 2.
- Tunnel positions are guesses and the feed reports a train only every fifty metres or so. Without a surveyed track the train can slide along the platform. A stop has to be fitted to the platform, as on the surface.
- Rautatientori changes until 2029, and a line break in 2027 empties stage 3 of live trains for seven months. The recorded ride has to carry it.
- Phones: one more program and one more light bake in memory. Give the figures before the merge.

## Files that need a yes

All of these were fetched on 25 December 2026 after the yes. The raw files are not in the repository.

| What | From | Size | Licence | Why |
| --- | --- | --- | --- | --- |
| Indoor objects round the station | [Overpass API](https://overpass-api.de/), one query, box 60.1685,24.9365 to 60.1745,24.9445 | 0.3 MB | ODbL 1.0 | Halls, doors, stairs, levels. Stages 1 and 2 |
| The same for the 30 metro stations | Overpass API, six queries | 2.1 MB | ODbL 1.0 | Platforms, entrances. Stages 2 and 3, and the surface stations |
| Saarinen's central hall of 1913, side hall of 1911, waiting room of 1910, basement plan 1:50 | Finna, links above | the side hall is 28.5 MB as TIFF, the others not known | CC BY 4.0 | Shape and ornament of the vaults |
| Up to four pictures of the hall, [Interior of Helsingin päärautatieasema at night 2022-09-18, 01 to 07](https://commons.wikimedia.org/wiki/Category:Interior_of_Helsinki_Central_railway_station) | Wikimedia Commons | 42 to 47 MB each, about 1 MB when reduced | CC0 | Colours and materials, textures allowed. I know only the titles and have not looked at them |
| [Great hall, April 2020](https://commons.wikimedia.org/wiki/File:Great_hall_of_the_Central_Station_in_Helsinki,_Finland_during_the_COVID-19_pandemic,_2020_April.jpg) | Wikimedia Commons | 10.9 MB | CC BY 4.0 | The hall almost empty, by its title |
| Rautatientori: two pictures of the platform entrance of July 2025, one of the compass level of 2019 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Rautatientori_metro_station) | 5.1, 5.8 and 10.5 MB | CC0, CC0, CC BY 4.0 | Stage 2, state after 2024 |
| Platforms of Helsinki with official lengths | Digitraffic infra-api, `laiturit.json` | 50 KB | CC BY 4.0 | Check of our 19 platforms |

A question instead of a file, if the owner wants to ask: Kaupunkiliikenne for the building history of Rautatientori (2025) with its sections, and for leave to use the floor guides. VR for a section of the great hall. One dimensioned section would replace most of what is illustrative above.

## Found on the way

- Kalasatama, Kulosaari and Herttoniemi have platform outlines in OpenStreetMap now (127 to 136 m long, 7 to 12 m wide). A rider with a window seat glides through three stations that are not there today. That is the cheapest gain for the metro, needs no underground at all, and could be a task of its own.
- The Kaivokatu side of the metro will look different from the end of February 2027.

Notes: the counts come from OpenStreetMap as of 25 December 2026. Ask Overpass for `indoor`, `level`, `highway=steps|corridor|elevator`, `railway=platform|subway|subway_entrance` in the boxes above. Large queries fail with a 502 when the server is busy, five stations at a time worked.

## Stage 1 as built

From the square through two open pairs of doors, a vestibule, the great hall and one of three archways into the hall across the platform ends, out through the glass porches to the trains, and back. `ARCHITECTURE.md`, "The great hall", says how it works and where it is.

**From data:** outer walls, roof ridge at 24.3 m, floor at the doors at 4.2 m (municipal model); the outline of 36 x 18 m, the three porches with their doors, the kiosks beside them, the place of the escalators, the two entrances that are open (OpenStreetMap); the arch of the window (our model of the front).

**Our drawing, after Saarinen's perspective of 1913 and the photographs:** where the vault starts (14.2 m) and that it is a half circle of 9 m, its ribs, how deep the side arms are, the blind arch and the archways, every ledge, relief and tile, the pattern and the polish of the floor, all lamps and how bright they are, doors inside, benches, parapet, the render and the windows of the wall to the platforms, the board's case, the people. The relief is a plain bud pattern and not the carving.

**Live:** the board over the way to the trains shows the real next departures (Digitraffic, the feed of the station board). Its place and look are our drawing. It shows the present minute, whatever hour the city shows.

**Left out on purpose:** other names, signs, shops, ticket windows, adverts, art. The doors to the waiting halls are shut. The escalators do not run and cannot be entered.

**What failed or was wrong on the way**

- The photographs called "interior at night" on Commons show the hall towards Rautatientori and the hall across the platforms, not the great hall. Only the picture of April 2020 and the drawing of 1913 show that one.
- The ground of the city lies at 3.4 to 4.2 m under the hall and came through the well and the floor. The well is cut out of the terrain now (`compile-entrances.js`), and the floor lies 2 cm over the paving.
- Dark dotted lines beside the pilasters: the contact shade of `optics.js` samples a few points at each pixel and turns a step of 12 cm in an evenly lit wall into dots. With the baked light on the wall they are gone in the pictures.
- The first bake had bright lines along edges. The outermost texel of a wall lies exactly in the corner, and its rays slipped through the seam to the sky. Such texels now look from a little inside, and a ray only counts as sky when it leaves by a real opening.
- WebP cannot hold a picture taller than 16,383 pixels: one picture for each light instead of one for all.
- What the walls give back of the sun was there even when the houses across the square kept the sun off the window. In December they do at noon. Five looks at the shadow map now scale it.
- The sun drew a dashed bright band on the wall over the inner doors: the ray to the big window did not know the wall below it. The lobby is left out now.
- `?station=hall` first put the visitor on the square, because the walls were still solid when the link was opened. One now waits before the doors until the hall is there, unless one walks on.
- Pictures taken after 12 seconds showed the paving outside without joints. That was the picture and not the hall.

## Checked for the release, 25 December 2026

On a86a1f93, with r8/christmas 629fee04 merged:

- `npm run test:offline`: 1,479 of 1,479. `tools/link-check.js`: every shader links by day, dusk and night and with snow, 16 textures at most.
- `tools/hidden-check.js`: nothing visible is missing, 20 eyes each round 190,400 and 190,250, and 24 eyes in the hall (`--hall`, new, it stops when the hall is not there).
- Opening scripts: 455,786 bytes, 576 more than without the hall, 214 below the limit. The plan, the people and the board come with the hall now. `domain/hall-door.js` is what stays in front: which doors open, and that nobody gets in before.
- Time to draw on a quiet machine, 1440x900 at density 2, median: the hall 3.48 ms in March at noon and 3.07 ms on a December evening, the street at 245,420 4.25 and 3.94 ms in the same turns. The square before the station 4.25 ms with the hall and 4.11 without, +0.16 ms or 3.8 % ± 0.6.
- Walking from the square through the doors to the trains and back, twice: the longest frame was 16.8 ms at 60 pictures a second, none was late.
- The board was seen with the real departures.

## Still weak or open

- The picture stops while the hall arrives with a cold driver, see "While the station arrives" below.
- The back of the shut middle door is a plain wooden slab from the lobby.
- By day the big window has no reflection from outside, one looks straight through.
- From close by, the roof of the porch hides the last row of the board.

## Stage 2 as built

From the square by the escalators K or L into the passage under the square, down a stair to the deck over the compass level, by the short escalators to its floor, by the four long ones (51 seconds) through the vaulted shaft to the glass doors of the platform at y = -22. And back up. A shutter stands behind these doors until there is a platform hall: whoever builds it sets `doors.open` in `domain/metro-way.js`. One walks or stands still and is carried. `?station=metro` opens before the mouth of K. `ARCHITECTURE.md`, "Rooms and floors over each other" and "The way down to the metro", says how it works, what is mapped and what is our drawing.

**From data:** where every passage, stair and escalator runs and how long it is, that three of the four long escalators run up and one down, the outline of the compass level, the edges of the platform (OpenStreetMap), 22 m under the sea (published).

**Our drawing**, looked at in free photographs of the compass level (2019, CC BY 4.0) and the platform (July 2025, CC0), from which no picture is used: all other heights, widths, tiles, columns, balustrades, vault, lamps, the drawing of the rose, the people.

**Left out on purpose:** shops, adverts, ticket machines, readers, the screens, the ceramic pictures and every other passage, which ends at a plain wall. The stair from the great hall down to the passage was shut then, see "The floor under the station".

**What failed or was wrong on the way**

- The coarse land that lies under the street tiles as a backdrop was 0.4 to 1.8 m high here and covered the floor of the passage with a navy sheet. It is 12 m lower round the station now (`overCellar` in `terrain-grid.js`).
- The skirts of the station's walls reach down to 1.5 m and hung into the lobby behind K. Both lobbies end before them.
- Vault, columns and one wall were wound the wrong way. The bake took their rays for rays inside a wall, and the vault came out black. A small check of every triangle against its normal found them.
- **Flicker at the foot of the escalators, seen by the owner on the live site.** Two surfaces lay in one place and the card picked one or the other: the floor of the compass level ran on under the lowest steps (0 mm apart, 1.9 m2), the floor of the passage began 13 cm too early under the last steps of K and L (2 mm), the walls there overlapped (1 to 2 mm), and so did the back of a sign, the edges of the stair, the lines before the steps and both ends of the fixed stair (0 to 4 mm). Each time one of the two is gone. `tools/shared-surfaces.js` finds such places from the triangles, a test asks it for the whole way with the steps in motion.
- The yellow edge of the steps broke into dots: `fract()` jumps from 1 to 0 exactly there.
- The flat roof of the house on the platform cut through the shaft where that rises past it. The test that looks up from every place one can stand on found it.
- The end of the handrails stood in the way of the landing. The same test found it.
- After some seconds on the compass level a visitor stood in the street again. Below ground the streets are not worth any work, so the block of the station was dropped, and my floors belong to it. `cityWaits` holds for a ride only now, with a test.
- "The longest pause is 50 ms now" in the commit "Let the parts of the station come one at a time" is wrong. I had counted by the page's clock, which runs on while the graphics process stands still. On the screen it was 65 to 75 ms, four times.
- The great hall failed at dusk for some hours on this branch. Its shader had two entries after the glass got a program of its own, and the twilight wraps exactly one. `tools/link-check.js` found it, a test holds on to it now.

## While the station arrives

A driver builds a program when it first draws with it, and the screen stands still meanwhile. Count the screen and not the clock of the page (`stopsOf` in `tools/frame-blame.js`).

What was done: the hall is cut into five programs, `unveil` in `concourse.js` shows one part at a time and waits until the driver is idle, and the sun in the hall asks for the shadow of the city with two lookups instead of the soft one. The pictures before and after look the same.

First draw of each program alone, cold, middle of five, not on a quiet machine:

| | with the soft shadow | with two lookups |
|---|---|---|
| Outside | 75 ms | 50 ms |
| Plaster | 89 ms | 66 ms |
| Floor | 100 ms | 78 ms |
| All the rest | 96 ms | 78 ms |
| Glass | 15 ms | 15 ms |

What did not help: leaving out the reflections of the lamps, the bars of the window in the floor, the light of the evening or four of the five layers of light. Each changed less than the noise. The work is spread over the whole program.

The work on these stops ended here on purpose, because the city moves to WebGPU, where pipelines are built beside the page. How long the picture stops with the two lookups was not measured on the screen, only the programs alone.

## Stage 2, checked on 25 December 2026

- Walked in the running app from the mouths of K and of L down to the shutter, in March and June light, in rain and on a December evening. With snow only down to the passage behind K: none falls inside. The way back up is walked by a test, not in the app.
- `npm run test:offline`: 1,540 of 1,540 on 5712097f. Opening scripts 466,068 bytes, limit 470 kB. That state has the metro as of 53dfbffe inside.
- `tools/link-check.js`: every shader links by day, dusk and night and with snow, 16 textures at most.
- Time for a frame, 1440x900 at density 2, median of six, **not on a quiet machine**: square 3.9 to 4.3 ms, deck 2.2, compass level 2.8, long escalators 3.0, platform doors 2.5.
- The lights of the way are one file of 35 kB.

## Stage 2, missing or weak

- The square with and without the way was not timed against each other, nor were the stops on the screen during the whole walk.
- `tools/hidden-check.js` was not run again after stage 2.
- The sounds on the way were not listened to.
- Whoever is moved more than about 0.8 m up or down in one step falls out of a room below ground and stands in the street. Walking and riding do not do that, a frame counts for 0.1 s at most.

## Stage 3, the platform hall of Rautatientori: first step, plain materials

Through the glass doors onto the platform, a train comes in, one gets on by the same button as in the street, rides away, and can get off there again. `ARCHITECTURE.md`, "The platform hall of Rautatientori", says how it works, what is mapped and what is our estimate.

**Checked in the running app, 25 December 2026** (WebGPU, recording): walked from the mouth of K to the platform, saw 50-123 come in from 72 m and 10 m/s to a stand, got on by the button, rode off to 58 km/h in the tunnel, and in a second run got off again at the platform and went back to the foot of the long escalators. Nothing missing in any picture. On the platform 24 draws and 107,000 to 131,000 triangles, 17 and 44,000 on the compass level, 192 to 202 and a million in the street. The light is one file of 19 kB.

**What failed or was wrong on the way**

- **Nobody could have got on at an underground station.** While a metro stands it is silent, and its last report still tells the speed on the way in: 50-135 stands at Rautatientori in the recording from second 23.5 to 43 and says 9.2 m/s, 79 m before the stop. `domain/metro-plan.js` knows that it stands, `stationary()` in `domain/boarding.js` read the report. It reads the way now. A test boards that train.
- With that repaired, somebody in the street over Hakaniemi would have been offered a train 21 m below. A metro in the rock is offered only from a platform now.
- Boarding took 6 seconds and then showed the city from below for 0.6 s, since nobody had asked for the cabin of the metro. It is made when a train is within 145 m now: 81 ms, and no picture of the city.
- "Follow" stood where "Board" belongs, a train of two units was offered twice, and there was no "Get off": the metro had been left out of all three as long as it had no platforms. That was so at Kalasatama and Kulosaari as well.
- Somebody in the street was offered a train under the ground while `metro.js` had not loaded. A test had asked only for the two answers it can give afterwards.
- Making the surfaces stopped the picture for 238 ms. They come from a worker.
- The hall did not load for somebody on foot: `linkReady` takes meshes and got a group.
- The end walls lay in themselves (38 m2) and closed the inner 0.8 m of each tunnel mouth. The search for two surfaces in one place found it.
- Slits between the end walls and the rough vault: the walls reach 0.4 m into it.
- The "Exit" on the signs of the stair was hidden by a beam. They hang lower.

**Open**

- In the real hall there are also lamps on rails, loudspeakers, screens, adverts and signs of exits, all left out.
- The sound was not listened to. Its facts were read: the train that comes is named from 72 m before the stop, with its speed.
- The hall was not timed on a quiet machine or on a phone.

## Stage 3, second step: the look, the travellers, phones

- **Look**, compared with the photograph of July 2025: tiles of 9 x 13 cm in calm shades with a few darker columns, a plinth of stone, crumbs and holes in the sprayed vault, and the red and white band over the whole front and 4.9 m round both corners. The text is only the name that was there before. How long the band is on the sides is our estimate.
- **Travellers**: a test runs 25 minutes with trains on both tracks: 70 got off and 84 on, nobody appeared, vanished, leapt or went through a shut door. In the app I saw them get on, with doors that only my test build called open: the trains do not tell about their doors yet (`metro-ride.md`), and until then people wait and nobody gets on or off. Nobody was seen getting off in the app.
- **Triangles below ground at phone size** (402x714, all passes, 11 places, 12 directions each, one train in the hall): 94,404 at most, before the doors, and 32,000 to 65,000 in the mean. The first count of this day at the same doors was 127,000. The compass level has 53,500 at most.
- The hall itself is only 14,500 of them, and its tiles are paint, not geometry. So a coarser vault would have saved about 2,000 and needed a light map of its own. The savings are elsewhere, see `ARCHITECTURE.md`.
- **The sun map of the city was drawn for somebody under the ground**, 288,000 to 333,000 triangles in single pictures, whenever one had walked some metres or a tile had come. Neither it nor the light field is made there now. On the way up it is drawn once.
- **Kalasatama** in the app: up the four flights, 50-306 comes in and stands for 20 s, "Board", the seat, "Get off", and one stands on the platform again. **Kulosaari**: walked up to the platform in the app, but no train of the recording stands there long enough to board, so that is only tested with a made-up train.
- Found there: a train was offered from the opposite platform too, across the other track. `domain/boarding.js` asks now whether the platform lies beside the train.

**Open**: no milliseconds, neither on a quiet machine nor on a phone. With a second train in the hall the count was not taken. Computers still draw up to about 180,000 triangles there.

## Stage 3, third step: people seen from the train

- From a seat one sees who waits, gets on and gets off, and whoever got on stands by the doors and rides along. Seen in the app from both seats of 50-123, standing and up to 59 km/h in the tunnel, with doors that only my test build called open.
- **Triangles from the seat at phone size**: 77,144 at most in 11 directions, standing at the platform. The cabin is about 47,700 of the mesh, so the people are the smaller part. On a computer 131,000 at most.
- **What failed**: whoever stood in the train was placed by the edge of the platform, slid out of the train in the first bend and was gone 150 m on. They follow the rails now, and a test holds them within the sides of the train.
- If the way up is not loaded, which is so for somebody who comes by train from far, its foot is shut. Those who get off then stay on the platform. Only a test has seen that, not the app.
- **Open**: 480 m from the hall whoever still stands in the visitor's train is gone, also if one looks at him. They go before that when nobody looks.

## With the line to Vuosaari and Mellunmäki

- The rails in the hall moved by at most 1 cm, so its light was baked again.
- **What failed**: in the merge the rails in the open were laid in one go again, about 100 ms on this computer and more on a phone. They stop in between now, as they did before.
- The ride panel, the display in the cab and the lists of the excursions said 44 km/h while the metro stood, since that was its last report. They show the speed of its way now.

- Looked at in the app, by day and at night: the hall on foot with 50-123 standing, from its seat (0 km/h while it stands, 45 on the way out), and Vuosaari with 50-301 at the platform. Mellunmäki was not looked at.
- **Vuosaari, open** (known in `metro-ride.md`): the recorded pictures were without houses, since those come from the net. With them a flat roof covers the eastbound rails along the platform and a red house stands across them, so a train goes in there through a wall.

## Stage 4: the halls to the east

Order: Hakaniemi, Helsingin yliopisto, Sörnäinen, then Herttoniemi and Itäkeskus.

**Hakaniemi**

- **Mapped (OpenStreetMap):** one platform of 148 x 10 m between two tracks 13.3 m apart (ways 18377424 and 560325308), escalators and stairs that rise from its middle, escalators at its southern end, two lifts behind its northern one. **Published:** 21 m under the sea, without a source there. **From photographs and descriptions:** one hall without pillars, blue walls.
- **Estimated:** the shade of blue, the vault (5.9 m over the platform) and its sprayed rock, 1.3 m of space beside the trains, the plain house round the stairs in the middle, the steel with the lamps, floor, benches, the look and size of the name signs, how high the doors are. The Swedish name Hagnäs is mapped.
- **Not there:** the way up. Slats hang before the stairs, and the lifts stay shut. In the real station the southern escalators are being rebuilt (OpenStreetMap way 18377407, checked on 23 October 2026).
- **What failed:** our eastbound rails lay 8.4 m beside the mapped ones, up to 9.3 m between here and Helsingin yliopisto, westbound too. `bake-metro.js` took mapped rails only within 5 m of the published shape. It takes them within 10 m now if they run the same way. Then every mapped edge lies within 0.35 m of ours, which follows the rails.
- **What failed: nobody got off.** Whoever should get off had taken a seat in any train that came nearer, also one 16 km away. Only trains within 600 m count now. In the app, counted: 4 off and 7 on at Hakaniemi from the seat, 2 off and 7 on at Rautatientori on foot while the train stood.
- **Repaired since:** of those 4 three were not drawn, because people came into the visitor's own train only where he did not look. They belong to the train now (`simulation/metro-riders.js`). Counted again: 3 off, 3 drawn.
- **The walls,** estimated: panels of 0.9 x 0.6 m with joints, each a little lighter or darker, grime over the lowest half metre. The panels are those that the shader already had, the rest is in the light map.
- **No warning strip at the edge.** OpenStreetMap says `tactile_paving=no` for the westbound platform (way 560325308) and nothing for the other. Of all stations only Siilitie has a `yes`.
- **Cost:** light map 13 KB. Measured in a browser on a computer, from the seat and in 8 directions on the platform with one train, by day: at phone size at most 60,393 triangles and 19 draws in two runs, at computer size 90,968 and 21. With two trains it was not counted. No milliseconds taken, and no real phone. The hall and its pictures are released once the train is 480 m away, seen in the app.

**Helsingin yliopisto and Sörnäinen**

- **Mapped (OpenStreetMap):** two tracks 43 to 50 m apart, at Sörnäinen 44 m, each with a platform on its inner side: H0021 and H0020, 175 and 173 m long, H0025 and H0024, 120 m. The passage that leaves both platforms of Helsingin yliopisto at their western end (way 465145488). At Sörnäinen the foot of the escalators and lifts between the eastern ends (way 35744430). **Published:** Sörnäinen lies 3 m under the sea. **In words and photographs:** yellow walls at Sörnäinen, blue rock at Helsingin yliopisto.
- **Estimated:** the depth of the platforms, 6.2 m from the edge to the wall. They are mapped as a single line, which I read as their middle. The height of Helsingin yliopisto (19.4 and 19.1 m under the sea, from the profile in `metro.bin`). The vault, 5.6 m over the platform, the shades of yellow and blue, concrete walls at Helsingin yliopisto, panels at Sörnäinen, lamps, benches, signs, and at Sörnäinen the place of the way out.
- **Not there:** the way up. The corridor between the two platforms came later, see below.
- **What failed:** the wall behind the platform and the wall behind the track were swapped, the test that looks for holes found it.
- **Seen in the app:** Helsingin yliopisto eastbound with the recorded train 50-123. No recorded train stops at Sörnäinen, and none long enough westbound at Helsingin yliopisto, so those three halls were tried with made-up trains in a copy of the recording that is not in the repository.
- **Cost:** light maps of 10 to 11 KB each. At phone size, one train, from the seat and on the platform: at most 78,442 triangles and 20 draws, on a computer 101,540 and 20 (Hakaniemi 103,873). In the opening script 284 bytes. No milliseconds taken, no real phone.
- **What failed: the sun map of the city was drawn below the ground,** in one picture of about ten, up to 137,000 triangles on top. The way down to Rautatientori, once loaded, told everybody outside its passages that he was not below the ground, and the hall took it back within the same picture. It only clears what it has set itself now (`leaveIt()` in `metro-way.js`). Hakaniemi had this too when it was handed in, and its counts did not show it. Our first guess, the rehearsal of the hidden city, was wrong.

**Herttoniemi and Itäkeskus**

- **Mapped (OpenStreetMap):** both lie one floor under the street. Herttoniemi has one platform of 133 m between two tracks (ways 35744447 and 560115506). Itäkeskus has three tracks and two platforms of 137 m: one between the track to the west and a siding (ways 52203586 and 1260578295), one on the outer side of the track to the east (way 52203591). The stairs and escalators, which way they rise, the lifts, and a glass door in the southern wall of Itäkeskus. The Swedish names.
- **Estimated:** a flat ceiling 3.65 m over the platform, plain houses round the stairs where the map cuts them out of the platform, light concrete, panels on the walls, lamps, benches, signs. Itäkeskus lies 3 m under the street, the metres are ours. Pillars are not mapped, so there are none, although a ceiling of 27 m without any is hardly true.
- **Left out:** at Itäkeskus the southern platform is a metre and a half deeper for 13 m, and a small mapped room beside its stairs. The siding ends in the dark.
- **Edges:** at Itäkeskus they fit the map. At Herttoniemi the mapped edges lie up to 1.7 m beside ours, which follow the rails. One mapped edge there runs right over the rail, so I believe the rails.
- **The way up** and from one platform of Itäkeskus to the other: see "The ways up at Herttoniemi and Itäkeskus". Trains to the east open their doors on the right there, as the map has it.
- **What failed:** the trains at Herttoniemi stood with their front 3.6 m in the tunnel. The recorded reports place them that far forward, and the rule kept only 34 m to the end of the platform, less than half a train. It keeps 40 m now, and they stand 6 m further back. Nothing else on the line moved.
- **What failed:** on the platform to the west of Itäkeskus the train to the east was offered too, across two tracks. Its report lay some metres off its rails. Which platform a train stands at is asked of our rails now (`beside()` in `domain/boarding.js`).
- **Cost:** light maps of 9 and 15 KB. Itäkeskus with two trains, from the seat and in 8 directions: at phone size at most 81,186 triangles and 20 draws, on a computer 128,848 and 22. Herttoniemi with one: 39,813 and 17, on a computer 70,154 and 19. In the opening script 115 bytes. No milliseconds taken, no real phone.

**The way up at Hakaniemi**

- **What one can do:** walk in at entrance B, down the stairs, along the corridor, down the long escalators, over the track to the west and down to the platform, and all of it back up. No menu and no loading screen.
- **Mapped (OpenStreetMap):** entrance B (node 10719145719), the stairs behind it (way 1238138491), the corridor under the street (18377579), the three long escalators and which way they run (18377621, 1580250910, 1580250911), the corridor over the track (182700326), from its end two escalators down to the west (18377770, 1580250912) and stairs down to the east (1580250905), the lifts. The platform at 21 m under the sea is published without a source.
- **Estimated:** all other heights, all widths, ceilings, lamps, tiles, the look of the doors. The door stands 2 m beside the mapped point, or it would cut a window of our front in half. The stairs and escalators over the platform begin at one point of the map and are moved apart by one or two metres.
- **What does not fit together:** 46.5 m are mapped for the long escalators. At 30 degrees they are 35 m long for our heights. For the mapped length the platform would have to lie about 6 m deeper, or the corridors otherwise. I kept the published depth and put the escalators in the middle of the mapped line.
- **Not there:** entrance A and its escalator (slats hang before that corridor), the lifts (their doors stay shut). The southern ticket hall and its entrances are closed for the renewal of the escalators since October 2026, for seven months, and are not drawn.
- **The doors** are drawn panes that one walks through. One does not see the room from the street, nor the street from inside.
- **What failed:** the end of the corridor and the vault of the hall stood up through its floor as a black sill, seen only in the app. A test asks for that now. The steps of the escalators vanished from some places, because three guessed where they are. On the square one still counted as below ground after leaving, until one was 5 m from the door.
- **Cost:** a light map of 16 KB. When it loads: see "What the street pays" below. At phone size at most 81,278 triangles and 20 draws on the platform with a train, and 76,082 and 21 on the way. In the opening script 51 bytes. No milliseconds taken, no real phone, nobody has listened.

**Across to the other platform, Helsingin yliopisto and Sörnäinen**

- **What one can do:** get off, walk through the corridor to the other hall and ride back.
- **Mapped (OpenStreetMap):** at Helsingin yliopisto the footway from platform to platform (465145488), and at its middle the escalators up to the west (35744433) with an inclined lift beside them (465145489). At Sörnäinen the foot of the escalators up to the east (35744430) between two inclined lifts (465149338, 465149341).
- **Estimated:** width (4.8 m), height, tiles, lamps. At Sörnäinen also that the corridor joins both platforms there: only a private corridor (1497332000) is mapped across. Escalators and lifts are moved by up to 60 cm so that they do not overlap.
- **Not there:** the way up from these two stations. Slats hang before the escalators, the lifts stay shut. Nobody else walks in the corridor.
- **The far hall** comes when somebody walks into the corridor. Until then slats close its door. They go up when it is there with its trains and people. It leaves the card about ten seconds after one has left the corridor.
- **Checked in the app:** Helsingin yliopisto from east to west on a computer, Sörnäinen from west to east at phone size, with trains made up for Sörnäinen in a copy of the recording that is not in the repository. There I also boarded the train the other way. In none of the pictures of the walk was the city drawn.
- **Cost:** light maps of 3 KB each. In the corridor at phone size at most 22,898 triangles and 16 draws, on the platforms of Sörnäinen after crossing 64,816 and 22, on a computer 92,078 and 22 at Helsingin yliopisto. No milliseconds taken, no real phone.

**What the street pays for the station below, and people on the way**

- **Before:** within 180 m of entrance B everybody got the rails and trains of the metro, both stations in the open and the whole way down. **Now** the street has only the door, two small meshes. The rest comes when somebody walks towards the door within 40 m, or stands within 15 m of it (`station-front.js`). It goes again when he is 80 m away. The heading is that of his steps, not of his eyes. The hall leaves the card a few seconds after he has come up. The stations in the open come only near the rails in the open.
- **Measured** on a quiet Mac, phone size, JavaScript slowed 4 times, 200 m on foot past the door and up to it, each case twice. Longest gaps while it loads: 30 and 28 ms before, 28 and 30 ms now, but now at the door and no longer in the street. On the card before and now 292.1 to 292.3 MB, without any metro 291.6 MB. The single longest gap, 45 to 70 ms, comes at the same place without any metro as well (47 ms twice), so it is not ours.
- **So the station was not what janks in that street.** The load was small and is out of the way now. What is hidden goes to the card only when it is first drawn, so the megabytes come on the way down. Those were not measured, nor was an iPhone.
- **People at Hakaniemi** (`simulation/hakaniemi-folk.js`): 16 on a phone, 24 on a computer. They come in at the door, ride down, wait on the platform and go up again, an estimate like everybody else. They share their steps with those of Rautatientori (`simulation/rounds.js`), who move exactly as before. At phone size at most 82,261 triangles and 21 draws.
- **What failed:** a name that was never declared in `vehicles.js` stopped the page near Hakaniemi. No test saw it, only the app did.

**The ways up at Herttoniemi and Itäkeskus**

- **What one can do:** walk in from the street, down to the trains and up again. Herttoniemi has the entrances A, B and C, Itäkeskus A, B and C. At Itäkeskus one gets from one platform to the other through the hall over both.
- **Mapped (OpenStreetMap):** the houses in the street, the doors in their fronts, where stairs, escalators and lifts are, which way each escalator runs. Doors and houses fit together in our picture without moving anything.
- **Estimated:** all heights, how far the rooms reach within the houses, materials, lamps, low walls round the stairs. The fronts in the street are those that the app invents for every streamed house.
- **What does not fit:** our platforms lie 3.75 m and 3.2 m under the street. Escalators there need 6.5 m and 5.5 m in plan, and 5 to 13 m are mapped. So the real floors at Itäkeskus lie further apart. Ours begin at the mapped foot and end sooner, and the floor above reaches further. The ceiling over the platforms of Itäkeskus came down from 3.65 to 3.1 m, or it would stand up through the floor of the street.
- **Not there:** entrance D of Itäkeskus into the shopping centre with its three escalators, and the lifts, whose doors stay shut. Nobody walks about in the upper rooms.
- **Cost:** light maps of 8 and 11 KB. Nothing of it in the opening script but two circles on the map. At phone size, on foot through all of it: Herttoniemi at most 44,054 triangles and 18 draws, Itäkeskus 83,065 and 24. No milliseconds taken, no phone.
- **What failed:** my tool said that no houses stand there, because outside the bundled centre they are streamed. With the published tiles (OpenFreeMap, OpenStreetMap contributors, ODbL) they stood where the map has the doors. And I had moved an escalator aside at Herttoniemi until only 15 cm were left to reach it. The test that walks every way found that.

**The floor under the station**

The owner asked for it: from the great hall down the stairs, through the tunnel to the metro, and up again by the real exits.

- **Sources.** Mapped (OpenStreetMap, 25 December 2026, ODbL): the course of every passage, stairs and escalators, the exits with their letters, the shops in the tunnel as points with a name. Published: the operator's plan of the station has gone from its address (404 on 26 December). The city's open data has outlines of underground zoning plans there and no rooms. The operator says the shops close at the end of February 2027 and the entrance on Kaivokatu at about that time (sttinfo.fi 72542852). Until then all of this is open.
- **1. Great hall to metro, exit J.** Stairs and an escalator in the well, down to the passage. Estimated: their width, the heights, that the escalator runs up. 19 steps are mapped and ours are 22, since our passage lies 3.82 m under the hall. A slope of 30 degrees ends 4 m before the mapped foot.
- **2. The ring round the compass level** with K-Market, Hesburger, My Salad Bar, Espresso House and CandyTown, two short escalators at the western end, and exit A in its house on Kaivokatu. Estimated: widths, heights, how wide a front is, which way the short escalators run. The stairs and the escalator of exit A lie less than a metre apart on the map and are moved apart by one, and its eastern door by 0.7 m, or it would stand out of the house.
- **3. The eastern arm** from the passage under the hall to the southern one, with Shop Tetuan, Helsingin Pantti, Lush, Intian Bazaari, King Kebab and The Store. The map has no steps on it, and our passage lies 1.65 m higher than the ring, so the floor slopes by 5 in a hundred. That slope follows from our heights and is no claim about the real floor. The three shops to the west are mapped some 10 m from the passage: their fronts stand on it all the same.
- **People,** 48 in all, an estimate: between hall and passage, in and out by exit A with a wait at a shop, round by the eastern arm, and 6 in the cross passage to Citycenter. Three of these come in by exit A, stop at Alko and leave by the escalator at Citycenter, which only runs up. The other three wait at its foot and go back to the deck. On average 3 to 4 are in the link, the cross passage and at the way out. Walked at phone size from K to the door of Citycenter: at most 66,335 triangles and 25 draws (looking west along the cross passage), counted in the context of the card.
- **4. Exit B** (escalator, room and door in the block south of Kaivokatu) and **the way to Citycenter**: the mapped cross passage with both links to it, Alko at its western end, and the mapped escalator up into the block. Estimated: the room at the head of that escalator, its door to Kaivokatu, that both escalators run up. On the map the way out of B is open to the air and goes on to the yard of the block, ours has a door and ends at a wall.
- **5. Exits O, Q and R**, stairs without a roof, with their holes in the pavement as at K and L. Mapped (OpenStreetMap, 26 December 2026, ODbL): where each runs and which way it rises, the 28 steps of R, and that O has two flights with a landing between them, the lower one covered, the upper one open, and the entrance on the landing. The 28 steps fit our depth of the passages: 5.33 m, 19 cm each. Estimated: the widths, the heights, the number of steps of Q and O, the kerbs and railings, the doors at the foot of Q and R, the sign with the M. We found no free photograph of any of the three. Q ends 1.2 m further east than mapped and lies 70 cm further south, because a street lamp of ours stands on the mapped line. *What failed:* they were a mesh of their own first, which the opening view of a phone drew in every pass from far above: 180 to 183 calls to the card where 179 and 181 are allowed. `tools/phone-budget-check.js` found it. Now they are part of the mesh of entrance K.
- **State on 26 December 2026: exits O, Q and R (`r8/station-open-stairs`, 5047f935) are ready to merge.** The stairs are part of the mesh of entrance K, which saves the call to the card that was one too many on phones. The hand-in passed, eight walks by day and at night never got stuck, below ground at most 69,677 triangles and 30 draws at phone size. *Weak:* at night the walls of the stairs look bluer than the street.
- **The passage west, with exits S and F** (`domain/west-passage.js`). *Mapped:* the middle lines of the passages, the stairs of S and F, the fronts both come up in, the letters, the names Sokos and Forum. *Estimated:* widths, heights, lamps, materials, both doors at the ends. The map gives no height and no ramp. But 7.4 m of stairs at S and 12.4 m at F do not reach down to the floor of the station, so ours rises by 3 m on 56. S has its door 2.4 m beside the mapped point, for the stairs and the passage lie closer together on the map than both are wide. No shop is mapped there. Among 40 pictures that Wikimedia Commons gives for Forum, Sokos and the tunnel (26 December 2026) none is titled as this passage, so its walls are bare. *What failed:* the test that looks for gaps called the tracer with points where it takes numbers, and saw a gap everywhere. A bake ran for three minutes beside the queue and was stopped.
- **State on 26 December 2026: the passage west (`r8/station-west`) is walked at phone size** by S to Sokos, by F, and by O to the end before Forum, by day and at night, without getting stuck. The passage itself needs at most 33,000 triangles and 22 draws. *What the pictures showed and the tests had not:* the floor of both three-cornered cells was black, for their corners were laid so that the first three stood in one line and the face had no direction. A test now asks every face for one. The route of the test to S began inside the house next door. In every door to a station one saw the inside of the house for the 12 cm between the drawn leaf and the wall; one now counts as inside from the leaf on. *Next:* the escalators of exit G into Forum, with `domain/deep-ways.js`.
- **The ways up at Sörnäinen (exit C) and Helsingin yliopisto (exit E)** (`r8/station-yliopisto`, 26 December 2026). One walks from the pavement to the corridor between the platforms and back. *Mapped (OpenStreetMap, ODbL) and estimated:* at the head of `domain/sornainen-way.js` and `domain/yliopisto-way.js`. All heights but that of the platform at Sörnäinen are estimates. *What failed:* the door of exit E hung 1.2 m behind the drawn front of its house, so nobody could see it from the street. No test knew, the first picture of the walk showed it. The door hangs in that front now, 2.3 m from the mapped point, and a test measures it at both stations. *Not built:* A, B, D, E at Sörnäinen, A, B, C, F, G at Helsingin yliopisto, all lifts.
- **For exits A, B, D and E of Sörnäinen,** in metres of its cross corridor (`domain/crossings.js`): passage 462782333 by 11.4,96.9 to -6.6,107.9, on to -22,108.1 and by -48.9,98.8 to -76.5,99.6. Exit A at 7.8,90.6, B at -15.3,106.6 and -16.7,104.3, D at -42.5,86.8 with 31 steps, E at -82,107.3 with 24.
- **For the other exits of Helsingin yliopisto,** in metres of its cross corridor: "Opintoputki" (323451511) from -4.7,-101.4 by 4.5,-85.2, 11,-70.9, 17.9,-56.7, 22.7,-40 and 37.8,-19.6 to 60.9,-2.8. Exit A at 4.8,-81.4 with 24 and 23 steps, B at 61.3,-3.6, C at 31.9,-52.7, F at -9.7,-106.3 with 31 steps, G at 118,-120.
- **Not there yet:** Exit C, which is a lift, and all other lifts. The passage south from the cross passage to Lidl and Tokmanni, what lies behind the ends of the western passage in Sokos and Forum with the escalators of exit G, Cybershop, Lan Venus Kynsistudio.
- **Seen in the app** at phone size, in Chromium on a Mac, on foot without getting stuck: from the square through the great hall, down the stairs, by the eastern arm to the compass level and up the escalator into the hall again, by day. By exit A down, round the ring, over both short escalators and out to Kaivokatu, at night. Where only the underground is drawn: at most 64,721 triangles and 25 draws. No milliseconds of a phone, no iPhone.
- **Material and light from photographs.** 50 pictures from Wikimedia Commons, looked at and not used in the app, none of them in the repository. Their list with title, author, licence and date is outside of it as well, most are by JIP, CC BY-SA 4.0. Taken from them: floor tiles in cream, white slats over the passages, ribs of beige concrete over the compass level, both passages open to it over a brown front with a pane, brown granite, a band with the name of the station, round seats at the columns, dark cladding round the long escalators, green light between the handrails of the short ones, the blue sign over the stairs in the great hall, brass handrails, and there a second escalator: a picture of April 2024 shows one on each side of the stairs, the western one running down. The colours are read by eye.
- **Hesburger moved down.** The map has it on level -2, so it stands on the compass level under the northern passage and no longer beside K-Market. Shelves and counters behind the windows stand for a shop and show nobody's goods.
- **What one sees through the well.** From below the floor of the great hall only what stands in the opening of the well is drawn, see `domain/hatch.js`. Triangles that go to the card at phone size by day, everything against the opening, one place each, Chromium on a Mac:

  | Place | Everything | Through the well |
  |---|---|---|
  | Foot of the stairs, towards the passage | 291,314 | 74,284 |
  | Foot of the stairs, looking up | 463,936 | 131,634 |
  | Further into the passage, looking up | 480,646 | 154,412 |
  | Half way on the escalator | 441,191 | 376,048 |

  Picture pairs of these places show nothing missing. Looking up is still above the 100,000 that hold elsewhere below ground: the rest is the hall itself, whose parts are large. Half way, the eye is so close under the floor that the opening shows nearly all of it. No milliseconds, no iPhone.
- **Seen again after the rebuild,** at phone size in Chromium on a Mac, without getting stuck: in by exit A, round the ring, down the short escalator and across the compass level by day, along the cross passage and out at Citycenter by day, out by exit B at night. Where only the underground is drawn: at most 70,337 triangles and 28 draws.
- **What went wrong in the rebuild:** a strip of 10 cm at the western end of both galleries had no wall, a test route found it. One ride was shared by several people, who then jumped by metres. The blue sign hung 2.02 m over the escalator.
- **Steel and door frames.** The covers of the escalators under the central station, and the inner sides of the long ones and of those at the exits, are brushed steel instead of nearly black, the frames of the glass doors a pale bronze. Read from photographs of April 2022 and September 2024 (Wikimedia Commons), by eye and not measured. The shaft of the long escalators stays dark and the handrails black, as there. The doors share one shader, so those of the other stations have the pale frames too, without a photograph of each. The stairs of the great hall keep their brass.
- **What the tests found before anybody saw it:** one could stand on the end of the low wall beside an escalator (at Herttoniemi and Itäkeskus too), and in the handrail where it reaches out into the compass level. A gap of 10 cm at the end of a sill. The city stopped being drawn while a strip of the hall was still to be seen up the stairs.
- **State on 26 December 2026: both ways up (`r8/station-yliopisto`) carry the ways of Puotila too.** Walked at phone size in Chromium on a Mac on 86c7c0e2, both stations down and up, by day and at night, without getting stuck, below ground at most 41,734 triangles and 21 draws. 35 rooms of all stations were compared in pairs: rooms of different stations meet nowhere. *What failed:* since ways begin behind the frame of a hall's opening, these two had a gap at the foot of their escalators, for they begin in a corridor. Such a shaft is now `flush`. *And:* the hand-in of 86c7c0e2 failed at one limit, 7.79 passes in a picture from above at night where 7.76 were allowed. The trunk raised that limit to 8 on the same evening, for a reason that has nothing to do with the stations.

## Next step: the whole line as a visitor

Not done, dropped when the work was wrapped up on 26 December 2026. From the street at Koivusaari down, by train to the next station, up to the street, down again, and so on to Mellunmäki, at phone size, and write down what one stumbles over. The lines to walk are in the tests of the ways, in `tests/station-routes.js` and in the `ways` of `domain/surface-stations.js`.

Tried once, at Koivusaari: the way down worked, and on the platform a train to Tapiola was offered. The run gave up waiting before the train to Vuosaari came, so no ride and no way up from a train was seen. A train may take minutes to come.

Known already:

- **Bus 71 on the pavement at Helsingin yliopisto.** In the replay it passes exit E 2.3 to 4.4 m from the front of the house. In one walk a driver's cab filled the picture right outside the door, most likely that bus driving through the walker.
- **A parked car** stood in the way to exit E in one walk.
- **Doors look like walls of glass.** Between the outer and the inner pane one sees only the inner pane for half a step, pale by day and dark at night.
- **Bare walls and nobody there** in the corridors of Sörnäinen and Helsingin yliopisto.
- **The other exits** of both stations stay shut, and so does the end of the western passage before Forum.

## To check by ear

Nobody has listened yet. With headphones, sound on, at Rautatientori, in this order:

1. **Down from the square**: the street gets quiet behind the first corner and is gone at the compass level. The escalators hum louder as one comes near them, from their own direction. No click or gap where one floor passes into the next.
2. **On the platform with no train**: a hall with a long echo, low voices, no traffic, no gulls, no rain.
3. **A train comes in**: first from the side of its tunnel, then past the ear and along the platform. It gets louder without a jump, the pitch falls as it brakes, and it is quiet when it stands.
4. **Doors** (only when the trains open them): the opening, the signal before they close, the closing, each at the moment one sees it, and from the train and not from everywhere.
5. **It leaves**: the pitch climbs with the speed, the sound goes away into the other tunnel and does not stop at once.
6. **From the seat**: the hall is muffled. On the way out it changes to the closer, louder tunnel when the wall comes up to the window. Wheels and motor rise with the speed, and nothing repeats that one can count.
7. **Get off and go up**: the sound of the cabin ends as one steps out, and the street comes back only near the top.
8. **Loudness**: nothing in the hall is louder than a tram that passes close in the street, and one can leave the sound on for five minutes.
