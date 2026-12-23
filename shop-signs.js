import * as T from "three";

// Illustrative trades, not the businesses at these addresses. The last row
// holds the digits of the house numbers.
const words = ["KAHVILA", "APTEEKKI", "KIRJAKAUPPA", "KUKKIA", "LEIPOMO", "RAVINTOLA", "OPTIKKO", "PARTURI",
  "ANTIIKKI", "KONDITORIA", "TEEHUONE", "SUUTARI", "LEVYT", "VIINIBAARI", "PYÖRÄHUOLTO", "0123456789"];
const fonts = ["700 60px Georgia, serif", "700 54px Futura, 'Avenir Next', Arial, sans-serif",
  "italic 700 60px Didot, Georgia, serif", "800 52px 'Avenir Next Condensed', 'Arial Narrow', sans-serif"];
export const signRows = words.length;

export const shopSigns = { value: null };
export function prepareSigns() {
  if (shopSigns.value || typeof document === "undefined") return shopSigns;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 64 * signRows;
  const g = canvas.getContext("2d");
  g.fillStyle = "#000";
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.fillStyle = "#fff";
  g.textAlign = "center";
  g.textBaseline = "middle";
  for (const [i, word] of words.entries()) {
    g.font = fonts[i % fonts.length];
    g.letterSpacing = i % 4 === 1 ? "8px" : "2px";
    if (i === signRows - 1) [...word].forEach((digit, k) => g.fillText(digit, 51.2 * k + 25.6, 64 * i + 34));
    else g.fillText(word, 256, 64 * i + 34, 480);
  }
  const map = new T.CanvasTexture(canvas);
  map.flipY = false;
  map.anisotropy = 8;
  shopSigns.value = map;
  return shopSigns;
}
