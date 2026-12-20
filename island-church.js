import { centre, axis, bearing } from "./domain/island-church.js";
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL, waveTime } from "./look.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

export { centre, bearing };
const [east, south] = axis;
export const churchRotation = `mat2(${east},-${south},${south},${east})`;

// The city provides the full dome in level 17 but constant UVs on all
// church faces. Use local metre coordinates on both sets of triangles.
export const churchGLSL = `
#ifdef SUOMENLINNA
float churchLine(float d,float w,float pixel){
 return 1.-smoothstep(w-.5*pixel,w+.5*pixel,abs(d));
}
vec3 churchFinish(vec2 q,float y,vec3 n,vec3 view,float sun){
 vec2 N=${churchRotation}*n.xz;
 float px=max(.003,length(fwidth(q))*.68);
 float py=max(.003,fwidth(y));
 vec3 light=daylight?vec3(.69,.754,.84)+vec3(.45,.37,.28)*sun:vec3(.19,.254,.415);
 if(y>44.32||n.y>.38){
   bool dome=y>44.32;
   float u=dome?atan(q.y,q.x)*10.1859:dot(q,normalize(vec2(-N.y,N.x)+.0001))*1.68;
   float aa=max(.002,fwidth(u));
   float seam=churchLine(fract(u+.5)-.5,.034,aa)*(1.-smoothstep(.15,.83,aa));
   float fold=cos(u*6.28318)*(1.-smoothstep(.13,.75,aa));
   float weather=textureLod(grain,q*.053+y*.014,clamp(log2(px*15.),0.,6.)).r-.5;
   vec3 tint=dome?vec3(.398,.568,.553):vec3(.337,.264,.245);
   float spec=pow(max(0.,dot(normalize(view+sunVector),n)),19.);
   return tint*light*(1.+.15*weather-.28*seam-.036*fold)+.19*spec*sun;
 }
 bool tower=y>30.45;
 bool endFace=abs(N.y)>abs(N.x);
 float u=endFace?q.x:q.y;
 vec2 plane=vec2(u,y);
 float grainSize=max(.001,max(px,py));
 float rough=textureLod(grain,plane*.125,clamp(log2(grainSize*52.),0.,6.)).r-.5;
 float streak=textureLod(grain,plane*vec2(.093,.008),clamp(log2(grainSize*35.),0.,6.)).r-.5;
 float under=max(0.,(tower?44.39:29.62)-y);
 vec3 plaster=vec3(.879,.838,.768)*(1.+.115*rough+.089*streak);
 plaster*=1.-.29*exp(-under*1.94)-.12*exp(-abs(under-.78)*16.);
 plaster+=.054*churchLine(under-.58,.12,py);
 if(!tower){
    float plinth=1.-smoothstep(13.45,13.55,y);
    vec2 course=vec2(u/1.26,y/.49);
    course.x+=.5*mod(floor(course.y),2.);
    vec2 mortar=abs(fract(course)-.5);
    float joint=smoothstep(.467,.5,max(mortar.x,mortar.y))*(1.-smoothstep(.05,.4,grainSize));
    plaster=mix(plaster,vec3(.385,.353,.35)*(1.+.31*rough-.43*joint),plinth);
 }
 vec3 wall=plaster*light;
 if(!daylight){
   float wash=.38+.62*pow(.5+.5*cos(u*.92),3.);
   wall+=plaster*vec3(.6,.355,.157)*wash*exp(-.105*abs(y-(tower?31.:13.)));
 }
 // Oculi, recessed arched nave lights, and the south entrance.
 bool door=!tower&&q.y>14.&&abs(u-.4)<2.&&y<20.;
 float x=u;
 if(!tower){
   if(endFace && q.y>14.)x=u-.4;
   else if(endFace && q.y>0.)x=abs(u)-8.;
   else if(endFace)x=abs(u-.2)>4.4?abs(u-.2)-6.48:abs(u-.2)-2.25;
   else if(abs(q.x)<7.)x=u-13.29;
   else x=mod(u+2.,4.)-2.;
 }
 float radius=tower?1.18:door?1.53:.87;
 float spring=tower?39.85:door?17.48:23.1;
 float bottom=door?12.08:16.;
 float d=tower?length(vec2(x,y-spring))-radius:max(bottom-y,length(vec2(x,max(0.,y-spring)))-radius);
 if(!tower&&endFace&&q.y>14.&&!door)d=length(vec2(x,y-25.42))-1.14;
 float aa=max(.003,fwidth(d));
 float rim=churchLine(d-.14,.155,aa);
 float shadow=churchLine(d-.34,.055,aa);
 wall=wall*(1.-.19*shadow)+.085*rim*light;
 vec3 frame=vec3(.135,.155,.16);
 float mullion=max(churchLine(fract(x/.49+.5)-.5,.042,px/.49),churchLine(fract((y-spring)/.63+.5)-.5,.043,py/.63));
 mullion*=1.-smoothstep(.12,.6,grainSize);
 vec3 glass=daylight?mix(vec3(.066,.113,.139),horizonColor(reflect(-view,n)),.22):vec3(.84,.515,.222)*(.57+.17*sin(y+u));
 if(tower)glass*=daylight?.67:.27;
 vec3 panel=mix(glass,frame,mullion);
 if(door){
   panel=vec3(.286,.165,.099)*light*(.88+.12*cos(x*43.)*(1.-smoothstep(.04,.18,px)));
   panel*=1.-.4*churchLine(x,.04,px);
 }
 panel*=.4+.6*smoothstep(.04,.32,-d);
 return mix(wall,panel,1.-smoothstep(-.5*aa,.5*aa,d));
}
#endif`;

