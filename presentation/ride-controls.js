const $ = (selector) => document.querySelector(selector);

// The controls reflect a committed view. Commands go back through the
// application so a click cannot change camera state by itself.
export function installRideControls(session, touchScreen, trackCamera) {
  let foldedVehicle = false;
  function foldVehicle(folded) {
    foldedVehicle = folded;
    const panel = $("#info"),
      toggle = $("#vehicle-details");
    panel.classList.toggle("vehicle-strip", folded);
    panel.scrollTop = 0;
    toggle.setAttribute("aria-expanded", String(!folded));
    toggle.setAttribute(
      "aria-label",
      folded ? "Show vehicle details" : "Hide vehicle details",
    );
    if (folded) $("#seat").textContent = "Ride";
    else if (!session.seated) $("#seat").textContent = "Seat";
  }
  $("#vehicle-details").onclick = () => foldVehicle(!foldedVehicle);
  function render(wasChasing) {
    const enabled = session.chasing;
    $("#north").title = enabled ? "Centre ride view" : "Face north";
    $("#follow").title = enabled ? "Unlock camera · Esc to leave ride" : "";
    const mode = session.mode;
    $("#chase").hidden = !session.canTrack("chase");
    $("#cab").hidden = !session.canTrack("cab");
    $("#seat").hidden = !session.canTrack("passenger");
    $("#alongside").hidden = !session.canTrack("alongside");
    $("#info").classList.toggle("rail", mode === "train");
    const inside = session.inside;
    document.body.classList.toggle("seated", inside);
    $("#seat-selector").hidden = !inside;
    $("#passenger").setAttribute(
      "aria-pressed",
      String(session.seated && !session.operator),
    );
    $("#operator").setAttribute("aria-pressed", String(session.operator));
    $("#operator").textContent = mode === "ferry" ? "Captain" : "Driver";
    $("#seat").setAttribute("aria-pressed", String(session.seated));
    $("#seat").textContent = session.seated ? "Orbit" : "Seat";
    $("#seat").title = session.seated
      ? "Return to orbit"
      : "Take a passenger seat";
    $("#line").dataset.id = "";
    const atSide = session.alongside && !session.cab;
    if (mode === "train" && !session.seated)
      $("#seat").title = "Ride in the passenger compartment";
    const ferry = mode === "ferry";
    $("#cab").setAttribute(
      "aria-pressed",
      String(session.cab && !session.seated),
    );
    $("#cab").textContent =
      session.cab && !session.seated
        ? "Orbit"
        : mode === "train"
          ? "Window"
          : "Cab";
    $("#cab").title =
      session.cab && !session.seated
        ? "Return to orbit"
        : mode === "train"
          ? "Look out of the passenger window"
          : "Look through the windscreen · Simulated driver";
    $("#alongside").setAttribute("aria-pressed", String(atSide));
    $("#alongside").textContent = atSide
      ? "Orbit"
      : mode === "train"
        ? "Roof"
        : ferry
          ? "Deck"
          : "Side";
    $("#alongside").title = atSide
      ? "Return to orbit"
      : mode === "train"
        ? "Follow the overhead wire from the train roof"
        : ferry
          ? "Look forward from the upper deck"
          : "Travel alongside at street level";
    if (touchScreen && (enabled !== wasChasing || !enabled))
      foldVehicle(!enabled && !!session.selected);
    if (
      wasChasing !== enabled &&
      (touchScreen || $("#info").classList.contains("hop-ride"))
    ) {
      if (!enabled) $("#info").classList.remove("hop-ride");
      $("#info").classList.toggle("ride-pocket", enabled);
      $("#close").title = enabled ? "Hide controls and stay aboard" : "Close";
      $("#close").setAttribute("aria-label", $("#close").title);
    }
    document.body.classList.toggle("chasing", enabled);
    $("#chase").setAttribute(
      "aria-pressed",
      String(enabled && !session.alongside),
    );
    $("#chase").textContent = enabled && !session.alongside ? "Orbit" : "Chase";
  }
  $("#chase").onclick = () => trackCamera("chase");
  $("#alongside").onclick = () => trackCamera("alongside");
  $("#cab").onclick = () => trackCamera("cab");
  $("#seat").onclick = () =>
    trackCamera(session.operator ? "operator" : "passenger");
  for (const seat of ["passenger", "operator"]) {
    $("#" + seat).onclick = () => {
      if (session.view !== seat) trackCamera(seat);
    };
  }
  return {
    render,
    get folded() {
      return foldedVehicle;
    },
  };
}
