// Which kinds of vehicle a phone holds with their insides. They are drawn within 63 m, and
// together they take 4 MB of the card, 7 with their light. One is sent for when a vehicle of
// its kind comes near the eye or stands near the goal of a flight, when somebody picks one,
// and when the map offers a ride. It goes when none of that has been so for a while.
const reach = 220, patience = 30000, heading = 5000;

export function nearInsides(modes, { fetch, release, now = () => performance.now() }) {
  const wanted = new Map(modes.map((mode) => [mode, -Infinity])), near = new Set();
  let goal;
  return {
    // In every picture, each vehicle: how far it is on the ground, squared, and how high the eye is.
    met({ mode, x, z }, ground2, height) {
      if (near.has(mode)) return;
      if (ground2 + height ** 2 < reach ** 2 || goal && now() < goal.until && (x - goal.x) ** 2 + (z - goal.z) ** 2 + goal.y ** 2 < reach ** 2) near.add(mode);
    },
    expect(mode) { if (wanted.has(mode)) wanted.set(mode, now()); },
    heads({ x, y, z }) { goal = { x, y, z, until: now() + heading }; },
    // After the last vehicle of a picture.
    settle(selected) {
      const time = now();
      for (const [mode, last] of wanted) {
        if (near.has(mode) || mode === selected) { wanted.set(mode, time); fetch(mode); }
        else if (time - last > patience) release(mode);
      }
      near.clear();
    },
  };
}
