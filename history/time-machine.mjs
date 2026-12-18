import { archiveRound, challengeMap, result, report } from "./lost-time.mjs";
import backdrop from "../pulse-map.webp";
import { views } from "./viewpoints.mjs";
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
  const names = Object.keys(views);
  let index = nearest(scenes, api.myLocation()),
    choices = null,
    answer = null,
    visible = true,
    questions = [],
    turn = 0,
    score = 0,
    loaded = false;
  let game = false,
    map;
  function nextScene() {
    if (root.classList.contains("chrono-large")) actions.zoom();
    map = challengeMap(root, backdrop);
    dial.value = 1950;
    dial.oninput();
    show(questions[turn], true);
  }
  const done = () => turn + 1 === questions.length && answer !== null;
  const actions = {
    lostTime() {
      game = true;
      questions = archiveRound(scenes, index);
      turn = score = 0;
      nextScene();
    },
    commit() {
      if (!game || !loaded || !map.view.marked || answer !== null) return;
      if (root.classList.contains("chrono-large")) actions.zoom();
      answer = result(scenes[index], map.view, dial.valueAsNumber);
      score += answer.points;
      map.reveal(answer.target);
      renderText();
      go("quiz").focus({ preventScroll: true });
      root.scrollTop = 0;
    },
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
      if (game) {
        if (done()) return actions.lostTime();
        if (answer === null) return;
        turn++;
        return nextScene();
      }
      if (!choices || done()) {
        questions = round(scenes, index);
        turn = score = 0;
      } else if (answer !== null) turn++;
      else return;
      show(questions[turn], true);
    },
    browse() {
      game = false;
      map = null;
      el(".chrono-map").replaceChildren();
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
    compare() {
      if (root.classList.contains("chrono-large")) actions.zoom();
      const current = scenes[index].name;
      const start = names.includes(current) ? current : names[0];
      compare(start);
    },
    another() {
      compare(names[(names.indexOf(scenes[index].name) + 1) % names.length]);
    },
    walkHere() {
      go("close").click();
    },
    album() {
      root.classList.remove("chrono-comparing");
      el(".chrono-split").hidden = true;
      go("zoom").append(photo());
      el(".chrono-image").append(status());
      el(".chrono-film").hidden = false;
      el(".chrono-film").insertBefore(
        el(".chrono-credit"),
        el(".chrono-film > p"),
      );
      go("compare").focus({ preventScroll: true });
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
 <div class="chrono-split" hidden>
   <div class="chrono-stage">
    <div class="chrono-old"></div>
    <div class="chrono-divider"></div>
    <input type="range" min="0" max="100" value="50" aria-label="Archive photo coverage">
    <b></b><b>Today · 3D</b>
   </div>
   <div class="chrono-dock">
    <div class="chrono-where"></div>
    <div class="chrono-tools">${button("album", "Photos")}${button("another", "Next view →")}${button("walkHere", "Walk here")}</div>
   </div>
 </div>
 <div class="chrono-film">
 <div class="chrono-top"><span></span><b></b></div>
 <div class="chrono-image">${button("zoom", '<img decoding="async" alt="">')}<span role="status"></span></div>
 <div class="chrono-nav">${button("earlier", "‹")}<div aria-live="polite"><b></b><small></small></div>${button("later", "›")}</div>
 <div class="chrono-score" role="status" hidden></div>
 <div class="chrono-game" hidden>
   <div class="chrono-when"><label for="chrono-year">Year</label><input id="chrono-year" type="range" min="1900" max="1999" value="1950"><output for="chrono-year"></output></div>
   <div class="chrono-map"></div>
   ${button("commit", "Confirm pin and year", "primary")}
   <p><span>600 points within 300 m of the museum pin. Up to 400 for the year. </span>Approximate areas · Map © OpenStreetMap contributors via OpenFreeMap.</p>
 </div>
 <div class="chrono-guess" hidden>${[0, 1, 2].map((i) => button("guess" + i, "")).join("")}</div>
 ${button("lostTime", "Lost in time · Guess the place and year", "secondary")}
 ${button("compare", "Then & now", "secondary")}
 ${button("visit", "See this area today", "primary")}
 <div class="chrono-tools">${button("near", "Nearest photo")}${button("quiz", "Guess 5 decades")}${button("browse", "Exit quiz")}</div>
 <p class="chrono-credit"><span></span> · Helsingin kaupunginmuseo · <a target="_blank" rel="noopener noreferrer">Finna</a> · <a target="_blank" rel="noopener noreferrer"></a></p>
 <p>Then &amp; now puts you in Walk mode. Drag to compare the photo with the 3D city. Dates and viewpoints are approximate.</p>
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
  const photo = () => el(".chrono-image img, .chrono-old img");
  const status = () => el(".chrono-image span, .chrono-old span");
  const dial = el("#chrono-year");
  dial.oninput = () => {
    el(".chrono-when output").textContent = dial.value;
  };
  const slider = el(".chrono-stage input");
  slider.oninput = () => {
    el(".chrono-stage").style.setProperty("--cut", slider.value + "%");
    slider.setAttribute("aria-valuetext", slider.value + "% archive photo");
  };
  function compare(name) {
    const [lat, lon, bearing, pitch, fov] = views[name];
    const { x, z } = point({ lat, lon });
    api.walk(x, z, (-bearing * Math.PI) / 180, {
      pitch: (pitch * Math.PI) / 180,
      fov,
    });
    show(scenes.findIndex((s) => s.name === name));
    root.classList.add("chrono-comparing");
    el(".chrono-film").hidden = true;
    el(".chrono-split").hidden = false;
    el(".chrono-old").append(photo(), status());
    el(".chrono-stage b").textContent = label(scenes[index]);
    el(".chrono-where").textContent =
      captions[name][0] + " · Approximate viewpoint";
    el(".chrono-dock").append(el(".chrono-credit"));
    slider.value = 50;
    slider.oninput();
    slider.focus({ preventScroll: true });
  }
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
    root.classList.toggle("chrono-playing", game);
    el(".chrono-game").hidden = !game;
    el(".chrono-game p span").hidden = !hide;
    go("lostTime").hidden = !!choices;
    el(".chrono-when").hidden = go("commit").hidden = !hide;
    if (game && hide) go("commit").disabled = !loaded || !map.view.marked;
    go("near").hidden = !!choices;
    go("browse").hidden = !choices;
    go("earlier").hidden = go("later").hidden = !!choices;
    go("compare").hidden = !!choices;
    go("compare").textContent = views[item.name]
      ? "Then & now · Compare this view"
      : `Then & now · ${names.length} street views`;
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
    if (game) {
      el(".chrono-score").textContent =
        score + " / 5,000" + (done() ? " · " + report(score) : "");
    }
    el(".chrono-top b").textContent = hide ? "????" : label(item);
    el(".chrono-nav b").textContent = place;
    el(".chrono-nav small").textContent = hide
      ? "Which decade is it?"
      : answer === null
        ? description
        : (answer === decade(item.year)
            ? "Exactly. "
            : "It was the " + decade(item.year) + "s. ") + description;
    if (game) {
      el(".chrono-nav b").textContent = hide
        ? "Where and when?"
        : place + " · +" + answer.points;
      el(".chrono-nav small").textContent = hide
        ? "Guess the year and place a pin on the map."
        : description +
          " · " +
          answer.metres.toLocaleString("en-GB") +
          " m from the pin (+" +
          answer.where +
          ") · You chose " +
          dial.value +
          " (+" +
          answer.when +
          ")";
    }
    el(".chrono-guess").hidden = !hide || game;
    if (hide && !game)
      choices.forEach((year, i) => {
        go("guess" + i).textContent = year + "s";
        go("guess" + i).disabled = !loaded;
      });
    el(".chrono-pin div").textContent = place + " · approximate area";
    photo().alt = hide
      ? description.replace(/ on 9 September 1928/, "")
      : label(item) + " · " + item.title;
    if (game && hide)
      photo().alt =
        {
          "rail-yard": "Railway buildings seen from the tracks",
          station: "The old station building",
          station71: "Street outside the station hall",
          station83: "Station façade from a square",
          buses: "Buses and cars sharing a square",
          pasila: "A tram on opening day",
          meilahti: "Tram at a stop beside a slope",
          market: "Customers at outdoor vegetable stalls",
          ferry: "Waterfront seen from a ferry",
          katajanokka: "Tram stopped by a row of buildings",
          myllypuro: "An open-air metro platform",
        }[item.name] || "Unidentified Helsinki archive scene";
    go("zoom").setAttribute(
      "aria-label",
      (root.classList.contains("chrono-large")
        ? "Reduce photo · "
        : "Enlarge photo · ") + photo().alt,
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
    const message = status();
    message.textContent = "Developing…";
    img.onload = () => {
      if (!visible || photo() !== img) return;
      el(".chrono-stage").style.width =
        `min(100%, ${(100 * img.naturalWidth) / img.naturalHeight}cqh)`;
      loaded = true;
      message.textContent = "";
      renderText();
      if (choices && answer === null)
        (game ? dial : go("guess0")).focus({ preventScroll: game });
    };
    img.onerror = () => {
      if (visible && photo() === img)
        message.textContent = "Photo unavailable · Try the Finna link";
    };
    photo().replaceWith(img);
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
      root.classList.remove("chrono-large", "chrono-comparing");
    },
  };
}
