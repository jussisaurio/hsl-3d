import {streetPhoto} from "./street-photo.js";
import { drawOrder } from "./domain/draw-order.js";
import * as T from "three";
import { boxCopies, clipCopies } from "./survey-view.js";
import { addFootprints } from "./domain/footprints.js";
import { kauppatori } from "./domain/kauppatori.js";
const { stalls } = kauppatori;
import { heightAt } from "./terrain.js";
import { daylight, sky, lampsLit } from "./lighting.js";
import { waveTime, atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

// `textiles`: what the seller has. The shader collapses what only the other kind shows,
// so it is left out here.
export function stand(close, textiles) {
  const positions = [],
    meta = [],
    indices = [];
  function quad(a, b, c, d, kind, u = 1, v = 1) {
    if (textiles && (kind >= 5 && kind <= 11 || kind === 4 && [a, b, c, d].every(([, y]) => y > 1)) || textiles === false && kind >= 16) return;
    const n = positions.length / 3;
    positions.push(...a, ...b, ...c, ...d);
    meta.push(0, 0, kind, u, 0, kind, u, v, kind, 0, v, kind);
    indices.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  function box(x, y, z, w, h, d, k) {
    const l = x - w / 2,
      r = x + w / 2,
      b = y - h / 2,
      t = y + h / 2,
      a = z - d / 2,
      f = z + d / 2;
    for (const s of [a, f])
      quad([l, b, s], [r, b, s], [r, t, s], [l, t, s], k, w, h);
    for (const s of [l, r])
      quad([s, b, a], [s, b, f], [s, t, f], [s, t, a], k, d, h);
    quad([l, t, a], [r, t, a], [r, t, f], [l, t, f], k, w, d);
  }
  const sides = close ? 10 : 2;
  for (let side = 0; side < 4; side++) {
    const j = (side * Math.PI) / 2;
    function canvas(t, scale, drop) {
      const x = 1.506 * t * scale,
        z = 1.506 * scale;
      return [
        Math.cos(j) * x + Math.sin(j) * z,
        3.35 - 1.03 * scale - 0.078 * (1 - t * t) * scale - drop,
        Math.cos(j) * z - Math.sin(j) * x,
      ];
    }
    for (let i = 0; i < sides; i++) {
      const a = (2 * i) / sides - 1,
        b = (2 * (i + 1)) / sides - 1;
      // Straight from the peak to the edge, so one triangle is exact.
      const n = positions.length / 3;
      positions.push(...canvas(a, 0, 0), ...canvas(b, 1, 0), ...canvas(a, 1, 0));
      meta.push(0, 0, 0, 1, 1, 0, 0, 1, 0);
      indices.push(n, n + 1, n + 2);
      quad(
        canvas(a, 1, 0),
        canvas(b, 1, 0),
        canvas(b, 1, 0.225),
        canvas(a, 1, 0.225),
        1,
      );
    }
  }
  for (const x of [-1.4, 1.4])
    for (const z of [-1.4, 1.4]) box(x, 1.043, z, 0.041, 2.52, 0.041, 2);
  box(0, 0.35, 1.024, 2.61, 0.91, 0.72, 3);
  box(0, 0.831, 1.024, 2.68, 0.062, 0.76, 4);
  if (close) {
    for (const z of [-1.4, 1.4]) {
      box(0, 2.2, z, 2.84, 0.041, 0.045, 2);
      for (const x of [-1.4, 1.4]) {
        box(x, 0.09, z, 0.176, 0.18, 0.176, 12);
        box(x, 1.89, z, 0.066, 0.136, 0.066, 12);
        box(x, 2.18, z, 0.071, 0.113, 0.071, 12);
        const b = x * 0.61;
        quad([x, 1.89, z], [b, 2.186, z], [b, 2.215, z], [x, 1.919, z], 2);
      }
    }
    for (const x of [-1.4, 1.4]) box(x, 2.19, 0, 0.041, 0.045, 2.8, 2);
    // A pendant over the counter and a string of bulbs along each valance.
    const bulb = (x, y, z, r) => {
      const tip = [[r, 0], [0, r], [-r, 0], [0, -r]];
      for (let i = 0; i < 4; i++) {
        const [a, b] = tip[i], [c, d] = tip[(i + 1) % 4];
        quad([x + a, y, z + b], [x, y + r * 1.3, z], [x + c, y, z + d], [x, y - r * 1.3, z], 21);
      }
    };
    bulb(0, 2.22, 0.55, 0.085);
    box(0, 2.62, 0.55, 0.012, 0.68, 0.012, 12);
    for (const z of [-1.56, 1.56]) for (let i = 0; i < 7; i++)
      bulb((i - 3) * 0.46, 2.12 - 0.05 * Math.abs(Math.sin(i * Math.PI / 2)), z, 0.036);
    quad(
      [-1.38, 0.05, -1.395],
      [1.38, 0.05, -1.395],
      [1.38, 2.23, -1.395],
      [-1.38, 2.23, -1.395],
      13,
    );
    quad(
      [-1.29, 1.757, -1.368],
      [1.29, 1.757, -1.368],
      [1.29, 2.187, -1.368],
      [-1.29, 2.187, -1.368],
      14,
    );
    quad(
      [-1.19, 0.324, 1.396],
      [1.19, 0.324, 1.396],
      [1.19, 0.721, 1.396],
      [-1.19, 0.721, 1.396],
      15,
    );
    box(0, 1.874, -0.854, 2.77, 0.044, 0.048, 20);
    for (const x of [-1.34, 1.34])
      box(x, 1.329, -0.854, 0.038, 1.112, 0.044, 20);
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.522;
      // Textile sellers display textiles on the back rail and table.
      // Collapse the unused variant in the vertex shader to keep one batch.
      for (let j = 0; j < 3; j++)
        box(
          x + 0.016 * Math.sin(i + j),
          0.913 + j * 0.109,
          1.036,
          0.488 - j * 0.023,
          0.103,
          0.58 - j * 0.022,
          16 + j,
        );
      for (let j = 0; j < 8; j++) {
        const point = (k, y) => [
          x + (k - 4) * 0.059,
          y,
          -0.854 + 0.041 * Math.sin(k * 1.35 + i),
        ];
        quad(
          point(j, 1.03),
          point(j + 1, 1.03),
          point(j + 1, 1.871),
          point(j, 1.871),
          19,
        );
      }
      box(x, 0.916, 1.02, 0.504, 0.135, 0.688, 5);
      quad(
        [x - 0.236, 1.113, 0.706],
        [x + 0.236, 1.113, 0.706],
        [x + 0.236, 0.988, 1.337],
        [x - 0.236, 0.988, 1.337],
        6 + i,
      );
      for (const edge of [-0.244, 0.244])
        box(x + edge, 1.031, 0.817, 0.021, 0.185, 0.27, 5);
      box(x, 1.056, 0.694, 0.499, 0.188, 0.024, 5);
      box(x, 1.164, 0.803, 0.014, 0.214, 0.011, 4);
      quad(
        [x - 0.132, 1.185, 0.84],
        [x + 0.132, 1.185, 0.84],
        [x + 0.132, 1.317, 0.81],
        [x - 0.132, 1.317, 0.81],
        11,
      );
    }
    box(0, 0.417, -1.19, 2.38, 0.88, 0.48, 4);
    for (const x of [-0.91, -0.28, 0.61])
      box(x, 1.02, -1.18, 0.53, 0.321, 0.405, 5);
  }
  const g = new T.BufferGeometry();
  g.setIndex(indices);
  g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  g.setAttribute("detail", new T.Float32BufferAttribute(meta, 3));
  return g;
}

export function market(scene) {
  const signs = { value: null },
    ready = { value: false };
  const mat = new T.ShaderMaterial({
    uniforms: { daylight, waveTime, signs, ready, ...sunUniforms },
    side: T.DoubleSide,
    vertexShader: `
  attribute float textiles;
  uniform float waveTime;
  uniform bool ready;
  attribute vec3 detail;
  varying vec3 p,local;
  varying vec2 uv0;
  flat varying vec3 cloth;
  flat varying float kind,seed,knit;
  void main(){
    vec3 a=position;
    seed=fract(instanceMatrix[3].x*.4781+instanceMatrix[3].z*.1547);
    cloth=instanceColor*(.91+.14*seed);
    kind=detail.z;uv0=detail.xy;
    knit=textiles;
    if(knit>.5 && ((kind>=5.&&kind<=11.)||(kind==4.&&a.y>1.)))a=vec3(0.);
    if(knit<.5&&kind>=16.)a=vec3(0.);
    if(knit>.5&&kind==19.)a.y+=.16*sin(floor(a.x/.522+.5)*7.+seed*21.)*(1.-uv0.y);
    if(knit>.5&&kind==14.)a.y+=.135;
    // No signs before their picture is here, and some stalls have one less.
    float style=knit>.5?6.+floor(seed*2.):floor(seed*8.);
    if((kind==14.||kind==15.)&&!ready||kind==15.&&mod(style,3.)==0.)a=vec3(0.);
    if(kind==13.)a.z+=.033*sin(a.x*12.+seed*4.)*(1.-uv0.y);
    if(kind==11.)a.y+=.05*sin(seed*30.+a.x*6.);
    if(kind==1.){
      float wave=sin(a.x*4.+a.z*4.-waveTime*2.7+seed*9.);
      a.y+=.019*uv0.y*wave;
      a.xz*=1.+.014*uv0.y*wave;
    }
    local=a;
    p=(instanceMatrix*vec4(a,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
    fragmentShader: `
  uniform bool daylight;
  uniform sampler2D signs;
  uniform bool ready;
  uniform float waveTime;
  varying vec3 p,local;
  varying vec2 uv0;
  flat varying vec3 cloth;
  flat varying float kind,seed,knit;
  ${atmosphereGLSL}
  ${sunlightGLSL}
  // One warm lamp hangs in each stall after dark.
  const vec3 lamp=vec3(1.5,.93,.47);
  float reach(vec3 n){
    vec3 to=vec3(0.,2.2,.55)-local;
    return (.35+.65*abs(dot(n,normalize(to))))/(1.+.42*dot(to,to));
  }
  float hash(vec2 p){return fract(sin(dot(p,vec2(57.21,3.98)))*4381.5);}
  void main(){
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    if(kind>20.5){
      gl_FragColor=vec4(airlight(cameraPosition-p,daylight?vec3(.86,.84,.76):vec3(1.5,1.2,.74)),1.);
      return;
    }
    float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
    vec3 c=cloth;
    vec3 eye=cameraPosition-p;
    float dist=length(eye);
    if(kind<1.5){
      float d=max(abs(local.x),abs(local.z));
      float ridge=abs(abs(local.x)-abs(local.z));

      float aa=max(.001,fwidth(ridge));
      float seam=1.-smoothstep(.007,.017+aa,ridge);
      float t=local.x+local.z;
      float folding=.042*cos(t*18.+.78*sin(t*34.)+seed*9.+local.y*1.6);
      folding+=.019*sin(t*45.+sin(t*12.)+waveTime*1.7);
      float ripple=folding*(1.-smoothstep(14.,55.,dist));
      float pass=gl_FrontFacing?1.:.88;
      c*=pass*(.84+.3*sun+ripple*(kind==1.?2.:.62*d))*(1.-.19*seam*(1.-smoothstep(.01,.21,aa)));
      if(kind==1.)c*=.78+.14*uv0.y-.24*smoothstep(.88,1.,uv0.y);
      if(daylight){
        float lit=.32+.68*abs(dot(n,sunVector));
        c+=vec3(.136,.102,.049)*lit;
      }else{
        // The canvas glows where the lamp hangs close behind it.
        vec2 off=local.xz-vec2(0.,.55);
        float glow=.16+.95*exp(-dot(off,off)*.95);
        if(kind==1.)glow=.2+.16*exp(-local.x*local.x*local.z*local.z*.3);
        c=c*vec3(.15,.19,.28)+cloth*(.9+ripple)*lamp*glow*(gl_FrontFacing?.72:1.05)*(1.-.3*seam);
      }
      c*=1.-.19*(1.-smoothstep(.0,.024+aa,abs(uv0.y-.924)))*step(.5,kind);
    }else{
      c=kind==2.?vec3(.72,.726,.69):kind==3.?cloth*.73:kind==4.?vec3(.694,.57,.424):vec3(.42,.302,.23);
      float style=floor(seed*8.);
      if(kind==3.||kind==13.){
        c=mix(cloth,vec3(.89,.84,.739),kind==13.?.46:.1);
        if(kind==3.&&mod(style,3.)<.5)c=mix(c,vec3(.988,.932,.821),.95*step(.5,fract(uv0.x*6.)));
        c*=.93+.063*cos(local.x*27.+.84*sin(local.x*33.+local.y))+.032*sin(local.x*64.);
      }
      if(kind==4.||kind==5.)c*=.91+.106*cos(uv0.y*164.+2.*sin(uv0.x*3.+seed*11.));
      if(kind==12.)c=vec3(.175,.179,.17);
      if(kind==2.)c+=.23*pow(max(0.,dot(normalize(normalize(eye)+sunVector),n)),15.);
      if(kind==14.||kind==15.){
        if(knit>.5)style=6.+floor(seed*2.);
        vec2 uv=vec2(.252+.746*uv0.x,(7.-style+uv0.y)*.125);
        c=texture2D(signs,uv).rgb;
        if(!gl_FrontFacing)c=vec3(.65,.53,.398);
      }
      float col=floor(local.x/.522+.5);
      float crop=mod(col+floor(seed*31.)+8.,8.);
      if(kind==20.)c=vec3(.39,.357,.28);
      if(kind>=16.&&kind<=19.){
        float tone=mod(crop+kind,6.);
        vec3 yarn=tone<1.?vec3(.712,.128,.09):tone<2.?vec3(.097,.23,.369):tone<3.?vec3(.255,.39,.344):tone<4.?vec3(.71,.431,.237):tone<5.?vec3(.32,.288,.345):vec3(.521,.604,.642);
        vec2 st=vec2(local.x*35.,(local.y+local.z)*17.);
        float aa=fwidth(st.y);
        float band=abs(fract(st.y*.24)-.5);
        float weave=abs(fract(st.x)-.5)+abs(fract(st.y)-.5);
        float motif=max(1.-smoothstep(.26,.41,weave),step(.44,band));
        c=mix(yarn,vec3(.941,.884,.779),mix(motif,.296,smoothstep(.22,.92,aa)));
        if(kind==19.)c*=.82+.17*cos(local.x*21.+seed*5.);
        else c*=.77+.23*smoothstep(.0,.018,mod(local.y-.861,.109));
      }
      if(kind==5.)c*=.86+.14*cos(uv0.y*67.);
      if(kind>5.5 && kind<10.5){

        c=crop<1.?vec3(.83,.119,.06):crop<2.?vec3(.17,.21,.39):crop<3.?vec3(.99,.52,.064):crop<4.?vec3(.47,.615,.134):crop<5.?vec3(.72,.045,.134):crop<6.?vec3(.85,.026,.072):crop<7.?vec3(.24,.112,.209):vec3(.98,.46,.046);
        vec2 st=uv0*vec2(10.,14.)*(crop==0.?1.:1.65);
        st.x+=floor(st.y)*.47;
        float aa=fwidth(st.y);
        vec2 cell=floor(st),q=fract(st)-.5;
        float f=hash(cell+seed);
        float r=length(q+vec2(f-.5,hash(cell.yx)-.5)*.47);
        float fruit=(.78+.4*f)*(.47+.57*(1.-smoothstep(.21,.56,r)));
        vec3 shine=vec3(.5,.4,.37)*exp(-65.*dot(q+.15,q+.15));
        c=mix(c*fruit+shine,c*.82,smoothstep(.19,1.24,aa));
      }
      if(kind==11.){
        c=vec3(.98,.913,.808);
        if(ready&&gl_FrontFacing)c=texture2D(signs,vec2(.002+.246*uv0.x,(7.-crop+uv0.y)*.125)).rgb;
      }
      if(daylight){
        float shading=.62+.21*max(n.y,0.)+.32*sun;
        if(kind==11.||kind>=14.)shading+=.25;
        c*=shading*(.59+.41*smoothstep(.0,.4,local.y));
        c+=cloth*max(0.,n.y)*.065;
      }else c*=vec3(.16,.2,.3)+lamp*1.7*reach(n)*(kind==3.||kind==15.?.45:1.);
    }
    #ifdef SNOW
    if(kind<1.5)c=snowCap(c,eye);
    #endif
    gl_FragColor=vec4(airlight(eye,c),1.);
  }`,
  });
  const lod = new T.LOD(),
    { x, z, width, depth } = kauppatori.frame,
    centre = new T.Vector3(x + width / 2, 0, z + depth / 2);
  lod.position.copy(centre);
  // Close up each kind of seller has a shape of its own.
  const near = new T.Group();
  lod.addLevel(near, 0, 0.1);
  for (const textiles of [false, true, undefined]) {
    const close = textiles !== undefined, rows = close ? stalls.filter((s) => (s.canopy.goods === "textiles") === textiles) : stalls;
    const batch = new T.InstancedMesh(stand(close, textiles), mat, rows.length);
    batch.geometry.setAttribute("textiles", new T.InstancedBufferAttribute(
      Uint8Array.from(rows, s => Number(s.canopy.goods === "textiles")), 1,
    ));
    batch.position.copy(centre).multiplyScalar(-1);
    const obj = new T.Object3D();
    for (const [i, s] of rows.entries()) {
      obj.position.set(s.x, heightAt(s.x, s.z), s.z);
      obj.rotation.y = s.heading;
      obj.updateMatrix();
      batch.setMatrixAt(i, obj.matrix);
      batch.setColorAt(i, new T.Color(...s.canopy.color));
    }
    let asked = !close;
    clipCopies(batch, 1, () => {
      if (asked) return;
      asked = true;
      streetPhoto("/torikauppa.webp", true, (t) => {
        signs.value = t;
        ready.value = true;
      });
    })(boxCopies(batch, 1, 1));
    batch.layers.enable(1);
    batch.name = close ? "Kauppatori stalls" : "Kauppatori roofs";
    if (close) near.add(batch);
    else lod.addLevel(batch, 145, 0.1);
  }
  lod.addLevel(new T.Group(), 1480, 0.08);
  // Pools of lamplight multiply the paving under every stall at night.
  const pools = new T.InstancedMesh(new T.PlaneGeometry(9, 9).rotateX(-Math.PI / 2), new T.ShaderMaterial({
    uniforms: { lampMix: sky.lampMix },
    vertexShader: `varying vec2 q;varying float far;
    void main(){q=position.xz/4.5;vec4 p=viewMatrix*instanceMatrix*vec4(position,1.);far=smoothstep(900.,1400.,-p.z);gl_Position=projectionMatrix*p;}`,
    fragmentShader: `varying vec2 q;varying float far;
    void main(){float r=dot(q,q);if(r>1.)discard;
    gl_FragColor=vec4(vec3(1.25,.74,.36)*lampMix*(1.-far)*(1.-r)*(1.-r)*(.35+.65*smoothstep(.0,.14,r)),1.);}`,
    blending: T.CustomBlending, blendSrc: T.DstColorFactor, blendDst: T.OneFactor,
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8,
  }), stalls.length);
  pools.name = "Kauppatori lamplight";
  pools.renderOrder = drawOrder.marketLamps;
  pools.position.copy(centre).multiplyScalar(-1);
  for (const [i, s] of stalls.entries())
    pools.setMatrixAt(i, new T.Matrix4().makeTranslation(s.x, heightAt(s.x, s.z) + 0.03, s.z));
  lod.add(pools);
  const { update } = lod;
  lod.update = (camera) => {
    update.call(lod, camera);
    pools.visible = lampsLit() && !lod.levels[2].object.visible;
  };
  scene.add(lod);
  // Table, posts and the goods behind the seller. The stalls stand there at night too.
  addFootprints(stalls.map((s) => ({
    x: s.x, z: s.z, y: heightAt(s.x, s.z), c: Math.cos(s.heading), s: -Math.sin(s.heading),
    boxes: [{ x: 0, z: 0, halfLength: 1.43, halfDepth: 1.43 }],
  })));
  return lod;
}
