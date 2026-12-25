import { halfTile, tileSize, originX, originZ } from "./domain/grid.js";
import { atlas, shrub, sprayGLSL } from "./domain/foliage-atlas.js";
import { branchView } from "./branch-view.js";
import { groveView } from "./grove-view.js";
import { prepareOnce } from "./prepare.js";
import {streetPhoto} from "./street-photo.js";
import { compactDevice } from "./device.js";
import {reflectGrove} from "./reflected-bank.js";
import { crownsAfar, pointsFrom, pointsTo } from "./crowns-afar.js";
import { crownShade } from "./crown-shade.js";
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
vec3 leafColor(float seed,float id){
 // Maples flare from orange to red, birches and aspens to gold. Oaks rust,
 // while alders drop their leaves green.
 vec3 turned=genus==2.?mix(vec3(.60,.36,.06),vec3(.50,.13,.05),smoothstep(.35,.75,seed)):
  isBirch?vec3(.56,.44,.07):genus==7.||genus==5.?vec3(.40,.25,.08):genus==6.||genus==9.?vec3(.48,.17,.06):
  genus==8.?vec3(.24,.27,.11):vec3(.50,.40,.08);
 bool stays=isPine||isSpruce&&!isLarch;
 // Neither the trees of a street nor the boughs of a tree turn all at once.
 return (.98+.22*seed)*mix(fract(instanceColor),turned*(.85+.3*id),stays?0.:smoothstep(0.,.6,season.y*1.35-.7*seed-.35*id));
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
const branchRange = 240;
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
  },
  side: T.DoubleSide,
  alphaToCoverage: true,
  vertexShader: `
    attribute vec3 birch,spruce,pine;
    attribute vec4 form0,form1,form2,form3;
    uniform float detail;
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
      if(medium)keep=(instanceColor.r>1.?smoothstep(.66,.8,part):1.)*(1.-smoothstep(${branchRange - 25}.,${branchRange}.,range));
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
      const vec3 fresh=vec3(.78,.85,.83);
      vec3 white;
      expose(fresh,eye,snow.rgb,white);
      snow=vec4(mix(snow.rgb,white,sunny.w),wood?n.y:leafy>.5?smoothstep(-.1,.5,n.y)*(.55+.45*fract(id*37.7))*mix(.45,1.,smoothstep(-.15,.25,dot(n,normalize(eye)))):0.);
      fall=vec2(world.y,snowCover);
      #endif
      expose(albedo,eye,shade.rgb,sunny.rgb);
      // The open sky fills shaded foliage from above.
      if(daylight)shade.rgb*=1.16+.2*n.y;
      if(!daylight){
        shade.rgb+=streetLight(center,world.xyz,n)*(leafy>.5?vec3(.62,.52,.18)*(.4+.6*form.w):vec3(.39,.27,.16));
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
        vec4 m=texture(leaves,st.xy,detailBias-(needles?1.2:0.));
        vec3 d=m.rgb/max(.03,m.a);
        float wood,v=mix(.55,leafLight(d.b,wood),shade.a);
        float sun=sunny.a*(.45+.85*v+.6*(d.r-.5)*shade.a);
        vec3 c=mix(shade.rgb,sunny.rgb,sun)*(.62+.71*v);
        c=mix(c+vec3(.16,.19,.05)*sunLight*(max(0.,glow)*v*(1.-wood)),twigs(c),wood);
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
        float cover=glow<0.?min(1.,m.a*1.3)*smoothstep(.02,.09,facing):(needles?m.a*.95:clamp(m.a*1.55-.12,0.,1.))*smoothstep(.12,.32,facing);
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
      const h = 2 * matrices[p+5] + .1;
      bounds.min.set(cx-r, cy-h, cz-r);
      bounds.max.set(cx+r, cy+h, cz+r);
      if (!view.intersectsBox(bounds)) continue;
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
    bough: foliage,
  },
  alphaToCoverage: true,
  vertexShader: `
    ${speciesGLSL}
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
      float keep=smoothstep(${branchRange - 48}.,${branchRange - 25}.,reach)*(1.-smoothstep(${pointsFrom + 130}.,${cardRange}.,reach));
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
      leaf=mix(leaf,vec3(.78,.85,.83),load);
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
        gl_FragColor=vec4(shade.rgb,ground.z*clamp((.86-rim)/max(.06,fwidth(rim))+.5,0.,1.));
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
  if (renderer.sceneSamples || renderer.getContext().getContextAttributes()?.antialias) return;
  // Thousands of crossing sprays cannot be sorted. Use a cutout with a
  // stable depth buffer if the canvas has no MSAA.
  for (const material of [treeMaterial, farMaterial]) {
    material.alphaToCoverage = false;
    material.defines = { CUTOUT: 1 };
    material.needsUpdate = true;
  }
}

