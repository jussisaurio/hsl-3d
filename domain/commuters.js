import { commuterSheet } from "./portrait-sheet.js";

// Who sits where. The seat number decides the figure when the cabin is built
// and the face when it is drawn, so both sides do the same whole-number sums.
// Within one age and dress the vehicle picks between several faces.
const { cast } = commuterSheet;
const pick = (test) => cast.flatMap(([, woman, age], i) => (test(woman, age) ? [i] : []));
export const casts = [
  pick((woman, age) => woman && age < 0.4),
  pick((woman, age) => woman && age >= 0.4),
  pick((woman, age) => !woman && age < 0.5),
  pick((woman, age) => !woman && age >= 0.5),
];
// Hair under studio light, in the order of the cast.
export const hairColours = [
  "#1c1512", "#191412", "#353230", "#1a1412", "#1c1613", "#2a201b", "#191412", "#191514",
  "#46332a", "#86683f", "#8a4b2b", "#a3a19b", "#b3945f", "#a09488", "#b08c55", "#918c86",
];
// Skin where the portrait ends, between the cheek and the ear. The rest of the
// head, the neck and the hands carry on from there.
export const skinColours = [
  "#9e715a", "#946f59", "#9b7964", "#b38874", "#b79585", "#b68d79", "#bf9b8c", "#bb9688",
  "#be968a", "#b79185", "#c49f91", "#b4897e", "#b79186", "#b99382", "#c29f96", "#b89182",
];
// How much of the jaw a beard covers.
export const beards = [0, 0.75, 0, 0, 0.25, 0, 0, 0.1, 0, 1, 0, 0.85, 0.05, 0, 0, 0.1];
export const activity = { doze: 0, phone: 1, book: 2, rest: 3 };
const shares = { group: [37, 11, [36, 50, 82]], pursuit: [53, 7, [13, 43, 55]] };
const step = ([times, plus, limits], slot) => {
  const n = (slot * times + plus) % 101;
  return limits.filter((limit) => n >= limit).length;
};
export const commuterGroup = (slot) => step(shares.group, slot);
export const commuterPursuit = (slot) => step(shares.pursuit, slot);

const sum = (name) => {
  const [times, plus, limits] = shares[name];
  return `int ${name}Of(float slot){
   float n=mod(slot*${times}.+${plus}.,101.);
   return ${limits.map((limit) => `int(step(${limit}.,n))`).join("+")};
 }`;
};
const order = casts.flat();
const palette = (name, colours) => `const vec3 ${name}[${colours.length}]=vec3[${colours.length}](${colours.map((hex) =>
  `vec3(${[1, 3, 5].map((i) => ((parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2).toFixed(4))})`)});`;
export const castingGLSL = `
 ${sum("group")}
 ${sum("pursuit")}
 const int castOrder[${order.length}]=int[${order.length}](${order});
 const ivec2 castRange[4]=ivec2[4](${casts.map((c, i) => `ivec2(${casts.slice(0, i).flat().length},${c.length})`)});
 ${palette("castHair", hairColours)}
 ${palette("castSkin", skinColours)}
 int faceOf(float slot,float vehicle){
   ivec2 range=castRange[groupOf(slot)];
   return castOrder[range.x+int(mod(slot*3.+floor(vehicle*97.),float(range.y)))];
 }`;
