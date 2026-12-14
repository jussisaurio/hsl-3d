import * as T from "three";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { atmosphereGLSL } from "./look.js";
import { daylight } from "./lighting.js";
import { heightAt } from "./terrain.js";
import { trackEndGeometry } from "./track-end-geometry.js";

export function trackEnds(tracks, grain, geo = trackEndGeometry(tracks, heightAt)) {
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
