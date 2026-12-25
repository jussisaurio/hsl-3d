// What the title says while the city gets ready: a joke, and below it in
// quotes what really happens. The jokes may be anything. The quotes are facts.
export const jokes = {
  buildings: [
    "Digging up Mannerheimintie one more time",
    "Carrying the cathedral up its own steps",
    "Building the West Metro, on time and on budget this time",
    "Stacking Suomenlinna, stone by stone",
  ],
  shaders: [
    "Heating the sauna",
    "Asking a Finn to make small talk",
    "Finding everyone a seat with nobody next to it",
    "Teaching the gulls at Kauppatori to steal pastries",
    "Brewing coffee, already the second pot",
    "Asking the December sun for overtime",
  ],
  rides: [
    "Moving everyone one seat closer to the window",
    "Vacuuming the number 4 tram, end to end",
    "Explaining to a tourist that the 2 becomes the 3",
  ],
  rain: [
    "Turning umbrellas inside out on the Long Bridge",
    "Putting on a second raincoat over the first",
    "Filling the puddles by hand",
  ],
  light: [
    "Ordering eleven minutes of daylight for December",
    "Dimming the sun, it was only visiting",
    "Hanging blackout curtains for midsummer",
  ],
  snow: [
    "Waking up the snow ploughs",
    "Spreading gravel that will stay until May",
    "Losing one glove at the tram stop",
  ],
  feed: [
    "Running for the tram that is just closing its doors",
    "Looking for the travel card in every pocket",
  ],
};
const each = 2600;

// `works` lists what can be under way as [kind, fact]. A fact is the text for
// the quotes, or nothing once that work is done. They take turns.
export function titleNotes(show, works, random = Math.random) {
  const told = Object.fromEntries(works.map(([kind]) => [kind, Math.floor(random() * jokes[kind].length)]));
  let turn = -1, joke, since = -Infinity;
  return function sample(now) {
    if (now - since >= each || !works[turn]?.[1]()) {
      const next = works.findIndex((_, i) => works[(turn + 1 + i) % works.length][1]());
      if (next < 0) return;
      turn = (turn + 1 + next) % works.length;
      const [kind] = works[turn];
      joke = jokes[kind][told[kind]++ % jokes[kind].length];
      since = now;
    }
    show(joke, works[turn][1]());
  };
}
