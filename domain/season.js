const day = 86400000;
const ease = (a, b, v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
// How far the enclosed bays have frozen, from the usual dates: a skin along
// the shore before Christmas, closed by late January, open again in April.
export function iceAt(ms) {
  const year = new Date(ms).getUTCFullYear(), n = (ms - Date.UTC(year, 0)) / day;
  const next = n > 200 ? n - (Date.UTC(year + 1, 0) - Date.UTC(year, 0)) / day : n;
  return ease(-30, 28, next) * (1 - ease(84, 108, next));
}
// Share of leaves on a broadleaf tree in Helsinki and how far they have
// turned, from the usual dates: buds open in May, colour comes in September
// and the crowns are bare by November.
export function seasonAt(ms) {
  const n = (ms - Date.UTC(new Date(ms).getUTCFullYear(), 0)) / day;
  return [ease(124, 148, n) * (1 - ease(272, 306, n)), n > 200 ? ease(250, 282, n) : 0];
}
