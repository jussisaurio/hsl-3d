import { compactDevice } from "./device.js";
import { drawOrder } from "./domain/draw-order.js";
import { hallPlace, towardsHall } from "./domain/hall-door.js";
import { skipInWater } from "./mirror-cull.js";
import { hallLighting } from "./presentation/station-hall.js";
import { clusterReaches, shownFrom, widths } from "./broad-first.js";
import { sceneSize } from "./optics.js";
import { clipSurvey } from "./survey-view.js";
import {streetPhoto} from "./street-photo.js";
import { warmup } from "./presentation/warmup-state.js";
import { glazingUniforms, glazingGLSL } from "./pane-image.js";
import { stationHands, minerals, updateClock } from "./landmarks.js";
import { invalidateSun, sunUniforms, sunlightGLSL } from "./sunlight.js";
import * as T from "three";
import { daylight } from "./lighting.js";
import { waveTime } from "./sky-uniforms.js";
import { uploadSlot } from "./uploads.js";
import { below } from "./presentation/underground.js";
import { atmosphereGLSL } from "./look.js";
import { heightAt } from "./terrain.js";
import { layFloor } from "./floor-grid.js";
import { cardOnly, pictureOnly } from "./presentation/card-only.js";
import { makeSmaller } from "./presentation/smaller-pictures.js";

function distance(eye, anchor) {
  return Math.hypot(eye.x - anchor.x, eye.y - anchor.y, eye.z - anchor.z);
}

