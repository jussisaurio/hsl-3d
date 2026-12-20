import { derbyTitle } from "./domain/prediction.js";
import { signCount, puzzle } from "./domain/trip-games.js";
import {
  Trophy,
  Activity,
  Stamp,
  TramFront,
  Tickets,
  Images,
  MapPin,
  Radio,
  Radar,
  Ship,
  Compass,
  Shuffle,
  AudioLines,
} from "lucide";

// The catalogue contains display data only. Each activity module stays lazy.
export function activities(book, total) {
  const score = book.signs[signCount()];
  const best = score ? `Best ${score} / ${signCount()}` : null;
  const collected = book.tickets.length;
  return [
    {
      id: "radar",
      group: "Observe",
      icon: Radar,
      name: "Fleet radar",
      hint: "Rides nearby",
      description: "Find a ride around your map position",
    },
    {
      id: "ships",
      group: "Observe",
      icon: Ship,
      name: "Harbour watch",
      hint: "Live ships · AIS",
      description: "Find real ships · Live AIS",
    },
    {
      id: "weather",
      group: "Observe",
      icon: Compass,
      name: "Weather room",
      hint: "FMI · Rain & snow",
      description: "FMI radar · Preview rain or snow",
    },
    {
      id: "spotting",
      group: "Observe",
      icon: TramFront,
      name: "Tramspotting",
      hint: "Platform views",
      description: "Watch the tracks from the platform",
    },
    {
      id: "pulse",
      group: "Observe",
      icon: Activity,
      name: "City pulse",
      hint: "Movement & delays",
      description: "Track movement and delays",
    },
    {
      id: "reach",
      group: "Observe",
      icon: Compass,
      name: "How far can I get?",
      hint: "Travel time map",
      description: "Explore the next hour from here",
    },
    {
      id: "derby",
      group: "Play",
      icon: Trophy,
      name: derbyTitle,
      hint: "Pick the winner",
      description: "Pick a winner from two moving services",
    },
    {
      id: "lost",
      group: "Play",
      icon: MapPin,
      name: "Lost in Helsinki",
      hint: "Daily map puzzle",
      description: `Daily challenge · Pin ${puzzle.views} mystery views`,
    },
    {
      id: "quiz",
      group: "Play",
      icon: Compass,
      name: "Field trip",
      hint: `${book.stamps.length} / ${total} stamped`,
      description: `${book.stamps.length} / ${total} sights stamped`,
    },
    {
      id: "inspect",
      group: "Play",
      icon: Stamp,
      name: "Stamp Duty",
      hint: best ?? "Check stop signs",
      description: best
        ? "Inspect bilingual signs · " + best
        : "Catch the swapped Swedish stop names",
    },
    {
      id: "beat",
      group: "Play",
      icon: TramFront,
      name: "Beat the tram",
      hint: "Sprint in Walk",
      description: "A short sprint against a real tram",
    },
    {
      id: "ride",
      group: "Explore",
      icon: Shuffle,
      name: "Surprise ride",
      hint: "Board a service · R",
      description: "Board a moving service · R",
    },
    {
      id: "radio",
      group: "Explore",
      icon: Radio,
      name: "Dispatch desk",
      hint: "Fleet awards",
      description: "Minor distinctions in public transport",
    },
    {
      id: "music",
      group: "Explore",
      icon: AudioLines,
      name: "Transit FM",
      hint: "Make music",
      description: "Make music with the fleet",
    },
    {
      id: "print",
      group: "Explore",
      icon: Tickets,
      name: "Ticket machine",
      hint: collected ? collected + " collected" : "Print a souvenir",
      description: collected
        ? collected + " souvenirs in your collection"
        : "Print a souvenir from a real service",
    },
    {
      id: "album",
      group: "Explore",
      icon: Images,
      name: "Postcard album",
      hint: "Views & prints",
      description: "Collect views · Make a travel print",
    },
    {
      id: "timeMachine",
      group: "Explore",
      icon: Images,
      name: "Time machine",
      hint: "Archive photos",
      description: "Match an archive photo to its decade",
    },
  ];
}

export function bindActivities(items, actions) {
  const bound = Object.create(null);
  for (const { id } of items) {
    if (
      id in bound ||
      !Object.hasOwn(actions, id) ||
      typeof actions[id] !== "function"
    )
      throw Error("Invalid activity binding: " + id);
    bound[id] = actions[id];
  }
  return bound;
}

export function tripGroups(items) {
  const groups = new Map();
  for (const item of items) {
    const title = item.group ?? "Explore";
    if (!groups.has(title)) groups.set(title, { title, rows: [] });
    groups.get(title).rows.push(item);
  }
  return [...groups.values()];
}
export function tripMenu(items, { icon, button, esc, last }) {
  return tripGroups(items)
    .map(({ title, rows }) => {
      const cards = rows
        .map(({ id, icon: i, name, description: desc, hint }) => {
          const summary = hint ?? desc;
          return button(
            id,
            icon(i) +
              '<span title="' +
              esc(desc) +
              '"><b>' +
              esc(name) +
              "</b><small>" +
              esc(summary) +
              "</small></span>",
            "trip-tile" + (last === id ? " trip-recent" : ""),
          );
        })
        .join("");
      return (
        '<div class="trip-set" role="group" aria-label="' +
        esc(title) +
        '"><div class="trip-group" aria-hidden="true">' +
        esc(title) +
        '</div><div class="trip-tiles">' +
        cards +
        "</div></div>"
      );
    })
    .join("");
}
