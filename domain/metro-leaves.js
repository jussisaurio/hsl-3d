import { finishStride } from "./coach-doors.js";

// The leaves of the doors of a metro. Each carries a tag above the finish of its
// corners: which side of the train, and which way it slides. The tags lie above those
// of the buses, see coach-doors.js. They come out of the frame and slide along the
// wall, as the doors of the newest trains do. The measures are an estimate.
const first = 5, slide = { out: 0.085, along: 0.7 };
export const leafTag = (side, way) => finishStride * (first + (side > 0 ? 2 : 0) + (way > 0 ? 1 : 0));
// In the form of a coach, for whoever needs to know how far they reach.
export const leafLayout = { entrance: { motions: Object.fromEntries([-1, 1].flatMap((side) => [-1, 1].map((way) => [leafTag(side, way), { unplug: -side * slide.out, travel: way * slide.along }]))) } };

// How far they are open travels in the last letter of the line's sign, which M1 and
// M2 leave free: 1 to 127 on the left, 129 to 255 on the right, 0 when shut.
const steps = 127;
export const doorByte = (open, side) => open > 0 && side ? Math.max(1, Math.round(open * steps)) + (side > 0 ? 128 : 0) : 0;
// A train drives against z, so its right is where x is positive.
export const leafShader = `
 float slides=service.w;service.w=0.;
 if(coat.a>=${finishStride * first}.){
  float leaf=floor(coat.a/${finishStride}.)-${first}.,right=step(1.5,leaf);
  float open=right==step(128.,slides)?mod(slides,128.)/${steps}.:0.;
  p.x+=(right*2.-1.)*${slide.out}*smoothstep(0.,.2,open);
  p.z+=(mod(leaf,2.)*2.-1.)*${slide.along.toFixed(2)}*smoothstep(.12,1.,open);
 }`;
export const leafFinish = `if(coat.a>=${finishStride * first}.)finish=mod(floor(coat.a),${finishStride}.);`;
