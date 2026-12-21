import { createElement, Plane, Pause } from "lucide";

export function tourButton(button, toggle) {
  button.onclick = toggle;
  function render(mode) {
    const playing = mode === "playing",
      paused = mode === "paused";
    button.setAttribute("aria-pressed", String(playing));
    button.title = playing
      ? "Pause flyover"
      : paused
        ? "Resume flyover"
        : "Fly over Helsinki";
    button.setAttribute("aria-label", button.title);
    const label = button.ownerDocument.createElement("span");
    label.textContent = playing ? "Pause" : paused ? "Resume" : "Flyover";
    button.replaceChildren(createElement(playing ? Pause : Plane), label);
  }
  render("idle");
  return render;
}
