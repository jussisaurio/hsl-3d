// The saved guess and viewport live in fractions of the original map
// square. Reopening after Look again never changes the scored position.
export function pinMap(tile, view, extent = 5200) {
  const world = tile.querySelector(".pin-world");
  const pin = tile.querySelector("#guess-pin");
  const controls = document.querySelector("#pin-zoom");
  const [minus, reset, plus] = controls.querySelectorAll("button");
  const confirm = document.querySelector("[data-go=commit]");
  const pointers = new Map();
  const clamp = (x, max = 1) => Math.min(max, Math.max(0, x));
  function paint() {
    const { zoom, left, top, u, v } = view;
    world.style.width = world.style.height = zoom * 100 + "%";
    world.style.left = -left * zoom * 100 + "%";
    world.style.top = -top * zoom * 100 + "%";
    pin.setAttribute("r", view.marked ? 2 : 0);
    pin.setAttribute("cx", (u - left) * zoom * 100);
    pin.setAttribute("cy", (v - top) * zoom * 100);
    confirm.disabled = !view.marked;
    minus.disabled = reset.disabled = zoom === 1;
    plus.disabled = zoom === 8;
    reset.textContent = Number(zoom.toFixed(1)) + "×";
    const metres = Math.round(extent / zoom);
    controls.querySelector("small").textContent =
      (metres >= 1000 ? (metres / 1000).toFixed(1) + " km" : metres + " m") +
      " across";
  }
  function frame(zoom, left, top) {
    Object.assign(view, {
      zoom,
      left: clamp(left, 1 - 1 / zoom),
      top: clamp(top, 1 - 1 / zoom),
    });
    paint();
  }
  function move(factor, fromX, fromY, toX = fromX, toY = fromY) {
    const zoom = Math.max(1, Math.min(8, view.zoom * factor));
    frame(
      zoom,
      view.left + fromX / view.zoom - toX / zoom,
      view.top + fromY / view.zoom - toY / zoom,
    );
  }
  function zoomBy(factor) {
    const { u, v, marked, left, top, zoom } = view;
    const visible =
      marked &&
      u >= left &&
      u <= left + 1 / zoom &&
      v >= top &&
      v <= top + 1 / zoom;
    if (!visible) return move(factor, 0.5, 0.5);
    const next = Math.max(1, Math.min(8, zoom * factor));
    frame(next, u - 0.5 / next, v - 0.5 / next);
  }
  function mark(u, v) {
    view.marked = true;
    view.u = clamp(u);
    view.v = clamp(v);
    paint();
  }
  minus.onclick = () => zoomBy(0.5);
  plus.onclick = () => zoomBy(2);
  reset.onclick = () => frame(1, 0, 0);
  tile.onwheel = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const r = tile.getBoundingClientRect();
    const delta =
      e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? r.height : 1);
    move(
      Math.exp(-delta * (e.ctrlKey ? 0.012 : 0.003)),
      (e.clientX - r.left) / r.width,
      (e.clientY - r.top) / r.height,
    );
  };
  // Desktop Safari sends cumulative GestureEvents for trackpad pinches.
  // On a touch screen the two captured pointers already own the gesture.
  let previousScale;
  tile.addEventListener("gesturestart", (e) => {
    e.preventDefault();
    previousScale = e.scale || 1;
  });
  tile.addEventListener("gesturechange", (e) => {
    e.preventDefault();
    if (tile.disabled || pointers.size || !previousScale || !(e.scale > 0))
      return;
    const r = tile.getBoundingClientRect();
    move(
      e.scale / previousScale,
      clamp((e.clientX - r.left) / r.width),
      clamp((e.clientY - r.top) / r.height),
    );
    previousScale = e.scale;
  });
  tile.addEventListener("gestureend", () => {
    previousScale = undefined;
  });
  let start, drag, rect;
  function gesture() {
    const [a, b = a] = pointers.values();
    return {
      x: ((a.x + b.x) / 2 - rect.left) / rect.width,
      y: ((a.y + b.y) / 2 - rect.top) / rect.height,
      d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
    };
  }
  tile.onpointerdown = (e) => {
    if (e.button || tile.disabled) return;
    rect = tile.getBoundingClientRect();
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    tile.setPointerCapture(e.pointerId);
    start = gesture();
    drag = pointers.size > 1;
  };
  tile.onpointermove = (e) => {
    if (!pointers.has(e.pointerId)) return;
    if (
      !drag &&
      Math.hypot(
        e.clientX - rect.left - start.x * rect.width,
        e.clientY - rect.top - start.y * rect.height,
      ) < 5
    )
      return;
    const prev = gesture();
    drag = true;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const next = gesture();
    move(next.d / prev.d, prev.x, prev.y, next.x, next.y);
  };
  tile.onpointerup = (e) => {
    if (!pointers.delete(e.pointerId) || drag || tile.disabled) return;
    mark(view.left + start.x / view.zoom, view.top + start.y / view.zoom);
  };
  tile.onpointercancel = tile.onlostpointercapture = (e) =>
    pointers.delete(e.pointerId);
  tile.onclick = (e) => {
    if (e.detail === 0)
      mark(
        view.marked ? view.u : view.left + 0.5 / view.zoom,
        view.marked ? view.v : view.top + 0.5 / view.zoom,
      );
  };
  tile.onkeydown = (e) => {
    const d = {
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
    }[e.key];
    if (!d && !["+", "=", "-", "0"].includes(e.key)) return;
    e.stopPropagation();
    e.preventDefault();
    if (!d) return zoomBy(e.key === "-" ? 0.5 : e.key === "0" ? 0 : 2);
    const step = (e.shiftKey ? 0.05 : 0.01) / view.zoom;
    const { u, v, marked, left, top, zoom } = view;
    mark(
      (marked ? u : left + 0.5 / zoom) + d[0] * step,
      (marked ? v : top + 0.5 / zoom) + d[1] * step,
    );
    if (
      view.u < left ||
      view.v < top ||
      view.u > left + 1 / zoom ||
      view.v > top + 1 / zoom
    )
      frame(zoom, view.u - 0.5 / zoom, view.v - 0.5 / zoom);
  };
  if (matchMedia("(pointer:fine)").matches)
    document.querySelector("#map-hint").textContent =
      "Click to pin · Drag to pan · Scroll to zoom";
  paint();
  return () => {
    pointers.clear();
    tile.disabled = true;
    tile.onwheel = null;
    controls.hidden = true;
    frame(1, 0, 0);
  };
}
