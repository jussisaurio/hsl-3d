import * as T from "three";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";

// Common hull paints, dealt by number. They say nothing about the owner.
export const paints = [
  [0.085, 0.17, 0.27], [0.1, 0.235, 0.32], [0.42, 0.095, 0.085], [0.085, 0.1, 0.115],
  [0.07, 0.215, 0.175], [0.13, 0.155, 0.36], [0.25, 0.075, 0.085],
];
export const paintFor = (n) => paints[(Math.imul(n, 2654435761) >>> 12) % paints.length];

// One material for the fleet and for the boats that lie at the piers.
export function shipMaterial() {
  return new T.ShaderMaterial({
    defines: { MOVES: 1 },
    side: T.DoubleSide,
    uniforms: { daylight },
    vertexShader: `
    attribute vec4 finish;
    varying vec3 p,local;
    flat varying vec3 paint;
    flat varying float kind;
    void main(){
      local=position;
      kind=finish.a;
      paint=kind==5.?instanceColor:finish.rgb/255.;
      vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);
      p=world.xyz;
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,
    fragmentShader: `
    uniform bool daylight;
    ${atmosphereGLSL}
    varying vec3 p,local;
    flat varying vec3 paint;
    flat varying float kind;
    float line(float u,float w,float a){return (1.-smoothstep(w,w+a,abs(fract(u+.5)-.5)))*(1.-smoothstep(.2,.9,a));}
    void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      vec3 view=cameraPosition-p;
      vec3 ray=normalize(view);
      if(dot(n,ray)<0.)n=-n;
      float sun=daylight?max(0.,dot(n,sunVector)):0.;
      sunHit=sunUsed=sun;
      // Decks and the sea throw light back under the overhangs.
      vec3 fill=daylight?vec3(.54,.61,.69)+.15*n.y+vec3(.03,.06,.06)*max(0.,-n.y):vec3(.155,.215,.33)+.07*n.y;
      vec3 light=fill+vec3(.62,.54,.42)*sun;
      vec3 c=paint;
      // Pick the wall's own axis in ship space, whatever the heading.
      vec3 wall=abs(cross(dFdx(local),dFdy(local)));
      float u=wall.x>wall.z?local.z:local.x;
      float a=fwidth(u)+.0001, b=fwidth(local.y)+.0001;
      float gloss=.0;
      if(kind==3.){
        gl_FragColor=vec4(airlight(view,daylight?paint*.92:paint*1.15),1.);
        return;
      }
      if(kind==4.){
        c*=1.-.19*step(.6,fract(u*4.))*(1.-smoothstep(.06,.18,a));
        c*=.77+.23*smoothstep(.03,.12,fract((local.y-10.4)/2.6));
        c*=1.-.45*line(u/12.05,.004,a/12.);
      }else if(kind==5.||kind==10.){
        // Welded plates: faint seams, and rust weeping below the scuppers.
        c*=1.-.10*max(line(u/7.2,.004,a/7.2),line(local.y/2.4,.012,b/2.4));
        float streak=fract(sin(floor(u*1.7)*12.9898)*43758.5453);
        c=mix(c,vec3(.36,.21,.13),.20*smoothstep(.86,1.,streak)*smoothstep(0.,2.5,local.y)*(1.-smoothstep(.2,.7,a)));
        gloss=.55;
      }else if(kind==7.){
        c*=1.-.24*line(local.x*3.2,.05,fwidth(local.x)*3.2);
      }else if(kind==11.){
        c*=.8+.35*n.y;
      }
      bool wide=kind==9.;
      if(kind==1.||kind==2.||kind==6.||kind==8.||kind==9.||kind==12.){
        // Row height and first sill for each kind of accommodation.
        vec2 row=kind==8.?vec2(1.68,1.78):kind==12.?vec2(2.5,2.45):vec2(3.,10.);
        float bay=kind==1.?1.5:kind==8.?1.42:kind==12.?1.7:wide?3.1:2.4;
        vec2 st=vec2(u/bay,(local.y-row.y)/row.x);
        vec2 at=fract(st), cell=abs(at-.5);
        vec2 blur=min(vec2(.49),.5*vec2(a/bay,b/row.x)+.001);
        // A glazed storey is one row of panes, wherever its sill sits.
        vec2 room=vec2(floor(st.x),kind==1.?floor(local.y/9.):floor(st.y));
        float rnd=fract(52.982*fract(dot(room,vec2(.06711,.005837))+.37));
        float home=fract(rnd*7.31);
        vec3 mirror=reflect(-ray,n);
        float fresnel=.06+.94*pow(1.-max(0.,dot(ray,n)),5.);
        vec3 sky=daylight?mix(horizonColor(mirror),skyZenith,smoothstep(0.,.8,mirror.y))*mix(.35,1.,smoothstep(-.25,.05,mirror.y)):horizonColor(mirror);
        vec3 pane=mix((daylight?vec3(.055,.085,.10)*skyLight:vec3(.02,.028,.045))*(.7+.6*rnd),sky,min(.8,fresnel+.16));
        float lit=daylight?0.:step(kind==1.?.18:wide?.52:.44,rnd);
        vec3 lamplight=mix(vec3(1.,.66,.34),vec3(1.,.86,.64),home)*(.62+.38*home);
        pane+=lamplight*lit;
        if(wide){
          // Loggias: slab edge, party walls, a glass front and a dark recess.
          float slab=1.-smoothstep(.075-blur.y,.075+blur.y,at.y);
          float party=smoothstep(.455-blur.x,.455+blur.x,cell.x);
          float front=1.-smoothstep(.40-blur.y,.40+blur.y,at.y);
          float rim=(1.-smoothstep(.012,.012+2.*blur.y,abs(at.y-.41)))*(1.-smoothstep(.05,.3,blur.y));
          float shade=mix(.34,.62,smoothstep(.95,.3,at.y));
          vec3 inside=mix(c*shade*light,pane,(1.-smoothstep(.30-blur.x,.30+blur.x,abs(at.x-.44)))*(1.-smoothstep(.78-blur.y,.78+blur.y,at.y)));
          vec3 balustrade=mix(inside,sky*vec3(.72,.86,.88)+vec3(.02,.05,.05),daylight?.42:.12);
          vec3 cabin=mix(inside,balustrade,front);
          cabin=mix(cabin,c*light,max(rim*.8,max(slab,party)));
          c=cabin;
        }else{
          float mask=kind==1.?1.-smoothstep(.465-blur.x,.465+blur.x,cell.x):
                     kind==2.?1.-smoothstep(.15-blur.x,.15+blur.x,length(cell*vec2(bay,row.x)/2.6)):
                     (1.-smoothstep(.27-blur.x,.27+blur.x,cell.x))*(1.-smoothstep(.24-blur.y,.24+blur.y,cell.y));
          // Recessed lintel and a fine gasket around the pane.
          if(kind!=2.&&kind!=1.){
            float edge=max(cell.x-.27,cell.y-.24), w=max(blur.x,blur.y);
            c*=.80+.20*smoothstep(-w,.045+w,edge);
          }
          c=mix(c*light,pane,mask);
        }
        // Lamplight spills over the paint around occupied decks.
        if(!daylight)c+=paint*vec3(.10,.064,.030);
      }else c*=light;
      if(gloss>0.){
        vec3 mirror=reflect(-ray,n);
        float f=pow(1.-max(0.,dot(ray,n)),5.)*gloss;
        c=mix(c,horizonColor(mirror)*(daylight?.8:1.),f);
        if(daylight)c+=vec3(1.,.93,.8)*sunLight*pow(max(0.,dot(mirror,sunVector)),60.)*.35;
      }
      // Weed and spray keep a dark, wet band just above the sea.
      float splash=smoothstep(.05,1.1,p.y+.22*sin(u*1.7+p.y));
      c*=mix(vec3(.40,.47,.43),vec3(1.),splash);
      gl_FragColor=vec4(airlight(view,c),1.);
    }`,
  });
}
