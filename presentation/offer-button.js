// Feed updates can replace a button's action before a finger lifts.
// Keyboard, assistive and scripted clicks activate the displayed action.
export function bindOffer(button, read, activate) {
  let pressed;
  button.onpointerdown = (event) => {
    if (event?.isPrimary === false || (event && event.button !== 0)) return;
    pressed = { offer: read() };
  };
  button.onpointercancel = () => {
    pressed = undefined;
  };
  button.onclick = (event) => {
    const offer = event?.detail && pressed ? pressed.offer : read();
    pressed = undefined;
    if (offer) activate(offer);
  };
}
