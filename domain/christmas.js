import { helsinkiDate } from "./helsinki-day.js";

// The city wears its lights from late November to Epiphany, both included.
// This much loads with the first page; everything it shows loads on demand.
const hour = 3600000;
let asked, festive;
export function isChristmas(ms) {
  const now = Math.floor(ms / hour);
  if (now !== asked) {
    asked = now;
    const { month, day } = helsinkiDate(ms);
    festive = month === 11 || (month === 10 && day >= 22) || (month === 0 && day <= 6);
  }
  return festive;
}
