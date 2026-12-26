import { tileSize } from "./domain/grid.js";
import { drawOrder } from "./domain/draw-order.js";
import { printLayout, usePrints } from "./retail-print.js";
import { readWindows } from "./window-records.js";
import { assetFetch as fetch } from "./asset-url.js";
import { frontageFor, westHall } from "./domain/survey-sites.js";
import { openingType, needsHardware } from "./domain/openings.js";
import {excludeOfficeWindows} from "./west-hall.js";
import { roomVariation } from "./night-room.js";
import {
  glazingUniforms,
  glazingGLSL,
  setGlass,
  roomPlanes,
} from "./glazing.js";
import * as T from "three";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { uploadSlot } from "./uploads.js";

// All the panes from one municipal block share a draw. Recess the glass
// behind a projecting perimeter and use a deeper, weathered sill.
function windowSection() {
  const xyz = [],
    kind = [],
    index = [];
  for (const [x, y, z, part] of [
    [0.5, 0.5, 0.049, 0],
    [0.5, 0.5, 0.118, 1],
    [0.458, 0.469, 0.118, 1],
    [0.458, 0.469, 0.048, 2],
  ]) {
    for (const [i, j] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      xyz.push(i * x, j * y, z);
      kind.push(part);
    }
  }
  for (let step = 0; step < 3; step++)
    for (let i = 0; i < 4; i++) {
      const j = step * 4 + i,
        k = step * 4 + ((i + 1) % 4);
      index.push(j, k, k + 4, j, k + 4, j + 4);
    }
  const first = xyz.length / 3;
  for (const [i, j] of [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ]) {
    xyz.push(0.458 * i, 0.469 * j, 0.048);
    kind.push(3);
  }
  index.push(first, first + 1, first + 2, first, first + 2, first + 3);
  // A soft contact shadow extends onto the plaster below the sill.
  const base = xyz.length / 3;
  for (const [i, j] of [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ]) {
    xyz.push(0.69 * i, 0.5 * j - 0.16, 0.031);
    kind.push(4);
  }
  index.unshift(base, base + 1, base + 2, base, base + 2, base + 3);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute("part", new T.Float32BufferAttribute(kind, 1));
  g.setIndex(index);
  return g;
}
const section = windowSection();
const vertexShader = `
 uniform bool daylight;
 attribute float part;
 varying vec2 uvLocal;
 varying vec3 eye;
 varying float surface;
 flat varying vec2 extent,normalXZ;
 flat varying vec4 variation;
 flat varying float beam;
 ${atmosphereGLSL}
 ${sunlightGLSL}
 void main(){
   vec3 center=instanceMatrix[3].xyz;
   normalXZ=instanceMatrix[2].xz;
   vec3 n=vec3(normalXZ.x,0.,normalXZ.y);
   if(distance(cameraPosition,center)>106.||dot(n,cameraPosition-center)<.3){
     gl_Position=vec4(2.,2.,2.,1.);return;
   }
   // An offset in the variation channel flags reviewed retail bays.
   vec3 profile=position;
   if(instanceColor.y>1.){
     if(abs(profile.x)==.458)profile.x=sign(profile.x)*(.5-.033/length(instanceMatrix[0].xz));
     if(abs(profile.y)==.469)profile.y=sign(profile.y)*(.5-.048/instanceMatrix[1].y);
     if(part==1.)profile.z+=.048;
   }
   extent=vec2(length(instanceMatrix[0].xz),instanceMatrix[1].y);
   // Reserve a metric apron on each side for the cast shadow, including
   // narrow openings where a percentage of the pane would clip it.
   if(part==4.)profile.xy=sign(position.xy)*(.5+vec2(.23,position.y<0.?.34:.07)/extent);
   vec4 p=instanceMatrix*vec4(profile,1.);
   if(part==1.&&position.y<-.49)p.xyz+=n*.084;
   eye=cameraPosition-p.xyz;
   surface=part;
   uvLocal=profile.xy;
   variation=vec4(instanceColor.xy,fract(instanceColor.z),floor(instanceColor.z));
   // Retail uses positive sheet numbers. For other windows the plane
   // distance groups the same paint finish across floors and page seams.
   if(daylight&&instanceColor.y<1.)
     variation.w=-.5-.5*sin(dot(center.xz,normalXZ)*.37);
   beam=exposureAt(center+n*.16,n,1.)*max(0.,dot(n,sunVector));
   gl_Position=projectionMatrix*viewMatrix*p;
 }`;
