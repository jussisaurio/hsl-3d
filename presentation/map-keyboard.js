// Handle map shortcuts after the focused control has had its turn. A key
// that does not select a map action must not supersede a pending request.
export function mapKeyboard({ session, travel, actions }) {
  function down(event) {
    const { key, code, target, repeat, ctrlKey, metaKey, altKey, shiftKey } =
      event;
    if (
      event.defaultPrevented ||
      event.isComposing ||
      target.isContentEditable ||
      target.closest?.("dialog,textarea,select")
    )
      return;
    const modified = ctrlKey || metaKey || altKey;
    if (modified || key === "Escape") travel.clear();
    if (repeat) {
      // The frame loop owns continuous motion. Keep held arrows from scrolling.
      if (travel.held(code) || key === "Escape") event.preventDefault();
      return;
    }
    if (key === "Escape") {
      event.preventDefault();
      actions.dismiss();
      return;
    }
    if (target.closest?.("input")) return;
    const letter = key.toLowerCase();
    if (
      !altKey &&
      ((key === "/" && !modified) ||
        ((ctrlKey || metaKey) && !shiftKey && letter === "k"))
    ) {
      event.preventDefault();
      actions.search();
      return;
    }
    if (modified || target.closest?.("#finder")) return;
    if (!actions.inTrips()) {
      const blocked = actions.panelOpen();
      if (!blocked && session.walking && actions.walkCode(letter)) {
        event.preventDefault();
        return;
      }
      if (
        !blocked &&
        session.inside &&
        !shiftKey &&
        (code === "KeyH" || code === "KeyP")
      ) {
        if (actions.rideControl(code === "KeyH" ? "fold" : "photo"))
          event.preventDefault();
        return;
      }
      if (code === "KeyJ" && actions.hop()) return;
      if (code === "KeyE" && !blocked) {
        if (
          session.walking
            ? actions.boardNearby()
            : session.chasing && actions.exitRide()
        )
          event.preventDefault();
        return;
      }
      const motion = travel.press(event, session.chasing);
      if (motion) {
        actions.manual();
        if (!session.steering && !session.chasing && motion === "move")
          actions.steer("fly");
        event.preventDefault();
        return;
      }
      if (!session.chasing && letter === "l") {
        actions.manual();
        actions.steer(session.steering ? "pan" : "fly");
        return;
      }
    }
    if (letter === "g" || letter === "t")
      actions.trips({ kind: letter === "t" ? "ticket" : "menu" });
    else if (letter === "r") actions.surprise();
  }
  return down;
}

export function installMapKeyboard(host, options) {
  const { travel } = options;
  const down = mapKeyboard(options);
  host.addEventListener("keydown", down);
  host.addEventListener("keyup", travel.release);
  host.addEventListener("focusin", travel.clear, true);
  return () => {
    host.removeEventListener("keydown", down);
    host.removeEventListener("keyup", travel.release);
    host.removeEventListener("focusin", travel.clear, true);
    travel.clear();
  };
}
