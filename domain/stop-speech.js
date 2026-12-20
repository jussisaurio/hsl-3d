import { airport } from "./rail-network.js";

// A train names the stop in three languages. On street services omit a
// duplicate Swedish name only when a Finnish voice will actually read it.
export function stopSpeech(mode, name, swedish, languages) {
  const train = mode === "train";
  const lines = [];
  function add(language, text) {
    if (languages.has(language)) lines.push({ language, text: text + "." });
  }
  add("fi", train ? "Seuraavana, " + name : name);
  if (swedish && (swedish !== name || train || !lines.length))
    add("sv", train ? "Nästa, " + swedish : swedish);
  if (train)
    add(
      "en",
      "The next stop, " + (name === airport.name ? airport.english : name),
    );
  return lines;
}
