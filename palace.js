import { glazingUniforms, glazingGLSL } from "./glazing.js";
import { palaceTrim } from "./palace-trim.js";
import * as T from "three";
import { daylight } from "./lighting.js";
import { atmosphereGLSL, domeGLSL, skyUniforms, waveTime } from "./look.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

// Eteläranta 10. Palace's six ribbon windows follow the surveyed long
// wall between the returns. One opaque surface for each pane, with a
// deeper projecting concrete spandrel and narrow metal jambs.
export const palaceBays = 73;
const start = 962.57,
  end = 1044.04;
export function palaceFacade() {
  const xyz = [],
    coords = [],
    index = [];
  function point(s, y, d, k) {
    const z = start + s;
    xyz.push(743.07 + (z - 1004.25) * 0.06035 + d, y, z - d * 0.06035);
    coords.push(s, y, d, k);
    return xyz.length / 3 - 1;
  }
  function quad(a, b, c, d, k) {
    const i = xyz.length / 3;
    for (const p of [a, b, c, d]) point(...p, k);
    index.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  const length = end - start,
    pitch = length / palaceBays;
  function strip(x, r, b, t, d, k) {
    quad([x, b, d], [x, t, d], [r, t, d], [r, b, d], k);
  }
  function ledge(y, depth, k) {
    quad([0, y, 0.09], [length, y, 0.09], [length, y, depth], [0, y, depth], k);
  }
  for (let floor = 0; floor < 6; floor++) {
    const h = 9.74 + floor * 2.965;
    const lower = h - 0.89,
      upper = h + 0.89;
    strip(0, length, lower, upper, 0.09, 0);
    for (let j = 0; j <= palaceBays; j++) {
      const x = j * pitch;
      strip(x - 0.041, x + 0.041, lower, upper, 0.162, 1);
      for (const edge of [x - 0.041, x + 0.041])
        quad(
          [edge, lower, 0.09],
          [edge, upper, 0.09],
          [edge, upper, 0.162],
          [edge, lower, 0.162],
          1,
        );
    }
    for (const y of [lower, upper]) {
      ledge(y, 0.27, 2);
      strip(0, length, y - 0.034, y + 0.034, 0.273, 1);
    }
    strip(0, length, upper, floor === 5 ? 26.59 : lower + 2.965, 0.27, 2);
  }
  strip(0, length, 8.15, 8.85, 0.27, 2);
  ledge(8.15, 0.27, 2);
  ledge(26.59, 0.27, 2);
  for (const x of [0, length])
    quad(
      [x, 8.15, 0.04],
      [x, 26.59, 0.04],
      [x, 26.59, 0.27],
      [x, 8.15, 0.27],
      2,
    );
  palaceTrim(length, quad, strip, point, index);
  const geometry = new T.BufferGeometry();
  geometry.setIndex(index);
  geometry.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  geometry.setAttribute("panel", new T.Float32BufferAttribute(coords, 4));
  geometry.computeBoundingBox();
  const material = new T.ShaderMaterial({
    uniforms: {
      daylight,
      ...glazingUniforms,
      ...skyUniforms,
      ...sunUniforms,
      waveTime,
    },
    side: T.DoubleSide,
    vertexShader: `
    attribute vec4 panel;
    varying vec3 p;
    varying vec3 st;
    flat varying float kind;
    void main(){
      p=position;st=panel.xyz;kind=panel.w;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,
    fragmentShader: `
   varying vec3 p;
   varying vec3 st;
   flat varying float kind;
   uniform bool daylight;
   uniform float waveTime;
   ${atmosphereGLSL}
   ${sunlightGLSL}
   ${domeGLSL}
   ${glazingGLSL}
   float hash(float n){return fract(sin(n*15.361)*1896.73);}
   void main(){
     vec3 eye=cameraPosition-p;
     vec3 v=normalize(eye);
     vec3 normal=normalize(cross(dFdx(p),dFdy(p)));
     vec3 n=normalize(vec3(1.,0.,-.06035));
     float sun=exposureAt(p+n*.1,n,1.)*max(0.,dot(normal,sunVector));
     float bay=st.x/${pitch.toFixed(7)};
     float band=(st.y-9.74)/2.965;
     float row=round(band);
     float id=floor((floor(bay)+mod(row*7.,4.))/(2.+floor(hash(row+37.)*3.)))+row*41.;
     float aa=max(.001,fwidth(st.x));
     float py=max(.001,fwidth(st.y));
     float y=st.y-9.74-row*2.965;
     float x=fract(bay)-.5;
     vec3 tint;
     float pool=pow(.5+.5*cos((st.x-3.1)*.9213),5.);
     if(kind>5.5){
       tint=vec3(.32,.204,.123)*(.64+.36*sin(st.x*40.));
       if(!daylight)tint+=vec3(.82,.56,.27)*smoothstep(.88,.965,cos(st.x*2.7));
     }else if(kind>4.5){
       float edge=.52+.48*max(0.,dot(normal,n));
       tint=edge*(daylight?vec3(.96,.72,.24)*(.72+.68*sun):vec3(1.,.693,.22));
     }else if(kind>3.5){
       float side=.6+.4*max(0.,dot(normal,n));
       tint=side*(daylight?vec3(.65,.66,.66)*(.66+.39*sun):vec3(.48,.415,.36)*(.53+.47*smoothstep(2.,6.,p.y)));
     }else if(kind>2.5){
       vec2 slope=vec2(dot(normalize(vec3(.06035,0.,1.)),v),v.y)/max(.2,dot(n,v));
       vec2 back=st.xy-3.3*slope;
       float storey=step(5.2,st.y);
       float cell=floor(st.x/6.82);
       float lit=step(.24,hash(cell+storey*21.+5.));
       float mullion=smoothstep(.03,.065+aa,abs(fract(back.x*.28)-.5));
       float ceiling=smoothstep(4.35,4.62,back.y-storey*2.75);
       float lamp=step(.84,cos(back.x*2.65))*ceiling;
       float wall=(.57+.21*cos(back.x*.78)+.13*ceiling+.67*lamp)*(.55+.45*mullion);
       tint=daylight?vec3(.193,.238,.253)*(.79+.47*wall):vec3(.058,.093,.162)+vec3(.96,.68,.422)*lit*wall*.77;
       tint+=vec3(.52,.46,.39)*(.084+.072*cos(st.x*.9))*smoothstep(3.,7.,st.y);
       tint*=.44+.56*smoothstep(1.7,3.3,st.y);
     }else if(kind>1.5){
       float top=abs(normal.y);
       float joint=abs(fract(bay*.5+.5)-.5)*2.23;
       float edge=1.-smoothstep(.005,.012+aa,joint);
       float shade=mix(.69,1.,smoothstep(.89,1.04,abs(y)));
       float grit=hash(floor(st.x*135.)+132.*floor(st.y*141.));
       float grain=(grit-.5)*.11*(1.-smoothstep(.005,.032,aa));
       float stone=.79+grain+.038*hash(floor(bay*.5)+17.*floor(band));
       tint=vec3(1.,.992,.952)*stone*shade*(1.-.39*edge*(1.-smoothstep(.03,.37,aa)));
       tint*=daylight?vec3(.69,.75,.81)+sun*vec3(.35,.29,.26):vec3(.24,.32,.49);
       tint*=1.-top*.32;
       if(!daylight)tint+=vec3(.28,.155,.069)*(.35+.65*pool)*exp(-.12*(st.y-8.));
     }else if(kind>.5){
       tint=vec3(.134,.158,.17)*(daylight?.78+sun*.6:.46);
       tint+=vec3(.26,.26,.23)*pow(max(0.,dot(reflect(-v,normal),sunVector)),29.)*sun;
     }else{
       vec3 tangent=normalize(vec3(.06035,0.,1.));
       vec2 slope=vec2(dot(tangent,v),v.y)/max(.2,dot(n,v));
       float lit=step(.51,hash(id+17.));
       float pane=floor(bay)+row*89.;
       vec2 back=vec2(st.x,y)-slope*3.1;
       float desk=smoothstep(-.31,-.27,back.y);
       float ceiling=smoothstep(.86,.95,back.y);
       float stripe=abs(fract(back.x*.32)-.5);
       float divider=1.-smoothstep(.025,.034+aa,stripe);
       float line=abs(fract((back.y+.32)*.37)-.5);
       float tube=(1.-smoothstep(.024,.033+py,line))*step(.15,stripe);
       float cabinet=(1.-smoothstep(.08,.14,abs(fract(back.x*.64)-.5)))*(1.-smoothstep(-.21,.04,back.y));
       float fixture=.84+.16*hash(floor(back.x*.32)+row*36.);
       float wall=(.44+.25*desk+.18*ceiling-.28*divider+.46*tube-.22*cabinet)*fixture;
       float blind=hash(id*4.77+4.)*.88+.12*hash(pane+18.);
       float lowered=smoothstep(.56,.91,blind);
       float fabric=smoothstep(.91-lowered*1.72-py,.91-lowered*1.72+py,y-slope.y*.15);
       float slat=.91+.09*cos((y-slope.y*.15)*140.)*(1.-smoothstep(.012,.05,py));
       vec3 light=mix(vec3(1.,.66,.35),vec3(.82,.92,1.),hash(id*.47));
       vec3 interior=daylight?vec3(.17,.22,.24)*wall:mix(vec3(.038,.071,.122),light*wall*(.54+.34*hash(id+28.)),lit);
       interior=mix(interior,(daylight?vec3(.41,.46,.437):light*(.081+.3*lit))*slat,fabric);
       vec3 reflection=reflect(-v,normalize(n+vec3(0.,.008*(hash(pane)-.5),.004*x)));
       vec3 sky=domeReady?photographedSky(reflection,2.4):horizonColor(reflection);
       float fres=pow(1.-max(0.,dot(v,n)),4.);
       vec3 water=daylight?vec3(.23,.317,.342):vec3(.031,.055,.091);
       vec3 outside=mix(water,sky,smoothstep(-.03,.026,reflection.y));
       outside=streetImage(outside,p,n,vec2(x*.016,.026*(hash(pane)-.5)));
       tint=mix(interior,outside*vec3(.79,.94,.98),(daylight?.39:.13)+.46*fres);
       tint*=.71+.29*smoothstep(-.02,.16+py,.89-abs(y));
       tint*=.85+.15*smoothstep(.0,.13+aa,.5-abs(x));
     }
     #ifdef SNOW
     tint=snowCap(tint,eye);
     #endif
     gl_FragColor=vec4(airlight(eye,tint),1.);
   }`,
  });
  const mesh = new T.Mesh(geometry, material);
  mesh.name = "Palace · Eteläranta 10";
  mesh.layers.enable(1);
  return mesh;
}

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
