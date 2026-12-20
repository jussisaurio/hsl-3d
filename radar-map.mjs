import { regionalMap } from "./domain/map-frame.js";
import { cellAt, destination, worldX, worldZ } from "./radar-cell.mjs";

const city = [50, 52, 32],
  region = [0, 0, 128];
const labels = [
  ["Helsinki", 60.17, 24.94, 8, 12],
  ["Espoo", 60.205, 24.656, -33, 1],
  ["Vantaa", 60.292, 25.045, 5, -4],
  ["Porvoo", 60.393, 25.666, -38, 0],
  ["Hyvinkää", 60.63, 24.86, 5, 0],
];
const local = [
  ["Helsinki", 60.17, 24.94, 7, 13],
  ["Tapiola", 60.176, 24.805, -36, 0],
  ["Malmi", 60.252, 25.01, 4, -4],
  ["Pasila", 60.199, 24.934, -33, -1],
  ["Itäkeskus", 60.21, 25.08, -48, -4],
  ["Airport", 60.317, 24.966, 5, 2],
  ["Leppävaara", 60.219, 24.814, -25, -5],
];
const palette = ["#5b839c", "#65dfc6", "#f0df76", "#f77c66", "#e6a3fe"];

export function radar(canvas, actions, api, close, el, put) {
  const c = canvas.getContext("2d"),
    layer = document.createElement("canvas");
  layer.width = layer.height = 512;
  const g = layer.getContext("2d");
  g.setTransform(2, 0, 0, 2, 0, 0);
  c.setTransform(2, 0, 0, 2, 0, 0);
  let view = region,
    previous,
    image,
    snapshot,
    selected = -1;
  const visit = el('[data-go="visitCell"]');
  function backdrop(grid) {
    const [left, top, size] = view,
      scale = 256 / size;
    g.clearRect(0, 0, 256, 256);
    // City pulse image is in world metres. Project each radar row separately.
    if (view === city && image?.naturalWidth) {
      for (let y = 0; y < size; y++) {
        const z = worldZ(top + y);
        g.drawImage(
          image,
          regionalMap.u(worldX(left)) * image.naturalWidth,
          regionalMap.v(z) * image.naturalHeight,
          (worldX(left + size) - worldX(left)) / regionalMap.width * image.naturalWidth,
          (worldZ(top + y + 1) - z) / regionalMap.height * image.naturalHeight,
          0,
          y * scale,
          256,
          scale,
        );
      }
    }
    g.globalAlpha = view === city ? 0.77 : 1;
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const v = grid.values[(top + y) * 128 + left + x];
        if (!v || v === 65535) continue;
        g.fillStyle =
          palette[v < 10 ? 0 : v < 100 ? 1 : v < 300 ? 2 : v < 1000 ? 3 : 4];
        g.fillRect(x * scale, y * scale, scale, scale);
      }
    g.globalAlpha = 1;
    g.strokeStyle = "#d2ebff38";
    g.lineWidth = 0.6;
    g.beginPath();
    for (let i = 0; i < 256; i += 32) {
      g.moveTo(i, 0);
      g.lineTo(i, 256);
      g.moveTo(0, i);
      g.lineTo(256, i);
    }
    g.stroke();
    g.font = "600 10px system-ui";
    g.fillStyle = "#e1ecff";
    g.strokeStyle = "#0c253a";
    g.lineWidth = 3;
    for (const [name, lat, lon, dx, dy] of view === city ? local : labels) {
      const x = (((lon - 24) * 128) / 1.8 - left) * scale,
        y = (((60.7 - lat) * 128) / 0.9 - top) * scale;
      g.fillRect(x - 1, y - 1, 2, 2);
      g.strokeText(name, x + dx, y + dy);
      g.fillText(name, x + dx, y + dy);
    }
    g.fillText("N ↑", 10, 17);
    g.fillRect(10, 242, view === city ? 51.2 : 25.6, 2);
    g.fillText(view === city ? "5 km" : "10 km", 10, 237);
  }
  function draw(s) {
    snapshot = s;
    if (!s?.grid) {
      selected = -1;
      previous = null;
      return;
    }
    const { grid, lat, lon } = s;
    if (previous !== grid) {
      backdrop(grid);
      previous = grid;
    }
    c.clearRect(0, 0, 256, 256);
    c.drawImage(layer, 0, 0, 256, 256);
    const [left, top, size] = view,
      scale = 256 / size;
    c.beginPath();
    c.arc(
      (((lon - 24) * 128) / 1.8 - left) * scale,
      (((60.7 - lat) * 128) / 0.9 - top) * scale,
      5,
      0,
      Math.PI * 2,
    );
    c.strokeStyle = "white";
    c.lineWidth = 1.5;
    c.stroke();
    if (selected < 0) {
      visit.hidden = true;
      put(".wx-pick", "Tap the map or use arrow keys to inspect an echo.");
      return;
    }
    const col = selected % 128,
      row = Math.floor(selected / 128);
    const x = (col - left + 0.5) * scale,
      y = (row - top + 0.5) * scale;
    c.strokeStyle = "#091322";
    c.lineWidth = 3;
    c.strokeRect(x - 5, y - 5, 10, 10);
    c.strokeStyle = "#ffe189";
    c.lineWidth = 1.6;
    c.strokeRect(x - 5, y - 5, 10, 10);
    const v = grid.values[selected],
      point = destination(selected, api.weatherBounds);
    const rate =
      v === 65535
        ? "No data"
        : v
          ? (v / 100).toFixed(2) + " mm/h"
          : "No echo or no data";
    const km = Math.round(
      Math.hypot(
        (col + 0.5 - ((lon - 24) * 128) / 1.8) * 0.78,
        (row + 0.5 - ((60.7 - lat) * 128) / 0.9) * 0.78,
      ),
    );
    put(
      ".wx-pick",
      rate +
        " · " +
        (km ? km + " km away" : "Near camera") +
        (point ? "" : " · Outside 3D area"),
    );
    if (visit.hidden === !!point) visit.hidden = !point;
  }
  function switchTo(next) {
    view = next;
    selected = -1;
    previous = null;
    for (const id of ["region", "city"])
      el('[data-go="' + id + '"]').setAttribute(
        "aria-pressed",
        (next === city) === (id === "city"),
      );
    if (next === city && !image) {
      image = new Image();
      image.onload = () => {
        previous = null;
        draw(snapshot);
      };
      image.src = new URL("./pulse-map.webp", import.meta.url).href;
    }
    draw(snapshot);
  }
  actions.region = () => switchTo(region);
  actions.city = () => switchTo(city);
  actions.visitCell = () => {
    const point = destination(selected, api.weatherBounds),
      t = snapshot?.grid?.time;
    if (
      !point ||
      !api.state().online ||
      !t ||
      Date.now() - t > 1200000 ||
      t > Date.now()
    )
      return;
    api.view(point.x, point.z, 128, -0.3, 0.74);
    close();
  };
  canvas.onclick = (e) => {
    if (!snapshot?.grid) return;
    const r = canvas.getBoundingClientRect(),
      [left, top, size] = view;
    const index = (n) => Math.min(size - 1, Math.max(0, Math.floor(n * size)));
    selected =
      (top + index((e.clientY - r.top) / r.height)) * 128 +
      left +
      index((e.clientX - r.left) / r.width);
    draw(snapshot);
  };
  canvas.onkeydown = (e) => {
    if (
      !snapshot?.grid ||
      !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)
    )
      return;
    e.preventDefault();
    e.stopPropagation();
    const [left, top, size] = view;
    let id = selected < 0 ? cellAt(snapshot.lat, snapshot.lon) : selected;
    if (id < 0) id = (top + size / 2) * 128 + left + size / 2;
    const clamp = (n, min) => Math.max(min, Math.min(min + size - 1, n));
    selected =
      clamp(
        Math.floor(id / 128) + (e.key === "ArrowDown") - (e.key === "ArrowUp"),
        top,
      ) *
        128 +
      clamp(
        (id % 128) + (e.key === "ArrowRight") - (e.key === "ArrowLeft"),
        left,
      );
    draw(snapshot);
  };
  switchTo(region);
  return {
    draw,
    dispose() {
      if (image) image.onload = null;
      snapshot = null;
    },
  };
}
export { palette };
