import { createElement, Clapperboard, Pause, X } from "lucide";

// The button plays a film that the city directs itself. Links with ?flyover
// still play the fixed flight, which can be paused and resumed here.
const looks = {
  idle: [Clapperboard, "Film", "Watch a live film of Helsinki"],
  film: [X, "Stop", "Stop the film and take the camera"],
  playing: [Pause, "Pause", "Pause flyover"],
  paused: [Clapperboard, "Resume", "Resume flyover"],
};
export function tourButton(button, toggle) {
  button.onclick = toggle;
  function render(mode) {
    const [icon, word, title] = looks[mode];
    button.setAttribute("aria-pressed", String(mode === "film" || mode === "playing"));
    button.title = title;
    button.setAttribute("aria-label", title);
    const label = button.ownerDocument.createElement("span");
    label.textContent = word;
    button.replaceChildren(createElement(icon), label);
  }
  render("idle");
  return render;
}
