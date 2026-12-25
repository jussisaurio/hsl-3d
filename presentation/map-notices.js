import { travelHint } from "../application/travel.js";

// Help, source details and transient messages share a single panel. A lazy
// result or a boarding cancellation can only affect the view it created.
export function installMapNotices({
  panel,
  help,
  status,
  session,
  source,
  mac,
  steer,
  countsControl,
  onOpen,
}) {
  const doc = panel.ownerDocument;
  const host = doc.defaultView;
  const helpText = (id) => doc.getElementById("help-" + id).content.textContent;
  let current;
  for (const trigger of [help, status]) {
    trigger.setAttribute("aria-controls", panel.id);
    trigger.setAttribute("aria-expanded", "false");
  }
  panel.tabIndex = -1;

  function close(returnFocus = false) {
    if (!current) return false;
    const { trigger } = current;
    current = undefined;
    trigger?.setAttribute("aria-expanded", "false");
    panel.hidden = true;
    panel.replaceChildren();
    if (returnFocus) trigger?.focus({ preventScroll: true });
    return true;
  }

  function show(text, trigger) {
    close();
    const message = doc.createTextNode(text);
    current = { trigger, message };
    panel.replaceChildren(message);
    panel.hidden = false;
    panel.setAttribute("role", trigger ? "region" : "status");
    if (trigger) {
      panel.setAttribute("aria-labelledby", trigger.id);
      trigger.setAttribute("aria-expanded", "true");
    } else panel.removeAttribute("aria-labelledby");
    return current;
  }

  function action(label, mode) {
    const button = doc.createElement("button");
    button.textContent = label;
    const owner = current;
    button.onclick = () => {
      if (current !== owner) return;
      close(true);
      steer(mode);
    };
    panel.prepend(button);
  }

  function showHelp() {
    const touch = host.matchMedia("(pointer: coarse)").matches;
    const { chasing, steering, walking } = session;
    const drag = chasing || steering ? "look around" : "pan";
    const view = show(
      [
        helpText(touch ? "touch" : mac ? "mac" : "mouse").replace(
          "ACTION",
          drag,
        ),
        touch && !chasing && helpText("stick"),
        !touch && !chasing && helpText("move").replace("KEYS", travelHint()),
        !touch && helpText("keys"),
        helpText(chasing ? "ride" : "map"),
        helpText("counts"),
      ]
        .filter(Boolean)
        .join("\n\n"),
      help,
    );
    if (!chasing) {
      if (touch && !walking) action("Walk at street level", "walk");
      if (!touch) {
        host.navigator.keyboard
          ?.getLayoutMap?.()
          .then((layout) => {
            if (current === view)
              view.message.data = view.message.data.replace(travelHint(), () =>
                travelHint(layout),
              );
          })
          .catch(() => {});
      }
      action(
        steering ? "Switch to pan" : "Look around",
        steering ? "pan" : "fly",
      );
    }
    countsControl(panel);
  }

  function toggle(event) {
    const trigger = event.currentTarget;
    if (current?.trigger === trigger) return close();
    onOpen();
    if (trigger === help) showHelp();
    else show(helpText(source()), status);
    if (event.detail === 0) panel.focus({ preventScroll: true });
  }
  help.onclick = status.onclick = toggle;

  return {
    close,
    get visible() {
      return !!current;
    },
    message(text) {
      show(text);
    },
    boarding(text) {
      const view = show(text);
      return () => {
        if (current === view) close();
      };
    },
    // A message with a way on. Closes only itself.
    suggest(text, label, address) {
      const view = show(text);
      const link = doc.createElement("a");
      link.textContent = label;
      link.href = address;
      panel.append(link);
      return () => {
        if (current === view) close();
      };
    },
    dispose() {
      close();
      for (const trigger of [help, status]) {
        if (trigger.onclick === toggle) trigger.onclick = null;
        trigger.removeAttribute("aria-controls");
        trigger.removeAttribute("aria-expanded");
      }
    },
  };
}
