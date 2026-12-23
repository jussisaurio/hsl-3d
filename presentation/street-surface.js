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
import { spanDeclarations, spanWater } from "../island-spans.js";
import { pavingGLSL, layerGLSL, metresGLSL, wetLampGLSL, dryLampGLSL } from "../paving.js";
import { coachGLSL } from "../road-light.js";
import { groundToneGLSL } from "./ground-tone.js";
import { cover, tones } from "../domain/paving-layers.js";
import { tileVertex, unpackSphere } from "./tile-vertex.js";

const streetVertex = tileVertex({
  declarations: "attribute vec3 lane; flat varying float kind, halfWidth;",
  uv: "lane.xy",
  attributes: `
    kind=floor(lane.z/${typeUnit}.);
    halfWidth=(lane.z-kind*${typeUnit}.)/${metresToMm}.;`,
});

const tone = (k) => "vec3(" + tones[k].map((v) => v.toFixed(3)) + ")";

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
 uniform sampler2D base,duskBase,dayMap;
 uniform sampler2D grain;
 ${spanDeclarations}
 ${pavingGLSL}
 ${wetLampGLSL}
 ${dryLampGLSL}
 ${coachGLSL}
 ${groundToneGLSL}
 #ifdef STATION
 ${hallLighting}
 #endif
 float band(float offset, float radius, float footprint){
   float w=max(.001,footprint);
   return clamp((radius+.5*w-abs(offset))/w,0.,min(1.,2.*radius/w));
 }
 float hash(float n){return fract(sin(n*12.9898)*43758.5453);}
 // Pavement seen from above, by distance from the kerb face. Granite kerb,
 // concrete slabs, then a course of setts against the ground behind.
 vec3 pavementAt(float u,float t,vec2 dx,vec2 dy,vec2 aa,vec3 light,mat2 frame,out vec2 slope){
   bool curb=u<.28,course=u>1.6;
   float n=curb?${layerGLSL("asphalt")}:course?${layerGLSL("rows")}:${layerGLSL("slabs")};
   vec2 unit=vec2(curb?1.1:2.4);
   vec3 m=detail(n,unit.x,curb?.05:course?.18:.5,vec2(curb?u:u-.29,t),dx,dy,reachOf(dx,dy));
   float tone=aa.y>.6?0.:textureLod(grain,(vec2(curb?.5:floor((u-.29)/.6),floor(t/(curb?1.2:.6)))+.5)/256.,0.).r-.5;
   vec3 tint=curb?vec3(.59,.588,.585):course?vec3(.515,.507,.50):vec3(.54,.545,.545);
   vec3 c=(daylight?tint*(.5+dot(light,vec3(.3,.59,.11))):light*tint*2./(1.+.5*dot(light,vec3(.3,.59,.11))))*(1.+(curb?.75:1.25)*m.x+.16*tone*(1.-smoothstep(.1,.6,aa.y)));
   slope=m.yz*(curb?.45:1.);
   // The arris is rounded; joints separate the kerb stones and the courses.
   slope.x-=.55*band(u-.012,.014,aa.x);
   c*=1.-(curb?.5:.0)*band((fract(t/1.2)-.5)*1.2,.006,aa.y);
   c*=1.-.5*band(u-.285,.008,aa.x)-.4*band(u-1.6,.006,aa.x)-.4*band(u-1.93,.02,aa.x);
   if(daylight)c*=1.+.8*dot(slope,frame*sunVector.xz);
   return c;
 }
 void main(){
 if(dist>470.||min(pos.x,pos.z)<0.||max(pos.x,pos.z)>${size}.)discard;
 ${spanWater(true)}
 vec2 lightUV=vec2(pos.x,${size}.-pos.z)/${size}.;
 bool sunBase=daylight==(dayMix>.5);
 vec3 light=daylight?vec3(.5):sunBase?texture2D(base,lightUV).rgb:texture2D(duskBase,lightUV).rgb;
 bool road=kind==${strip.road}.;
 bool mouth=kind==${strip.junction}.;
 bool tactile=kind==${strip.tactile}.;
 bool pavement=kind==${strip.pavement}.;
 bool exposed=kind==${strip.exposedTram}.;
 bool tram=kind==${strip.tram}.||exposed;
 bool terminal=kind==${strip.terminal}.;
 bool railway=terminal||kind==${strip.railway}.;
 bool marking=kind==${strip.zebra}.||kind==${strip.line}.||kind==${strip.hatch}.||
            kind==${strip.border}.||kind==${strip.speed30}.;
 // What the strip comes to once its details are smaller than a pixel. The
 // terrain draws the same colours, so the strips can end unnoticed.
 vec3 plain=pavement||tactile?${tone(cover.slabs)}:tram?${tone(cover.rows)}:railway?${tone(cover.ballast)}:${tone(cover.yard)};
 // Under the lamps a carriageway is as bright as the night map says.
 plain=daylight?plain*vec3(.91,.922,.932):pavement||tactile||railway?groundNight(light,plain):light;
 if(!daylight&&(pavement||tactile||exposed))light=groundNight(light,vec3(.55));
 float x=abs(st.x),edge=halfWidth-x;
 float lum=dot(light,vec3(.3,.59,.11));
 vec2 aa=fwidth(st);
 vec2 laneDx=dFdx(st),laneDy=dFdy(st);
 vec2 mapDx=dFdx(pos.xz),mapDy=dFdy(pos.xz);
 // One slow and one fine octave carry stains; the materials do the rest.
 float patches=texture2D(grain,pos.xz/240.).r-.5;
 float reach=reachOf(mapDx,mapDy),foot=max(length(mapDx),length(mapDy));
 float wear=foot<1.?textureGrad(grain,pos.xz/56.,mapDx/56.,mapDy/56.).r-.5:0.;
 float grit=wear;
 float micro=1.-smoothstep(60.,150.,dist);
 sunCoarse=foot>sunParams.y;
 float shade=daylight&&sunParams.z<1.?clamp((texture2D(dayMap,lightUV).a-.4)/.6,0.,1.):1.;
 float exposure=daylight?exposureAt(cameraPosition-eyeVector,vec3(0.,1.,0.),shade):0.;
 float settle=max(smoothstep(.12,.5,foot),smoothstep(300.,460.,dist));
 float raking=.25+.75*exposure;
 // World directions of the two lane axes.
 float det=laneDx.x*laneDy.y-laneDy.x*laneDx.y;
 vec2 along=mapDy*laneDx.x-mapDx*laneDy.x;
 along*=sign(det)/max(length(along),.0000001);
 vec2 across=vec2(-along.y,along.x);
 mat2 frame=mat2(across.x,along.x,across.y,along.y);
 float polish=max(0.,dot(normalize(eyeVector),reflect(-sunVector,vec3(0.,1.,0.))));
 float lowSun=daylight?pow(polish,24.)*exposure:0.;
 vec2 ripple=vec2(wear,patches)*.05;
 float gloss=.21,pores=.08*wear+.95*patches;
 vec3 c;
 // Asphalt stays fixed in the world across joins and tile boundaries.
 vec3 mineral=vec3(0.);
 if(marking||road||mouth||tram||tactile)
   mineral=detail(${layerGLSL("asphalt")},${metresGLSL("asphalt")},.05,pos.xz,mapDx,mapDy,reach);
 vec3 tar=daylight?vec3(.395,.402,.412)*(.42+1.12*lum):vec3(.079,.092,.112)+light*vec3(.40,.36,.30);
 tar*=1.+.14*patches+.06*wear+1.25*mineral.x+(daylight?.8*raking*dot(mineral.yz,sunVector.xz):0.);
 // The road is the reference plane. A pavement stands rise above it, so a
 // view ray meets the kerb face or the flags before it reaches the plane.
 float v=-edge,rise=0.,lift=0.;
 bool kerbs=(road||pavement)&&halfWidth>=3.5&&halfWidth<=6.;
 vec2 shift=vec2(0.);
 if(kerbs&&dist<130.){
   rise=.125*(1.-smoothstep(70.,130.,dist));
   shift=vec2(sign(st.x)*dot(eyeVector.xz,across),dot(eyeVector.xz,along))/max(eyeVector.y,.05);
   shift*=min(1.,.62/max(rise*abs(shift.x),.0001));
   lift=v+rise*shift.x;
 }else lift=v;
 // Too far for any of it. Lane dashes are added below.
 float dash=0.;
 if(settle>=1.&&!marking)c=plain;
 else if(marking){
   float coverage=band(fract(st.x+.5)-.5,.25,aa.x);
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
   // Thermoplastic wears off the high stones first and flakes in patches.
   float lost=smoothstep(.05,.13,mineral.x*.9+wear*.22+patches*.55-.05)*.75*micro+(1.-micro)*.2;
   vec3 binder=yellow?vec3(.88,.66,.25):vec3(.86,.86,.835);
   float bead=daylight?(.5+.92*lum)*(1.+.12*lowSun):.24+.62*light.r;
   ripple=mineral.yz*.5;
   gloss=.6;
   float fade=1.-smoothstep(360.,470.,dist);
   tar=mix(tar,plain,settle);
   c=mix(tar,binder*bead*(1.+.35*mineral.x),coverage*fade*(1.-lost));
 }else if(tactile){
   // Flush granite where the kerb drops, then studs at a six centimetre pitch.
   float u=x-halfWidth;
   vec2 cell=(fract(vec2(u-.36,st.y)/.06)-.5)*.06;
   float r=length(cell),fine=1.-smoothstep(.012,.05,max(aa.x,aa.y));
   float studs=step(.36,u)*step(u,.96)*step(abs(st.y),(halfWidth>=5.?2.08:1.6)-.12);
   float dome=(1.-smoothstep(.014,.019,r))*fine;
   vec2 local=cell/.017*dome*studs;
   ripple=(across*sign(st.x)*local.x+along*local.y)*.6+mineral.yz*.3;
   vec3 flags=daylight?vec3(.66,.645,.60)*(.5+lum):light*1.35;
   vec3 stone=daylight?vec3(.58,.565,.55)*(.5+lum):light*1.15;
   c=mix(stone,flags*(1.+.10*dome-.09*(1.-dome)*fine),studs);
   c*=1.+.7*mineral.x+(daylight?raking*.55*dot(ripple,sunVector.xz):-.2*ripple.y);
   c*=1.-.42*(band(u-.35,.006,aa.x)+band(u-.965,.006,aa.x)+studs*band((fract(st.y/.3+.5)-.5)*.3,.004,aa.y));
   c=mix(tar,c,smoothstep(-.02,.0,u));
   c*=1.-.30*exp(-26.*max(0.,-u))*step(u,0.);
 }else if(kerbs&&lift>0.&&(pavement||rise>0.)){
   vec2 local;
   vec2 q=vec2(lift,st.y+rise*shift.y);
   float hand=sign(st.x);
   vec2 flip=vec2(hand,1.);
   c=pavementAt(q.x,q.y,laneDx*flip,laneDy*flip,aa,pavement?light:light*1.15,mat2(flip.x,0.,0.,flip.y)*frame,local);
   ripple=across*hand*local.x+along*local.y;
   float stain=smoothstep(.1,.42,patches+.5*wear);
   c*=1.+.20*patches-.10*stain;
 }else if(kerbs&&v>0.){
   // The upright face, from its rounded top down to the gutter.
   float h=clamp(-v/min(-.001,shift.x),0.,rise)/max(rise,.001);
   float t=st.y+h*rise*shift.y;
   float facing=max(0.,dot(-across*sign(st.x),sunVector.xz));
   vec3 stone=vec3(.60,.585,.57)*(.5+lum*1.05);
   c=stone*(daylight?.50+.62*facing*raking:.10+.6*lum)*(1.+1.2*wear+.4*patches);
   c*=(.55+.45*smoothstep(.0,.45,h))*(1.+.45*smoothstep(.80,1.,h));
   c*=1.-.5*band((fract(t/1.2)-.5)*1.2,.006,aa.y);
 }else if(pavement){
   // Beyond the relief range the strip is flat.
   vec2 local;
   c=pavementAt(max(0.,v),st.y,laneDx,laneDy,aa,light,frame,local);
 }else if(tram||railway){
   // Embedded tram rails and ballasted railway ties. Distances in metres.
   float gauge=tram?${tracks.tram.gauge / 2}:${tracks.railway.gauge / 2};
   float u=x-gauge;
   if(tram){
     // Embedded grooved rail. An asymmetric flange channel faces the
     // centreline of each track. Preserve its coverage in distant views.
     // Keep the flange channel and polished rail head open through paint.
     if(exposed && (abs(u+.013)>.105||dist>330.))discard;
     // Setts between and beside the rails, courses across the track.
     vec3 stones=detail(${layerGLSL("rows")},${metresGLSL("rows")},.18,st,laneDx,laneDy,reach);
     vec3 granite=daylight?vec3(.47,.455,.44)*(.45+1.05*lum):vec3(.105,.112,.126)+light*vec3(.36,.32,.27);
     ripple=across*stones.y+along*stones.z;
     c=granite*(1.+1.3*stones.x+.24*patches+(daylight?.85*raking*dot(ripple,sunVector.xz):-.3*ripple.y));
     c=mix(c,tar,smoothstep(.79,.83,x));
     float scale=daylight?1.:.53;
     // Bitumen seals the rail to the paving.
     c=mix(c,vec3(.085,.08,.077)*scale,.88*band(u+.008,.088,aa.x));
     // The groove is open to a few centimetres and holds dirt.
     c*=1.-.86*band(u+.030,.021,aa.x);
     float head=band(u-.034,.031,aa.x);
     vec3 view=normalize(eyeVector);
     float graze=pow(1.-view.y,3.);
     vec3 sky=daylight?mix(vec3(.50,.53,.57),vec3(.80,.86,.93),graze):vec3(.13,.16,.21)+light*.55;
     float streaks=1.+.22*wear+.10*sin(u*620.)*(1.-smoothstep(.001,.004,aa.x));
     gloss=mix(.24,1.,head);
     ripple=mix(ripple,ripple*.1,head);
     c=mix(c,sky*streaks*(.62+.38*raking)+vec3(.9,.82,.68)*lowSun*.6,head);
     // The check lip beyond the groove carries rust and a worn edge.
     c=mix(c,vec3(.31,.262,.215)*scale*(1.+wear),band(u+.060,.011,aa.x));
     c+=vec3(.20)*scale*band(u-.005,.004,aa.x);
   }else{
     float scale=daylight?1.:.47;
     float y=(fract(st.y/.62)-.5)*.62;
     // Crushed stone, stained concrete ties and oxide around the chairs.
     vec3 stones=detail(${layerGLSL("gravel")},3.1,.16,pos.xz,mapDx,mapDy,reach);
     float sleeper=band(y,.105,aa.y);
     c=light*.24+vec3(.215,.20,.185)*scale;
     c*=1.+1.9*stones.x+.36*patches+(daylight?1.1*raking*dot(stones.yz,sunVector.xz):0.);
     ripple=stones.yz;
     c*=1.-.22*band(y+.032,.163,aa.y)*band(x,1.31,aa.x);
     float tie=sleeper*band(x,1.29,aa.x);
     vec3 concrete=(vec3(.415,.39,.353)+patches*.14+wear*.12)*(1.+.5*stones.x)*scale;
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
   if(mouth)edge=9.;
   // Every stretch was laid on its own day and has its own tone. A few are
   // due for repair and show their piece of the crack and trench map.
   float run=st.y+halfWidth*11.,stretch=floor(run/33.),own=hash(stretch+halfWidth);
   float seam=band(fract(run/33.)*33.-.02,.018,aa.y);
   c=tar*(mouth?1.:.97+.06*own);
   float worn=step(.76,hash(stretch*1.7+halfWidth*3.))*smoothstep(0.,.3,.5-abs(fract(run/33.)-.5));
   if(worn>0.&&reach<.07){
     vec3 slow=material(${layerGLSL("wear")},vec2(st.x*(own>.5?1.:-1.),run)/${metresGLSL("wear")}+vec2(own*7.,own*3.),
       laneDx/${metresGLSL("wear")},laneDy/${metresGLSL("wear")});
     float trench=slow.z/1.7;
     float crack=clamp(-slow.x*1.3-.03,0.,.3);
     c*=1.-worn*(.09*trench+crack);
     pores+=.4*crack*worn;
   }
   if(road)c*=1.-.15*seam;
   ripple=mineral.yz;
   // Tyres polish two bands in each lane. Oil and rubber darken the middle.
   float rut=abs(x-halfWidth*.5);
   float track=mouth?0.:(1.-smoothstep(.10,.46,abs(rut-.78)+wear*.14))*step(3.,halfWidth);
   float drip=mouth?0.:(1.-smoothstep(.05,.42,rut+wear*.2))*step(3.,halfWidth);
   gloss=.21+.44*track;
   c*=1.+.11*track-.09*drip;
   vec3 face=normalize(vec3(mineral.y,1.,mineral.z));
   float sparkle=pow(max(0.,dot(normalize(eyeVector),reflect(-sunVector,face))),26.)*exposure;
   c+=vec3(.24,.23,.197)*mix(lowSun,daylight?sparkle:0.,micro)*(.28+track*.44+grit*.18);
   if(road){
     // The lane joint opens first. Grit and leaves settle by the kerb.
     float joint=band(x-halfWidth*.5+.92+.03*wear,.011,aa.x);
     c*=1.-.20*joint*smoothstep(-.12,.2,patches+own-.5);
     float silt=1.-smoothstep(.02,.42,edge+wear*.5);
     c=mix(c,daylight?vec3(.40,.375,.33)*(.4+lum):c*1.05,.42*silt);
     float drift=(1.-smoothstep(.1,.9,edge-patches*.8))*micro;
     if(drift>.02){
       // The fallen leaves use the same map at a quarter of the scale.
       vec2 unit=vec2(${(9.6 / 4).toFixed(1)});
       float leaf=material(${layerGLSL("wear")},vec2(st.x,run)/unit+own,laneDx/unit,laneDy/unit).y/1.9;
       leaf*=step(.45-.5*drift,fract(patches*7.+own));
       vec3 brown=mix(vec3(.30,.20,.10),vec3(.46,.35,.15),fract(own*9.+patches*11.));
       c=mix(c,brown*(daylight?.5+lum:.22+light.r),clamp(leaf*drift*1.5,0.,.85));
     }
     // Utility fittings are illustrative. Offset them from one another
     // along each street instead of mirroring hardware across both lanes.
     if(micro>0.){
       float span=39.7+halfWidth*.78;
       float sectionID=floor((st.y+3.1)/span);
       float hand=1.-2.*mod(sectionID+floor(halfWidth),2.);
       vec2 lid=vec2(st.x-hand*halfWidth*.68,mod(st.y+3.1,span)-span*.5);
       float cover=length(lid),lidAA=max(aa.x,aa.y);
       // A square of newer asphalt, the seat ring, then the cast lid.
       vec2 cut=abs(lid)-.56;
       c*=1.-.13*step(max(cut.x,cut.y),0.)-.4*band(max(cut.x,cut.y),.012,lidAA);
       float cap=band(cover,.335,lidAA);
       vec2 diamond=fract(mat2(.707,.707,-.707,.707)*lid*15.)-.5;
       float tread=band(min(abs(diamond.x),abs(diamond.y)),.11,lidAA*15.);
       vec3 iron=daylight?vec3(.235,.225,.215)*(.5+lum):tar*.72;
       iron*=1.+.75*tread*step(cover,.25)+.5*band(cover-.318,.014,lidAA)-.8*band(cover-.297,.008,lidAA);
       iron*=1.+1.6*lowSun;
       c=mix(c,iron,cap);
       c*=1.-.8*band(length(vec2(abs(lid.x)-.19,lid.y)),.02,lidAA)*cap;
       if(edge<.45 && halfWidth>=3.5 && halfWidth<=6.){
         float longitudinal=mod(st.y+sign(st.x)*7.24,28.6)-14.3;
         float drain=band(edge-.22,.17,aa.x)*band(longitudinal,.29,aa.y);
         float slot=band(edge-.22,.13,aa.x)*band((fract(longitudinal/.058)-.5)*.058,.016,aa.y);
         float frameLine=max(1.-band(edge-.22,.15,aa.x),1.-band(longitudinal,.27,aa.y));
         c=mix(c,(daylight?vec3(.25,.24,.23)*(.5+lum):tar*.75)*(1.+.35*frameLine)*(1.-.88*slot),drain*micro);
       }
     }
     dash=band((fract(st.y/7.5)-.5)*7.5,1.55,aa.y)*band(x,.063,aa.x)*step(4.,halfWidth);
     float paint=1.-.75*smoothstep(.05,.13,mineral.x*.9+wear*.22+patches*.55-.05)*micro;
     #ifdef STATION
     if((pos.x>45.&&pos.x<318.&&abs(pos.z+.046*pos.x-438.)<19.)||
        (pos.x>236.&&pos.x<266.&&pos.z>396.&&pos.z<416.)||
        (pos.x>319.&&pos.x<345.&&pos.z>305.&&pos.z<391.))paint=0.;
     #endif
     dash*=paint*.92;
     // Contact shade under the kerb.
     if(kerbs)c*=1.-.42*exp(-max(edge,0.)*13.);
     else c*=.7+.3*smoothstep(0.,.32,edge);
   }
 }
 // Each part has faded to its average by now. Settle on the plain colour.
 if(!marking)c=mix(c,plain,settle);
 if(dash>0.)c=mix(c,vec3(.86,.86,.835)*(daylight?.5+.92*lum:.24+.62*light.r),dash);
 #ifdef SNOW
 c=snowStreet(c,kind,st,halfWidth,cameraPosition-eyeVector,eyeVector,patches,wear);
 #endif
 #ifdef STATION
 c=shopLight(arcadeLight(c,pos.xz,grit),pos.xz,grit);
 #endif
 if(daylight){c*=mix(vec3(.64,.73,.855),vec3(1.),exposure);groundSun(exposure);}
 if(roadFilm>0. && dist<160. && !railway){
   float pool=road||mouth?.20*(1.-smoothstep(.15,.9,edge))+.12*gloss:.05;
   float amount=road||mouth?1.:marking?.6:.85;
   float skin=damp(c,eyeVector,ripple,gloss,pores,pool,exposure,amount);
   if(!daylight&&skin>.01){
     vec3 lamps=sunBase?wetLamps(base,eyeVector,ripple):wetLamps(duskBase,eyeVector,ripple);
     c+=lamps*skin;
   }
 }
 if(!daylight&&roadFilm<=0.&&dist<110.&&!railway)
   c+=(sunBase?dryLamps(base,eyeVector,mineral):dryLamps(duskBase,eyeVector,mineral))*(pavement?.3:1.)*(1.-smoothstep(70.,110.,dist));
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
