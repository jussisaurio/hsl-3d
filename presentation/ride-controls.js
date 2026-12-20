import { RidePanel } from "../application/ride-panel.js";

const $ = (selector) => document.querySelector(selector);

// The controls reflect a committed view. Commands go back through the
// application so a click cannot change camera state by itself.
export function installRideControls({
  session,
  touchScreen,
  trackCamera,
  leave,
}) {
  const panel = new RidePanel(touchScreen);
  const info = $("#info");
  let fold;
  function paintPanel() {
    const { layout, canHide } = panel;
    const folded = layout === "strip";
    for (const [name, value] of [
      ["vehicle-strip", "strip"],
      ["ride-pocket", "pocket"],
      ["ride-mini", "mini"],
    ])
      info.classList.toggle(name, layout === value);
    const toggle = $("#vehicle-details");
    toggle.setAttribute("aria-expanded", String(!folded));
    toggle.setAttribute(
      "aria-label",
      folded ? "Show vehicle details" : "Hide vehicle details",
    );
    $("#seat").textContent = session.seated
      ? "Orbit"
      : folded
        ? "Ride"
        : "Seat";
    const close = $("#close");
    close.title = canHide ? "Hide controls and stay aboard" : "Close";
    close.setAttribute("aria-label", close.title);
    if (fold) {
      const expanded = layout === "full";
      const label = expanded ? "Collapse ride controls" : "Show ride controls";
      fold.title = label + " · H";
      fold.setAttribute("aria-label", label);
      fold.setAttribute("aria-expanded", String(expanded));
    }
  }
  function changeLayout() {
    info.scrollTop = 0;
    const stops = $("#ride-stops");
    if (stops && panel.layout !== "full") stops.open = false;
    paintPanel();
  }
  $("#vehicle-details").onclick = () => {
    panel.toggleDetails();
    changeLayout();
  };
  $("#ride-open").onclick = () => {
    panel.open();
    changeLayout();
  };
  $("#ride-leave").onclick = leave;
  $("#close").onclick = () => {
    if (panel.hide()) changeLayout();
    else leave();
  };
  function render(options) {
    const previous = panel.layout;
    panel.sync(session, options);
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
    $("#passenger").setAttribute("aria-pressed", String(session.passenger));
    $("#operator").setAttribute("aria-pressed", String(session.operator));
    $("#operator").textContent = mode === "ferry" ? "Captain" : "Driver";
    $("#seat").setAttribute("aria-pressed", String(session.seated));
    $("#seat").title = session.seated
      ? "Return to orbit"
      : "Take a passenger seat";
    const active = session.request?.button;
    const atSide = active === "alongside";
    if (mode === "train" && !session.seated)
      $("#seat").title = "Ride in the passenger compartment";
    const ferry = mode === "ferry";
    $("#cab").setAttribute("aria-pressed", String(active === "cab"));
    $("#cab").textContent =
      active === "cab" ? "Orbit" : mode === "train" ? "Window" : "Cab";
    $("#cab").title =
      active === "cab"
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
    if (panel.layout !== previous) changeLayout();
    else paintPanel();
    document.body.classList.toggle("chasing", enabled);
    $("#chase").setAttribute("aria-pressed", String(active === "chase"));
    $("#chase").textContent = active === "chase" ? "Orbit" : "Chase";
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
    attachFold(button) {
      fold = button;
      fold.onclick = () => {
        if (panel.toggleFold()) changeLayout();
      };
      paintPanel();
    },
    get folded() {
      return panel.layout === "strip";
    },
  };
}
