// Retained paths are grouped by their newest owner, newest first. Only
// counts go in the header. The worker needs only the flat list at runtime.
const header = "// retention-generations ";
function legacy(retained) {
  return retained.length ? [retained.length] : [];
}
export function workerSource(
  { paths, bootstrap, retained = [], generations = legacy(retained) },
  source,
) {
  return [
    "const paths = " + JSON.stringify(paths) + ";",
    "const bootstrap = " + JSON.stringify(bootstrap) + ";",
    "const retained = " + JSON.stringify(retained) + ";",
    header + JSON.stringify(generations),
    source,
  ].join("\n");
}

export function readManifest(worker) {
  const lines = worker.split("\n", 4);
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
  const generations = lines[3]?.startsWith(header)
    ? JSON.parse(lines[3].slice(header.length))
    : legacy(retained);
  if (
    !Array.isArray(generations) ||
    generations.some((n) => !Number.isSafeInteger(n) || n < 0) ||
    generations.reduce((total, n) => total + n, 0) !== retained.length
  )
    throw Error("Invalid retention generations");
  return { paths, bootstrap, retained, generations };
}

// Entries are indexed by the exact published path and Git blob identity.
// Never merge mutable roots (HTML, worker, .nojekyll) or unlisted files.
const retentionPolicy = { depth: 4, bytes: 64 * 1024 * 1024 };
export function planRetention(current, previous, policy = retentionPolicy) {
  if (current.manifest.retained.length || current.manifest.generations.length)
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
  const generations = [];
  if (previous) {
    const { paths, retained: older, generations: counts } = previous.manifest;
    // The parent is guaranteed. Older clients need every dependency,
    // including assets shared with intervening releases. Stop at the first
    // group that won't fit, even if a still older group would be smaller.
    let offset = 0;
    for (let age = 0; age <= counts.length && age < policy.depth; age++) {
      const group =
        age === 0 ? paths : older.slice(offset, offset + counts[age - 1]);
      if (age) offset += group.length;
      const extra = group.filter((path) => !current.files.has(path));
      const size = extra.reduce(
        (n, path) => n + previous.files.get(path).size,
        0,
      );
      if (age && bytes + size > policy.bytes) break;
      generations.push(extra.length);
      bytes += size;
      for (const path of extra) retained.push(path);
    }
  }
  return { retained, bytes, generations };
}
