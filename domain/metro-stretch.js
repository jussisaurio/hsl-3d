// How far the rails of the metro are known, by map x: from Kivenlahti to past
// Herttoniemi. metro-line.js holds them and only loads near the line or for a
// ride. It then says exactly which trains have a body.
export const hasTrack = (v) => v.x < 5400;
export const ridable = (v) => v.surfaced ?? hasTrack(v);
