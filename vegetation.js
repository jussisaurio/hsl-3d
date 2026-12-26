import { halfTile, tileSize, originX, originZ } from "./domain/grid.js";
import { atlas, shrub, sprayGLSL } from "./domain/foliage-atlas.js";
import { prepareOnce } from "./prepare.js";
import {streetPhoto} from "./street-photo.js";
import { compactDevice, handheld, smoothTouch } from "./device.js";
import {reflectGrove} from "./reflected-bank.js";
import { crownsAfar, pointsFrom, pointsTo } from "./crowns-afar.js";
import { crownShade } from "./crown-shade.js";
import { byPlace } from "./presentation/crown-groups.js";
import { clipCopies, veil } from "./survey-view.js";
import * as T from "three";
import { daylight, season } from "./lighting.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { atmosphereGLSL, waveTime } from "./look.js";
import { calm, coveredGLSL } from "./lit-shader.js";
import { heightAt } from "./terrain.js";

// Sprays and finished trees share one sheet. See bake-canopy.js.
export const foliage = { value: new T.TextureLoader().load("/foliage.webp") };
foliage.value.premultiplyAlpha = true;
foliage.value.anisotropy = 2;
const bark = { value: null };
let loadingBark = false;
function requestBark() {
  if (loadingBark) return;
  loadingBark = true;
  streetPhoto("/bark.webp", true, (texture) => {
    texture.wrapS = texture.wrapT = T.RepeatWrapping;
    texture.anisotropy = 4;
    bark.value = texture;
  });
}

const greens = {
  1: [.226, .300, .140], 2: [.205, .282, .145], 3: [.252, .315, .165], 4: [.176, .236, .158],
  7: [.2, .262, .13], 8: [.175, .25, .14], 11: [.232, .29, .168], 12: [.182, .236, .152],
  5: [.198, .268, .130], 13: [.262, .312, .195], 16: [.222, .292, .152], 15: [.232, .305, .158], 17: [.155, .215, .17], 18: [.17, .232, .145], 19: [.205, .262, .13],
};

// Green's integer part holds the lamp cell. Blue's holds the genus.
const speciesGLSL = `
uniform bool daylight;
uniform float waveTime;
uniform vec2 season;
${sunlightGLSL}
${atmosphereGLSL}
float streetLight(vec3 center,vec3 p,vec3 n){
 float code=floor(instanceColor.g);
 if(code<1.)return 0.;
 vec2 shift=(vec2(mod(code,64.),floor(code/64.))-32.)*.75;
 vec3 ray=center+vec3(shift.x,6.99-1.143*instanceMatrix[1].y,shift.y)-p;
 float d2=dot(ray,ray);
 float angular=.34+.66*max(0.,dot(n,ray)*inversesqrt(.01+d2));
 float cone=.19+.81*smoothstep(-1.6,3.,ray.y);
 return angular*cone*(1.-smoothstep(196.,484.,d2))/(1.+.037*d2);
}
#define genus floor(instanceColor.b)
#define isPine (genus==4.)
#define isLarch (genus==15.)
#define isSpruce (genus==12.||genus==15.||genus==17.||genus==18.)
// Bushes are crowns sunk to their first fork.
#define isShrub (genus==${shrub}.)
// Birch, and willows and poplars that share its thin, trailing twigs.
#define isBirch (genus==3.||genus==13.||genus==11.)
// Trees along a street do not turn on the same day.
float seedOf(){return fract(instanceMatrix[0].x*3.17+instanceMatrix[2].x*7.31);}
float leafShare(){
 if(isPine||isSpruce&&!isLarch)return 1.;
 float share=season.x;
 #ifdef SNOW
 share*=1.-snowCover;
 #endif
 return share;
}
// No two trees stand quite straight or grow evenly round. Every level of
// detail bends alike, or the crowns would jump as one replaces another.
vec3 habit(float seed){return vec3(cos(seed*41.),sin(seed*41.),.24*fract(seed*57.)-.08);}
// A crown in July is dark and rather grey, as deep as the roofs around it.
vec3 summer(vec3 c){return daylight?mix(vec3(dot(c,vec3(.3,.59,.11))),c,.78)*.80:c;}
vec3 leafColor(float seed,float id){
 // Maples flare from orange to red, birches and aspens to gold. Oaks rust,
 // while alders drop their leaves green.
 vec3 turned=genus==2.?mix(vec3(.60,.36,.06),vec3(.50,.13,.05),smoothstep(.35,.75,seed)):
  isBirch?vec3(.56,.44,.07):genus==7.||genus==5.?vec3(.40,.25,.08):genus==6.||genus==9.?vec3(.48,.17,.06):
  genus==8.?vec3(.24,.27,.11):vec3(.50,.40,.08);
 bool stays=isPine||isSpruce&&!isLarch;
 // Neither the trees of a street nor the boughs of a tree turn all at once.
 return (.98+.22*seed)*mix(summer(fract(instanceColor)),turned*(.85+.3*id),stays?0.:smoothstep(0.,.6,season.y*1.35-.7*seed-.35*id));
}
vec3 barkColor(float y){
 if(isPine)return mix(vec3(.27,.225,.195),vec3(.43,.295,.205),smoothstep(-.55,.05,y));
 if(genus==3.)return mix(vec3(.66,.65,.61),vec3(.36,.29,.26),smoothstep(-.1,.7,y));
 if(isSpruce)return vec3(.255,.205,.175);
 // Oak and alder are dark, cherry is red, rowan, maple, ash and aspen are pale.
 return genus==7.?vec3(.250,.228,.198):genus==8.?vec3(.225,.208,.186):genus==9.?vec3(.290,.215,.185):
  genus==6.||genus==16.?vec3(.350,.334,.300):genus==11.?vec3(.352,.350,.298):genus==2.?vec3(.292,.280,.260):vec3(.258,.247,.230);
}
// How often the bark repeats round the stem, how far it is drawn out along it,
// and how deep it is cut. Pines carry plates, oaks and willows furrows, and the
// fruit trees and rowans have a skin.
vec3 barkCut(){
 return isPine?vec3(1.,.30,1.25):genus==7.||genus==5.||genus==13.||genus==11.?vec3(1.,.24,1.35):genus==3.?vec3(2.,.16,1.):
  genus==6.||genus==9.||genus==10.||genus==14.?vec3(2.,.36,.38):isSpruce?vec3(3.,.62,.8):vec3(2.,.36,1.);
}
// Bare shoots: wine red on birches, olive on willows, grey-brown on the rest.
vec3 twigColor(){return genus==3.?vec3(.255,.200,.195):genus==13.?vec3(.31,.27,.15):vec3(.262,.228,.200);}
// Snow on a tree. At night expose() lights dark leaves in blue. Snow comes out
// of it in the tone of the snow on the ground, see snowTone().
vec3 fresh(){return daylight?vec3(.78,.85,.83):vec3(.69,.605,.462);}
// Split a surface into its colour in shade and in full sun. Haze and dusk
// apply to both, and the fragment only chooses between them.
void expose(vec3 albedo,vec3 eye,out vec3 shade,out vec3 sunny){
 sunHit=sunUsed=0.;
 shade=airlight(eye,albedo*(daylight?vec3(.84,.86,.98):vec3(.31,.38,.66)));
 if(daylight){
  sunHit=sunUsed=1.;
  sunny=airlight(eye,albedo*vec3(1.42,1.36,1.22));
 }else sunny=shade;
}
`;
// Blue separates wood from leaves and holds the light on both.
const leafGLSL = `
float leafLight(float b,out float wood){
 wood=smoothstep(.42,.34,b);
 return clamp(mix((b-.4)*1.667,b*2.857,wood),0.,1.);
}
// Light bounces about among bare twigs and loses its tint. Rime has none.
vec3 twigs(vec3 c){
 vec3 bark=vec3(1.12,.98,.88);
 #ifdef SNOW
 bark=mix(bark,vec3(1.),snowCover);
 #endif
 return dot(c,vec3(.3,.5,.2))*bark;
}
`;
// Branches show within 240 m of a tree. Their module travels beside the first
// view, and fills in the two meshes that every tile already refers to.
const fineTree = new T.BufferGeometry(), midTree = new T.BufferGeometry();
export let crowns;
const prepareCrown = prepareOnce(() => {
  crowns = import("./branchwork.js").then(({ crownMesh }) => {
    crownMesh(false, midTree);
    crownMesh(true, fineTree);
  }).catch((error) => console.warn("Tree branches unavailable", error));
});
const radius =
  compactDevice() ? 53 : 91;
