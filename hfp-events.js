import { modes } from "./domain/transit-modes.js";
// Fixed filters on the *owner* and number in a live HFP position topic.
// The operator running this trip (oper, used by the app's stream id)
// can be a subcontractor. Never build an MQTT filter from user input.
const kinds = ["tlr", "tla", "ars", "dep", "doo", "doc"];
const encoder = new TextEncoder();
function control(source, id, subscribe) {
  const body = [id >> 8, id & 255];
  for (const kind of kinds) {
    const topic = encoder.encode(
      "/hfp/v2/journey/ongoing/" + kind + "/" + source + "/#",
    );
    body.push(0, topic.length, ...topic);
    if (subscribe) body.push(0);
  }
  // With six small fixed subscriptions the length always takes two bytes.
  return Uint8Array.of(
    subscribe ? 0x82 : 0xa2,
    128 | (body.length & 127),
    body.length >> 7,
    ...body,
  );
}
function service(t) {
  return t[9] + "/" + t[10] + "/" + t[12];
}
export function eventRow(topic, message, source, journey, watch, now) {
  const parts = topic.split("/"),
    kind = parts[5];
  if (
    !kinds.includes(kind) ||
    parts.slice(6, 9).join("/") !== source ||
    service(parts) !== journey
  )
    return;
  let v;
  try {
    v = JSON.parse(message)?.[kind.toUpperCase()];
  } catch {
    return;
  }
  if (
    !v ||
    watch.id !== v.oper + "-" + v.veh ||
    v.desi !== watch.line ||
    !Number.isFinite(v.tsi) ||
    now - v.tsi > 30 ||
    v.tsi - now > 5
  )
    return;
  const stamp = Date.parse(v.tst);
  const at = Math.floor(stamp / 1000) === v.tsi ? stamp : 1000 * v.tsi;
  if (kind !== "tlr" && kind !== "tla")
    return { kind, at, stop: /^\d{7}$/.test(v.stop) ? Number(v.stop) : null };
  const id = v["tlp-requestid"];
  if (!Number.isInteger(id) || id < 0 || id > 255) return;
  if (kind === "tla") {
    const decision = v["tlp-decision"];
    if (decision === "ACK" || decision === "NAK")
      return { kind, at, id, decision };
    return;
  }
  const level = v["tlp-prioritylevel"],
    reason = v["tlp-reason"],
    group = v["signal-groupid"];
  if (!["normal", "high", "norequest"].includes(level)) return;
  return {
    kind,
    at,
    id,
    level,
    reason: ["GLOBAL", "AHEAD", "LINE", "PRIOEXEP"].includes(reason)
      ? reason
      : null,
    group: Number.isSafeInteger(group) ? group : null,
  };
}

export function hfpEvents(post) {
  let socket,
    watch,
    source,
    journey,
    pending,
    serial = 1;
  function report(status, event) {
    if (watch) post({ token: watch.token, status, event });
  }
  function send(subscribe) {
    if (++serial > 65535) serial = 2;
    socket.send(control(source, serial, subscribe));
    pending = subscribe ? serial : null;
  }
  function clear() {
    if (source && socket?.readyState === 1) send(false);
    pending = journey = source = null;
  }
  return {
    select(next) {
      clear();
      watch = next;
      report(socket ? "search" : "offline");
    },
    connected(s) {
      socket = s;
      report("search");
    },
    disconnected() {
      socket = null;
      clear();
      report("offline");
    },
    ack(type, data, p, end) {
      if (
        type !== 0x90 ||
        end - p !== 2 + kinds.length ||
        ((data[p] << 8) | data[p + 1]) !== pending
      )
        return;
      pending = null;
      if (data.subarray(p + 2, end).some((code) => code !== 0)) {
        clear();
        report("unavailable");
        watch = null;
      } else report("listening");
    },
    position(t, v, id) {
      if (
        !socket ||
        !watch ||
        watch.id !== id ||
        t[6] !== watch.mode ||
        watch.line !== v.desi ||
        !modes.includes(t[6]) ||
        !/^\d{1,6}$/.test(t[7]) ||
        !/^\d{1,6}$/.test(t[8]) ||
        +t[8] !== v.veh ||
        Math.abs(Date.now() / 1000 - v.tsi) > 15
      )
        return;
      const owner = t[6] + "/" + t[7] + "/" + t[8];
      if (source && (source !== owner || journey !== service(t))) {
        clear();
        report("ended");
        watch = null;
      } else if (!source) {
        source = owner;
        journey = service(t);
        send(true);
      }
    },
    publish(topic, message) {
      if (!source) return;
      const event = eventRow(
        topic,
        message,
        source,
        journey,
        watch,
        Date.now() / 1000,
      );
      if (event) report(pending ? "search" : "listening", event);
    },
  };
}
