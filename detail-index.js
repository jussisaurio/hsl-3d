// Only asynchronous assetFetch callers use these paths. Night photographs of
// the ground replace a smaller picture, and nobody needs them by day. The
// traffic of an area is asked for once its cars may come into view. The same goes for
// the stops far from the station, the flat map, the plots of the suburbs and the models
// of the landmarks.
export const detailIndex = "/detail-index.pack";
export function isDetail(path) {
  return typeof path === "string" && /^\/(city\/openings|ground|hall-light\/|traffic|vector|plots|monuments\/|stops\/(?!-?[01]_-?[01]\.))/.test(path);
}

export function detailLoader(files, fetch, index=detailIndex) {
  let pending;
  return function load() {
    // All blocks share this request. A single moving camera must not
    // cancel it when the initial block leaves the frustum.
    return (pending ??= fetch(index)
      .then(async (response) => {
        if (!response.ok) throw Error("Detail index HTTP " + response.status);
        const table = await response.json();
        Object.assign(files, table);
      })
      .catch((error) => {
        pending = undefined;
        throw error;
      }));
  };
}
