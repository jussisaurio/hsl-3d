// Only asynchronous assetFetch callers use these paths. Keep the block
// directories synchronous so their request can overlap the lookup.
export const detailIndex = "/detail-index.pack";
export const compactIndex = "/detail-compact.pack";
export function isDetail(path) {
  return (
    typeof path === "string" &&
    (path.startsWith("/city/walls/") ||
      path.startsWith("/city/openings/") ||
      path.startsWith("/roofs/survey/") ||
      (path.startsWith("/city/detail/") && !path.endsWith(".json")))
  );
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
