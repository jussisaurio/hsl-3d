// A phone draws straight to the canvas, and a pipeline only fits the surface
// it was built for. What has to be built ahead is therefore drawn there too,
// right before a picture of the city covers it.
const waiting = [];

// Resolves once `draw` has run.
export const unseen = (draw) => new Promise((done, failed) => waiting.push({ draw, done, failed }));

// Call before the city is drawn over the whole canvas. One at a time: each can
// hold up the driver.
export function drawUnseen() {
  const next = waiting.shift();
  if (!next) return;
  try { next.done(next.draw()); } catch (error) { next.failed(error); }
}
