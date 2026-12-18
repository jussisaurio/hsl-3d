// Receive-only MQTT 3.1.1 over WebSocket. Clean session, QoS 0
// positions and optional vehicle events. The offline recorder continues to use the full client.
const encode = new TextEncoder();
const filter = encode.encode("/hfp/v2/journey/ongoing/vp/#");
const subscribe = Uint8Array.of(
  0x82,
  filter.length + 5,
  0,
  1,
  0,
  filter.length,
  ...filter,
  0,
);
const ping = Uint8Array.of(0xc0, 0);
function connect() {
  const id = encode.encode(
    "hsl3d" +
      Array.from(crypto.getRandomValues(new Uint8Array(8)), (n) =>
        n.toString(16).padStart(2, "0"),
      ).join(""),
  );
  return Uint8Array.of(
    0x10,
    12 + id.length,
    0,
    4,
    77,
    81,
    84,
    84,
    4,
    2,
    0,
    60,
    0,
    id.length,
    ...id,
  );
}

// WebSocket and MQTT packet boundaries are independent. Decode a complete
// message in place, retaining only an unfinished packet between callbacks.
// A single position report is normally hundreds of bytes.
const limit = 65536;
export function packetStream(receive) {
  let scratch,
    used = 0;
  function consume(data) {
    let start = 0;
    while (start < data.length) {
      let p = start + 1,
        n = 0,
        b,
        shift = 0;
      do {
        if (p === data.length) return start;
        if (shift > 14) throw Error("Invalid HFP packet size");
        b = data[p++];
        n |= (b & 127) << shift;
        shift += 7;
      } while (b & 128);
      if (n > limit) throw Error("Oversized HFP packet");
      if (p + n > data.length) return start;
      receive(data[start], data, p, p + n);
      start = p + n;
    }
    return start;
  }
  return (buffer) => {
    if (!(buffer instanceof ArrayBuffer))
      throw Error("Expected binary HFP data");
    const data = new Uint8Array(buffer);
    let at = 0;
    while (used && at < data.length) {
      const size = Math.min(data.length - at, scratch.length - used);
      if (!size) throw Error("Oversized HFP frame");
      scratch.set(data.subarray(at, at + size), used);
      at += size;
      used += size;
      const done = consume(scratch.subarray(0, used));
      if (done < used) scratch.copyWithin(0, done, used);
      used -= done;
      if (at === data.length) return;
    }
    const tail = at ? data.subarray(at) : data;
    const done = consume(tail);
    if (done < tail.length) {
      scratch ??= new Uint8Array(limit + 4);
      scratch.set(tail.subarray(done));
      used = tail.length - done;
    }
  };
}

export function listenHfp(post, controls) {
  const decoder = new TextDecoder();
  function open() {
    const socket = new WebSocket("wss://mqtt.hsl.fi/", "mqtt");
    socket.binaryType = "arraybuffer";
    let state = 0,
      waiting = false;
    let timer = setTimeout(close, 9000);
    function close() {
      clearTimeout(timer);
      socket.onopen = socket.onmessage = socket.onclose = socket.onerror = null;
      controls?.disconnected();
      socket.close();
      setTimeout(open, 10000);
    }
    function heartbeat() {
      if (waiting) return close();
      waiting = true;
      socket.send(ping);
      timer = setTimeout(heartbeat, 30000);
    }
    const read = packetStream((type, data, p, end) => {
      const n = end - p;
      if (state === 0 && type === 0x20 && n === 2 && !data[p] && !data[p + 1]) {
        state = 1;
        socket.send(subscribe);
        return;
      }
      if (
        state === 1 &&
        type === 0x90 &&
        n === 3 &&
        !data[p] &&
        data[p + 1] === 1 &&
        !data[p + 2]
      ) {
        state = 2;
        controls?.connected(socket);
        clearTimeout(timer);
        timer = setTimeout(heartbeat, 30000);
        return;
      }
      if (controls && state === 2 && (type === 0x90 || type === 0xb0)) {
        controls.ack(type, data, p, end);
        return;
      }
      if (state === 2 && type === 0xd0 && !n) {
        waiting = false;
        return;
      }
      // A server can start publishing before it sends SUBACK.
      if (state && (type === 0x30 || type === 0x31) && n >= 2) {
        const length = (data[p] << 8) | data[p + 1];
        p += 2;
        if (length && p + length <= end) {
          post(
            decoder.decode(data.subarray(p, p + length)),
            decoder.decode(data.subarray(p + length, end)),
            type === 0x31,
          );
          return;
        }
      }
      throw Error("Unexpected HFP packet");
    });
    socket.onopen = () => socket.send(connect());
    socket.onmessage = ({ data }) => {
      try {
        read(data);
      } catch {
        close();
      }
    };
    socket.onclose = socket.onerror = close;
  }
  open();
}
