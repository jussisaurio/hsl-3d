// Same lateral origin and pier spacing as the arcade. Shared by terrain
// and street paving, so the spill does not stop at an OSM path edge.
export const palacePaving = `
vec3 arcadeLight(vec3 color,vec2 at,float grit){
  if(at.y<960.||at.y>1047.||at.x<738.||at.x>757.)return color;
  float s=at.y-962.57;
  float d=at.x-743.07-(at.y-1004.25)*.06035;
  float falloff=(1.-smoothstep(6.,11.,d))*smoothstep(-.35,.03,d)
    *smoothstep(-1.,1.,s)*(1.-smoothstep(80.6,82.6,s));
  if(falloff<.001)return color;
  float pier=abs(mod(s-3.12+3.41,6.82)-3.41);
  float occlusion=1.-smoothstep(.41,1.22+.24*d,pier);
  float cover=max(1.-smoothstep(7.,8.,abs(s-7.5)),1.-smoothstep(12.9,14.,abs(s-67.6)));
  float canopy=cover*(1.-smoothstep(1.75,2.52,d));
  color*=1.-falloff*(.39*exp(-d*.84)+.41*occlusion*exp(-abs(d-.8))+.17*canopy);
  if(!daylight){
    float lobby=step(.24,fract(sin((floor(s/6.82)+5.)*15.361)*1896.73));
    float glow=(.36+.64*lobby)*(.49+.51*(1.-occlusion))*exp(-.39*abs(d-1.42));
    float stripe=.91+.09*cos(s*4.63+.32*grit);
    float spots=.46*canopy*(.55+.45*cos(s*2.7));
    color+=vec3(.385,.253,.139)*falloff*(glow+spots)*(stripe+.41*grit);
  }
  return color;
}
`;