// A phone has fewer pixels for a tree. What a Mac draws of one 240 m away it draws of one at 150.
const branchRange = handheld ? 150 : 240;
// Where cards begin to show, are whole while the branches begin to go, and are alone.
const handover = { value: new T.Vector3(.8, 215 / 240, 1).multiplyScalar(branchRange) };
// Points take over from the cards before this.
const cardRange = pointsFrom + 320;
// Where detailed crowns end. A dense tile runs out of them sooner.
const detail = { value: radius };
// Detailed and medium trees share this material. Texture coordinates of the
// medium mesh are offset by 64 along each branch.
const treeMaterial = new T.ShaderMaterial({
  uniforms: {
    daylight, waveTime, calm, season,
    ...sunUniforms,
    leaves: foliage,
    bark,
    detail,
    handover,
  },
  side: T.DoubleSide,
  alphaToCoverage: true,
  vertexShader: `
    attribute vec3 birch,spruce,pine;
    attribute vec4 form0,form1,form2,form3;
    uniform float detail;
    uniform vec3 handover;
    uniform vec2 calm;
    ${speciesGLSL}
    ${sprayGLSL}
    varying vec3 st;
    varying vec4 shade,sunny;
    varying float glow;
    #ifdef SNOW
    varying vec4 snow;
    varying vec2 fall;
    #endif
    void main(){
      vec3 center=(modelMatrix*instanceMatrix)[3].xyz;
      // Bushes end sooner than trees do, and never need the fine crown.
      float range=distance(cameraPosition,center)*(isShrub?2.:1.);
      bool wood=uv.x<0.,medium=uv.y>32.;
      float along=medium?uv.y-64.:uv.y;
      // Whole sprays come and go. A threshold that varied within one would
      // tear it apart. Each level arrives before the last one leaves, or the
      // sky would show through both.
      float id=wood?.4:fract(floor(uv.x)*.618),part=range/detail,keep=1.-smoothstep(.8,1.,part);
      if(medium)keep=(instanceColor.r>1.?smoothstep(.66,.8,part):1.)*(1.-smoothstep(handover.y,handover.z,range));
      st.z=clamp(keep*4.-3.*id,0.,1.);
      #ifdef CUTOUT
      if(st.z<(wood?.1:.4)){
      #else
      if(st.z<.1){
      #endif
      gl_Position=vec4(2.,2.,2.,1.);return;}
      float seed=seedOf();
      bool conifer=isPine||isSpruce;
      vec3 p=isSpruce?spruce:isPine?pine:isBirch?birch:position;
      vec4 form=isSpruce?form2:isPine?form3:isBirch?form1:form0;
      float reach=min(1.,length(p.xz)*1.6);
      if(!isSpruce)p.xz*=1.+reach*.13*sin(seed*19.+4.*p.y+3.*p.x);
      // The trunk leans with the gust, branches bob and leaves flutter.
      float blown=waveTime-calm.x,gust=blown*1.25-dot(center.xz,vec2(.047,.031));
      float sway=(p.y+1.143)*(p.y+1.143)*(.55+.45*sin(gust*.37));
      p.xz+=vec2(.0075,.004)*sway*(1.+sin(gust+seed*2.));
      if(!wood)p.y+=reach*.011*sin(gust*2.3+id*6.3);
      vec4 world=modelMatrix*instanceMatrix*vec4(p,1.);
      vec3 grown=habit(seed);
      world.xz+=grown.xy*(grown.z*dot(world.xz-center.xz,grown.xy)+.055*(world.y-center.y+1.143*instanceMatrix[1].y));
      if(!wood)world.xyz+=along*vec3(.022,.03,.016)*sin(blown*vec3(5.1,6.3,4.7)+id*40.+world.x);
      vec3 n=normalize(mat3(instanceMatrix)*form.xyz);
      float leafy=wood?0.:step(id+.01,leafShare());
      // Light crosses more of the crown to reach its far side and its core.
      vec3 size=vec3(length(instanceMatrix[0].xyz),instanceMatrix[1].y*.86,length(instanceMatrix[2].xyz));
      vec3 q=(world.xyz-center)/size-vec3(0.,.1,0.),toSun=normalize(sunVector/size);
      float b=dot(q,toSun),chord=b*b+1.-dot(q,q);
      float depth=chord>0.?max(0.,sqrt(chord)-b-max(0.,-b-sqrt(chord))):0.;
      float density=conifer?.5-.4*max(0.,p.y):mix(.22,.9,leafShare());
      float beam=daylight?exposureAt(world.xyz,vec3(0.,1.,0.),1.)*exp(-density*depth):0.;
      float ndl=dot(n,sunVector);
      vec3 eye=cameraPosition-world.xyz,albedo;
      if(leafy>.5){
        albedo=leafColor(seed,id)*(.89+.28*id)*(.56+.5*form.w);
        st.xy=vec2(fract(uv.x),along);
        float sheet=isPine?3.:conifer?2.:isBirch?1.:0.;
        st.xy=leafySpray(st.xy,sheet);
        // Leaves scatter, so light wraps well past the terminator.
        sunny.w=beam*(.3+.74*smoothstep(-.35,.8,ndl));
        // They let light through, most of all against the sun.
        glow=beam*(pow(max(0.,dot(-normalize(eye),sunVector)),5.)+.4*smoothstep(.2,-.7,ndl))*(conifer?.2:1.);
      }else{
        albedo=wood?barkColor(p.y):twigColor();
        sunny.w=beam*(wood?max(0.,ndl):.6+.4*ndl);
        vec3 cut=barkCut();
        if(wood){
          // Damp earth darkens the foot, and moss creeps up its northern side.
          float foot=1.-smoothstep(.05,.6,(p.y+1.143)*instanceMatrix[1].y);
          albedo=mix(albedo*(1.-(genus==3.?.7:.35)*foot),vec3(.165,.180,.090),foot*(.22-.42*n.z));
        }
        st.xy=wood?vec2(uv.x*cut.x,along*cut.y*size.y+seed):bareSpray(vec2(fract(uv.x),along),isBirch);
        // Below zero the fragment knows a bare spray.
        glow=wood?beam*dot(sunVector,normalize(vec3(n.z,0.,-n.x)+.0001)):-1.;
      }
      #ifdef SNOW
      // It lies along the top of the wood, and on every tier of a conifer. From
      // below the needles stay green.
      vec3 white;
      expose(fresh(),eye,snow.rgb,white);
      snow=vec4(mix(snow.rgb,white,sunny.w),wood?n.y:leafy>.5?smoothstep(-.1,.5,n.y)*(.55+.45*fract(id*37.7))*mix(.45,1.,smoothstep(-.15,.25,dot(n,normalize(eye)))):0.);
      fall=vec2(world.y,snowCover);
      #endif
      expose(albedo,eye,shade.rgb,sunny.rgb);
      // The open sky fills shaded foliage from above.
      if(daylight)shade.rgb*=1.02+.2*n.y;
      if(!daylight){
        float lamps=streetLight(center,world.xyz,n);
        #ifdef SNOW
        snow.rgb+=lamps*vec3(.62,.44,.18);
        #endif
        shade.rgb+=lamps*(leafy>.5?vec3(.62,.52,.18)*(.4+.6*form.w):vec3(.39,.27,.16));
      }
      // Leaf contrast sinks into the haze.
      shade.a=wood?(genus==3.?1.-smoothstep(-.3,.3,p.y):-barkCut().z):exp2(-range*.0012);
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,
  fragmentShader: `
    ${coveredGLSL}
    uniform sampler2D leaves,bark;
    varying vec3 st;
    varying vec4 shade,sunny;
    varying float glow;
    #ifdef SNOW
    varying vec4 snow;
    varying vec2 fall;
    #endif
    ${leafGLSL}
    void main(){
      if(st.x<0.){
        vec3 b=texture2D(bark,vec2(-st.x,st.y)).rgb;
        float l=dot(b,vec3(.299,.587,.114));
        if(l<.01)l=.5;
        float relief=dot(b.rb-l,vec2(glow,.4));
        float rough=clamp(1.+(shade.a<0.?-shade.a:1.)*(1.7*(l-.5)+.9*relief),.25,1.8);
        if(shade.a>.01){
          // Birch bark splits across the stem in dark, broken bands.
          float bands=texture2D(bark,vec2(st.y*1.7,-st.x*.155)).g;
          rough=mix(rough,1.-.72*smoothstep(.61,.78,bands),shade.a);
        }
        gl_FragColor=vec4(mix(shade.rgb,sunny.rgb,sunny.a)*rough,covered(st.z));
        #ifdef SNOW
        // Bark breaks the edge of the snow.
        float rim=snow.a+.5*(l-.5),soft=.04+fwidth(rim);
        gl_FragColor.rgb=mix(gl_FragColor.rgb,snow.rgb,fall.y*smoothstep(.3-soft,.3+soft,rim));
        #endif
      }else{
        // Needles stay needles at a distance. Filtered, a tuft of them has the
        // outline of a maple leaf.
        bool needles=glow>=0.&&st.y<.75;
        vec4 m=texture(leaves,st.xy,detailBias-(needles?1.2:glow<0.?.9:0.));
        vec3 d=m.rgb/max(.03,m.a);
        float wood,v=mix(.55,leafLight(d.b,wood),shade.a);
        float sun=sunny.a*(.45+.85*v+.6*(d.r-.5)*shade.a);
        vec3 c=mix(shade.rgb,sunny.rgb,sun)*(.62+.71*v);
        c=mix(c+vec3(.115,.13,.04)*sunLight*(max(0.,glow)*v*(1.-wood)),twigs(c),wood);
        // A spray seen edge-on would smear into streaks. Let it go.
        vec2 dx=dFdx(st.xy),dy=dFdy(st.xy);
        float facing=abs(dx.x*dy.y-dx.y*dy.x)/(dot(dx,dx)+dot(dy,dy)+1e-9);
        #ifdef SNOW
        // Twigs that lie flat hold snow, upright ones shed it. Their normals
        // average out at a distance, and leave half of it. Between the needles
        // it falls through.
        if(glow<0.){
          vec2 rise=vec2(dFdx(fall.x),dFdy(fall.x)),across=d.rg*2.-1.;
          vec2 up=normalize(vec2(rise.x*dy.y-rise.y*dx.y,rise.y*dx.x-rise.x*dy.x)+1e-12);
          float sharp=min(1.,length(across)*1.6);
          c=mix(c,snow.rgb,fall.y*mix(.55,.9*smoothstep(.1,.5,abs(dot(across,up))),sharp));
        }else c=mix(c,snow.rgb*(.8+.2*v),fall.y*(1.-wood)*smoothstep(.35,.65,v+snow.a-.5));
        #endif
        // Leaves against the lens would only be a blur. They go one by one.
        float clear=isOrthographic?1.:clamp(5.*(1./gl_FragCoord.w-1.2-d.r),0.,1.);
        // Leaves close up at a distance. Twigs keep the share they cover, and
        // the sky stays between them.
        float cover=glow<0.?min(1.,m.a*1.3)*smoothstep(.16,.36,facing):(needles?m.a*.95:clamp(m.a*1.55-.12,0.,1.))*smoothstep(.12,.32,facing);
        gl_FragColor=vec4(c,covered(cover*st.z*clear));
      }
      #ifdef CUTOUT
      // Limbs share one fade. Peel them in strips, not all in one frame.
      if(st.x<0.?st.z<fract(st.y*2.3+st.x*3.):gl_FragColor.a<.4)discard;
      // The page would shine through any share left in the canvas.
      gl_FragColor.a=1.;
      #endif
    }`,
});

// Tiles share the material, and each may end its detail elsewhere.
function within(range) {
  if (detail.value === range) return;
  detail.value = range;
  treeMaterial.uniformsNeedUpdate = true;
}

const byWater = (x, z, r) => heightAt(x, z) < 5 && [0, 1, 2, 3, 4, 5, 6, 7].some((k) =>
  heightAt(x + 1.2 * r * Math.cos(k * 0.785), z + 1.2 * r * Math.sin(k * 0.785)) < 0.3);

// Compact the camera neighbourhood into a single draw. The same membership
// flag suppresses the low-detail crown so rapid pans cannot open gaps.
function closeGrove(parent, source, x, z) {
  const limit = Math.min(source.count, radius < 60 ? 64 : 128);
  const details = new T.InstancedMesh(fineTree, treeMaterial, limit);
  // Allocate before compileAsync so Three declares instanceColor even
  // while this batch is hidden and has no populated instances.
  details.setColorAt(0, new T.Color());
  details.name = "Trees close by";
  details.frustumCulled = false;
  details.count = 0;
  details.visible = false;
  const selectedColors = new Float32Array(limit * 3);
  const extent = new Float32Array(limit);
  const drawn = new Uint32Array(limit);
  const bounds = new T.Box3(), clip = new T.Matrix4(), view = new T.Frustum();
  let selectedCount = 0, limitRange = radius;
  details.onBeforeRender = () => within(limitRange);
  const reach = radius + 23, guard = 40;
  const anchor = new T.Vector3(Infinity, 0, 0);
  const candidates = new Uint32Array(source.count);
  const previous = new Uint32Array(limit);
  const near = [];
  let candidateCount = 0;
  const matrices = source.instanceMatrix.array;
  let dx, dy, dz;
  function distance2(i) {
    const k = 16 * i;
    return (matrices[k + 12] - dx) ** 2 +
      (matrices[k + 13] - dy) ** 2 + (matrices[k + 14] - dz) ** 2;
  }
  function nearest(a, b) { return distance2(a) - distance2(b); }
  parent.add(details);
  // Keep the membership of the crossfade stable. Cull the actual draw
  // separately for each camera, including a shop-window reflection.
  function draw(camera) {
    if (!selectedCount || !camera.layers.test(details.layers)) return;
    view.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    let count = 0, changed = false;
    // The shader has dropped every spray and limb a little before the end.
    const end = limitRange * (treeMaterial.alphaToCoverage ? .982 : .962);
    for (let k = 0; k < selectedCount; k++) {
      const i = previous[k], p = i * 16;
      const cx = matrices[p+12] + x + halfTile;
      const cy = matrices[p+13];
      const cz = matrices[p+14] + z + halfTile;
      const far = (cx - camera.position.x) ** 2 + (cy - camera.position.y) ** 2 +
        (cz - camera.position.z) ** 2 > end * end;
      if (far) continue;
      const r = extent[k];
      const h = 1.3 * matrices[p+5] + .1;
      bounds.min.set(cx-r, cy-h, cz-r);
      bounds.max.set(cx+r, cy+h, cz+r);
      if (!view.intersectsBox(bounds) || veil.hides?.(cx, cz, cy - h, cy + h, r)) continue;
      if (count >= details.count || drawn[count] !== i) {
        drawn[count] = i;
        details.instanceMatrix.copyAt(count, source.instanceMatrix, i);
        details.instanceColor.setXYZ(count, selectedColors[3*k], selectedColors[3*k+1], selectedColors[3*k+2]);
        changed = true;
      }
      count++;
    }
    details.count = count;
    details.visible = count > 0;
    if (changed) {
      details.instanceMatrix.needsUpdate = true;
      details.instanceColor.needsUpdate = true;
    }
  }
  function select(camera) {
    limitRange = radius;
    dx = camera.position.x - x - halfTile;
    dy = camera.position.y;
    dz = camera.position.z - z - halfTile;
    near.length = 0;
    if (dy < reach + 95 && Math.abs(dx) < halfTile + reach && Math.abs(dz) < halfTile + reach) {
      // Reuse a conservative neighbourhood while moving. The exact test
      // and the nearest-tree cap still follow the eye on every frame.
      if (anchor.distanceToSquared(camera.position) >= guard * guard) {
        anchor.copy(camera.position);
        candidateCount = 0;
        for (let i = 0; i < source.count; i++)
          if (distance2(i) < (reach + guard + 1) ** 2 && source.instanceColor.getZ(i) < shrub) candidates[candidateCount++] = i;
      }
      for (let k = 0; k < candidateCount; k++) {
        const i = candidates[k];
        if (distance2(i) < reach * reach) near.push(i);
      }
      if (near.length > limit) {
        near.sort(nearest);
        // Fade out before the cap, so that no crown is swapped in one frame.
        limitRange = Math.min(radius, Math.sqrt(distance2(near[limit])));
        near.length = limit;
      }
    }
    if (selectedCount === near.length) {
      let k = 0;
      while (k < near.length && near[k] === previous[k]) k++;
      if (k === near.length) return;
    }
    const colors = source.instanceColor;
    for (let k = 0; k < selectedCount; k++) {
      const i = previous[k];
      colors.setX(i, colors.getX(i) - 1);
    }
    previous.set(near);
    selectedCount = near.length;
    details.visible = false;
    details.count = 0;
    for (let k = 0; k < near.length; k++) {
      const i = near[k];
      // Bound the vertex shader's spread, droop and wind.
      // See tests/branchwork.test.js for the envelope of the actual crown.
      extent[k] = 1.91 * Math.hypot(matrices[i*16], matrices[i*16+2]) + .16 * matrices[i*16+5] + .1;
      selectedColors[3*k] = colors.getX(i);
      selectedColors[3*k+1] = colors.getY(i);
      selectedColors[3*k+2] = colors.getZ(i);
      colors.setX(i, selectedColors[3*k] + 1);
    }
    colors.needsUpdate = true;
    if (selectedCount) requestBark();
  }
  return { select, draw, get range() { return limitRange; } };
}

// A distant tree is one card turned to the eye, blended between two of the
// baked elevations. It costs a single layer where a crown of cards took four.
// The last triangle lies on the ground and holds the shadow. It spares the
// distance a second draw.
const card = new T.PlaneGeometry(1.94, 1.94);
card.setAttribute("position", new T.Float32BufferAttribute(
  [...card.attributes.position.array, 0, 2, 1, -1.74, -1, 1, 1.74, -1, 1], 3));
card.setIndex([...card.index.array, 4, 5, 6]);
card.deleteAttribute("uv");
card.deleteAttribute("normal");
const farMaterial = new T.ShaderMaterial({
  uniforms: {
    daylight, waveTime, calm, season,
    ...sunUniforms,
    handover,
    bough: foliage,
  },
  alphaToCoverage: true,
  vertexShader: `
    ${speciesGLSL}
    uniform vec3 handover;
    varying vec4 st;
    varying vec4 shade,sunny,stem;
    varying vec3 toSun,ground,haze;
    void main(){
      vec3 center=(modelMatrix*instanceMatrix)[3].xyz;
      float r=length(instanceMatrix[0].xyz),h=instanceMatrix[1].y;
      vec3 foot=center-vec3(0.,1.143*h,0.);
      center.y${atlas.middle < 0 ? "-" : "+"}=${Math.abs(atlas.middle)}*h;
      vec3 eye=cameraPosition-center;
      float range=length(eye),reach=range*(isShrub?2.:1.);
      float keep=smoothstep(handover.x,handover.y,reach)*(1.-smoothstep(${pointsFrom + 130}.,${cardRange}.,reach));
      if(keep<.02){gl_Position=vec4(2.,2.,2.,1.);return;}
      eye/=range;
      float seed=seedOf(),bare=step(leafShare(),seed*.98+.01);
      vec3 grown=habit(seed);
      sunny.a=daylight?exposureAt(center+vec3(0.,.4*h,0.),vec3(0.,1.,0.),1.):0.;
      ground=vec3(0.);
      if(position.z>.5){
        #ifndef CUTOUT
        if(isShrub)
        #endif
        {gl_Position=vec4(2.,2.,2.,1.);return;}
        // An ellipse thrown by the crown. Pull it along the view ray over
        // the kerbs and slopes that a flat triangle would sink into.
        vec2 away=1.14*sunThrow()*h;
        float shift=length(away);
        vec2 dir=shift>.01?away/shift:vec2(1.,0.);
        vec2 at=foot.xz+.85*away+dir*position.y*(r*.9+.6*shift)+vec2(-dir.y,dir.x)*position.x*r*.95;
        // Quarters cover whole samples, where other shares would show as dots.
        ground=vec3(position.xy,mix(.25,bare>.5?.25:.5,sunny.a)*keep);
        shade.rgb=airlight(eye*range,daylight?vec3(.125,.145,.160):vec3(.012,.016,.028));
        #ifdef SNOW
        shade.rgb=mix(shade.rgb,airlight(eye*range,vec3(.36,.43,.54)*(daylight?1.:.12)),snowCover);
        #endif
        gl_Position=projectionMatrix*viewMatrix*vec4(vec3(at.x,foot.y+.1,at.y)+eye*min(4.,range*.005),1.);
        return;
      }
      vec3 right=normalize(vec3(eye.z,0.,-eye.x)+vec3(.00001,0.,0.)),up=cross(eye,right);
      center.xz+=grown.xy*.063*h;
      float level=length(eye.xz),angle=degrees(asin(clamp(eye.y,0.,1.)));
      float row=angle<${atlas.elevations[1]}.?(angle-${atlas.elevations[0]}.)/${atlas.elevations[1] - atlas.elevations[0]}.:1.+(angle-${atlas.elevations[1]}.)/${atlas.elevations[2] - atlas.elevations[1]}.;
      row=clamp(row,0.,1.999);
      vec3 world=center+right*position.x*${atlas.wide}*r*(1.+grown.z*dot(right.xz,grown.xy)*dot(right.xz,grown.xy))+up*position.y*(${atlas.high}*h*level+${atlas.wide}*r*max(0.,eye.y));
      float turn=seed<.5?-1.:1.;
      float column=isPine?3.:isSpruce&&bare<.5?2.:(isBirch||isLarch?1.:0.)+4.*bare;
      st=vec4((${2 * atlas.spray}.+${atlas.tree[0]}.*(column+.5+.5*position.x*turn))/${atlas.width}.,
        1.-${atlas.tree[1]}.*(floor(row)+.5-.5*position.y)/${atlas.height}.,smoothstep(.3,.7,fract(row)),keep);
      toSun=vec3(turn*dot(right,sunVector),dot(up,sunVector),dot(eye,sunVector));
      vec3 leaf=mix(leafColor(seed,.5)*.88,twigColor()*.85,bare),trunk=barkColor(-.5);
      #ifdef SNOW
      float load=snowCover*(bare>.5?.5:.85*smoothstep(-.7,.4,position.y));
      leaf=mix(leaf,fresh(),load);
      #endif
      vec3 away=eye*range;
      haze=inAir(away,vec3(0.));
      expose(leaf,away,shade.rgb,sunny.rgb);
      vec3 lit;
      expose(bare>.5?mix(trunk,leaf,.4):trunk,away,stem.rgb,lit);
      stem.rgb=mix(stem.rgb,lit,daylight?.35:0.);
      stem.a=bare;
      shade.a=exp2(-range*.0012);
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,
  fragmentShader: `
    ${coveredGLSL}
    uniform sampler2D bough;
    varying vec4 st;
    varying vec4 shade,sunny,stem;
    varying vec3 toSun,ground,haze;
    uniform bool daylight;
    ${leafGLSL}
    void main(){
      if(ground.z>0.){
        float rim=length(ground.xy)+.07*sin(ground.x*11.)*sin(ground.y*9.);
        gl_FragColor=vec4(shade.rgb,covered(ground.z*clamp((.86-rim)/max(.06,fwidth(rim))+.5,0.,1.)));
        return;
      }
      vec4 m=mix(texture2D(bough,st.xy),texture2D(bough,st.xy-vec2(0.,${atlas.tree[1] / atlas.height})),st.z);
      vec3 d=m.rgb/max(.03,m.a);
      vec2 n=2.*d.rg-1.;
      float ndl=dot(vec3(n,sqrt(max(0.,1.-dot(n,n)))),toSun);
      float wood,v=mix(.6,leafLight(d.b,wood),shade.a);
      // A lit side and a dark side give the crown its body from the air.
      float sun=sunny.a*mix(.03,.97,smoothstep(-.25,.9,ndl))*(.45+.85*v);
      // The air in front keeps its glow, whatever the crown does behind it.
      vec3 c=mix((shade.rgb-haze)*(daylight?1.1+.28*n.y:1.),sunny.rgb-haze,sun);
      c=mix(c,stem.rgb-haze,wood*(1.-.75*stem.a))*(.31+1.13*v);
      c=haze+mix(c,twigs(c),stem.a*.75);
      // Dissolve in clumps. An even fade would show as a screen of dots.
      float clump=.5+.25*(sin(st.x*310.)+sin(st.y*170.+st.x*90.))*(1.-wood);
      // Two blended elevations leave a faint fringe, which would show as dots.
      float edge=mix(clamp(2.6*m.a-.62,0.,1.),m.a*.94,stem.a);
      gl_FragColor=vec4(c,covered(edge*clamp(st.w*4.-3.*clump,0.,1.)));
      #ifdef CUTOUT
      // One threshold would close a bare crown to a blot. Scatter it by texel.
      float grit=fract(sin(dot(floor(st.xy*vec2(${atlas.width}.,${atlas.height}.)),vec2(12.99,78.23)))*43758.5);
      if(gl_FragColor.a<mix(.4,.2+.7*grit,stem.a))discard;
      gl_FragColor.a=1.;
      #endif
    }`,
});

// Alpha-to-coverage uses native MSAA samples for fine edges.
export function checkSamples(renderer) {
  if (farMaterial.userData.checked) return;
  farMaterial.userData.checked = true;
  if (renderer.sceneSamples) return;
  // Thousands of crossing sprays cannot be sorted. Use a cutout with a
  // stable depth buffer if the canvas has no MSAA.
  for (const material of [treeMaterial, farMaterial]) {
    material.alphaToCoverage = false;
    material.defines = { CUTOUT: 1 };
    material.needsUpdate = true;
  }
}

// What lies under the trees is asked for before the first of them stands. See
// root-shade.js.
let roots, asked;
export const undergrowth = () => asked ??= import("./root-shade.js").then(({ rootGeometry, rootShade }) => {
  roots = [rootGeometry, rootShade(foliage)];
}).catch((error) => console.warn("Shade under the trees unavailable", error));
// Each level draws from the one list of the trees, and of it only what is in the view
// and what the shader would not throw away. See clipCopies.
const cardGroup = 8, smooth = !compactDevice() || smoothTouch;
const spread = 1.16 * .97 * atlas.wide, conifers = new Set([4, 12, 15, 17, 18]);
function crownBoxes({ count, instanceMatrix: { array: m }, instanceColor: { array: c } }, { array: slope }) {
  const branches = new Float32Array(6 * count), cards = new Float32Array(6 * Math.ceil(count / cardGroup));
  const shade = new Float32Array(6 * count), kinds = new Uint8Array(cards.length / 6);
  const put = (boxes, k, x, z, wide, low, high) => {
    boxes[k] = Math.min(boxes[k], x - wide); boxes[k + 1] = Math.min(boxes[k + 1], low); boxes[k + 2] = Math.min(boxes[k + 2], z - wide);
    boxes[k + 3] = Math.max(boxes[k + 3], x + wide); boxes[k + 4] = Math.max(boxes[k + 4], high); boxes[k + 5] = Math.max(boxes[k + 5], z + wide);
  };
  for (const boxes of [branches, cards, shade]) for (let k = 0; k < boxes.length; k++) boxes[k] = k % 6 < 3 ? Infinity : -Infinity;
  for (let i = 0; i < count; i++) {
    const p = 16 * i, x = m[p + 12], y = m[p + 13], z = m[p + 14], r = Math.hypot(m[p], m[p + 2]), h = m[p + 5], genus = Math.floor(c[3 * i + 2]);
    // Bounds of tests/branchwork.test.js, for the crown that has fewer branches.
    put(branches, 6 * i, x, z, (conifers.has(genus) ? 2.5 : 2.2) * r + .16 * h + .1, y - 1.3 * h - .1, y + 1.3 * h + .1);
    // A card turns with the eye, up to lying flat below it.
    const flat = 1.2 * atlas.high * h + 1.2 * atlas.wide * r;
    let wide = Math.hypot(spread * r, flat) + .1;
    // The strip of a low sun, which the shader stops at four times the height.
    if (genus === shrub || !smooth) wide = Math.max(wide, 9.4 * h + 1.8 * r + 4);
    const k = Math.floor(i / cardGroup);
    put(cards, 6 * k, x, z, wide, y - flat - .1, y + flat + 4);
    kinds[k] |= genus === shrub ? 1 : 2;
    // It lies on the slope of the ground.
    const across = 8.2 * h + 2.4 * r, fall = (Math.abs(slope[3 * i]) + Math.abs(slope[3 * i + 1])) * across + 2, foot = y - 1.143 * h;
    put(shade, 6 * i, x, z, across, foot - fall, foot + fall);
  }
  return { branches, cards, shade, kinds };
}

// How near a crown can be at most, in metres. Seen from above a tile lies within reach
// of its branches long before any tree does. Counted anew every 40 m on the way.
export function nearestCrown({ count, instanceMatrix: { array: m } }, origin) {
  const from = new T.Vector3(Infinity, 0, 0);
  let nearest = 0;
  return (eye) => {
    const moved = eye.distanceTo(from);
    if (moved < 40) return nearest - moved;
    from.copy(eye);
    let least = Infinity;
    for (let k = 0; k < count * 16; k += 16)
      least = Math.min(least, (m[k + 12] + origin.x - eye.x) ** 2 + (m[k + 13] + origin.y - eye.y) ** 2 + (m[k + 14] + origin.z - eye.z) ** 2);
    return nearest = Math.sqrt(least);
  };
}

export function vegetation(
  scene,
  key,
  points,
  streetMask,
  irradiance,
  lightCells,
  prime,
) {
  prepareCrown();
  const [tileX, tileY] = key.split("-").map(Number);
  const x = (tileX - originX) * tileSize,
    z = (tileY - originZ) * tileSize;
  const obj = new T.Object3D(),
    color = new T.Color();
  // Neighbours follow each other in the list. What came from land cover, which
  // overlaps the shore, does not grow in the sea.
  const order = byPlace(points.length / 5, (i) => points[5 * i], (i) => points[5 * i + 1])
    .filter((i) => points[5 * i + 4] || heightAt(x + points[5 * i], z + points[5 * i + 1]) >= 0.3);
  if (!order.length) return () => {};
  const far = new T.InstancedMesh(card, farMaterial, order.length);
  const centres = new T.Box3();
  for (let k = 0; k < order.length; k++) {
    const i = 5 * order[k];
    const u = points[i],
      v = points[i + 1];
    const r = points[i + 2],
      scale = points[i + 3],
      genus = points[i + 4];
    const t = ((u * 17 + v * 5) % 31) / 31;
    const base = greens[genus] ?? [.215, .288, .142];
    const sky = irradiance[i / 5] / 255;
    const direct = 0.69 + 0.31 * sky;
    const hue = 0.023 * Math.sin(u * 1.81 + v * 0.45);
    const ground = heightAt(x + u, z + v);
    obj.position.set(u - halfTile, ground + scale * (genus === shrub ? 0.45 : 1.143), v - halfTile);
    centres.expandByPoint(obj.position);
    obj.scale.set(r, scale, r);
    obj.rotation.y = i;
    obj.updateMatrix();
    far.setMatrixAt(k, obj.matrix);
    far.setColorAt(
      k,
      color.setRGB(
        (base[0] * (0.88 + 0.26 * t) + hue) * direct,
        lightCells[i / 5] + (base[1] * (0.94 + 0.12 * t) + hue * 0.55) * direct,
        genus + (base[2] - 0.012 * t - hue * 0.4) * (0.85 + 0.15 * sky),
      ),
    );
  }
  // Three breaks equal-depth ties by creation order. Keep the cards
  // ahead of the branches throughout the alpha-to-coverage fade.
  const near = new T.InstancedMesh(midTree, treeMaterial, 0);
  far.name = "Tree cards";
  near.name = "Trees";
  near.count = far.count;
  near.instanceMatrix = far.instanceMatrix;
  near.instanceColor = far.instanceColor;
  const under = new T.InstancedMesh(...(roots ?? [new T.BufferGeometry(), undefined]), 0);
  under.name = "Shade of trees";
  under.count = far.count;
  under.instanceMatrix = far.instanceMatrix;
  // Approximate the terrain tangent under the projected canopy to keep
  // its soft footprint attached even on Helsinki's sloping streets.
  for (let k = 0; k < order.length; k++) {
    const i = 5 * order[k], u = x + points[i],
      v = z + points[i + 1];
    under.setColorAt(
      k,
      color.setRGB(
        (heightAt(u + 2, v) - heightAt(u - 2, v)) * 0.25,
        (heightAt(u, v + 2) - heightAt(u, v - 2)) * 0.25,
        // A half says that the crown hangs over the water, where no leaf lies.
        (streetMask[i / 5] ?? 0) + 2 * points[i + 4] + (byWater(u, v, points[i + 2]) ? 0.5 : 0),
      ),
    );
  }
  // They ask for themselves what houses hide, one tree at a time. See clipCopies.
  near.userData.goesBelow = under.userData.goesBelow = true;
  const planted = new T.Group();
  planted.add(near, under);
  // Bound both passes by the original tile, including expanded crowns.
  // Computing from a moving subset would leave stale bounds after a pan.
  far.boundingSphere = centres.getBoundingSphere(new T.Sphere());
  far.boundingSphere.radius += 32;
  near.boundingSphere = under.boundingSphere = far.boundingSphere;
  const boxes = crownBoxes(far, under.instanceColor), at = far.instanceMatrix.array, tint = far.instanceColor.array;
  const away2 = (i, eye) => (at[16 * i + 12] - eye.x) ** 2 + (at[16 * i + 13] - eye.y) ** 2 + (at[16 * i + 14] - eye.z) ** 2;
  const isBush = (i) => tint[3 * i + 2] >= shrub && tint[3 * i + 2] < shrub + 1;
  // Bushes end at half the distance of trees.
  clipCopies(far, cardGroup, checkSamples, cardRange + 1, false, (k, eye) => {
    let close = 0, wide = 0;
    for (const [a, v] of [[0, eye.x], [1, eye.y], [2, eye.z]]) {
      const low = boxes.cards[6 * k + a] - v, high = v - boxes.cards[6 * k + 3 + a];
      close += Math.max(low, high, 0) ** 2;
      wide += Math.max(Math.abs(low), Math.abs(high)) ** 2;
    }
    const share = boxes.kinds[k] & 1 ? .5 : 1, most = boxes.kinds[k] & 2 ? 1 : .5;
    return wide > (share * handover.value.x) ** 2 && close < (most * cardRange) ** 2;
  })(boxes.cards);
  prime?.(far);
  // Vertex rejection still costs every branch vertex on every tree. Use
  // the exact bounds of their anchors to reject entire batches before draw.
  // The cutoffs match the ends of the per-tree fades in the shader.
  const lod = new T.LOD();
  lod.add(planted,far);
  centres.translate(new T.Vector3(x+halfTile,0,z+halfTile));
  lod.position.set(x + halfTile, 0, z + halfTile);
  scene.add(lod);
  const mirrored=reflectGrove(lod, far);
  clipCopies(mirrored, cardGroup)(boxes.cards);
  const dots = crownsAfar(far, speciesGLSL, farMaterial.uniforms, centres);
  lod.add(crownShade(far), dots);
  const middle = far.boundingSphere.center.clone().add(lod.position);
  const reach = nearestCrown(far, lod.position);
  let primary;
  const close=closeGrove(planted, far, x, z);
  // Not where the finest crown stands for it, whose mark is in the first colour.
  clipCopies(near, 1, (renderer) => {
    checkSamples(renderer);
    within(close.range);
  }, branchRange + 40, false, (i, eye) => {
    const d2 = away2(i, eye), bush = isBush(i);
    return d2 < (bush ? branchRange / 2 : branchRange) ** 2 && !(tint[3 * i] > 1 && d2 < (.66 * close.range / (bush ? 2 : 1)) ** 2);
  })(boxes.branches);
  clipCopies(under, 1, null, 300, false, (i, eye) =>
    (at[16 * i + 12] - eye.x) ** 2 + (at[16 * i + 13] - 1.143 * at[16 * i + 5] - eye.y) ** 2 + (at[16 * i + 14] - eye.z) ** 2 < 226 ** 2)(boxes.shade);
  lod.update = camera => {
    const distance = centres.distanceToPoint(camera.position);
    // Branches end 240 m from the middle of a crown or nearer, the shade below it 225 m from the foot.
    planted.visible = distance < 241 && (camera !== primary || reach(camera.position) < 241);
    near.visible = distance < branchRange + 1;
    far.visible = distance < cardRange + 1;
    dots.visible = distance < pointsTo && camera.position.distanceTo(middle) + far.boundingSphere.radius > pointsFrom;
    if (planted.visible) {
      close.draw(camera);
      under.visible = roots && distance < 245;
    }
  };
  return (camera)=>{
    primary = camera;
    mirrored.visible=camera.position.distanceToSquared(lod.position)<2150*2150;
    close.select(camera);
  };
}
