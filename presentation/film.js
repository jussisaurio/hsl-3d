import "../film.css";
import { createFilm } from "../application/film.js";
import { sky } from "../lighting.js";

// The screen around a film: the map steps back, a caption says what the data
// knows, and the first touch, key or turn of the wheel ends it.
export function openFilm({ viewport, stand, cut, night, names, colors, compact, drawn, stop, ...world }) {
  const { body } = document, lifetime = new AbortController(), { signal } = lifetime;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.createElement("div"), line = document.createElement("p");
  root.id = "film";
  root.append(line);
  viewport.append(root);
  body.classList.add("filming");
  let resting, showing, hiding;

  function wakeHud(event) {
    if (event.pointerType === "touch" || Math.abs(event.movementX) + Math.abs(event.movementY) < 2) return;
    body.classList.add("awake");
    clearTimeout(resting);
    resting = setTimeout(() => body.classList.remove("awake"), 2600);
  }
  addEventListener("pointermove", wakeHud, { signal, passive: true });

  addEventListener("keydown", ({ key, target }) => {
    if (/^(Shift|Control|Alt|Meta|CapsLock|F\d+|Audio.*|Media.*)$/.test(key)) return;
    if (key === "Tab") body.classList.add("awake");
    // Space and Enter on the button press it.
    else if (!target.closest?.("#flyover,#ambience")) stop();
  }, { signal, capture: true });

  function title(caption) {
    clearTimeout(showing);
    clearTimeout(hiding);
    line.classList.remove("shown");
    if (!caption) return;
    showing = setTimeout(() => {
      if (caption.line) {
        const badge = document.createElement("b");
        badge.textContent = caption.line;
        badge.style.background = colors[caption.mode];
        line.replaceChildren(badge, caption.to ?? names[caption.mode]);
      } else line.textContent = caption.place;
      line.classList.add("shown");
      hiding = setTimeout(() => line.classList.remove("shown"), 5200);
    }, 900);
  }

  // The last picture stays on top as a copy and fades. The copy has to be taken
  // right after the drawing, while the canvas still holds it.
  function dissolve(copied) {
    const city = viewport.querySelector("#city");
    drawn(() => {
      const old = document.createElement("canvas");
      old.width = city.width;
      old.height = city.height;
      old.getContext("2d").drawImage(city, 0, 0);
      root.prepend(old);
      copied();
      // One picture of the new place first, then the fade.
      drawn(() => drawn(() => {
        old.animate({ opacity: [1, 0] }, { duration: 1800, easing: "ease-in-out", fill: "forwards" }).finished.then(() => old.remove(), () => old.remove());
      }));
    });
  }

  const film = createFilm({
    world: { ...world, night, sun: () => sky.sunRay.value, clock: () => performance.now() },
    stand, title, still, dissolve, compact, cut: () => cut(),
  });
  return Object.defineProperties({}, {
    ...Object.getOwnPropertyDescriptors(film),
    end: { value() {
      lifetime.abort();
      clearTimeout(resting);
      clearTimeout(showing);
      clearTimeout(hiding);
      body.classList.remove("filming", "awake");
      root.remove();
      return film.end();
    } },
  });
}
