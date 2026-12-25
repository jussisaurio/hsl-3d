import { crowns, tubes } from "./domain/great-hall.js";
import { atmosphereGLSL } from "./look.js";
import { sunlightGLSL } from "./sunlight.js";

// How the inside of the central station is lit and painted. What does not move
// comes out of the light map of bake-great-hall.js. The patches of the sun are
// worked out for each point: its ray to the sun either meets an open pane of
// the big window or it does not. The same window, seen by way of the floor, is
// what the polished stone mirrors. No picture is drawn twice for that.
export const hallVertex = `
attribute float finish;attribute vec2 lit;uniform vec3 colours[15];uniform vec2 lightSize;
varying vec3 at,facing,tone,P;varying vec2 spot;flat varying float kind;
flat varying float reached;
uniform highp sampler2DShadow sunDepth;uniform mat4 sunMatrix;uniform vec2 sunScroll;uniform vec3 sunParams;
// Whether the sun gets past the houses across the square to a point of the
// window. What it sends round the hall depends on that.
float freeWindow(float u,float y){
 vec3 p=vec3(140.5+.998542*u+.053974*1.6,y,395.5-.053974*u+.998542*1.6);
 vec3 q=(sunMatrix*vec4(p,1.)).xyz*.5+.5;
 if(sunParams.z<=0.||max(abs(q.x-.5),abs(q.y-.5))>.49)return 1.;
 q.xy+=sunScroll;
 return texture(sunDepth,q);
}
void main(){at=position;
reached=.2*(freeWindow(-3.2,10.4)+freeWindow(2.7,10.4)+freeWindow(-.24,13.)+freeWindow(-3.2,15.6)+freeWindow(2.7,15.6));facing=normal;tone=colours[int(finish+.5)];kind=finish;spot=lit/lightSize;
vec4 world=modelMatrix*vec4(position,1.);P=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`;

// The window: heights above the sea, x from the middle of the hall.
const windowGLSL = `
// The share of light a row of bars leaves, averaged over a width of its own.
float bars(float x,float pitch,float wide,float blur){
 float n=wide/pitch,a=(x+.5*(blur+wide))/pitch,b=(x+.5*(wide-blur))/pitch;
 return 1.-(floor(a)+min(fract(a)/n,1.)-floor(b)-min(fract(b)/n,1.))*n*pitch/blur;
}
float arch(vec2 q,float blur){
 float d=max(length(vec2(q.x,max(0.,q.y-13.45)))-5.5,8.6-q.y);
 return 1.-smoothstep(-.5*blur,.5*blur,d);
}
float panes(vec2 q,float blur){
 float open=arch(q,blur);
 if(open<=0.)return 0.;
 open*=smoothstep(-.5*blur,.5*blur,max(abs(q.x),abs(q.y-10.37))-1.);
 return open*bars(q.x,.354,.035,blur)*bars(q.x,1.062,.2,blur)*bars(q.y-8.42,.536,.04,blur)*bars(q.y-8.5,1.072,.08,blur);
}`;
const list = (values) => values.map((v) => v.toFixed(3)).join(",");

