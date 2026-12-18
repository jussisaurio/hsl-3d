import { packetStream } from "./hfp-stream.js";

// MQTT 3.1.1 clean session, receive-only QoS 0. Keep one connection across
// 60-second discovery refreshes and adjust the topic set incrementally.
const encode = new TextEncoder();
const decode = new TextDecoder();
function packet(command, bytes = []) {
  let n = bytes.length;
  const header = [command];
  do {
    header.push((n & 127) | (n > 127 ? 128 : 0));
    n >>>= 7;
  } while (n);
  return Uint8Array.from([...header, ...bytes]);
}
function filters(ids, subscribe, id) {
  const b = [id >> 8, id & 255];
  for (const n of ids) {
    const topic = encode.encode("vessels-v2/" + n + "/+");
    b.push(0, topic.length, ...topic);
    if (subscribe) b.push(0);
  }
  return packet(subscribe ? 0x82 : 0xa2, b);
}

export function marineSocket(receive, onClose) {
  const ws = new WebSocket("wss://meri.digitraffic.fi/mqtt", "mqtt");
  ws.binaryType = "arraybuffer";
  let connected = false,
    closed = false,
    waiting = false,
    seq = 0,
    desired = new Set();
  const active = new Set(),
    pending = new Map();
  let timer = setTimeout(close, 10000);
  function next() {
    seq = (seq % 65535) + 1;
    return seq;
  }
  function change(ids, sub) {
    if (!ids.length) return;
    const id = next();
    pending.set(id, sub ? ids.length : 0);
    ws.send(filters(ids, sub, id));
    for (const n of ids)
      if (sub) active.add(n);
      else active.delete(n);
  }
  function update(ids) {
    desired = ids;
    if (!connected || closed) return;
    try {
      change(
        [...active].filter((n) => !ids.has(n)),
        false,
      );
      change(
        [...ids].filter((n) => !active.has(n)),
        true,
      );
    } catch {
      close();
    }
  }
  function close(notify = true) {
    if (closed) return;
    closed = true;
    clearTimeout(timer);
    ws.onmessage = ws.onopen = ws.onerror = ws.onclose = null;
    if (connected && ws.readyState === 1)
      try {
        change([...active], false);
        ws.send(packet(0xe0));
      } catch {}
    ws.close();
    if (notify) onClose();
  }
  function ping() {
    if (waiting || pending.size) return close();
    waiting = true;
    try {
      ws.send(packet(0xc0));
    } catch {
      return close();
    }
    timer = setTimeout(ping, 30000);
  }
  const parse = packetStream((type, data, p, end) => {
    const n = end - p;
    if (!connected) {
      if (type !== 0x20 || n !== 2 || data[p] || data[p + 1])
        throw Error("Marine MQTT connect failed");
      connected = true;
      clearTimeout(timer);
      timer = setTimeout(ping, 30000);
      update(desired);
      return;
    }
    if (type === 0xd0 && !n) {
      waiting = false;
      return;
    }
    if (n < 2) throw Error("Short marine MQTT packet");
    const id = data[p] * 256 + data[p + 1];
    if (type === 0x90 || type === 0xb0) {
      const expected = pending.get(id);
      if (
        expected !== n - 2 ||
        (type === 0x90) !== expected > 0 ||
        data.subarray(p + 2, end).some((v) => v !== 0)
      )
        throw Error("Marine MQTT subscription rejected");
      pending.delete(id);
      return;
    }
    if ((type !== 0x30 && type !== 0x31) || p + 2 + id > end)
      throw Error("Invalid marine MQTT publish");
    const match = /^vessels-v2\/(\d{9})\/(location|metadata)$/.exec(
      decode.decode(data.subarray(p + 2, p + 2 + id)),
    );
    if (!match || !active.has(+match[1])) return;
    let payload;
    try {
      payload = JSON.parse(decode.decode(data.subarray(p + 2 + id, end)));
    } catch {
      return;
    }
    receive(+match[1], match[2], payload);
  });
  ws.onopen = () => {
    const id = encode.encode(
      "hsl3d" + crypto.randomUUID().replaceAll("-", "").slice(0, 16),
    );
    ws.send(
      packet(0x10, [0, 4, 77, 81, 84, 84, 4, 2, 0, 60, 0, id.length, ...id]),
    );
  };
  ws.onmessage = (e) => {
    try {
      parse(e.data);
    } catch {
      close();
    }
  };
  ws.onerror = ws.onclose = () => close();
  return { update, dispose: () => close(false) };
}
