import "../film.css";
import { createFilm } from "../application/film.js";
import { sky } from "../lighting.js";
import { roadUniforms } from "../road-light.js";
import { cabView } from "../cab-view.js";
import { spareTerrainShader } from "../aerial-atlas.js";
import { createRehearsal } from "./rehearsal.js";

// Milliseconds: the curtain falls, and it stays shut at most.
const closing = 240, longest = 380;
// Pictures of a new place that nobody sees. In the first ones a wet street has
// no reflections yet, street names are those of the last place and cars are
// missing. The last picture covers them for no longer than that, in ms.
const calm = 5, covered = 250;

// The screen around a film: the map steps back, a caption says what the data
// knows, and the first touch, key or turn of the wheel ends it.
export function openFilm({ viewport, stand, cut, night, names, colors, compact, drawn, stop, renderer, scene, camera, quality, alone, terrain, ...world }) {
  const { body } = document, lifetime = new AbortController(), { signal } = lifetime;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.createElement("div"), line = document.createElement("p");
  root.id = "film";
  root.append(line);
  viewport.append(root);
  body.classList.add("filming");
  let resting, showing, hiding, hinting = 0;
  // Whoever did not ask for a film has to know how to leave it.
  if (alone) {
    line.setAttribute("role", "status");
    line.textContent = matchMedia("(pointer: coarse)").matches ? "Helsinki as a live film. Touch to take over." : "Helsinki as a live film. Click or press a key to take over.";
    requestAnimationFrame(() => line.classList.add("shown"));
    hinting = performance.now() + 5200;
  }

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
    const left = caption ? hinting - performance.now() : 0;
    if (left > 0) return void (showing = setTimeout(() => title(caption), left));
    clearTimeout(hiding);
    line.classList.remove("shown");
    if (!caption) return;
    line.removeAttribute("role");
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

  // The last picture stays on top as a copy. It covers the first drawings of the
  // next place, and without motion it fades from there. The copy has to be taken
  // right after the drawing, while the canvas still holds it. WebGPU sends the
  // drawing at the end of the task, unless it is told to.
  let old;
  function dissolve(copied) {
    const city = viewport.querySelector("#city");
    drawn(() => {
      const again = !still && old?.width === city.width && old.height === city.height;
      if (!again) {
        old?.remove();
        old = document.createElement("canvas");
        old.width = city.width;
        old.height = city.height;
        root.prepend(old);
      }
      renderer.getContext().flush();
      old.getContext("2d").drawImage(city, 0, 0);
      old.hidden = false;
      copied();
      if (!still) return;
      // One picture of the new place first, then the fade.
      const gone = old;
      old = undefined;
      drawn(() => drawn(() => {
        gone.animate({ opacity: [1, 0] }, { duration: 1800, easing: "ease-in-out", fill: "forwards" }).finished.then(() => gone.remove(), () => gone.remove());
      }));
    });
  }

  spareTerrainShader();
  const rehearsal = createRehearsal({ renderer, scene, camera, quality }), dark = document.createElement("div");
  dark.className = "dark";
  root.prepend(dark);
  let clock = 0, shutAt, cutAt, liftedAt = -Infinity, whole = 0, coming;
  const curtain = {
    step(now, shot) {
      clock = now;
      coming = shot;
      const black = now - shutAt - closing;
      rehearsal.step(now, { black, shot });
      // The first pictures of a place can still lack a tram or a front.
      if (cutAt === undefined || now === cutAt) return;
      whole = rehearsal.settled && !renderer.absent() ? whole + 1 : 0;
      if (shutAt === undefined) {
        if (whole < calm && now - cutAt < covered) return;
        cutAt = undefined;
        if (old) old.hidden = true;
        return;
      }
      if (whole >= calm || black > longest) {
        shutAt = cutAt = undefined;
        liftedAt = now;
        dark.classList.remove("shut");
      }
    },
    shut() {
      shutAt = clock;
      dark.classList.add("shut");
    },
    open() {
      whole = 0;
      if (!still) cutAt = clock;
    },
    get due() { return shutAt === undefined && rehearsal.due(); },
    get ready() {
      const black = clock - shutAt - closing;
      return black > longest || (black > 0 && rehearsal.done(black, coming));
    },
  };

  // Where a passenger of this vehicle sits, and what they look at.
  function seat(v) {
    const turn = v.angle * Math.PI / 180, road = (a, b) => terrain(a, b, -Math.sin(turn), Math.cos(turn), 4), level = road(v.x, v.z);
    const { yaw, pitch, distance, aim } = cabView(v, innerWidth < innerHeight, road, "passenger"), flat = distance * Math.cos(pitch);
    return {
      eye: { x: v.x + flat * Math.sin(yaw), y: level + distance * Math.sin(pitch), z: v.z + flat * Math.cos(yaw) },
      aim: { x: v.x + aim.x, y: level + aim.y, z: v.z + aim.z },
    };
  }

  const film = createFilm({
    curtain,
    world: { ...world, seat, night, rain: () => roadUniforms.rainClock.value >= 0, sun: () => sky.sunRay.value, clock: () => performance.now() },
    stand, title, still, dissolve, compact,
    cut() {
      // A wet street mirrors the last drawing, and that shows another street now.
      roadUniforms.wetShow.value = 0;
      cut();
    },
  });
  return Object.defineProperties({}, {
    ...Object.getOwnPropertyDescriptors(film),
    // The driver builds programs, and frames say nothing about the card.
    learning: { get: () => shutAt !== undefined || clock - liftedAt < 500 },
    end: { value() {
      lifetime.abort();
      clearTimeout(resting);
      clearTimeout(showing);
      clearTimeout(hiding);
      body.classList.remove("filming", "awake");
      root.remove();
      rehearsal.end();
      return film.end();
    } },
  });
}
