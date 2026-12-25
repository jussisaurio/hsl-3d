// The mapped stretch where the metro runs above ground, by map x: from the
// Kalasatama portal to past Herttoniemi. Its rails are in metro-line.js, which
// only loads near the line and then says exactly which trains have a body.
export const portal = 1532;
export const onStretch = (v) => v.x > portal - 60 && v.x < 5400;
export const aboveGround = (v) => v.surfaced ?? onStretch(v);
