import { halfTile, tileSize, originX, originZ } from "./domain/grid.js";
import { branchView } from "./branch-view.js";
import { groveView } from "./grove-view.js";
import { prepareOnce } from "./prepare.js";
import {streetPhoto} from "./street-photo.js";
import { compactDevice } from "./device.js";
import {reflectGrove} from "./reflected-bank.js";
import { crownMesh, leafySpray } from "./branchwork.js";
import * as T from "three";
import { daylight } from "./lighting.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { atmosphereGLSL, waveTime } from "./look.js";
import { heightAt } from "./terrain.js";

// Each RGB bough stores two components of a leaf normal and the diffuse
// response. The fourth channel is alpha-to-coverage, including mip levels.
const boughMap = new T.TextureLoader().load("/bough.png");
boughMap.premultiplyAlpha = true;
const bark = { value: null };
let loadingBark = false;
function requestBark() {
  if (loadingBark) return;
  loadingBark = true;
  streetPhoto("/bark.webp", true, (texture) => {
    texture.wrapS = texture.wrapT = T.RepeatWrapping;
    texture.anisotropy = 4;
    bark.value = texture;
    fineMaterial.uniforms.hasBark.value = true;
  });
}

// Cluster centres stay in tree space, so orbiting reveals real depth.
// The little planes around each centre always face the camera.
function canopy(close) {
  const xyz = [],
    corners = [],
    indices = [];
  function bough(x, y, z, r, angle) {
    const first = xyz.length / 3;
    for (const [u, v] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      // Match the branch fans in crownMesh. The instance origin sits
      // below the foliage centre, about a third of a tree scale lower.
      xyz.push(x, .32 + .80 * y, z);
      corners.push(u, v, r * .86, angle);
    }
    indices.push(first, first + 1, first + 2, first, first + 2, first + 3);
  }
  function branch(start, end, base, tip) {
    const first = xyz.length / 3;
    const axis = end.clone().sub(start).normalize();
    const right = axis
      .clone()
      .cross(new T.Vector3(1, 0, 0))
      .normalize();
    const across = axis.clone().cross(right);
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 0.4;
      const n = right
        .clone()
        .multiplyScalar(Math.cos(a))
        .addScaledVector(across, Math.sin(a));
      for (const [p, r] of [
        [start, base],
        [end, tip],
      ]) {
        xyz.push(...p.clone().addScaledVector(n, r).toArray());
        corners.push(n.x, n.z, -1, 0);
      }
      const j = first + i * 2,
        k = first + ((i + 1) % 5) * 2;
      indices.push(j, k, k + 1, j, k + 1, j + 1);
    }
  }
  if (close) {
    branch(
      new T.Vector3(0, -1.23, 0),
      new T.Vector3(0.025, -0.18, 0.026),
      0.059,
      0.028,
    );
    for (let i = 0; i < 4; i++) {
      const a = i * 2.39996;
      branch(
        new T.Vector3(0.01, -0.86 + i * 0.093, 0.012),
        new T.Vector3(0.5 * Math.cos(a), -0.13, 0.5 * Math.sin(a)),
        0.03,
        0.009,
      );
    }
  }
  // The two draws overlap only across the shader's 181–293 m crossfade.
  // Negative card angles mark the cheap crown.
  if (close) {
    for (let i = 0; i < 15; i++) {
      const a = 2.39996 * i, t = (i + .5) / 15;
      const r = .65 * Math.sqrt(4 * t * (1 - t));
      bough(Math.cos(a) * r, (t - .5) * 1.27, Math.sin(a) * r,
        .458 + .123 * Math.sin(i * 7.23), a);
    }
    bough(0, 0, 0, .82, .39);
  } else {
    for (let i = 0; i < 4; i++) {
      const a = 2.39996 * i, t = (i + .5) / 4;
      const r = .44 * Math.sqrt(4 * t * (1 - t));
      bough(Math.cos(a) * r, (t - .5) * .88, Math.sin(a) * r, .89, -1-a);
    }
    bough(0, 0, 0, .82, -1.39);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute("cluster", new T.Float32BufferAttribute(corners, 4));
  g.setIndex(indices);
  // Vertex positions store centres only. Include the expanded crown in culling.
  g.boundingSphere = new T.Sphere(new T.Vector3(), 1.42);
  return g;
}

