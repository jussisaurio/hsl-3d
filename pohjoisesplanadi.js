import * as T from "three";
import { daylight } from "./lighting.js";
import { atmosphereGLSL, domeGLSL, skyUniforms, waveTime } from "./look.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

// Rectified 16 px/m survey elevations 1425, 1098 and 1272 on page
// 17-74621-37940. Separate wall planes at the projecting central bay.
export const fronts = [
  [834.12, 696.728, 851.72, 695.718, [39, 87, 133, 178, 224, 269]],
  [851.74, 695.9, 856.28, 695.69, [34]],
  [856.25, 695.435, 873.6, 694.6, [10, 54, 100, 146, 193, 239]],
];
export function frontage(grain = { value: null }) {
  const pos = [],
    data = [],
    index = [];
  for (const [x, z, r, end, bays] of fronts) {
    const length = Math.hypot(end - z, r - x),
      dx = (r - x) / length,
      dz = (end - z) / length;
    function quad(a, b, c, d, k) {
      const start = pos.length / 3;
      for (const [u, y, w, s = 0, t = 0] of [a, b, c, d]) {
        pos.push(x + u * dx - w * dz, y, z + u * dz + w * dx);
        data.push(s, t, k, u);
      }
      index.push(start, start + 1, start + 2, start, start + 2, start + 3);
    }
    function face(l, h, b, t, w, k) {
      quad(
        [l, b, w, 0, 0],
        [h, b, w, 1, 0],
        [h, t, w, 1, 1],
        [l, t, w, 0, 1],
        k,
      );
    }
    function box(l, h, b, t, w, k = 1, back = 0.162) {
      face(l, h, b, t, w, k);
      for (const edge of [l, h])
        quad([edge, b, back], [edge, t, back], [edge, t, w], [edge, b, w], k);
      for (const y of [b, t])
        quad([l, y, back], [h, y, back], [h, y, w], [l, y, w], k);
      if (back > 0.19) face(l, h, b, t, back, k);
    }
    box(0, length, 1.66, 19.09, 0.166, 0, -0.08);
    for (const [base, top, w, k] of [
      [1.63, 4.36, 0.21, 2],
      [4.36, 4.51, 0.258, 1],
      [9.54, 9.74, 0.26, 1],
      [9.74, 9.81, 0.345, 1],
      [17.46, 17.64, 0.25, 1],
      [17.64, 17.91, 0.37, 1],
      [17.91, 18.83, 0.32, 2],
      [18.83, 19.15, 0.42, 1],
    ])
      box(0, length, base, top, w, k);
    for (let i = 0; i < length - 0.52; i += 0.57)
      box(i, i + 0.15, 17.92, 18.82, 0.38, 1, 0.313);
    if (bays.length > 1) {
      const pipe = x < 850 ? 0.194 : length - 0.194;
      box(pipe - 0.062, pipe + 0.062, 2.51, 17.92, 0.47, 5, 0.329);
      for (let y = 3; y < 17.5; y += 2.38)
        box(pipe - 0.087, pipe + 0.087, y, y + 0.056, 0.494, 2, 0.294);
    }
    for (const px of bays) {
      const u = px / 16,
        centre = bays.length === 1,
        outer = px === 39 || px === 239;
      for (const [base, top] of [
        [6.51, 8.82],
        [11.03, 13.94],
        [15.48, 17.05],
      ]) {
        const tall = base === 11.03;
        if (base === 6.51 && centre) continue;
        const b = outer && base === 6.51 ? 7.53 : base;
        face(u - 0.65, u + 0.65, b, top, 0.192, 3);
        for (const s of [-1, 1]) {
          const j = u + s * 0.705;
          box(j - 0.075, j + 0.075, b - 0.06, top + 0.085, 0.315);
          if (tall) box(j - 0.055, j + 0.055, b - 0.44, b - 0.08, 0.37);
        }
        box(u - 0.65, u + 0.65, top, top + 0.083, 0.315);
        box(u - 0.809, u + 0.809, b - 0.137, b, 0.391);
        if (tall) {
          box(u - 0.903, u + 0.903, top + 0.12, top + 0.25, 0.421);
          box(u - 0.969, u + 0.969, top + 0.25, top + 0.34, 0.501);
          if (outer || centre) {
            for (const d of [-1, 1]) {
              const a = u + d * 0.99;
              quad(
                [a, top + 0.32, 0.42],
                [u, top + 0.89, 0.42],
                [u, top + 1.02, 0.42],
                [a, top + 0.45, 0.42],
                1,
              );
            }
          }
        }
      }
      if (centre || outer) {
        const w = centre ? 1.27 : 0.723,
          h = centre ? 6.97 : 4.99;
        face(u - w, u + w, 2.1, h, 0.293, 4);
        for (const side of [-1, 1]) {
          const pull = u + side * 0.124;
          box(pull - 0.028, pull + 0.028, 3.54, 3.91, 0.37, 8, 0.296);
          const mid = u + side * (w + 0.15);
          box(mid - 0.135, mid + 0.135, 2.17, h + 0.16, 0.48);
          box(mid - 0.21, mid + 0.21, h - 0.13, h + 0.18, 0.567);
        }
        box(u - w - 0.43, u + w + 0.43, h + 0.18, h + 0.41, 0.62);
        if (centre) {
          for (const side of [-1, 1]) {
            const mid = u + side * 1.52;
            box(mid - 0.116, mid + 0.116, 2.33, 6.83, 2.488, 2, 2.256);
            box(mid - 0.178, mid + 0.178, 2.2, 3.012, 2.55, 1, 2.19);
          }
          for (const d of [-1, 1]) {
            const a = u + d * 1.859;
            quad(
              [a, 7.165, 2.74],
              [a, 7.165, 0.24],
              [a, 8.295, 0.24],
              [a, 7.747, 1.49],
              5,
            );
          }
          box(u - 1.83, u + 1.83, 6.83, 7.17, 2.74, 5, 0.24);
          quad(
            [u - 1.88, 7.17, 2.74],
            [u + 1.88, 7.17, 2.74],
            [u + 1.88, 8.295, 0.24],
            [u - 1.88, 8.295, 0.24],
            5,
          );
          box(u - 0.051, u + 0.051, 18.9, 27.34, 0.0, 1, -0.101);
          for (let i = 0; i < 24; i++) {
            const point = (j, t) => [
              u + j * 0.143,
              24.93 + t * 2.15,
              0,
              j / 24,
              t,
            ];
            quad(point(i, 0), point(i + 1, 0), point(i + 1, 1), point(i, 1), 6);
          }
        }
      } else {
        face(u - 0.532, u + 0.532, 3.065, 3.84, 0.236, 7);
        box(u - 0.61, u + 0.61, 3.84, 3.93, 0.273);
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setIndex(index);
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("panel", new T.Float32BufferAttribute(data, 4));
  const material = new T.ShaderMaterial({
    uniforms: { grain, daylight, ...skyUniforms, ...sunUniforms, waveTime },
    side: T.DoubleSide,
    vertexShader: `
  uniform float waveTime;
  attribute vec4 panel;
  varying vec3 p;
  varying vec2 uv0;
  flat varying float k;
  void main(){
   p=position;uv0=panel.xy;k=panel.z;
   if(k==6.){
    float t=uv0.x;
    p.z+=t*(.33*sin(t*9.-waveTime*3.4)+.125*sin(t*18.-waveTime*5.));
    p.y-=.53*t*t+.115*t*sin(t*10.-waveTime*4.);
    p.x-=t*t*.31;
   }
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
    fragmentShader: `
  uniform sampler2D grain;
  uniform bool daylight;
  uniform float waveTime;
  varying vec3 p;
  varying vec2 uv0;
  flat varying float k;
  ${atmosphereGLSL}
  ${domeGLSL}
  ${sunlightGLSL}
  void main(){
   vec3 eye=cameraPosition-p;
   vec3 n=normalize(cross(dFdx(p),dFdy(p)));
   float sun=daylight?max(0.,dot(n,sunVector))*exposureAt(p,n,1.):0.;
   float lamp=.38+.62*pow(.5+.5*cos((p.x-854.)*1.087),2.);
   float wash=exp(-abs(p.y-6.)*.118)*lamp;
   vec3 light=daylight?vec3(.729,.762,.815)+vec3(.433,.403,.322)*sun:vec3(.248,.309,.431)+vec3(.654,.418,.23)*wash;
   vec3 c=vec3(.918,.752,.557);
   float stucco=texture2D(grain,p.xy/5.6).r-.5;
   float rain=texture2D(grain,p.xy/vec2(29.,294.)).r-.5;
   float warp=texture2D(grain,p.xy/104.).r-.5;
   if(k==0.){
    c*=1.+.144*stucco+.078*rain+.098*warp;
    c*=.81+.19*smoothstep(4.31,5.86,p.y);
    c*=1.-.092*smoothstep(.22,.4,rain)*exp(-abs(p.y-15.)*.75);
    float a=abs(p.y-9.6);
    c*=.81+.19*smoothstep(.0,.44,a);
    c*=.73+.27*smoothstep(0.,.86,17.55-p.y);
   }
   if(k==1.)c=vec3(.912,.873,.778);
   if(k==2.){
    vec2 joint=fract(p.xy*vec2(.913,2.31));
    c=vec3(.576,.54,.495)*(.84+.16*smoothstep(.0,.043,min(joint.x,joint.y)));
   }
   if(k==5.)c=vec3(.271,.416,.397)*(.83+.17*smoothstep(.0,.045,fract(p.x*2.17)));
   if(k==6.)c=min(abs(uv0.x-.375)*1.6,abs(uv0.y-.5))<.1?vec3(1.,.839,.042):vec3(.031,.379,.624);
   c*=light*(.82+.18*max(n.y,0.)+.12*abs(n.z));
   if(k==8.)c=vec3(.914,.684,.315)*(.78+.18*n.y);
   if(k==4.){
    vec2 m=abs(fract(uv0*vec2(2.,3.))-.5);
    float edge=max(m.x,m.y);
    float moulding=smoothstep(.316,.34,edge)-smoothstep(.341,.363,edge);
    c=light*vec3(.351,.208,.126)*(.72+.38*smoothstep(.356,.428,edge)+.68*moulding+.26*rain);
    c+=vec3(.138,.089,.036)*step(.805,uv0.y);
   }
   if(k==3.||k==7.){
    vec2 q=uv0-.5;
    float seed=fract(floor(p.x-q.x*1.3+.38)*.417+(p.y>15.?3.:p.y>10.?2.:1.)*.31);
    float lit=step(.49,seed);
    vec3 v=normalize(eye);
    vec3 ray=reflect(-v,normalize(n+vec3(.076*(seed-.5),.05*warp,.0)));
    float blind=step(.73,fract(seed*6.37));
    vec3 reflected=domeReady&&daylight?photographedSky(ray,2.6):horizonColor(ray);
    vec2 room=q-.16*v.xy/max(.16,dot(n,v));
    float folds=.74+.26*sin(room.x*83.);
    vec3 glass=daylight?vec3(.123,.143,.162):mix(vec3(.065,.088,.146),vec3(.94,.642,.312)*(.62+.38*seed),lit);
    glass*=1.-.33*abs(room.y);
    float slats=1.+.078*cos(p.y*109.)*(1.-smoothstep(.01,.055,fwidth(p.y)));
    glass=mix(glass,(daylight?vec3(.564,.535,.453):glass*.72)*slats,blind*smoothstep(.25-seed*.48,.27-seed*.48,room.y));
    glass*=mix(1.,folds,smoothstep(.18,.47,abs(room.x)));
    float skyline=smoothstep(-.215,.096,ray.y+.021*warp);
    reflected=mix(daylight?vec3(.261,.304,.325):vec3(.09,.103,.119),reflected,skyline);
    glass=mix(glass,reflected,(daylight?.37:.12)+.37*pow(1.-abs(dot(v,n)),3.));
    vec2 grid=uv0*vec2(k==7.?5.:3.,k==7.?1.:p.y>15.?2.:p.y>10.?5.:4.);
    vec2 aa=max(vec2(.002),fwidth(grid)*.56);
    vec2 bars=smoothstep(.463-aa,.463+aa,abs(fract(grid)-.5));
    float rim=max(abs(q.x),abs(q.y));
    c=mix(glass,vec3(.77,.756,.697)*light,max(max(bars.x,bars.y),smoothstep(.428,.464,rim)));
    c*=1.-.27*smoothstep(.38,.5,rim);
   }
   #ifdef SNOW
   c=snowCap(c,eye);
   #endif
   gl_FragColor=vec4(airlight(eye,c),1.);
  }`,
  });
  const mesh = new T.Mesh(g, material);
  mesh.layers.enable(1);
  mesh.name = "Pohjoisesplanadi 7";
  return mesh;
}
