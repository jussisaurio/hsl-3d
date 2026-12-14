import * as T from "three";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { atmosphereGLSL } from "./look.js";
import { daylight } from "./lighting.js";
import { heightAt } from "./terrain.js";
import { soffit } from "./west-hall.js";

// One batch for the track ends and the covered west platforms. Local Z
// points into the terminus. Each frame uses its own rail tangent.
export function trackEnds(tracks, grain) {
  const xyz = [],
    finishes = [];
  function quad(a, b, c, d, kind) {
    for (const p of [a, b, c, a, c, d]) {
      xyz.push(...p);
      finishes.push(kind);
    }
  }
  function frame(x, y, z, s, c) {
    const pt = (u, h, v) => [x + u * c + v * s, y + h, z - u * s + v * c];
    function box(u, h, v, w, H, d, k, rise = 0) {
      const corner = (i) =>
        pt(
          u + (i & 1 ? w : -w) * 0.5,
          h + (i & 2 ? H : -H) * 0.5 + (i & 4 ? rise : -rise) * 0.5,
          v + (i & 4 ? d : -d) * 0.5,
        );
      const a = corner(0),
        b = corner(1),
        e = corner(2),
        f = corner(3),
        g = corner(4),
        j = corner(5),
        l = corner(6),
        m = corner(7);
      quad(a, e, f, b, k);
      quad(g, j, m, l, k);
      quad(e, l, m, f, k);
      quad(a, b, j, g, k);
      quad(a, g, l, e, k);
      quad(b, f, m, j, k);
    }
    return { pt, box };
  }
  for (const { ux, uz, stop } of tracks) {
    if (!stop) continue;
    const { x, z, tail } = stop;
    const base = heightAt(x, z);
    const { box, pt } = frame(x, base, z, ux, uz);
    // Continuous raised rail head and web through the empty track pocket.
    for (const side of [-1, 1]) {
      const a = side * 0.762;
      for (let start = -12; start < tail; start += 4) {
        const end = Math.min(start + 4, tail);
        const lift = (t) => {
          const [u, , v] = pt(a, 0, t);
          return heightAt(u, v) - base;
        };
        const h0 = lift(start),
          h1 = lift(end),
          h = (h0 + h1) / 2;
        box(
          a,
          h + 0.017,
          (start + end) / 2,
          0.083,
          0.15,
          end - start,
          1,
          h1 - h0,
        );
        box(
          a,
          h + 0.102,
          (start + end) / 2,
          0.073,
          0.035,
          end - start,
          2,
          h1 - h0,
        );
      }
      // Long yellow sliding shoe, gussets and triangular braces.
      box(a, 0.18, 2.25, 0.25, 0.19, 4.14, 3);
      box(a, 0.33, 2.25, 0.165, 0.22, 4.08, 4);
      box(a, 0.85, 0.58, 0.21, 1.08, 0.29, 4);
      box(a, 1.35, 1.14, 0.2, 0.17, 1.43, 4);
      box(a, 0.874, 2.57, 0.196, 0.24, 2.26, 4, -0.92);
      box(a, 0.86, 1.63, 0.153, 0.18, 1.71, 4, 0.86);
      box(a, 0.5, 3.8, 0.26, 0.23, 0.49, 4);
      for (const v of [0.47, 1.15, 2.4, 3.45, 4.04]) {
        box(a, 0.229, v, 0.34, 0.23, 0.149, 3);
        box(a + side * 0.176, 0.25, v, 0.034, 0.074, 0.079, 2);
      }
      box(a, 1.105, 0.255, 0.47, 0.48, 0.29, 1);
      box(a, 1.105, 0.114, 0.52, 0.52, 0.15, 3);
      box(a, 1.1, 0.022, 0.49, 0.49, 0.044, 0);
    }
    for (const v of [0.55, 1.67, 3.84])
      box(0, v > 2 ? 0.48 : 1.32, v, 1.53, 0.174, 0.159, 4);
    box(0, 1.082, 0.524, 2.3, 0.345, 0.216, 4);
    box(0, 1.107, 0.388, 0.79, 0.292, 0.061, 3);
    box(0, 1.107, 0.348, 0.68, 0.193, 0.038, 5);
    for (const sign of [-1, 1])
      box(sign * 0.24, 1.107, 0.321, 0.13, 0.194, 0.022, 6);
  }
  // Measured north-east corner of the municipal office block.
  const a = Math.atan2(4.55, 83.01);
  const { box } = frame(92.72, 0, 167.45, Math.sin(a), Math.cos(a));
  box(-41.56, soffit - 0.095, 18.64, 83.16, 0.22, 37.36, 7);
  box(-73.6, 6.86, 0.26, 19.1, 7.66, 0.52, 8);
  box(-64, 6.86, 18.74, 0.35, 7.66, 37.45, 8);
  box(-32.08, 6.86, 37.12, 64.16, 7.66, 0.44, 8);
  box(-32.08, 4.02, 32.26, 64.12, 0.66, 9.3, 9);
  box(-32, 10.36, 0.04, 64, 0.58, 0.39, 3);
  box(-0.085, 10.36, 18.66, 0.32, 0.58, 37.32, 3);
  for (let i = 0; i < 5; i++) {
    const u = i === 0 ? 0.032 : -12.54 - (i - 1) * 15.96;
    box(u, 10.15, 18.54, 0.8, 0.68, 37.05, 7);
    for (const d of [1.05, 13.54, 26.03, 36.4]) {
      box(u, 6.95, d, 0.56, 6.99, 0.64, 7);
      box(u, 4.86, d, 0.62, 1.25, 0.7, 3);
      box(u, 5.46, d, 0.625, 0.102, 0.706, 4);
      box(u, 9.71, d, 0.87, 0.49, 0.94, 7);
    }
  }
  for (let i = 0; i < 8; i++) {
    const u = -4.63 - i * 8;
    for (let j = 0; j < 6; j++) {
      const v = 3.12 + j * 6.04;
      box(u, 10.28, v, 0.37, 0.28, 3.66, 3);
      box(u, 10.108, v, 0.28, 0.09, 3.55, 10);
    }
  }
  for (let i = 0; i < 6; i++)
    box(-32, 9.85, 1.14 + 6.04 * i, 64, 0.31, 0.22, 3);
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  geo.setAttribute("finish", new T.Uint8BufferAttribute(finishes, 1));
  const mat = new T.ShaderMaterial({
    uniforms: { daylight, grain, ...sunUniforms },
    side: T.DoubleSide,
    vertexShader: `
    attribute float finish;
    flat varying float kind;
    varying vec3 p;
    void main(){p=position;kind=finish;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}
  `,
    fragmentShader: `
    uniform bool daylight;
    uniform sampler2D grain;
    flat varying float kind;
    varying vec3 p;
    ${atmosphereGLSL}
    ${sunlightGLSL}
    void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      vec3 eye=cameraPosition-p;
      vec3 view=normalize(eye);
      vec2 uv=mat2(.9985,.05473,-.05473,.9985)*(p.xz-vec2(92.72,167.45));
      float indoor=smoothstep(-1.,5.,uv.y)*step(uv.x,0.)*step(-64.5,uv.x)*step(uv.y,37.6);
      float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.)*(1.-indoor);
      vec2 lamp=vec2(mod(uv.x+8.63,8.)-4.,mod(uv.y-.1,6.04)-3.02);
      float pool=exp(-dot(lamp,lamp)*.082);
      vec3 light=daylight?vec3(.69,.78,.86)+sun*vec3(.66,.53,.4):vec3(.35,.47,.72);
      light=mix(light,vec3(.29,.33,.41)+vec3(.54,.44,.319)*pool,indoor*.86);
      float spec=pow(max(0.,dot(n,normalize(sunVector+view))),34.)*sun;
      vec2 sampleAt=vec2(uv.x+.56*uv.y,uv.y*.76+p.y);
      float patina=texture2D(grain,sampleAt/4.7).r-.5;
      float dust=texture2D(grain,sampleAt/27.).r-.5;
      float scuff=texture2D(grain,sampleAt*vec2(.031,.01)).r-.5;
      vec3 c=vec3(.071,.077,.081);
      if(kind==1.)c=vec3(.323,.193,.132);
      if(kind==2.)c=mix(vec3(.409,.434,.449),horizonColor(reflect(-view,n)),.54);
      if(kind==3.)c=vec3(.195,.229,.244);
      if(kind==4.)c=vec3(.994,.742,.18);
      if(kind==5.)c=vec3(.923,.891,.813);
      if(kind==6.)c=vec3(.822,.124,.086);
      if(kind==7.)c=vec3(.56,.555,.53);
      if(kind==8.){
       float along=abs(n.x)>.5?uv.y:uv.x;
       vec2 grid=abs(fract(vec2(along/1.53,(p.y-4.)/3.15))-.5);
       float frame=smoothstep(.454,.486,max(grid.x,grid.y));
       c=mix(vec3(.135,.202,.24)+pool*vec3(.345,.221,.1),vec3(.392,.423,.451),frame);
       if(p.y>8.1)c=vec3(.35,.372,.38);
      }
      if(kind==9.)c=vec3(.543,.537,.515)*(1.-.24*smoothstep(.46,.51,max(abs(fract(uv.x*1.26)-.5),abs(fract(uv.y*1.26)-.5))));
      float facet=dot(n,normalize(vec3(-.413,.86,-.286)));
      float coat=.894+.184*facet+.16*patina+.114*dust;
      if(kind==4.){
        float wear=smoothstep(.32,.54,dust+.72*scuff+.47*patina);
        c=mix(c,vec3(.375,.226,.103),wear*.74);
        c*=.81+.19*smoothstep(4.05,4.87,p.y);
      }
      if(kind==7.){
        float groove=1.-smoothstep(.01,.024+fwidth(p.y),abs(fract(p.y*.63)-.5));
        c*=1.+.23*scuff-.18*groove-.28*exp(-abs(p.y-9.78)*3.);
      }
      c*=light*coat;
      if(kind==0.) c+=vec3(.069,.077,.081)*(.55+.35*facet+.22*patina);
      if(kind==2.) c+=vec3(.14,.147,.152)*max(0.,n.y);
      if(kind==3.||kind==4.) c+=vec3(.18,.156,.118)*pow(max(0.,dot(n,normalize(view+vec3(.15,1.,-.1)))),12.);
      c+=spec*(kind==2.?.47:.127);
      if(kind==10.)c=vec3(1.,.945,.799)*1.24;
      gl_FragColor=vec4(airlight(eye,c),1.);
    }`,
  });
  const mesh = new T.Mesh(geo, mat);
  mesh.name="Central station track ends";
  mesh.layers.enable(1);
  return mesh;
}
