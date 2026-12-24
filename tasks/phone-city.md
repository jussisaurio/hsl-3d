# The same city on a phone
status: active
priority: high
area: performance
branch: r8/phones

Phones get a different city: no picture passes at all (`usesPipeline()` in `optics.js` leaves out compact devices), so no glow, no haze, no contact shade, no wet mirror, edges without smoothing (`phone-edges`), fewer details. All work since autumn was judged on a desktop. Since 25 December a street is drawn in 39 % less time than the day before, so there is room.

Done when: side by side pictures of eight places (opening, street by day, street at night, rain at night, snow, tram seat, market, rooftop) in a phone window (390x844 at density 3, coarse pointer) show the same light and air as the desktop, edges are smooth, text and buttons do not cover the subject; and the phone profile of `tools/long-frames.js` is not worse than before on any path. State what each addition costs in pixels, memory and milliseconds, and keep a way down for weak phones.

Notes: phones have tiled GPUs. Prefer one resolve with multisampling and passes at low resolution, avoid reading depth back, and mind that iOS limits memory. Nobody here has a phone to measure on, so say so and leave a margin.
