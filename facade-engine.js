import { bayPeriod, kitBits, recordTexels, shopStep, signRow } from "./wall-record.js";
import { openKinds } from "./domain/shop-kinds.js";
import { localHour } from "./helsinki-time.js";
import { shownMoment } from "./shown-moment.js";
import { helsinkiDate } from "./domain/helsinki-day.js";
import { tileSize } from "./domain/grid.js";
import { touchScreen } from "./device.js";

// What the hour does to the windows: the season, the share of homes and of
// offices with a light on, and a bit for each kind of shop that is open.
// Homes fill up after work and go dark by midnight. Offices empty, but some
// corridors stay lit. The hour is that of the people in the street.
const hours = [
  [0, .30, .16], [3, .05, .14], [5.5, .10, .18], [7.5, .45, .70], [10, .30, .85],
  [16, .42, .80], [18, .64, .46], [21, .64, .24], [22.5, .50, .18], [24, .30, .16],
];
export const rooms = { value: new Float32Array(4) };
let followed;
export function followRooms() {
  const minute = Math.floor(shownMoment() / 60000), ms = minute * 60000;
  if (minute === followed) return;
  followed = minute;
  const hour = localHour(ms).h + ((ms / 3600000) % 1), { month, day } = helsinkiDate(ms);
  const i = Math.max(1, hours.findIndex(([h]) => h >= hour)), a = hours[i - 1], b = hours[i];
  const t = (hour - a[0]) / (b[0] - a[0]);
  // Candle arches stand on Finnish window sills from Advent to St Knut's
  // day, 1. Cafes and shops put their awnings out from May to September, 2.
  rooms.value.set([
    month === 11 || (month === 0 && day < 14) ? 1 : month > 3 && month < 9 ? 2 : 0,
    a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, openKinds(hour),
  ]);
}

const part = (name) => `((w.kit>>${kitBits[name][0]})&${kitBits[name][1] - 1})`;
const has = (name) => part(name) + "==1";

// A computer reads the record of a wall once for each corner, since it has far more
// pixels than corners. From above a phone has as many corners as pixels, and its card
// keeps whatever a corner hands on until the picture is drawn: 23 numbers for a wall.
// So there each pixel reads the record.
const inPixels = touchScreen;
// `from` keeps where the wall begins: its first corner and its foot.
const place = (none, from) => `void placeWall(float id,vec3 at){
 wallShops=-1.;${none}wallA=wallB=wallC=wallD=wallE=vec4(0.);
 if(id<0.)return;
 int i=int(id+.5);
 ivec2 o=ivec2((i%256)*${recordTexels},i/256);
 vec4 a=texelFetch(wallRecords,o,0);
 wallA=texelFetch(wallRecords,o+ivec2(1,0),0);
 wallB=texelFetch(wallRecords,o+ivec2(2,0),0);
 wallShops=floor(wallB.w/${shopStep}.)-1.;wallB.w=a.w;
 wallC=texelFetch(wallRecords,o+ivec2(3,0),0);
 wallD=texelFetch(wallRecords,o+ivec2(4,0),0);
 wallE=texelFetch(wallRecords,o+ivec2(5,0),0);
 ${from}
}`;
const handed = `flat varying float wallShops;
flat varying vec3 wallFrom;
flat varying vec4 wallA,wallB,wallC,wallD,wallE;`;
export const wallVertex = inPixels ? "void placeWall(float id,vec3 at){}" : `
uniform highp sampler2D wallRecords;
${handed}
${place("wallFrom=vec3(0.);", "wallFrom=a.xyz;")}`;