// Ground contact and broken shadows. Projected onto the pavement just
// above the draped road layer. Fade before distant shadows become subpixel.
const rootGeometry = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
const rootShade = new T.ShaderMaterial({
  uniforms: { daylight, ...sunUniforms, foliage, waveTime, calm, season },
  transparent: true,
  depthWrite: false,
  vertexShader: `
 varying vec2 delta;
 varying float street;
 varying vec3 origin;
 varying vec2 crown;
 flat varying vec4 thrown;
 flat varying vec2 fading;
 flat varying vec4 shed;
 flat varying float shore;
 void main(){
  float kind=floor(instanceColor.z*.5);
  street=floor(instanceColor.z-2.*kind);
  shore=fract(instanceColor.z);
  // What lies below: the colour of its leaves, or minus the cover of needles.
  shed=kind==2.?vec4(.74,.27,.08,.85):kind==3.||kind==11.||kind==13.?vec4(.80,.62,.13,1.5):kind==7.||kind==5.?vec4(.50,.32,.15,1.):
   kind==6.||kind==9.?vec4(.62,.25,.10,1.4):kind==8.?vec4(.30,.31,.15,1.1):kind==4.?vec4(.34,.225,.135,-.42):
   kind==12.||kind>16.&&kind<19.?vec4(.27,.175,.11,-.72):kind==15.?vec4(.62,.42,.14,-.6):vec4(.78,.60,.17,1.);
  crown=vec2(length(instanceMatrix[0].xyz),instanceMatrix[1].y);
  origin=(modelMatrix*instanceMatrix*vec4(0.,-1.143,0.,1.)).xyz;
  // The far card takes over with its own shadow.
  float range=distance(cameraPosition,origin);
  fading=vec2(1.-smoothstep(140.,225.,range),1.-smoothstep(55.,115.,range));
  if(range>225.){
    gl_Position=vec4(2.,2.,2.,1.);return;
  }
  // Cover the crown's shadow wherever this sun throws it.
  // A crown is as tall as it is wide, so a low sun draws its shadow out.
  vec2 away=1.14*sunThrow()*crown.y,dir=normalize(away);
  thrown=vec4(dir,length(away),length(vec2(crown.x,.614*length(away))));
  float reach=thrown.z+1.21*thrown.w;
  delta=dir*(position.x*(reach+1.33*crown.x)+.5*(reach-1.33*crown.x))+vec2(-dir.y,dir.x)*position.z*2.54*crown.x;
  vec3 p=origin+vec3(delta.x,.049+dot(delta,instanceColor.xy),delta.y);
  // The street bends away from this plane further out. Pull that end along
  // the view ray, which does not move it on the screen.
  p+=normalize(cameraPosition-p)*.012*length(delta);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,
  fragmentShader: `
 uniform bool daylight;
 uniform sampler2D foliage;
 uniform float waveTime;
 uniform vec2 season,calm;
 varying float street;
 varying vec2 delta,crown;
 varying vec3 origin;
 // Direction, distance and half length of the crown's shadow.
 flat varying vec4 thrown;
 flat varying vec2 fading;
 flat varying vec4 shed;
 flat varying float shore;
 ${sunlightGLSL}
 ${sprayGLSL}
 // Fallen leaves, one to a cell of the ground. Neighbouring trees share the
 // cells, so their leaves never lie twice.
 vec4 fallen(vec2 p,float dense){
  vec2 cell=floor(p),q=fract(p)-.5;
  vec3 h=fract(sin(vec3(dot(cell,vec2(12.99,78.23)),dot(cell,vec2(39.35,11.14)),dot(cell,vec2(73.16,52.24))))*43758.5);
  q-=.3*(h.xy-.5);
  float a=h.z*6.283,soft=.03+.7*fwidth(p.x+p.y);
  q=vec2(q.x*cos(a)+q.y*sin(a),q.y*cos(a)-q.x*sin(a))/(.62+.38*h.x);
  // Maples drop stars, the others a blade with a tip, bent about its rib.
  float rim=shed.a<.9?length(q)-.27-.13*cos(5.*atan(q.y,q.x)):abs(q.y+.35*(h.z-.5)*q.x*q.x*4.)-.23*(1.-q.x*q.x*5.6)*(1.1+q.x);
  float on=step(h.y,dense)*(1.-smoothstep(-soft,soft,rim));
  float rib=1.-smoothstep(0.,.03+soft,abs(q.y));
  return vec4(mix(vec3(.42,.29,.17),shed.rgb,h.x*(.45+.55*season.x))*(.86+.5*q.y*(h.z-.3)+.2*rib),on);
 }
 void main(){
 float d=length(delta);
 float shade=.68*(1.-smoothstep(.11,.66,d))+.15*exp(-d*.8);
 if(daylight){
   vec2 fall=thrown.xy,side=vec2(-fall.y,fall.x);
   vec2 q=vec2(dot(delta,fall),dot(delta,side));
   float trunk=1.-smoothstep(.05,.17,length(vec2(q.x-clamp(q.x,0.,thrown.z),q.y)));
   q.x-=thrown.z;
   float blown=waveTime-calm.x;
   q+=.043*sin(dot(origin.xz,vec2(.34,.23))-blown*1.52);
   vec2 st=q/vec2(thrown.w,crown.x);
   float leaves=1.-smoothstep(.47,1.21,length(st)+.07*sin(q.x*5.)*sin(q.y*4.));
   bool leafy=season.x>.5;
   float span=leafy?.105:.21;
   vec2 dx=dFdx(st)*span,dy=dFdy(st)*span;
   // Most of a long card is bare. Nothing is read there.
   if(max(leaves,trunk)>.004){
    // Broken light under leaves, or the lace of a bare crown.
    if(leaves>0.){
     vec2 one=clamp(st*.42+.5,.03,.97),two=clamp(mat2(.31,-.27,.27,.31)*st+.5+.011*sin(blown*vec2(1.9,2.3)+origin.xz),.03,.97);
     float mottling=textureGrad(foliage,leafy?leafySpray(one,0.):bareSpray(one,false),dx,dy).a;
     mottling+=textureGrad(foliage,leafy?leafySpray(two,0.):bareSpray(two,false),dx,dy).a;
     leaves*=.38+.53*mottling;
    }
    // One comparison will do under so soft a shadow.
    sunCoarse=true;
    sunTrees=0.;
    shade=max(shade,(.29*leaves+.33*trunk)*exposureAt(origin+vec3(delta.x,.4,delta.y),vec3(0.,1.,0.),1.)*min(1.,sunLight.r)*sunThrown());
   }
 }
 // Street register entries get a ventilated iron collar. Filter the
 // concentric slots by pixel footprint at shallow viewing angles.
 float pixel=max(.001,fwidth(d));
 float outer=clamp(.53+.08*crown.x,.66,.97);
 float rim=1.-smoothstep(outer-pixel,outer+pixel,d);
 float collar=street*rim*fading.y;
 vec3 color=vec3(.036,.054,.072);
 if(collar>.001){
   float ring=abs(fract(d*16.)-.5);
   float holes=1.-smoothstep(.11,.23,ring);
   holes*=smoothstep(.03,.07,abs(fract(atan(delta.y,delta.x)*2.54648)-.5));
   holes=mix(holes,.28,smoothstep(.011,.068,pixel));
   vec3 iron=vec3(.247,.255,.263)*(1.-.77*holes);
   iron+=.11*smoothstep(outer-.045,outer-.023,d);
   vec3 soil=vec3(.172,.127,.089);
   float inside=max(.29,crown.x*.102);
   vec3 grate=mix(soil,iron,smoothstep(inside-pixel,inside+pixel,d));
   color=mix(color,grate*(daylight?1.:.45)*(1.-shade*.63),collar);
   shade=max(shade,collar);
 }
 // Grass does not grow up to the trunk. Between the roots lies trodden earth.
 float range=length(cameraPosition-origin),bearing=atan(delta.y,delta.x+1e-5);
 vec2 at=origin.xz+delta;
 float grit=.5+.25*(sin(at.x*31.+4.*sin(at.y*17.))+sin(at.y*29.+4.*sin(at.x*19.)));
 grit=mix(grit,.5,smoothstep(.02,.08,pixel));
 float ragged=.11*crown.x+.16+.11*sin(bearing*2.+origin.x*3.)+.07*sin(bearing*5.+origin.z)+.34*(grit-.5);
 float open=1.;
 #ifdef SNOW
 open-=snowCover;
 #endif
 float earth=(1.-street)*open*(1.-smoothstep(ragged-.3-pixel,ragged+.3+pixel,d))*fading.y;
 // Needles lie all year, thickest near the trunk.
 vec3 ground=vec3(.292,.243,.180)*(.75+.5*grit);
 float carpet=max(0.,-shed.a)*open*(1.-street)*(1.-smoothstep(.35,1.15,d/crown.x+.35*(grit-.5)))*(.55+.45*grit);
 ground=mix(ground,shed.rgb*(.7+.6*grit),carpet/max(.001,max(carpet,earth)));
 earth=max(earth*.86,carpet*fading.x);
 color=mix(color,ground*(daylight?1.1-.45*shade:.2),earth);
 shade=mix(shade,1.,earth*.9);
 // The city rakes most of them up before winter.
 float litter=season.y*(1.-.7*season.x)*(1.-smoothstep(130.,200.,range))*(1.-collar)*step(0.,shed.a);
 #ifdef SNOW
 litter*=1.-snowCover;
 #endif
 if(litter>0.){
  // The wind gathers them in drifts.
  litter*=1.15+.55*sin(at.x*.9+2.*sin(at.y*.6))*sin(at.y*1.1+origin.x);
  float dense=litter*(.14+1.5*season.x+.12*exp(-3.*d/crown.x))*(1.-smoothstep(.5,1.35,d/crown.x+shore));
  float fine=.72+.28*shed.a;
  vec4 leaf=fallen(at*7.7*fine,dense),under=fallen(at.yx*9.1*fine+.5,dense);
  leaf.rgb=mix(under.rgb,leaf.rgb,leaf.a);
  leaf.a=max(leaf.a,under.a);
  // Too small for a pixel, they only tint the grass.
  leaf=mix(leaf,vec4(mix(vec3(.42,.29,.17),shed.rgb,.3),.5*min(1.,dense)),smoothstep(.03,.08,pixel));
  color=mix(color,leaf.rgb*(daylight?1.-.6*shade:.2),leaf.a);
  shade=max(shade,.9*leaf.a);
 }
 #ifdef SNOW
 // Snow throws light into the shade, also into the hollow round a trunk.
 float hollow=snowCover*(1.-collar);
 shade*=1.-.45*hollow;
 color=mix(color,daylight?vec3(.10,.145,.24):color,hollow);
 #endif
 gl_FragColor=vec4(color,shade*fading.x);
 }`,
});
// Keep a 40 m guard band around the camera. Within it the GPU handles
// the exact crossfade, without rescanning trees or uploading transforms.
// Update the fine-tree membership bits independently of the transforms.
function branchBatch(near, source, origin) {
  const guard = 40;
  const previous = new T.Vector3(Infinity, 0, 0);
  const indices = new Uint32Array(source.count);
  near.instanceMatrix.setUsage(T.DynamicDrawUsage);
  near.instanceColor = new T.InstancedBufferAttribute(
    new Float32Array(source.count * 3), 3,
  ).setUsage(T.DynamicDrawUsage);
  let version = -1, revision = -1;
  const view = branchView(branchRange + 1);
  return (camera, filter) => {
    const eye = camera.position;
    if (view.refresh(camera, filter) || revision !== near.instanceMatrix.version || eye.distanceToSquared(previous) >= guard * guard) {
      previous.copy(eye);
      const m = source.instanceMatrix;
      const x = eye.x - origin.x, z = eye.z - origin.z;
      near.count = 0;
      for (let i = 0; i < source.count; i++) {
        const k = i * 16;
        const d2 = (m.array[k + 12] - x) ** 2 +
          (m.array[k + 13] - eye.y) ** 2 + (m.array[k + 14] - z) ** 2;
        const end = source.instanceColor.getZ(i) < shrub ? branchRange : branchRange / 2;
        if (d2 > (end + guard + 1) ** 2) continue;
        if (view.outside(m.array[k + 12] + origin.x, m.array[k + 13], m.array[k + 14] + origin.z)) continue;
        indices[near.count] = i;
        near.instanceMatrix.copyAt(near.count++, m, i);
      }
      near.visible = near.count > 0;
      near.instanceMatrix.clearUpdateRanges();
      near.instanceMatrix.addUpdateRange(0, near.count * 16);
      near.instanceMatrix.needsUpdate = true;
      revision = near.instanceMatrix.version;
      version = -1;
    }
    if (version === source.instanceColor.version || !near.count) return;
    version = source.instanceColor.version;
    for (let i = 0; i < near.count; i++)
      near.instanceColor.copyAt(i, source.instanceColor, indices[i]);
    near.instanceColor.clearUpdateRanges();
    near.instanceColor.addUpdateRange(0, near.count * 3);
    near.instanceColor.needsUpdate = true;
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
  const far = new T.InstancedMesh(card, farMaterial, points.length / 5);
  const centres = new T.Box3();
  for (let i = 0; i < points.length; i += 5) {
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
    // Estimated trees come from land cover, which overlaps the shore.
    if (ground < 0.3 && !genus) obj.position.y = -90;
    else centres.expandByPoint(obj.position);
    obj.scale.set(r, scale, r);
    obj.rotation.y = i;
    obj.updateMatrix();
    far.setMatrixAt(i / 5, obj.matrix);
    far.setColorAt(
      i / 5,
      color.setRGB(
        (base[0] * (0.88 + 0.26 * t) + hue) * direct,
        lightCells[i / 5] + (base[1] * (0.94 + 0.12 * t) + hue * 0.55) * direct,
        genus + (base[2] - 0.012 * t - hue * 0.4) * (0.85 + 0.15 * sky),
      ),
    );
  }
  // Three breaks equal-depth ties by creation order. Keep either far
  // batch ahead of the branches throughout the alpha-to-coverage fade.
  const partial = new T.InstancedMesh(far.geometry, far.material, 0);
  const near = new T.InstancedMesh(midTree, treeMaterial, far.count);
  const roots = new T.InstancedMesh(rootGeometry, rootShade, 0);
  roots.count = far.count;
  roots.instanceMatrix = far.instanceMatrix;
  // Approximate the terrain tangent under the projected canopy to keep
  // its soft footprint attached even on Helsinki's sloping streets.
  for (let i = 0; i < points.length; i += 5) {
    const u = x + points[i],
      v = z + points[i + 1];
    roots.setColorAt(
      i / 5,
      color.setRGB(
        (heightAt(u + 2, v) - heightAt(u - 2, v)) * 0.25,
        (heightAt(u, v + 2) - heightAt(u, v - 2)) * 0.25,
        // A half says that the crown hangs over the water, where no leaf lies.
        (streetMask[i / 5] ?? 0) + 2 * points[i + 4] + (byWater(u, v, points[i + 2]) ? 0.5 : 0),
      ),
    );
  }
  roots.frustumCulled = false;
  const planted = new T.Group();
  planted.add(near, roots);
  // Bound both passes by the original tile, including expanded crowns.
  // Computing from a moving subset would leave stale bounds after a pan.
  far.boundingSphere = centres.getBoundingSphere(new T.Sphere());
  far.boundingSphere.radius += 32;
  near.boundingSphere = far.boundingSphere;
  far.onBeforeRender = checkSamples;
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
  const branches = branchBatch(near, far, lod.position);
  const canopyView = groveView(far, lod.position, near, partial);
  const dots = crownsAfar(far, speciesGLSL, farMaterial.uniforms);
  lod.add(canopyView.partial, crownShade(far), dots);
  const middle = far.boundingSphere.center.clone().add(lod.position);
  let primary;
  const close=closeGrove(planted, far, x, z);
  near.onBeforeRender = (renderer) => {
    checkSamples(renderer);
    within(close.range);
  };
  lod.update = camera => {
    const distance = centres.distanceToPoint(camera.position);
    planted.visible = distance < branchRange + 1;
    far.visible = distance < cardRange + 1;
    dots.visible = distance < pointsTo && camera.position.distanceTo(middle) + far.boundingSphere.radius > pointsFrom;
    // Secondary passes retain the complete source in its original order.
    canopyView.partial.visible = false;
    // Only rides benefited from packing the two levels simultaneously.
    if (far.visible && camera === primary && (!planted.visible || camera.userData.riding))
      canopyView.update(camera, planted.visible);
    if (planted.visible) {
      close.draw(camera);
      branches(camera, primary === camera || camera.isGlazingCamera === true);
      roots.visible = distance < 245;
    }
  };
  return (camera)=>{
    primary = camera;
    mirrored.visible=camera.position.distanceToSquared(lod.position)<2150*2150;
    close.select(camera);
  };
}