// Four 0.2 s flashes 2.5 seconds apart every 15 seconds, local phase.
export function flash(t) {
  const phase = (t * 1000) % 15000;
  return phase < 7700 && phase % 2500 < 200;
}
export function churchCrown() {
  const pieces = [];
  const copper = 0x54807c,
    stone = 0xd4cabe,
    dark = 0x344647;
  function add(g, x, y, z, color, kind = 0) {
    const b = g.index ? g.toNonIndexed() : g;
    b.translate(x, y, z);
    const count = b.attributes.position.count,
      a = new Float32Array(count * 4);
    const c = new T.Color(color).convertLinearToSRGB();
    for (let j = 0; j < count; j++) a.set([c.r, c.g, c.b, kind], 4 * j);
    b.setAttribute("finish", new T.BufferAttribute(a, 4));
    pieces.push(b);
  }
  function column(r, s, b, t, col, kind = 0, segments = 32) {
    add(
      new T.CylinderGeometry(s, r, t - b, segments),
      0,
      (t + b) / 2,
      0,
      col,
      kind,
    );
  }
  // Projecting cornices follow the survey drum and square tower.
  for (const [h, w, d, c] of [
    [43.59, 12.58, 0.13, stone],
    [43.96, 12.75, 0.28, stone],
    [44.21, 13.04, 0.22, stone],
    [44.36, 13.23, 0.1, copper],
    [30.91, 12.59, 0.18, copper],
  ]) {
    add(new T.BoxGeometry(w, d, w - 0.08), -0.04, h, 0.1, c);
  }
  for (let i = 0; i < 4; i++) {
    const yaw = (i * Math.PI) / 2;
    const radial = (r, y) => [
      Math.sin(yaw) * r - 0.04,
      y,
      Math.cos(yaw) * r + 0.1,
    ];
    const circle = new T.TorusGeometry(1.33, 0.11, 6, 40).rotateY(yaw);
    add(circle, ...radial(6.095, 39.85), stone);
    for (const a of [0, Math.PI / 2]) {
      add(
        new T.BoxGeometry(2.36, 0.071, 0.056).rotateZ(a).rotateY(yaw),
        ...radial(6.155, 39.85),
        dark,
      );
    }
  }
  column(1.69, 1.56, 52.74, 53.01, copper);
  column(1.69, 1.69, 53.01, 53.15, dark);
  column(1.06, 1.06, 53.13, 53.49, copper);
  column(0.89, 0.89, 53.49, 54.53, 0x729498, 1, 16);
  column(1.05, 1.05, 54.53, 54.68, dark);
  column(1.08, 0.24, 54.68, 55.18, copper);
  column(0.122, 0.061, 55.16, 56.12, dark);
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    for (const [r, b, h, w] of [
      [0.9, 53.43, 1.17, 0.041],
      [1.55, 53.14, 0.91, 0.025],
    ])
      add(
        new T.CylinderGeometry(w, w, h, 6),
        r * Math.sin(a),
        b + h / 2,
        r * Math.cos(a),
        dark,
      );
  }
  for (const y of [53.53, 54.04])
    add(
      new T.TorusGeometry(1.55, 0.026, 5, 32).rotateX(Math.PI / 2),
      0,
      y,
      0,
      dark,
    );
  const group = new T.Group();
  group.position.set(centre[0], 0, centre[1]);
  group.rotation.y = -bearing;
  const lamp = { value: 0 };
  const mesh = new T.Mesh(
    mergeGeometries(pieces),
    new T.ShaderMaterial({
      uniforms: { daylight, ...sunUniforms, lamp },
      vertexShader: `
    attribute vec4 finish;
    varying vec4 pigment; varying vec3 p,N;
    void main(){
      p=(modelMatrix*vec4(position,1.)).xyz;
      N=mat3(modelMatrix)*normal;
      pigment=finish;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
      fragmentShader: `
    uniform bool daylight;
    uniform float lamp;
    varying vec4 pigment; varying vec3 p,N;
    ${sunlightGLSL}
    ${atmosphereGLSL}
    void main(){
      vec3 n=normalize(N), eye=cameraPosition-p;
      float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
      vec3 c=pigment.rgb*(daylight?vec3(.67,.738,.85)+vec3(.54,.44,.33)*sun:vec3(.24,.316,.48));
      if(pigment.a>.5)c+=vec3(1.,.959,.86)*(lamp*4.+.04);
      gl_FragColor=vec4(airlight(eye,c),1.);
    }`,
    }),
  );
  mesh.layers.enable(1);
  mesh.layers.enable(2);
  group.add(mesh);
  const glow = new T.Mesh(
    new T.PlaneGeometry(1, 1),
    new T.ShaderMaterial({
      uniforms: { lamp, daylight },
      depthWrite: false,
      transparent: true,
      blending: T.AdditiveBlending,
      vertexShader: `varying vec2 v;
   void main(){
     v=uv-.5;
     vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
     p.z+=1.02;
     p.xy+=position.xy*clamp(-p.z*.052,8.,115.);
     gl_Position=projectionMatrix*p;
   }`,
      fragmentShader: `varying vec2 v;uniform float lamp;uniform bool daylight;
    void main(){
      float r=dot(v,v);
      float halo=exp(-r*37.)*.34+exp(-r*540.)*.92;
      gl_FragColor=vec4(vec3(1.,.97,.865),halo*lamp*(daylight?.49:1.));
    }`,
    }),
  );
  glow.position.y = 54;
  glow.layers.enable(2);
  group.add(glow);
  mesh.onBeforeRender = () => {
    lamp.value = flash(waveTime.value) ? 1 : 0;
  };
  group.release = () => {
    for (const m of group.children) {
      m.geometry.dispose();
      m.material.dispose();
    }
    group.removeFromParent();
  };
  return group;
}
