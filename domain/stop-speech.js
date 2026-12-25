import { airport } from "./rail-network.js";

// A train names the stop in three languages. On street services omit a
// duplicate Swedish name only when a Finnish voice will actually read it.
export function stopSpeech(mode, name, swedish, languages) {
  // The metro speaks Finnish first, or not at all.
  if (mode === "metro" && !languages.has("fi")) return [];
  const train = mode === "train", metro = mode === "metro";
  const lines = [];
  function add(language, text) {
    if (languages.has(language)) lines.push({ language, text: text + "." });
  }
  add("fi", train ? "Seuraavana, " + name : metro ? "Seuraava asema, " + name : name);
  if (swedish && (swedish !== name || train || !lines.length))
    add("sv", train ? "Nästa, " + swedish : metro ? "Nästa station, " + swedish : swedish);
  if (train)
    add(
      "en",
      "The next stop, " + (name === airport.name ? airport.english : name),
    );
  return lines;
}
