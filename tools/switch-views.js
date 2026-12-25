// Views that together show all that the city draws. program-tour.js collects the
// shaders of a release from them, and compare.js --switch looks at all of them.
// Each stands for something that is drawn in its own way. A view leaves this list
// only when what it shows leaves the city.
const street = "245,420,22,.225,1.53", stop = "-58,440,24,.1,.55", rooftop = "300,500,260,.42,.43", aerial = "300,500,1800,.6,.3",
  coast = "804,752,30,.16,-1.72", harbour = "925,858,340,.235,.42", fortress = "2300,2900,300,.35,.4";
const phone = { phone: true, size: "390x844", density: "3" };
export const switchViews = {
  "street-day": { view: street, sky: "day" }, // walls, shop glass, shadows
  "street-lowsun": { view: street, sky: "lowsun" }, // long shadows
  "street-dusk": { view: street, sky: "dusk" }, // both kinds of light at once, the most programs
  "street-night": { view: street, sky: "night" }, // lamps, lit rooms
  "street-rain": { view: street, sky: "night", weather: "rain" }, // wet mirror, drops
  "street-snow": { view: street, sky: "day", weather: "snow" }, // flakes, white ground
  "stop-day": { view: stop, sky: "day" }, // shelter glass, people, signs
  "stop-dusk": { view: stop, sky: "dusk" },
  "rooftop-day": { view: rooftop, sky: "day" },
  "rooftop-night": { view: rooftop, sky: "night" },
  "rooftop-snow": { view: rooftop, sky: "dusk", weather: "snow" },
  "aerial-day": { view: aerial, sky: "day" }, // far tiles, haze, clouds
  "aerial-dusk": { view: aerial, sky: "dusk" },
  "coast-lowsun": { view: coast, sky: "lowsun" }, // waves, reflections
  "harbour-day": { view: harbour, sky: "day" }, // ships, quays
  "harbour-night": { view: harbour, sky: "night" }, // lights on the water
  "fortress-day": { view: fortress, sky: "day" }, // the arch that is cut with discard
  "aurora": { query: "aurora" },
  "forecourt-night": { query: "station=night&view=forecourt" }, // the glass front of the station
  "hall": { query: "station=hall", sky: "day" }, // indoors
  // From the square on foot by escalator K and a stair to the floor over the metro.
  "compass-level": { query: "station=metro", sky: "day", yaw: 1.57, walk: [[107.1, 389.3], [103.6, 399.2], [107.7, 400.2], [116.7, 399.7], [119.1, 401.3], [119.3, 406], [127, 405.5], [127.7, 418.2], [128.4, 430.5], [125.4, 430.7], [115.9, 431.2], [109.5, 433.6]] },
  "tram-seat": { ride: "tram:7:seat", sky: "day" }, // cabin, panes, passengers
  "bus-driver-rain": { ride: "bus::driver", sky: "night", weather: "rain" }, // drops on the pane
  "train-window": { ride: "train::window", sky: "lowsun" },
  // Rock, lamps, the cabin's own light. The streets over it are not in public/ and not seen.
  "metro-tunnel": { ride: "metro:M2:passenger", sky: "day", second: 9, buried: true },
  "ferry-deck": { query: "crossing=day&view=deck" },
  "phone-street-day": { view: street, sky: "day", ...phone },
  "phone-street-night": { view: street, sky: "night", ...phone },
  "phone-aerial-day": { view: aerial, sky: "day", ...phone },
  "phone-aerial-dusk": { view: aerial, sky: "dusk", ...phone },
  "phone-aerial-night": { view: aerial, sky: "night", ...phone },
};
