import { recordTexels, styles } from "./wall-frames.js";
import { signRows } from "./shop-signs.js";
import { tileSize } from "./domain/grid.js";

// Architecture for one measured wall, laid out in metres from its own
// width and height. \`relief\` is a height field in metres. Its slope lights
// mouldings and a short march through it casts their shadows.
export const facadeEngine = `
uniform highp sampler2D wallRecords;
uniform sampler2D shopSigns;
struct Wall{
 vec2 p,size,px;     // position, extent and pixel footprint in metres
 vec3 paint,sun,eye; // sun and view in wall space: along, up, out
 float seed,style,base,floorH,bay,floors,bays,crown;
 float lift;         // metres from the street to the foot of the wall
 vec2 pane;          // half width and height of an upper window
 float sill;
};
float wallHash(vec3 p){
 p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);
 return fract((p.x+p.y)*p.z);
}
float cover(float x,float radius,float w){return clamp((radius-abs(x))/max(w,.002)+.5,0.,1.);}
bool styled(float s,int k){return abs(s-float(k))<.5;}
Wall readWall(float id,vec3 world,vec3 n,vec3 toEye){
 int i=int(id+.5);
 ivec2 at=ivec2((i%256)*${recordTexels},i/256);
 vec4 a=texelFetch(wallRecords,at,0),b=texelFetch(wallRecords,at+ivec2(1,0),0),c=texelFetch(wallRecords,at+ivec2(2,0),0);
 Wall w;
 vec3 t=vec3(b.x,0.,b.y);
 w.p=vec2(dot(world.xz-a.xy,b.xy),world.y-a.z);
 w.size=b.zw;w.seed=a.w;w.paint=c.rgb;w.style=floor(c.a+.001);w.lift=fract(c.a+.001)*200.;
 vec3 out3=normalize(vec3(n.x,0.,n.z));
 w.sun=vec3(dot(sunVector,t),sunVector.y,dot(sunVector,out3));
 w.eye=vec3(dot(toEye,t),toEye.y,dot(toEye,out3));
 vec3 dx=dFdx(world),dy=dFdy(world);
 w.px=vec2(length(vec2(dot(dx,t),dot(dy,t))),length(vec2(dx.y,dy.y)));
 bool low=styled(w.style,${styles.timber}),ribbon=styled(w.style,${styles.ribbon}),curtain=styled(w.style,${styles.glass}),classic=styled(w.style,${styles.classic});
 float H=w.size.y;
 w.base=H>10.5&&w.lift<3.?(classic?4.7:4.2):0.;
 w.crown=low?.35:curtain?.3:ribbon?.7:classic?1.35:.8;
 float body=max(2.4,H-w.base-w.crown);
 w.floors=max(1.,floor(body/(low?2.95:curtain?3.6:classic?3.75:3.25)+.5));
 w.floorH=body/w.floors;
 float unit=low?2.7:ribbon?1.55:curtain?1.5:classic?2.95:2.65+.5*fract(w.seed*7.3);
 float margin=ribbon||curtain?.0:.55;
 w.bays=max(1.,floor((w.size.x-2.*margin)/unit+.5));
 w.bay=(w.size.x-2.*margin)/w.bays;
 w.p.x-=margin;
 w.sill=low?.85:ribbon?.95:curtain?.42:.82;
 w.pane=vec2(low?.52:ribbon?w.bay*.5-.045:curtain?w.bay*.5-.03:classic?.62:.58+.18*fract(w.seed*3.7),
   .5*(low?1.35:ribbon?1.55:curtain?w.floorH-.5:min(w.floorH-1.35,classic?2.15:1.75)));
 return w;
}
// Cell of the upper storeys: offset from the pane centre, and its index.
vec4 upperCell(Wall w,vec2 p){
 vec2 cell=vec2(floor(p.x/w.bay),floor((p.y-w.base)/w.floorH));
 return vec4(p.x-(cell.x+.5)*w.bay,p.y-w.base-cell.y*w.floorH-w.sill-w.pane.y,cell);
}
// Street level openings take two bays when the wall has room.
float streetUnit(Wall w){return w.bay*(mod(w.bays,2.)<.5?2.:1.);}
vec4 streetCell(Wall w,vec2 p){
 float b=streetUnit(w);
 float k=floor(p.x/b);
 vec2 h=vec2(b*.5-(styled(w.style,${styles.classic})?.62:.42),(w.base-1.35)*.5);
 return vec4(p.x-(k+.5)*b,p.y-.42-h.y,h);
}
// Bays keep a symmetrical rhythm: wider windows mark the middle and the
// second bay from each end.
float paneHalf(Wall w,float col){
 if(!(styled(w.style,${styles.classic})||styled(w.style,${styles.stucco})||styled(w.style,${styles.brick}))||w.bays<4.)return w.pane.x;
 float k=min(col,w.bays-1.-col),middle=step(abs(col-.5*(w.bays-1.)),.6);
 float accent=max(middle,fract(w.seed*23.)>.5?step(abs(k-1.),.1):0.);
 return min(w.bay*.5-.30,w.pane.x*(1.+.62*accent));
}
bool arched(Wall w,float row){return styled(w.style,${styles.classic})&&fract(w.seed*5.7)>.52&&row>w.floors-1.5&&w.floors>2.;}
float upperOpen(Wall w,vec4 c){
 if(c.w<0.||c.w>=w.floors||c.z<0.||c.z>=w.bays)return -1.;
 float half_=paneHalf(w,c.z);
 float d=min(half_-abs(c.x),w.pane.y-abs(c.y));
 if(arched(w,c.w)){
   float spring=w.pane.y-half_;
   if(c.y>spring)d=min(d,half_-length(vec2(c.x,c.y-spring)));
 }
 return d;
}
// Wrought iron balconies on some bays of the living floors.
bool balcony(Wall w,float col,float row){
 if(!(styled(w.style,${styles.classic})||styled(w.style,${styles.stucco}))||w.bays<3.||row<.5||row>w.floors-.5)return false;
 float k=min(col,w.bays-1.-col),plan=fract(w.seed*31.);
 if(col<0.||col>=w.bays)return false;
 if(styled(w.style,${styles.classic})&&row>w.floors-1.5)return false;
 return plan<.30?abs(col-.5*(w.bays-1.))<.6:plan<.55?abs(k-1.)<.1:plan<.68?mod(col,3.)==1.:false;
}
const float balconyDeep=.85;
// Coverage of ironwork seen or lit through at a point on the balcony front.
vec2 ironwork(Wall w,vec2 p,float foot){
 vec2 cell=vec2(floor(p.x/w.bay),floor((p.y-w.base+.18)/w.floorH));
 if(!balcony(w,cell.x,cell.y))return vec2(0.);
 float x=p.x-(cell.x+.5)*w.bay,y=p.y-w.base-cell.y*w.floorH;
 float wide=min(w.bay*.5-.12,1.35);
 if(abs(x)>wide)return vec2(0.);
 float slab=cover(y+.05,.09,foot);
 float rail=max(cover(y-1.02,.028,foot),cover(y-.14,.018,foot));
 float bars=cover(abs(fract(x/.115)-.5)*.115,.0085,foot)*step(.04,y)*step(y,1.02);
 vec2 scroll=vec2((fract(x/.46)-.5)*.46,y-.56);
 bars=max(bars,cover(length(scroll)-.15,.011,foot));
 bars=mix(bars,.24*step(.04,y)*step(y,1.02),smoothstep(.02,.06,foot));
 bars=max(bars,cover(abs(x)-wide+.02,.02,foot)*step(0.,y)*step(y,1.02));
 return vec2(max(slab,max(rail,bars)),slab);
}
float streetOpen(Wall w,vec2 p,out vec4 c){
 c=streetCell(w,p);
 if(w.base<=0.||p.y>w.base||p.x<0.||p.x>w.bay*w.bays)return -1.;
 float d=min(c.z-abs(c.x),c.w-abs(c.y));
 // Older houses carry arches.
 if(styled(w.style,${styles.classic})&&w.seed<.30){
   float spring=c.w-c.z*.62;
   if(c.y>spring)d=min(d,1.-length(vec2(c.x/c.z,(c.y-spring)/(c.z*.62))));
 }
 return d;
}
float ledge(float d,float deep,float tall){return deep*step(0.,d)*step(d,tall);}
float relief(Wall w,vec2 p){
 float top=w.size.y-p.y,h=0.;
 bool classic=styled(w.style,${styles.classic}),stucco=styled(w.style,${styles.stucco});
 bool sheer=styled(w.style,${styles.ribbon})||styled(w.style,${styles.glass});
 vec4 s;
 if(w.base>0.&&p.y<w.base){
   if(streetOpen(w,p,s)>0.)return -.30;
   if(sheer)return 0.;
   // Channelled ashlar with a plinth.
   vec2 block=vec2(1.24,.46);
   float row=floor(p.y/block.y);
   vec2 j=vec2(fract(p.x/block.x+.5*mod(row,2.)),fract(p.y/block.y));
   vec2 e=min(j,1.-j)*block;
   float cut=classic?.030:.012;
   h=.07-(1.-smoothstep(.0,.028,min(classic?e.x:1.,e.y)))*cut+.05*step(p.y,.55);
   h=max(h,ledge(w.base-p.y,.20,.24));
   return h;
 }
 vec4 c=upperCell(w,p);
 float open=upperOpen(w,c);
 if(open>0.)return sheer?-.06:-.19;
 if(styled(w.style,${styles.timber})){
   float board=fract(p.y/.17);
   h=.016*board;
   if(open>-.13)h=.045;
   return max(h,ledge(top,.30,.16));
 }
 if(sheer){
   h=max(ledge(top,.10,.34),0.);
   return h;
 }
 bool inside=c.w>=0.&&c.w<w.floors&&c.z>=0.&&c.z<w.bays;
 if(inside){
   float wide=paneHalf(w,c.z);
   vec2 a=abs(c.xy)-vec2(wide,w.pane.y);
   bool arch=arched(w,c.w);
   if(classic){
     if(arch?open>-.17:max(a.x,a.y)<.17)h=.055;
     // Sill on brackets, and a hood over the main storeys.
     if(a.x<.24&&c.y<-w.pane.y&&c.y>-w.pane.y-.15)h=.15;
     float up=c.y-w.pane.y;
     bool noble=c.w<1.5||(c.w<2.5&&w.floors>4.);
     if(noble&&a.x<.30&&up>.17&&up<.34)h=.21;
     if(c.w<.5&&up>.34&&w.seed<.72){
       float slope=.36*(1.-abs(c.x)/(wide+.30));
       if(fract(w.seed*41.)>.5)slope=.34*sqrt(max(0.,1.-pow(c.x/(wide+.30),2.)));
       if(up-.34<slope)h=slope-(up-.34)<.10?.19:.08;
     }
   }else if(stucco){
     if(a.x<.10&&c.y<-w.pane.y&&c.y>-w.pane.y-.08)h=.09;
     if(w.seed>.70&&max(a.x,a.y)<.13)h=.028;
   }else if(a.x<.08&&c.y<-w.pane.y&&c.y>-w.pane.y-.10)h=.07;
 }
 if(classic){
   h=max(h,ledge(p.y-w.base-w.floorH*min(1.,w.floors-1.)+.10,.09,.20)*step(1.5,w.floors));
   // Cornice: frieze, dentils and a projecting slab.
   h=max(h,ledge(top,.62,.24));
   h=max(h,ledge(top-.24,.30,.18));
   if(top>.42&&top<.64)h=max(h,.26*step(.45,fract(p.x/.34)));
   h=max(h,ledge(top-.64,.07,.14));
   // Quoins on both ends.
   float side=min(p.x+.55,w.size.x-.55-p.x);
   float q=.38+.20*step(.5,fract(p.y/.84));
   if(w.size.x>7.&&side<q)h=max(h,.05*step(.03,fract(p.y/.42)*.42));
 }else{
   h=max(h,ledge(top,.38,.20));
   h=max(h,ledge(top-.20,.12,.10));
   h=max(h,ledge(p.y-w.base,.06,.12)*step(.1,w.base));
 }
 return h;
}
// A furnished box behind each pane. Returns light leaving the glass.
vec3 wallRoom(Wall w,vec2 q,vec2 lo,vec2 hi,float deep,vec3 id,bool shop){
 vec3 d=vec3(-w.eye.xy,-max(.05,w.eye.z));
 vec3 p=vec3(q,0.);
 vec2 edge=vec2(d.x>0.?hi.x:lo.x,d.y>0.?hi.y:lo.y);
 vec3 t=vec3((edge-p.xy)/(d.xy+vec2(1e-5)),-deep/d.z);
 float hit=min(t.x,min(t.y,t.z));
 vec3 r=p+d*hit;
 float h=wallHash(id),h2=wallHash(id+17.),h3=wallHash(id+31.);
 vec2 g=(r.xy-lo)/(hi-lo);
 float back=clamp(-r.z/deep,0.,1.);
 vec3 paper=mix(vec3(.74,.68,.58),mix(vec3(.47,.55,.55),vec3(.70,.48,.38),h2),step(.55,h3)*.8);
 vec3 c;
 if(hit==t.z){
   c=paper;
   // Shelves, pictures and a door on the far wall.
   if(shop){
     vec2 s=vec2(g.x*7.,g.y*6.);
     vec3 goods=.25+.6*vec3(wallHash(vec3(floor(s*vec2(3.,1.)),h*9.)),wallHash(vec3(floor(s*vec2(3.,1.)),h*9.+3.)),wallHash(vec3(floor(s*vec2(3.,1.)),h*9.+5.)));
     if(g.y<.72)c=fract(s.y)<.12?vec3(.36,.27,.2):goods*vec3(1.,.87,.72);
   }else{
     vec2 a=abs(g-vec2(.32+.36*h2,.56));
     if(a.x<.11&&a.y<.10)c=mix(vec3(.24,.22,.2),vec3(.65,.44,.25),h3);
     if(abs(g.x-.82)<.09&&g.y<.66)c*=.62;
     if(g.y<.30&&abs(g.x-.36)<.24)c=mix(vec3(.24,.27,.32),vec3(.46,.24,.18),h);
   }
 }else if(hit==t.y)c=d.y>0.?vec3(.86,.84,.79):vec3(.37,.25,.16)*(.86+.2*step(.5,fract(r.x*4.)));
 else c=paper*.86;
 float lit=step(shop?.22:.50,h);
 vec3 bulb=mix(vec3(1.,.63,.30),vec3(1.,.82,.58),h2);
 if(h2>.90)bulb=vec3(.72,.84,1.);
 vec3 lamp=vec3(mix(lo.x,hi.x,.5),hi.y-.45,-deep*.5);
 float fall=1.6/(1.+.55*dot(r-lamp,r-lamp));
 vec3 light;
 if(daylight)light=vec3(.36,.40,.45)*(1.-.80*back)+.22*lit*step(.72,h3)*bulb*fall;
 else light=lit*bulb*(.30+1.15*fall)*(shop?1.25:.55+.65*h3)+(1.-lit)*vec3(.018,.024,.040);
 c*=light;
 // The shade itself glows.
 vec3 closest=p+d*max(0.,dot(lamp-p,d)/dot(d,d))-lamp;
 if(!daylight)c+=lit*bulb*(1.-smoothstep(.10,.17,length(closest*vec3(1.,1.5,1.))))*1.1;
 // Curtains hang just behind the glass.
 if(!shop){
   vec2 e=(q-lo)/(hi-lo);
   float width=paneHalf(w,id.x)/(hi.x-lo.x);
   float x=abs(e.x-.5)/width;
   float drawn=h3>.86?0.:.62+.33*h2;
   if(x>drawn){
     float fold=.80+.20*sin(q.x*46.+h*40.);
     vec3 cloth=mix(vec3(.80,.77,.70),mix(vec3(.55,.37,.29),vec3(.40,.49,.47),h),step(.7,h2))*fold;
     c=cloth*(daylight?vec3(.36,.39,.43):lit*bulb*.62+vec3(.02,.026,.04));
   }
 }
 return c;
}
// The same room from across the city, where its window spans a few pixels.
vec3 distantRoom(vec3 id,bool shop){
 float h=wallHash(id),h2=wallHash(id+17.);
 vec3 paper=vec3(.66,.60,.52);
 if(daylight)return paper*vec3(.22,.25,.28);
 vec3 bulb=h2>.90?vec3(.72,.84,1.):mix(vec3(1.,.63,.30),vec3(1.,.82,.58),h2);
 return paper*(step(shop?.22:.50,h)*bulb*(shop?1.3:.95)+vec3(.010,.014,.022));
}
vec3 paneSky(Wall w,vec3 world,vec3 n,vec3 toEye,vec3 id){
 // Old glass is never quite flat.
 vec3 m=normalize(n+vec3(wallHash(id+3.)-.5,.6*(wallHash(id+5.)-.5),wallHash(id+7.)-.5)*.035);
 vec3 ray=reflect(-toEye,m);
 float skyline=textureLod(horizon,(world.xz-origin+ray.xz*26.)/${tileSize}.,0.).r*255.;
 float open=smoothstep(-2.5,3.5,world.y+26.*ray.y-skyline);
 vec3 sky=mix(horizonColor(ray)*(daylight?.92:.75),daylight?vec3(.33,.50,.74)*skyLight:vec3(.05,.075,.14),smoothstep(.05,.75,ray.y));
 vec3 street=daylight?vec3(.30,.285,.26)*skyLight:vec3(.075,.062,.055);
 return mix(street,sky,open);
}
// Overlap of a pixel with an opening, as a share of the pixel.
float boxed(float x,float half_,float px){return clamp((half_+.5*px-abs(x))/px,0.,min(1.,2.*half_/px));}
vec3 granitePaint(Wall w,bool sheer){return sheer?vec3(.50,.51,.52):mix(vec3(.62,.58,.53),mix(w.paint,vec3(.58,.50,.46),.5),step(.5,fract(w.seed*11.)));}
float footShade(Wall w,float y){return mix(.80,1.,smoothstep(0.,1.1,y+w.lift))*mix(.74,1.,smoothstep(0.,4.5,y+w.lift*.5));}
// The same wall once a pixel covers more than its mouldings: paint, box
// filtered windows and the shadow of the cornice.
vec3 distantFacade(Wall w,vec3 world,vec3 n,vec3 toEye,float exposure,float ambient,float foot){
 vec2 p=w.p,px=max(w.px,vec2(.05));
 bool classic=styled(w.style,${styles.classic}),curtain=styled(w.style,${styles.glass}),ribbon=styled(w.style,${styles.ribbon});
 bool blank=styled(w.style,${styles.blank}),street=w.base>0.&&p.y<w.base&&!blank;
 float top=w.size.y-p.y,slab=classic?.24:.20;
 vec3 trim=mix(w.paint,vec3(.95,.93,.88),.62);
 vec3 albedo=street?granitePaint(w,ribbon||curtain):w.paint;
 if(!blank)albedo=mix(albedo,trim,.5*clamp((slab+.2-top)/foot+.5,0.,1.));
 vec3 c;
 float height=p.y+w.lift,shade=footShade(w,p.y);
 if(daylight){
   float sunny=0.;
   if(w.sun.z>0.&&exposure>0.){
     float reach=slab+(classic?.62:curtain||ribbon?.10:.38)*max(0.,w.sun.y)/max(.02,w.sun.z);
     sunny=blank?1.:mix(1.-step(slab,top)*(1.-smoothstep(reach-foot,reach+foot,top)),1.,smoothstep(.3,.6,foot));
     sunHit*=sunny;sunUsed*=sunny;
     sunny*=w.sun.z*exposure;
   }
   c=albedo*(vec3(.57,.644,.754)*ambient*shade+vec3(.150,.122,.085)*exp(-height*.11)+vec3(.68,.57,.41)*sunny);
 }else{
   c=(albedo+.03)*vec3(.129,.172,.288)*ambient+albedo*vec3(.62,.335,.140)*exp(-.17*max(0.,height-2.5));
   vec2 away=world.xz-cameraPosition.xz;
   if(dot(away,away)<9216.)c+=albedo*localLamp(world,n,toEye,.05);
 }
 #ifdef SNOW
 c=snowLedge(c,1.-smoothstep(.16-foot,.16+foot,top),w.sun.z*exposure,world);
 #endif
 if(blank)return c;
 vec4 cell=street?streetCell(w,p):upperCell(w,p);
 vec2 halfSize=street?cell.zw:vec2(paneHalf(w,cell.z),w.pane.y);
 bool inside=street?p.x>0.&&p.x<w.bay*w.bays:cell.w>=0.&&cell.w<w.floors&&cell.z>=0.&&cell.z<w.bays;
 float share=!inside?0.:street?.5:curtain?.80:ribbon?.44:clamp(4.*w.pane.x*w.pane.y/(w.bay*w.floorH),0.,.5);
 float panes=1.-smoothstep(.45,1.25,foot);
 float open=inside?mix(share,boxed(cell.x,halfSize.x,px.x)*boxed(cell.y,halfSize.y,px.y),panes):0.;
 if(open<=0.)return c;
 vec3 id=vec3(street?floor(p.x/streetUnit(w)):cell.z,street?-1.:cell.w,w.seed*211.);
 vec3 glass=distantRoom(id,street);
 if(daylight){
   float fresnel=.045+.955*pow(1.-clamp(w.eye.z,0.,1.),5.);
   glass=mix(glass,paneSky(w,world,n,toEye,vec3(1.)),min(1.,(curtain||ribbon?.62:.34)+.6*fresnel));
 }else if(panes<1.){
   float warm=wallHash(vec3(floor(p/vec2(5.,w.floorH)),w.seed*77.));
   glass=mix(vec3(.92,.56,.26)*(.10+.50*warm*warm),glass,panes);
 }
 // Sashes cover about a fifth of an older window.
 if(!ribbon&&!curtain)glass=mix(glass,(fract(w.seed*13.)>.62?vec3(.33,.22,.14):vec3(.87,.86,.81))*(daylight?vec3(.5,.55,.62)*ambient:vec3(.16,.19,.27)),.20);
 return mix(c,glass,open);
}
#ifdef AERIAL_ATLAS
// Sheets drawn by this program are at least 600 m away.
vec3 facade(float wallIndex,vec3 world,vec3 n,vec3 toEye,float exposure,float ambient){
 Wall w=readWall(wallIndex,world,n,toEye);
 return distantFacade(w,world,n,toEye,exposure,ambient,max(w.px.x,w.px.y));
}
#else
vec3 facade(float wallIndex,vec3 world,vec3 n,vec3 toEye,float exposure,float ambient){
 Wall w=readWall(wallIndex,world,n,toEye);
 vec2 p=w.p;
 bool classic=styled(w.style,${styles.classic}),brick=styled(w.style,${styles.brick}),timber=styled(w.style,${styles.timber}),curtain=styled(w.style,${styles.glass}),ribbon=styled(w.style,${styles.ribbon});
 float foot=max(w.px.x,w.px.y);
 float fine=1.-smoothstep(.045,.10,foot);      // mouldings
 float near=1.-smoothstep(.15,.22,foot);
 vec3 distant=vec3(0.);
 if(near<1.){
   float hit=sunHit,used=sunUsed;
   distant=distantFacade(w,world,n,toEye,exposure,ambient,foot);
   if(near<=0.)return distant;
   sunHit=hit;sunUsed=used;
 }
 bool blank=styled(w.style,${styles.blank});
 float mottled=textureGrad(grain,p/31.,vec2(w.px.x,0.)/31.,vec2(0.,w.px.y)/31.).r-.5;
 float grit=fine>0.?textureGrad(grain,p/2.3,vec2(w.px.x,0.)/2.3,vec2(0.,w.px.y)/2.3).r-.5:0.;
 vec3 albedo=w.paint*(1.+.045*mottled+.09*grit*fine);
 vec3 trim=mix(w.paint,vec3(.95,.93,.88),.62);
 bool street=w.base>0.&&p.y<w.base&&!blank;
 vec4 sc=vec4(0.),c=upperCell(w,p);
 float open=blank?-1.:street?streetOpen(w,p,sc):upperOpen(w,c);
 float h=0.,shade=1.;
 vec3 m=vec3(0.,0.,1.);
 if(!blank&&fine>0.){
   h=relief(w,p);
   float e=max(.012,foot*.75);
   m=normalize(vec3(h-relief(w,p+vec2(e,0.)),h-relief(w,p+vec2(0.,e)),1.6*e));
   m=normalize(mix(vec3(0.,0.,1.),m,fine));
 }
 // Sunlight past the ledges above. The march follows the sun outwards.
 if(!blank&&daylight&&w.sun.z>.02&&exposure>0.){
   vec2 dir=w.sun.xy/w.sun.z;
   // From further away only the cornice throws a shadow wider than a pixel.
   float top=w.size.y-p.y,slab=classic?.24:.20;
   float reach=slab+(classic?.62:curtain||ribbon?.10:.38)*max(0.,dir.y);
   float coarse=smoothstep(.07,.13,foot),broad=1.-step(slab,top)*(1.-smoothstep(reach-foot,reach+foot,top));
   if(coarse<1.){
     float from=max(h,-.19);
     for(int i=1;i<=5;i++){
       float s=float(i)*float(i)*.032;
       // Nothing projects further than the cornice.
       if(from+s>.62)break;
       shade=min(shade,1.-smoothstep(-.4*foot,.04+foot,relief(w,p+dir*s)-(from+s)));
     }
   }
   shade=mix(shade,broad,coarse);
   // Balcony rails, then their slab, which shades a band as deep as it projects.
   if(w.base>0.){
     shade*=1.-.92*ironwork(w,p+dir*balconyDeep,max(foot,.012)).x;
     float at=ironwork(w,p+dir*balconyDeep*.5,foot).y;
     shade*=1.-.9*at;
   }
 }
 sunHit*=shade;sunUsed*=shade;
 if(street){
   albedo=granitePaint(w,ribbon||curtain)*(1.+.28*grit*fine+.12*mottled);
   vec2 stone=floor(vec2(p.x/1.24+.5*mod(floor(p.y/.46),2.),p.y/.46));
   albedo*=.93+.14*mix(.5,wallHash(vec3(stone,w.seed*50.)),fine);
 }else if(brick){
   vec2 b=vec2(p.x/.27,p.y/.08);
   float row=floor(b.y);b.x+=.5*mod(row,2.);
   float near=1.-smoothstep(.012,.05,foot);
   vec2 j=abs(fract(b)-.5);
   float mortar=max(smoothstep(.44,.48,j.x),smoothstep(.37,.45,j.y));
   albedo*=1.+.42*near*(wallHash(vec3(floor(b.x),row,w.seed*9.))-.5);
   albedo=mix(albedo,vec3(.62,.57,.51),mortar*near*.75);
 }else if(timber&&!blank){
   albedo*=1.-.28*fine*smoothstep(.90,1.,fract(p.y/.17));
   if(open>-.13)albedo=vec3(.92,.91,.87);
 }
 if(!blank&&!brick&&!timber&&h>.04&&!street)albedo=mix(albedo,trim,classic?.75:.5);
 // Rain runs off ledges and leaves the foot of the wall darker.
 if(open<=0.)albedo*=1.+.05*(textureGrad(grain,p*vec2(.055,.009),vec2(w.px.x*.055,0.),vec2(0.,w.px.y*.009)).r-.5);
 albedo*=mix(.80,1.,smoothstep(0.,1.1,p.y+w.lift));
 float occlusion=mix(.74,1.,smoothstep(0.,4.5,p.y+w.lift*.5));
 if(!blank)occlusion*=1.-.22*(1.-smoothstep(.0,.9,w.size.y-p.y-(classic?.42:.2)))*step(classic?.42:.2,w.size.y-p.y);
 float facing=max(0.,dot(m,w.sun));
 vec3 indirect=vec3(.62,.70,.82)*(.92+.16*m.y);
 vec3 c0;
 // Sunny paving throws warm light up the lower storeys.
 vec3 bounce=vec3(.150,.122,.085)*exp(-(p.y+w.lift)*.11)*(1.-.45*m.y);
 if(daylight)c0=albedo*(indirect*ambient*occlusion+bounce+vec3(.68,.57,.41)*facing*exposure*shade);
 else{
   c0=(albedo+.03)*vec3(.150,.200,.335)*(.86+.3*m.y)*ambient;
   float pool=exp(-.17*max(0.,p.y+w.lift-2.5));
   c0+=albedo*vec3(.62,.335,.140)*pool*(.72+.28*m.z);
   c0+=albedo*localLamp(world,normalize(n+vec3(0.,m.y*.5,0.)),toEye,.05);
 }
 if(blank)return mix(distant,c0,near);
 vec3 id=vec3(street?floor(p.x/streetUnit(w)):c.z,street?-1.:c.w,w.seed*211.);
 if(open>-max(w.px.x,w.px.y)){
   // Glass sits behind the wall. Move the view ray to its plane, and show
   // the reveal where the ray meets the side of the opening first.
   float deep=curtain||ribbon?.06:street?.30:.19;
   vec2 slip=-w.eye.xy/max(.12,w.eye.z)*deep;
   vec4 s2=vec4(0.),c2=c;
   vec2 q=p+slip;
   float clear;
   vec2 local,halfSize;
   if(street){
     clear=streetOpen(w,q,s2);
     if(floor(q.x/streetUnit(w))!=floor(p.x/streetUnit(w))){clear=-1.;s2.xy=sc.xy+slip;}
     local=s2.xy;halfSize=s2.zw;
   }else{
     c2.xy=c.xy+slip;
     clear=upperOpen(w,c2);
     local=c2.xy;halfSize=vec2(paneHalf(w,c.z),w.pane.y);
   }
   vec3 glazed;
   if(clear<0.){
     // Reveals take light from the open side only.
     vec2 side=abs(local)-halfSize;
     float turned=side.x>side.y?-sign(local.x)*w.sun.x:-sign(local.y)*w.sun.y;
     glazed=trim*(daylight?indirect*.62*ambient+vec3(.60,.50,.36)*max(0.,turned)*exposure:vec3(.085,.10,.15)+vec3(.20,.115,.05)*exp(-.17*(p.y+w.lift)));
   }else{
     vec2 aa=max(w.px,vec2(.004));
     // Casements: a transom above two leaves, or a fixed frame.
     float rim=street?.07:.065,bar=0.;
     if(!street&&!curtain&&!ribbon){
       float transom=classic||brick||timber?halfSize.y*.36:99.;
       bar=cover(local.y-transom,.030,aa.y);
       float leaves=max(1.,floor(halfSize.x/.33+.5)),leaf=2.*halfSize.x/leaves;
       if(leaves>1.)bar=max(bar,cover(mod(local.x+halfSize.x+leaf*.5,leaf)-leaf*.5,.028,aa.x)*step(local.y,transom+.02));
     }else if(street){
       float leaf=2.*halfSize.x/max(1.,floor(halfSize.x/.72+.5));
       bar=max(cover(fract(local.x/leaf+.5*step(.5,fract(floor(halfSize.x/.72+.5)*.5))-.5)*leaf-leaf*.5,.032,aa.x),cover(local.y-halfSize.y*.52,.035,aa.y));
     }
     float frame=max(bar,1.-smoothstep(rim-.5*max(aa.x,aa.y),rim+.5*max(aa.x,aa.y),clear));
     vec3 paintwork=ribbon||curtain?vec3(.20,.21,.22):street?mix(vec3(.13,.17,.16),vec3(.27,.16,.10),step(.6,fract(w.seed*5.))):
       fract(w.seed*13.)>.62?vec3(.33,.22,.14):vec3(.87,.86,.81);
     // Shadow the wall throws on its own glass.
     float sunny=0.;
     if(daylight&&w.sun.z>.02){
       vec2 back=local+w.sun.xy/w.sun.z*deep;
       sunny=smoothstep(-.02,.02,min(halfSize.x-abs(back.x),halfSize.y-abs(back.y)))*exposure*shade*w.sun.z;
     }
     vec3 joinery=paintwork*(daylight?indirect*.80*ambient+vec3(.68,.57,.41)*sunny:vec3(.16,.19,.27)+vec3(.30,.17,.07)*exp(-.17*(p.y+w.lift)));
     vec2 centre=q-local;
     vec2 lo=street?vec2(centre.x-halfSize.x-.2,.05):vec2(centre.x-w.bay*.5+.06,w.base+c.w*w.floorH+.12);
     vec2 hi=street?vec2(centre.x+halfSize.x+.2,w.base-.2):vec2(centre.x+w.bay*.5-.06,w.base+(c.w+1.)*w.floorH-.16);
     vec3 room=wallRoom(w,q,lo,hi,street?5.5:4.4,id,street);
     float fresnel=.045+.955*pow(1.-clamp(w.eye.z,0.,1.),5.);
     vec3 sky=paneSky(w,world,n,toEye,id);
     float mirrored=daylight?(curtain||ribbon?.62:.34)+.6*fresnel:fresnel*.9+.05;
     vec3 glass=mix(room*(curtain?vec3(.70,.82,.86):vec3(.90,.95,.94)),sky,min(1.,mirrored));
     if(daylight){
       vec3 ray=reflect(-toEye,n);
       glass+=vec3(1.,.86,.62)*sunLight*pow(max(0.,dot(ray,sunVector)),420.)*3.*exposure;
     }
     glazed=mix(glass,joinery,frame);
     // A name board above the shop window.
     if(street&&local.y>halfSize.y*.56&&fract(w.seed*19.+id.x*.37)>.45){
       vec3 board=mix(vec3(.10,.13,.15),mix(vec3(.42,.12,.10),vec3(.10,.27,.24),wallHash(id+9.)),.8);
       float tall=halfSize.y*.40,across=min(2.*halfSize.x-.24,tall*8.);
       vec2 uv=vec2(.5-local.x/across,.5-(local.y-halfSize.y*.78)/(across*.125));
       float word=floor(wallHash(id+23.)*${signRows}.),text=0.;
       if(all(lessThan(abs(uv-.5),vec2(.49))))text=textureGrad(shopSigns,vec2(uv.x,(word+uv.y)/${signRows}.),vec2(w.px.x/across,0.),vec2(0.,w.px.y/(across*.125*${signRows}.))).r;
       glazed=mix(board*(daylight?.62+.4*sunny:.35),daylight?vec3(.86,.83,.74):vec3(1.25,.98,.62),text);
     }
   }
   float inside=smoothstep(-.5,.5,open/max(foot,.003));
   c0=mix(c0,glazed,inside);
 }
 #ifdef SNOW
 // Snow drapes over the lip of each ledge and stands on top of it.
 float pile=.055+.035*sin(p.x*3.1+w.seed*40.)*sin(p.x*1.3);
 float lay=smoothstep(.02,.055,max(h-relief(w,p+vec2(0.,pile*.55)),relief(w,p-vec2(0.,pile))-h))*fine;
 lay=max(lay,1.-smoothstep(pile*2.6-foot,pile*2.6+foot,w.size.y-p.y));
 c0=snowLedge(c0,lay,w.sun.z*exposure,world);
 #endif
 // Balconies stand in front of everything drawn so far.
 if(w.base>0.&&w.eye.z>.06){
   vec2 q=p+w.eye.xy/w.eye.z*balconyDeep;
   vec2 iron=ironwork(w,q,foot);
   vec3 paintwork=daylight?mix(vec3(.045,.05,.055)*(1.+1.6*w.sun.z*exposure),trim*(indirect*ambient+vec3(.6,.5,.36)*w.sun.z*exposure)*.86,iron.y):mix(vec3(.018,.021,.03),trim*vec3(.12,.14,.22),iron.y);
   c0=mix(c0,paintwork,iron.x);
   #ifdef SNOW
   c0=snowLedge(c0,ironwork(w,q-vec2(0.,.075),foot).y,w.sun.z*exposure,world);
   #endif
 }
 return mix(distant,c0,near);
}
#endif
`;