// All three distances share the same lamp, trunk anchor and albedo.
// Green's integer part holds the lamp cell. Blue's holds the genus.
const streetBounce = `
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
`;
let fineTree;
const leafMap = {value:null};
const prepareCrown = prepareOnce(() => { fineTree = crownMesh(); });
const prepareLeaves = prepareOnce(() => { leafMap.value = leafySpray(); });
const radius =
  compactDevice() ? 53 : 91;
const fineMaterial = new T.ShaderMaterial({
  uniforms: {
    daylight,
    waveTime,
    ...sunUniforms,
    leaves: leafMap,
    bark,
    hasBark: { value: false },
  },
  side: T.DoubleSide,
  alphaToCoverage: true,
  vertexShader: `
    uniform bool daylight;
    uniform float waveTime;
    ${streetBounce}
    ${sunlightGLSL}
    ${atmosphereGLSL}
    varying vec2 st;
    varying vec3 tint;
    varying vec3 illumination;
    varying float detail;
    void main(){
      mat4 placement=modelMatrix*instanceMatrix;
      vec3 center=placement[3].xyz;
      detail=1.-smoothstep(${radius - 30}.,${radius}.,distance(cameraPosition,center));
      vec3 p=position;
      st=uv;
      bool wood=uv.x<0.;
      // Spread quantized MSAA / cutout thresholds across leaf fans.
      // Object-space weights stay attached to the tree through wind and pans.
      if(wood){
        // The entire woody mesh is clipped below .47 - .30*.56.
        if(detail<=.30){gl_Position=vec4(2.,2.,2.,1.);return;}
        detail+=.30*clamp(position.y+.66,-.56,.56);
      }
      else detail+=detail*(1.-detail)*1.95*(fract(dot(position,vec3(19.3,37.7,11.1)))-.5);
      float seed=instanceMatrix[0].x+instanceMatrix[2].x;
      float spread=smoothstep(-.86,.34,p.y);
      float genus=floor(instanceColor.b);
      bool birch=genus==3.;
      bool pine=genus==4.||genus==12.||genus==15.||genus==17.||genus==18.;
      float branch=length(p.xz);
      float reach=smoothstep(.15,.83,branch);
      p.y+=reach*(.088*sin(seed+5.*p.z+3.*p.x)-(birch?.18:.025));
      p.xz*=1.+reach*(.088*sin(seed*3.+4.*p.y)+(genus==7.?.138:0.));
      if(genus==13.)p.y-=.37*reach*reach;
      if(pine)p.xz*=.91-.63*p.y;
      p.xz+=spread*vec2(.076*sin(3.*p.y+seed),.065*cos(4.*p.y+seed));
      float gust=waveTime*1.52-dot(center.xz,vec2(.34,.23));
      float wind=sin(gust)+.3*sin(2.94*gust+3.*p.y);
      p.xz+=spread*vec2(.012,.006)*wind;
      vec4 world=placement*vec4(p,1.);
      if(!wood)world.y+=uv.y*.019*sin(gust*3.+dot(position.xz,vec2(8.,4.)));
      vec3 n=normalize(mat3(placement)*normal);
      float ndl=dot(n,sunVector);
      float beam=daylight?exposureAt(world.xyz,vec3(0.,1.,0.),1.):0.;
      float upper=smoothstep(-.48,.78,p.y);
      vec3 view=normalize(cameraPosition-world.xyz);
      if(wood){
        float root=smoothstep(-1.15,-1.,p.y);
        float sky=.44+.56*root;
        float direct=max(ndl,0.)*beam*(.62+.38*upper);
        tint=daylight?vec3(.269,.226,.188)*(.72+direct)*sky:vec3(.093,.086,.091)*sky;
        float white=birch?1.-smoothstep(-.8,.4,p.y):0.;
        tint=mix(tint,daylight?vec3(.71,.70,.645)*(.76+.5*direct)*sky:vec3(.21,.22,.26)*sky,white);
        // Preserve the tangent direction for normal mapping around the trunk.
        vec3 tangent=normalize(vec3(n.z,0.,-n.x)+vec3(.0001,0.,0.));
        illumination=vec3(white,root,beam*dot(sunVector,tangent));
        st.y*=.125*length(placement[1].xyz);
        st.y+=fract(seed*.317);
        st.x=-1.-(st.x+2.)*2.;
      }else{
        float occlusion=.54+.28*upper+.18*smoothstep(.22,.96,length(p.xz));
        vec3 base=fract(instanceColor);
        float scatter=pow(max(0.,dot(-view,sunVector)),4.);
        float transmission=beam*scatter*(.54+.46*upper);
        illumination=vec3(beam*max(ndl,0.),transmission,occlusion);
        tint=daylight?base*vec3(.64,.74,.72):base*vec3(.31,.38,.68);
      }
      #ifdef SNOW
      if(!wood&&!pine){
        // Broadleaf crowns stand bare. The branch mesh stays.
        detail*=1.-snowCover;
        if(detail<.03){gl_Position=vec4(2.,2.,2.,1.);return;}
      }else{
        float load=snowCover*smoothstep(-.05,.55,n.y)*(wood?.88*smoothstep(-1.1,-.6,p.y):.92);
        tint=mix(tint,daylight?vec3(.93,.96,1.02)*(.72+.28*beam):vec3(.21,.26,.38),load);
        if(!wood)illumination.xy*=1.-.8*load;
      }
      #endif
      if(!daylight){
        float pool=streetLight(center,world.xyz,n);
        tint+=pool*(wood?vec3(.39,.245,.14):vec3(.53,.44,.092));
      }
      tint=airlight(cameraPosition-world.xyz,tint);
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,
  fragmentShader: `
    uniform sampler2D leaves,bark;
    uniform bool hasBark;
    varying vec2 st;
    varying vec3 tint;
    varying vec3 illumination;
    varying float detail;
    void main(){
      if(st.x<0.){
        // Retire the trunk from ground to crown as its replacement grows.
        if(detail<=.47)discard;
        float grain=sin(97.*st.x+2.3*sin(28.*st.x+st.y*6.)+.78*sin(st.y*14.));
        float ridges=sin(192.*st.x+.71*grain+sin(st.y*16.));
        float split=sin(63.*st.x+2.7*sin(11.*st.y+st.x*47.)+.53*sin(st.y*56.));
        float marks=smoothstep(.77,1.,sin(st.y*173.+.52*split))*smoothstep(.26,.68,grain);
        float fissures=.15*grain+.15*ridges+.14*split;
        float surface=1.+mix(fissures,-.78*marks+.12*grain,illumination.x)*(1.-smoothstep(.004,.045,fwidth(st.x)));
        if(hasBark){
          vec3 b=texture2D(bark,vec2(-st.x,st.y)).rgb;
          float l=dot(b,vec3(.299,.587,.114));
          vec2 slope=b.rb-l;
          float relief=dot(slope,vec2(illumination.z,.55));
          float rough=clamp(.99+1.54*(l-.502)+.81*relief,.29,1.81);
          surface*=mix(rough,1.,illumination.x*.84);
        }
        gl_FragColor=vec4(tint*surface,1.);
        return;
      }
      vec4 m=texture2D(leaves,st);
      float coverage=smoothstep(.085,.72,m.a)*detail;
      #ifdef CUTOUT
      if(coverage<.4)discard;
      #else
      if(coverage<.025)discard;
      #endif
      vec3 data=m.rgb/max(.03,m.a);
      float direct=illumination.x;
      float sky=illumination.z;
      float variation=.49+.79*data.r;
      vec3 surface=tint*(.94+.28*(data.g-.5))*variation;
      surface+=vec3(.263,.339,.124)*sunLight*(direct+.18*direct*data.g)*variation;
      surface+=vec3(.28,.29,.04)*sunLight*illumination.y*data.r;
      gl_FragColor=vec4(mix(tint*.55,surface,data.b)*sky,coverage);
    }`,
});

// Compact the camera neighbourhood into a single draw. The same membership
// flag suppresses the low-detail crown so rapid pans cannot open gaps.
function closeGrove(parent, source, x, z) {
  const limit = Math.min(source.count, radius < 60 ? 64 : 128);
  const details = new T.InstancedMesh(fineTree, fineMaterial, limit);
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
  let selectedCount = 0;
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
    // A fan's maximum alpha is d + .975*d*(1-d), d=smoothstep(0,30,inset).
    // For the outer 9.1 m this stays below the .4 cutout, and for
    // the outer 1.98 m below .025 even with MSAA. Wood ends sooner.
    const visibleRadius = radius - (fineMaterial.alphaToCoverage ? 1.98 : 9.1);
    for (let k = 0; k < selectedCount; k++) {
      const i = previous[k], p = i * 16;
      const cx = matrices[p+12] + x + halfTile;
      const cy = matrices[p+13];
      const cz = matrices[p+14] + z + halfTile;
      // Beyond the end of the fade every leaf and trunk is discarded.
      const far = (cx - camera.position.x) ** 2 + (cy - camera.position.y) ** 2 +
        (cz - camera.position.z) ** 2 > visibleRadius * visibleRadius;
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
          if (distance2(i) < (reach + guard + 1) ** 2) candidates[candidateCount++] = i;
      }
      for (let k = 0; k < candidateCount; k++) {
        const i = candidates[k];
        if (distance2(i) < reach * reach) near.push(i);
      }
      if (near.length > limit) {
        near.sort(nearest);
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
      // Bound the vertex shader's spread, droop, pine taper and wind.
      // See tests/branchwork.test.js for the envelope of the actual crown.
      const genus = Math.floor(colors.getZ(i));
      const pine = genus === 4 || genus === 12 || genus === 15 || genus === 17 || genus === 18;
      extent[k] = (pine ? 2.5 : 1.65) * Math.hypot(matrices[i*16], matrices[i*16+2]) + .1;
      selectedColors[3*k] = colors.getX(i);
      selectedColors[3*k+1] = colors.getY(i);
      selectedColors[3*k+2] = colors.getZ(i);
      colors.setX(i, selectedColors[3*k] + 1);
    }
    colors.needsUpdate = true;
    if (selectedCount) requestBark();
  }
  return { select, draw };
}

const branchRange = 293;
const nearTree = canopy(true),
  farTree = canopy(false);
const material = new T.ShaderMaterial({
  uniforms: {
    daylight,
    waveTime,
    ...sunUniforms,
    bough: { value: boughMap },
  },
  alphaToCoverage: true,
  vertexShader: `
    attribute vec4 cluster;
    uniform float waveTime;
    ${streetBounce}
    ${sunlightGLSL}
    uniform bool daylight;
    varying vec4 offset;
    varying vec3 tint;
    varying vec3 growth;
    varying float wood,coverage;
    varying vec2 turn;
    #ifdef SNOW
    varying float bare;
    #endif
    ${atmosphereGLSL}
    void main(){
      vec3 center=(modelMatrix*instanceMatrix)[3].xyz;
      float keep=instanceColor.r>1.?smoothstep(${radius - 30}.,${radius}.,distance(cameraPosition,center)):1.;
      float rangeToTree=distance(cameraPosition,center);
      float coarse=smoothstep(181.,${branchRange}.,rangeToTree);
      keep*=cluster.w<0.?coarse:1.-coarse;
      keep*=1.-smoothstep(1240.,1600.,rangeToTree);
      if(keep<.001){gl_Position=vec4(2.,2.,2.,1.);return;}
      coverage=keep;
      vec3 anchor=position;
      float genus=floor(instanceColor.b);
      bool conifer=genus==4.||genus==12.||genus==15.||genus==17.||genus==18.;
      float seed=instanceMatrix[0].x+instanceMatrix[2].x;
      float spread=1.;
      if(cluster.z>0.){
        float phase=seed+3.1*position.z+5.3*position.x;
        float reach=smoothstep(.03,.52,length(position.xz));
        spread=1.+.21*sin(phase*3.+position.y*4.1);
        anchor.xz*=1.+reach*(.19*sin(phase+4.*position.y)+(genus==7.?.15:0.));
        anchor.y+=reach*(.15*cos(phase)-(genus==3.?.18:genus==13.?.30:.025));
        anchor.xz+=smoothstep(-.86,.34,anchor.y)*vec2(.11*sin(seed+3.*anchor.y),.10*cos(seed+4.*anchor.y));
        if(conifer)anchor.xz*=.96-.49*anchor.y;
      }
      vec4 world=modelMatrix*instanceMatrix*vec4(anchor,1.);
      vec2 d=cameraPosition.xz-world.xz;
      float nearWeight=1.-smoothstep(80.,290.,length(d));
      if(cluster.z>0.&&nearWeight>0.){
        float phase=dot(world.xz,vec2(.31,.18))-1.6*waveTime;
        float gust=sin(phase)+.39*sin(phase*2.7+world.y);
        world.xz+=nearWeight*vec2(.043,.024)*gust*(.77+.53*position.y);
      }
      vec4 camera=viewMatrix*world;
      wood=step(cluster.z,0.);
      #ifdef SNOW
      bare=0.;
      #endif
      if(wood>.5){
        if(keep<.30){gl_Position=vec4(2.,2.,2.,1.);return;}
        vec3 n=mat3(instanceMatrix)*vec3(cluster.x,0.,cluster.y);
        float diffuse=max(0.,dot(normalize(n),sunVector));
        tint=daylight ? vec3(.26,.205,.157)*(.68+.73*diffuse) : vec3(.055,.058,.068);
        if(genus==3.) tint=mix(tint,daylight?vec3(.62,.61,.56):vec3(.21,.22,.26),1.-smoothstep(-.8,.4,position.y));
        growth=vec3(0.);turn=vec2(1.,0.);
        offset=vec4(0.);
        coverage-=.30*clamp(position.y+.66,-.56,.56);
      }else{
        coverage+=keep*(1.-keep)*(.47*cluster.x+.31*cluster.y+.21*(fract(cluster.w*3.71)-.5));
        float a=(cluster.w<0.?-1.-cluster.w:cluster.w)+instanceMatrix[0].z;
        float c=cos(a),s=sin(a);
        float radius=length(instanceMatrix[0].xyz);
        turn=vec2(c,s);
        offset=vec4(mat2(c,s,-s,c)*cluster.xy,cluster.xy);
        float extent=cluster.z*(conifer?.95-.46*anchor.y:1.04);
        camera.xy+=offset.xy*radius*extent*spread;
        growth=mat3(instanceMatrix)*anchor/radius;
        tint=fract(instanceColor)*(daylight?vec3(1.):vec3(.39,.50,.84));
        #ifdef SNOW
        float crown=smoothstep(-.25,.75,growth.y);
        if(conifer)tint=mix(tint,daylight?vec3(.78,.83,.88):vec3(.17,.21,.31),snowCover*.72*crown);
        else{
          tint=mix(tint,(daylight?vec3(.62,.66,.73):vec3(.15,.175,.25))*(1.+.42*crown),snowCover);
          coverage*=1.-.30*snowCover;bare=snowCover;
        }
        #endif
      }
      if(daylight&&nearWeight>0.){
        float sky=exposureAt(world.xyz,vec3(0.,1.,0.),1.);
        tint*=mix(vec3(1.),vec3(.53,.61,.76),(1.-sky)*nearWeight);
      }
      if(!daylight&&nearWeight>0.){
        vec3 face=wood>.5?normalize(mat3(instanceMatrix)*vec3(cluster.x,0.,cluster.y)):normalize(growth+vec3(.01,.06,0.));
        float pool=streetLight(center,world.xyz,face);
        tint+=nearWeight*pool*(wood>.5?vec3(.39,.245,.14):vec3(.44,.35,.08));
      }
      tint=airlight(cameraPosition-world.xyz,tint);
      gl_Position=projectionMatrix*camera;
    }`,
  fragmentShader: `
    uniform sampler2D bough;
    uniform bool daylight;
    varying vec4 offset;
    varying vec3 tint;
    varying vec3 growth;
    varying float wood,coverage;
    varying vec2 turn;
    #ifdef SNOW
    varying float bare;
    #endif
    void main(){
      // Both MSAA coverage and the blended fallback respect zero alpha.
      // Avoid discard here so dense foliage can still use early depth tests.
      if(wood>.5){gl_FragColor=vec4(tint,step(.47,coverage));return;}
      vec4 leaf=texture2D(bough,offset.zw*.5+.5);
      #ifdef SNOW
      // Bare crowns: frosted twigs fan out from the middle of the card.
      vec2 fan=vec2(atan(offset.w,offset.z)*9.,length(offset.zw)*7.);
      float twig=abs(sin(fan.x+1.3*sin(fan.y*1.7)+growth.x*9.))*abs(sin(fan.x*2.3-fan.y+growth.z*7.));
      leaf*=bare>.5?1.-smoothstep(.12,.40,twig)*(1.-smoothstep(.04,.30,fwidth(fan.x))):1.;
      #endif
      vec3 decoded=leaf.rgb/max(leaf.a,.01);
      float diffuse=decoded.b;
      vec2 bump=mat2(turn.x,turn.y,-turn.y,turn.x)*(2.*decoded.rg-1.);
      vec3 lobe=vec3(offset.xy,sqrt(max(.01,1.-dot(offset.xy,offset.xy))))*mat3(viewMatrix);
      vec3 n=normalize(growth+.42*lobe+.89*vec3(bump,0.)*mat3(viewMatrix));
      float light=max(0.,dot(n,sunVector));
      float occlusion=clamp(.86+.28*growth.y,.57,1.);
      vec3 lit=tint*((.74+light*.65)*occlusion)*(.32+diffuse*1.21);
      if(daylight)lit+=vec3(.047,.031,.003)*light*diffuse*occlusion;
      gl_FragColor=vec4(lit,smoothstep(.04,.77,leaf.a)*coverage);
    }`,
});

// Alpha-to-coverage uses native MSAA samples for fine edges. When a browser
// declines MSAA, composite soft coverage rather than cutting holes in leaves.
export function checkSamples(renderer) {
  if (material.userData.checked) return;
  material.userData.checked = true;
  if (!renderer.sceneSamples && !renderer.getContext().getContextAttributes()?.antialias) {
    fineMaterial.alphaToCoverage = false;
    // Thousands of crossing planes cannot be sorted per leaf. Use a
    // cutout with a stable depth buffer if the canvas has no MSAA.
    fineMaterial.defines = { CUTOUT: 1 };
    fineMaterial.needsUpdate = true;
    material.alphaToCoverage = false;
    material.transparent = true;
    material.depthWrite = false;
    material.needsUpdate = true;
  }
}

// Ground contact and broken shadows. Projected onto the pavement just
// above the draped road layer. Fade before distant shadows become subpixel.
const rootGeometry = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
const rootShade = new T.ShaderMaterial({
  uniforms: { daylight, ...sunUniforms, foliage: leafMap, waveTime },
  transparent: true,
  depthWrite: false,
  vertexShader: `
 varying vec2 delta;
 varying float street;
 varying vec3 origin;
 varying vec2 crown;
 void main(){
  street=instanceColor.z;
  crown=vec2(length(instanceMatrix[0].xyz),instanceMatrix[1].y);
  origin=(modelMatrix*instanceMatrix*vec4(0.,-1.143,0.,1.)).xyz;
  if(distance(cameraPosition,origin)>225.){
    gl_Position=vec4(2.,2.,2.,1.);return;
  }
  delta=position.xz*vec2(crown.x*2.7+crown.y*.82,crown.x*2.5+crown.y*.62)-vec2(.41,.31)*crown.y;
  vec3 p=origin+vec3(delta.x,.049+dot(delta,instanceColor.xy),delta.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,
  fragmentShader: `
 uniform bool daylight;
 uniform sampler2D foliage;
 uniform float waveTime;
 varying float street;
 varying vec2 delta,crown;
 varying vec3 origin;
 ${sunlightGLSL}
 void main(){
 float farFade=1.-smoothstep(80.,225.,length(cameraPosition-origin));
 if(farFade<=0.)discard;
 float d=length(delta);
 float shade=.68*(1.-smoothstep(.11,.66,d))+.15*exp(-d*.8);
 if(daylight){
   vec2 away=1.14*sunThrow();
   vec2 q=delta-away*crown.y;
   vec2 fall=normalize(away);
   float t=clamp(dot(delta,fall),0.,crown.y*length(away));
   float trunk=1.-smoothstep(.05,.17,length(delta-t*fall));
   q+=vec2(.036,.024)*sin(dot(origin.xz,vec2(.34,.23))-waveTime*1.52);
   vec2 st=q/crown.x;
   float mottling=texture2D(foliage,st*.44+.5).a;
   mottling+=texture2D(foliage,mat2(.31,-.27,.27,.31)*st+.5).a;
   float leaves=(.38+.53*mottling)*(1.-smoothstep(.47,1.21,length(st)+.07*sin(q.x*5.)*sin(q.y*4.)));
   shade=max(shade,(.29*leaves+.33*trunk)*exposureAt(origin+vec3(0.,1.,0.),vec3(0.,1.,0.),1.)*min(1.,sunLight.r));
 }
 // Street register entries get a ventilated iron collar. Filter the
 // concentric slots by pixel footprint at shallow viewing angles.
 float pixel=max(.001,fwidth(d));
 float outer=clamp(.53+.08*crown.x,.66,.97);
 float rim=1.-smoothstep(outer-pixel,outer+pixel,d);
 float collar=street*rim*(1.-smoothstep(55.,115.,length(cameraPosition-origin)));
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
 gl_FragColor=vec4(color,shade*farFade);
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
        if (d2 > (branchRange + guard + 1) ** 2) continue;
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
  prepareLeaves();
  const [tileX, tileY] = key.split("-").map(Number);
  const x = (tileX - originX) * tileSize,
    z = (tileY - originZ) * tileSize;
  const obj = new T.Object3D(),
    color = new T.Color();
  const far = new T.InstancedMesh(farTree, material, points.length / 5);
  const centres = new T.Box3();
  for (let i = 0; i < points.length; i += 5) {
    const u = points[i],
      v = points[i + 1];
    const r = points[i + 2],
      scale = points[i + 3],
      genus = points[i + 4];
    const t = ((u * 17 + v * 5) % 31) / 31;
    const conifer = [4, 12, 15, 17, 18].includes(genus);
    const lime = genus === 1 || genus === 3 || genus === 6;
    const base = conifer
      ? [0.119, 0.236, 0.192]
      : lime
        ? [0.214, 0.307, 0.176]
        : [0.202, 0.292, 0.179];
    const sky = irradiance[i / 5] / 255;
    const direct = 0.69 + 0.31 * sky;
    const hue = 0.023 * Math.sin(u * 1.81 + v * 0.45);
    obj.position.set(u - halfTile, heightAt(x + u, z + v) + scale * 1.143, v - halfTile);
    centres.expandByPoint(obj.position);
    obj.scale.set(r, scale, r);
    obj.rotation.y = i;
    obj.updateMatrix();
    far.setMatrixAt(i / 5, obj.matrix);
    far.setColorAt(
      i / 5,
      color.setRGB(
        (base[0] + 0.06 * t + hue) * direct,
        lightCells[i / 5] + (base[1] + 0.027 * t + hue * 0.6) * direct,
        genus + (base[2] - 0.018 * t - hue * 0.58) * (0.85 + 0.15 * sky),
      ),
    );
  }
  // Three breaks equal-depth ties by creation order. Keep either far
  // batch ahead of the branches throughout the alpha-to-coverage fade.
  const partial = new T.InstancedMesh(far.geometry, far.material, 0);
  const near = new T.InstancedMesh(nearTree, material, far.count);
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
        streetMask[i / 5] ?? 0,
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
  near.onBeforeRender = far.onBeforeRender = checkSamples;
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
  lod.add(canopyView.partial);
  let primary;
  const close=closeGrove(planted, far, x, z);
  lod.update = camera => {
    const distance = centres.distanceToPoint(camera.position);
    planted.visible = distance < branchRange + 1;
    far.visible = distance < 1601;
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
