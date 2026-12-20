import { tileSize, stationTile } from "./domain/grid.js";
import {facadeGLSL} from "./facade-shader.js";
import { prepareAtlas } from "./aerial-atlas.js";
import { clipSurvey } from "./survey-view.js";
import { groundGLSL, stagePhoto } from "./ortho.js";
import { assetFetch as fetch } from "./asset-url.js";
import {streetPhoto} from "./street-photo.js";
import {westOfficesGLSL} from "./west-hall.js";
import { jettyArch,jettyGLSL } from "./jetty.js";
import { churchGLSL, churchCrown, churchRotation, centre as churchCentre } from "./island-church.js";
import { terminalFrame } from "./terminal-frame.js";
import { westTerminalGLSL } from "./west-terminal.js";
import {roofSurveyGLSL,roofSurveyUniforms} from "./roof-survey.js";
import { updateNightWindows, disposeNightWindows } from "./night-windows.js";
import {lampGLSL,lampUniforms} from "./street-irradiance.js";
import { stationGrill } from "./grilli.js";
import { frontage } from "./pohjoisesplanadi.js";
import { palaceFacade } from "./palace.js";
import { decodeMap } from "./decode-map.js";
import { kaivokatu } from "./roofs.js";
import { retainZoom, uploadSlot } from "./uploads.js";
import { updateCityDetail, disposeCityDetail } from "./city-detail.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import * as T from "three";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";

