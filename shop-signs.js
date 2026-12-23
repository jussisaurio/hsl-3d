// Rows of the sheet of shop names. The last one holds digits.
export const signRows = 16;
export const shopSigns = { value: null };
let asked;
// Signs read as blank boards until their painter has loaded.
export function prepareSigns() {
  if (!asked && typeof document !== "undefined")
    asked = import("./sign-painter.js").then((m) => { shopSigns.value = m.paintSigns(); });
  return shopSigns;
}
