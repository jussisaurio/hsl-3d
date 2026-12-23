import { bufferBody } from "../domain/station-hall.js";
import { hallLighting } from "./station-hall.js";
import * as T from "three";
import { stationTile, tileSize as size } from "../domain/grid.js";
import {
  strip,
  typeUnit,
  metresToMm,
  tracks,
  vertexStride,
} from "../domain/street-strips.js";
import { clipSurvey } from "../survey-view.js";
import { spanWater } from "../island-spans.js";
import { pavingGLSL } from "../paving.js";
import { coachGLSL } from "../road-light.js";
import { orthoGLSL } from "../ortho.js";
import { tileVertex, unpackSphere } from "./tile-vertex.js";

const streetVertex = tileVertex({
  declarations: "attribute vec3 lane; flat varying float kind, halfWidth;",
  uv: "lane.xy",
  attributes: `
    kind=floor(lane.z/${typeUnit}.);
    halfWidth=(lane.z-kind*${typeUnit}.)/${metresToMm}.;`,
});

export function mountStreetSurface(entry, data, common) {
  const {
    road: vertices,
    roadIndex: index,
    roadBounds: bounds,
    roadBoxes: boxes,
  } = data;
  const buffer = new T.InterleavedBuffer(vertices, vertexStride),
    geometry = new T.BufferGeometry();
  geometry.setAttribute(
    "position",
    new T.InterleavedBufferAttribute(buffer, 3, 0),
  );
  geometry.setIndex(new T.BufferAttribute(index, 1));
  geometry.boundingSphere = unpackSphere(bounds);
  geometry.setAttribute("lane", new T.InterleavedBufferAttribute(buffer, 3, 3));
  const material = new T.ShaderMaterial({
    defines: entry.key === stationTile ? { STATION: 1 } : {},
    uniforms: entry.ground.material.uniforms,
    // Draw after opaque objects, before contact shadows. Overlaps follow
    // worker surface order without competing for the same depth sample.
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetUnits: -2,
    side: T.DoubleSide,
    vertexShader: streetVertex,
    fragmentShader:
      common +
      `
 flat varying float kind, halfWidth;
 uniform sampler2D base,duskBase;
 uniform sampler2D grain;
 ${pavingGLSL}
 ${coachGLSL}
 ${orthoGLSL}
 #ifdef STATION
 ${hallLighting}
 #endif
 float band(float offset, float radius, float footprint){
   float w=max(.001,footprint);
   return clamp((radius+.5*w-abs(offset))/w,0.,min(1.,2.*radius/w));
 }
 void main(){
 if(dist>470.||min(pos.x,pos.z)<0.||max(pos.x,pos.z)>${size}.)discard;
 ${spanWater(entry.key, true)}
 vec2 lightUV=vec2(pos.x,${size}.-pos.z)/${size}.;
 vec3 light=daylight==(dayMix>.5)?texture2D(base,lightUV).rgb:texture2D(duskBase,lightUV).rgb;
 bool road=kind==${strip.road}.;
 bool pavement=kind==${strip.pavement}.;
 bool exposed=kind==${strip.exposedTram}.;
 bool tram=kind==${strip.tram}.||exposed;
 bool terminal=kind==${strip.terminal}.;
 bool railway=terminal||kind==${strip.railway}.;
 bool marking=kind==${strip.zebra}.||kind==${strip.line}.||kind==${strip.hatch}.||
            kind==${strip.border}.||kind==${strip.speed30}.;
 if(pavement||marking||exposed) light=survey(light,vec2(pos.x,${size}.-pos.z)/${size}.,1.);
 float x=abs(st.x),edge=halfWidth-x;
 vec2 aa=fwidth(st);
 vec2 laneDx=dFdx(st),laneDy=dFdy(st);
 vec2 mapDx=dFdx(pos.xz),mapDy=dFdy(pos.xz);
 float grit=texture2D(grain,pos.xz/16.).r-.5;
 float patches=texture2D(grain,pos.xz/240.).r-.5;
 float wear=texture2D(grain,pos.xz/56.).r-.5;
 float chips=texture2D(grain,pos.xz/4.5).r-.5;
 float surface=grit*.085+patches*.047+wear*.04+chips*.128;
 float polish=max(0.,dot(normalize(eyeVector),reflect(-sunVector,vec3(0.,1.,0.))));
 float lowSun=daylight?pow(polish,24.):0.;
 vec2 ripple=vec2(grit,chips)*.066;
 float gloss=.21;
 vec3 c;
 if(marking){
   if(dist>158.)discard;
   float coverage=band(fract(st.x+.5)-.5,.245,aa.x);
   bool yellow=false;
   #ifdef STATION
   if(kind!=${strip.zebra}.){
     yellow=kind==${strip.hatch}.||kind==${strip.border}.;
     coverage=band(st.x,st.y,aa.x);
     if(kind==${strip.hatch}.){
       vec2 grid=mat2(.7071,.7071,-.7071,.7071)*st;
       vec2 d=fract(grid/1.26+.5)*1.26-.63;
       float w=.7071*(aa.x+aa.y);
       coverage=max(band(d.x,.073,w),band(d.y,.073,w));
     }
     if(kind==${strip.speed30}.){
       vec2 p=st*vec2(1.,.72);
       float w=max(aa.x,aa.y*.72);
       float ring=band(length(p)-1.21,.087,w);
       vec2 q=p-vec2(.385,0.);
       float zero=band(length(vec2(q.x,max(abs(q.y)-.412,0.)))-.26,.083,w);
       q=p-vec2(-.406,0.);
       q.y=abs(q.y)-.335;
       float three=band(length(q)-.328,.089,w);
       three*=smoothstep(-.05,.05,max(q.x,abs(q.y)-.15));
       coverage=max(ring,max(zero,three));
     }
   }
   #endif
   if(coverage<.04)discard;
   vec3 mineral=aggregate(asphaltMap,pos.xz*.25,mapDx*.25,mapDy*.25);
   float craters=smoothstep(.12,.31,-mineral.x-chips*.107-grit*.107);
   float fade=1.-smoothstep(80.,158.,dist);
   float pigment=clamp(.895+grit*.17+chips*.19+wear*.28-craters*.8,.075,1.);
   vec3 binder=yellow?vec3(.895,.685,.282):vec3(.852,.844,.793);
   vec3 undercoat=daylight?light*.75+vec3(.059,.057,.055):vec3(.116,.134,.159)+light*vec3(.43,.39,.33);
   float bead=daylight?.93+.12*lowSun:.28+.69*light.r;
   ripple=mineral.yz*.82;
   gloss=.74;
   c=mix(undercoat,binder*bead,coverage*fade*pigment)*(1.+mineral.x*.65+surface*.6);
 }else if(pavement){
   // Cut granite kerbs and concrete paving slabs.
   float u=x-halfWidth;
   vec2 slope;
   vec2 unit=vec2(.565,.62);
   vec2 start=vec2(st.x-sign(st.x)*(.245+halfWidth),st.y);
   float det=laneDx.x*laneDy.y-laneDy.x*laneDx.y;
   vec2 along=mapDy*laneDx.x-mapDx*laneDy.x;
   along*=sign(det)/max(length(along),.0000001);
   vec2 normal=vec2(-along.y,along.x);
   vec2 key=vec2(dot(normal,sunVector.xz),dot(along,sunVector.xz));
   c=flagstone(start/unit,laneDx/unit,laneDy/unit,light*.969,key,slope);
   ripple=normal*slope.x+along*slope.y;
   float curb=band(u-.12,.12,aa.x);
   float course=band((fract(st.y/1.26)-.5)*1.26,.009,aa.y);
   float side=band(u-.035,.035,aa.x);
   float highlight=band(u-.085,.012,aa.x);
   vec3 granite=light*(1.12-.33*course-.42*side+.26*highlight)+surface*.76;
   c=mix(c,granite,curb);
   c*=1.-.39*band(u-.237,.016,aa.x);
   c=mix(c,light,smoothstep(1.65,1.95,u));
 }else if(tram||railway){
   // Embedded tram rails and ballasted railway ties. Distances in metres.
   float gauge=tram?${tracks.tram.gauge / 2}:${tracks.railway.gauge / 2};
   float sleeper=band((fract(st.y/.62)-.5)*.62,.105,aa.y);
   c=light*.44+vec3(.17,.17,.18)*(daylight?1.:.48)+surface;
   if(tram){
     // Embedded grooved rail. An asymmetric flange channel faces the
     // centreline of each track. Preserve its coverage in distant views.
     float u=x-gauge;
     // Keep the flange channel and polished rail head open through paint.
     if(exposed && (abs(u+.013)>.105||dist>158.))discard;
     vec3 mixStone=aggregate(asphaltMap,pos.xz*.25,mapDx*.25,mapDy*.25);
     float joint=band((fract(st.y/4.5)-.5)*4.5,.012,aa.y);
     c*=1.+mixStone.x*1.17-.27*joint-.29*band(u,.154,aa.x);
     float scale=daylight?1.:.53;
     c=mix(c,vec3(.103,.082,.062)*scale,.85*band(u+.013,.105,aa.x));
     c*=1.-.74*band(u+.024,.022,aa.x);
     vec3 steel=mix(vec3(.39,.412,.448),vec3(.825,.858,.877),.59+.37*lowSun+.26*wear);
     gloss=mix(.19,1.,band(u-.034,.034,aa.x));
     ripple=mix(mixStone.yz,ripple*.16,gloss);
     c+=scale*(steel*band(u-.034,.034,aa.x)+vec3(.285,.266,.241)*band(u+.065,.013,aa.x));
     c+=vec3(.245)*band(u-.013,.008,aa.x)*scale;
   }else{
     float scale=daylight?1.:.47;
     float y=(fract(st.y/.62)-.5)*.62;
     float u=x-gauge;
     // Crushed stone, stained concrete ties and oxide around the chairs.
     float stone=texture2D(grain,(pos.xz+vec2(.032,.026))/16.).r-.5;
     float speck=clamp(.24*(grit-stone)+.28*chips+.11*wear,-.23,.23);
     c=light*.28+vec3(.225,.216,.204)*scale+scale*(speck+patches*.085);
     c*=1.-.22*band(y+.032,.163,aa.y)*band(x,1.31,aa.x);
     float tie=sleeper*band(x,1.29,aa.x);
     vec3 concrete=(vec3(.415,.39,.353)+patches*.14+wear*.094+grit*.067)*scale;
     c=mix(c,concrete,tie);
     c+=.102*scale*band(y-.094,.012,aa.y)*tie;
     c*=1.-.38*band(u,.255,aa.x);
     float chair=band(u,.184,aa.x)*band(y,.106,aa.y);
     c=mix(c,vec3(.184,.117,.088)*scale,chair);
     float clip=band(abs(u)-.117,.027,aa.x)*band(y,.058,aa.y);
     c+=vec3(.217,.179,.149)*clip*scale;
     c*=1.-.72*band(u+.036,.09,aa.x);
     c+=vec3(.23,.144,.086)*band(u,.071,aa.x)*scale;
     c+=vec3(.54,.6,.678)*band(u,.037,aa.x)*(scale+.34*lowSun);
     #ifdef STATION
     if(terminal){
       // The worker projects the vertex onto its surveyed rail. Zero is
       // the face of the matching buffer, positive is into the pocket.
       float t=st.y;
       float contact=exp(-4.3*max(0.,abs(u)-${bufferBody.shoe.width / 2})-2.4*max(0.,abs(t-${bufferBody.shoe.centre})-${bufferBody.shoe.length / 2}));
       float beam=exp(-.85*abs(t-${bufferBody.beam.centre})-1.2*max(0.,x-${bufferBody.beam.width / 2}));
       c*=1.-.56*contact-.218*beam;
     }
     vec2 hall=westHallPosition(pos.xz);
     float covered=westHallCover(hall);
     if(covered>0.){
       c=mix(c,c*(daylight?.55:.76)+vec3(.133,.102,.069)*(.48+.52*westHallLight(hall)),covered);
     }
     #endif
   }
 }else{
   float rut=abs(x-halfWidth*.5);
   c=vec3(.116,.134,.159)+light*vec3(.43,.39,.33);
   if(daylight)c=light*.75+vec3(.059,.057,.055);
   // Keep the aggregate fixed across joins and the 1216 m tile boundary.
   vec3 mineral=aggregate(asphaltMap,pos.xz*.25,mapDx*.25,mapDy*.25);
   float micro=1.-smoothstep(48.,140.,dist);
   float glint=dot(mineral.yz,sunVector.xz);
   c*=1.+micro*(mineral.x*1.67+glint*(daylight?.69:.36));
   c+=surface*(1.-.63*micro);
   ripple=mineral.yz;
   float track=1.-smoothstep(.07,.37,abs(rut-.78)+wear*.12);
   gloss=.21+.44*track;
   c*=1.-.094*track;
   vec3 face=normalize(vec3(mineral.y,1.,mineral.z));
   float sparkle=pow(max(0.,dot(normalize(eyeVector),reflect(-sunVector,face))),26.);
   c+=vec3(.24,.23,.197)*mix(lowSun,daylight?sparkle:0.,micro)*(.28+track*.44+grit*.18);
   // Service cuts, tar strips and gravel trapped beside the gutter.
   float repair=band(x-halfWidth*.38+.039*wear,.022,aa.x);
   float resurfaced=1.-smoothstep(.73,.79,abs(x-halfWidth*.38));
   float section=1.-smoothstep(1.3,1.34,abs(fract(st.y/21.7)*21.7-8.));
   c*=1.-.28*repair*(.42+.5*patches)-resurfaced*section*.097;
   float gutter=1.-smoothstep(.075,.32,edge);
   c+=gutter*vec3(.074,.068,.056)*(1.+wear*.86);
   // Utility fittings are illustrative. Offset them from one another
   // along each street instead of mirroring hardware across both lanes.
   float span=39.7+halfWidth*.78;
   float sectionID=floor((st.y+3.1)/span);
   float hand=1.-2.*mod(sectionID+floor(halfWidth),2.);
   vec2 lid=vec2(st.x-hand*halfWidth*.68,mod(st.y+3.1,span)-span*.5);
   float cover=length(lid);
   float cap=band(cover,.312,max(aa.x,aa.y));
   c=mix(c,c*.54+.028,cap*(1.-smoothstep(.08,.27,aa.y)));
   float lidAA=max(aa.x,aa.y);
   float groove=band(cover-.259,.011,lidAA);
   vec2 diamond=fract(mat2(.707,.707,-.707,.707)*lid*19.)-.5;
   float tread=band(min(abs(diamond.x),abs(diamond.y)),.087,lidAA*19.);
   float keyhole=length(vec2(abs(lid.x)-.193,lid.y));
   float metal=band(cover-.284,.015,lidAA)-.89*groove+.42*tread*cap;
   c+=vec3(.148,.139,.118)*metal*(1.-smoothstep(.03,.16,lidAA));
   c*=1.-.82*band(keyhole,.023,lidAA);
   if(edge<.4 && halfWidth>=3.5 && halfWidth<=6.){
     float longitudinal=mod(st.y+sign(st.x)*7.24,28.6)-14.3;
     float drain=band(edge-.17,.13,aa.x)*band(longitudinal,.272,aa.y);
     float slot=band(edge-.17,.099,aa.x)*band((fract(longitudinal/.052)-.5)*.052,.014,aa.y);
     float seam=band(edge-.17,.011,aa.x);
     c=mix(c,c*(.6-.42*slot*(1.-seam))+.02,drain*micro);
   }
   float line=band(x,.063,aa.x);
   float stripe=band((fract(st.y/7.5)-.5)*7.5,1.55,aa.y)*line*step(4.,halfWidth);
   float margin=band(edge-.36,.053,aa.x)*step(3.,halfWidth);
   float paint=clamp(.79+wear*.35+grit*.28+min(0.,mineral.x*1.92),0.,1.);
   #ifdef STATION
   if((pos.x>45.&&pos.x<318.&&abs(pos.z+.046*pos.x-438.)<19.)||
      (pos.x>236.&&pos.x<266.&&pos.z>396.&&pos.z<416.)||
      (pos.x>319.&&pos.x<345.&&pos.z>305.&&pos.z<391.))paint=0.;
   #endif
   c+=vec3(.51,.49,.43)*max(margin*.68,stripe)*paint;
   c*=.62+.38*smoothstep(.0,.32,edge);
 }
 c=mix(c,light,smoothstep(165.,460.,dist));
 #ifdef SNOW
 float packed;
 if(road){
   // Traffic keeps two tracks clear in each lane and ploughs leave a bank.
   float wheel=1.-smoothstep(.16,.52,abs(abs(x-halfWidth*.5)-.78)+wear*.16);
   float bank=1.-smoothstep(.15,.95,edge+wear*.5);
   packed=max(.34*(1.-wheel)*(.75+.8*patches),.92*bank);
 }else if(pavement){
   // Feet and grit wear a path down the middle.
   float u=x-halfWidth;
   packed=mix(.88,.42,smoothstep(.3,.9,u)*(1.-smoothstep(1.4,2.2,u)))+.5*wear;
 }else if(marking||exposed)packed=.10;
 else if(tram)packed=.42*(1.-band(x-${tracks.tram.gauge / 2},.16,aa.x));
 else packed=.78*(1.-band(x-${tracks.railway.gauge / 2},.07,aa.x));
 packed*=mix(1.,road?.55:.8,smoothstep(120.,420.,dist));
 vec3 slush=daylight?vec3(.80,.82,.85)*(1.+.5*surface):vec3(.105,.14,.215)+c*1.18;
 c=mix(c,slush,clamp(packed,0.,1.)*snowPatch(pos.xz*.6));
 #endif
 #ifdef STATION
 c=shopLight(arcadeLight(c,pos.xz,grit),pos.xz,grit);
 #endif
 float exposure=daylight?exposureAt(cameraPosition-eyeVector,vec3(0.,1.,0.),1.):0.;
 if(daylight){c*=mix(vec3(.64,.73,.855),vec3(1.),exposure);groundSun(exposure);}
 if(roadFilm>0. && dist<160. && !railway){
   float pool=road?.16*(1.-smoothstep(.15,.74,edge))+.12*gloss:0.;
   float amount=road?1.:((marking||exposed)?.45:.64);
   damp(c,eyeVector,ripple,gloss,wear+.48*patches+.21*grit,pool,exposure,amount);
 }
 if(coachCount>0)c=roadResponse(c,eyeVector,ripple,gloss,exposure);
 gl_FragColor=atmosphere(lampSpill(c));
 }`,
  });
  const mesh = new T.Mesh(geometry, material);
  mesh.renderOrder = 1;
  mesh.position.copy(entry.ground.position);
  entry.group.add(mesh);
  clipSurvey(mesh, boxes, undefined, true);
  entry.street = mesh;
}
