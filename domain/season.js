const day = 86400000;
const ease = (a, b, v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
// Share of leaves on a broadleaf tree in Helsinki and how far they have
// turned, from the usual dates: buds open in May, colour comes in September
// and the crowns are bare by November.
export function seasonAt(ms) {
  const n = (ms - Date.UTC(new Date(ms).getUTCFullYear(), 0)) / day;
  return [ease(124, 148, n) * (1 - ease(272, 306, n)), n > 200 ? ease(250, 282, n) : 0];
}
