// Match the packed rail lanes selected by the train compiler, including
// the sign change between the leading and trailing pairs.
export function railShader({ segment, lanes }) {
  const component = (i) => "xyzw"[i];
  const front = component(lanes.frontJoint) + component(lanes.nose);
  const rear = component(lanes.rearJoint) + component(lanes.tail);
  return `
 attribute vec4 offsets,grades;
 const float railSegment=${segment.toFixed(8)};
 vec2 railPair(vec4 values,float z){
   float q=abs(z)/railSegment;
   vec2 ends=z<0.?values.${front}:values.${rear};
   return q<1.?vec2(0.,ends.x):ends;
 }
 float railShift(vec2 pair,float z){
   float q=abs(z)/railSegment;
   return mix(pair.x,pair.y,q<1.?q:q-1.);
 }
`;
}
