// Map toolbar and mobile mode picker share the keyboard/gesture commands.
export function installCameraControls(find, { input, steer, tilt }) {
  const cleanups = [];
  function bind(id, action) {
    const button = find("#" + id);
    button.addEventListener("click", action);
    cleanups.push(() => button.removeEventListener("click", action));
    return button;
  }
  const modes = new Map();
  for (const mode of ["pan", "fly", "walk"])
    modes.set(
      mode,
      bind("mode-" + mode, () => steer(mode)),
    );
  const back = bind("steer", () => steer("pan"));
  bind("left", () => input.turnView(Math.PI / 12, 0));
  bind("right", () => input.turnView(-Math.PI / 12, 0));
  bind("north", input.centre);
  bind("tilt", tilt);
  bind("plus", () => input.zoom(0.7));
  bind("minus", () => input.zoom(1.43));
  return {
    render(mode) {
      for (const [name, button] of modes)
        button.setAttribute("aria-pressed", String(mode === name));
      back.hidden = mode === "pan";
    },
    dispose() {
      for (const remove of cleanups) remove();
      cleanups.length = 0;
    },
  };
}
