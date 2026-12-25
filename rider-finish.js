import { carriageFinish } from "./domain/carriage-materials.js";
import { activity, beards, casts, hairColours, shares, skinColours } from "./domain/commuters.js";
import { clothKind as kind, coachFinish } from "./domain/vehicle-finishes.js";
import { faceDepthOrigin, headFinish } from "./domain/head-parts.js";
import { driverSlot } from "./domain/coach.js";
import { signShader } from "./presentation/vehicle-signs.js";
import { castCount, portraitFragment } from "./portrait.js";

// The casting sums of commuters.js, once more for the shader.
const sum = (name) => {
  const [times, plus, limits] = shares[name];
  return `int ${name}Of(float slot){
   float n=mod(slot*${times}.+${plus}.,101.);
   return ${limits.map((limit) => `int(step(${limit}.,n))`).join("+")};
 }`;
};
const order = casts.flat();
const palette = (name, colours) => `const vec3 ${name}[${colours.length}]=vec3[${colours.length}](${colours.map((hex) =>
  `vec3(${[1, 3, 5].map((i) => ((parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2).toFixed(4))})`)});`;
const castingGLSL = `
 ${sum("group")}
 ${sum("pursuit")}
 const int castOrder[${order.length}]=int[${order.length}](${order});
 const ivec2 castRange[4]=ivec2[4](${casts.map((c, i) => `ivec2(${casts.slice(0, i).flat().length},${c.length})`)});
 ${palette("castHair", hairColours)}
 ${palette("castSkin", skinColours)}
 int faceOf(float slot,float vehicle){
   ivec2 range=castRange[groupOf(slot)];
   return castOrder[range.x+int(mod(slot*3.+floor(vehicle*97.),float(range.y)))];
 }`;

// The people in a cabin: who they are, how they move and what they wear.
// seated-passenger.js shapes them and packs a seat number, a garment and the
// rested coordinates of a face into the vertices.
const sign = signShader();
const rider = `(coat.a==${coachFinish.passenger}.||coat.a==${carriageFinish.passenger}.)`;
const number = (v) => v.toFixed(4);
// Stands in for the height of the rested head where a cap is drawn as hair.
const capless = "(-20.)";

// How lightly a rider is dressed: 0 in a coat, 1 in long sleeves without hat,
// scarf or gloves, 2 in a T-shirt. The figures are built for winter and the
// train has light traced for them, so summer changes them here.
const lightness = `
 float lightly(float seed){
   float cold=chill+.3*(fract(seed*17.3)-.5);
   return step(cold,.6)+step(cold,.3);
 }
 // The garment without the mark of a sleeve.
 float wearOf(float v){float w=floor(v);return w>=${kind.sleeve}.?w-${kind.sleeve}.:w;}`;

// Where each seat is, for the joints of whoever sits in it. Slots run across
// a row and then along the vehicle.
export function seatUniforms(seats, across) {
  const rows = new Float32Array(Math.ceil((seats.at(-1).slot + 1) / across) * 3), columns = new Float32Array(across);
  for (const { slot, x, y, z, facing } of seats) {
    rows.set([z, y, facing], Math.floor(slot / across) * 3);
    columns[slot % across] = x;
  }
  return {
    defines: { SEAT_ROWS: rows.length / 3, SEATS_ACROSS: across },
    uniforms: { seatRows: { value: rows }, seatColumns: { value: columns } },
  };
}

export const riderVaryings = `
 #if defined(CABIN) || defined(CARRIAGE)
 uniform bool faceReady;
 uniform vec3 seatRows[SEAT_ROWS];
 uniform float seatColumns[SEATS_ACROSS];
 uniform float chill;
 ${lightness}
 // Face, eyelids, what they are doing and a number of their own.
 flat varying vec4 person;
 flat varying vec3 mane;
 varying vec3 restHead;
 ${castingGLSL}
 #endif`;

export const riderMotion = `
 #if defined(CABIN) || defined(CARRIAGE)
 #ifdef CABIN
 float journey=motion.y;
 #else
 float journey=${sign.active}?0.:.328;
 #endif
 bool head=coat.a>=${headFinish.skin}.&&coat.a<=${headFinish.ear}.;
 restHead=vec3(fract(uv.x)-.5,uv.y,coat.a-${faceDepthOrigin});
 person=vec4(0.);mane=vec3(0.);
 if(coat.a==${headFinish.fallback}.&&faceReady){gl_Position=vec4(0.,0.,2.,1.);return;}
 #ifdef CABIN
 if((head&&floor(uv.x)==${driverSlot}.)||coat.a==${coachFinish.hand}.){
   float seed=fract(${driverSlot}.*.618034+journey);
   person=vec4(floor(seed*${castCount}.),1.-smoothstep(.004,.023,abs(fract(waveTime*(.217+.093*seed)+seed*31.7)-.5)),${activity.rest}.,seed);
   if(head){
     vec2 neck=DRIVER_PIVOT;
     float turn=.049*sin(waveTime*.87+seed*51.)+.104*pow(max(0.,sin(waveTime*.54+seed*7.)),18.);
     mat2 rot=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
     p.xz=neck+rot*(p.xz-neck);
     nn.xz=rot*nn.xz;
   }
 }else
 #endif
 if(head||${rider}){
   float slot=floor(uv.x),seed=fract(slot*.618034+journey),wear=wearOf(uv.y);
   #ifdef CABIN
   if(seed<.14){gl_Position=vec4(0.,0.,2.,1.);return;}
   #else
   if(!${sign.active}&&seed<.41){gl_Position=vec4(0.,0.,2.,1.);return;}
   #endif
   vec3 row=seatRows[int(slot/float(SEATS_ACROSS))];
   vec3 hip=vec3(seatColumns[int(mod(slot,float(SEATS_ACROSS)))],row.y,row.x);
   float high=max(0.,p.y-hip.y),t=waveTime,own=seed*43.;
   int pursuit=pursuitOf(slot);
   bool asleep=pursuit==${activity.doze},reading=pursuit==${activity.phone}||pursuit==${activity.book};
   float blink=1.-smoothstep(.004,.023,abs(fract(t*(.217+.093*seed)+own)-.5));
   person=vec4(float(faceOf(slot,journey)),asleep?1.:max(blink,reading?.42:0.),float(pursuit),seed);
   // Ribs widen and shoulders rise with every breath, slower in sleep.
   float breath=sin(t*(asleep?1.05:1.35+.35*seed)+own),chest=smoothstep(.1,.42,high);
   if(!head&&wear<4.)p.xz+=nn.xz*.0032*breath*chest*(1.-smoothstep(.5,.6,high));
   p.y+=.003*breath*chest;
   // Loose at the waist: the body gives when the vehicle brakes or turns and
   // never sits quite still.
   vec2 give=vec2(.007*sin(t*.37+own),.006*cos(t*.29+own*2.));
   if(${sign.active})give+=sway*.17;
   p.xz+=give*high*(.35+.65*high);
   if(!head&&lightly(seed)>0.){
     float along=fract(uv.y);
     if(wear<4.){
       // One layer instead of a coat, and a collar that lies flat.
       p.xz-=nn.xz*.011*smoothstep(0.,.1,high)*(1.-smoothstep(.54,.57,high));
       p.y-=.6*max(0.,high-.6);
     }else if(wear==${kind.knit}.){
       if(high>.68){
         if(along<.06){gl_Position=vec4(0.,0.,2.,1.);return;}
         // A cap becomes the hair it hid.
         p-=nn*.007;restHead.y=${capless};
       }else if(high>.5&&along>.095&&along<.205){
         // The scarf gives way to the slope from the neck to the shoulders.
         vec2 neck=hip.xz+vec2(0.,.02*row.z);
         p.xz=neck+(p.xz-neck)*mix(.92,.62,smoothstep(.1,.15,along));
       }
     }
   }
   // Hats and headphones go with the head.
   if(head||(high>.68&&(wear==${kind.knit}.||wear==${kind.plastic}.))){
     float glance=smoothstep(.55,.85,sin(t*(.21+.1*seed)+own))-smoothstep(.62,.9,sin(t*(.17+.08*seed)+own*1.7));
     float yaw=asleep?0.:(reading?.11:.3)*glance+.02*sin(t*.53+own);
     // A dozing head sinks and comes back up with a start.
     float drowse=fract(t*.041+seed),nod=asleep?.17*smoothstep(0.,.8,drowse)*(1.-smoothstep(.9,.93,drowse)):.03*sin(t*.31+own)-(reading?.12*max(0.,glance):0.);
     vec3 q=p-hip-vec3(0.,.651,.02*row.z);
     mat2 rot=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
     q.xz=rot*q.xz;nn.xz=rot*nn.xz;
     vec2 tip=vec2(0.,row.z*nod)+1.6*give;
     p=hip+vec3(0.,.651,.02*row.z)+q+vec3(tip*q.y,-dot(tip,q.xz)).xzy;
   }
 }
 #endif`;

// Skin and hair belong to the portrait, so face, neck and hands agree.
export const riderDye = `
 if(head||finish==${coachFinish.hand}.||${rider}){
   int cast_=int(person.x);
   vec3 bare=castSkin[cast_];
   mane=castHair[cast_];
   if(finish==${headFinish.skin}.||finish==${headFinish.ear}.)tint=bare;
   if(finish==${headFinish.hair}.)tint=mane;
   #ifdef CABIN
   if(finish==${coachFinish.hand}.)tint=bare*vec3(.9,.86,.83);
   #endif
   if(${rider}){
     float wear=wearOf(uv.y),light=lightly(person.w);
     if(wear==${kind.skin}.)tint=bare*vec3(.9,.86,.83);
     // The next vehicle carries other coats.
     if(wear<4.&&fract(journey*5.3+person.w*7.)>.5)tint=mix(tint.brg,tint.ggg,.25);
     // Summer cloth is paler, and wool on the head, neck and hands was only
     // there for the cold.
     if(wear<4.&&light>1.){
       float shirt=fract(person.w*29.);
       tint=mix(tint,shirt<.28?vec3(.6,.59,.55):shirt<.44?vec3(.3,.42,.58):shirt<.57?vec3(.5,.19,.17):shirt<.69?vec3(.22,.31,.2):
         shirt<.8?vec3(.58,.4,.12):vec3(.06,.085,.15),.85);
     }
     if(wear==${kind.knit}.&&light>0.)tint=p.y-seatRows[int(floor(uv.x)/float(SEATS_ACROSS))].y>.68?mane:bare*vec3(.9,.86,.83);
   }
 }`;

export const riderDeclare = `
 flat varying vec4 person;
 flat varying vec3 mane;
 varying vec3 restHead;
 ${portraitFragment}
 uniform sampler2D fabricSheet;
 uniform bool fabricReady;
 uniform float waveTime,chill;
 ${lightness}
 ${palette("castSkin", skinColours)}
 const float beards[${beards.length}]=float[${beards.length}](${beards.map(number)});
 // The portrait on the front of the head and the same skin all round it, with
 // the hairline, sideburns and beard that a photograph from the front lacks.
 vec3 visage(vec3 skin){
   vec3 q=restHead;
   float x=abs(q.x),angle=degrees(atan(x,q.z-.022)),fine=fwidth(q.y);
   vec3 c=skin;
   if(faceReady){
     vec3 neutral=pow(skin,vec3(1./2.2));
     c*=pow(clamp(complexion(q,neutral,person.xy)/neutral,vec3(.07),vec3(1.6)),vec3(2.));
   }
   // Sockets, the sides of the nose and the line of the mouth see less of the
   // lamps. Written out, because the relief of the street figures would be the
   // seventeenth texture of a cabin in snow.
   vec2 socket=vec2((x-.024)*48.,(q.y-1.669)*95.),wing=vec2((x-.017)*150.,(q.y-1.634)*70.),mouth=vec2(x*38.,(q.y-1.6035)*330.),lip=vec2(x*50.,(q.y-1.589)*140.);
   float shut=(.42*exp(-dot(socket,socket))+.3*exp(-dot(wing,wing))+.25*exp(-dot(mouth,mouth))+.2*exp(-dot(lip,lip)))*smoothstep(.05,.08,q.z);
   c*=1.-shut*vec3(.85,1.,1.05);
   vec2 cheek=vec2((x-.05)*27.,(q.y-1.632)*30.);
   c*=1.-vec3(0.,.08,.07)*exp(-dot(cheek,cheek));
   // The hair springs a little higher over the temples than in the middle.
   float line=mix(1.726+.007*smoothstep(12.,32.,angle),1.7,smoothstep(42.,62.,angle));
   line=mix(line,1.648,smoothstep(66.,79.,angle));
   line=mix(line,1.6,smoothstep(97.,116.,angle));
   float stray=(.0026*sin(angle*2.9+3.*sin(angle*1.1))+.0018*sin(angle*8.3))*(1.-smoothstep(.0012,.004,fine));
   // Strand by strand over almost two centimetres, below the tips of the locks.
   float cover=smoothstep(line-.012,line+.006+fine,q.y+2.2*stray);
   // They keep the light of the cabin off the top of the forehead.
   c*=1.-.24*smoothstep(line-.03,line-.006,q.y)*smoothstep(.0,.05,q.z);
   float grain=.87+.1*sin(angle*3.7+2.*sin(angle*1.3))*(1.-smoothstep(.0008,.003,fine));
   float beard=beards[int(person.x)]*smoothstep(47.,60.,angle)*(1.-smoothstep(94.,106.,angle))
     *(1.-smoothstep(-.012,.012,q.y+stray-mix(1.606,1.652,smoothstep(50.,86.,angle))))*smoothstep(1.553,1.572,q.y);
   // Cheeks and temples turn away from the lamps above.
   c*=1.-.24*smoothstep(38.,84.,angle)*(1.-.5*smoothstep(1.66,1.7,q.y));
   c=mix(c,mix(skin*.6,mane,.55),.7*beard);
   c=mix(c,mane*grain,cover);
   // Below the jaw the light of the cabin does not reach.
   return c*mix(.62,1.,smoothstep(1.54,1.58,q.y));
 }
 // Eyes keep their contrast and a catch light, also through tinted glass.
 vec3 gaze(vec3 c){
   float x=abs(restHead.x),y=restHead.y;
   float eye=(1.-smoothstep(.003,.01,abs(y-1.665)))*(1.-smoothstep(.008,.018,abs(x-.032)))*smoothstep(.06,.099,restHead.z)*(1.-person.y);
   vec2 shine=vec2(x-.0305,y-1.667);
   return c*(1.-.25*eye)+vec3(.4,.46,.55)*eye*(1.-smoothstep(.0005,.0018+fwidth(y)*.44,length(shine)));
 }
 // Locks fall from the crown all round the head, whichever way it faces. Each
 // frequency fades as its period drops below two pixels.
 vec3 strands(vec3 c,vec3 q){
   float a=atan(q.x,q.z),wide=length(fwidth(q.xz))/max(.04,length(q.xz));
   // It is combed over from a parting on one side, more so over the forehead,
   // and lies darker at the parting, at the roots and between the locks.
   float comb=person.w*13.-floor(person.w*13.)>.5?1.:-1.,ahead=smoothstep(-.3,.5,q.z);
   float part=abs(a*comb-.62+.1*sin(q.y*19.))*length(q.xz);
   float shade=1.-.5*ahead*smoothstep(.2,.45,q.y)*(1.-smoothstep(.01,.06+wide*.05,part));
   shade*=mix(.84,1.,smoothstep(.05,.35,mapUV.y));
   a+=comb*ahead*1.5*q.y;
   float phase=31.*a+1.6*sin(7.*a+local.y*23.)+.8*sin(17.*a);
   float locks=sin(phase)*(1.-smoothstep(.9,3.2,38.*wide));
   float fibre=sin(173.*a+2.*sin(phase))*(1.-smoothstep(.9,3.2,190.*wide));
   float satin=pow(1.-abs(q.y-.42),9.);
   float mass=sin(9.*a+2.1*sin(4.*a+person.w*40.))*(1.-smoothstep(.9,3.2,12.*wide));
   return shade*(c*(.8+.1*mass+.13*locks+.13*fibre+.22*max(0.,q.y))+(c*.5+.004)*satin*(1.+.44*locks+.57*fibre));
 }
 float wearing(){return wearOf(mapUV.y);}
 vec3 garment(vec3 dye,vec3 m){
   float wear=wearing(),px=length(fwidth(local));
   vec2 q=vec2(fract(mapUV.x),fract(mapUV.y));
   float light=lightly(person.w);
   if(wear==${kind.knit}.&&light>0.)return dye;
   if(wear<4.&&light>0.){
     // A shirt: soft creases across the belly and at the elbow. The sleeve of
     // a T-shirt ends above it.
     bool sleeve=mapUV.y>=${kind.sleeve}.;
     float hem=.3,edge=fwidth(q.y);
     float crease=sin(q.y*(sleeve?46.:31.)+5.*sin(q.x*(sleeve?9.:7.)+person.w*30.))*(1.-smoothstep(.1,.35,edge*4.));
     dye*=(1.+.07*crease)*(.8+.2*smoothstep(-.8,.6,m.y));
     if(sleeve&&light>1.){
       vec3 arm=castSkin[int(person.x)]*vec3(.9,.86,.83)*(.8+.2*smoothstep(-.8,.6,m.y));
       dye=mix(dye*(1.-.3*smoothstep(hem-.03,hem,q.y)),arm*mix(.7,1.,smoothstep(hem,hem+.06,q.y)),smoothstep(hem-edge,hem+edge,q.y));
     }
     return dye;
   }
   if(wear<4.){
     // Down, nylon, fleece or wool from the outerwear photographs.
     if(fabricReady){
       vec2 panel=vec2(mod(wear,2.),floor(wear*.5));
       float weave=texture(fabricSheet,.5*(panel+clamp(vec2(q.x,q.y),.02,.98)),.5).r-(wear==2.?.491:wear==3.?.437:.399);
       dye=dye*(1.+(wear==3.?1.7:2.1)*weave)+max(0.,weave)*(wear<2.?.07:.015);
     }
     return dye*(.8+.2*smoothstep(-.8,.6,m.y));
   }
   if(wear==${kind.trousers}.){
     float bunch=exp(-pow((q.y-.62)*7.,2.))+.6*smoothstep(.8,1.,q.y);
     float twill=sin((local.x+local.y+local.z)*2600.)*(1.-smoothstep(.0004,.0014,px));
     return dye*(1.+.12*bunch*sin(q.y*70.+9.*sin(q.x*17.))+.12*twill)*(.62+.38*smoothstep(-1.,.5,m.y));
   }
   if(wear==${kind.knit}.){
     // Ribs run up a hat and round a scarf.
     float a=atan(m.x,m.z),fold=q.y>.65?1.6:1.;
     float rib=cos(a*24.*fold)*(1.-smoothstep(.25,1.4,length(fwidth(m.xz))*24.)),stitch=sin(local.y*820.+cos(a*24.*fold)*1.5)*(1.-smoothstep(.0012,.004,px));
     return dye*(.9+.16*rib+.12*stitch)*(q.y>.65?1.08:1.);
   }
   if(wear==${kind.bag}.){
     vec2 e=min(q,1.-q);
     float web=sin(local.x*1900.)*sin((local.y+local.z)*1900.)*(1.-smoothstep(.0005,.0016,px));
     float zip=1.-smoothstep(.008,.014+fwidth(q.y),abs(q.y-.74));
     float strap_=1.-smoothstep(.05,.055+fwidth(q.x),abs(abs(q.x-.5)-.24));
     return dye*(1.+.15*web)*(1.-.35*strap_)*mix(.7,1.,smoothstep(0.,.05,min(e.x,e.y)))+zip*.05;
   }
   if(wear==${kind.book}.){
     vec2 e=min(q,1.-q);
     float fade=1.-smoothstep(.3,.9,fwidth(q.y*21.)),line=step(.42,fract(q.y*21.))*step(.09,e.x)*step(.08,e.y)*step(q.x,.91-.25*step(.93,fract(floor(q.y*21.)*.377)));
     return dye*(1.-.5*mix(.45*step(.09,e.x)*step(.08,e.y),line,fade))*mix(.72,1.,smoothstep(0.,.2,e.x));
   }
   if(wear==${kind.skin}.){
     // The back of a hand: fingers from halfway, knuckles ahead of them. A
     // neck stops short of that and darkens towards the jaw.
     dye*=1.-.36*smoothstep(.1,.36,q.y)*step(q.y,.41);
     float lane=abs(fract(q.x*8.)-.5),finger=smoothstep(.5,.62,q.y);
     return dye*(1.-.4*finger*smoothstep(.36,.5,lane)*(1.-smoothstep(.25,.8,fwidth(q.x*8.))))*(1.-vec3(0.,.1,.09)*exp(-pow((q.y-.5)*9.,2.)));
   }
   if(wear==${kind.boot}.)return dye*(m.y<-.3?.4:1.)+.03*smoothstep(.4,1.,m.y);
   return dye;
 }
 // A lit phone: a bar, a few messages or a picture feed, moving now and then.
 vec3 handset(){
   vec2 q=vec2(fract(mapUV.x),fract(mapUV.y));
   float scroll=q.y*7.-floor(waveTime*.31+person.w*20.)-smoothstep(0.,.12,fract(waveTime*.31+person.w*20.));
   vec2 id=vec2(floor(scroll),person.w*31.),f=vec2(q.x,fract(scroll));
   vec3 pick_=hash3(id);
   float mine=step(.5,pick_.x),long_=.35+.45*pick_.y;
   float bubble=step(.12,f.y)*step(f.y,.86)*(mine>.5?step(1.-long_,f.x)*step(f.x,.94):step(.06,f.x)*step(f.x,long_));
   vec3 c=mix(vec3(.55,.6,.66),mix(vec3(.9),vec3(.1,.42,.75),mine),bubble);
   if(person.w>.6)c=mix(vec3(.08,.09,.11),mix(vec3(pick_.x),pick_,.35)*vec3(.62,.58,.55)+.1,step(.04,f.y)*step(.06,f.x)*step(f.x,.94));
   c=mix(c,vec3(.12,.22,.34),step(.9,q.y));
   return c*(daylight?.62:.8)*step(max(abs(q.x-.5)*2.,abs(q.y-.5)*2.),.95);
 }`;

// Applied to \`albedo\` before a cabin is lit.
export const riderSurface = `
 vec3 worn=vec3(dot(n,cabinX),n.y,dot(n,cabinZ));
 bool dressed=finish==RIDER;
 if(dressed)albedo=garment(albedo,worn);
 if(finish==${headFinish.skin}.)albedo=visage(albedo);
 if(finish==${headFinish.hair}.&&mapUV.y<.2){
   // The tips end lock by lock instead of along one cut.
   float turn=atan(worn.x,worn.z);
   if(mapUV.y<.1+.015*sin(turn*7.+person.w*50.)+.02*sin(turn*23.)+.035*sin(turn*61.+2.*sin(turn*9.))+.035*sin(turn*190.)*(1.-smoothstep(.004,.016,fwidth(turn))))discard;
 }
 if(finish==${headFinish.ear}.){
   // From the rim over the furrow and the second ridge into the bowl.
   float in_=mapUV.y;
   albedo*=1.-vec3(.5,.62,.64)*(.55*exp(-pow((in_-.5)*9.,2.))+smoothstep(.72,1.,in_));
 }`;

// And after it, for whatever shines by itself or in strands.
export const riderShine = `
 if(finish==${headFinish.hair}.||(dressed&&wearing()==${kind.knit}.&&lightly(person.w)>0.&&restHead.y<.5*${capless}))c=strands(c,worn);
 if(finish==${headFinish.skin}.&&faceReady)c=gaze(c);
 if(dressed&&wearing()==${kind.phone}.)c=handset();`;

export const riderDefines = (rail) => ({ RIDER: number(rail ? carriageFinish.passenger : coachFinish.passenger) });
