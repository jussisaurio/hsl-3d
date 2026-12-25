// Rooms that one can walk in, over and under the ground. Whoever builds one
// adds it when it stands, and takes it away with the function that comes back:
//   box                 [x0, x1, z0, z1], outside of which nobody asks
//   ceiling(x, z, eye)  the highest free eye there, -Infinity where a wall stands
//   floor(x, z, eye)    what is underfoot, -Infinity where the room does not reach
//   deep                it lies below the street
//   cut(x, z)           the land is dug away there, for a house set into a slope
//   carry(x, z, eye)    how a moving stair takes one along, [x, z] in metres a second
//   people(eye, time, level)
// Several floors can lie over each other. So a deep room only answers to an eye
// that stands on its floor, see stands(). A room at street level may answer always.
const rooms = new Set();
let deepest = 0;
export function addRoom(room) {
  rooms.add(room);
  if (room.deep) deepest++;
  return () => { if (rooms.delete(room) && room.deep) deepest--; };
}
// An eye belongs to a floor when it is about as high over it as a walker's.
export const stands = (floor, eye) => eye - floor > 0.9 && eye - floor < 2.6;

const holds = ({ box: [x0, x1, z0, z1] }, x, z) => x >= x0 && x <= x1 && z >= z0 && z <= z1;
function highest(ask, x, z, eye) {
  let best = -Infinity;
  for (const room of rooms) if (holds(room, x, z)) best = Math.max(best, room[ask](x, z, eye));
  return best;
}
export const indoorCeiling = (x, z, eye) => highest("ceiling", x, z, eye);
export const indoorFloor = (x, z, eye) => highest("floor", x, z, eye);
// The floor of a room below the street, for an eye in it.
export function deepFloor(x, z, eye) {
  if (!deepest) return -Infinity;
  let best = -Infinity;
  for (const room of rooms) if (room.deep && holds(room, x, z)) best = Math.max(best, room.floor(x, z, eye));
  return best;
}
// The floor of a house that is set into a slope, for an eye in it. The land there
// would lift a walker off it.
export function cutFloor(x, z, eye) {
  let best = -Infinity;
  for (const room of rooms) if (room.cut && holds(room, x, z) && room.cut(x, z)) best = Math.max(best, room.floor(x, z, eye));
  return best;
}
// Below the street everything that no room admits is rock. `land` is the ground there.
export const inRock = (eye, land) => deepest > 0 && eye < land + 1;
export function carried(x, z, eye) {
  for (const room of rooms) if (room.carry && holds(room, x, z)) { const way = room.carry(x, z, eye); if (way) return way; }
}
const nobody = [];
export function peopleIndoors(eye, time, level) {
  let all = nobody;
  for (const room of rooms) if (room.people) { const more = room.people(eye, time, level); all = all.length ? [...all, ...more] : more; }
  return all;
}
