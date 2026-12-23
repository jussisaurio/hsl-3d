// Aboard, let the city fill the screen once the traveller has settled in.
// Any input brings the controls back before it can reach one of them.
const settle = 4000;
const signals = ["pointermove", "pointerdown", "wheel", "keydown", "focusin"];

export function installQuiet(page, aboard) {
  const { classList } = page.body;
  let timer;
  function stir() {
    clearTimeout(timer);
    classList.remove("quiet");
    if (aboard()) timer = setTimeout(rest, settle);
  }
  function rest() {
    if (!aboard()) return;
    // Never fade a control in use, an open sheet or the keyboard focus.
    if (page.querySelector("#camera-tools:hover, #top :hover, nav:hover, #finder:not([hidden]), #excursion:not([hidden]), #sky-dial:not([hidden]), dialog[open], :focus-visible"))
      return stir();
    classList.add("quiet");
  }
  for (const signal of signals)
    page.addEventListener(signal, stir, { capture: true, passive: true });
  stir();
  return stir;
}