// The driver takes a tenth of a second to prepare all of it at the first draw. So
// each kind of surface has a program of its own: 0 what stands in the open, 1
// plaster and reliefs, 2 the floor, 3 all the rest.
export const partOf = (id) => ([0, 1, 10].includes(id) ? 1 : id === 2 ? 2 : 3);
export const hallFragment = `
precision highp sampler2DArray;
uniform bool daylight;
uniform sampler2DArray baked;uniform sampler2D minerals;
uniform float peaks[22];uniform vec4 sunLayers,sunShares;
// Towards the sun, in the metres of the hall.
uniform vec3 sunAt,eyeAt;uniform float haze,used;
varying vec3 at,facing,tone,P;varying vec2 spot;flat varying float kind,reached;
${atmosphereGLSL}
${sunlightGLSL}
${windowGLSL}
float stored(float layer){float v=texture(baked,vec3(spot,layer)).r;return v*v*peaks[int(layer)];}
float edge(float d,float blur){return smoothstep(-.5*blur,.5*blur,d);}
// Whether a house or the portal stands before the sun. The soft shadows of the
// city, its coaches and trees are 15 to 35 % of what the driver has to prepare
// for the first draw. Two lookups are enough for a patch on the floor.
float pastHouses(vec3 p){
 if(sunParams.z<=0.)return 1.;
 vec3 q=(sunMatrix*vec4(p,1.)).xyz*.5+.5;
 if(max(abs(q.x-.5),abs(q.y-.5))>.49)return 1.;
 q.xy+=sunScroll;vec3 d=vec3(vec2(.34,.17)*sunParams.x,0.);
 return .5*(texture(sunDepth,q+d)+texture(sunDepth,q-d));
}
// Direct sun through the big window on a point that faces it.
float sunPatch(vec3 p,vec3 n){
 float f=dot(n,sunAt);
 if(f<=0.||sunAt.z<=.03||sunAt.y<=.01||p.z>1.)return 0.;
 // The lobby lies below the window.
 if(p.z>-1.32&&p.y<7.5)return 0.;
 float t=(1.05-p.z)/sunAt.z;
 vec3 q=p+sunAt*t;
 float x=q.x+.24,soft=max(.012,.0095*t);
 if(abs(x)>5.7||q.y<8.3||q.y>19.2)return 0.;
 float open=1.;
 // Over the sill and past the inner frame.
 if(p.z<-1.3){
  vec3 c=p+sunAt*(-1.3-p.z)/sunAt.z;
  open*=edge(c.y-8.9,soft)*edge(7.-length(vec2(c.x+.24,max(0.,c.y-13.45))),soft);
 }
 float u=p.x+.24;
 if(abs(u)>9.03&&p.z>-30.02){
  vec3 c=p+sunAt*(sign(u)*9.-u)/sunAt.x;
  open*=edge(c.z+26.5,soft)*edge(-12.5-c.z,soft)*edge(13.7-c.y,soft);
 }else if(p.z<-30.02){
  vec3 c=p+sunAt*(-30.-p.z)/sunAt.z;
  open*=edge(8.-abs(c.x+.24),soft)*edge(12.6-c.y,soft);
  if(p.z<-36.){
   c=p+sunAt*(-36.4-p.z)/sunAt.z;
   float middle=c.x+.24;middle-=4.9*clamp(floor(middle/4.9+.5),-1.,1.);
   open*=edge(1.65-abs(middle),soft)*max(edge(8.9-c.y,soft),.7*edge(c.y-9.4,soft)*edge(11.9-c.y,soft)*bars(middle,.85,.14,soft));
  }
 }
 if(open<=0.)return 0.;
 // The parapet round the escalators stands in the light.
 vec3 low=(vec3(-2.19,4.22,-9.24)-p)/sunAt,high=(vec3(4.19,5.33,-3.41)-p)/sunAt,near=min(low,high),far=max(low,high);
 float in0=max(near.x,max(near.y,near.z)),out0=min(far.x,min(far.y,far.z));
 bool within=p.x>-2.12&&p.x<4.12&&p.z>-9.22&&p.z<-3.48;
 if(!within&&in0>.02&&in0<out0)return 0.;
 if(within&&p.y<4.2){
  vec3 c=p+sunAt*(5.3-p.y)/sunAt.y;
  open*=edge(-3.5-c.z,soft)*edge(c.x+2.1,soft)*edge(4.1-c.x,soft);
 }
 open*=panes(vec2(x,q.y),soft);
 if(open<=.002)return 0.;
 // Houses across the square and the portal itself, from the city's shadows.
 vec2 ground=vec2(140.5,395.5)+mat2(.998542,-.053974,.053974,.998542)*vec2(q.x,1.5+.2*sunAt.z);
 return f*open*pastHouses(vec3(ground.x,q.y+.2*sunAt.y,ground.y));
}
// What the polished floor mirrors: window, lamps and the walls, more blurred
// the farther they are.
vec3 mirrored(vec3 p,vec3 r,vec3 sky,float level){
 bool back=p.z<-36.2,arm=p.z<-12.5&&p.z>-26.5;
 float side=back?33.5:arm?17.6:p.z<-30.?8.:9.;
 float wall=min((side-(p.x+.24)*sign(r.x))/max(1e-3,abs(r.x)),r.z>0.?((back?-36.9:-1.3)-p.z)/max(1e-3,r.z):((back?-52.5:-36.)-p.z)/min(-1e-3,r.z));
 float height=p.y+r.y*wall,blur=.12+.045*wall;
 vec3 seen=mix(vec3(.13,.17,.15),vec3(.80,.72,.55),edge(height-5.4,blur))*level;
 if(r.z>0.&&!back){
  float t=(1.05-p.z)/r.z;vec3 q=p+r*t;
  seen=mix(seen,sky,panes(vec2(q.x+.24,q.y),.15+.03*t)*edge(9.-abs((p+r*(-1.3-p.z)/r.z).x+.24),.3));
 }
 if(r.z<0.){
  // The high windows towards the platforms, and those over the archways.
  float t=((back?-52.5:-35.9)-p.z)/r.z,soft=.2+.045*t;vec3 q=p+r*t;
  float x=q.x+(back?.2:.24),open;
  if(back)open=edge(q.y-9.9,soft)*edge(12.7-q.y,soft)*bars(x+1.16,2.32,.97,soft);
  else{x-=4.9*clamp(floor(x/4.9+.5),-1.,1.);open=edge(1.7-abs(x),soft)*edge(q.y-9.4,soft)*edge(11.9-q.y,soft)*.8;}
  seen=mix(seen,sky*.85,open);
 }
 vec3 lamp=daylight?vec3(1.05,1.,.9):vec3(4.6,3.5,2.1);
 float middles[3]=float[3](${list(crowns.places)});
 for(int i=0;i<3;i++){
  vec3 c=vec3(-.24,${crowns.height.toFixed(2)},middles[i])-p;
  float t=dot(c,r);
  if(t<=0.||back)continue;
  vec3 miss=r*t-c;float soft=.25+.045*t;
  float ring=length(miss.xz)-1.3;
  seen=mix(seen,lamp,(daylight?.35:.85)*(1.-smoothstep(.12,.45+soft,abs(ring)))*(1.-smoothstep(.5,1.+soft,abs(miss.y))));
 }
 if(back){
  float t=(${tubes.height.toFixed(2)}-p.y)/max(.02,r.y),soft=.1+.045*t;vec3 q=p+r*t;
  float row=min(abs(q.z-(${tubes.rows[0].toFixed(2)})),abs(q.z-(${tubes.rows[1].toFixed(2)})));
  float x=abs(mod(q.x+.2+${(tubes.pitch / 2).toFixed(2)},${tubes.pitch.toFixed(2)})-${(tubes.pitch / 2).toFixed(2)});
  seen=mix(seen,lamp,(daylight?.3:.9)*edge(.2-row,soft)*edge(${tubes.half.toFixed(2)}-x,soft)*min(1.,.4/soft));
 }
 return seen;
}
// The fronts to the platforms stand in the open.
vec3 outdoors(vec3 n,vec3 view){
 float facing=max(dot(n,sunVector),0.),sun=facing*min(citySun(P,n,1.),pastHouses(P+n*sunParams.y));
 sunHit=sunUsed=sun;
 float grain=texture2D(minerals,vec2(at.x+at.z,at.y)/3.1).r-.5,wash=texture2D(minerals,vec2(at.x*.21,at.y*.017)).r-.5;
 vec3 r=reflect(-view,n);
 if(kind==9.||kind==14.){
  vec3 sky=horizonColor(vec3(r.x,abs(r.y),r.z));
  return daylight?mix(vec3(.10,.13,.15),sky,.42+.4*pow(1.-max(0.,dot(n,view)),3.)):vec3(1.,.76,.46)*(.62+.2*grain)+.1*sky;
 }
 vec3 c=tone;
 if(kind==12.){
  // Smooth render with the traces of its trowel, a pale band over the doors
  // and dirt under the ledges.
  c=mix(c,vec3(.60,.575,.54),edge(at.y-8.34,.02)*edge(9.72-at.y,.02));
  c*=1.+.10*grain+.09*wash-.13*edge(8.34-at.y,.8)*edge(at.y-7.4,.8);
  c*=.82+.18*smoothstep(3.9,6.,at.y);
 }else c*=1.+.2*grain;
 c*=daylight?vec3(.69,.78,.86)+sun*vec3(.66,.53,.40):vec3(.35,.47,.72)+vec3(.85,.56,.28)*(.25+.75*exp(-.35*abs(at.y-7.)));
 return c;
}
#ifdef CLEAR
// Glass only mirrors. A program of its own keeps the driver from preparing all
// the stone and tiles below a second time.
void paint(){
 vec3 n=normalize(facing),view=normalize(eyeAt-at),eye=cameraPosition-P;
 if(dot(n,view)<0.)n=-n;
 if(at.z<-52.62){
  vec3 N=vec3(.998542*n.x+.053974*n.z,n.y,.998542*n.z-.053974*n.x),r=reflect(-normalize(eye),N);
  vec3 seen=horizonColor(vec3(r.x,abs(r.y),r.z));
  gl_FragColor=vec4(airlight(eye,daylight?tone*.7+.2*seen:tone*vec3(.40,.45,.5)),.2);
  return;
 }
 vec3 r=reflect(-view,n);
 float bare=1.-max(0.,dot(n,view));
 vec3 glow=daylight?skyLight*vec3(.93,.98,1.04)*1.2:vec3(.10,.13,.20);
 vec3 seen=mirrored(at,vec3(r.x,abs(r.y),r.z),glow,used*.62);
 gl_FragColor=vec4(inAir(eye,shown(seen*min(.55,.06+.7*pow(bare,4.)))),.10+.6*pow(bare,4.));
}
#else
void paint(){
 vec3 n=normalize(facing),view=normalize(eyeAt-at);
 if(dot(n,view)<0.)n=-n;
 vec3 eye=cameraPosition-P;
 #if PART==0
  vec3 N=vec3(.998542*n.x+.053974*n.z,n.y,.998542*n.z-.053974*n.x);
  gl_FragColor=vec4(airlight(eye,outdoors(N,normalize(eye))),1.);
 #else
 vec3 sky=skyLight*vec3(.93,.98,1.04),light,shade;
 float direct=0.,steady;
 if(daylight){
  steady=stored(0.)*GAIN;
  float round=dot(sunShares,vec4(stored(sunLayers.x),stored(sunLayers.y),stored(sunLayers.z),stored(sunLayers.w)));
  direct=sunPatch(at,n);
  light=sky*steady+sunLight*vec3(1.,.93,.82)*(round*reached*SUNGAIN)+vec3(1.,.82,.56)*stored(1.)*LAMPS*mix(.16,.5,smoothstep(-33.,-38.,at.z));
 }else{
  steady=stored(1.)*LAMPS;
  light=vec3(1.,.80,.53)*steady+vec3(.20,.27,.40)*stored(0.)*GAIN*.35;
 }
 // The eye gets used to the light, so the dim end of the hall stays readable
 // and the wall beside the window keeps its colour.
 light*=1.24/(.42+max(light.r,max(light.g,light.b)))*used*(1.-.14*reached*float(daylight));
 // The sun itself stays far above that.
 light+=sunLight*vec3(1.,.93,.80)*direct*1.7;
 vec3 c=tone;
 float far=length(eyeAt-at),near=1.-smoothstep(14.,45.,far);
 vec3 w=abs(n);
 vec2 flat2=w.y>.7?at.xz:w.x>w.z?at.zy:at.xy;
 float grain=texture2D(minerals,flat2/2.3).r-.5,cloud=texture2D(minerals,flat2/19.).r-.5;
 float mirror=0.;vec3 glossy=n;
 #if PART==1
 if(kind==10.){
  // Carved buds in rows, on the corners and round the window. Their light
  // comes from the side of the window by day and from the crowns by night.
  bool bow=at.z>-1.4;
  vec2 q=bow?vec2(atan(at.y-13.45,at.x+.24)*22.,at.z*4.76+n.z*length(vec2(at.x+.24,at.y-13.45))*4.76):vec2((w.x>w.z?at.z:at.x)/.21,at.y/.29);
  q.x+=.5*mod(floor(q.y),2.);
  vec2 cell=fract(q)-.5,aa=fwidth(q);
  float r2=dot(cell*vec2(2.3,2.05),cell*vec2(2.3,2.05)),fade=1.-smoothstep(.3,.9,max(aa.x,aa.y));
  vec2 slope=cell*exp(-r2*1.6)*4.2;
  vec3 side=w.x>w.z?vec3(0.,0.,1.):vec3(1.,0.,0.);
  vec3 to=normalize((daylight?vec3(-.24,13.5,1.):vec3(-.24,13.1,-15.))-at);
  float bump=dot(slope,vec2(bow?.2:dot(side,to),to.y));
  c*=1.+fade*(bump*.42-.14*smoothstep(.7,1.6,r2))+.05*grain;
 }else if(kind<1.5){
  // Lime plaster: never quite even, a little darker where hands and heads reach.
  c*=1.+.04*grain*near+.05*cloud;
  c*=mix(.93,1.,smoothstep(5.4,7.2,at.y));
  if(kind>.5&&w.y+w.x>.5){
   // The fields of the vault between two ribs are parted by thin joints.
   float along2=atan(at.x+.24,at.y-14.2)*9./1.18,bay=(-1.3-at.z)/1.9133;
   float aa=max(.001,fwidth(along2)),d=abs(fract(along2+.5*mod(floor(bay),2.))-.5),b=abs(fract(bay*3.)-.5),ab=max(.001,fwidth(bay*3.));
   c*=1.-.13*(1.-smoothstep(.012,.03+aa,d))*(1.-smoothstep(.2,.7,aa))-.06*smoothstep(.485-ab,.5,b)*(1.-smoothstep(.2,.7,ab));
  }
 }
 #elif PART==2
 {
  vec2 slab=at.xz/.6,cell=floor(slab),cut=abs(fract(slab)-.5),aa=max(vec2(.001),fwidth(slab));
  float each=textureLod(minerals,(cell+.5)/256.,0.).r-.5,speck=texture2D(minerals,at.xz*1.7).r-.5;
  vec2 line=smoothstep(.5-.004-aa,vec2(.5),cut);
  float joint=max(line.x,line.y)*(1.-smoothstep(.25,.8,max(aa.x,aa.y)));
  // Feet have dulled the middle of the way from the doors to the trains.
  float worn=exp(-pow((at.x+.24-.9*sin(at.z*.13))/3.4,2.))*(.75+.5*cloud);
  c*=1.+.12*each+.22*speck*near+.08*cloud+.06*worn;
  c*=1.-.26*joint;
  mirror=(1.-.8*joint)*(1.-.35*worn)*(.85+.5*cloud);
  glossy=normalize(n+vec3(.010*each+.010*cloud,0.,.010*(each*7.-floor(each*7.)-.5)+.012*grain*near));
 }
 #else
 if(kind<3.5){
  // Glazed tiles on end.
  vec2 brick=vec2(flat2.x/.11,at.y/.235),aa=max(vec2(.001),fwidth(brick)),cut=abs(fract(brick)-.5);
  float each=textureLod(minerals,(floor(brick)+.5)/256.,0.).r-.5;
  vec2 line=smoothstep(.46-aa,vec2(.5),cut);
  float fade=1.-smoothstep(.25,.8,max(aa.x,aa.y));
  c*=1.+(.7*each-.45*max(line.x,line.y))*fade+.2*cloud;
  mirror=.55*(1.-max(line.x,line.y)*fade);glossy=normalize(n+vec3(.03*each,.04*each,.03*each)*fade);
 }else if(kind<4.5){
  bool upright=w.y<.7&&kind>0.;
  float streak=texture2D(minerals,upright?vec2(flat2.x*.9,at.y*.045):vec2(flat2.y*.9,flat2.x*.045)).r-.5,fine=texture2D(minerals,upright?vec2(flat2.x*4.3,at.y*.11):vec2(flat2.y*4.3,flat2.x*.11)).r-.5;
  c*=1.+.75*streak+.35*fine*near;
  mirror=.35;glossy=normalize(n+vec3(.02*fine));
 }else if(kind<5.5){mirror=2.;}
 else if(kind==7.&&at.y<4.2&&at.z>-9.3&&at.z<-1.5&&n.y>.3){
  // The treads of the escalators.
  float step=fract((at.z+9.2)/.4),rib=abs(fract(at.x/.045)-.5);
  c=mix(vec3(.05),vec3(.24,.245,.25)*(1.-.35*smoothstep(.25,.4,rib)*near),smoothstep(.04,.12,step))*(.7+.6*step);
 }else if(kind>7.5&&kind<8.5){
  vec2 brick=vec2(flat2.x/.26,at.y/.075);brick.x+=.5*mod(floor(brick.y),2.);
  vec2 aa=max(vec2(.001),fwidth(brick)),cut=abs(fract(brick)-.5);
  float each=textureLod(minerals,(floor(brick)+.5)/256.,0.).r-.5,fade=1.-smoothstep(.25,.8,max(aa.x,aa.y));
  vec2 line=smoothstep(vec2(.47,.42)-aa,vec2(.5),cut);
  c*=1.+fade*.5*each+.2*grain*near;
  c=mix(c,vec3(.45,.42,.38),.55*fade*max(line.x,line.y));
 }
 #endif
 vec3 glow=sky*1.2;
 if(!daylight)glow=vec3(.10,.13,.20);
 c*=light;
 if(kind==6.)c=daylight?vec3(.98,.94,.84)*(.78+.3*min(1.,steady)):vec3(1.34,1.13,.80);
 else if(kind==9.)c=(daylight?vec3(.90,.96,1.)*sky:vec3(.09,.12,.19))*(.93+.2*cloud);
 else if(kind==14.){c=vec3(.03,.035,.035);mirror=2.2;}
 #if PART!=1
 if(mirror>0.){
  vec3 r=reflect(-view,glossy);
  float bare=1.-max(0.,dot(glossy,view)),shine=mirror*(.045+.62*pow(bare,4.));
  vec3 seen=mirrored(at,vec3(r.x,abs(r.y),r.z),glow,used*(.30+.45*min(1.,dot(light,vec3(.33)))));
  if(kind==5.)c=c*.45+seen*tone*1.1;
  else c=mix(c,seen,min(.55,shine));
 }
 #endif
 #ifdef HAZE
 // Dust in the sunbeam: how much of the way to the eye runs through it. Every
 // point of that way sees the sun through a point on one line in the window.
 if(daylight&&sunAt.z>.05&&sunAt.y>.02){
  vec3 to=eyeAt-at;float sum=0.;
  for(int i=0;i<8;i++){
   vec3 p=at+to*((float(i)+.5)/8.);
   if(p.z>1.||p.z<-36.||abs(p.x+.24)>9.)continue;
   vec3 q=p+sunAt*(1.05-p.z)/sunAt.z;
   sum+=arch(vec2(q.x+.24,q.y),1.6);
  }
  c+=sunLight*vec3(1.,.9,.74)*haze*sum*min(30.,far)/8.;
 }
 #endif
 gl_FragColor=vec4(inAir(eye,shown(c)),1.);
 #endif
}
#endif
// The twilight wraps the one main it finds.
void main(){paint();}`;
