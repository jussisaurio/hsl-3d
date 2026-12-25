import * as T from "three";
import { concourse } from "./domain/great-hall.js";
import { bumpSky } from "./lighting.js";
import { railFeed, refreshMs, expireMs } from "./rail-feed.js";
import { clock } from "./rail-data.js";

// The next trains on a board over the way to the platforms. The rows are the
// real ones of this minute, whatever hour the city shows, like the trains
// themselves. Where the board hangs and how it looks is our drawing. Without
// a connection it stays empty.
const place = { u: -0.55, y: 8.86, wide: 7.5, high: 1.9 };
const pixels = { wide: 1600, high: 406 };
const columns = 2, lines = 8, head = 38, near = 75;

export function boardRows(snapshot, now) {
  if (!snapshot || now - snapshot.received > expireMs) return [];
  return snapshot.rows.filter((row) => row.at > now - 45000).slice(0, columns * lines).map((row) => ({
    time: clock(row.scheduled, now),
    late: !row.cancelled && row.delay > 0 ? "~" + clock(row.at, now) : "",
    label: row.label, to: row.destination, track: row.cancelled ? "" : row.track, cancelled: row.cancelled,
  }));
}
function paint(context, rows) {
  const { wide, high } = pixels, span = wide / columns, pitch = (high - head) / lines;
  context.fillStyle = "#0b1420";
  context.fillRect(0, 0, wide, high);
  const say = (text, x, y, size, colour, align = "left", room = 400) => {
    context.font = `${size >= 28 ? 600 : 400} ${size}px Arial`;
    context.textAlign = align;
    context.fillStyle = colour;
    context.fillText(text, x, y, room);
  };
  context.textBaseline = "middle";
  for (let c = 0; c < columns; c++) {
    const x = c * span;
    for (const [text, at, align] of [["Lähtee  Departs", 22], ["Juna  Train", 226], ["Määränpää  To", 356], ["Raide  Track", span - 24, "right"]]) say(text, x + at, 20, 18, "#8fa6bd", align);
    for (let i = 0; i < lines; i++) {
      const y = head + (i + 0.5) * pitch, row = rows[c * lines + i];
      if (i % 2) { context.fillStyle = "#121f2f"; context.fillRect(x + 8, y - pitch / 2, span - 16, pitch); }
      if (!row) continue;
      const ink = row.cancelled ? "#8a97a5" : "#f3f7fb";
      say(row.time, x + 22, y, 32, ink, "left", 96);
      if (row.cancelled) say("Peruttu", x + 122, y, 24, "#ff8a70", "left", 96);
      else if (row.late) say(row.late, x + 122, y, 27, "#ffcf57", "left", 98);
      say(row.label, x + 226, y, 32, ink, "left", 122);
      say(row.to, x + 356, y, 32, ink, "left", span - 356 - 80);
      say(row.track, x + span - 24, y, 32, ink, "right", 60);
    }
  }
}

export function hallBoard() {
  const canvas = document.createElement("canvas");
  canvas.width = pixels.wide;
  canvas.height = pixels.high;
  const context = canvas.getContext("2d"), picture = new T.CanvasTexture(canvas);
  picture.anisotropy = 4;
  paint(context, []);
  const material = new T.ShaderMaterial({
    uniforms: { picture: { value: picture } },
    vertexShader: "varying vec2 at;void main(){at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: "uniform sampler2D picture;varying vec2 at;void main(){gl_FragColor=vec4(texture2D(picture,at).rgb*1.04+.012,1.);}",
  });
  const mesh = new T.Mesh(new T.PlaneGeometry(place.wide, place.high), material);
  mesh.position.set(place.u, place.y, concourse.north + 0.42);
  let shown = "[]", asked = -Infinity, looked = -Infinity, snapshot;
  const abort = new AbortController();
  return {
    mesh,
    // `eye` in the metres of the hall.
    update(eye) {
      const now = Date.now();
      mesh.visible = eye.z > concourse.north && eye.distanceTo(mesh.position) < near;
      if (!mesh.visible || document.hidden) return;
      if (now - asked > refreshMs) {
        asked = now;
        railFeed.board(abort.signal).then((fresh) => { snapshot = fresh; looked = -Infinity; }).catch(() => {});
      }
      if (now - looked < 5000) return;
      looked = now;
      const rows = boardRows(snapshot, now), text = JSON.stringify(rows);
      if (text === shown) return;
      shown = text;
      paint(context, rows);
      picture.needsUpdate = true;
      // A view at rest is a kept picture.
      bumpSky();
    },
    release() {
      abort.abort();
      picture.dispose();
      material.dispose();
      mesh.geometry.dispose();
    },
  };
}