function platformSigns({ columns, rows, cells }) {
  const size = 128;
  const c = document.createElement("canvas");
  c.width = columns * size;
  c.height = rows * size;
  const g = c.getContext("2d");
  g.fillStyle = "#072453";
  g.fillRect(0, 0, c.width, c.height);
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = "bold 89px Arial";
  g.fillStyle = "#f1f8ff";
  for (const [ref, { column, row }] of cells)
    g.fillText(
      String(ref),
      size * (column + 0.5),
      size * (row + 0.5) + 6,
      109,
    );
  const plates = pictureOnly(new T.CanvasTexture(c));
  makeSmaller(plates);
  plates.anisotropy = 4;
  return plates;
}
function unpackSection({index,attributes,center,radius}) {
    const geometry = new T.BufferGeometry();
    for (const [name, {array,itemSize,normalized}] of Object.entries(attributes))
      geometry.setAttribute(name,new T.BufferAttribute(array,itemSize,normalized));
    if (index) geometry.setIndex(new T.BufferAttribute(index, 1));
    geometry.boundingSphere = new T.Sphere(new T.Vector3().fromArray(center),radius);
    cardOnly(geometry);
    return geometry;
}
// The start of the page links both kinds before the station is here.
export const emptyHall = () => ({
  granitePhoto: { value: null }, graniteReady: { value: false }, signs: { value: null },
  plateGrid: { value: new T.Vector2(1, 1) }, finishes: { value: new Float32Array(256) }, ribsOut: { value: 0 },
});
export function hallMaterial(translucent, own) {
  return new T.ShaderMaterial({
      uniforms: {
        daylight,
        ...sunUniforms,
        hands: stationHands,
        minerals,
        ...glazingUniforms,
        ...own,
      },
      transparent: translucent,
      depthWrite: !translucent,
      vertexShader: `
 uniform vec2 plateGrid;
 uniform vec4 finishes[64];
 attribute float surfaceId;
 varying vec2 plate;varying vec4 tint;varying vec3 N,P;
 void main(){vec4 pigment=finishes[int(surfaceId)];plate=pigment.w==6.?uv:pigment.w>10.5?uv*2.-1.:(uv+vec2(pigment.x,plateGrid.y-1.-pigment.y))/plateGrid; tint=pigment;P=position;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `
 uniform float ribsOut; uniform sampler2D signs,minerals,granitePhoto; uniform bool graniteReady; uniform vec4 hands; varying vec2 plate; uniform bool daylight; varying vec4 tint; varying vec3 N,P;
 ${atmosphereGLSL}
 ${glazingGLSL}
${sunlightGLSL}
${hallLighting}
 void main(){
 vec3 eye=cameraPosition-P;
 float sun=max(dot(N,sunVector),0.)*exposureAt(P,N,1.);
 vec3 c=tint.rgb*(daylight?skyTone+sun*sunTone:vec3(.35,.47,.72));
 vec3 view=normalize(eye);
 float detail=1.-smoothstep(42.,175.,length(eye));
 float u=dot(P.xz,vec2(.99854,-.05397));
 if(tint.a>5.5){
   vec2 local=mat2(.99854,.05397,-.05397,.99854)*(P.xz-vec2(140.5,395.5));
   float x=local.x+.24;
   vec2 plane=vec2(x+.68*local.y,P.y-.43*local.y);
   float grain=texture2D(minerals,plane/5.6).r-.5;
   float stain=texture2D(minerals,plane/87.).r-.5;
   float wash=texture2D(minerals,plane*vec2(.006,.00087)).r-.5;
   float ao=.74+.26*smoothstep(4.2,5.25,P.y);
   float shine=pow(max(0.,dot(N,normalize(view+sunVector))),28.)*sun;
   float uplight=exp(-abs(P.y-9.)*.125)*(.57+.43*pow(abs(cos(x*.65)),3.));
   if(tint.a>16.5){
     float strip=local.y*1.72;
     float aa=max(.001,fwidth(strip));
     float d=fract(strip+.5)-.5;
     float fold=1.-smoothstep(.008,.025+aa*.5,abs(d));
     float line=1.-smoothstep(.014,.047+aa*.5,abs(d-.036));
     float zinc=textureLod(minerals,vec2(.173,floor(strip+.5)/256.),0.).r;
     c*=.93+.13*zinc+stain*.14+grain*.115+(.32*fold-.31*line)*(1.-smoothstep(.14,.55,aa));
     c+=.31*shine;
   }else if(tint.a>14.5){
     // Colour from a single museum image. Sample inside the stone faces
     // so adjacent courses can change scale without baking duplicate seams.
     vec2 tangent=vec2(.05388,.998547);
     float pos=dot(vec2(194.27,361.61)-P.xz,tangent);
     float axis=abs(N.x)>.7?pos:dot(P.xz,vec2(.998547,-.05388));
     float row=P.y*2.;
     float bond=axis*1.35+.5*mod(floor(row),2.);
     vec2 tile=vec2(bond,row);
     vec2 width=max(vec2(.001),fwidth(vec2(axis*1.35,row)));
     vec2 edge=abs(fract(tile+.5)-.5);
     float seam=max(1.-smoothstep(.004,.012+width.x*.5,edge.x),1.-smoothstep(.004,.012+width.y*.5,edge.y));
     float r=textureLod(minerals,(floor(tile)+.5)/256.,0.).r;
     vec2 pixel=vec2(r>.5?826.:264.,37.+102.*floor(fract(r*7.)*7.))+vec2(106.,79.)*vec2(fract(bond),1.-fract(row));
     if(tint.a>15.5)pixel=vec2(600.+pos*209.,(7.205-P.y)*209.);
     // Extend the wooden panel and stiles below the photo crop.
     if(tint.a>15.5 && pixel.y>755.){
       float delta=pixel.y-755.;
       pixel.y=755.-(abs(pos)>.835?delta:min(26.,delta*.28));
     }
     vec2 at=vec2(pixel.x/1200.,1.-pixel.y/800.);
     vec2 slopes=tint.a>15.5?vec2(pos/1200.,P.y/800.)*209.:vec2(axis*.137,P.y*.2175);
     vec3 stone=graniteReady?textureGrad(granitePhoto,at,dFdx(slopes),dFdy(slopes)).rgb:vec3(.601,.529,.501);
     if(!graniteReady&&tint.a>15.5&&abs(pos)<.82&&P.y<6.05)stone=vec3(.39,.251,.139);
     if(tint.a>15.5){
       stone*=vec3(1.09,.93,.825);
       if(P.y>5.09&&P.y<5.55&&abs(pos)<1.04&&abs(N.x)<.075)
         stone=vec3(.194,.184,.174)*(1.+grain*.29);
       if(P.y<3.63)stone*=.7+.3*smoothstep(3.12,3.63,P.y);
       if(P.y<5.09&&abs(pos)<.59)stone*=vec3(1.,1.065,1.12);
     }else{
       stone=mix(vec3(.601,.529,.501),stone,detail)*tint.rgb*vec3(1.72,1.87,1.89);
       stone*=1.+grain*.14+stain*.13+.129*(r-.5)-.27*seam*(1.-smoothstep(.19,.62,max(width.x,width.y)));
     }
     float ambient=.83+.17*smoothstep(3.,4.7,P.y)+.11*N.y;
     float pool=exp(-.51*abs(P.y-5.3)-.74*abs(pos));
     vec3 night=vec3(.31,.36,.48)+vec3(.67,.394,.153)*(pool+uplight*.51);
     c=stone*ambient*(daylight?vec3(.82,.886,.98)+sun*vec3(.644,.54,.408):night)+shine*.057;
   }else if(tint.a>13.5){
     // Curved opaline panes set in a patinated cage. Latitude and
     // longitude derive from the uninterrupted sphere normal.
     vec3 n=normalize(N);
     float phase=atan(n.z,n.x)*1.909859;
     float height=acos(clamp(n.y,-1.,1.))*1.909859;
     vec2 grid=vec2(phase,height);
     vec2 dist=abs(fract(grid+.5)-.5);
     vec2 fw=max(vec2(.001),fwidth(grid));
     fw.x=min(fw.x,.19);
     vec2 metal=1.-smoothstep(.021-fw*.5,.037+fw*.5,dist);
     float cage=max(metal.x,metal.y);
     float rim=pow(1.-max(0.,dot(n,view)),2.);
     vec3 ray=reflect(-view,n);
     float gleam=pow(max(0.,dot(ray,sunVector)),72.);
     float seam=max(exp(-dist.x*13.),exp(-dist.y*13.));
     vec3 glass=daylight ? mix(vec3(.475,.499,.475),vec3(.92,.922,.845),smoothstep(-.86,.75,n.y)) + .11*sun + .35*gleam + rim*.16*horizonColor(ray)
       : vec3(1.,.817,.539)*(1.56-.55*rim-.28*seam);
     glass*=1.+grain*.045-.115*seam;
     vec3 rib=vec3(.112,.172,.158)*(.56+.58*sun+.28*n.y)+.075*rim;
     if(!daylight)rib+=vec3(.158,.088,.034);
     c=mix(glass,rib,cage);
   }else if(tint.a>12.5){
     // Octagonal lights in the oak doors, with a narrow polished brass lip.
     vec2 q=abs(plate);
     float edge=max(max(q.x,q.y),dot(q,vec2(.7071)));
     float blur=max(.01,.58*fwidth(edge));
     float rim=1.-smoothstep(.77-blur,.77+blur,edge);
     float pane=1.-smoothstep(.65-blur,.65+blur,edge);
     vec3 metal=vec3(.41,.288,.133)*(.85-.44*plate.y+.28*plate.x);
     float band=sin(x*14.+view.x*18.+.4*P.y);
     vec3 glass=daylight?vec3(.084,.131,.162)+.023*band:vec3(1.,.693,.34)*(.78+.18*band);
     c=mix(mix(c*(.81+.16*wash),metal,rim),glass,pane);
   }else if(tint.a>11.5){
     float streak=texture2D(minerals,plane*vec2(.26,.018)).r;
     c=c*(.83+.28*streak)+.16*shine;
     if(!daylight)c+=tint.rgb*vec3(.69,.411,.187);
   }else if(tint.a>10.5){
     vec2 dial=plate;
     float aa=max(.001,.5*length(fwidth(dial)));
     float r=length(dial);
     float marks=abs(sin(atan(dial.y,dial.x)*6.))*r/6.;
     float ink=(1.-smoothstep(.025-aa,.025+aa,marks))*smoothstep(.71-aa,.71+aa,r);
     float h=length(dial-hands.xy*clamp(dot(dial,hands.xy),-.15,.56));
     float m=length(dial-hands.zw*clamp(dot(dial,hands.zw),-.15,.84));
     ink=max(ink,1.-smoothstep(-aa,aa,min(h-.052,m-.037)));
     c=mix(daylight?vec3(.936,.912,.823):vec3(1.,.844,.536),vec3(.086,.092,.093),ink*(1.-smoothstep(.07,.31,aa)));
   }else if(tint.a>9.5){
     float runoff=texture2D(minerals,plane*vec2(.046,.0014)).r;
     c*=1.+grain*.18+stain*.14+wash*.38;
     if(local.y>6.16&&P.y<8.3)c*=.65+.74*runoff+.42*smoothstep(8.05,8.29,P.y);
     c+=vec3(.33,.32,.27)*shine;
     // Verdigris stays green under the warm street light.
     if(!daylight)c=c*vec3(1.05,.86,.62)+tint.rgb*vec3(.62,.5,.3)*uplight;
   }else if(tint.a>8.5){
     vec2 projected=vec2(x,P.y)-vec2(view.x-.054*view.z,view.y)*6./max(.28,dot(view,N));
     float hall=smoothstep(.047,.12,abs(fract(projected.x*.286)-.5));
     float window=cos(2.6*x)*.061+.94;
     vec3 reflected=reflect(-view,N);
     float sky=smoothstep(.08,.31,reflected.y);
     float sparkle=pow(max(0.,dot(reflected,sunVector)),43.);
     vec3 outside=mix(vec3(.172,.218,.273),vec3(.397,.525,.624),sky);
     outside=streetImage(outside,P,N,vec2(.004*sin(12.*x),.003*cos(7.*P.y)));
     float ribs=abs(fract(x*2.82486)-.5);
     float contact=1.-.41*smoothstep(.32,.5,ribs)*(1.-smoothstep(.16,.42,fwidth(ribs)));
     vec3 lit=daylight?outside*(.63+.26*hall)+.51*sparkle:vec3(1.,.632,.284)*(.36+.38*hall+.105*sin(projected.y*1.52));
     if(!daylight)lit+=outside*vec3(.135,.181,.235);
     vec2 cell=abs(fract(vec2(x/.354,(P.y-8.42)/.536))-.5);
     float bead=1.-smoothstep(.024,.024+min(.21,fwidth(cell.x)),abs(cell.x-.31));
     float rosette=1.-smoothstep(.074,.21,length(cell-vec2(.29,.26)));
     c=mix(lit*window*contact,vec3(.51,.416,.28),(.44*bead+.54*rosette)*detail);
   }else{
     float radius=length(vec2(x,max(0.,P.y-13.45)));
     vec2 grid=vec2(plane.x*.85,P.y*1.98);
     if(tint.a>7.5&&P.y>=13.45)grid=vec2(atan(P.y-13.45,x)*14.0056,(radius-6.34)*1.8868);
     vec2 stepSize=max(vec2(.001),fwidth(grid));
     if(tint.a<7.5)grid.x+=.5*mod(floor(grid.y),2.);
     vec2 dist=abs(fract(grid+.5)-.5);
     vec2 joints=1.-smoothstep(vec2(.003),.011+stepSize*.65,dist);
     float mortar=max(joints.x,joints.y)*(1.-smoothstep(.21,.82,max(stepSize.x,stepSize.y)));
     float randomStone=textureLod(minerals,(floor(grid)+.5)/256.,0.).r-.5;
     float variation=1.+grain*.28+stain*.105+wash*.121;
     if(tint.a>6.5)variation+=randomStone*.13-.145*mortar;
     if(tint.a>7.5){
       ao*=.66+.34*smoothstep(5.96,7.12,radius);
       ao*=1.-.37*smoothstep(8.94,9.54,radius);
       if(radius>9.52)ao*=.65+.53*(1.-smoothstep(.12,1.,fract((radius-9.52)/.239)));
     }
     if(tint.a<6.5){
       // Blend stone grain across all three planes of the carving.
       vec3 n=normalize(N),weights=n*n;
       vec3 sampleAt=P*.232;
       vec3 grains=vec3(texture2D(minerals,sampleAt.zy).r,texture2D(minerals,sampleAt.xz).r,texture2D(minerals,sampleAt.xy).r)-.5;
       variation=1.+dot(weights,grains)*.29+.073*stain;
       float course=(P.y-6.329)/.737;
       float w=max(.001,fwidth(course));
       if(P.y>6.7&&P.y<10.35)
         variation*=1.-.33*(1.-smoothstep(.006,.013+w,abs(fract(course+.5)-.5)))*(1.-smoothstep(.09,.3,w));
       float under=1.-smoothstep(-.75,.26,n.y);
       ao*=(.61+.39*smoothstep(4.38,4.99,local.y))*(1.-.29*under);
       if(P.y>10.45)ao*=1.-plate.x;
       if(plate.y>.5){
         float side=local.x<0.?local.x+15.05:local.x-14.5;
         float strand=atan(abs(side-sign(side)*1.3),local.y-4.7)*5.2;
         float lock=smoothstep(.0,.3,abs(fract(strand)-.5));
         ao*=mix(.58+.42*lock,.86,smoothstep(.2,.7,fwidth(strand)));
       }
       vec3 fromLamp=vec3(abs(abs(x)-15.05)-1.3,P.y-11.85,local.y-5.96);
       ao*=.52+.48*smoothstep(.64,1.14,length(fromLamp));
       c*=.93+.18*n.y;
     }
     vec3 bounce=vec3(.083,.064,.043)*max(0.,-N.y);
     c=(c+bounce+shine*.091)*ao*variation;
     if(!daylight){
       vec2 lamp=vec2(abs(abs(x)-15.05)-1.3,P.y-11.85);
       float glow=exp(-1.22*length(vec3(lamp,local.y-5.96)));
       if(tint.a<6.5){
         float group=local.x<0.?-15.05:14.5;
         float offset=local.x-group;
         vec3 ray=vec3(sign(offset)*1.255-offset,11.85-P.y,5.96-local.y);
         vec3 n=normalize(N);
         n.xz=mat2(.99854,.05397,-.05397,.99854)*n.xz;
         float received=clamp(.19+.81*dot(normalize(ray),n),.035,1.);
         glow=1.38*received*exp(-1.42*length(ray))*variation;
         uplight*=ao*(.68-.45*n.y);
       }
       c+=tint.rgb*vec3(.95,.567,.264)*uplight*variation+vec3(1.,.64,.32)*glow;
     }
   }
 }else if(tint.a>4.5){

 c=texture2D(signs,plate).rgb*(daylight?.94:1.04);
 }else if(tint.a>2.5){
 vec2 slab=vec2(u,dot(P.xz,vec2(.05397,.99854)));
 float grid=tint.a>3.5?11.:1.26;
 vec2 wearUV=vec2(slab.x+.45*slab.y,slab.y+P.y);
 float weather=texture2D(minerals,wearUV/4.4).r-.5;
 float patchValue=texture2D(minerals,wearUV/43.).r-.5;
 float slabTone=textureLod(minerals,(floor(slab*1.26)+.5)/256.,0.).r-.5;
 c*=1.+detail*(.21*weather+.148*patchValue+.105*slabTone);
 vec2 f=slab*grid;
 vec2 w=max(fwidth(f),vec2(.001));
 vec2 joint=1.-smoothstep(vec2(0.),w*.7+.014,abs(fract(f+.5)-.5));
 c*=1.-.23*max(joint.x,joint.y)*(1.-smoothstep(.26,.8,max(w.x,w.y)));
 if(!daylight){
 float pool=abs(mod(P.z+65.,32.)-16.);
 c+=vec3(.29,.187,.08)*exp(-pool*pool*.023);
 }
 vec2 hall=westHallPosition(P.xz);
 float cover=westHallCover(hall);
 if(cover>0.){
   c=mix(c,c*(daylight?.59:.77)+vec3(.212,.157,.102)*westHallLight(hall),cover);
 }
 }else if(tint.a>1.5){
   // Project the distant hall behind the glazing and reflect the plaza in front.
   vec2 slope=vec2(dot(view.xz,vec2(N.z,-N.x)),view.y)/max(.21,dot(view,N));
   float tangent=dot(P.xz,vec2(N.z,-N.x));
   // Intersect the refracted sight line with the hall, floor or ceiling.
   vec2 front=vec2(tangent,P.y);
   float ceilingDistance=(14.7-P.y)/max(.001,-slope.y);
   float floorDistance=(P.y-4.)/max(.001,slope.y);
   float depth=clamp(min(ceilingDistance,floorDistance),0.,10.);
   vec2 hall=front-slope*depth;
   float column=smoothstep(.04,.09,abs(fract(hall.x*.25)-.5));
   float grain=.5+.5*cos(hall.x*1.7+sin(hall.x*.8));
   float wainscot=.53+.47*smoothstep(7.7,7.81,hall.y);
   float light=(.49+.18*grain)*mix(.26,1.,column)*wainscot;
   float trims=abs(fract((hall.y-4.)*.52)-.5);
   light*=.73+.27*smoothstep(.023,.055,trims);
   if(depth<10.){
     vec2 grid=abs(fract(vec2(hall.x,depth)*vec2(.24,.36))-.5);
     float beam=smoothstep(.42,.48,max(grid.x,grid.y));
     float lamp=exp(-dot(grid,grid)*17.);
     light=ceilingDistance<floorDistance?.42+.52*lamp-.23*beam:.27+.22*lamp;
   }
   vec2 nearHall=front-slope*3.1;
   float pier=abs(fract(nearHall.x*.168)-.5);
   float halo=length(vec2(pier*5.95,nearHall.y-9.37));
   float bulb=1.-smoothstep(.15,.295,halo);
   float cable=(1.-smoothstep(.002,.009,pier))*step(9.37,nearHall.y);
   if(depth>3.1){
     light*=1.-.84*cable;
     light+=.61*exp(-halo*1.16)+1.2*bulb;
   }
   float pane=sin(floor(tangent*1.35)*123.41+floor(P.y*.79)*5.3);
   light*=.93+.055*pane;
   float fresnel=pow(1.-clamp(dot(N,view),0.,1.),4.);
   vec2 city=vec2(tangent,P.y)+vec2(-slope.x,slope.y)*19.;
   float blocks=smoothstep(.25,.33,abs(fract(city.x*.28)-.5))*smoothstep(.2,.3,abs(fract(city.y*.32)-.5));
   float sky=smoothstep(14.,15.,city.y+sin(city.x*.5)*2.);
   vec3 outside=mix(vec3(.17,.247,.302)+blocks*.109,vec3(.56,.71,.83),sky);
   vec2 warp=vec2(.008*pane,.004*sin(9.*tangent+.6*P.y));
   outside=streetImage(daylight?outside:outside*.22,P,N,warp);
   vec3 tintGlass=outside*vec3(.82,.94,.997);
   c=daylight?mix(tint.rgb*light,tintGlass,.62+.35*fresnel):vec3(1.,.705,.412)*light*(1.-.7*fresnel)+tintGlass*(.31+.46*fresnel);
   c=mix(daylight?vec3(.178,.26,.28):vec3(.55,.303,.132),c,detail);
 }else if(tint.a>.5)c=daylight?vec3(.92,.916,.8):tint.rgb*1.35;
 else{
   float spec=pow(max(0.,dot(N,normalize(view+sunVector))),35.);
   c+=spec*sun*.28;
   if(!daylight)c+=tint.rgb*vec3(.69,.351,.135)*exp(-abs(P.y-6.)*.46);
   if(P.z>380.&&P.z<389.&&P.x>157.&&tint.r>.4){
     vec2 stone=vec2(u*.83,P.y*1.78);
     stone.x+=mod(floor(stone.y),2.)*.5;
     vec2 seam=abs(fract(stone)-.5);
     c*=1.-detail*.19*smoothstep(.46,.5,max(seam.x,seam.y));
   }
 }
 ${translucent ? "c+=horizonColor(normalize(eye))*.24+pow(max(0.,dot(N,normalize(normalize(eye)+sunVector))),42.)*.52;c*=1.-.1*ribsOut;" : ""}
 #ifdef SNOW
 if(P.y>6.5)c=snowCap(c,eye);
 #endif
 gl_FragColor=vec4(airlight(eye,c),${translucent ? ".43" : "1."});}`,
    });
}
// Whose platforms people walk on. A block may take the place of another.
let standing;
export function concourse(entry, tracks, sections, extras) {
  standing = entry;
  const signs = platformSigns(extras.signs);
  const plateGrid = new T.Vector2(extras.signs.columns, extras.signs.rows);
  const details = [], sorted = [];
  // The ribs of 21 cm under the glass roof darken it, also where they are too thin to be drawn.
  const ribsOut = { value: 0 }, ribs = widths.indexOf(.25) + 1;
  let ends, hall, bringing, lens;
  entry.concourse = [];
  // The hall behind the front comes when somebody is near. Its doors and its
  // window stay shut until then.
  const bring = (load, renderer, camera, scene, take, again) => load().then((make) => warmup.follow(async () => {
    if (entry.retired) return;
    const made = await make();
    await warmup.rehearsed(made.group.children);
    if (entry.retired) return made.release();
    made.update(camera.position, 0);
    await unveil(renderer, entry.group, made.group);
    if (entry.retired) return made.release();
    take(made);
    made.open();
  })).catch((error) => {
    console.warn("Station interior unavailable", error);
    setTimeout(again, 20000);
  });
  const bringHall = (...view) => bring(() => import("./great-hall.js").then(({ greatHall }) => () => greatHall(...view)), ...view, (made) => { hall = made; }, () => { bringing = false; });
  // The way down to the metro, for whoever comes near its entrances.
  let way, digging = false;
  const bringWay = (...view) => bring(() => import("./metro-way.js").then(({ metroWay }) => () => metroWay(...view)), ...view, (made) => { way = made; }, () => { digging = false; });
  entry.updateConcourse = (eye, renderer, camera, scene) => {
    seenFrom = eye;
    const focal = .5 * sceneSize(renderer).height * camera.projectionMatrix.elements[5];
    // Parts of 12 cm and less go where they are far, though the eye may stand among others.
    // The ribs go all at once, for the glass answers for them.
    if (Math.abs(focal / lens - 1) > .02 || !lens) {
      lens = focal;
      for (const mesh of sorted) clusterReaches(mesh.reaches, mesh.userData.ends, focal, .12);
    }
    for (const mesh of sorted) {
      const { center, radius } = mesh.geometry.boundingSphere;
      mesh.userData.shown = shownFrom(mesh.userData.ends, distance(eye, center) - radius, focal);
    }
    ribsOut.value = +(sorted[0].userData.shown < sorted[0].userData.ends[ribs]);
    if (ends) ends.visible = eye.distanceToSquared(ends.geometry.boundingSphere.center) < 900 ** 2;
    for (const { mesh, detail } of details)
      mesh.visible = distance(eye, detail) < detail.visibleWithin && !(hall && mesh.userData.shut);
    if (entry.nearStairs && distance(eye, hallPlace) < 420) entry.nearStairs();
    if (!bringing && towardsHall(eye, 320, compactDevice())) { bringing = true; bringHall(renderer, camera, scene); }
    if (hall) {
      const range = distance(eye, hallPlace), lit = !compactDevice() || hall.lit(range, performance.now());
      if (hall.group.visible = lit && range < 420) hall.update(eye);
    }
    // Nothing of it shows from farther than the steps of the entrances do.
    if (!digging && entry.sham && towardsHall(eye, 230, compactDevice())) { digging = true; bringWay(renderer, camera, scene); }
    if (way) {
      const near = way.group.visible = distance(eye, hallPlace) < 260;
      for (const mesh of entry.sham) mesh.visible = !near;
      if (near) way.update(eye, waveTime.value); else if (below.place) way.away();
    }
  };
  let seenFrom;
  entry.visited = () => !!below.place || !!seenFrom && distance(seenFrom, hallPlace) < 110;
  entry.releaseConcourse = () => {
    hall?.release();
    way?.release();
    if (standing === entry) layFloor("platforms");
    signs.dispose();
    for (const item of details) item.texture?.dispose();
  };
  for (const section of sections) {
    const { translucent, detail, role } = section;
    const granitePhoto = { value: null }, graniteReady = { value: false };
    const geometry = unpackSection(section);
    const mat = hallMaterial(translucent, {
      ribsOut, granitePhoto, graniteReady, signs: { value: signs }, plateGrid: { value: plateGrid }, finishes: { value: section.palette },
    });
    const mesh = new T.Mesh(geometry, mat);
    mesh.userData.shut = role === "shut";
    if (translucent) mesh.renderOrder = drawOrder.stationRoof;
    if (section.floor) layFloor("platforms", section.floor);
    entry.concourse.push(mesh);
    mesh.userData.tick = updateClock;
    let before = updateClock;
    if (detail) {
      const item = { mesh, detail };
      details.push(item);
      const { photo } = detail;
      if (photo) before = (renderer, scene, camera) => {
        updateClock();
        if (item.texture || distance(camera.position, photo) > photo.within) return;
        item.texture = streetPhoto(photo.url, true, texture => {
          granitePhoto.value = texture;
          graniteReady.value = true;
        });
      };
    }
    if (!translucent) {
      mesh.layers.enable(1);
      skipInWater(mesh);
      mesh.userData.ends = section.ends;
      mesh.userData.shown = Infinity;
      mesh.reaches = new Float32Array(section.boxes.length / 6).fill(Infinity);
      sorted.push(mesh);
      // The sun sees all of it, for its map stays when the eye comes nearer.
      const prepare = before;
      clipSurvey(mesh, section.boxes, (renderer, scene, camera) => {
        prepare(renderer, scene, camera);
        geometry.setDrawRange(0, camera.isOrthographicCamera ? Infinity : mesh.userData.shown);
      }, true);
    }
    entry.group.add(mesh);
  }
  // Buffers and metro entrances are a pixel or two from the opening view. Their code
  // comes beside the first tile, and the camera waits for both.
  const add = (again) => import("./concourse-details.js").then(({ trackEnds, mountEntries }) => warmup.follow(() => {
    if (entry.retired) return;
    // A second attempt after a failure finds them there.
    if (!ends) {
      ends = trackEnds(tracks, entry.ground.material.uniforms.grain, unpackSection(extras.ends));
      entry.concourse.push(ends);
      skipInWater(ends);
      entry.group.add(ends);
    }
    mountEntries(entry, heightAt, extras.entries, unpackSection);
    invalidateSun();
  })).catch((error) => {
    console.warn("Station entrances unavailable", error);
    if (!entry.retired) setTimeout(again, 20000, again);
  });
  add(add);
}
// One part appears at a time, wherever the eye looks, and the next one when the
// pipelines of the last are built.
async function unveil(renderer, scene, group) {
  const parts = group.children.map((mesh) => [mesh, mesh.frustumCulled]), frame = () => new Promise(requestAnimationFrame);
  for (const [mesh] of parts) mesh.visible = false;
  scene.add(group);
  for (const [mesh, culled] of parts) {
    mesh.visible = true;
    mesh.frustumCulled = false;
    await uploadSlot();
    await frame();
    for (let i = 0; i < 60 && !(renderer.settled?.() ?? true); i++) await frame();
    mesh.frustumCulled = culled;
  }
}