// Metres to the houses opposite, as the glass of a street storey mirrors them.
const opposite = "17.";
// Architecture for one wall, laid out in metres. Each moulding is a box in
// front of the wall. One call gives its face, its bevelled edges, the sky it
// hides from the wall below and the shadow it throws, all filtered over the
// pixel, so nothing has to march through a height field.
export const facadeEngine = `
uniform sampler2D shopSigns;
uniform highp sampler2D wallRecords;
// Lamplight at the foot of this wall, from the map of the tile.
float lampWash;
vec3 lampSpill(float height,vec3 world){
 float up=max(0.,height-4.);
 // Close by, the lamp field adds each lamp by itself.
 float away=mix(.42,1.,smoothstep(45.,96.,length(world.xz-cameraPosition.xz)));
 return vec3(1.12,.64,.29)*lampWash*away/(1.+.022*up*up)+vec3(.125,.088,.058);
}
uniform vec4 rooms;
${inPixels ? `float wallShops;
vec4 wallA,wallB,wallC,wallD,wallE;
vec2 wallPoint;
${place("wallPoint=vec2(0.);", "wallPoint=vec2(dot(at.xz-a.xy,wallA.xy),at.y-a.z);")}` : `${handed}
vec2 wallPoint;
// Corners are shared between walls, so where a pixel lies on its wall is found here.
void placeWall(float id,vec3 at){wallPoint=vec2(dot(at.xz-wallFrom.xy,wallA.xy),at.y-wallFrom.z);}`}
struct Wall{
 vec2 p,size,px;     // position, extent and pixel footprint in metres
 float foot;
 vec3 paint,sun,eye; // sun and view in wall space: along, up, out
 vec2 slope,inv;     // drift of a shadow for each metre of depth
 bool lit;
 float seed,street,floors,floorH,crown,bays,bay;
 vec2 pane;
 float sill,lift,margin;
 int kit;
 float first,every,top,rail,oriel,wide;
 int room;           // what lies behind the windows, see wall-kinds.js
};
float wallHash(vec3 p){
 p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);
 return fract((p.x+p.y)*p.z);
}
// Share of a pixel under a line. One thinner than the pixel gets fainter.
float cover(float x,float radius,float w){w=max(w,.002);return clamp((radius-abs(x))/w+.5,0.,1.)*min(1.,2.*radius/w);}
Wall readWall(vec3 n,vec3 toEye){
 Wall w;
 vec3 t=vec3(wallA.x,0.,wallA.y),out3=normalize(vec3(n.x,0.,n.z));
 w.size=wallA.zw;w.seed=wallB.w;
 // Plaster in the sun must stay below white, or every stain on it drowns.
 w.paint=wallB.rgb*(1.-.17*smoothstep(.50,.92,dot(wallB.rgb,vec3(.3,.59,.11))));
 w.street=wallC.x;w.floors=wallC.y;w.floorH=wallC.z;w.crown=wallC.w;
 w.bays=wallD.x;w.bay=wallD.y;w.pane=wallD.zw;
 w.sill=wallE.x;w.lift=wallE.y;w.kit=int(wallE.z);
 float rails=mod(wallE.w,2048.),bow=floor(wallE.w/2048.);
 w.first=mod(rails,16.);w.every=mod(floor(rails/16.),16.);w.top=mod(floor(rails/256.),2.);w.rail=floor(rails/512.);
 w.room=w.rail<.5?int(w.first):0;
 w.oriel=mod(bow,32.);w.wide=floor(bow/32.);
 w.margin=.5*(w.size.x-w.bays*w.bay);
 w.sun=vec3(dot(sunVector,t),sunVector.y,dot(sunVector,out3));
 w.eye=vec3(dot(toEye,t),toEye.y,dot(toEye,out3));
 w.p=wallPoint;
 vec2 dx=dFdx(w.p),dy=dFdy(w.p);
 w.px=max(vec2(length(vec2(dx.x,dy.x)),length(vec2(dx.y,dy.y))),.0005);
 w.foot=max(w.px.x,w.px.y);
 w.p.x-=w.margin;
 w.lit=false;
 w.slope=w.sun.xy/max(.03,w.sun.z);
 w.slope+=vec2(w.slope.x<0.?-.001:.001,w.slope.y<0.?-.001:.001);
 w.inv=1./w.slope;
 return w;
}
// Ribbons run the length of the front, so their bays overlap.
float deckHalf(Wall w){return w.every<1.5?w.bay:min(w.bay*.5-.12,w.rail<1.5?1.25:1.55);}
bool balcony(Wall w,vec2 cell){
 return w.rail>.5&&cell.y>.5&&cell.y<w.floors-.5-w.top&&cell.x>=w.first&&cell.x<w.bays&&mod(cell.x-w.first,w.every)<.5;
}
// The rectangle of the bay window nearest to a point: offset and half size.
vec4 bow(Wall w,vec2 p){
 float from=w.oriel+${bayPeriod}.*max(0.,floor((p.x/w.bay-w.oriel+2.)/${bayPeriod}.));
 if(w.wide<.5||from+w.wide>w.bays-.5)return vec4(1e3,1e3,0.,0.);
 float lo=w.street+w.floorH*.82-.3,hi=w.street+w.floorH*(w.floors-1.)+.1;
 return vec4(p.x-(from+.5*w.wide)*w.bay,p.y-.5*(lo+hi),.5*w.wide*w.bay+.02,.5*(hi-lo));
}
const float bowDeep=.72,balconyDeep=1.05;
// The shop in a bay of the street level: kind + 16 * bay within the shop +
// 256 * bays of the shop, then the place of its name on the sheet of signs.
vec4 shopAt(float col){
 int i=int(wallShops+col+.5);
 return wallShops<0.?vec4(0.):texelFetch(wallRecords,ivec2(i%${256 * recordTexels},i/${256 * recordTexels}),0);
}
// The awning over a point: its colour or -1, offset from its middle, half width.
vec3 awning(Wall w,float x){
 float col=floor(x/w.bay);
 if(col<0.||col>=w.bays)return vec3(-1.,0.,0.);
 int cell=int(shopAt(col).x),kind=cell&15;
 float from=col-float((cell>>4)&15),pick=wallHash(vec3(from,w.seed*17.,4.));
 return vec3(kind>0&&kind<10&&pick>(kind<3?.6:.75)?(pick-.6)*2.5:-1.,x-(from+.5*float(cell>>8))*w.bay,.5*float(cell>>8)*w.bay-.2);
}
// Openings. Kinds: 1 window, 2 shop, 3 street door, 4 balcony door, 5 gate.
// Behind a shop window, the kind of shop and whether it is open now. Behind the
// others the kind of room, below zero: 0 is a home.
struct Hole{vec2 d,h;vec3 id;float clear;int kind,head,shop;bool open;};
bool great(Hole o){return o.shop<0&&o.shop>-4;}
// Distance from a point to the edge of an opening, below its kind of arch.
float clearance(vec2 d,vec2 h,int head){
 float c=min(h.x-abs(d.x),h.y-abs(d.y));
 if(head==1||head==2){
   float up=d.y-h.y+h.x;
   if(up>0.)c=min(c,h.x-length(vec2(d.x,up)));
 }else if(head==3)c=min(c,2.4*h.x-length(vec2(d.x,d.y-h.y+2.4*h.x)));
 else if(head==4){
   float up=d.y-h.y+h.x*.62;
   if(up>0.)c=min(c,(1.-length(vec2(d.x/h.x,up/(h.x*.62))))*h.x*.62);
 }
 return c;
}
Hole holeAt(Wall w,vec2 p){
 Hole o;
 o.kind=1;o.head=0;o.shop=-w.room;o.open=false;o.clear=-1.;o.d=vec2(9.);o.h=w.pane;
 bool street=p.y<w.street&&w.street>0.;
 float unit=w.bay,count=w.bays;
 float col=clamp(floor(p.x/unit),0.,count-1.),row=street?-1.:floor((p.y-w.street)/w.floorH);
 o.id=vec3(col,row,w.seed*211.);
 if(p.y<0.||row>=w.floors||w.pane.x<=0.)return o;
 float x=p.x-(col+.5)*unit,y=p.y-(street?0.:w.street+row*w.floorH);
 float entry=floor(fract(w.seed*7.7)*min(count,6.));
 bool door=count>1.5&&mod(col-entry,6.)<.5;
 int head=0;
 vec2 h=w.pane;
 float mid=w.sill+h.y;
 if(street){
   bool arch=${has("arcade")};
   if(door){h=vec2(min(unit*.5-(${part("sash")}==3?.08:.45),.82),arch?1.55:1.42);mid=.2+h.y;o.kind=3;head=arch?2:0;}
   else{
     int cell=int(shopAt(col).x);
     if((cell&15)>0){
       o.shop=cell&15;
       // The middle bay has the door, so its glass reaches the ground.
       bool way=((cell>>4)&15)==(cell>>8)/2;
       float low=way?.10:.55;
       h=vec2(unit*.5-(arch?.55:.32),(w.street-.98-low)*.5);mid=low+h.y;o.kind=2;head=arch?4:0;
       o.open=((int(rooms.w)>>o.shop)&1)==1;
     }
     // Lobbies are glazed from knee height, like the floors above them.
     else if(${part("sash")}==3){h=vec2(w.pane.x,(w.street-1.1)*.5);mid=.45+h.y;}
     else if(arch){h=vec2(min(unit*.5-.5,1.),(w.street-1.95)*.5);mid=1.+h.y;head=4;}
     else{h=vec2(w.pane.x,min(.95,w.street*.21));mid=w.street*.54;}
   }
 }else{
   if(row<.5&&w.street<=0.&&${has("door")}&&door){
     bool gate=w.room==1&&w.bay>3.6&&w.floorH>3.4;
     h=vec2(min(unit*.5-.3,gate?1.8:.62),min(gate?1.7:1.2,w.floorH*.35));
     mid=h.y+.12;o.kind=gate?5:3;
   }else{
     int beat=${part("rhythm")};
     float k=min(col,count-1.-col);
     if(beat==1&&abs(col-.5*(count-1.))<.6||beat==2&&abs(k-1.)<.1)h.x=max(h.x,min(unit*.5-.28,h.x*1.6));
     else if(beat==3&&k<.5)x=col<.5?p.x+w.margin-h.x-.05:p.x-w.bays*w.bay-w.margin+h.x+.05;
     // The attic storey is lower than the main ones.
     if(${part("surround")}==2&&row>w.floors-1.5&&w.floors>2.5){h.y*=.76;mid=w.sill+h.y;}
     if(${has("pairs")}&&(col<count-1.5||mod(col,2.)>.5))x-=(mod(col,2.)<.5?1.:-1.)*max(0.,min(.42,unit*.5-h.x-.2));
     if(${has("stagger")}){
       float odd=wallHash(vec3(col,row,w.seed*61.));
       if(odd>.55)h.x*=.66;
       x-=(fract(odd*7.)-.5)*(unit-2.*h.x-.5);
     }
     head=${part("head")};
     if(head==1&&row<w.floors-1.5)head=0;
     if(balcony(w,vec2(col,row))){float up=mid+h.y;h.y=.5*(up-.14);mid=.14+h.y;o.kind=4;}
     // The windows over a door belong to the stairs: one light, no curtains.
     else if(door&&w.room==0&&w.floors>2.5&&(w.street>0.||${has("door")})){o.shop=-5;o.id.y=-2.;}
   }
 }
 // One great room has all its windows, and one light.
 if(great(o))o.id.xy=vec2(0.);
 o.d=vec2(x,y-mid);o.h=h;o.head=o.kind==1||street?head:0;
 o.clear=clearance(o.d,h,head);
 return o;
}
struct Skin{float h;vec2 tilt;float trim,sun,sky;
#ifdef SNOW
float snow;
#endif
};
#ifdef SNOW
#define bareSkin Skin(0.,vec2(0.),0.,1.,1.,0.)
#else
#define bareSkin Skin(0.,vec2(0.),0.,1.,1.)
#endif
void mould(inout Skin s,Wall w,vec2 d,vec2 r,float deep,float trim){
 vec2 in2=r-abs(d);
 // One thinner than a pixel covers only its share of it.
 float on=clamp(min(in2.x,in2.y)/w.foot+.5,0.,1.)*min(1.,2.*min(r.x,r.y)/w.foot);
 if(on>0.&&deep>s.h){
   float e=max(.022,w.foot);
   vec2 bevel=(1.-clamp(in2/e,0.,1.))*vec2(d.x<0.?-1.:1.,d.y<0.?-1.:1.)*min(.9,.024/e);
   s.h=mix(s.h,deep,on);s.tilt=mix(s.tilt,bevel,on);s.trim=mix(s.trim,trim,on);
 }
 #ifdef SNOW
 // A cushion stands on each ledge and drapes over its lip. Snow needs some
 // width: on the few centimetres of a plinth it showed as a pale ribbon.
 float pile=.055+.035*sin(w.p.x*3.1+w.seed*40.)*sin(w.p.x*1.3);
 s.snow=max(s.snow,smoothstep(.07,.10,deep)*clamp(in2.x/w.foot+.5,0.,1.)*cover(d.y-r.y-pile*.2,pile*.8,w.foot));
 #endif
 if(on>=1.)return;
 float below=-r.y-d.y;
 s.sky*=1.-.42*(1.-on)*clamp(1.-below/(1.5*deep+.02),0.,1.)*clamp(below/w.foot+.5,0.,1.)*clamp(in2.x/max(.06,w.foot)+.5,0.,1.);
 if(w.lit){
   vec2 a=(-r-d)*w.inv,b=(r-d)*w.inv,lo=min(a,b),hi=max(a,b);
   float t=min(min(hi.x,hi.y),deep)-max(max(lo.x,lo.y),0.);
   s.sun*=1.-(1.-on)*clamp(t*length(w.slope)/max(w.foot,.02),0.,1.);
 }
}
// A course that runs the whole length of the wall, at a height.
void course(inout Skin s,Wall w,float y,float half_,float deep,float trim){mould(s,w,vec2(0.,y),vec2(1e3,half_),deep,trim);}
Skin wallSkin(Wall w,vec2 p,Hole o,bool flush){
 Skin s=bareSkin;
 float top=w.size.y-p.y,fine=1.-smoothstep(.045,.08,w.foot);
 int eaves=${part("cornice")},surround=${part("surround")};
 bool gable=w.crown<=0.,sashed=surround==1&&${part("sash")}==1;
 // Mouldings act on the wall below them, as far as their shadow falls.
 // Most of a wall is out of reach of all of them.
 float drop=w.lit?max(0.,w.slope.y):0.,slack=.12+w.foot;
 // Eaves and cornices.
 if(!gable&&top<1.+.62*drop+slack){
   if(eaves==0)course(s,w,.09-top,.09,.10,1.);
   else if(eaves==1){course(s,w,.10-top,.10,.38,1.);course(s,w,.30-top,.06,.12,1.);}
   else if(eaves==2){
     course(s,w,.12-top,.12,.62,1.);course(s,w,.32-top,.08,.32,1.);course(s,w,.80-top,.06,.07,1.);
     if(fine>0.&&top<.68&&top>.38)mould(s,w,vec2((fract(p.x/.34)-.5)*.34,.53-top),vec2(.095,.11),.26*fine,1.);
   }else{
     course(s,w,.07-top,.07,.44,.7);
     if(top<1.4&&fine>0.)mould(s,w,vec2((fract(p.x/.92)-.5)*.92,.30-top),vec2(.07,.16),.26*fine,.7);
   }
 }
 bool street=p.y<w.street&&w.street>0.;
 float ledge=p.y-w.street;
 if(w.street>0.&&ledge<.13+slack&&ledge>-.4-.17*drop-slack)course(s,w,ledge,.13,.17,${has("plainBase")}?1.:0.);
 if(p.y<.6-w.lift)course(s,w,p.y-.02,.42,.06,0.);
 float side=min(p.x+w.margin,w.bays*w.bay+w.margin-p.x);
 if(!street){
   float y=p.y-w.street;
   if(${has("bands")}&&${part("material")}==0&&w.floors>1.5&&y<w.floorH+.05+slack&&y>w.floorH-.35-.09*drop-slack)course(s,w,y-w.floorH+.05,.10,.09,1.);
   if(${has("pilasters")}){
     float x=(fract(p.x/w.bay+.5)-.5)*w.bay,high=w.floors*w.floorH;
     float broad=min(.27,.5*w.bay-w.pane.x-.24);
     mould(s,w,vec2(x,y-.5*high),vec2(broad,.5*high),.13,.55);
     if(y>high-.64-.19*drop-slack)mould(s,w,vec2(x,y-high+.16),vec2(broad+.09,.15),.19,1.);
     if(y<.28+slack)mould(s,w,vec2(x,y-.14),vec2(broad+.07,.14),.17,1.);
   }
   // Boards cover the corners of a timber house.
   if(${part("material")}==4)mould(s,w,vec2(side,0.),vec2(.13,1e3),.045,1.);
   if(${has("quoins")}&&side<1.2){
     float k=fract(p.y/.92);
     mould(s,w,vec2(side,(fract(p.y/.46)-.5)*.46),vec2(k<.5?.40:.62,.212),.055,1.);
   }
 }
 // Trim of this opening.
 if(o.d.x<5.&&!flush){
   vec2 d=o.d,r=o.h;
   if(o.kind!=2){
     float band=surround==1?.12:surround==2?.17:surround==3?.27:0.;
     if(band>0.&&o.clear<=0.&&o.clear>-band-w.foot&&(d.y>-r.y||o.kind>2)){
       float on=clamp((band+o.clear)/w.foot+.5,0.,1.)*min(1.,1.6*band/w.foot),lip=1.-clamp(min(-o.clear,band+o.clear)/max(.03,w.foot),0.,1.);
       float deep=surround==1?.03:.06;
       if(deep>s.h){
         vec2 away=abs(d.x)/r.x>abs(d.y)/r.y?vec2(sign(d.x),0.):vec2(0.,sign(d.y));
         s.h=mix(s.h,deep,on);s.tilt=mix(s.tilt,away*lip*.4*sign(-o.clear-.5*band)*min(1.,.03/w.foot),on);s.trim=mix(s.trim,surround==3?0.:1.,on);
       }
     }
   }
   if(o.kind==1&&d.y<slack-r.y)mould(s,w,d+vec2(0.,r.y+.06),vec2(r.x+(surround==2?.24:.12),surround==2?.075:.05),surround==2?.16:.11,1.);
   // Modelled panels below the sills of the ornamented styles.
   if(sashed&&o.kind==1&&!street&&d.y<slack-r.y&&mod(o.id.x+o.id.y,2.)<.5)mould(s,w,d+vec2(0.,r.y+.36),vec2(r.x*.86,.14),.035,1.);
   // A hood on the main storeys, with a pediment over the first.
   if(surround==2&&(o.kind==1||o.kind==4)&&o.id.y<1.5&&o.head==0){
     float up=d.y-r.y-.26;
     if(up>-.42-.22*drop-slack)mould(s,w,vec2(d.x,up),vec2(r.x+.30,.085),.22,1.);
     if(o.id.y<.5&&up>.08&&up<.62){
       float a=abs(d.x)/(r.x+.30),room=clamp(w.floorH-w.sill-2.*w.pane.y-.50,0.,.42);
       float roof=.085+room*(${has("hoods")}?1.-a:.86*sqrt(max(0.,1.-a*a)))-up;
       float on=clamp(roof/w.foot+.5,0.,1.),rim=clamp((.10-roof)/w.foot+.5,0.,1.);
       s.h=mix(s.h,mix(.07,.2,rim),on);s.trim=max(s.trim,on);
       s.sky*=1.-.35*on*(1.-rim)*clamp(1.-(roof-.1)/.16,0.,1.);
       s.tilt=mix(s.tilt,vec2(0.,.5*rim),on);
     }
   }
   // Steps and a flat canopy at the street door.
   if(o.kind==3){
     mould(s,w,vec2(d.x,p.y-.05),vec2(r.x+.34,.05),.5,1.);
     mould(s,w,vec2(d.x,p.y-.15),vec2(r.x+.18,.05),.28,1.);
     if(!street)mould(s,w,vec2(d.x,d.y-r.y-.3),vec2(r.x+.45,.05),.9,0.);
   }
 }
 if(w.rail>.5&&!street){
   // Look for the balcony halfway along the path of its own shadow.
   vec2 q=p+(w.lit?w.slope*.5*balconyDeep:vec2(0.));
   vec2 cell=vec2(floor(q.x/w.bay),floor((q.y-w.street+.2)/w.floorH));
   if(balcony(w,cell)){
     vec2 d=p-vec2((cell.x+.5)*w.bay,w.street+cell.y*w.floorH);
     float broad=deckHalf(w),keep=s.h;
     vec2 tilt=s.tilt;float trim=s.trim;
     #ifdef SNOW
     float lain=s.snow;
     #endif
     mould(s,w,d+vec2(0.,.04),vec2(broad,.06),balconyDeep,0.);
     s.h=keep;s.tilt=tilt;s.trim=trim;
     #ifdef SNOW
     s.snow=lain;
     #endif
     if(w.lit){
       vec2 at=d+w.slope*balconyDeep;
       float rail=clamp((broad-abs(at.x))/w.foot+.5,0.,1.)*clamp((.5-abs(at.y-.5))/w.foot+.5,0.,1.);
       float bars=w.rail>1.5?w.rail>2.5?.35:1.:max(.2,cover(abs(fract(at.x/.115)-.5)*.115,.009,w.foot)+cover(at.y-.97,.03,w.foot));
       s.sun*=1.-.9*rail*min(1.,bars);
     }
   }
 }
 return s;
}
// A bay window stands in front of the wall. Step out to its face, or stop on
// its flank. Beside it the wall lies in its shade.
struct Bow{float flank,hem,sun,sky;bool proud;};
Bow stepOut(Wall w,inout vec2 p){
 Bow o=Bow(0.,1.,1.,1.,false);
 if(w.wide<.5)return o;
 vec4 b=bow(w,p);
 vec2 slip=w.eye.xy/max(.14,w.eye.z),q=b.xy+slip*bowDeep,in2=b.zw-abs(q);
 if(min(in2.x,in2.y)>0.){p+=slip*bowDeep;o.proud=true;o.hem=min(in2.x+.10,in2.y);return o;}
 // Where the view ray enters the box from the side.
 bool within=abs(b.x)<b.z&&abs(b.y)<b.w;
 vec2 ray=slip+vec2(slip.x<0.?-1e-4:1e-4,slip.y<0.?-1e-4:1e-4),side=within?sign(ray):sign(b.xy);
 vec2 at=(b.zw*side-b.xy)/ray;
 bool beside2=within?at.x<at.y:abs(b.x)>b.z&&(abs(b.y)<=b.w||at.x>at.y);
 float t=beside2?at.x:at.y;
 vec2 e=abs(b.xy+ray*t);
 if(t>0.&&t<bowDeep&&(beside2?e.y<=b.w:e.x<=b.z)){o.flank=beside2?side.x:side.y*2.;return o;}
 Skin s2=bareSkin;
 mould(s2,w,b.xy,b.zw,bowDeep,0.);
 o.sun=min(s2.sun,1.);o.sky=.55+.45*s2.sky;
 if(abs(b.y)<b.w)o.sky*=1.-.3*exp(-3.*max(0.,abs(b.x)-b.z));
 return o;
}
// Cast panels, one for each room, with sealed joints.
float panels(Wall w,vec2 p){
 vec2 cell=vec2(p.x/w.bay,(p.y-w.street)/w.floorH),e=(abs(fract(cell)-.5)-.5)*vec2(w.bay,w.floorH);
 return (.95+.10*wallHash(vec3(floor(cell),w.seed*31.)))*(1.-.55*max(cover(e.x,.012,w.foot),cover(e.y,.012,w.foot)));
}
// The transom of a casement window, and the posts below it.
float sashBars(vec2 d,vec2 h,vec2 px){
 float high=h.y*.36,leaves=max(1.,floor(h.x/.33+.5)),leaf=2.*h.x/leaves;
 float post=leaves>1.?cover(mod(d.x+h.x+leaf*.5,leaf)-leaf*.5,.028,px.x)*step(d.y,high+.02):0.;
 return max(post,cover(d.y-high,.030,px.y));
}
float glint(Wall w){return .045+.955*pow(1.-clamp(w.eye.z,0.,1.),5.);}
vec3 bulbOf(Hole o,float h2){
 // Shops that sell or cut under white light.
 if(o.shop>3&&o.shop<10)return mix(vec3(1.,.90,.74),vec3(.90,.95,1.),h2);
 // No two rooms alike, from a shaded lamp to a white ceiling light.
 return (h2>.93?vec3(.72,.84,1.):mix(vec3(1.,.67,.36),vec3(1.,.90,.72),h2))*mix(.75,1.55,fract(h2*7.));
}
// Decks are lit all night, greenhouses never, all else but homes empties before the homes do.
float litRoom(Hole o,float h){return o.shop>0?(o.open?1.:.14):o.shop==-2?.55:o.shop==-5?.8:step(h,o.shop<0?rooms.z:rooms.y)*(o.shop==-3?0.:great(o)?.5:1.);}
// Somebody standing a little out of focus: head, neck and shoulders in one line.
float person(vec2 p){
 float wide=mix(mix(.17,.225,smoothstep(.95,1.32,p.y)),.058,smoothstep(1.34,1.45,p.y));
 float body=smoothstep(.045,-.045,abs(p.x)-wide)*smoothstep(1.58,1.50,p.y);
 return max(body,smoothstep(.30,-.30,length((p-vec2(0.,1.61))/vec2(.092,.125))-1.));
}
// Values that change without an edge, one for each unit of p.
float haze(vec2 p,float seed){
 vec2 i=floor(p),f=smoothstep(0.,1.,p-i);
 return mix(mix(wallHash(vec3(i,seed)),wallHash(vec3(i+vec2(1.,0.),seed)),f.x),
   mix(wallHash(vec3(i+vec2(0.,1.),seed)),wallHash(vec3(i+1.,seed)),f.x),f.y);
}
// Sun on what stands just behind the glass.
float paneSun=0.;
// The room behind a shop window, out of focus. The map knows the trade, not
// what stands inside, so there is only its light, a wall of soft colours that
// suits the trade and a counter or a low display. The room is wider than the
// pane: no wall ends beside the glass.
vec3 shopRoom(vec2 q,vec2 lo,vec2 hi,float deep,vec3 d,Hole o,float h,float h2){
 bool cafe=o.shop<4;
 vec3 p=vec3(q,0.),t=vec3((vec2(d.x>0.?hi.x:lo.x,d.y>0.?hi.y:lo.y)-q)/(d.xy+vec2(1e-5)),-deep/d.z);
 float hit=min(t.x,min(t.y,t.z)),back=clamp(-d.z*hit/deep,0.,1.);
 vec3 r=p+d*hit;
 vec3 paper=cafe?mix(vec3(.50,.36,.28),vec3(.36,.41,.37),h2):mix(vec3(.80,.77,.70),vec3(.62,.65,.63),h2),c=paper;
 // The side walls have the same shelves, seen along their length.
 if(hit!=t.y){
   vec2 on=vec2(hit==t.z?r.x:9.-r.z,r.y);
   vec3 one=cafe?vec3(.30,.19,.12):o.shop==8?vec3(.17,.33,.14):o.shop>4&&o.shop<7?vec3(.78,.80,.77):vec3(.62,.55,.46);
   vec3 two=cafe?vec3(.55,.40,.24):o.shop==8?vec3(.60,.36,.36):o.shop==5?vec3(.50,.52,.26):o.shop==4?vec3(.27,.30,.36):vec3(.40,.38,.36);
   float mixed=haze(on/vec2(.62,.47),h*9.),shelf=.90+.10*cos(r.y*13.4);
   c=mix(c,mix(one,two,smoothstep(.25,.75,mixed))*shelf,.80*smoothstep(2.45,2.05,r.y)*(o.shop>8?.35:1.));
   if(cafe)c=mix(c,vec3(.20,.12,.08),smoothstep(1.16,1.02,r.y));
 }else if(hit==t.y)c=d.y>0.?vec3(.82,.80,.75):vec3(.36,.29,.23);
 // Corners and the foot of the walls are darker.
 vec2 corner=min(r.xy-lo,hi-r.xy);
 c*=.62+.38*smoothstep(0.,.9,hit==t.z?min(corner.x,corner.y):hit==t.x?min(corner.y,deep*(1.-back)):min(corner.x,deep*(1.-back)));
 float lit=litRoom(o,h),low=hi.y-.75,far=deep*.42;
 vec3 bulb=bulbOf(o,h2);
 vec2 gap=vec2(r.y-low,-r.z-far);
 float fall=1.5/(1.+.20*dot(gap,gap));
 c*=daylight?vec3(.34,.38,.43)*exp(-2.2*back)+lit*bulb*(.24+.62*fall):lit*bulb*(.36+1.05*fall)+(1.-lit)*vec3(.018,.024,.040);
 // A low display just inside the pane. Its far edge is lost in the dark.
 float step_=q.y+d.y/-d.z*.7;
 vec3 near=daylight?vec3(.36,.38,.40)+vec3(.60,.50,.36)*paneSun:lit*bulb*.42+.015;
 if(!cafe)c=mix(c,paper*near*(.55+.35*haze(vec2((q.x+d.x/-d.z*.7)/.8,1.),h*31.)),smoothstep(.52,.40,step_));
 // A row of lamps, found where the view passes through their row. All of a
 // lamp lies in the room, so only the window can hide a part of it.
 vec2 at=q+d.xy/-d.z*far;
 float mid=.5*(lo.x+hi.x),pitch=cafe?1.7:2.2,reach=max(0.,floor((hi.x-mid-.7)/pitch));
 at-=vec2(mid+pitch*clamp(floor((at.x-mid)/pitch+.5),-reach,reach),low);
 at.x=max(0.,abs(at.x)-(cafe?0.:.45));
 float away=dot(at,at);
 c+=lit*bulb*(daylight?.22:.55)*(smoothstep(.014,0.,away)+.40*exp(-5.*away));
 return c;
}
// What hangs behind the glass of a home: drapes at the sides, a roller blind
// from above, or lace over the lower sash. Colour and how much it hides.
vec4 curtain(Hole o,float h,float h2,float h3,float along){
 float kind=fract(h3*17.);
 if(kind<.58)return vec4(mix(vec3(.80,.77,.70),mix(vec3(.55,.37,.29),vec3(.44,.47,.42),h),step(.7,h2))*(.80+.20*sin(along*46.+h*40.)),
   step(h>.93?.12:.60+.33*h2,abs(o.d.x)/o.h.x));
 float edge=o.h.y-(.25+1.1*h2)*o.h.y;
 if(kind<.74)return vec4(mix(vec3(.84,.80,.70),vec3(.66,.66,.60),step(.6,h2))*(o.d.y<edge+.04?.7:1.),step(edge,o.d.y));
 return vec4(vec3(.88,.86,.82)*(.86+.14*sin(along*60.)),kind<.84&&o.d.y<-.05*o.h.y?.72:0.);
}
// A furnished box behind each pane. Returns light leaving the glass.
vec3 wallRoom(Wall w,vec2 q,vec2 lo,vec2 hi,float deep,Hole o){
 vec3 id=o.id;
 vec3 d=vec3(-w.eye.xy,-max(.05,w.eye.z)),p=vec3(q,0.);
 float h=wallHash(id),h2=wallHash(id+17.),h3=wallHash(id+31.);
 if(o.kind==2)return shopRoom(q,lo,hi,deep,d,o,h,h2);
 vec3 t=vec3((vec2(d.x>0.?hi.x:lo.x,d.y>0.?hi.y:lo.y)-q)/(d.xy+vec2(1e-5)),-deep/d.z);
 float hit=min(t.x,min(t.y,t.z));
 vec3 r=p+d*hit;
 vec2 g=(r.xy-lo)/(hi-lo);
 float back=clamp(-r.z/deep,0.,1.);
 vec3 paper=mix(vec3(.74,.68,.58),mix(vec3(.47,.55,.55),vec3(.70,.48,.38),h2),step(.55,h3)*.8);
 if(o.shop==-3)paper=vec3(.30,.44,.20);
 vec3 c=paper;
 if(hit!=t.y){
   float along=r.x;
   if(hit!=t.z){g.x=back;along=-r.z;c*=.86;}
   if(o.shop==0){
     vec2 a=abs(g-vec2(.32+.36*h2,.56));
     if(a.x<.11&&a.y<.10)c=a.x>.10||a.y>.085?vec3(.16,.12,.08):mix(vec3(.24,.32,.36),vec3(.75,.50,.25),h3);
     if(abs(g.x-.82)<.09&&g.y<.66)c*=.62;
     if(g.y<.30&&abs(g.x-.36)<.24)c=mix(vec3(.24,.27,.32),vec3(.46,.24,.18),h)*(g.y>.17&&abs(g.x-.36)>.2?.8:1.);
     // Bookcase.
     if(h>.72&&abs(g.x-.60)<.10&&g.y<.74){
       vec2 s=vec2(along*16.,r.y*2.9);
       c=fract(s.y)>.88?vec3(.36,.26,.17):.18+.5*vec3(wallHash(vec3(floor(s),1.)),wallHash(vec3(floor(s),2.))*.8,wallHash(vec3(floor(s),3.))*.6);
     }
   }else if(w.p.y<w.street){
     // Doors to the rooms behind a hall or an office.
     float leaf=abs(fract(along/2.9+h)-.5)*2.9;
     if(r.y<2.1&&leaf<.52)c=leaf>.45||r.y>2.03?vec3(.60,.57,.52):mix(vec3(.30,.20,.13),vec3(.34,.37,.38),h2);
   }
 }else c=d.y>0.?vec3(.86,.84,.79):vec3(.37,.25,.16)*(.86+.2*step(.5,fract(r.x*4.)));
 float lit=litRoom(o,h);
 if(!daylight)lampLit=lit;
 vec3 bulb=bulbOf(o,h2);
 // A hall has a row of lamps. The view picks one where it passes their row,
 // or a lamp would end where the wall behind it changes to the next.
 float row=q.x+d.x/-d.z*deep*.5;
 vec3 lamp=vec3(great(o)?(floor(row/5.)+.5)*5.:mix(lo.x,hi.x,.5),hi.y-.45,-deep*.5);
 vec3 gap=r-lamp;
 if(great(o))gap.x=r.x-(floor(r.x/5.)+.5)*5.;
 float fall=1.6/(1.+.55*dot(gap,gap));
 vec3 light;
 if(daylight)light=vec3(.36,.40,.45)*exp(-(w.p.y<w.street?2.4:2.)*back)+.22*lit*step(.72,h3)*bulb*fall;
 else light=lit*bulb*(.75+2.2*fall)*(.55+.65*h3)+(1.-lit)*vec3(.018,.024,.040);
 c*=light;
 // The shade itself glows.
 if(!daylight){
   vec3 closest=p+d*max(0.,dot(lamp-p,d)/dot(d,d))-lamp;
   c+=lit*bulb*(1.-smoothstep(.09,.16,length(closest*vec3(1.,1.5,1.))))*1.1;
 }
 // Things standing between the pane and the back wall.
 vec2 drift=d.xy/-d.z;
 if(o.shop==0){
   // Someone at home, now and then.
   if(lit>.5&&h3>.52&&h3<.64){
     float who=person(vec2(q.x+drift.x*1.1-mix(lo.x,hi.x,.35+.3*h2),q.y+drift.y*1.1-lo.y+.12));
     c=mix(c,daylight?vec3(.07,.07,.08):bulb*vec3(.10,.07,.06),who*.94);
   }
   vec3 lightIn=daylight?vec3(.36,.39,.43)+vec3(.60,.50,.36)*paneSun:lit*bulb+vec3(.02,.026,.04);
   vec4 cloth=curtain(o,h,h2,h3,q.x);
   c=mix(c,cloth.rgb*lightIn,cloth.a);
   float shelf=o.d.y+o.h.y-.06;
   float own=fract(h2*29.),form=fract(h2*173.);
   if(rooms.x==1.&&own<.166){
     float u=o.d.x,to=o.h.y*.35;
     if(form<.72){
       // Seven candles on a wooden arch or on two straight arms, or five.
       float last=form<.5?3.:2.,bow=form<.25||form>.5?1.:0.;
       float k=clamp(floor(u/.085+.5),-last,last)*.085;
       vec2 rise=vec2(u*u,k*k)/.085,line=vec2(abs(u),abs(k))/.29;
       vec2 up=.26*mix(1.-line,sqrt(max(vec2(0.),1.-rise)),bow);
       float high=.17+up.y;
       if(abs(u)<.085*last+.035&&shelf<.40&&shelf>0.&&(abs(shelf-.09-up.x)<.018||shelf<.03||abs(u-k)<.010&&shelf<high))c=vec3(.30,.20,.12)*(daylight?.5:.6);
       float flame=length(vec2(u-k,(shelf-high)*.62));
       c+=vec3(1.,.70,.34)*(smoothstep(.022,.010,flame)*(daylight?.8:1.5)+(daylight?0.:.20*exp(-flame*16.)));
     }else{
       // A paper star on its cable.
       vec2 q5=vec2(u,o.d.y-to);
       float turn=abs(fract(atan(q5.x,q5.y)*.7957747+.5)-.5)*1.2566,away=length(q5),edge=away*(cos(turn)+.95*sin(turn));
       if(abs(u)<.005&&q5.y>0.)c=vec3(.10);
       c=mix(c,vec3(1.,.72,.42)*(daylight?.55:1.25)*(.72+.28*cos(turn*5.)),smoothstep(.185,.175,edge+.05*sin(turn)));
       if(!daylight)c+=vec3(1.,.66,.34)*.16*exp(-away*7.);
     }
   }else if(own>.834&&o.h.y<1.2){
     // Pot plants: a bush, a tall one, a low broad one.
     vec2 grown=form<.4?vec2(1.):form<.7?vec2(.62,1.75):vec2(1.5,.6);
     float u=o.d.x-(h-.5)*o.h.x;
     float tall=(.12+.12*fract(h*13.))*grown.y;
     if(abs(u)<.075-.12*(.13-shelf)&&shelf<.13)c=(h>.5?vec3(.52,.25,.15):vec3(.80,.78,.72))*lightIn;
     float ragged=haze(vec2(u,shelf)/.034,h*50.),shade=haze(vec2(u,shelf)/.05+7.,h*50.);
     float bush=smoothstep(.05,-.05,length(vec2(u/(.12*grown.x),(shelf-.12-tall)/tall))-.66-.42*ragged)*step(.11,shelf);
     c=mix(c,mix(vec3(.12,.25,.09),h>.6?vec3(.62,.16,.14):vec3(.22,.36,.14),smoothstep(.55,.70,ragged))*(lightIn+.08)*(.65+.6*shade),bush);
   }
 }
 return c;
}
// The same room from across the city, where its window spans a few pixels.
float drawn(vec3 id,vec2 d,vec2 h){
 float a=wallHash(id),b=wallHash(id+17.),up=clamp(d.y/max(.1,h.y),-1.,1.),along=abs(d.x)/max(.1,h.x),kind=fract(b*17.);
 float glow=(.65+.79*fract(b*7.))*(1.+.34*up);
 if(kind<.40)glow*=mix(.34,1.,smoothstep(.10,.0,along-.52-.3*a));
 else if(kind<.62)glow*=mix(1.,.52,smoothstep(-.06,.06,up-.2-.5*a));
 return glow;
}
vec3 distantRoom(Hole o){
 float h=wallHash(o.id),h2=wallHash(o.id+17.);
 vec3 paper=vec3(.66,.60,.52);
 if(daylight)return paper*vec3(.22,.25,.28);
 lampLit=litRoom(o,h);
 return paper*(lampLit*bulbOf(o,h2)*1.35+vec3(.010,.014,.022));
}
vec3 paneHeaven(vec3 ray){
 return mix(horizonColor(ray)*(daylight?.92:.75),daylight?vec3(.33,.50,.74)*skyLight:vec3(.05,.075,.14),smoothstep(.05,.75,ray.y));
}
// The other side of the street in a pane near the ground, by day. The map does
// not say what stands there, so its houses are plain ones, a little out of
// focus. Their light is right: they are in the sun when this wall turns its back
// on it, above the shadow that this house throws on them.
vec3 acrossStreet(Wall w,float height,vec3 ray){
 vec3 to=vec3(dot(ray.xz,wallA.xy),ray.y,sqrt(max(.01,1.-ray.y*ray.y-pow(dot(ray.xz,wallA.xy),2.))));
 float run=${opposite}/to.z,soft=.12+5.*w.foot;
 vec2 at=vec2(w.p.x+w.seed*97.,height)+to.xy*run;
 vec2 own=vec2(floor(at.x/19.),w.seed),cell=vec2(at.x/2.7,(at.y-4.2)/3.4);
 float tone=wallHash(own.xyy);
 vec3 paint=mix(vec3(.70,.60,.44),tone>.75?vec3(.52,.31,.23):vec3(.64,.62,.58),smoothstep(.3,.5,tone));
 paint=mix(vec3(.45,.42,.39),paint,smoothstep(-soft,soft,at.y-4.2));
 vec2 d=abs(fract(cell)-.5)*vec2(2.7,3.4)-vec2(.55,.85);
 if(at.y<4.2)d=vec2(d.x-.3,abs(at.y-1.95)-1.25);
 paint=mix(paint,vec3(.20,.225,.25),smoothstep(soft,-soft,max(d.x,d.y)));
 float sunny=max(0.,-w.sun.z)*smoothstep(-.6,.6,at.y-w.size.y-w.lift+${opposite}*w.sun.y/max(.05,-w.sun.z));
 vec3 c=paint*(vec3(.60,.665,.76)*skyLight+vec3(.68,.57,.41)*sunny*sunLight);
 // Below it the pavement and the carriageway between.
 float out_=height*to.z/max(.02,-to.y);
 vec3 ground=mix(vec3(.33,.335,.34),vec3(.16,.165,.175),smoothstep(3.,3.4,out_)*smoothstep(14.,13.6,out_))*skyLight;
 return mix(ground,c,smoothstep(-soft,soft,at.y));
}
// What two panes of glass mirror when seen straight on, coated ones more.
float dayMirror(bool polished){return polished?.28:.14;}
// After sunset that share of a pane is light already: the sky stands in dark windows.
float duskPane(float share){selfLit=share*min(1.,5.*lampMix);return share;}
// height is above the ground, or below zero where one tone will do for the street.
vec3 paneSky(Wall w,float height,vec3 world,vec3 n,vec3 toEye,vec3 id){
 // Old glass is never quite flat.
 vec3 m=normalize(n+vec3(wallHash(id+3.)-.5,.6*(wallHash(id+5.)-.5),wallHash(id+7.)-.5)*.035);
 vec3 ray=reflect(-toEye,m);
 // Near the ground a slanting view meets the row opposite far down the street.
 float away=height<0.?26.:clamp(${opposite}/max(.05,dot(ray,n)),26.,90.);
 float skyline=textureLod(horizon,(world.xz-origin+ray.xz*away)/${tileSize}.,0.).r*255.;
 float open=smoothstep(-2.5,3.5,world.y+away*ray.y-skyline);
 vec3 street=daylight?vec3(.38,.365,.335)*skyLight:vec3(.075,.062,.055);
 if(daylight&&height>=0.)street=acrossStreet(w,height,ray);
 return mix(street,paneHeaven(ray),open);
}
// Overlap of a pixel with an opening, as a share of the pixel.
float boxed(float x,float half_,float px){return clamp((half_+.5*px-abs(x))/px,0.,min(1.,2.*half_/px));}
bool sheer(Wall w){return ${part("sash")}==3;}
// A dark house stands on dark stone, and its trim is no whiter than its stone.
float darkPaint(Wall w){return smoothstep(.56,.40,dot(w.paint,vec3(.26,.65,.09)));}
vec3 granitePaint(Wall w){
 if(${has("plainBase")})return ${part("material")}==2?w.paint:mix(w.paint,vec3(.86,.83,.76),.35);
 return sheer(w)?vec3(.50,.51,.52):mix(mix(vec3(.60,.56,.52),mix(w.paint,vec3(.56,.47,.43),.6),step(.5,fract(w.seed*11.))),w.paint*.9,darkPaint(w));
}
vec3 trimPaint(Wall w){return mix(w.paint,vec3(.95,.93,.88),${part("material")}==4?.85:.58-.36*darkPaint(w));}
vec3 joineryPaint(Wall w,int kind){
 float pick=fract(w.seed*13.);
 if(kind==2)return mix(vec3(.13,.17,.16),vec3(.27,.16,.10),step(.6,fract(w.seed*5.)));
 if(kind==5)return vec3(.40,.43,.44);
 if(kind==3)return pick<.5?vec3(.40,.23,.12):pick<.75?vec3(.16,.25,.20):vec3(.28,.13,.10);
 if(sheer(w)||${has("stagger")})return vec3(.20,.21,.22);
 return pick>.62?vec3(.33,.22,.14):vec3(.87,.86,.81);
}
vec3 railPaint(Wall w){
 return w.rail<1.5?vec3(.06,.065,.07):w.rail>2.5?vec3(.42,.52,.56):fract(w.seed*47.)>.5?mix(w.paint,vec3(.93,.92,.88),.7):fract(w.seed*47.)>.25?vec3(.52,.62,.66):vec3(.72,.56,.40);
}
float footShade(Wall w,float y){return mix(.80,1.,smoothstep(0.,1.1,y+w.lift))*mix(.74,1.,smoothstep(0.,4.5,y+w.lift*.5));}
// What years of weather leave on a wall: streaks that start below the eaves,
// a darker foot, and on blank gables patches of newer plaster.
float weathered(Wall w,float rain,bool blank){
 float top=w.size.y-w.p.y,run=clamp(rain+.12,-.25,.6);
 float c=1.-run*(blank?.07+.26*exp(-max(0.,top)*.45):.10+.20*exp(-max(0.,top)*.30))-.07*exp(-max(0.,top)*1.1);
 if(blank){
   vec2 at=w.p/vec2(5.3,3.1)+w.seed*vec2(37.,91.),cell=floor(at),e=(.5-abs(fract(at)-.5))*vec2(5.3,3.1);
   float h=wallHash(vec3(cell,w.seed*7.));
   c*=1.+(h>.78?.10*(h-.86)/.14:0.)*clamp(min(e.x,e.y)/max(.05,w.foot),0.,1.);
   // Clouds of damp and old paint, larger than the streaks.
   vec2 q=(w.p+w.seed*53.)/vec2(23.,17.);
   c*=1.+.19*(textureLod(grain,q,log2(w.foot/17.*float(textureSize(grain,0).x))).r-.5);
 }
 return c;
}
// The stuff of the wall itself. Slats and metal cover any paint.
vec3 wallPaint(Wall w){
 int stuff=${part("material")};
 return stuff==5?mix(vec3(.60,.42,.26),vec3(.44,.31,.21),fract(w.seed*3.)):stuff==6?vec3(.20,.22,.24):w.paint;
}
// The same wall once its pixels are too coarse for stone, glass and rooms one
// by one. Mouldings, bay windows, arches, sashes and curtains stay, each as
// the share of the pixel that it covers, until they are finer than a pixel.
// The caller has already looked up what is at this point.
vec3 middleFacade(Wall w,vec2 p,Bow box,Hole o,Skin s,vec3 world,vec3 n,vec3 toEye,float exposure,float ambient){
 vec2 px=max(w.px,vec2(.05));
 float foot=w.foot;
 int stuff=${part("material")};
 bool blank=stuff==7,polished=sheer(w);
 bool street=p.y<w.street&&w.street>0.;
 float top=w.size.y-p.y,slab=w.crown<=0.?0.:.2;
 vec3 albedo=street||p.y<.35-w.lift?granitePaint(w):wallPaint(w),trim=trimPaint(w);
 if(stuff==1||street){
   // Blocks still show while a few pixels cover each.
   float shown=1.-smoothstep(.16,.34,foot),row=floor(p.y/.52);
   if(shown>0.)albedo*=mix(.93,.82+.22*wallHash(vec3(floor(p.x/.86+.5*mod(row,2.)),row,w.seed*50.)),shown);
   else albedo*=.93;
 }else if(stuff==3){
   albedo*=panels(w,p);
 }else if(stuff==5)albedo*=.80;
 // Only the mean of the streaks: from here they looked brushed on, on every house alike.
 albedo*=weathered(w,0.,blank);
 if(!blank){
   albedo=mix(albedo,trim,.5*clamp((slab+.2-top)/foot+.5,0.,1.));
   albedo=mix(albedo,trim,s.trim*.94);
   if(box.hem<.5)albedo=mix(albedo,trim,clamp((.20-box.hem)/foot+.5,0.,1.)*min(1.,.30/foot));
 }
 if(box.flank!=0.)albedo=w.paint*.97;
 vec3 c,light;
 float height=p.y+w.lift,shade=footShade(w,p.y)*s.sky*box.sky;
 if(daylight){
   float sunny=s.sun*box.sun;
   sunHit*=sunny;sunUsed*=sunny;
   sunny*=box.flank==0.?max(0.,w.sun.z):abs(box.flank)<1.5?max(0.,box.flank*w.sun.x):0.;
   light=skyTone*ambient*shade+sunTone*sunny*exposure;
   c=albedo*light;
 }else{
   // Haze and clouds over a lit city send some of its light back.
   light=vec3(.205,.198,.232)*ambient;
   vec3 spill=lampSpill(height,world);
   c=(albedo+.03)*light+albedo*spill;
   light+=spill;
   vec2 away=world.xz-cameraPosition.xz;
   if(dot(away,away)<9216.)c+=albedo*localLamp(world,n,toEye,.05);
 }
 #ifdef SNOW
 c=snowLedge(c,1.-smoothstep(.16-foot,.16+foot,top),w.sun.z*exposure,world);
 #endif
 if(blank||box.flank!=0.)return c;
 float open=boxed(o.d.x,o.h.x,px.x)*boxed(o.d.y,o.h.y,px.y);
 if(o.head>0)open=min(open,clamp(o.clear/foot+.5,0.,1.));
 if(open>0.){
   vec3 glass=distantRoom(o);
   // By day the back of a room is dark, and its ceiling darker than what stands at the sill.
   if(daylight&&!street)glass*=.72-.40*clamp(o.d.y/max(.1,o.h.y),-1.,1.);
   // The glass sits behind the wall, so a slanting view shows the reveal.
   vec2 d=o.d-w.eye.xy/max(.14,w.eye.z)*(polished?.06:.19);
   if(daylight){
     float fresnel=glint(w);
     if(o.shop==0&&!polished){
       Hole seen=o;seen.d=d;
       vec4 cloth=curtain(seen,wallHash(o.id),wallHash(o.id+17.),wallHash(o.id+31.),0.);
       glass=mix(glass,cloth.rgb*vec3(.36,.39,.43),cloth.a);
     }
     if(o.shop!=-2)glass=mix(glass*.92,paneSky(w,street?height:-1.,world,n,toEye,o.id),duskPane(min(1.,dayMirror(polished)+.75*fresnel)));
   }else if(o.shop!=-2){
     vec3 ray=reflect(-toEye,n);
     // Dark panes hold the lit street below and the glow of the sky above it.
     glass+=mix(vec3(.150,.105,.066),paneHeaven(ray)*1.25,smoothstep(-.35,.20,ray.y))*(.16+.7*glint(w));
   }
   // Frames and sashes cover about a quarter of an older window.
   float sashes;
   {
     float rim=polished?.03:.065;
     float bars=1.-min(1.,boxed(d.x,o.h.x-rim,px.x)*boxed(d.y,o.h.y-rim,px.y)/max(.001,open));
     if(o.kind==3&&d.y<-.12||o.kind==5)bars=1.;
     else if(o.shop==-2)bars=0.;
     else if(${part("sash")}<2&&o.kind!=2)bars=max(bars,sashBars(d,o.h,px));
     sashes=bars;
   }
   glass=mix(glass,joineryPaint(w,o.kind)*(daylight?light*.85:vec3(.16,.19,.27)),sashes);
   selfLit*=open*(1.-sashes);lampLit*=open*(1.-sashes);
   c=mix(c,glass,open);
 }
 // Balcony fronts. Close up they are real geometry.
 if(w.rail>.5&&!street){
   vec2 cell=vec2(floor(p.x/w.bay),floor((p.y-w.street+.1)/w.floorH));
   if(balcony(w,cell)){
     float y=p.y-w.street-cell.y*w.floorH,broad=deckHalf(w);
     float at=boxed(p.x-(cell.x+.5)*w.bay,broad,px.x);
     c=mix(c,railPaint(w)*light,at*boxed(y-.5,.5,px.y)*(w.rail<1.5?.30:w.rail>2.5?.6:1.));
     c*=1.-.45*at*boxed(y+.22,.16,px.y);
   }
 }
 return c;
}
// Further away a pixel covers more than any moulding. What is left is paint, box
// filtered windows, balcony fronts and the shadow of the cornice.
vec3 farFacade(Wall w,vec3 world,vec3 n,vec3 toEye,float exposure,float ambient){
 vec2 p=w.p,px=max(w.px,vec2(.05));
 float foot=w.foot;
 int stuff=${part("material")};
 bool blank=stuff==7,street=p.y<w.street&&w.street>0.;
 int eaves=${part("cornice")};
 float top=w.size.y-p.y,slab=eaves==0?.18:eaves==2?.24:.20;
 if(w.crown<=0.)slab=0.;
 vec3 albedo=street||p.y<.35-w.lift?granitePaint(w):wallPaint(w);
 if(stuff==1||street){
   // Blocks still show while a few pixels cover each.
   float shown=1.-smoothstep(.16,.34,foot),row=floor(p.y/.52);
   if(shown>0.)albedo*=mix(.93,.82+.22*wallHash(vec3(floor(p.x/.86+.5*mod(row,2.)),row,w.seed*50.)),shown);
   else albedo*=.93;
 }else if(stuff==5)albedo*=.80;
 if(!blank)albedo=mix(albedo,trimPaint(w),.5*clamp((slab+.2-top)/foot+.5,0.,1.));
 vec3 c,light;
 float height=p.y+w.lift,shade=footShade(w,p.y);
 if(daylight){
   float sunny=0.;
   if(w.sun.z>0.&&exposure>0.){
     float reach=slab+(eaves==0?.10:eaves==1?.38:.58)*max(0.,w.slope.y);
     sunny=blank?1.:mix(1.-step(slab,top)*(1.-smoothstep(reach-foot,reach+foot,top)),1.,smoothstep(.3,.6,foot));
     sunHit*=sunny;sunUsed*=sunny;
     sunny*=w.sun.z*exposure;
   }
   light=skyTone*ambient*shade+sunTone*sunny;
   c=albedo*light;
 }else{
   // Haze and clouds over a lit city send some of its light back.
   light=vec3(.205,.198,.232)*ambient;
   vec3 spill=lampSpill(height,world);
   c=(albedo+.03)*light+albedo*spill;
   light+=spill;
   vec2 away=world.xz-cameraPosition.xz;
   if(dot(away,away)<9216.)c+=albedo*localLamp(world,n,toEye,.05);
 }
 #ifdef SNOW
 c=snowLedge(c,1.-smoothstep(.16-foot,.16+foot,top),w.sun.z*exposure,world);
 #endif
 if(blank)return c;
 // Bays and storeys show for as long as a few pixels cover one, each on its
 // own: along a street the storeys outlast the bays. Then comes the mean of
 // both. At night single bright windows would flicker, so they go sooner.
 vec2 share=daylight?1.-smoothstep(.31,.52,px/vec2(max(w.bay,1.),w.floorH)):vec2(1.-smoothstep(.45,1.25,foot));
 float panes=share.x*share.y,open=0.;
 Hole o;o.shop=-w.room;o.open=false;o.kind=0;o.d=vec2(0.);o.h=vec2(1.);
 bool glazed=p.y>0.&&p.y<w.street+w.floors*w.floorH&&w.pane.x>0.;
 if(max(share.x,share.y)>0.){
   // Doors, shops and odd bays are smaller than a pixel first.
   if(foot<.7)o=holeAt(w,p);
   else{
     vec2 cell=vec2(clamp(floor(p.x/w.bay),0.,w.bays-1.),floor((p.y-w.street)/w.floorH));
     o.id=vec3(cell,w.seed*211.);o.h=w.pane;
     o.d=vec2(p.x-(cell.x+.5)*w.bay,p.y-w.street-cell.y*w.floorH-w.sill-w.pane.y);
     if(street)share=vec2(0.);
   }
   if(glazed){
     vec2 cover=mix(street?vec2(.71):min(vec2(.9),2.*w.pane/vec2(w.bay,w.floorH)),
       vec2(boxed(o.d.x,o.h.x,px.x),boxed(o.d.y,o.h.y,px.y)),share);
     open=cover.x*cover.y;
   }
 }else{
   o.id=vec3(floor(p/vec2(5.,w.floorH)),w.seed*77.);
   if(glazed)open=street?.5:min(.8,4.*w.pane.x*w.pane.y/(w.bay*w.floorH));
 }
 // Surrounds keep a pale edge round the panes.
 if(panes>0.&&${part("surround")}>0&&!street&&w.pane.x>0.){
   float rim=boxed(o.d.x,o.h.x+.15,px.x)*boxed(o.d.y,o.h.y+.15,px.y);
   c=mix(c,trimPaint(w)*light,.8*panes*max(0.,rim-open)/max(.001,1.-open));
 }
 if(open>0.){
   bool polished=sheer(w);
   vec3 glass=distantRoom(o);
   if(daylight){
     float fresnel=glint(w);
     // Assume the houses opposite are about as tall as this one. A view
     // along the street reflects the sky at its end. Curtains are a mean.
     vec3 ray=reflect(-toEye,n);
     if(!polished)glass=mix(vec3(.19,.19,.18),glass,.4*panes);
     vec3 mirror=mix(vec3(.38,.365,.335)*skyLight,paneHeaven(ray),smoothstep(-2.5,3.5,p.y+26.*ray.y-.85*w.size.y*w.eye.z));
     if(o.shop!=-2)glass=mix(glass*.92,mirror,duskPane(min(1.,dayMirror(polished)+.75*fresnel)));
   }else{
    if(panes>0.&&o.shop==0)glass*=drawn(o.id,o.d,o.h);
    if(panes<1.){
     // One light stands for a group of rooms at least a pixel wide. A few
     // bright ones carry a front across the city, where a mean would be mud.
     vec2 cell=vec2(max(w.bay,2.),w.floorH);
     cell*=exp2(max(vec2(0.),ceil(log2(1.4*px/cell))));
     vec3 id=vec3(floor(p/cell),w.seed*77.);
     float bright=wallHash(id),few=pow(bright,7.);
     lampLit=mix(few,lampLit,panes);
     glass=mix(mix(vec3(1.,.60,.27),vec3(1.,.83,.60),wallHash(id+17.))*(.06+3.*few*(.4+(w.room>0?rooms.z:rooms.y))),glass,panes);
    }
   }
   // Frames and sashes cover about a quarter of an older window.
   glass=mix(glass,joineryPaint(w,1)*(daylight?light*.85:vec3(.16,.19,.27)),o.shop==-2?0.:polished?.06:.26);
   selfLit*=open;lampLit*=open;
   c=mix(c,glass,open);
 }
 // Balcony fronts. Close up they are real geometry.
 if(w.rail>.5&&panes>0.&&!street){
   vec2 cell=vec2(floor(p.x/w.bay),floor((p.y-w.street+.1)/w.floorH));
   if(balcony(w,cell)){
     float y=p.y-w.street-cell.y*w.floorH,broad=deckHalf(w);
     float at=boxed(p.x-(cell.x+.5)*w.bay,broad,px.x)*panes;
     c=mix(c,railPaint(w)*light,at*boxed(y-.5,.5,px.y)*(w.rail<1.5?.30:w.rail>2.5?.6:1.));
     c*=1.-.45*at*boxed(y+.22,.16,px.y);
   }
 }
 return c;
}
#ifdef AERIAL_ATLAS
// Sheets drawn by this program are at least 600 m away.
vec3 facade(vec3 world,vec3 n,vec3 toEye,float exposure,float ambient){
 return farFacade(readWall(n,toEye),world,n,toEye,exposure,ambient);
}
#else
// Joints of coursed stone: coverage, tilt along and up, and tone of the block.
vec4 coursed(vec2 p,vec2 block,float rough,float foot,float seed){
 float row=floor(p.y/block.y);
 float x=p.x/block.x+.5*mod(row,2.)+rough*.35*wallHash(vec3(row,seed,2.));
 vec2 cell=vec2(floor(x),row),f=vec2(fract(x),fract(p.y/block.y));
 float tone=wallHash(vec3(cell,seed));
 vec2 e=min(f,1.-f)*block;
 float wide=.010+.012*rough;
 float joint=clamp((wide-min(e.x,e.y))/foot+.5,0.,1.)*min(1.,2.*wide/foot);
 vec2 roll=(1.-smoothstep(vec2(0.),vec2(.035+.05*rough),e))*vec2(f.x<.5?-1.:1.,f.y<.5?-1.:1.)*(.25+.25*rough);
 roll+=rough*.24*(vec2(tone,fract(tone*17.))-.5);
 return vec4(joint,roll*(1.-smoothstep(.03,.09,foot)),tone);
}
vec3 facade(vec3 world,vec3 n,vec3 toEye,float exposure,float ambient){
 Wall w=readWall(n,toEye);
 w.lit=daylight&&w.sun.z>.02&&exposure>0.;
 // All three have the same paints, so that a short stretch hides each change.
 float foot=w.foot,near=1.-smoothstep(.11,.155,foot),far=smoothstep(.155,.20,foot);
 float hit=sunHit,used=sunUsed;
 vec3 distant=vec3(0.);
 if(far>0.){
   distant=far*farFacade(w,world,n,toEye,exposure,ambient);
   if(far>=1.)return distant;
 }
 int stuff=${part("material")};
 bool blank=stuff==7,polished=sheer(w);
 vec2 p=w.p,slip=w.eye.xy/max(.14,w.eye.z);
 Bow box=stepOut(w,p);
 float flank=box.flank,hem=box.hem,shadeBow=box.sun;
 Hole o=holeAt(w,p);
 bool street=p.y<w.street&&w.street>0.;
 float fine=1.-smoothstep(.045,.10,foot);
 // Panes have no mouldings, as far as the middle distance can tell.
 bool plain=blank||flank!=0.||o.clear>=foot;
 Skin s=bareSkin;
 if(!blank&&(near>0.||!plain))s=wallSkin(w,p,o,polished);
 if(near<1.){
   float farHit=sunHit,farUsed=sunUsed;
   sunHit=hit;sunUsed=used;
   Skin seen=s;
   if(plain)seen=bareSkin;
   distant+=(1.-far)*middleFacade(w,p,box,o,seen,world,n,toEye,exposure,ambient);
   if(near<=0.){
     if(far>0.){sunHit=farHit;sunUsed=farUsed;}
     return distant;
   }
   sunHit=hit;sunUsed=used;
 }
 ambient*=box.sky;
 float shade=s.sun*shadeBow;
 sunHit*=shade;sunUsed*=shade;
 vec3 trim=trimPaint(w);
 vec2 gx=vec2(w.px.x,0.),gy=vec2(0.,w.px.y);
 float height=p.y+w.lift;
 vec3 indirect=skyTone,c0=vec3(0.);
 vec3 warmth=lampSpill(height,world);
 float inside=clamp(o.clear/foot+.5,0.,1.);
 if(inside<1.||flank!=0.){
   // Plaster shows its rain marks only. Stone and brick also vary in patches.
   float mottled=fine>0.&&(stuff!=0||street)?fine*(textureGrad(grain,p/31.,gx/31.,gy/31.).r-.5):0.;
   float grit=fine>0.?textureGrad(grain,p/2.3,gx/2.3,gy/2.3).r-.5:0.;
   float rain=textureGrad(grain,p*vec2(.045,.005),gx*.045,gy*.005).r-.5;
   vec3 albedo=w.paint,m=vec3(s.tilt,1.);
   float plinth=clamp((.42-p.y-w.lift)/foot+.5,0.,1.);
   if(street||plinth>=1.||stuff==1){
     bool rough=(${has("rough")}||stuff==1)&&!(${has("plainBase")}&&street);
     albedo=stuff==1&&!street?w.paint:granitePaint(w);
     vec4 joint=polished?coursed(p,vec2(1.2,.9),0.,foot,w.seed):coursed(p,rough?vec2(.86,.52):vec2(1.24,.46),rough?1.:0.,foot,w.seed*50.);
     if(s.h<.05||street){
       // Painted trim covers the joints of the stone behind it.
       joint*=1.-s.trim;
       m.xy+=joint.yz;
       if(rough)m.xy+=fine*vec2(grit,mottled)*.6;
       albedo*=mix(.90,1.,s.trim)*(1.+.22*joint.w)*(1.-.45*joint.x);
     }
     albedo*=1.+.30*grit*fine+.12*mottled;
   }else if(stuff==2){
     vec2 b=vec2(p.x/.27,p.y/.08);
     float row=floor(b.y),bricks=1.-smoothstep(.012,.05,foot);b.x+=.5*mod(row,2.);
     vec2 j=abs(fract(b)-.5);
     float mortar=max(smoothstep(.44,.48,j.x),smoothstep(.37,.45,j.y));
     albedo*=1.+(${has("stagger")}?.20:.36)*bricks*(wallHash(vec3(floor(b.x),row,w.seed*9.))-.5)+.18*mottled;
     albedo=mix(albedo,mix(vec3(.62,.57,.51),albedo*.8,${has("stagger")}?.7:0.),mortar*bricks*.7);
     // Soldier courses over the openings.
     float arch=-o.clear;
     if(arch<.25&&arch>0.&&o.d.y>o.h.y-.05&&abs(o.d.x)<o.h.x+.1)albedo*=.88-.10*fine*step(.42,abs(fract(o.d.x/.09)-.5));
   }else if(stuff==3){
     albedo*=panels(w,p)*(1.+.22*grit*fine+.06*rain);
   }else if(stuff==4){
     float board=fract(p.y/.17);
     albedo*=1.-.42*cover((board-.93)*.17,.012,foot)+.10*rain;
     m.y-=fine*.12;
   }else if(stuff==5){
     float slat=fract(p.x/.12),n1=wallHash(vec3(floor(p.x/.12),floor(p.y/w.floorH),5.));
     albedo=wallPaint(w)*(.82+.3*mix(.5,n1,fine))*(1.+.2*rain);
     albedo*=1.-.45*fine*smoothstep(.38,.46,abs(slat-.5));
     m.x+=fine*(slat-.5)*.4;
   }else if(stuff==6)albedo*=1.+.06*mottled;
   else albedo*=1.+.10*grit*fine;
   // Fresh air comes in through a small vent above some windows.
   if(fine>0.&&o.kind==1&&o.shop==0&&stuff<3&&!street&&s.h<.05&&o.d.y>o.h.y+.1&&fract(o.id.x*.5)<.25){
     vec2 v=o.d-vec2(o.h.x*.6,o.h.y+.26);
     albedo*=1.-fine*.62*cover(v.x,.07,w.px.x)*cover(v.y,.07,w.px.y)*(.7+.3*step(.5,fract(v.y/.035)));
   }
   albedo=mix(albedo,trim*(1.+.08*grit*fine),s.trim*.94);
   // Mouldings finish the head and foot of a bay window.
   if(hem<.5){
     float line=clamp((.20-hem)/foot+.5,0.,1.);
     albedo=mix(albedo,trim,line);
     albedo*=1.-.30*cover(hem-.23,.03,foot);m.y+=.35*cover(hem-.18,.03,foot);
   }
   if(plinth>0.&&plinth<1.)albedo=mix(albedo,granitePaint(w),plinth);
   if(!street&&stuff==6)albedo=wallPaint(w);
   // Rain runs off sills and ledges, and the foot of the wall stays damp.
   if(o.kind==1&&o.d.y<-o.h.y&&s.h<.05&&!street){
     float below=-o.d.y-o.h.y;
     albedo*=1.-(.05+.22*max(0.,rain+.25))*exp(-below*1.5)*smoothstep(.45,.06,abs(abs(o.d.x)-o.h.x+.04));
   }
   // Streaks a few pixels wide turn every wall into the same brushed card.
   albedo*=weathered(w,rain*(1.-smoothstep(.02,.07,foot)),blank);
   albedo*=mix(.80,1.,smoothstep(0.,1.1,height));
   m=normalize(m);
   float occlusion=mix(.74,1.,smoothstep(0.,4.5,p.y+w.lift*.5))*s.sky;
   // Downpipes stand close to the ends of a front.
   if(${has("pipes")}&&!box.proud&&flank==0.&&w.size.x>6.){
     float x=p.x+w.margin-.24;
     if(w.size.x>24.&&x>w.size.x*.5)x-=w.size.x-.48;
     if(abs(x)<.5&&w.size.y-p.y>.35){
       if(w.lit){float thrown=x+.10*w.slope.x;shade*=1.-.75*clamp((.06-abs(thrown))/foot+.5,0.,1.)*step(.02,abs(w.slope.x));}
       float thick=height<.16?.085:.055,on=clamp((thick-abs(x))/foot+.5,0.,1.);
       if(on>0.){
         float round_=clamp(x/thick,-1.,1.);
         m=normalize(mix(m,vec3(round_,0.,1.1),on*fine));
         float clip=fine*step(abs(fract(p.y/2.1)-.5),.018);
         albedo=mix(albedo,(p.y+w.lift<2.?vec3(.20,.21,.21):mix(vec3(.46,.48,.48),w.paint,.45))*(1.-.4*clip),on);
         shade=mix(shade,1.,on);
       }
     }
   }
   if(flank!=0.){
     // The cheek of a bay window, or its underside.
     m=abs(flank)<1.5?vec3(flank,0.,.05):vec3(0.,sign(flank),.05);
     albedo=w.paint*.97;occlusion=abs(flank)<1.5?.86:.5;shade=1.;
   }
   float facing=max(0.,dot(m,w.sun));
   if(daylight){
     c0=albedo*(indirect*(.92+.16*m.y)*ambient*occlusion+sunTone*facing*exposure*shade);
   }else{
     c0=(albedo+.03)*vec3(.205,.205,.255)*(.86+.3*m.y)*ambient*occlusion;
     c0+=albedo*warmth*(.72+.28*m.z)*(.6+.4*s.sky);
     c0+=albedo*localLamp(world,normalize(n+vec3(0.,m.y*.5,0.)),toEye,.05);
     // Lit shopfronts and door lamps wash the stone around them.
     if(o.open)c0+=albedo*vec3(1.,.66,.34)*.34*exp(3.2*min(0.,o.clear));
   }
   if(o.kind==3&&flank==0.){
     // A globe lamp beside the door.
     vec2 d=vec2(o.d.x-o.h.x-.34,o.d.y-o.h.y*.52);
     float r2=dot(d,d);
     if(!daylight)c0+=albedo*vec3(1.,.70,.38)*1.1/(1.+r2*5.)*step(-3.,o.clear);
     float globe=clamp((.10-sqrt(r2))/foot+.5,0.,1.),arm=max(cover(d.x,.016,foot)*cover(d.y-.15,.09,foot),cover(d.x,.06,foot)*cover(d.y-.25,.03,foot));
     c0=mix(c0,vec3(.05,.055,.06)*(daylight?1.:.6),arm);
     c0=mix(c0,daylight?vec3(.80,.78,.72)*(.75+2.5*d.y)*(indirect*ambient+.35*shade*exposure):vec3(1.5,1.22,.82),globe);
   }
   // The name of the shop in plain letters on the stone above its windows.
   float rise=p.y-w.street+.55;
   if(wallShops>=0.&&street&&flank==0.&&abs(rise)<.28&&foot<.10&&p.x>0.&&p.x<w.bays*w.bay){
     float col=floor(p.x/w.bay);
     vec4 shop=shopAt(col);
     int cell=int(shop.x);
     if(shop.w>0.){
       float bays=float(cell>>8),tall=min(.54,(bays*w.bay-.5)*${signRow}./shop.w);
       vec2 q=vec2((col-float((cell>>4)&15)+.5*bays)*w.bay-p.x,-rise)*${signRow}./tall,sheet=vec2(textureSize(shopSigns,0));
       if(abs(q.x)<.5*shop.w&&abs(q.y)<${signRow / 2}.){
         vec2 uv=(vec2(shop.y+.5*shop.w,(shop.z+.5)*${signRow}.)+q)/sheet;
         float ink=textureGrad(shopSigns,uv,vec2(w.px.x*${signRow}./tall/sheet.x,0.),vec2(0.,w.px.y*${signRow}./tall/sheet.y)).r*(1.-smoothstep(.06,.10,foot));
         bool pale=dot(granitePaint(w),vec3(.3,.6,.1))<.45;
         vec3 letters=c0*(pale?2.4:.20);
         if(pale&&!daylight&&((int(rooms.w)>>(cell&15))&1)==1)letters+=vec3(.42,.33,.20);
         c0=mix(c0,letters,ink);
       }
     }
   }
 }
 if(blank)return mix(distant,c0,near);
 if(inside>0.&&flank==0.){
   // Glass sits behind the wall. Move the view ray to its plane, and show
   // the reveal where the ray meets the side of the opening first.
   float deep=polished?.06:o.kind==2?.30:o.kind==3?.36:.19;
   vec2 local=o.d-slip*deep,q=p-slip*deep,h=o.h;
   vec3 glazed=vec3(0.),jamb=vec3(0.);
   float clear=clearance(local,h,o.head),shown=clamp(clear/foot+.5,0.,1.);
   if(shown<1.){
     // Reveals take light from the open side only.
     vec2 side=abs(local)-h;
     float turned=side.x>side.y?-sign(local.x)*w.sun.x:-sign(local.y)*w.sun.y;
     jamb=(street?granitePaint(w):trim)*(daylight?indirect*.62*ambient+vec3(.60,.50,.36)*max(0.,turned)*exposure*shade:vec3(.085,.10,.15)+warmth*.33);
   }
   if(shown>0.){
     vec2 aa=max(w.px,vec2(.004));
     int sash=${part("sash")};
     float rim=o.kind==2?.07:o.kind==3?.09:.065,bar=0.;
     vec3 paintwork=joineryPaint(w,o.kind);
     bool leafy=o.kind==3||o.kind==4;
     if(o.kind==5)paintwork*=.8+.2*step(.1,fract(local.y*2.));
     float solid=0.;
     if(o.kind==2){
       float n=max(1.,floor(h.x/.72+.5)),leaf=2.*h.x/n;
       bar=max(cover(mod(local.x+h.x+leaf*.5,leaf)-leaf*.5,.028,aa.x),cover(local.y-h.y*.52,.035,aa.y));
       solid=clamp((-h.y+.30-local.y)/aa.y+.5,0.,1.);
     }else if(leafy){
       // Two leaves with a panelled foot, below a fanlight.
       float up=o.kind==3?h.y-.52:h.y*.5;
       bar=max(cover(local.x,.035,aa.x)*step(local.y,up),cover(local.y-up,.045,aa.y));
       float foot2=o.kind==3?-.12:-h.y+.62;
       solid=clamp((foot2-local.y)/aa.y+.5,0.,1.);
       vec2 e=abs(vec2(abs(local.x)-.5*h.x,local.y-.5*(foot2-h.y)))-vec2(.5*h.x-.15,.5*(foot2+h.y)-.12);
       if(solid>0.)paintwork*=1.-.35*cover(max(e.x,e.y),.018,aa.x);
       bar=max(bar,cover(abs(local.x)-h.x+.08,.06,aa.x)*step(local.y,up));
     }else if(o.kind==5)solid=1.;
     else if(sash==3){
       if(h.x>1.)bar=cover(local.x,.03,aa.x);
     }else if(sash==2)bar=h.x>.6?cover(local.x-h.x*(fract(o.id.z)>.5?.38:-.38),.032,aa.x):0.;
     else{
       float transom=h.y*.36;
       bar=sashBars(local,h,aa);
       // Small lights above the transom.
       if(sash==1&&local.y>transom)bar=max(bar,max(cover((fract(local.x/.24)-.5)*.24,.011,aa.x),cover((fract((local.y-transom)/.24)-.5)*.24,.011,aa.y)));
     }
     float frame=o.shop==-2?0.:max(max(bar,solid),1.-smoothstep(rim-.5*foot,rim+.5*foot,clear));
     // Shadow the wall throws on its own glass.
     float sunny=0.;
     if(w.lit){
       vec2 back=abs(local+w.slope*deep);
       sunny=clamp(min(h.x-back.x,h.y-back.y)/max(.02,foot)+.5,0.,1.)*exposure*shade*w.sun.z;
     }
     vec3 joinery=paintwork*(daylight?indirect*.80*ambient+sunTone*sunny:vec3(.16,.19,.27)+warmth*.5);
     vec3 glass;
     float close=1.-smoothstep(.035,.055,foot);
     if(frame<1.){
       vec3 room=vec3(0.);
       if(close<1.)room=distantRoom(o);
       if(close>0.){
         vec2 centre=q-local;
         vec2 lo=street?vec2(centre.x-h.x-(o.kind==3?.2:1.9),.05):vec2(centre.x-w.bay*.5+.06,w.street+o.id.y*w.floorH+.12);
         vec2 hi=street?vec2(centre.x+h.x+(o.kind==3?.2:1.9),w.street-.2):vec2(centre.x+w.bay*.5-.06,w.street+(o.id.y+1.)*w.floorH-.16);
         if(great(o)){lo.x=-w.margin-.1;hi.x=w.bays*w.bay+w.margin+.1;}
         lo.x=min(lo.x,centre.x-h.x-.05);hi.x=max(hi.x,centre.x+h.x+.05);
         Hole seen=o;seen.d=local;
         paneSun=street?sunny:0.;
         room=mix(room,wallRoom(w,q,lo,hi,street?5.5:4.4,seen),close);
       }
       float fresnel=glint(w);
       vec3 sky=paneSky(w,max(0.,q.y+w.lift),world,n,toEye,o.id);
       float mirrored=o.shop==-2?0.:daylight?dayMirror(polished)+.75*fresnel:fresnel*.9+.05;
       glass=mix(room*vec3(.90,.95,.94),sky,daylight?duskPane(min(1.,mirrored)):min(1.,mirrored));
       if(daylight)glass+=vec3(1.,.86,.62)*sunLight*pow(max(0.,dot(reflect(-toEye,n),sunVector)),420.)*3.*exposure;
     }else glass=joinery;
     glazed=mix(glass,joinery,frame);
     selfLit*=1.-frame;lampLit*=1.-frame;
   }
   selfLit*=shown*inside;lampLit*=shown*inside;
   c0=mix(c0,mix(jamb,glazed,shown),inside);
 }
 #ifdef SNOW
 if(flank==0.)c0=snowLedge(c0,max(s.snow*fine,1.-smoothstep(.15-foot,.15+foot,w.size.y-p.y)),w.sun.z*exposure,world);
 #endif
 // In summer some cafes and restaurants put an awning out, and fewer shops. The canvas is a
 // slope, so solve for where the view ray meets it.
 if(w.street>0.&&w.p.y<w.street+1.4&&rooms.x==2.&&wallShops>=0.&&!(${has("arcade")})&&!polished&&w.eye.z>.05){
   const float reachOut=1.15,fallOff=.62;
   float hang=w.street-.84,t=(hang-w.p.y)/(slip.y+fallOff);
   vec2 q=w.p+slip*t;
   bool flap=!(t>0.&&t<reachOut);
   if(flap)q=w.p+slip*reachOut;
   vec3 cover2=awning(w,q.x);
   float pick=cover2.x,x=cover2.y,wide=cover2.z;
   float lowest=hang-fallOff*reachOut;
   bool there=pick>=0.;
   // Edges are filtered: the cloth is the strongest contrast in the street.
   float cut=clamp((wide-abs(x))/w.px.x+.5,0.,1.),scallop=lowest-.20-.035*abs(sin(q.x*9.4));
   if(flap){there=there&&q.y<lowest+.01;cut*=clamp((q.y-scallop)/w.px.y+.5,0.,1.);}
   else cut*=clamp((hang-w.p.y)/w.px.y,0.,1.);
   if(there&&cut>0.){
     vec3 cloth=pick<.35?vec3(.46,.16,.14):pick<.7?vec3(.14,.27,.23):vec3(.74,.70,.62);
     float stripe=clamp((.16-abs(fract(q.x/.64-.25)-.5)*.64)/w.px.x+.5,0.,1.);
     cloth=mix(cloth,vec3(.88,.85,.77),pick<.18?stripe:0.);
     // The valance hangs upright and sees less of the sky. Lengths are sewn together.
     cloth*=(flap?.76:1.)*(1.-.16*cover((fract(q.x/.96)-.5)*.96,.012,w.px.x));
     float under=!flap&&slip.y<-fallOff?1.:0.;
     float sunny=w.lit?exposure*max(0.,flap?w.sun.z:(w.sun.y+fallOff*w.sun.z)*.85):0.;
     vec3 lamps=vec3(.90,.52,.24)*(under>.5?1.05:.30);
     vec3 awning=cloth*(daylight?indirect*ambient*(under>.5?.62:1.)+vec3(.66,.55,.40)*sunny*(under>.5?.35:1.):vec3(.13,.17,.28)+lamps);
     #ifdef SNOW
     awning=snowLedge(awning,flap||under>.5?0.:.85,sunny,world);
     #endif
     c0=mix(c0,awning,cut);
   }else if(w.lit&&street){
     // Its shadow on the shop below.
     float depth=(hang-w.p.y)/max(.05,w.slope.y+fallOff);
     if(depth>0.&&depth<reachOut){
       vec3 above=awning(w,w.p.x+w.slope.x*depth);
       if(above.x>=0.&&abs(above.y)<above.z)c0*=mix(vec3(1.),vec3(.52,.58,.70),min(1.,exposure*w.sun.z*1.5));
     }
   }
 }
 return mix(distant,c0,near);
}
#endif
`;
