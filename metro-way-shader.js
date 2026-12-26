import { deck, hall, house, passage, rose, shaft } from "./domain/metro-way.js";
import { finish } from "./metro-way-meshes.js";

// The way down to the metro. Its lamps burn at every hour, so all light comes out
// of one map (bake-metro-way.js). Only the steps move, and only the polished floor
// mirrors: the rows of lamps over it, which are found again by their spacing.
const steps = `
// For each flight: where it begins and ends, its two heights, then the level part,
// the length of the slope, the depth of a step and how far the steps have come.
#ifndef FLIGHTS
#define FLIGHTS 2
#endif
uniform vec4 ends[FLIGHTS],belts[FLIGHTS];
attribute vec4 lane,step,chart;
float drop(int k,float u){return ends[k].z-(ends[k].z-ends[k].w)*clamp((ends[k].x-belts[k].x-u)/belts[k].y,0.,1.);}
void tread(out vec3 place,out vec3 normal,out vec2 spot,out float along){
 int k=int(lane.x+.5);float deep=belts[k].z,all=ends[k].x-ends[k].y;
 float j=step.x+lane.y*belts[k].w,s=clamp((j+step.y)*deep,0.,all);
 // A step stays level, and its front reaches down to the next one.
 float own=clamp((j+.5+step.w)*deep,0.,all);
 place=vec3(ends[k].x-s,drop(k,ends[k].x-own),lane.z+step.z*lane.w);
 along=step.y;
 normal=abs(step.y-1.)<.5&&step.w>=0.&&chart.x<0.?vec3(-1.,0.,0.):vec3(0.,1.,0.);
 vec4 c=abs(chart);
 spot=vec2(c.x+.5+(step.z*.5+.5)*(c.z-1.),c.y+.5+s/all*(c.w-1.));
}`;
export const wayVertex = `
uniform vec2 lightSize;uniform vec3 colours[21];
varying vec3 at,facing,tone;varying vec2 spot;varying float nose;flat varying float kind;
#ifdef TREADS
${steps}
#else
attribute vec2 lit;attribute float finish;
#endif
void main(){
 #ifdef TREADS
 tread(at,facing,spot,nose);kind=${finish.tread}.;
 #else
 at=position;facing=normal;spot=lit;kind=finish;nose=0.;
 #endif
 spot/=lightSize;tone=colours[int(kind+.5)];
 gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(at,1.);
}`;
const n = (v) => v.toFixed(3);
const box = ({ west, east, north, south }) => `vec4(${[west, east, north, south].map(n).join(",")})`;
export const wayFragment = `
uniform sampler2D baked,minerals;uniform float peak;uniform vec3 eyeAt;
varying vec3 at,facing,tone;varying vec2 spot;varying float nose;flat varying float kind;
bool within(vec2 p,vec4 b){return p.x>b.x&&p.x<b.y&&p.y>b.z&&p.y<b.w;}
// Rows of lamps: first one, spacing, half width across and length along u.
float rows(vec2 q,vec4 across,vec3 along,float blur){
 float w=abs(mod(q.y-across.x+.5*across.y,across.y)-.5*across.y)-across.z,u=mod(q.x-along.x,along.y);
 float side=1.-smoothstep(-.5*blur,.5*blur,w),run=smoothstep(-.5*blur,.5*blur,min(u,along.z-u));
 return side*run*min(1.,2.4*across.z/blur+.25);
}
// What the floor shows of the ceiling.
vec3 mirrored(vec3 p,vec3 r){
 float top=2.05;vec4 across=vec4(${n(hall.north + 0.9)},1.675,.1,0.);vec3 along=vec3(${n(hall.west + 2.75)},4.2,2.9);
 vec4 room=${box(hall)};
 if(p.y>-.9){top=3.33;across=vec4(${n(passage.north + 1.5)},2.8,.07,0.);along=vec3(${n(passage.west + 0.6)},3.1,2.5);room=${box(passage)};}
 else if(p.y>-3.){top=2.14;across=vec4(${n(deck.north + 1.8)},4.2,.08,0.);along=vec3(${n(deck.west + 1.2)},3.6,2.6);room=${box(deck)};}
 else if(p.y<-20.){top=-18.86;across=vec4(${n(shaft.north + 1.6)},2.55,.07,0.);along=vec3(${n(house.west + 0.8)},9.,3.5);room=vec4(-140.,${n(house.foot)},${n(shaft.north)},${n(shaft.south)});}
 float t=(top-p.y)/max(.02,r.y);vec2 q=p.xz+r.xz*t;
 vec3 dim=vec3(.20,.20,.195);
 if(!within(q,room))return dim*1.3;
 return mix(dim*.55,vec3(1.5,1.52,1.5),rows(q,across,along,.05+.028*t));
}
void main(){
 vec3 normal=normalize(facing),view=normalize(eyeAt-at),c=tone;
 if(dot(normal,view)<0.)normal=-normal;
 float far=length(eyeAt-at),near=1.-smoothstep(12.,40.,far),mirror=0.;
 vec3 w=abs(normal);
 vec2 flat2=w.y>.7?at.xz:w.x>w.z?at.zy:at.xy;
 float grain=texture2D(minerals,flat2/1.9).r-.5,cloud=texture2D(minerals,flat2/17.).r-.5;
 float v=texture2D(baked,spot).r;vec3 light=vec3(1.,.985,.95)*v*v*peak;
 // The eye gets used to the light.
 light*=1.32/(.55+max(light.r,light.b));
 if(kind==${finish.floor}.){
  // White terrazzo tiles of 30 cm, and the rose of the compass level.
  vec2 slab=at.xz/.3,aa=max(vec2(.001),fwidth(slab)),cut=abs(fract(slab)-.5);
  float each=textureLod(minerals,(floor(slab)+.5)/256.,0.).r-.5,speck=texture2D(minerals,at.xz*2.3).r-.5;
  vec2 line=smoothstep(.5-.008-aa,vec2(.5),cut);
  float joint=max(line.x,line.y)*(1.-smoothstep(.3,.9,max(aa.x,aa.y)));
  if(at.y<-4.&&at.y>-5.){
   vec2 q=at.xz-vec2(${n(rose.u)},${n(rose.w)});float r=length(q)/${n(rose.radius)};
   if(r<1.05){
    float blur=max(.002,fwidth(r)),turn=atan(q.y,q.x)/.785398,ray=abs(fract(turn+.5)-.5)*2.,longer=mod(floor(turn+.5),2.);
    // Eight rays, every second one shorter, each with a light and a dark half.
    float reach=mix(1.,.72,longer),edge=reach*(1.-ray*1.35)-r+.12*(1.-ray);
    float ringed=1.-smoothstep(.0,blur,abs(r-.62)-.10);
    c=mix(c,vec3(.50,.51,.52),.75*(1.-smoothstep(.80-blur,.80+blur,r)));
    c=mix(c,vec3(.36,.37,.385),.6*ringed);
    c=mix(c,fract(turn+.5)<.5?vec3(.15,.155,.165):vec3(.30,.31,.325),smoothstep(-blur,blur,edge)*smoothstep(.16,.16+blur,r));
    joint*=.4;
   }
  }
  c*=1.+.07*each+.20*speck*near+.10*cloud;c*=1.-.24*joint;
  mirror=(1.-.7*joint)*(.8+.5*cloud);
 }else if(kind==${finish.wall}.){
  // Pale enamelled panels on a dark base.
  vec2 panel=vec2(flat2.x/.9,flat2.y/.6),aa=max(vec2(.001),fwidth(panel)),cut=abs(fract(panel)-.5);
  vec2 line=smoothstep(.5-vec2(.006,.005)-aa,vec2(.5),cut);
  float each=textureLod(minerals,(floor(panel)+.5)/256.,0.).r-.5;
  c*=1.+.05*each+.05*cloud;c*=1.-.38*max(line.x,line.y)*(1.-smoothstep(.2,.7,max(aa.x,aa.y)));mirror=.6;
 }else if(kind==${finish.ceiling}.){
  float slat=abs(fract(at.z/.2)-.5),aa=max(.001,fwidth(at.z/.2));
  c*=1.-.6*smoothstep(.36-aa,.42,slat)*(1.-smoothstep(.2,.7,aa));
 }else if(kind==${finish.vault}.){
  float seam=abs(fract(at.x/1.55)-.5),aa=max(.001,fwidth(at.x/1.55));
  c*=1.-.35*smoothstep(.494-aa,.5,seam)*(1.-smoothstep(.2,.7,aa))+.04*cloud;
 }else if(kind==${finish.brown}.){
  // Ceramic tiles, each burnt a little differently.
  vec2 brick=flat2/vec2(.092,.13),aa=max(vec2(.001),fwidth(brick)),cut=abs(fract(brick)-.5);
  float each=textureLod(minerals,(floor(brick)+.5)/256.,0.).r-.5,fade=1.-smoothstep(.25,.8,max(aa.x,aa.y));
  vec2 line=smoothstep(.46-aa,vec2(.5),cut);
  // A few whole columns were burnt darker than the rest.
  float column=smoothstep(.12,.2,textureLod(minerals,vec2(floor(brick.x/3.)+.5,7.5)/256.,0.).r-.5)*step(.4,fract(floor(brick.y/9.)*.37+floor(brick.x/3.)*.61));
  c*=1.+(.24*each-.2*column-.26*max(line.x,line.y))*fade+.12*cloud;mirror=.4;
 }else if(kind==${finish.ribbed}.){
  float rib=fract((w.x>w.z?at.z:at.x)/.16),aa=fwidth((w.x>w.z?at.z:at.x)/.16);
  c*=1.+.5*cos(rib*6.283)*(1.-smoothstep(.25,.8,aa));
 }else if(kind==${finish.folded}.){
  // Sheets folded open, with the dark between them: wide at the crown, shut at the sides.
  vec2 fold=vec2(at.x/1.25,at.z/1.7);fold.x+=.5*mod(floor(fold.y),2.);
  vec2 cell=abs(fract(fold)-.5);float open=.34*smoothstep(.55,1.,w.y),aa=max(.02,fwidth(fold.x)),gap=cell.x-open*(1.-2.*cell.y),fade=1.-smoothstep(.35,1.,aa);
  c*=mix(1.-1.4*open,mix(.10,.82+.36*fract(fold.x),smoothstep(-aa,aa,gap)),fade);
 }else if(kind>=${finish.tiled}.){
  // Square panels, each in a shade of its own, some of them bright.
  vec2 panel=flat2/.62,aa=max(vec2(.001),fwidth(panel)),cut=abs(fract(panel)-.5);float fade=1.-smoothstep(.3,.9,max(aa.x,aa.y));
  vec2 cell=(floor(panel)+.5)/256.;float each=textureLod(minerals,cell,0.).r-.5,other=textureLod(minerals,cell+.37,0.).r-.5;
  c*=1.+(1.1*each)*fade;c+=vec3(.30,.10,.015)*smoothstep(.06,.12,other)*fade;
  vec2 line=smoothstep(.5-.012-aa,vec2(.5),cut);c*=1.-.45*max(line.x,line.y)*fade;mirror=.7;
 }else if(kind==${finish.rock}.){
  // Concrete sprayed on blasted rock.
  // It dried in crumbs as large as a thumb, with dark holes between them.
  float pit=texture2D(minerals,flat2*.9).r-.5,wash=texture2D(minerals,flat2/7.).r-.5,crumb=texture2D(minerals,flat2*.37+.31).r-.5;
  float hole=smoothstep(.04,.30,.6*pit+.55*crumb+.35*grain),lit2=smoothstep(.02,.28,-.5*pit-.6*crumb);
  c*=1.+(.7*grain+.35*lit2-.62*hole)*near+.35*cloud+.45*wash;
 }else if(kind==${finish.stone}.)c*=1.+.35*grain*near+.1*cloud;
 else if(kind==${finish.column}.)c*=1.+.05*grain*near;
 else if(kind==${finish.steel}.||kind==${finish.rubber}.){c*=1.+.08*grain;mirror=kind==${finish.steel}.?1.4:.6;}
 else if(kind==${finish.tread}.){
  float comb=at.z/.0091,rib=abs(fract(comb)-.5)*2.,fine=1.-smoothstep(.3,.9,fwidth(comb));
  c*=1.+.7*(rib-.5)*fine;
  // How far one is on this step. Past its edge by a hair is still the edge.
  float soft=clamp(fwidth(nose),.015,.3);
  if(normal.y>.5)c=mix(c,vec3(.80,.62,.12),smoothstep(.915-soft,.915+soft,nose)*(1.-smoothstep(16.,30.,far)));else c*=.55;
 }
 c*=light;
 if(kind==${finish.lamp}.)c=vec3(1.28,1.30,1.27);
 #ifdef CLEAR
 mirror=2.;c=vec3(.10,.12,.12);
 #endif
 if(mirror>0.){
  vec3 r=reflect(-view,normal);float bare=1.-max(0.,dot(normal,view)),shine=mirror*(.05+.6*pow(bare,4.));
  bool level=normal.y>.7;
  vec3 seen=level?mirrored(at,normalize(vec3(r.x,abs(r.y),r.z)+vec3(.003,0.,.004)*grain*near)):vec3(.42,.42,.41)*(.55+.75*smoothstep(-.1,.75,r.y))*(.4+.6*min(1.,light.g));
  if(kind==${finish.steel}.)c=c*.55+seen*tone*.75;else c=mix(c,seen,min(.6,shine));
 }
 // Bright lamps roll off as they do outdoors at night. No sky reaches down here.
 vec3 over=max(c-.78,0.);c=c-over+over/(1.+over*4.4);
 gl_FragColor=vec4(c,1.);
 #ifdef CLEAR
 gl_FragColor.a=.10+.55*pow(1.-max(0.,dot(normal,view)),4.);
 #endif
}`;
