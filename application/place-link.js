// Priority for legacy URLs that carry more than one scene selector.
const tours = ["harbor", "district", "esplanadi", "station"];
// A link to a sight opens where it can be seen, unless it names a place.
// Snow shows best from above, where every visit starts.
const sights = {
  aurora: { tour: "harbor", id: "northward" },
  sunset: { tour: "harbor", id: "waterline" },
  christmas: { tour: "district", id: "senaatintori" },
  rain: { tour: "station", id: "kaivokatu" },
};

export function placeLink(query) {
  for (const tour of tours) {
    const light = query.get(tour);
    if (light === "day" || light === "night")
      return { tour, light, id: query.get("view") };
  }
  if (query.get("station") === "hall") return { tour: "station", id: "hall" };
  for (const sight in sights) if (query.has(sight)) return sights[sight];
  return null;
}
