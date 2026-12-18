import photos from "./photos.json";
import {
  point,
  nearest,
  options,
  decade,
  label,
  round,
  verdict,
} from "./time-machine-core.mjs";
import "./time-machine.css";
const files = import.meta.glob("./archive/*.jpg", {
  eager: true,
  query: "?url",
  import: "default",
});
const scenes = photos.slice().sort((a, b) => a.year - b.year);
const captions = {
  square: ["Rautatientori", "Market day on Railway Square"],
  "rail-yard": ["Helsinki Central", "Looking back from the rail yard"],
  station: ["Helsinki Central", "The old railway station"],
  pasila: ["Pasila", "Pasila’s first tram arrived on 9 September 1928"],
  meilahti: ["Meilahti", "A Munkkiniemi tram by the slope of Kuusipuisto"],
  buses: ["Rautatientori", "Buses and cars share Railway Square"],
  toolo: ["Töölö", "North on Mannerheimintie from Humalistonkatu"],
  market: ["Kauppatori", "Vegetable stalls in front of City Hall"],
  ferry: [
    "South Harbour",
    "From the Suomenlinna ferry, Market Square is on the right",
  ],
  kallio: ["Kallio", "A city tram on Ensi linja"],
  station71: ["Helsinki Central", "The station hall entrance is on the right"],
  station83: ["Helsinki Central", "The view from Asema-aukio in March"],
  katajanokka: ["Katajanokka", "A tram at Merisotilaankatu 12"],
  myllypuro: ["Myllypuro", "Myllypuro metro station in September"],
};
export function timeMachine(api, { page, button }) {
  let index = nearest(scenes, api.myLocation()),
    choices = null,
    answer = null,
    visible = true,
    questions = [],
    turn = 0,
    score = 0,
    loaded = false;
  const done = () => turn + 1 === questions.length && answer !== null;
  const actions = {
    earlier() {
      move(-1);
    },
    later() {
      move(1);
    },
    near() {
      show(nearest(scenes, api.myLocation()));
    },
    quiz() {
      if (!choices || done()) {
        questions = round(scenes, index);
        turn = score = 0;
      } else if (answer !== null) turn++;
      else return;
      show(questions[turn], true);
    },
    browse() {
      choices = null;
      answer = null;
      el(".chrono-top span").textContent = ordinal();
      renderText();
      go("quiz").focus();
    },
    zoom() {
      const large = root.classList.toggle("chrono-large");
      go("zoom").setAttribute("aria-expanded", String(large));
      renderText();
    },
    visit() {
      if (root.classList.contains("chrono-large")) actions.zoom();
      const p = point(scenes[index]);
      api.view(p.x, p.z, 320, -0.33, 0.81);
      collapse(true);
    },
    return() {
      collapse(false);
    },
  };
  for (let i = 0; i < 3; i++)
    actions["guess" + i] = () => {
      if (!loaded || !choices || answer !== null) return;
      answer = choices[i];
      if (answer === decade(scenes[index].year)) score++;
      renderText();
      go("quiz").focus();
    };
  page(
    "Time machine",
    `
 <div class="chrono-pin" hidden><div></div>${button("return", "Back to photo")}</div>
 <div class="chrono-film">
 <div class="chrono-top"><span></span><b></b></div>
 <div class="chrono-image">${button("zoom", '<img decoding="async" alt="">')}<span role="status"></span></div>
 <div class="chrono-nav">${button("earlier", "‹")}<div aria-live="polite"><b></b><small></small></div>${button("later", "›")}</div>
 <div class="chrono-score" role="status" hidden></div>
 <div class="chrono-guess" hidden>${[0, 1, 2].map((i) => button("guess" + i, "")).join("")}</div>
 ${button("visit", "See this area today", "primary")}
 <div class="chrono-tools">${button("near", "Nearest photo")}${button("quiz", "Guess 5 decades")}${button("browse", "Exit quiz")}</div>
 <p class="chrono-credit"><span></span> · Helsingin kaupunginmuseo · <a target="_blank" rel="noopener noreferrer">Finna</a> · <a target="_blank" rel="noopener noreferrer"></a></p>
 <p>Archive years and locations are approximate. The map shows the area around the museum’s pin.</p>
 </div>`,
    actions,
    "time-machine",
  );
  const root = document.querySelector("#excursion.time-machine"),
    el = (q) => root.querySelector(q),
    go = (k) => el('[data-go="' + k + '"]');
  go("zoom").setAttribute("aria-expanded", "false");
  go("zoom").setAttribute("aria-label", "Enlarge photo");
  go("earlier").setAttribute("aria-label", "Earlier photo");
  go("later").setAttribute("aria-label", "Later photo");
  function collapse(on) {
    el(".chrono-film").hidden = on;
    el(".chrono-pin").hidden = !on;
    root.scrollTop = 0;
    go(on ? "return" : "visit").focus({ preventScroll: true });
  }
  function move(step) {
    show((index + step + scenes.length) % scenes.length);
  }
  function renderText() {
    const item = scenes[index],
      [place, description] = captions[item.name];
    const hide = !!choices && answer === null;
    go("near").hidden = !!choices;
    go("browse").hidden = !choices;
    go("earlier").hidden = go("later").hidden = !!choices;
    go("visit").hidden = hide;
    go("quiz").hidden = hide;
    go("quiz").textContent = !choices
      ? "Decade quiz · 5 photos"
      : done()
        ? "Play again"
        : "Next photo";
    el(".chrono-score").hidden = !choices;
    el(".chrono-score").textContent = choices
      ? score + " correct" + (done() ? " · " + verdict(score) : "")
      : "";
    el(".chrono-top b").textContent = hide ? "????" : label(item);
    el(".chrono-nav b").textContent = place;
    el(".chrono-nav small").textContent = hide
      ? "Which decade is it?"
      : answer === null
        ? description
        : (answer === decade(item.year)
            ? "Exactly. "
            : "It was the " + decade(item.year) + "s. ") + description;
    el(".chrono-guess").hidden = !hide;
    if (hide)
      choices.forEach((year, i) => {
        go("guess" + i).textContent = year + "s";
        go("guess" + i).disabled = !loaded;
      });
    el(".chrono-pin div").textContent = place + " · approximate area";
    el(".chrono-image img").alt = hide
      ? description.replace(/ on 9 September 1928/, "")
      : label(item) + " · " + item.title;
    go("zoom").setAttribute(
      "aria-label",
      (root.classList.contains("chrono-large")
        ? "Reduce photo · "
        : "Enlarge photo · ") + el(".chrono-image img").alt,
    );
  }
  function ordinal() {
    return (
      "Helsinki  /  " +
      String(index + 1).padStart(2, "0") +
      " of " +
      scenes.length
    );
  }
  function show(i, quiz = false) {
    index = i;
    loaded = false;
    const item = scenes[i];
    choices = quiz ? options(scenes, item.year) : null;
    answer = null;
    el(".chrono-top span").textContent = quiz
      ? "Photo " + (turn + 1) + " of " + questions.length
      : ordinal();
    const img = new Image();
    img.decoding = "async";
    const status = el(".chrono-image span");
    status.textContent = "Developing…";
    img.onload = () => {
      if (!visible || el(".chrono-image img") !== img) return;
      loaded = true;
      status.textContent = "";
      renderText();
      if (choices && answer === null) go("guess0").focus();
    };
    img.onerror = () => {
      if (visible && el(".chrono-image img") === img)
        status.textContent = "Photo unavailable · Try the Finna link";
    };
    el(".chrono-image img").replaceWith(img);
    img.src = files["./archive/" + item.name + ".jpg"];
    el(".chrono-credit span").textContent =
      item.authors.join(", ") || "Photographer unknown";
    el(".chrono-credit a").href =
      "https://www.finna.fi/Record/" + encodeURIComponent(item.id);
    const license = el(".chrono-credit a:last-child");
    license.textContent =
      item.license === "PDM" ? "Public Domain Mark" : item.license;
    license.href = item.rights;
    renderText();
    root.scrollTop = 0;
  }
  show(index);
  return {
    dispose() {
      visible = false;
      root.classList.remove("chrono-large");
    },
  };
}
