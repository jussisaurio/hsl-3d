# The same city on a phone
status: review
priority: high
area: performance
branch: r8/phones

Phones get a different city: no picture passes at all (`usesPipeline()` in `optics.js` leaves out compact devices), so no glow, no haze, no contact shade, no wet mirror, edges without smoothing (`phone-edges`), fewer details. All work since autumn was judged on a desktop. Since 25 December a street is drawn in 39 % less time than the day before, so there is room.

Done when: side by side pictures of eight places (opening, street by day, street at night, rain at night, snow, tram seat, market, rooftop) in a phone window (390x844 at density 3, coarse pointer) show the same light and air as the desktop, edges are smooth, text and buttons do not cover the subject; and the phone profile of `tools/long-frames.js` is not worse than before on any path. State what each addition costs in pixels, memory and milliseconds, and keep a way down for weak phones.

Notes: phones have tiled GPUs. Prefer one resolve with multisampling and passes at low resolution, avoid reading depth back, and mind that iOS limits memory. Nobody here has a phone to measure on, so say so and leave a margin.

What was done: four samples on touch screens, the passes of a desktop at the resolution of a phone, the wet mirror at half size, and a measurement behind the title that takes pixels and then passes from slow phones. Costs in pixels, memory and milliseconds are in PERFORMANCE.md, "Phones with the passes of a desktop".

What failed on the way:
- Timing forty drawings in a row showed the new picture 48 % faster. The timer of the graphics card shows it 12 to 32 % slower.
- The scenery cache only at rest, as on desktops, looked worse in the frame profile when arriving in a street (600 and 500 ms of late time against 433 and 350). A phone now keeps scenery from the first still frame.
- One measurement for good: a busy first visit took the passes from a fast device. Later visits now measure again.
- The glow of street lamps hung in the cached scenery and showed as black boxes on the night sky.

Weak: nobody has timed it on a real phone. Memory is calculated, not measured. Snow keeps its older limit of 2,304 flakes on compact devices (6,144 on desktops), so the air is emptier. Laptops with integrated graphics and devices with 2 GB still get the old picture.
Open: the dive from the air into a street had 733 ms of late time instead of 533 in the one visit that was timed. A second pair on a later state gave 534 and 467 ms. Not timed: low, high, day, away, board.

The first visit with cold shaders was worse at first and is better than before now, see PERFORMANCE.md. A real phone: one report on 25 December, "runs pretty well", no numbers.
