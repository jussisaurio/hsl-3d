// Keep text editing in the input. Track a button, not its index, since
// asynchronous stop matches can be inserted above a selected vehicle.
export function finderKeys(input, list) {
  const status = document.createElement("span");
  status.className = "finder-announcement";
  status.setAttribute("role", "status");
  input.after(status);
  let current,
    pending,
    revision = 0;
  function reset() {
    revision++;
    current?.removeAttribute("aria-current");
    current = undefined;
    pending = undefined;
    status.textContent = "";
  }
  function move(delta) {
    const choices = Array.from(
      list.querySelectorAll("button:not(:disabled):not(.ride-direct)"),
    );
    if (!choices.length) return;
    const i = choices.indexOf(current);
    current?.removeAttribute("aria-current");
    current =
      choices[
        i < 0
          ? delta > 0
            ? 0
            : choices.length - 1
          : (i + delta + choices.length) % choices.length
      ];
    current.setAttribute("aria-current", "true");
    status.textContent =
      current.getAttribute("aria-label") || current.innerText;
    current.scrollIntoView({ block: "nearest" });
  }
  function pick(board) {
    const target = current?.isConnected
      ? current
      : list.querySelector("button:not(:disabled)");
    const ride = target?.parentElement.querySelector(":scope > .ride-direct");
    (board && ride ? ride : target)?.click();
  }
  input.addEventListener("keydown", (event) => {
    if (event.isComposing || event.ctrlKey || event.altKey || event.metaKey)
      return;
    const { key, shiftKey } = event;
    if (
      key !== "Enter" &&
      (shiftKey || (key !== "ArrowUp" && key !== "ArrowDown"))
    )
      return;
    event.preventDefault();
    if (key === "Enter" && event.repeat) return;
    const mark = revision;
    const run = () => {
      if (
        mark !== revision ||
        document.activeElement !== input ||
        input.closest("[hidden]")
      )
        return;
      if (key === "Enter") pick(shiftKey);
      else move(key === "ArrowDown" ? 1 : -1);
    };
    if (pending && !current) pending.then(run);
    else run();
  });
  return {
    reset,
    wait(promise) {
      pending = promise;
    },
  };
}
