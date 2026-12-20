import { withinDetail } from "./domain/fleet-detail.js";
import * as T from "three";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { atmosphereGLSL, waveTime } from "./look.js";
import { daylight } from "./lighting.js";

export function signalGeometry({ vertices, index }) {
  const geo = new T.BufferGeometry(),
    buf = new T.InterleavedBuffer(vertices, 10);
  geo.setIndex(new T.BufferAttribute(index, 1));
  for (const [name, n, i] of [
    ["position", 3, 0],
    ["normal", 3, 3],
    ["fixture", 4, 6],
  ])
    geo.setAttribute(name, new T.InterleavedBufferAttribute(buf, n, i));
  return geo;
}

export function signals(scene) {
  const material = new T.ShaderMaterial({
    uniforms: { daylight, waveTime, ...sunUniforms },
    side: T.DoubleSide,
    vertexShader: `
  attribute vec4 fixture;
  varying vec4 lamp;
  varying vec3 vNormal,world;
  void main(){
    lamp=fixture;world=position;vNormal=normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
  }`,
    fragmentShader: `
  uniform bool daylight;
  uniform float waveTime;
  varying vec4 lamp;
  varying vec3 vNormal,world;
  ${sunlightGLSL}
  ${atmosphereGLSL}
  float link(vec2 p,vec2 a,vec2 b){
    vec2 d=b-a;
    return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));
  }
  float person(vec2 p,float walk){
    float torso=link(p,vec2(0.,.32),vec2(.01,-.13))-.132;
    float head=length(p-vec2(.0,.56))-.148;
    float arms=link(vec2(abs(p.x),p.y),vec2(.09,.28),vec2(.215+.13*walk,-.07+.06*walk))-.063;
    float legs=link(vec2(abs(p.x),p.y),vec2(.056,-.12),vec2(.091+.27*walk,-.65))-.081;
    return min(min(torso,head),min(arms,legs));
  }
  void main(){
    vec3 n=normalize(vNormal),eye=cameraPosition-world;
    float k=floor(lamp.x+.5),d=length(eye);
    float shade=daylight?exposureAt(world,n,1.):0.;
    float light=daylight?.59+.54*max(0.,dot(n,sunVector))*shade+.11*n.y:.24+.13*n.y;
    vec3 c=k==0.?vec3(.49,.53,.55):k==2.?vec3(.87,.86,.81):k==11.?vec3(.91,.594,.056):vec3(.093,.116,.135);
    c*=light;
    if(k==0.)c+=.21*shade*pow(max(0.,dot(normalize(eye),reflect(-sunVector,n))),26.);
    if(k>=3.&&k<=10.){
      if(!gl_FrontFacing)discard;
      float t=mod(waveTime-abs(lamp.y),48.);
      if(lamp.y<0.)t=mod(t+17.,48.);
      float stop=lamp.y<0.?11.:26.;
      bool red=t>=stop+3.,amber=(t>=stop&&t<stop+3.)||t>47.,green=t<stop;
      bool go=t>=stop+4.&&t<44.;
      bool on=k==3.||k==8.?red:k==4.||k==9.?amber:k==5.||k==10.?green:k==6.?!go:go;
      vec3 tint=k>=8.?vec3(1.,.959,.86):k==3.||k==6.?vec3(1.,.061,.014):k==4.?vec3(1.,.588,.013):vec3(.025,.96,.548);
      vec2 p=lamp.zw;
      float near=1.-smoothstep(15.,52.,d);
      float icon=1.;
      if(k==6.||k==7.)icon=1.-smoothstep(-.063,.063,person(p,k-6.));
      if(k==9.)icon=1.-smoothstep(.059,.16,abs(p.y));
      if(k==10.)icon=1.-smoothstep(.059,.16,abs(p.x));
      if(k==8.){
        vec2 q=p*sign(p.y);
        icon=1.-smoothstep(.07,.17,abs(length(q-vec2(0.,.306))-.297)+step(.105,q.x)*step(.32,q.y));
      }
      float grille=.89+.11*cos(54.*p.x)*cos(54.*p.y)*near;
      c=vec3(.032,.039,.043)+.064*tint;
      if(on)c+=tint*mix(1.,icon,near)*grille*(daylight?1.58:2.49);
    }
    gl_FragColor=vec4(airlight(eye,c),1.);
  }`,
  });
  let mesh;
  return (x, z, dist, buffers, warm = false) => {
    const visible =
      withinDetail(dist, 495, mesh?.visible, 50) &&
      withinDetail(Math.abs(x - 195), 528, mesh?.visible, 55) &&
      withinDetail(Math.abs(z - 413), 390, mesh?.visible, 40);
    if ((visible || warm) && !mesh && buffers) {
      mesh = new T.Mesh(signalGeometry(buffers), material);
      mesh.layers.enable(1);
      scene.add(mesh);
    }
    if (mesh) mesh.visible = visible;
    return mesh;
  };
}
