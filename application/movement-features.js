import { resource } from "./mode-resource.js";

export function movementFeatures({
  touch,
  viewport,
  loadHud,
  loadStick,
  loadBoards,
  scene,
  ground,
  roof,
  position,
  failed,
}) {
  let mode = "pan",
    suspended = false;
  const hud = resource(
    loadHud,
    (api) => api.mountWalkHud(viewport, { scene, ground, roof }),
    (error) => failed("hud", error),
  );
  const boards = resource(
    loadBoards,
    (api) => api.walkBoards(position),
    (error) => failed("boards", error),
  );
  let pad;
  const stick = resource(
    loadStick,
    ({ installStick }) => {
      pad = installStick(viewport);
      return () => {
        pad.dispose();
        pad = undefined;
      };
    },
    (error) => failed("stick", error),
  );
  function sync() {
    const walking = mode === "walk";
    // Stop polling before the HUD releases any pinned timetable.
    const signs = boards.enable(walking && !suspended);
    const display = hud.enable(walking);
    const controls = stick.enable(touch && mode !== "pan");
    return Promise.all([signs, display, controls]);
  }
  return {
    setMode(next) {
      if (mode !== next && next !== "pan") pad?.reset();
      mode = next;
      return sync();
    },
    suspend(value) {
      suspended = value;
      if (value) pad?.reset();
      return boards.enable(mode === "walk" && !suspended);
    },
    get hud() {
      return hud.active;
    },
    get stick() {
      return pad;
    },
  };
}