const fragmentShader = `
 uniform sampler2D horizon,prints;
 uniform vec2 origin;
 uniform bool daylight;
 varying vec2 uvLocal;
 varying vec3 eye;
 varying float surface;
 flat varying vec2 extent,normalXZ;
 flat varying vec4 variation;
 flat varying float beam;
 ${atmosphereGLSL}
 ${glazingGLSL}
 float strip(float x,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(x));}
 void main(){
   float d=length(eye);
   float fade=1.-smoothstep(66.,104.,d);
   vec3 n=vec3(normalXZ.x,0.,normalXZ.y);
   vec3 tangent=vec3(n.z,0.,-n.x);
   vec3 v=normalize(eye);
   vec3 ray=vec3(-dot(tangent,v),-v.y,max(.03,dot(v,n)));
   vec3 plaster=mix(vec3(.27,.235,.19),vec3(.69,.655,.566),variation.y);
   vec3 paint=plaster*(daylight?vec3(.73,.77,.83)+beam*vec3(.45,.39,.29):vec3(.30,.34,.47));
   bool shop=variation.y>1.;
   bool signPane=variation.y>2.&&variation.y<3.;
   bool door=variation.y>3.&&variation.y<4.;
   if(daylight&&!shop){
     float finish=smoothstep(.03,.52,-variation.w*.78+variation.y*.22);
     vec3 enamel=mix(vec3(.32,.273,.225),vec3(.90,.874,.805),finish);
     paint=enamel*(vec3(.75,.79,.82)+beam*vec3(.38,.31,.23));
   }
   if(shop)paint=vec3(.21,.236,.253)*(daylight?.93+beam*.65:.62);
   if(signPane)paint=daylight?vec3(.69,.66,.54):vec3(.33,.31,.215);
   vec3 col=paint;
   float opacity=.91;
   if(surface>3.5){
     vec2 outside=(abs(uvLocal)-.5)*extent;
     vec2 offset=uvLocal*extent;
     vec2 footprint=fwidth(offset);
     if(max(outside.x,outside.y)<0.)discard;
     float below=max(0.,(-uvLocal.y-.5)*extent.y);
     float reach=min(.14,extent.y*.15);
     float side=1.-smoothstep(.0,.11,max(0.,outside.x));
     float sill=(1.-smoothstep(.01,reach,below))*side*step(.5,-uvLocal.y);
     float recess=1.-smoothstep(.0,.06,length(max(outside,vec2(0.))));
     col=vec3(.034,.031,.028);
     opacity=.26*recess+.23*sill;
     if(daylight&&beam>.0){
       // Trace toward the sun in the wall plane. Test the box swept by
       // the casing, then the deeper projecting sill at the bottom.
       vec2 slope=vec2(dot(tangent,sunVector),sunVector.y)/max(.18,dot(n,sunVector));
       vec2 halfSize=extent*.5;
       vec2 projected=clamp(slope*(shop?.135:.087),vec2(-.18,0.),vec2(.18,.26));
       vec2 delta=abs(offset+.5*projected)-halfSize-.5*abs(projected);
       // The two diagonal edges of the swept rectangle clip its corners.
       vec2 across=normalize(vec2(projected.y,-projected.x));
       float bevel=abs(dot(offset,across))-dot(halfSize,abs(across));
       float soft=clamp(.65*(footprint.x+footprint.y),.013,.044);
       float shade=1.-smoothstep(-soft,soft,max(bevel,max(delta.x,delta.y)));
       float lip=min(.28,slope.y*(shop?.22:.17));
       float skew=clamp(below*slope.x/max(slope.y,.001),-.16,.16);
       float ledge=(1.-smoothstep(lip-soft,lip+soft,below))*step(.5,-uvLocal.y)
         *(1.-smoothstep(-soft,soft,abs(offset.x+skew)-halfSize.x));
       opacity+=.52*beam*max(shade,ledge)*(1.-opacity);
     }
   }else if(surface<2.5){
     col*=1.-.52*abs(surface-1.);
     vec2 edge=(.5-abs(uvLocal))*extent;
     float trim=min(edge.x,edge.y);
     float width=max(.002,fwidth(trim)*.6);
     col*=1.02+.26*strip(trim-.012,.006,width)-.38*strip(trim-.024,.004,width);
     if(uvLocal.y<-.469)col*=1.24;
     if(!shop&&daylight){
       // A stepped glazing bead follows the inner edge. The sill below
       // the sash is folded metal with a bright lip and a dark drip line.
       vec2 bead=edge-extent*vec2(.042,.031);
       float inset=-min(bead.x,bead.y);
       float sharp=1.-smoothstep(.01,.04,width);
       float ledge=step(uvLocal.y,-.469);
       float joint=strip(inset-.009,.004,width);
       float glint=strip(inset-.016,.004,width);
       col*=1.+sharp*(.29*glint-.45*joint);
       vec3 metal=vec3(.52,.56,.58)*(.85+.46*beam);
       metal*=1.+sharp*(.41*strip(edge.y-.009,.007,width)-.53*strip(edge.y-.019,.004,width));
       col=mix(col,metal,ledge*.88);
     }
   }else{
     // Trace from the pane to the first interior wall, ceiling or floor.
     vec2 local=uvLocal*extent;
     vec2 box=vec2(max(1.7,extent.x*.8),max(1.61,extent.y*.69));
     vec2 t=(box-sign(ray.xy)*local)/max(abs(ray.xy),vec2(.0001));
     float back=(3.6+variation.z*1.65)/ray.z;
     float hit=min(back,min(t.x,t.y));
     vec3 q=vec3(local,0.)+ray*hit;
     float ceiling=step(t.y,min(back,t.x))*step(0.,q.y);
     float lit=smoothstep(.56,.735,variation.x);
     vec3 light=mix(vec3(1.,.616,.305),vec3(.98,.877,.691),smoothstep(.38,.93,variation.z));
     float wall=.66+.16*step(back,min(t.x,t.y))+.21*ceiling;
     float corner=min(box.x-abs(q.x),box.y-abs(q.y));
     if(hit==t.y)corner=min(box.x-abs(q.x),back*ray.z-q.z);
     if(hit==t.x)corner=min(box.y-abs(q.y),back*ray.z-q.z);
     wall*=.64+.36*smoothstep(0.,.42,corner);
     float fixture=ceiling*strip(q.x,.56,.05)*strip(q.z-2.27,.14,.045);
     vec3 room=daylight?vec3(.125,.129,.135)*wall:mix(vec3(.093,.116,.176),light*(.315+.56*variation.y),lit)*wall+fixture*lit*light*.49;
     // Sheer curtains sit 18 cm behind the pane. Their edge moves
     // relative to the frame when the observer passes the window.
     vec2 behind=(local+.18*ray.xy/ray.z)/extent;
     float folds=.79+.21*sin(behind.x*61.+variation.z*18.);
     float curtain=smoothstep(.25+.15*variation.z,.34+.14*variation.z,abs(behind.x));
     room=mix(room,(daylight?vec3(.23,.223,.201):mix(vec3(.127,.14,.181),light*.82,lit))*folds,curtain);
     // Some offices have a lowered blind. Filter the slat pitch as
     // the pane recedes and soften the line at its lower rail.
     float closed=smoothstep(.68,.75,variation.z);
     float edge=.19-.34*variation.y;
     float blind=closed*smoothstep(edge-.008,edge+.008,behind.y);
     float line=behind.y*extent.y/.052;
     float slat=.83+.16*cos(line*6.283)*(1.-smoothstep(.15,.55,fwidth(line)));
     vec3 fabric=daylight?vec3(.387,.399,.387):mix(vec3(.146,.159,.178),light*.74,lit);
     room=mix(room,fabric*slat,blind);
     if(shop){
       // A continuous display behind adjacent panes. Project onto two
       // depths so the light rails move relative to the stock and mullions.
       vec2 p=vec2(dot(tangent,cameraPosition-eye),local.y);
       vec2 display=p+1.24*ray.xy/ray.z;
       vec2 cell=display*vec2(4.,2.65);
       vec2 fw=fwidth(cell);
       float detail=1.-smoothstep(.24,.75,max(fw.x,fw.y));
       float seed=fract(sin(dot(floor(cell),vec2(7.43,45.66)))*4136.);
       float goods=step(.12,fract(cell.x))*step(fract(cell.y),.52+.39*seed);
       float shelf=strip(fract(cell.y+.5)-.5,.052,max(.003,fw.y*.6));
       vec3 item=mix(vec3(.57,.24,.14),vec3(.24,.46,.39),seed);
       item=mix(item,vec3(.82,.71,.44),step(.74,seed));
       vec3 rack=mix(vec3(.11,.12,.12),item,goods*.7);
       rack=mix(rack,vec3(.49,.43,.33),shelf);
       float bay=1.-smoothstep(.88,.96,abs(fract(display.x*.174)*2.-1.));
       float stock=bay*(1.-smoothstep(.08,.14,display.y))*smoothstep(-1.22,-1.13,display.y);
       vec2 lightPos=p+3.1*ray.xy/ray.z;
       float rail=strip(lightPos.y-.92,.043,max(.004,fwidth(lightPos.y)*.5));
       float spot=1.-smoothstep(.38,.43,abs(fract(lightPos.x*.28)-.5));
       room=mix(vec3(.082,.098,.107),mix(vec3(.26,.22,.18),rack,detail),stock);
       room*=daylight?.56:1.28;
       float table=strip(display.y+.34,.047,max(.004,fwidth(display.y)*.5));
       float post=strip(fract(display.x*.55)-.5,.025,max(.002,fwidth(display.x)*.33));
       float counter=max(table,post*step(display.y,-.34));
       if(variation.y>3.){
         room=vec3(.124,.15,.156)+vec3(.11,.076,.044)*smoothstep(.85,1.,abs(sin(lightPos.x*.82)));
         if(!door)room+=vec3(.39,.27,.15)*counter;
       }
       room+=mix(vec3(1.,.73,.42),vec3(.89,.94,1.),variation.x)*spot*rail*(daylight?.48:.98);
     }
     // A lightbox is just behind the glass. Hanging prints are deeper,
     // so a passer-by sees their edges travel behind the mullions.
     bool printed=variation.w>.5&&textureSize(prints,0).x>1;
     if(printed){
       vec2 size=signPane?extent:vec2(1.08,.90);
       vec2 at=(local+ray.xy/ray.z*(signPane?.026:.19))/size;
       vec2 fw=max(vec2(.001),fwidth(at));
       float edge=max(abs(at.x),abs(at.y));
       float aa=max(fw.x,fw.y)*.55;
       float tile=variation.w-1.;
       vec2 cell=vec2(mod(tile,4.),floor(tile*.25));
       vec2 uv=(cell+.5+clamp(at,vec2(-.485),vec2(.485))*vec2(1.,-1.))*vec2(.25,.5);
       vec3 ink=textureLod(prints,uv,clamp(log2(max(fw.x*384.,fw.y*320.)),0.,3.)).rgb;
       ink*=daylight?.84+.16*beam:signPane?.82:.61;
       if(signPane)room=ink*(.76+.24*smoothstep(0.,.065,.49-edge));
       else{
         float wire=strip(abs(at.x)-.38,.003,fw.x)*step(.5,at.y);
         room*=1.-.7*wire;
         vec3 paper=mix(ink,vec3(.76,.72,.64),smoothstep(.465-aa,.465+aa,edge));
         room=mix(room,paper,1.-smoothstep(.5-aa,.5+aa,edge));
       }
     }
     vec3 reflected=reflect(-v,n);
     vec3 pos=cameraPosition-eye;
     vec3 opposite=pos+reflected*(32./max(.3,ray.z));
     float skyline=textureLod(horizon,(opposite.xz-origin)/${tileSize}.,0.).r*255.;
     float sky=smoothstep(-3.,4.,opposite.y-skyline);
     vec2 uv=vec2(dot(tangent,opposite),opposite.y)/vec2(23.,20.);
     // The house across the street: four storeys of windows in pale render.
     vec2 bays=abs(fract(uv*vec2(7.,6.))-.5),soft=.5*fwidth(uv)*vec2(7.,6.)+.02;
     vec2 dark=1.-smoothstep(vec2(.21,.27)-soft,vec2(.21,.27)+soft,bays);
     vec3 buildings=mix(vec3(.62,.56,.47),vec3(.16,.20,.24),dark.x*dark.y);
     vec3 reflection=mix(buildings*(daylight?.69:.18),horizonColor(reflected),sky);
     reflection=streetImage(reflection,pos,n,.013*(variation.xz-.5));
     float fresnel=pow(1.-ray.z,4.);
     col=mix(room,reflection,(daylight?.36:.105)+.47*fresnel);
     // Intersect the view segment from the glass to the face of the sash
     // with each divider. The swept interval is its visible side. Use
     // separate pixel footprints so steep views don't erase the transom.
     vec2 aa=max(vec2(.002),.61*fwidth(local));
     float relief=1.-smoothstep(27.,58.,d);
     vec2 shift=ray.xy/ray.z*(shop?.062:.046)*relief;
     vec2 front=local-shift;
     vec2 mid=local-.5*shift;
     vec2 radius=.5*abs(shift);
     float barY=extent.y*(shop?.31:.20);
     float rail=shop?.019:.025;
     float face=strip(front.y-barY,rail,aa.y);
     float body=strip(mid.y-barY,rail+radius.y,aa.y);
     float seal=strip(local.y-barY,rail+.011,aa.y);
     if(!shop&&extent.x>1.){
       float pitch=extent.x*.24;
       float center=extent.x>1.82?clamp(floor(mid.x/pitch+.5),-1.,1.)*pitch:0.;
       // A typical two-metre opening has three lights, wider bays four.
       if(extent.x>1.82&&extent.x<2.36)center=(mid.x<0.?-1.:1.)*extent.x*.157;
       float width=abs(center)>.0?.021:.026;
       face=max(face,strip(front.x-center,width,aa.x));
       body=max(body,strip(mid.x-center,width+radius.x,aa.x));
       seal=max(seal,strip(local.x-center,width+.012,aa.x));
     }
     vec2 surround=(.5-abs(uvLocal))*extent-(shop?vec2(.033,.048):vec2(.042,.031)*extent);
     col*=.60+.40*smoothstep(0.,.068,min(surround.x,surround.y));
     col*=1.-.56*seal;
     col=mix(col,paint*.42,body);
     col=mix(col,paint*(.93+.26*strip(front.y-barY-rail+.004,.004,aa.y)*relief),face);
     if(door){
       float mark=strip(local.y+.03,.038,max(.003,.61*fwidth(local.y)));
       col=mix(col,vec3(.85,.89,.87),.63*mark);
     }
     if(signPane)col=printed?mix(room,reflection,.135+.48*fresnel)
       :reflection*(daylight?.74:.2)+vec3(.17,.18,.16);
     // Reflection and interior are already composited above. Transmitting
     // the survey again leaves a second set of mullions behind the glass.
     opacity=signPane?(printed?.987:.19):shop?(daylight?.87:.93):.973;
     if(!signPane)opacity=mix(opacity,.98,max(face,body));
   }
   gl_FragColor=vec4(airlight(eye,col),opacity*fade);
 }`;

