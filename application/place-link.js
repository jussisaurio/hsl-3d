// Priority for legacy URLs that carry more than one scene selector.
const tours = ["harbor", "district", "esplanadi", "station"];

export function placeLink(query) {
  for (const tour of tours) {
    const light = query.get(tour);
    if (light === "day" || light === "night")
      return { tour, light, id: query.get("view") };
  }
  return null;
}
