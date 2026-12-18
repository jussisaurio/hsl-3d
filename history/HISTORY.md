# Time machine

Open Side trips → Explore → Time machine. The nearest image uses your position inside the simulation. Tap the image to enlarge it, follow the arrows through the collection, or play a five-photo decade quiz. The museum dates the Railway Square market to 1902 or later and the Töölö photograph to around 1950. Neither is used in the quiz. Kallio is dated only to the 1970s.

Browsing preserves your ride and camera until you choose a camera action. **See this area today** opens a present-day overview near the catalogue coordinates and leaves Walk, Fly or the ride. **Back to photo** reopens the picture. The museum locations often identify the subject or neighbourhood. The original camera direction is unknown.

**Then & now** switches to Walk and frames the 3D city from an estimated street viewpoint. Drag the divider or use the arrow keys to reveal either side. **Next view** cycles through the station from Asema-aukio in 1983, Railway Square in 1948, Mannerheimintie around 1950 and Market Square in 1968. **Photos** returns to the current archive record and **Walk here** releases the camera at the same spot. The archive image retains its aspect ratio and is cropped on narrow screens. The approximate camera locations and lenses in `viewpoints.mjs` were matched by eye against street geometry and surviving landmarks. These are comparisons with a simulation, not surveyed camera poses or historical reconstructions.

## Lost in time

Choose **Lost in time** for five photos from different catalogue locations. Drag the year slider, then tap the map or use its arrow keys. Drag, pinch or use the zoom buttons to adjust your pin. Confirm to reveal the museum record and compare the gold guess with the blue ring. Select **See this area today** and **Back to photo** to visit the 3D area between guesses.

Each round awards up to 600 points for proximity and 400 for the year. Within 300 metres of the catalogue point you get full location credit. Beyond that radius the score decays exponentially over 1.5 km. Each year off costs 20 points down to zero. The game excludes the currently displayed location and the three records with uncertain dates. A shared station pin can occur only once. The map uses the same local OpenStreetMap backdrop as City pulse. Its 12 km square includes Myllypuro. No guesses are sent to a server.

## Source and reuse

[Finna API terms](https://www.kiwi.fi/spaces/Finna/pages/53839699/Finna%2BAPI%2BTerms%2Bof%2BUse) put the metadata under CC0 and require separate rights checks for linked images. No account is required. [Finna](https://api.finna.fi/) returned 14 single-point Helsinki City Museum images, selected from tram, bus, rail and harbour searches filtered to building 0/HKM/, format 0/Image/ and a Helsinki envelope. Details were checked again at /v1/record by ID. The script requires the imageRights and imagesExtended[0].rights designations to match the reviewed record. It records the photographer when available, the museum terms in Finnish, a rights link, and SHA-256 for each local JPEG. No pixel changes were made. CC BY 4.0 applies to four images. The museum marks ten with the Public Domain Mark, which indicates no known copyright restrictions. Keep credits with photos. Respect privacy and avoid using portraits in advertising without consent.

Museum WKT values list longitude then latitude. We excluded generic citywide points, polygons and multi-point records. Six images share one pin near Central. The ferry view is offshore. Nearest-stop checks against this app’s HSL stop set place Pasila within 82 metres of Pasilan asema and the Katajanokka scene within 23 metres of Vyökatu.

Run `node --test history/time-machine.test.mjs` at the repository root to verify the image bytes, credits, projection, quiz rounds and decade choices. Run `python3 fetch-archive.py` from the history directory to repeat the API checks. Existing JPEG files are reused. Review changes in the catalogue before accepting an update.

The photos and credits are bundled separately from the opening view. Vite imports one lazy activity module, and an image receives a URL only when it is displayed. All images are hosted locally. Only an explicit click on a source or licence link leaves the app.

## Photo credits

All photographs courtesy of Helsingin kaupunginmuseo (Helsinki City Museum). Titles and image rights from the museum via Finna.

- 1902 or later [Torikauppaa Rautatientorilla.](https://www.finna.fi/Record/hkm.34076991-8c53-4b47-8eee-49ffcdb3e764) · Trampus, Charles · [PDM](https://creativecommons.org/publicdomain/mark/1.0/deed.fi)
- 1907 [Helsingin rautatieasema ratapihan puolelta](https://www.finna.fi/Record/hkm.0398CCCB-B39C-4DB7-8111-CD8198331F81) · Brander, Signe · [PDM](https://creativecommons.org/publicdomain/mark/1.0/deed.fi)
- 1909 [Vanha rautatieasema](https://www.finna.fi/Record/hkm.2754DE47-153B-4724-B582-9B1EE73AC728) · Brander, Signe · [PDM](https://creativecommons.org/publicdomain/mark/1.0/deed.fi)
- 1928 [Ensimmäinen raitiovaunu Pasilassa 9](https://www.finna.fi/Record/hkm.40FBED1C-3772-496D-A975-8EDBCB9378F2) · Photographer unknown · [PDM](https://creativecommons.org/publicdomain/mark/1.0/deed.fi)
- 1938 [Munkkiniemen vaunu pysäkillä Meilahdessa](https://www.finna.fi/Record/hkm.011E8BC3-0853-4D75-B440-59B1BCEDC518) · Neittamo Oy · [PDM](https://creativecommons.org/publicdomain/mark/1.0/deed.fi)
- 1948 [Linja-autoja ja henkilöautoja rautatientorilla](https://www.finna.fi/Record/hkm.0B7A0D3F-08C0-457F-80AA-04694783F166) · Foto Roos · [PDM](https://creativecommons.org/publicdomain/mark/1.0/deed.fi)
- c. 1950 [Mannerheimintie Humalistonkadun kulmasta pohjoiseen](https://www.finna.fi/Record/hkm.22EECBEE-644A-456E-A67E-C4F961B5DA1D) · Heinonen, Eino · [PDM](https://creativecommons.org/publicdomain/mark/1.0/deed.fi)
- 1968 [Asiakkaita torikojujen luona Kauppatorilla.](https://www.finna.fi/Record/hkm.ed7a34a3-442a-42ee-b63b-35f55dd49f03) · Nurmi, Siiri · [PDM](https://creativecommons.org/publicdomain/mark/1.0/deed.fi)
- 1970 [Näkymä Suomenlinnan lautalta Eteläsataman suuntaan](https://www.finna.fi/Record/hkm.87F29DB3-BBEF-4051-93CA-42AEE87D5251) · Rista, Eeva · [PDM](https://creativecommons.org/publicdomain/mark/1.0/deed.fi)
- 1970s [Liikennelaitoksen raitiovaunu Ensi linjalla.](https://www.finna.fi/Record/hkm.0C9C76F8-054E-4710-BC98-7AA2C79F266A) · Photographer unknown · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fi)
- 1971 [Helsingin rautatieasema](https://www.finna.fi/Record/hkm.4F8BFBDD-2539-496C-B549-489C013A2960) · Rista, Simo · [PDM](https://creativecommons.org/publicdomain/mark/1.0/deed.fi)
- 1983 [Rautatieasema](https://www.finna.fi/Record/hkm.00FA5A84-1E81-41D6-BD35-3ED9B21B1791) · Alanco, Jan · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fi)
- 1984 [Raitiovaunu pysäkillä Merisotilaankatu 12 edustalla](https://www.finna.fi/Record/hkm.991CC669-BFD8-4A57-9421-59B722E3B0F6) · Alanco, Jan · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fi)
- 1990 [Myllypuron metroasema](https://www.finna.fi/Record/hkm.FA17C79A-67C6-49A1-8AC2-3F8556F0D88D) · Alanco, Jan · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fi)
