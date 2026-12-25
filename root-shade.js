import { sprayGLSL } from "./domain/foliage-atlas.js";
import * as T from "three";
import { daylight, season } from "./lighting.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { waveTime } from "./look.js";
import { calm } from "./lit-shader.js";
import { seaWind } from "./sea-wind.js";

// What lies under a tree: its shade, the earth between its roots, an iron
// collar in a street, needles and fallen leaves. world.js fetches this before
// it plants the first tile, so it does not weigh on the opening scripts.
//
// Ground contact and broken shadows. Projected onto the pavement just
// above the draped road layer. Fade before distant shadows become subpixel.
export const rootGeometry = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
export const rootShade = (foliage) => new T.ShaderMaterial({
  uniforms: { daylight, ...sunUniforms, foliage, waveTime, calm, season, seaWind },
  transparent: true,
  depthWrite: false,
  vertexShader: `
 varying vec2 delta;
 varying float street;
 varying vec3 origin;
 varying vec2 crown;
 flat varying vec4 thrown;
 flat varying vec2 fading;
 flat varying vec4 shed;
 flat varying float shore;
 // The nearest edge of the paving: the way to it and its distance. Then the
 // leaves that lie on this side of it and beyond, on which side they gather
 // and how many.
 flat varying vec3 edge;
 flat varying vec4 swept;
 flat varying float lying;
 uniform vec2 season;
 uniform vec4 seaWind;
 float bedding(int bed,bool main_){return bed==0?1.25:(bed==1?.8:.4)*(main_?.3:1.);}
 void main(){
  int bits=int(instanceColor.z),lie=bits>>6;
  float kind=float(bits>>1&31);
  street=float(bits&1);
  shore=fract(instanceColor.z);
  // What lies below: the colour of its leaves, or minus the cover of needles.
  shed=kind==2.?vec4(.74,.27,.08,.85):kind==3.||kind==11.||kind==13.?vec4(.80,.62,.13,1.5):kind==7.||kind==5.?vec4(.50,.32,.15,1.):
   kind==6.||kind==9.?vec4(.62,.25,.10,1.4):kind==8.?vec4(.30,.31,.15,1.1):kind==4.?vec4(.34,.225,.135,-.42):
   kind==12.||kind>16.&&kind<19.?vec4(.27,.175,.11,-.72):kind==15.?vec4(.62,.42,.14,-.6):vec4(.78,.60,.17,1.);
  crown=vec2(length(instanceMatrix[0].xyz),instanceMatrix[1].y);
  origin=(modelMatrix*instanceMatrix*vec4(0.,-1.143,0.,1.)).xyz;
  // The far card takes over with its own shadow.
  float range=distance(cameraPosition,origin);
  fading=vec2(1.-smoothstep(140.,225.,range),1.-smoothstep(55.,115.,range));
  if(range>225.){
    gl_Position=vec4(2.,2.,2.,1.);return;
  }
  // The crowns shed most when they are half bare. Later the city rakes.
  lying=shed.a<0.?0.:season.y*(.12+.1*season.x+3.4*season.x*(1.-season.x))*(1.-smoothstep(130.,200.,range));
  int here=lie>>10&3,beyond=lie>>12&3;
  bool main_=(lie>>14&1)>0;
  float turn=.392699*float(lie&15),side=beyond>here?1.:-1.;
  edge=vec3(cos(turn),sin(turn),.1*float(lie>>4&63));
  // They come to rest at the kerb, most where the wind blows them against it.
  swept=vec4(bedding(here,main_),bedding(beyond,main_),side,
   here==beyond?0.:(main_?.35:1.)*(.8-.45*side*dot(edge.xy,seaWind.xy)));
  // Cover the crown's shadow wherever this sun throws it.
  // A crown is as tall as it is wide, so a low sun draws its shadow out.
  vec2 away=1.14*sunThrow()*crown.y,dir=normalize(away);
  thrown=vec4(dir,length(away),length(vec2(crown.x,.614*length(away))));
  // Leaves fall further out than the shade of the trunk and the lower boughs.
  // From afar they are only a tint, and the smaller card will do.
  float wide=crown.x*(1.+smoothstep(.05,.3,lying)*mix(.75,.3,smoothstep(60.,90.,range))),reach=max(1.27*wide,thrown.z+1.21*thrown.w);
  delta=dir*(position.x*(reach+1.33*wide)+.5*(reach-1.33*wide))+vec2(-dir.y,dir.x)*position.z*2.54*wide;
  vec3 p=origin+vec3(delta.x,.049+dot(delta,instanceColor.xy),delta.y);
  // The street bends away from this plane further out. Pull that end along
  // the view ray, which does not move it on the screen.
  p+=normalize(cameraPosition-p)*.012*length(delta);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,
  fragmentShader: `
 uniform bool daylight;
 uniform sampler2D foliage;
 uniform float waveTime;
 uniform vec2 season,calm;
 uniform vec4 seaWind;
 varying float street;
 varying vec2 delta,crown;
 varying vec3 origin;
 // Direction, distance and half length of the crown's shadow.
 flat varying vec4 thrown;
 flat varying vec2 fading;
 flat varying vec4 shed;
 flat varying float shore,lying;
 flat varying vec3 edge;
 flat varying vec4 swept;
 ${sunlightGLSL}
 ${sprayGLSL}
 // Fallen leaves, one to a cell of the ground. Neighbouring trees share the
 // cells, so their leaves never lie twice.
 vec4 fallen(vec2 p,float dense){
  // Bend the rows of cells, or the leaves stand like seedlings in a field.
  p+=.42*sin(p.yx*.61+1.7*sin(p.yx*.23));
  vec2 cell=floor(p),q=fract(p)-.5;
  vec3 h=fract(sin(vec3(dot(cell,vec2(12.99,78.23)),dot(cell,vec2(39.35,11.14)),dot(cell,vec2(73.16,52.24))))*43758.5);
  q-=.4*(h.xy-.5);
  float a=h.z*6.283,soft=.03+.7*fwidth(p.x+p.y);
  q=vec2(q.x*cos(a)+q.y*sin(a),q.y*cos(a)-q.x*sin(a))/(.46+.26*h.x);
  // Maples drop stars, the others a blade with a tip, bent about its rib.
  float rim=shed.a<.9?length(q)-.27-.13*cos(5.*atan(q.y,q.x)):abs(q.y+.35*(h.z-.5)*q.x*q.x*4.)-.23*(1.-q.x*q.x*5.6)*(1.1+q.x);
  float on=step(h.y,dense)*(1.-smoothstep(-soft,soft,rim));
  float rib=1.-smoothstep(0.,.03+soft,abs(q.y));
  return vec4(mix(vec3(.42,.29,.17),shed.rgb,h.x*(.45+.55*season.x))*(.86+.5*q.y*(h.z-.3)+.2*rib),on);
 }
 void main(){
 float d=length(delta);
 float shade=.68*(1.-smoothstep(.11,.66,d))+.15*exp(-d*.8);
 if(daylight){
   vec2 fall=thrown.xy,side=vec2(-fall.y,fall.x);
   vec2 q=vec2(dot(delta,fall),dot(delta,side));
   float trunk=1.-smoothstep(.05,.17,length(vec2(q.x-clamp(q.x,0.,thrown.z),q.y)));
   q.x-=thrown.z;
   float blown=waveTime-calm.x;
   q+=.043*sin(dot(origin.xz,vec2(.34,.23))-blown*1.52);
   vec2 st=q/vec2(thrown.w,crown.x);
   float leaves=1.-smoothstep(.47,1.21,length(st)+.07*sin(q.x*5.)*sin(q.y*4.));
   bool leafy=season.x>.5;
   float span=leafy?.105:.21;
   vec2 dx=dFdx(st)*span,dy=dFdy(st)*span;
   // Most of a long card is bare. Nothing is read there.
   if(max(leaves,trunk)>.004){
    // Broken light under leaves, or the lace of a bare crown.
    if(leaves>0.){
     vec2 one=clamp(st*.42+.5,.03,.97),two=clamp(mat2(.31,-.27,.27,.31)*st+.5+.011*sin(blown*vec2(1.9,2.3)+origin.xz),.03,.97);
     float mottling=textureGrad(foliage,leafy?leafySpray(one,0.):bareSpray(one,false),dx,dy).a;
     mottling+=textureGrad(foliage,leafy?leafySpray(two,0.):bareSpray(two,false),dx,dy).a;
     leaves*=.38+.53*mottling;
    }
    // One comparison will do under so soft a shadow.
    sunCoarse=true;
    sunTrees=0.;
    shade=max(shade,(.29*leaves+.33*trunk)*exposureAt(origin+vec3(delta.x,.4,delta.y),vec3(0.,1.,0.),1.)*min(1.,sunLight.r)*sunThrown());
   }
 }
 // Street register entries get a ventilated iron collar. Filter the
 // concentric slots by pixel footprint at shallow viewing angles.
 float pixel=max(.001,fwidth(d));
 float outer=clamp(.53+.08*crown.x,.66,.97);
 float rim=1.-smoothstep(outer-pixel,outer+pixel,d);
 float collar=street*rim*fading.y;
 vec3 color=vec3(.036,.054,.072);
 if(collar>.001){
   float ring=abs(fract(d*16.)-.5);
   float holes=1.-smoothstep(.11,.23,ring);
   holes*=smoothstep(.03,.07,abs(fract(atan(delta.y,delta.x)*2.54648)-.5));
   holes=mix(holes,.28,smoothstep(.011,.068,pixel));
   vec3 iron=vec3(.247,.255,.263)*(1.-.77*holes);
   iron+=.11*smoothstep(outer-.045,outer-.023,d);
   vec3 soil=vec3(.172,.127,.089);
   float inside=max(.29,crown.x*.102);
   vec3 grate=mix(soil,iron,smoothstep(inside-pixel,inside+pixel,d));
   color=mix(color,grate*(daylight?1.:.45)*(1.-shade*.63),collar);
   shade=max(shade,collar);
 }
 // Grass does not grow up to the trunk. Between the roots lies trodden earth.
 float range=length(cameraPosition-origin),bearing=atan(delta.y,delta.x+1e-5);
 vec2 at=origin.xz+delta;
 float grit=.5+.25*(sin(at.x*31.+4.*sin(at.y*17.))+sin(at.y*29.+4.*sin(at.x*19.)));
 grit=mix(grit,.5,smoothstep(.02,.08,pixel));
 float ragged=.11*crown.x+.16+.11*sin(bearing*2.+origin.x*3.)+.07*sin(bearing*5.+origin.z)+.34*(grit-.5);
 float open=1.;
 #ifdef SNOW
 open-=snowCover;
 #endif
 float earth=(1.-street)*open*(1.-smoothstep(ragged-.3-pixel,ragged+.3+pixel,d))*fading.y;
 // Needles lie all year, thickest near the trunk.
 vec3 ground=vec3(.292,.243,.180)*(.75+.5*grit);
 float carpet=max(0.,-shed.a)*open*(1.-street)*(1.-smoothstep(.35,1.15,d/crown.x+.35*(grit-.5)))*(.55+.45*grit);
 ground=mix(ground,shed.rgb*(.7+.6*grit),carpet/max(.001,max(carpet,earth)));
 earth=max(earth*.86,carpet*fading.x);
 color=mix(color,ground*(daylight?1.1-.45*shade:.2),earth);
 shade=mix(shade,1.,earth*.9);
 float litter=lying*(1.-collar);
 #ifdef SNOW
 litter*=1.-snowCover;
 #endif
 if(litter>0.){
  // The wind leaves them in patches, along the kerb and round the trunk on
  // the side that it blows from.
  float off=dot(delta,edge.xy)-edge.z,patches=sin(at.x*.9+2.*sin(at.y*.6))*sin(at.y*1.1+origin.x);
  float heap=1.5*swept.w*exp(-pow((off*swept.z-.24)/.3,2.))*(.8+.45*sin(at.x*1.3+at.y*1.7));
  heap+=.9*exp(-pow((d-.13*crown.x-.2)/.3,2.))*(1.-.6*dot(delta,seaWind.xy)/max(.1,d));
  float out_=d/crown.x+1.7*shore;
  float dense=litter*((off<0.?swept.x:swept.y)*(.8+.4*patches)*(1.-smoothstep(1.,2.2,out_))+heap*(1.-smoothstep(1.6,2.2,out_)));
  float fine=.72+.28*shed.a;
  // Each lookup costs, and most of a long shadow has no leaves.
  if(dense>.004){
  vec4 leaf=fallen(at*7.7*fine,dense),under=fallen(mat2(.82,.57,-.57,.82)*at*9.1*fine,dense);
  leaf.rgb=mix(under.rgb,leaf.rgb,leaf.a);
  leaf.a=max(leaf.a,under.a);
  // In a drift older leaves lie below, brown and matted.
  float mat_=smoothstep(.85,1.7,dense+.5*(grit-.5));
  leaf.rgb=mix(vec3(.33,.225,.125)*(.7+.6*grit),leaf.rgb,leaf.a);
  leaf.a=max(leaf.a,.65*mat_);
  // Too small for a pixel, they only tint the grass.
  leaf=mix(leaf,vec4(mix(vec3(.46,.34,.19),shed.rgb,.45),.34*min(1.,dense)),smoothstep(.03,.08,pixel));
  color=mix(color,leaf.rgb*(daylight?1.-.6*shade:.2),leaf.a);
  shade=max(shade,.9*leaf.a);
  }
 }
 #ifdef SNOW
 // Snow throws light into the shade, also into the hollow round a trunk.
 float hollow=snowCover*(1.-collar);
 shade*=1.-.45*hollow;
 color=mix(color,daylight?vec3(.10,.145,.24):color,hollow);
 #endif
 gl_FragColor=vec4(color,shade*fading.x);
 }`,
});
