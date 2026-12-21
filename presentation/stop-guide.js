// Only the printed plate is space-limited. Boarding uses the whole register.
export const printedServices = (routes) => routes.split(" ", 7).filter(Boolean);
const onwardLimit = 8;

// The wire format interns strings and carries one onward itinerary per board.
export function encodeGuides(details) {
  const words = new Map(),
    boards = {};
  function intern(text) {
    if (!words.has(text)) words.set(text, words.size);
    return words.get(text);
  }
  for (const [code, routes] of Object.entries(details)) {
    boards[code] = routes.map(({ line, destination, onward }, index) =>
      [
        line,
        destination,
        ...(index === 0 ? onward.slice(0, onwardLimit) : []),
      ].map(intern),
    );
  }
  return { words: [...words.keys()], boards };
}

// A destination match can be missing or stale. Always retain the registered
// services in order, and keep the itinerary tied to its actual route.
export function stopGuide({ code, lines: routes }, data) {
  const lines = printedServices(routes).map((line) => ({
    line,
    destination: "",
  }));
  let sequence;
  for (const [service, to, ...via] of data?.boards?.[code] ?? []) {
    const item = lines.find(({ line }) => line === data.words[service]);
    if (!item) continue;
    item.destination = data.words[to] ?? "";
    if (via.length)
      sequence = { line: item.line, stops: via.map((id) => data.words[id]) };
  }
  return { lines, sequence };
}
