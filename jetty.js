import * as T from "three";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";

// Municipal front and rear walls share a local axis. The first 6.8 m of
// the gate are already recessed into the survey, but both ends are sealed.
export const gateOrigin = [2558.06, 2825.84],
  gateAngle = Math.atan2(0.0609, 0.99814);
export const jettyGLSL = `
#ifdef SUOMENLINNA
vec3 jettyWall(vec3 base,vec3 p,vec3 n,vec3 view,float sun){
 vec2 q=mat2(.99814,-.0609,.0609,.99814)*(p.xz-vec2(2558.06,2825.84));
 float x=q.x,z=q.y,y=p.y;
 if(abs(x)>60.62||z<-.14||z>19.38||y>13.61||y<1.6)return base;
 float radius=2.45;
 float arch=length(vec2(x,max(0.,y-6.04)))-radius;
 if((abs(z-6.8)<.06||abs(z-19.18)<.06)&&arch<0.)discard;
 float aa=max(.008,length(fwidth(p))*.58);
 float rough=textureLod(grain,vec2(x,y)*.117,clamp(log2(aa*29.),0.,6.)).r-.5;
 float trace=textureLod(grain,vec2(x*.08,y*.011),clamp(log2(aa*36.),0.,6.)).r-.5;
 vec3 light=daylight?vec3(.69,.754,.84)+vec3(.51,.42,.29)*sun:vec3(.23,.305,.46);
 if(n.y>.25){
   float t=x/.62,w=max(.001,fwidth(t));
   float seam=churchLine(fract(t+.5)-.5,.035,w)*(1.-smoothstep(.2,.8,w));
   return vec3(.26,.291,.296)*(1.+.21*rough-.33*seam)*light;
 }
 if(abs(n.y)>.15)return base;
 bool front=abs(z)<.08;
 bool gate=abs(x)<3.83&&z<7.;
 bool rear=abs(z-19.18)<.06;
 float foot=1.-smoothstep(3.92,4.01,y);
 float cornice=churchLine(y-9.57,.14,aa);
 vec3 colour=vec3(.831,.532,.442)*(1.+.115*rough+.11*trace);
 colour=mix(colour,vec3(.423,.388,.369),foot);
 colour=mix(colour,vec3(.917,.822,.679),cornice);
 colour*=1.-.23*exp(-abs(y-9.27)*6.)-.3*exp(-abs(y-9.91)*9.);
 vec3 c=colour*light;
 if(gate)c*=.65+.35*smoothstep(0.,2.,abs(x)-2.);
 if(!(front||rear))return c;
 if(abs(x)<3.84)return c;
 float along=abs(x)-3.83, pitch=3.15;
 float u=mod(along,pitch)-.5*pitch;
 bool door=front&&(abs(floor(along/pitch)-3.)<.1||abs(floor(along/pitch)-14.)<.1);
 float bottom=door?2.54:4.65;
 float d=max(abs(u)-.79,max(bottom-y,y-7.45));
 float w=max(.005,fwidth(d));
 float trim=churchLine(d-.136,.126,w);
 float sill=churchLine(y-bottom,.093,aa)*step(abs(u),1.114);
 float cap=churchLine(y-7.8,.11,aa)*step(abs(u),1.124);
 float vent=max(abs(u)-.32,abs(y-8.73)-.203);
 c*=1.-.37*(1.-smoothstep(-aa,aa,vent));
 c=mix(c,vec3(.896,.827,.711)*light,max(trim,max(sill,cap)));
 c*=1.-.23*churchLine(d-.312,.052,w);
 float rail=max(churchLine(u,.045,aa),churchLine(y-6.51,.049,aa));
 float panes=churchLine(abs(u)-.385,.018,aa);
 vec3 glass=daylight?mix(vec3(.073,.111,.145),horizonColor(reflect(-view,n)),.25+.09*cos(floor(along/pitch)*7.52)):vec3(.92,.56,.27)*(.54+.32*sin(floor(along/pitch)*2.65+x*.015));
 if(door){
  glass=vec3(.185,.174,.144)*light*(1.+.12*sin(u*44.));
  rail=churchLine(u,.04,aa);
 }
 glass=mix(glass,vec3(.848,.794,.702)*light,max(rail,panes*.64));
 glass*=.5+.5*smoothstep(.04,.31,-d);
 c=mix(c,glass,1.-smoothstep(-.5*w,.5*w,d));
 if(!daylight)c+=vec3(.155,.077,.037)*exp(-abs(y-4.)*.52)*(.5+.5*cos(along*.665));
 return c;
}
#endif`;

export function jettyArch() {
  const verts = [],
    colors = [];
  function quad(a, b, c, d, k) {
    for (const p of [a, b, c, a, c, d]) {
      verts.push(...p);
      colors.push(k);
    }
  }
  const outline = [[-2.45, 1.58, -1, 0]];
  for (let i = 0; i <= 32; i++) {
    const a = Math.PI * (1 - i / 32);
    outline.push([
      2.45 * Math.cos(a),
      6.04 + 2.45 * Math.sin(a),
      Math.cos(a),
      Math.sin(a),
    ]);
  }
  outline.push([2.45, 1.58, 1, 0]);
  for (let i = 1; i < outline.length; i++) {
    const point = (j, r, z) => {
      const [x, y, a, b] = outline[j];
      return [x + a * r, y + b * r, z];
    };
    const a = i - 1,
      b = i;
    quad(
      point(a, 0, 6.8),
      point(b, 0, 6.8),
      point(b, 0, 19.18),
      point(a, 0, 19.18),
      0,
    );
    for (const [z, s] of [
      [6.8, -1],
      [19.18, 1],
    ]) {
      const front = z + s * 0.27;
      quad(
        point(a, 0, z),
        point(b, 0, z),
        point(b, 0, front),
        point(a, 0, front),
        1,
      );
      quad(
        point(a, 0, front),
        point(b, 0, front),
        point(b, 0.47, front),
        point(a, 0.47, front),
        i % 2 === 0 ? 2 : 1,
      );
      quad(
        point(a, 0.47, front),
        point(b, 0.47, front),
        point(b, 0.47, z - s * 0.08),
        point(a, 0.47, z - s * 0.08),
        1,
      );
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
  geo.setAttribute("tone", new T.Float32BufferAttribute(colors, 1));
  const mesh = new T.Mesh(
    geo,
    new T.ShaderMaterial({
      uniforms: { daylight, ...sunUniforms },
      side: T.DoubleSide,
      vertexShader: `
    attribute float tone;
    flat varying float finish;
    varying vec3 p,local;
    void main(){
      p=(modelMatrix*vec4(position,1.)).xyz;
      local=position; finish=tone;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
      fragmentShader: `
    uniform bool daylight;
    flat varying float finish;
    varying vec3 p,local;
    ${sunlightGLSL}
    ${atmosphereGLSL}
    void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      float sun=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
      float deep=min(1.,abs(local.z-13.)/6.);
      vec3 c=finish<.5?vec3(.698,.53,.42):vec3(.91,.835,.736)*(.85+.07*finish);
      if(local.y<6.)c*=.84+.16*smoothstep(.0,.033,abs(fract(local.y*1.74)-.5));
      c*=daylight?vec3(.69,.754,.84)*(.37+.63*deep)+vec3(.51,.42,.29)*sun:vec3(.34,.23,.17)+vec3(.33,.16,.069)*(1.-deep);
      gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
    }`,
    }),
  );
  mesh.position.set(gateOrigin[0], 0, gateOrigin[1]);
  mesh.rotation.y = -gateAngle;
  mesh.layers.enable(1);
  mesh.layers.enable(2);
  return mesh;
}
