import {
  aisLocation,
  aisMetadata,
  discoverAIS,
  discoveryURL,
  freshAIS,
  maxVessels,
} from "./ais-data.js";
import { marineSocket } from "./ais-mqtt.js";

// The same small region for everyone. Never send a user's coordinates.
// Module-wide cooldowns survive hiding/opening the harbour repeatedly.
let nextSocket = 0,
  nextDiscovery = 0,
  nextMeta = 0,
  retryAt = 0,
  previous;
// Only static dimensions, class and name survive re-opening. Expire
// independently of the position snapshot and keep nothing on disk.
const known = new Map();
const now = () => Date.now() / 1000;

async function request(url, signal) {
  const r = await fetch(url, {
    credentials: "omit",
    referrerPolicy: "no-referrer",
    redirect: "error",
    headers: { "Digitraffic-User": "hsl-3d/harbour 1.0" },
    signal: AbortSignal.any([signal, AbortSignal.timeout(10000)]),
  });
  if (r.status === 429) {
    const after = r.headers.get("Retry-After");
    retryAt = Math.max(
      now() + 120,
      Number.isFinite(+after)
        ? now() + Number(after)
        : Date.parse(after) / 1000 || 0,
    );
  }
  if (!r.ok) throw Error("Marine API " + r.status);
  return r.json();
}

// A City pulse snapshot shares the same discovery budget as Harbour
// watch. Opening the latter can reuse it without starting a second GET.
export async function marineSnapshot(signal) {
  if (previous && previous.at <= now() && now() - previous.at < 60) return previous;
  if (now() < Math.max(retryAt, nextDiscovery)) return null;
  // Use one origin for cached age and cooldown. A slow response must not
  // consume the following poll by appearing fresh past the next deadline.
  const at = now();
  nextDiscovery = at + 60;
  try {
    const data = await request(discoveryURL, signal);
    signal.throwIfAborted();
    previous = { rows: discoverAIS(data, now()), at };
    return previous;
  } catch (error) {
    // Don't starve Harbour watch if switching before discovery completes.
    if (signal.aborted) nextDiscovery = Math.min(nextDiscovery, now() + 3);
    throw error;
  }
}

export function startAIS({ onLocation, onMetadata, onStatus = () => {}, takePriority }) {
  let alive = true,
    socket,
    reconnect,
    poll,
    metadata,
    delay = 15;
  let ids = new Set(),
    streaming = false;
  const controller = new AbortController(),
    last = new Map(),
    details = new Map();
  function fix(p) {
    if (!p || !freshAIS(p, now()) || last.get(p.mmsi) >= p.time) return;
    last.set(p.mmsi, p.time);
    onLocation(p);
  }
  function meta(p) {
    if (!p || p.time > now() + 60 || details.get(p.mmsi) >= p.time) return;
    known.delete(p.mmsi);
    if (known.size >= maxVessels) known.delete(known.keys().next().value);
    known.set(p.mmsi, { value: p, until: now() + 900 });
    details.set(p.mmsi, p.time);
    onMetadata(p);
  }
  function disconnected() {
    socket = null;
    streaming = false;
    onStatus("snapshot");
    nextSocket = Math.max(nextSocket, now() + delay);
    delay = Math.min(120, delay * 2);
    connect();
  }
  function connect() {
    clearTimeout(reconnect);
    if (!alive || !ids.size || socket) return;
    const wait = Math.max(nextSocket, retryAt) - now();
    if (wait > 0) {
      reconnect = setTimeout(connect, wait * 1000);
      return;
    }
    nextSocket = now() + 15;
    try {
      socket = marineSocket((id, kind, data) => {
        if (!streaming) onStatus("stream");
        streaming = true;
        delay = 15;
        if (kind === "location") fix(aisLocation(data, id));
        else meta(aisMetadata(data, id));
      }, disconnected);
      socket.update(ids);
    } catch {
      disconnected();
    }
  }
  // Missing static details arrive on MQTT, but are not retained by the
  // broker. Fill at most six gaps per minute, moving vessels first.
  async function fill() {
    if (!alive) return;
    let id = [...ids].find((n) => !details.has(n));
    if (!id) return;
    const wait = Math.max(nextMeta, retryAt) - now();
    if (wait > 0) {
      metadata = setTimeout(fill, wait * 1000);
      return;
    }
    // A selected contact can use the next available slot. Never skip
    // the shared cooldown, discover new IDs or retry failed lookups early.
    const preferred = takePriority?.();
    if (ids.has(preferred) && !details.has(preferred)) id = preferred;
    nextMeta = now() + 10;
    details.set(id, 0);
    try {
      const data = await request(
        "https://meri.digitraffic.fi/api/ais/v1/vessels/" + id,
        controller.signal,
      );
      if (alive && ids.has(id)) meta(aisMetadata(data, id));
    } catch {
      // Retry transient metadata failures after other vessels have had
      // their turn, keeping the global request cooldown intact.
      if (alive && details.get(id) === 0 && ids.delete(id)) {
        ids.add(id);
        details.delete(id);
      }
    }
    if (alive) {
      clearTimeout(metadata);
      metadata = setTimeout(fill, 10000);
    }
  }
  function apply(rows) {
    ids = new Set(
      rows
        .slice()
        .sort((a, b) => (b.speed || 0) - (a.speed || 0))
        .map((p) => p.mmsi),
    );
    for (const map of [details, last])
      for (const id of map.keys()) if (!ids.has(id)) map.delete(id);
    for (const p of rows) {
      fix(p);
      const cached = known.get(p.mmsi);
      if (cached && cached.until > now() && !details.has(p.mmsi)) {
        details.set(p.mmsi, cached.value.time);
        onMetadata(cached.value);
      }
    }
    if (!ids.size) {
      socket?.dispose();
      socket = null;
      streaming = false;
      onStatus("empty");
      return;
    }
    if (!socket) onStatus("snapshot");
    socket?.update(ids);
    connect();
    clearTimeout(metadata);
    fill();
  }
  async function discover() {
    if (!alive) return;
    const wait = Math.max(retryAt, nextDiscovery) - now();
    if (wait > 0) {
      poll = setTimeout(discover, wait * 1000);
      return;
    }
    try {
      const snapshot = await marineSnapshot(controller.signal);
      if (alive && snapshot) apply(snapshot.rows);
    } catch {
      if (!alive) return;
      if (!socket) onStatus("offline");
    }
    if (alive) poll = setTimeout(discover, 60000);
  }
  if (previous && previous.at <= now() && now() - previous.at < 60) apply(previous.rows);
  discover();
  return () => {
    alive = false;
    clearTimeout(metadata);
    clearTimeout(reconnect);
    clearTimeout(poll);
    controller.abort();
    socket?.dispose();
  };
}
