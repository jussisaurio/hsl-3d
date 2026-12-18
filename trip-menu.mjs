// Display only installed actions. The menu never has to import an activity.
const groups = [
  ["Observe", ["radar", "ships", "weather", "spotting", "pulse", "reach"]],
  ["Play", ["derby", "lost", "quiz", "inspect", "beat"]],
  ["Explore", ["ride", "radio", "music", "print", "album", "timeMachine"]],
];
const hints = {
  radar: "Rides nearby",
  ships: "Live ships · AIS",
  weather: "FMI · Rain & snow",
  spotting: "Platform views",
  pulse: "Movement & delays",
  reach: "Travel time map",
  derby: "Pick the winner",
  lost: "Daily map puzzle",
  beat: "Sprint in Walk",
  ride: "Board a service · R",
  radio: "Fleet awards",
  music: "Make music",
  album: "Views & prints",
  timeMachine: "Archive photos",
};

export function tripGroups(items) {
  const available = new Map(items.map((item) => [item[0], item]));
  const result = groups.map(([title, ids]) => {
    const rows = [];
    for (const id of ids)
      if (available.has(id)) {
        rows.push(available.get(id));
        available.delete(id);
      }
    return { title, rows };
  });
  // Never strand a newly added action while its category is undecided.
  result.at(-1).rows.push(...available.values());
  return result.filter((group) => group.rows.length);
}
export function tripMenu(items, { icon, button, esc, book, total, last }) {
  const progress = {
    inspect: book.inspection
      ? "Best " + book.inspection + " / 7"
      : "Check stop signs",
    quiz: book.stamps.length + " / " + total + " stamped",
    print: book.tickets.length
      ? book.tickets.length + " collected"
      : "Print a souvenir",
  };
  return tripGroups(items)
    .map(({ title, rows }) => {
      const cards = rows
        .map(([id, i, name, desc]) => {
          const summary = progress[id] ?? hints[id] ?? desc;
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
        title +
        '"><div class="trip-group" aria-hidden="true">' +
        title +
        '</div><div class="trip-tiles">' +
        cards +
        "</div></div>"
      );
    })
    .join("");
}