// Municipal meshes contain daylight photography. Use local contrast against
// coarser mip levels to locate glazing, keeping actual mullions and openings.
const vertexShader = `
varying vec3 world;
#ifdef DETAIL_FLAT
flat varying vec3 faceNormal;
#else
varying vec3 faceNormal;
#endif
varying vec2 st;
void main(){
 world=position;faceNormal=normal;
 st=uv;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
const fragmentShader = `
uniform float roofLimit;
uniform sampler2D photo,horizon,facades,copperRoof,grain;
${facadeGLSL}
${groundGLSL}
uniform vec2 origin;
uniform bool daylight;
varying vec3 world;
#ifdef DETAIL_FLAT
flat varying vec3 faceNormal;
#else
varying vec3 faceNormal;
#endif
varying vec2 st;
${atmosphereGLSL}
${sunlightGLSL}
${lampGLSL}
${roofSurveyGLSL}
${westTerminalGLSL}
${churchGLSL}
${jettyGLSL}
#ifdef WEST_OFFICES
${westOfficesGLSL}
#endif
void main(){
 vec3 eye=cameraPosition-world;
 vec3 n=normalize(faceNormal)*(gl_FrontFacing?1.:-1.);
 vec3 view=normalize(eye);
 // All triangles in this draw lie below roofLimit. Above this altitude
 // the pane, grain, microcontrast and roof-detail weights are exactly zero.
 #ifdef AERIAL_ATLAS
 const bool farAtlas=true;
 #else
 bool farAtlas=cameraPosition.y>roofLimit+626.;
 #endif
 vec3 albedo=texture2D(photo,st).rgb;
 float luma=dot(albedo,vec3(.26,.65,.09));
 float vertical=1.-smoothstep(.15,.55,abs(n.y));
 vec2 coord=(world.xz-origin+1.6*n.xz)/${tileSize}.;
 float blocker=textureLod(horizon,coord,0.).r*255.;
 float openSky=smoothstep(-1.5,2.,world.y+2.-blocker);
 // Back-facing surfaces cannot receive direct sun. Skip all four depth taps.
 float sun=max(dot(n,sunVector),0.);
 if(sun>0.)sun*=.04+.96*exposureAt(world,n,openSky);
 float ambient=1.-.19*smoothstep(0.,18.,blocker-world.y);
 // Tiles without imagery use a single constant UV for every vertex.
 vec2 footprint=fwidth(st);
 bool fitted=st.x<-.5;
 bool placeholder=fitted||max(footprint.x,footprint.y)<.0000005;
 vec2 plane=vec2(dot(world.xz,normalize(vec2(-n.z,n.x)+.00001)),world.y);
 vec2 tile=plane/vec2(13.68,3.25);
 float code=floor(-st.x-1.5);
 float style=mod(code,64.);
 float finish=st.x< -2.?mod(style,9.)+(floor(style/9.)+.5)/7.:
   mod(floor(abs(st.x)*2048.+.5),4.)+.5;
 if(fitted){
   // Share the street axis across shallow bay projections. Tiny normal
   // changes otherwise shift the pattern by metres far from the origin.
   float angle=floor(atan(-n.x,n.z)/.39269908+.5)*.39269908;
   tile.x=dot(world.xz,vec2(cos(angle),sin(angle)))/13.68;
   tile.y=clamp(st.y,.001,.999)*(st.x< -2.?floor(code/64.):4.);
 }
 vec2 dx=dFdx(tile)*vec2(1.,.25),dy=dFdy(tile)*vec2(1.,.25);
 vec2 gx=dFdx(world.xz),gy=dFdy(world.xz);
 float lamp=0.;
 if(placeholder){
   float seed=mod(floor(finish),4.);
   vec4 face=vec4(0.);
   if(vertical>0.)face=elevation(tile,finish,dx,dy);
   lamp=face.a*vertical;
   vec3 facade=face.rgb;
   vec3 roofing=mix(vec3(.37,.39,.395),vec3(.32,.425,.416),seed*.25);
   vec2 uv=(world.xz-origin)/${tileSize}.;
   vec4 ortho=vec4(0.);
   if(n.y>.15)ortho=groundImage(vec2(uv.x,1.-uv.y),gx*vec2(1.,-1.)/${tileSize}.,gy*vec2(1.,-1.)/${tileSize}.);
   roofing=mix(roofing,ortho.rgb*1.08+.03,ortho.a*.92*smoothstep(.15,.55,n.y));
   albedo=mix(roofing,facade,vertical);
   luma=dot(albedo,vec3(.26,.65,.09));
 }
 // The city survey contains baked afternoon shadows. Rebalance the
 // darker exposures before the current sun and street lights are applied.
 float mean=0.,opening=0.,nearWall=0.,paneMask=0.,closeRange=0.;
 if(farAtlas){
   if(!placeholder){
     if(vertical>0.){
       float lum=dot(textureLod(photo,st,3.8).rgb,vec3(.26,.65,.09));
       float shade=1.-smoothstep(.162,.44,lum);
       albedo*=mix(vec3(1.),vec3(1.76,1.57,1.33),shade*vertical);
     }
     albedo=max(vec3(.02),albedo);
   }
   if(!daylight)mean=dot(texture2D(photo,st,1.5).rgb,vec3(.26,.65,.09));
 }else{
 vec3 filtered=texture2D(photo,st,1.5).rgb;
 vec3 block=textureLod(photo,st,3.8).rgb;
 mean=dot(filtered,vec3(.26,.65,.09));
 float baseLum=dot(block,vec3(.26,.65,.09));
 float inShade=1.-smoothstep(.162,.44,baseLum);
 closeRange=1.-smoothstep(230.,540.,length(eye));
 // Compare the brightness within a pane with a larger neighbourhood
 // in metres. A bias on the pixel footprint collapses to level zero
 // when the camera is close enough to magnify the photograph.
 vec2 texels=vec2(textureSize(photo,0));
 vec2 du=dFdx(st)*texels,dv=dFdy(st)*texels;
 vec2 wallDx=dFdx(plane),wallDy=dFdy(plane);
 vec2 slopeLum=vec2(dFdx(luma),dFdy(luma));
 float texelArea=abs(du.x*dv.y-du.y*dv.x);
 float surfaceArea=max(.0000001,length(cross(dFdx(world),dFdy(world))));
 float metre=.5*log2(max(1.,texelArea/surfaceArea));
 nearWall=vertical*(1.-smoothstep(80.,225.,length(eye)));
 // Deep shadows contain mostly compression noise. Keep the existing
 // black level there rather than amplifying colour errors as glass.
 float recoverable=daylight?smoothstep(.155,.265,baseLum)*(1.-smoothstep(.048,.15,block.b-block.r)):0.;
 float localContrast=(mean-luma)/max(.16,baseLum);
 opening=smoothstep(.094,.305,localContrast)*smoothstep(.093,.22,baseLum);

 if(nearWall>0.&&!placeholder){
   vec3 channel=vec3(.26,.65,.09);
   float centre=dot(textureLod(photo,st,clamp(metre-2.,.4,3.3)).rgb,channel);
   float frame=dot(textureLod(photo,st,clamp(metre+.93,2.4,5.55)).rgb,channel);
   float exposure=max(.113,frame);
   float cavity=smoothstep(.134,.32,(frame-centre)/exposure);
   float edges=smoothstep(.09,.325,(frame-luma)/exposure);
   float tinted=smoothstep(-.056,.045,albedo.b-albedo.r);
   paneMask=edges*cavity*(.49+.51*tinted)*(1.-smoothstep(.37,.59,luma));
   opening=mix(opening,paneMask,nearWall);
   // Biased mip reads collapse to the same sample on magnified walls.
   // Preserve the photographed hues and limit contrast at silhouette edges.
   float magnified=1.-smoothstep(.33,1.15,max(dot(du,du),dot(dv,dv)));
   // Recover contrast around photographed edges at street scale. A
   // four-sided envelope keeps both sides of a sill within the colours
   // present on the wall. Avoid enlarging compression noise on plaster.
   float gain=magnified*nearWall*(1.-smoothstep(4.35,5.65,metre));
   if(gain>0.){
     vec2 stepUV=1.7/texels;
     float a=dot(textureLod(photo,st+vec2(stepUV.x,0.),0.).rgb,channel);
     float b=dot(textureLod(photo,st-vec2(stepUV.x,0.),0.).rgb,channel);
     float c=dot(textureLod(photo,st+vec2(0.,stepUV.y),0.).rgb,channel);
     float d=dot(textureLod(photo,st-vec2(0.,stepUV.y),0.).rgb,channel);
     float lo=min(min(a,b),min(c,d)),hi=max(max(a,b),max(c,d));
     // Smooth along the edge before steepening the transition. A plain
     // unsharp mask also sharpens stair steps and JPEG blocks.
     vec2 gradient=vec2(a-b,c-d);
     vec2 tangent=vec2(-gradient.y,gradient.x)*inversesqrt(.0001+dot(gradient,gradient))/texels;
     float along=dot(textureLod(photo,st+tangent,0.).rgb+
                     textureLod(photo,st-tangent,0.).rgb,channel)*.5;
     float edge=smoothstep(.065,.19,length(gradient));
     float soft=mix(luma,along,.59);
     float delta=clamp(.95*(soft-.25*(a+b+c+d)),min(lo-soft,0.),max(hi-soft,0.));
     albedo+=gain*edge*clamp(soft-luma+delta,-.078,.078);
   }
   float band=luma-centre;
   float relief=band/(1.+8.*abs(band));
   // Small bevels on the brighter edges of recesses. Convert the image
   // gradient to metres so the relief doesn't turn with the camera.
   float det=wallDx.x*wallDy.y-wallDx.y*wallDy.x;
   vec2 slope=(slopeLum.x*vec2(wallDy.y,-wallDy.x)
             +slopeLum.y*vec2(-wallDx.y,wallDx.x))*sign(det)/max(1.e-8,abs(det));
   vec2 light=vec2(dot(sunVector.xz,vec2(-n.z,n.x)),sunVector.y);
   float bevel=-dot(slope,light)*inversesqrt(9.+dot(slope,slope));
   albedo+=nearWall*magnified*(relief*.84+bevel*(.036+.073*sun)*cavity);
   float lift=(1.-recoverable)*(1.-smoothstep(.095,.33,baseLum));
   albedo+=nearWall*lift*(1.-.72*paneMask)*vec3(.101,.078,.054);
 }
 if(!placeholder){
   vec3 recover=vec3(1.76,1.57,1.33)*inShade+vec3(1.-inShade);
   if(recoverable*nearWall>0.){
     // Undo the cool capture shadow before applying the simulated sky.
     // Use the neighbourhood exposure, preserving the contrast of joints
     // and stone. The rational curve rolls off toward white plaster.
     float level=max(luma,baseLum);
     float shade=max(0.,1.-1.08*level);
     float bounce=shade*shade/(1.+.55*level);
     vec3 balance=1.+vec3(2.94,2.17,1.78)*bounce;
     recover=mix(recover,balance,recoverable*nearWall*(1.-.73*paneMask));
   }
   vec3 high=clamp(albedo-filtered,vec3(-.12),vec3(.12));
   albedo=max(vec3(.02),(albedo+high*.51*closeRange)*mix(vec3(1.),recover,vertical));
 }
 // Plaster aggregate and vertical rain traces. Use the same metric scale
 // across atlas seams and mip-filter both directions on oblique walls.
 vec2 sx=wallDx,sy=wallDy;
 if(nearWall>0.){
   vec2 streak=vec2(.068,.0027);
   float runoff=textureGrad(grain,plane*streak,sx*streak,sy*streak).r-.5;
   float grit=textureGrad(grain,plane*.235,sx*.235,sy*.235).r-.5;
   float stucco=textureGrad(grain,plane*.059,sx*.059,sy*.059).r-.5;
   float weather=textureGrad(grain,plane*.006,sx*.006,sy*.006).r-.5;
   float relief=(.096+.045*sun)*grit+.046*stucco+.028*weather+.023*runoff;
   albedo*=1.+nearWall*(1.-.86*paneMask)*relief;
 }
 }
 // Correct cool, overexposed granite and patinated copper at Central Station.
 vec2 station=world.xz-vec2(140.5,395.5);
 station=mat2(.9985,.054,-.054,.9985)*station;
 bool terminal=abs(station.x)<60.&&station.y<6.&&station.y> -64.;
 if(terminal){
   float copper=smoothstep(.33,.66,n.y)*smoothstep(13.,18.,world.y);
   if(world.y>34.38&&station.x>46.&&abs(station.y+31.)<5.)copper=1.;
   if(world.y<14.&&abs(station.x)<10.)copper=0.;
   float blend=1.-smoothstep(57.5,60.,abs(station.x));
   albedo*=mix(vec3(1.),mix(vec3(.898,.735,.659),vec3(.368,.515,.491),copper),blend);
 }
 // Filter standing seams and folded ridges in screen space. At a
 // shallow viewing angle even nearby roofs can be subpixel.
 if(!farAtlas){
 float roof=smoothstep(.35,.76,n.y);
 albedo=roofFinish(albedo,world,roof*(1.-smoothstep(390.,625.,length(eye))),gx,gy);
 vec2 slope=n.xz/max(.01,length(n.xz));
 vec2 axis=mix(vec2(.99854,-.05397),vec2(slope.y,-slope.x),step(.08,length(n.xz)));
 float seamU=dot(axis,world.xz)/.597;
 float fw=max(.0001,fwidth(seamU));
 float phase=fract(seamU+.5)-.5;
 float rib=1.-smoothstep(.012-fw*.5,.012+fw*.5,abs(phase));
 float lip=1.-smoothstep(.012-fw*.5,.012+fw*.5,abs(phase-.03));
 float strength=roof*(1.-smoothstep(.07,.53,fw))*(1.-smoothstep(100.,310.,length(eye)));
 albedo*=1.+strength*(.21*lip-.32*rib+.034*sin(3.43*floor(seamU+.5)));
 // Reproject the higher-resolution survey on the Kaivokatu ridge only.
 // Keep the original survey on walls and blend at the edges of the roof.
 float across=world.z-459.96+(world.x-110.)*.0476;
 if(world.x>110.&&world.x<194.&&across>0.&&across<9.8&&world.y>33.6&&world.y<35.3&&roof>.5){
   vec2 atlas=(world.xz-vec2(104.,452.))/vec2(96.,24.);
   vec4 measured=textureGrad(copperRoof,atlas,gx/vec2(96.,24.),gy/vec2(96.,24.));
   float edge=min(min(world.x-110.,194.-world.x),min(across,9.8-across));
   float mask=measured.a*smoothstep(.03,.61,edge)*(1.-smoothstep(220.,470.,length(eye)));
   albedo=mix(albedo,measured.rgb*vec3(1.,1.014,1.042),mask);
 }
 }
 vec3 c;
 if(daylight){
   vec3 indirect=mix(vec3(.64,.73,.85),vec3(.85,.89,.97),max(n.y,0.));
   c=pow(albedo,vec3(1.13))*vec3(1.03,1.,.945)*(indirect*ambient+vec3(.39,.335,.245)*sun);
   float glass=vertical*smoothstep(.0,.11,albedo.b-albedo.r)*(1.-smoothstep(.47,.67,luma));
   float fresnel=pow(1.-clamp(dot(view,n),0.,1.),4.);
   c+=glass*vec3(.10,.17,.23)*(.5+fresnel);
   if(placeholder) paneMask=lamp;
   if(nearWall*paneMask>.001){
     // Glass sees more sky above the opposite roofline as the observer
     // moves down the street. Preserve the photographed transoms.
     vec3 ray=reflect(-view,n);
     float skyline=textureLod(horizon,(world.xz-origin+ray.xz*32.)/${tileSize}.,0.).r*255.;
     float sky=smoothstep(-3.,8.,world.y+32.*ray.y-skyline);
     vec3 env=mix(vec3(.185,.218,.243),horizonColor(ray)*vec3(.68,.77,.88),sky);
     float amount=nearWall*paneMask*(.30+.47*fresnel);
     c=mix(c,env,amount);
   }
   float spec=pow(max(0.,dot(n,normalize(sunVector+view))),34.);
   c+=vec3(.25,.208,.135)*spec*sun;
 }else{
   c=(albedo+.07)*vec3(.32,.43,.65)*(.86+.24*n.y)*ambient;
   // Roofs have zero vertical and nearWall weights. Skip window lights,
   // local lamps and the station wash together on those fragments.
   if(vertical>0.){
     float pane=placeholder?lamp:mix(smoothstep(.044,.17,mean-luma)*smoothstep(.18,.43,mean),opening,closeRange*.84);

     float lightPool=exp(-.094*max(0.,world.y-4.));
     vec2 along=abs(n.x)>abs(n.z)?world.zy:world.xy;
     float occupancy=smoothstep(-.5,.4,sin(along.x*.69+along.y*.41)+.68*sin(along.y*1.53+along.x*.35));
     c+=albedo*vec3(.48,.225,.086)*vertical*lightPool;
     if(nearWall>0.)c+=nearWall*albedo*localLamp(world,n,view,.08);
     float aperture=terminal?mix(.15,.55,smoothstep(6.,11.,world.y)):1.;
     float cool=.5+.5*sin(along.x*1.14+floor(along.y*.27)*16.);
     vec3 bulb=mix(vec3(1.,.57,.246),vec3(.91,.859,.765),smoothstep(.65,.97,cool));
     float room=smoothstep(-.32,.68,sin(along.x*.49+sin(along.y*.74)*.69)+.72*sin(along.y*.71+along.x*.22));
     float ceiling=.83+.17*cos(along.y*1.52+sin(along.x*.32));
     float glow=mix(.066+1.34*occupancy,(.026+.34*room)*ceiling,nearWall);
     c+=bulb*vertical*pane*glow*aperture;
     if(terminal){
       float wash=.38+.62*pow(abs(cos(station.x*.53)),4.);
       c+=albedo*vertical*vec3(.95,.567,.264)*wash*exp(-abs(world.y-8.)*.096);
     }
   }
 }
 #ifdef WEST_OFFICES
 c=westOffices(c,world,n,view);
 #endif
 #ifdef SUOMENLINNA
 c=jettyWall(c,world,n,view,sun);
 vec2 parish=${churchRotation}*(world.xz-vec2(${churchCentre.join(",")}));
 if(placeholder&&dot(parish,parish)<24.*24.&&world.y>11.8)
   c=churchFinish(parish,world.y,n,view,sun);
 #endif
 #ifdef WEST_TERMINAL
 if(placeholder)c=westFinish(c,world,n,view,sun,openSky);
 #endif
 gl_FragColor=vec4(airlight(eye,c),1.);
}`;

function aerialTexture(bitmap) {
  const photo = new T.Texture(bitmap);
  photo.flipY = false;
  photo.anisotropy = 4;
  photo.needsUpdate = true;
  return photo;
}
// A single tile can contain eight 1024² atlases. Warm one mip chain
// per frame before committing the tile atomically, even for atlases
// currently outside the frustum. The next camera turn is then cheap.
export async function stageMunicipal(parts, renderer, wanted, prepare, opening) {
  if (!renderer) return;
  let step = 0;
  for (const part of parts) {
    await uploadSlot(opening ? 64 : prepare && part.small ? 48 : 125, opening);
    if (!wanted()) return;
    part.photo ??= aerialTexture(part.bitmap);
    renderer.initTexture(part.photo);
    prepare?.(step++);
  }
}

export function prepareStationPart(entry, i) {
  const name = ["grill","palace","frontage","lattice"][i];
  if (entry[name]) return;
  const grain = entry.ground.material.uniforms.grain;
  const mesh = [stationGrill,palaceFacade,frontage,kaivokatu][i](grain);
  entry[name] = mesh;
  entry.group.add(mesh);
  return mesh;
}

// Shared by the material and the streaming scheduler. The port also
// has a distinct ground shader, even within the western terminal area.
export function surveyVariant(key) {
  if (key === stationTile) return "WEST_OFFICES";
  if (key === "9329-4744") return "SUOMENLINNA";
  return /^932[56]-474[34]$/.test(key) ? "WEST_TERMINAL" : "";
}
export function mountMunicipal(entry, parts, map, atlas) {
  const variant = surveyVariant(entry.key);
  if (entry.key === stationTile) {
    entry.copper = streetPhoto("/roofs/kaivokatu.jpg", false, null, 8);
    if (!entry.bindings) for(let i=0;i<4;i++) prepareStationPart(entry,i);
  }
  if (entry.key === "9325-4744") {
    entry.terminalFrame = terminalFrame();
    entry.group.add(entry.terminalFrame);
  }
  if (entry.key === "9329-4744") {
    entry.jetty = jettyArch();
    entry.group.add(entry.jetty);
    entry.church = churchCrown();
    entry.group.add(entry.church);
  }
  // The compact station builds materials before all eight upload slots.
  // Reserve texture identities here, leaving GPU allocation to stageMunicipal.
  for (const part of parts) part.photo ??= aerialTexture(part.bitmap);
  entry.city = [];
  for (const [part, { vertices, indices, boxes, blob, small, normals, min, max, center, radius, photo }] of parts.entries()) {
      const geo = new T.BufferGeometry();
      geo.setIndex(new T.BufferAttribute(indices, 1));
      geo.setDrawRange(0, indices.length);
      const buffer = new T.InterleavedBuffer(vertices, 5);
      geo.setAttribute(
        "position",
        new T.InterleavedBufferAttribute(buffer, 3, 0),
      );
      geo.setAttribute("uv", new T.InterleavedBufferAttribute(buffer, 2, 3));
      geo.setAttribute("normal", new T.BufferAttribute(normals, 4, true));
      geo.boundingBox = new T.Box3(
        new T.Vector3(...min),
        new T.Vector3(...max),
      );
      geo.boundingSphere = new T.Sphere(new T.Vector3(...center), radius);
      const mat = new T.ShaderMaterial({
        defines: variant ? { [variant]: 1 } : {},
        vertexShader,
        fragmentShader,
        side: T.DoubleSide,
        uniforms: {
          daylight,
          ...lampUniforms, ...sunUniforms, ...roofSurveyUniforms,
          roofLimit: { value: max[1] },
          photo: { value: photo },
          grain: entry.ground.material.uniforms.grain,
          copperRoof: { value: entry.copper ?? null },
          facades: { value: atlas },
          aerial: entry.ground.material.uniforms.aerial,
          patches: entry.ground.material.uniforms.patches,
          pageTable: entry.ground.material.uniforms.pageTable,
          resident: entry.ground.material.uniforms.resident,
          horizon: { value: map },
          origin: { value: new T.Vector2(entry.x * tileSize, entry.y * tileSize) },
        },
      });
      const mesh = new T.Mesh(geo, mat);
      mesh.layers.enable(1);
      clipSurvey(mesh, boxes, undefined, true);
      mesh.userData.source = blob;
      if(small) mesh.userData.upgrade="/city/base/"+entry.key+"-"+part+".webp";
      mesh.userData.original = "/city/"+entry.key+"-"+part+".webp";
      entry.city.push(mesh);
      entry.group.add(mesh);
  }
}
export function disposeMunicipal(entry) {
  disposeNightWindows(entry);
  entry.church?.release();
  if(entry.jetty){
    entry.jetty.removeFromParent();
    entry.jetty.geometry.dispose();
    entry.jetty.material.dispose();
  }
  disposeCityDetail(entry);
  entry.copper?.dispose();
  if(entry.grill){
    entry.grill.removeFromParent();
    entry.grill.release();
  }
  if (entry.terminalFrame) {
    entry.terminalFrame.removeFromParent();
    entry.terminalFrame.geometry.dispose();
    entry.terminalFrame.material.dispose();
    entry.terminalFrame.dispose();
  }
  if (entry.frontage) {
    entry.frontage.removeFromParent();
    entry.frontage.geometry.dispose();
    entry.frontage.material.dispose();
  }
  if (entry.palace) {
    entry.palace.removeFromParent();
    entry.palace.geometry.dispose();
    entry.palace.material.dispose();
  }
  if (entry.lattice) {
    entry.lattice.removeFromParent();
    entry.lattice.geometry.dispose();
    entry.lattice.dispose();
  }
  for (const mesh of entry.city || []) {
    mesh.userData.fetch?.abort();
    mesh.userData.source = null;
    mesh.userData.full = null;
    const map = mesh.material.uniforms.photo.value;
    map.image.close();
    map.dispose();
    mesh.geometry.dispose();
    mesh.material.dispose();
  }
}

// Keep only the compressed source outside the close-up. Limit new mip
// chains per frame and use separate distance thresholds to avoid thrashing.
let pending = 0;
export function photoDetail(entry, x, z, distance, camera, frustum, renderer, baseReady) {
  if (!entry.city) return;
  prepareAtlas(entry, renderer, camera, baseReady);
  updateNightWindows(entry);
  if(entry.grill && Math.hypot(x-219.56,z-399.54,distance)<390)entry.grill.updatePhoto();
  if (entry.terminalFrame)
    entry.terminalFrame.visible = Math.hypot(x + 1357, z - 2730, distance) < 730;
  if (entry.frontage)
    entry.frontage.visible = Math.hypot(x - 854, z - 696, distance) < 1200;
  if (entry.palace)
    entry.palace.visible = Math.hypot(x - 743, z - 1003, distance) < 1200;
  if (entry.lattice)
    entry.lattice.visible =
      distance < 590 && Math.hypot(x - 152, z - 463) < 575;
  updateCityDetail(entry, x, z, distance, camera, frustum, renderer);
  const full = entry.compact ? 1024 : 2048;
  for (const mesh of entry.city) {
    if (pending >= 2) return;
    const { min, max } = mesh.geometry.boundingBox;
    const range = Math.hypot(
      Math.max(min.x - x, x - max.x, 0),
      Math.max(min.z - z, z - max.z, 0),
      distance * 0.6,
    );
    const slot = mesh.material.uniforms.photo;
    const desired =
      range < 440 ? full : range > 690 ? full / 2 : slot.value.image.width;
    if (desired < slot.value.image.width && distance > 720 &&
        Math.max(min.x-x,x-max.x,min.z-z,z-max.z) < 440 && retainZoom()) continue;
    const data = mesh.userData;
    if (data.loading || desired === slot.value.image.width || !data.source)
      continue;
    data.loading = true;
    pending++;
    // Compact clients never need the original 2048² survey sheet.
    // Keep an original only while its tile is resident.
    const source = desired===1024 && data.upgrade ? fetch(data.upgrade,{
      signal:(data.fetch=new AbortController()).signal
    }).then(response=>{
      if(!response.ok) throw Error(response.status);
      return response.blob();
    }).then(blob=>{
      if(data.source){data.source=blob;data.upgrade=null;}
      return blob;
    }) : desired <= 1024 ? data.source : (data.full ??= fetch(data.original, {
      signal: (data.fetch = new AbortController()).signal
    }).then(response => {
      if (!response.ok) throw Error(response.status);
      return response.blob();
    }));
    Promise.resolve(source).then(blob=>decodeMap(blob, {
      resizeWidth: desired,
      resizeQuality: "high",
    }))
      .then(async (bitmap) => {
        await uploadSlot();
        if (!data.source) {
          bitmap.close();
          return;
        }
        const photo = aerialTexture(bitmap);
        if (renderer && bitmap.width >= 2048 &&
            !await stagePhoto(renderer, photo, data.fetch.signal, () => !!data.source)) return;
        const old = slot.value;
        slot.value = photo;
        old.image.close();
        old.dispose();
      })
      .catch(() => {
        data.source = null;
      })
      .finally(() => {
        pending--;
        data.loading = false;
      });
  }
}
