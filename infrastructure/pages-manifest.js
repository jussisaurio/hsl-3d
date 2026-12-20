// The first two records predate release overlap. Keep ownership separate
// from retention so a second upgrade cannot inherit its grandparent's files.
export function workerSource({ paths, bootstrap, retained = [] }, source) {
  return [
    "const paths = " + JSON.stringify(paths) + ";",
    "const bootstrap = " + JSON.stringify(bootstrap) + ";",
    "const retained = " + JSON.stringify(retained) + ";",
    source,
  ].join("\n");
}

export function readManifest(worker) {
  const lines = worker.split("\n", 3);
  function record(index, name) {
    const prefix = "const " + name + " = ";
    const line = lines[index];
    if (!line?.startsWith(prefix) || !line.endsWith(";"))
      throw Error("Missing Pages manifest record " + name);
    const paths = JSON.parse(line.slice(prefix.length, -1));
    if (!Array.isArray(paths) || paths.some((path) => typeof path !== "string"))
      throw Error("Invalid Pages manifest record " + name);
    return paths;
  }
  const paths = record(0, "paths"),
    bootstrap = record(1, "bootstrap");
  const retained = lines[2]?.startsWith("const retained = ")
    ? record(2, "retained")
    : [];
  const owned = new Set(paths);
  if (
    !paths.length ||
    owned.size !== paths.length ||
    bootstrap.some((path) => !owned.has(path))
  )
    throw Error("Invalid Pages ownership or bootstrap");
  const all = [...paths, ...retained];
  if (
    new Set(all).size !== all.length ||
    all.some(
      (path) =>
        !/^(?:assets\/[\w.-]+-[\w-]{8,}|data\/[0-9a-f]{24})\.[a-z0-9]+$/.test(
          path,
        ),
    )
  )
    throw Error("Invalid immutable Pages path");
  return { paths, bootstrap, retained };
}

// Entries are indexed by the exact published path and Git blob identity.
// Never merge mutable roots (HTML, worker, .nojekyll) or unlisted files.
export function overlap(current, previous) {
  if (current.manifest.retained.length)
    throw Error("Expected a fresh Pages build");
  const retained = [];
  let bytes = 0;
  for (const release of [current, previous]) {
    if (!release) continue;
    const { paths, retained: old } = release.manifest;
    for (const path of [...paths, ...old]) {
      const file = release.files.get(path);
      if (file?.mode !== "100644")
        throw Error("Missing or nonregular asset " + path);
      if (current.files.has(path) && current.files.get(path).id !== file.id)
        throw Error("Immutable Pages asset changed bytes at " + path);
    }
  }
  for (const path of previous?.manifest.paths ?? []) {
    if (current.files.has(path)) continue;
    retained.push(path);
    bytes += previous.files.get(path).size;
  }
  return { retained, bytes };
}
