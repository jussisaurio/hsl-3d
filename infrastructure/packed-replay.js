import { seedHours } from "../helsinki-time.js";
import { takeBoot } from "../boot-assets.js";
import { extendReplay } from "../replay-stream.js";
import { openReplay } from "../replay-codec.js";
import { assetFetch } from "../asset-url.js";
import { replaySpan } from "../domain/replay.js";
import { appendRecorded } from "./vehicle-stream.js";

async function load(path) {
  const response = await assetFetch(path);
  if (!response.ok) throw Error(path + " HTTP " + response.status);
  return response.arrayBuffer();
}

// `wanted` is a promise. The rest is fetched at once, for the network may be what
// fails next, but stays packed until then.
export async function loadPackedReplay(recorded, replay, direct, primeReplay, wanted) {
  const path = "/replay-start.pack";
  const opening = takeBoot(path) ?? load(path);
  const pending = load("/replay.pack").then(
    (bytes) => ({ bytes }),
    (error) => ({ error }),
  );
  const bytes = (await opening) ?? (await load(path));
  const head = openReplay(bytes);
  const { start, cutoff, end, hours } = head.metadata;
  seedHours(hours);
  primeReplay?.(start, end);
  function publishOpening(reader) {
    reader.read(appendRecorded.bind(null, recorded));
    replay.start(replaySpan(start, cutoff), performance.now());
  }

  // A direct ride may start beyond the opening. Only publish its short
  // fallback if the requested recording actually fails to load.
  if (!direct) publishOpening(head);
  const tail = await pending;
  await wanted;
  let detail;
  try {
    if (tail.error) throw tail.error;
    detail = await extendReplay(
      recorded,
      direct ? head : null,
      openReplay(tail.bytes),
      appendRecorded,
    );
  } catch (error) {
    // The failed decode may have exhausted the reader in private staging.
    if (direct) publishOpening(openReplay(bytes));
    throw error;
  }
  const full = replaySpan(start, end);
  if (direct) replay.start(full, performance.now());
  else replay.extend(full, performance.now());
  performance.mark("hsl-replay-ready", { detail });
}
