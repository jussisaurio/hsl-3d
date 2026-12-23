import { rideActions } from "../application/ride-view.js";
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
  let fold, quiet;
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
    const actions = rideActions(session, folded);
    info.classList.toggle("wide-cab", !!actions.cab?.wide);
    for (const [id, action] of Object.entries(actions)) {
      const button = $("#" + id);
      button.hidden = !action;
      button.disabled = !session.canChangeView;
      button.onclick = action?.target ? () => trackCamera(action.target) : null;
      button.setAttribute("aria-pressed", String(!!action?.pressed));
      if (!action) continue;
      button.textContent = action.label;
      button.title = action.title ?? "";
    }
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
    $("#follow").disabled = !session.canChangeView;
    $("#follow").title = enabled ? "Unlock camera · Esc to leave ride" : "";
    document.body.classList.toggle("seated", session.inside);
    document.body.classList.toggle("chasing", enabled);
    // Pictures taken by automation always show every control.
    if (enabled && !quiet && !navigator.webdriver) {
      quiet = () => {};
      import("./quiet.js").then(({ installQuiet }) => {
        quiet = installQuiet(document, () => session.chasing);
      }, () => {});
    } else quiet?.();
    $("#seat-selector").hidden = !session.inside;
    if (panel.layout !== previous) changeLayout();
    else paintPanel();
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