// Retain the program between districts even after the last pane is evicted.
// The template never enters the scene or owns a district's textures.
let template;
export function windowTemplate() {
  if (!template) {
    template = new T.InstancedMesh(section, new T.ShaderMaterial({
      vertexShader, fragmentShader, transparent: true, depthWrite: false,
    }), 1);
    template.setColorAt(0, new T.Color());
  }
  return template;
}
export function windows(data, uniforms, eye) {
  const mat = new T.ShaderMaterial({
    uniforms: {
      daylight,
      ...sunUniforms,
      ...glazingUniforms,
      prints: {value:null},
      horizon: uniforms.horizon,
      origin: uniforms.origin,
    },
    transparent: true,
    depthWrite: false,
    vertexShader,
    fragmentShader,
  });
  const panes = new T.InstancedMesh(section, mat, data.length / 8);
  panes.name = "Recessed windows";
  // Glass is backed by opaque masonry. Draw it before blended wires
  // and foliage so those foreground layers stay continuous.
  panes.renderOrder = drawOrder.windows;
  panes.userData.layout = printLayout(data);
  fillWindows(panes, data, eye);
  return panes;
}

// A district page can span several blocks. Keep only a 145 m disk on
// the GPU, with 39 m of travel outside the shader's 106 m draw radius.
function fillWindows(panes, data, eye) {
  let count = 0;
  let printed = false;
  const visible = eye ? new Float32Array(data.length) : data;
  const matrix = new T.Matrix4(),
    c = new T.Color();
  for (let i = 0; i < data.length; i += 8) {
    const [, x, y, z, nx, nz, w, h] = data.subarray(i, i + 8);
    if (eye && (x - eye.x) ** 2 + (z - eye.z) ** 2 > 145 * 145) continue;
    if (eye) visible.set(data.subarray(i, i + 8), count * 8);
    matrix.set(nz * w, 0, nx, x, 0, h, 0, y, -nx * w, 0, nz, z, 0, 0, 0, 1);
    panes.setMatrixAt(count, matrix);
    c.fromArray(roomVariation(x, y, z));
    if (data[i] < 0) {
      // Low bits of the complemented group encode display, sign, door or lobby.
      const type = openingType(data[i]);
      c.g += 1 + type;
      const tile = panes.userData.layout?.[i/8];
      if (tile) {
        printed = true;
        c.b = tile + Math.min(.99999, c.b);
      }
      c.r = Math.abs(Math.sin(Math.round((nx*x+nz*z)*2)*7.31));
    }
    panes.setColorAt(count++, c);
  }
  if (printed && !panes.userData.prints) {
    usePrints(panes.material);
    panes.userData.prints = true;
  }
  panes.count = count;
  panes.visible = count > 0;
  panes.boundingSphere = null;
  for (const attr of [panes.instanceMatrix, panes.instanceColor]) {
    if (!attr || !count) continue;
    attr.clearUpdateRanges();
    attr.addUpdateRange(0, count * attr.itemSize);
    attr.needsUpdate = true;
  }
  setGlass(panes, roomPlanes(visible.subarray(0, count * 8)));
  if (eye) panes.userData.center = { x: eye.x, z: eye.z };
}
export function disposeWindows(mesh) {
  const job = mesh.userData.windowJob;
  if (!job) return;
  job.controller.abort();
  if (job.doors) {
    job.doors.removeFromParent();
    job.doors.dispose();
    job.doors.geometry.dispose();
    job.doors.material.dispose();
  }
  if (job.front) {
    job.front.removeFromParent();
    job.front.geometry.dispose();
    job.front.material.dispose();
  }
  if (job.panes) {
    setGlass(job.panes, null);
    job.panes.removeFromParent();
    job.panes.material.dispose();
    job.panes.dispose();
  }
  delete mesh.userData.windowJob;
}
// Records are eight floats with the position at offset one.
function keepWindows(records, keep) {
  let next = 0;
  for (let i = 0; i < records.length; i += 8) {
    if (!keep(records[i + 1], records[i + 3])) continue;
    if (i !== next) records.copyWithin(next, i, i + 8);
    next += 8;
  }
  return records.subarray(0, next);
}
export function updateWindows(mesh, distance, eye) {
  if (distance > 131) {
    disposeWindows(mesh);
    return;
  }
  const existing = mesh.userData.windowJob;
  if (existing) {
    const center = existing.panes?.userData.center;
    if (
      eye &&
      center &&
      (eye.x - center.x) ** 2 + (eye.z - center.z) ** 2 > 30 * 30
    )
      fillWindows(existing.panes, existing.data, eye);
    return;
  }
  if (distance > 98) return;
  const job = (mesh.userData.windowJob = { controller: new AbortController() });
  const signal = job.controller.signal;
  const uniforms = (
    Array.isArray(mesh.material) ? mesh.material[0] : mesh.material
  ).uniforms;
  fetch("/city/openings/" + mesh.name + ".bin", {
    signal: AbortSignal.any([signal, AbortSignal.timeout(12000)]),
  })
    .then((r) => {
      if (!r.ok) throw Error(r.status);
      return r.arrayBuffer();
    })
    .then(async (bytes) => {
      if (!bytes.byteLength || signal.aborted) return;
      await uploadSlot();
      if (signal.aborted) return;
      job.data = readWindows(bytes);
      const front = frontageFor(mesh.name);
      if (mesh.name === westHall.page) job.data = excludeOfficeWindows(job.data, 1);
      // A page can cover several houses. A modelled front keeps its own wall.
      if (mesh.userData.keep) job.data = keepWindows(job.data, mesh.userData.keep);
      job.panes = windows(job.data, uniforms, eye);
      mesh.add(job.panes);
      if (uniforms.grain && needsHardware(job.data, front)) {
        // Keep the market canopy independent if the hardware chunk fails.
        import("./doorway.js").then(({ doorwayDetails }) => {
          if (signal.aborted) return;
          job.doors = doorwayDetails(mesh.name, job.data, uniforms.grain);
          if (job.doors) mesh.add(job.doors);
        }).catch(e => {
          if (!signal.aborted) console.warn("Door details unavailable", e);
        });
      }
      if (front?.market) {
        const { marketFront } = await import("./market-front.js");
        if (signal.aborted) return;
        job.front = marketFront();
        mesh.add(job.front);
      }
    })
    .catch((e) => {
      if (!signal.aborted) console.warn("Window details unavailable", e);
    });
}
