import { headParts as parts } from "./domain/head-parts.js";
import { hipHeight, kneeHeight, ankleHeight, shoulderTwist, weightShift } from "./domain/pedestrian-rig.js";
import { castCount, portraitProfile, portraitVertex, portraitFragment } from "./portrait.js";

// Compile joint membership from the same parts that build the mesh.
const joints = (list) =>
  [...new Set(list.map((part) => part.joint))]
    .map((joint) => `kind==${joint}.`).join("||");
const is = (name) => `kind==${parts[name].joint}.`;
const hide = "{gl_Position=vec4(2.,2.,2.,1.);return;}";

const headPaint = `
   if(face){
     float y=position.y;
     float shape=fract(13.45*gait.w+7.82*gait.z);
     if(${is("glasses")}){
       if(dice.w>.27+.3*age)${hide}
       pigment=mix(vec3(.06,.05,.045),vec3(.3,.25,.18),step(.7,style));
     }
     float jaw=smoothstep(1.528,1.569,y)*(1.-smoothstep(1.58,1.657,y));
     p.x*=1.+jaw*((shape-.5)*.12-.075*woman+.03);
     if(${is("scalp")}){
       p.x*=1.+(1.-smoothstep(1.52,1.57,y))*(.05-.2*woman);
       shade=.76+.24*smoothstep(1.51,1.585,y);
       // The skull stays inside every haircut above a soft hairline.
       float line=mix(1.6,bald?1.68:1.735,smoothstep(-.05,.1,position.z));
       float top=smoothstep(line,line+.022,y)*(bald?1.-smoothstep(1.69,1.71,y):1.);
       p.xz*=1.-(bald?0.:.14*smoothstep(1.742,1.77,y));
       p.y-=bald?0.:.012*smoothstep(1.74,1.77,y);
       mane=hat?wool*.5:hair*.9;
       pigment=mix(skin,mane,top);
       // Height of the haircut's edge, for a hairline drawn per pixel.
       garment.y=hat?.01:woman>.5?(cut>.7?-.019:.004):cut<.28?traits.y-.012:traits.y+.013*fract(cut*5.3);
       garment.z=bald?1.:0.;
       // A softer brow and chin than the facets of the skull.
       n=normalize(n+.75*smoothstep(1.55,1.6,y)*normalize(vec3(p.x,(y-1.655)*.5,p.z-.012)));
     }
     if(${is("shadow")})pigment=mix(vec3(.051,.041,.039),skin,y<1.64?.4:.0);
     if(${is("brow")})pigment=hair*.65;
     if(${is("lip")})pigment=skin*vec3(.89,.625,.66);
     if(${is("innerEar")})pigment=skin*vec3(.8,.62,.6);
     if(${is("eye")})pigment=skin*.54+vec3(.224,.219,.205);
     if((${is("ear")})&&abs(position.x)>.081&&hat)p.x*=.9;
     float root=1.-smoothstep(1.70,1.775,y);
     float front=smoothstep(.02,.095,position.z);
     float crown=smoothstep(1.66,1.795,y);
     if(${is("hair")}){
       pigment=hair;
       shade=(.62+.38*smoothstep(1.6,1.73,y))*(.6+.4*smoothstep(.08,.26,joint.y));
       if(hat){
         mane=wool;
         // Wool above the turned cuff, hair below it.
         pigment=mix(hair,wool,step(1.692,y));
         if(y>1.692)garment.x=16.;
         p.y+=.03*crown*crown-.062*front*root;
         // Tuck the wool behind its cuff.
         if(y>1.692)p.y=max(p.y,1.712);
         p.xz*=1.+.075*smoothstep(1.69,1.71,y)*(1.-.4*crown);
       }else if(bald){
         float bare=smoothstep(1.695,1.73,y);
         p.xz*=1.-.14*bare;p.y-=.03*bare;
         p.x*=.975;
       }else if(woman>.5){
         // A side parting, with a fringe on some.
         float fringe=step(.7,cut)*front*root;
         p.y-=.042*fringe;
         p.z+=.005*fringe;
         p.y+=.012*crown*(1.+tied*.4);
         p.xz*=1.+.03*(1.-tied)*smoothstep(1.64,1.72,y);
         p.y-=.007*exp(-pow((position.x-.026)*70.,2.))*crown*(1.-step(.7,cut));
       }else{
         // Clipped sides under a longer top, swept to one side.
         float sweep=fract(cut*5.3);
         if(cut<.28){p.xz*=.972;p.y-=.016*crown;sweep=0.;}
         p.x*=1.-.025*(1.-smoothstep(1.68,1.735,y));
         p.y+=crown*(.004+.021*sweep);
         p.y+=front*root*(traits.y*.9+.004*sin(position.x*52.+cut*40.));
         p.z+=front*.014*sweep*smoothstep(1.735,1.77,y);
         p.x+=.014*crown*(cut-.5);
         p.y+=.012*crown*position.x*9.*(sweep-.4);
       }
       // The forehead leans back. Keep a raised hairline on the skin.
       if(!hat)p.z-=front*root*max(0.,p.y-y)*1.05;
     }
     if(${is("locks")}){
       if(woman<.5||tied>.5)${hide}
       pigment=hair;
       float loose=1.-smoothstep(1.47,1.7,y);
       shade=.55+.45*smoothstep(-.02,.05,abs(position.x)-.03+loose*.06);
       // From a bob at the jaw to hair that rests on the shoulders.
       p.y+=loose*(.075-.15*cut);
       p.xz*=1.+.05*loose*sin(cut*31.);
       p.z-=.012*loose;
       p.x+=.012*loose*sin(shoes.w*2.+7.*gait.w)*gait.y;
     }
     if(${is("cuff")}){
       if(!hat)${hide}
       pigment=wool*.86;
       p.y+=.017;p.xz*=1.012;
     }
     if(${is("tail")}){
       if(hat?dice.w<.45:(woman<.5||tied<.5))${hide}
       vec3 q=position-vec3(0.,1.62,-.122);
       pigment=hair;
       if(hat){
         pigment=wool*1.2+.04;garment.x=31.;
         q.z-=.034*smoothstep(1.68,1.738,y);
         p=vec3(q.x*1.05,1.845+q.y*.3,.012+q.z*1.05);
       }else if(cut<.45)p=vec3(q.x*1.15,1.715+(q.y-.02)*.3,-.098+q.z*1.1);
       else{
         p.x+=.02*sin(gait.x)*gait.y*(1.73-y)*4.;
         p.z-=.01;
       }
     }
   }
`;

// Garment accessories share the jacket's rest coordinates, with +Z forward.
// Unused pieces are clipped, keeping all outfits in one batch.
const wardrobePaint = `
  if(kind==3.||(kind>=20.&&kind<=34.)){
    vec3 webbing=vec3(.113,.121,.136),brass=vec3(.594,.526,.381);
    float dye=fract(gait.z*41.7+gait.w*21.3);
    vec3 canvas=dye<.33?vec3(.24,.155,.091):
      dye<.67?vec3(.103,.146,.175):vec3(.157,.17,.138);
    bool visible=true;
    if(kind==3.||kind==20.||kind==21.||(kind>=27.&&kind<=30.)){
      visible=carrying;
      pigment=kind==3.?canvas:kind==20.?mix(webbing,canvas,.35):kind==21.?webbing*.48:
        kind==27.?canvas*1.14:kind==28.?webbing*.61:
        kind==30.?mix(brass,vec3(.75,.73,.695),step(.51,dye)):brass;
      if(kind==20.)p.xz*=puff(p.y,padding);
      if(position.z<-.1)p.z-=.02*(padding-1.)*10.+(hood?.026*smoothstep(1.17,1.41,p.y):0.);
    }
    if(kind==33.||kind==34.){
      visible=!carrying&&!seated&&dice2.x>(woman>.5?.5:.82);
      pigment=(dye<.5?vec3(.15,.085,.05):vec3(.075,.07,.074))*(kind==34.?.75:1.);
      p.xz*=kind==34.?puff(p.y,padding)*1.02:1.;
      if(kind==33.){p.x-=.04*(build.z-.9);p.z+=.03*cos(gait.x)*gait.y;}
    }
    if(kind==22.||kind==32.){
      visible=kind==22.?top<.5:overcoat&&!fabricReady;
      pigment=kind==32.?mix(webbing,brass,.21):jacket*.72;
    }
    if(kind==23.||kind==24.||kind==26.){
      visible=hood;
      pigment=kind==26.?jacket*.93:kind==24.?brass:mix(jacket,webbing,.67);
      if(kind==26.)shade=.6+.4*smoothstep(1.29,1.5,p.y);
      if(kind==26.&&carrying){
        p.y+=.078*(1.-smoothstep(1.32,1.51,p.y));
        p.z*=.78;
      }
    }
    if(kind==25.){visible=overcoat;pigment=jacket*1.06;}
    if(kind==31.){visible=top<.5&&!overcoat;pigment=brass;}
    if(!visible)${hide}
  }
`;

// Opacity of a figure close to the lens. It is gone before the near plane
// can cut into a sleeve or a backpack, and whole an arm's length further out.
export const lensFade = `
 uniform float lensNear;
 float lensCoverage(vec3 foot){
   vec3 look=vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);
   float depth=dot(look,cameraPosition-foot);
   return smoothstep(.42,.72,min(depth,depth-1.75*look.y)-lensNear);
 }`;
// A figure with luggage, a pram or a dog brings no triangles of its own: its
// backpack, hood and straps take another shape on the ground beside it. Only
// the four small drums, wheels or paws, belong to these alone.
const loadPaint = `
   if(kind==35.&&!load)${hide}
   if(load&&(kind==3.||kind==21.||kind==23.||kind==24.||kind==27.||kind==28.||kind==35.||(kind==26.&&prop>1.5))){
     ground=true;garment.x=36.;
     float dye=fract(gait.z*41.7+gait.w*21.3),wheel=joint.y;
     vec3 q=(position-vec3(0.,1.21,-.165))/vec3(.147,.215,.092);
     vec3 pocket=(position-vec3(0.,1.14,-.234))/vec3(.134,.093,.054);
     vec3 drum=(position-vec3(0.,1.1,0.))/vec3(.02,.1,.1);
     float loop=(position.y-1.396)/.06,across=mod(wheel,2.)*2.-1.,rear=step(1.5,mod(wheel,4.));
     bool bar=kind==28.&&position.y>1.39;
     if(prop==1.){
       // A trolley case, upright at rest and tipped towards the hand in motion.
       float tilt=mix(.04,.64,pace),reach=mix(.93,1.12,pace);
       if(kind==21.||kind==23.||kind==24.||(kind==35.&&rear>.5&&joint.y<3.5))${hide}
       p=vec3(q.x*.19,.325+q.y*.27,q.z*.115);
       pigment=dye<.3?vec3(.07,.075,.085):dye<.5?vec3(.09,.14,.22):dye<.68?vec3(.33,.09,.1):dye<.85?vec3(.1,.24,.24):vec3(.45,.39,.29);
       if(kind==27.)pigment*=.86;
       if(kind==28.)pigment=vec3(.36,.37,.39);
       if(bar)p=vec3(position.x*1.7,mix(.56,reach,loop),.03+position.z+.17);
       if(kind==35.){p=vec3(across*.14+drum.x*.016,.045+drum.y*.045,.05+drum.z*.045);pigment=vec3(.04);}
       // Afar the spare pair draws the handle.
       if(kind==35.&&rear>.5){p=vec3(across*.07+drum.y*.012,mix(.56,reach,.5+.5*drum.x),drum.z*.012);pigment=vec3(.36);}
       mat2 tip=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt));
       p.yz=tip*p.yz;n.yz=tip*n.yz;
       p+=vec3(.27,0.,mix(-.1,-.25,pace)-reach*sin(tilt));
     }else if(prop==2.){
       if(kind==23.||kind==24.)${hide}
       vec3 lining=dye<.35?vec3(.16,.17,.19):dye<.6?vec3(.21,.27,.23):dye<.8?vec3(.42,.37,.31):vec3(.15,.2,.32);
       pigment=lining;
       if(kind==26.){
         // The canopy sits on the far half of the carrycot.
         float up=(position.y-1.239)/.287;
         p=vec3(position.x*(1.36+.35*(1.-up)),.70+up*.34,.97+(position.z+.106)*(2.1-.3*up)-.05*up);
         pigment=lining*1.2;
       }else if(bar){
         p=vec3(position.x*3.9,mix(.8,1.03,loop),mix(.46,.34,loop)+position.z+.17);
         pigment=vec3(.05);
       }else if(kind==35.&&joint.y>3.5){
         // Afar one tapering strut stands for a wheel and its share of the frame.
         float up=.5+.5*drum.x;
         p=vec3(across*mix(.25,.15,up)+drum.y*mix(.05,.02,up),.74*up,mix(mix(.5,1.1,rear),.8,up)+drum.z*mix(.09,.02,up));
         pigment=mix(vec3(.05),vec3(.36),smoothstep(.1,.35,up));
       }else if(kind==35.){
         float size=rear>.5?.09:.12;
         p=vec3(across*.25+drum.x*.02,size+drum.y*size,mix(.5,1.1,rear)+drum.z*size);
         pigment=mix(vec3(.5),vec3(.03),smoothstep(0.,.6,length(drum.yz)));
       }else if(kind==21.){
         // Two slanting struts between the axles and the carrycot.
         vec3 d=position-vec3(sign(position.x)*.121,1.298,.138);
         p=vec3(sign(position.x)*.215+d.x*.4,.4+d.y*25.,.8+d.y*25.*sign(position.x)+d.z*1.6);
         pigment=vec3(.42,.43,.45);
       }else{
         p=kind==27.?vec3(pocket.x*.19,.36+pocket.z*.075,.8-pocket.y*.25):vec3(q.x*.2,.73+(q.z>0.?.075:.13)*q.z,.8-q.y*.38);
         n=vec3(n.x,n.z,-n.y);
         if(kind==27.)pigment=vec3(.1);
       }
     }else{
       // From a terrier to a retriever.
       float size=.62+.5*fract(dye*7.3);
       vec3 fur=dye<.3?vec3(.095,.082,.072):dye<.55?vec3(.42,.27,.14):dye<.78?vec3(.23,.14,.085):vec3(.52,.42,.3);
       pigment=fur;
       vec3 neck=vec3(0.,.47,.33);
       if(kind==23.){
         if(position.x<0.)${hide}
         float t=clamp((position.y-1.349)/.119,0.,1.);
         p=mix(neck*size+vec3(.44,0.,.14),vec3(.28,.93,.16),t);
         p.x+=(position.x-mix(.051,.063,t))*.8;
         p.y+=position.z*.1-.012-.09*sin(3.14*t);
         pigment=vec3(.3,.05,.05);
       }else{
         if(kind==24.)${hide}
         if(kind==3.){
           p=vec3(q.x*.105*(1.-.12*q.y),.375+q.z*(.115-.022*q.y)+.012*q.y,-q.y*.29);
           n=vec3(n.x,n.z,-n.y);
           // A darker saddle over the back.
           pigment=mix(fur,fur*.58,smoothstep(.1,.75,n.y));
         }else if(kind==26.&&side>0.){
           // Afar the hood is the whole head: nape, brow and muzzle.
           float t=clamp((position.y-1.28)/.215,0.,1.),lift=min(1.,t*2.65);
           vec2 ring=vec2(position.x,position.z+.106)*mix(.62,mix(.62,.3,smoothstep(.4,1.,t)),lift);
           p=vec3(ring.x,mix(.38,.62,lift)-.03*max(0.,t-.4)-ring.y*lift,mix(.2,.36,lift)+max(0.,t-.38)*.33+ring.y*(1.-lift));
         }else if(kind==26.){
           float t=(position.y-1.239)/.287,z=position.z+.106;
           p=vec3(position.x*(.8-.26*t),.35+t*.25+z*.6,.15+t*.19+z*1.15);
         }else if(kind==27.){
           // The muzzle narrows and dips ahead of the brow.
           float nose=max(0.,-pocket.y);
           p=vec3(pocket.x*.075*(1.-.5*nose),.60+pocket.z*.066*(1.-.42*nose)-.03*nose,.42-pocket.y*.125);
           n=vec3(n.x,n.z,-n.y);
           pigment=mix(fur,fur*.45,smoothstep(.75,1.,nose));
         }else if(kind==21.){
           vec3 d=position-vec3(sign(position.x)*.121,1.298,.138);
           // Soft ears hang from the crown beside the cheeks.
           float tip=step(0.,-d.y);
           p=vec3(sign(position.x)*(.05+.022*tip)+d.x*.22,.615+d.y*3.3,.375+d.z*(1.5+.9*tip)+.012*tip);
           pigment=fur*.6;
         }else if(bar){
           p=vec3(position.x*.13+.045*loop*sin(shoes.w*11.),.42+.14*loop*(1.4-loop*.4),-.26-.15*loop+(position.z+.17)*1.1);
         }else if(kind==28.){
           ${hide}
         }else{
           // Diagonal pairs swing together.
           float stretch=.5-.5*drum.x;
           float step=.1*pace*sin(2.*gait.x+3.1416*abs(rear-mod(wheel,2.)));
           p=vec3(across*.062+drum.y*.026,.36*stretch,mix(.2,-.21,rear)+drum.z*mix(.026,.05,stretch)+(1.-stretch)*step);
           n=normalize(vec3(drum.y,.02,drum.z));
         }
         p=p*size+vec3(.44,0.,.14);
       }
     }
   }
`;

export const walkerVertex = `
 uniform bool faceReady,fabricReady;
 uniform float chill;
 ${lensFade}
 uniform vec4 faceCast[${castCount}];
 ${portraitProfile}
 attribute vec3 origin,axisScale,coatTint;
 attribute vec2 joint;
 attribute vec4 gait,legs,shoes,grip;
 attribute vec4 grade;
 varying vec3 cloth;
 varying vec2 shading;
 flat varying vec4 garment;flat varying vec3 bare,mane;
 flat varying vec2 identity;flat varying float waiting,eyeCoverage;
 varying vec3 pigment,wPos,N;
 void bend(inout vec3 p,inout vec3 n,float y,float a){
   float c=cos(a),s=sin(a);
   mat2 rot=mat2(c,s,-s,c);
   p.y-=y;p.yz=rot*p.yz;p.y+=y;
   n.yz=rot*n.yz;
 }
 // Padding of a garment. Thin shirts still hang from full shoulders.
 float puff(float y,float padding){
   return mix(padding,max(1.,padding),smoothstep(1.24,1.38,y));
 }
 // One rounded shoulder for the torso and the sleeve that leaves it, so
 // the light runs across the seam between the two.
 void deltoid(inout vec3 n,vec3 p,float width,float amount){
   float x=abs(p.x)/width;
   vec3 round=normalize(vec3(sign(p.x)*(x-.125),(p.y-1.345)*1.15,p.z*.8));
   n=normalize(mix(n,round,amount));
 }
 // Shortest rotation from the hanging sleeve axis to a posed bone.
 vec3 aimDown(vec3 v,vec3 axis){
   vec3 k=vec3(-axis.z,0.,axis.x);
   return v+cross(k,v)+cross(k,cross(k,v))/max(.001,1.-axis.y);
 }
 void main(){
   // Nobody fades until the camera is about to enter them. Then the entire
   // figure goes at once, rather than slicing a face at the near plane.
   eyeCoverage=lensCoverage(origin);
   vec3 p=position,n=normal;
   float kind=joint.x;
   bool face=${joints(Object.values(parts))};
   float side=face?0.:joint.y;
   cloth=position;
   // Above one the walk becomes a run.
   float pace=min(1.,gait.y),run=max(0.,gait.y-1.);
   float prop=grade.z,gaze=grade.w;
   bool load=prop>.5&&prop<3.5,ground=false,kid=axisScale.z<.8;
   // Occlusion, and the distance of hair from its roots.
   float shade=1.;
   // One portrait decides the build, age, hair and dress of the whole figure.
   vec3 jacket=mix(vec3(dot(coatTint,vec3(.3,.6,.1))),coatTint,.82)*.92;
   vec3 hair=mix(vec3(.13,.1,.072),vec3(.60,.455,.29),gait.w*gait.w);
   vec4 dice=fract(gait.z*vec4(33.33,4.79,21.79,7.61)+gait.w*vec4(3.1,17.26,8.78,17.23));
   vec4 dice2=fract(gait.z*vec4(57.1,91.7,13.9,71.3)+gait.w*vec4(29.3,5.7,43.1,11.9));
   float style=dice.x;
   float haircut=dice.y;
   ${portraitVertex}
   vec4 role=faceCast[int(id)];
   float woman=step(1.,role.w),age=fract(role.w);
   if(kid)age=0.;
   vec3 skin=role.rgb;
   // Limbs see more sun and less light than a cheek in the photograph.
   vec3 limb=skin*vec3(.92,.875,.84);bare=face?skin:limb;mane=vec3(0.);
   hair=mix(hair,vec3(.43,.42,.41),smoothstep(.55,.95,age)*.75);
   // Everyone feels the cold a little differently.
   float cold=chill+.3*(dice2.x-.5);
   float top=cold<.3?2.:cold<.62&&dice2.y<.5?1.:0.;
   if(top<.5&&cold<.62)style=mix(.28,.6,style);
   bool overcoat=top<.5&&style>.61&&!kid,hood=top<.5&&style<.48&&prop<1.5;
   bool skirt=woman>.5&&dice2.z<.26;
   float drop=overcoat?.13+.17*dice2.z:skirt&&top>.5?.27:style<.27&&top<.5&&dice2.z>.6?.1:-.012;
   float padding=top>1.5?.9:top>.5?.94:style<.27?1.07:1.;
   bool seated=shoes.z<-.18;waiting=seated&&prop<5.5?1.:0.;
   bool carrying=gait.w>=.62&&!seated&&!load;
   bool hat=haircut<mix(-.1,.36,cold);
   float cut=fract(haircut*7.31);
   bool bald=!hat&&woman<.5&&age>.45&&cut<.45;
   float tied=step(.62,fract(haircut*3.7));
   vec3 wool=dice.w<.5?mix(jacket*.7,vec3(.17,.18,.21),.4):dice.w<.75?vec3(.42,.12,.1):vec3(.5,.47,.42);
   float heft=dice.w;
   // Widths at the shoulder, waist and hip, then the belly.
   vec4 build=vec4(mix(1.03,.9,woman)+.05*heft,mix(.95,.86,woman)+.17*heft*(.4+.6*age)+(top<.5?.04:0.),
     mix(.92,.97,woman)+.11*heft,(.012+.05*heft)*age);
   float attention=seated?grip.z:0.;
   bool checking=prop==4.?abs(gaze)<.2:dice.z<(seated?.59:.17)&&!load&&prop!=5.&&run<.1&&!kid;
   bool device=kind==40.||kind==41.,arm=kind==7.||kind==9.||device;
   float idle=1.-pace;
   float stride=cos(gait.x-.22)*side*pace;
   float free=1.-abs(grip.x)*step(.1,grip.x*side);
   float stoop=(.015+.19*age*age)*(1.-abs(seated?0.:grip.x));
   float lean=(.012+.03*dice2.w)*(pace+.3)+(seated?.05+.095*grip.w:0.)+.15*run;
   garment=vec4(kind,style,top,0.);
   pigment=jacket;
   if(!face&&!arm&&!(kind>=4.&&kind<=6.)){
     p.x*=mix(mix(build.z,build.y,smoothstep(.93,1.12,p.y)),build.x,smoothstep(1.14,1.38,p.y));
     float chest=smoothstep(-.02,.1,p.z);
     p.z+=chest*(build.w*exp(-pow((p.y-1.1)*7.,2.))+.017*woman*exp(-pow((p.y-1.3)*13.,2.)));
     if(!seated&&(kind==0.||kind==22.||kind==32.))p.y-=drop*(1.-smoothstep(.87,1.19,p.y));
   }
   if(kind==0.){
     p.xz*=puff(p.y,padding);
     shade=1.-.34*abs(n.x)*smoothstep(.98,1.1,p.y)*(1.-smoothstep(1.33,1.4,p.y));
     // Down jackets bulge between their seams.
     if(top<.5&&style<.27)p.xz*=1.+.022*cos(p.y*62.);
     deltoid(n,p,build.x,smoothstep(.12,.172,abs(position.x))*smoothstep(1.24,1.35,p.y)*(1.-smoothstep(1.44,1.475,position.y)));
     // Shirts end below the throat, inside their own neckband.
     if(top>.5)p.xz*=1.-.1*smoothstep(1.45,1.478,position.y)-.12*smoothstep(1.48,1.51,position.y);
   }
   if(kind==10.){
     bool scarf=cold>.6&&dice2.y<.5;
     if(scarf){
       pigment=mix(mix(jacket*.55,vec3(.57,.48,.34),step(.74,gait.w)),vec3(.42,.38,.34),.21);
       p.xz*=1.13;p.y-=.02*dice.w;
     }else if(top<.5){
       // A stand collar, open at the throat.
       pigment=jacket*.9;
       p.y-=.012+.03*smoothstep(.03,.09,p.z);
       garment.x=0.;
     }
     shade=.7+.3*smoothstep(1.42,1.5,p.y);
     if(!scarf&&top>.5){
       // A ribbed band that dips at the throat and rolls over inside.
       float row=joint.y,knit=top>1.5?1.:1.55;
       vec2 q=normalize(vec2(p.x/build.x,p.z-.004));
       float reach=(.013-.03*row-.012*row*row)*knit;
       p.x=q.x*(.079*mix(1.,build.x,.7)+reach);
       p.z=q.y*(mix(.074,.081,step(0.,q.y))+reach)-.001;
       p.y=1.503-.037*smoothstep(-.1,1.,q.y)-knit*(row<.4?.045*(.4-row):.036*(row-.4)*(row-.4)*2.);
       n=normalize(vec3(q.x*(1.-2.*row),.35+.3*row,q.y*(1.-2.*row)));
       pigment=jacket*.93;
       shade=1.-.45*smoothstep(.4,1.,row);
     }
   }
   ${headPaint}
   // A child's head is larger for the body.
   if(face&&kid){p.xz*=1.2;p.y=1.51+(p.y-1.51)*1.2;}
   if(kind==9.){
     bool glove=cold>.72&&dice2.z>.45;
     pigment=glove?mix(vec3(.09,.085,.09),jacket*.6,step(.8,dice2.z)):limb;
     p.xz=vec2(side*.19,0.)+(p.xz-vec2(side*.19,0.))*(glove?1.1:.93);
     if(!glove)garment.x=19.5;
   }
   if(device){
     if(!checking)${hide}
     // Seat the case in the palm as the forearm drops.
     p.yz-=vec2(.031,.011);
     pigment=kind==40.?vec3(.047,.06,.076):vec3(.54,.72,.84);
   }
   ${loadPaint}
   if(!ground){
   ${wardrobePaint}
   // Carry the hem over the forward thigh without dragging the entire
   // coat along with the leading leg. The welt pockets follow the cloth.
   if(kind==0.||kind==22.||kind==32.){
     float drape=1.-smoothstep(.72,1.04,p.y);
     float reach=max(0.,.99-p.y);
     float lead=mix(-legs.z,-legs.x,smoothstep(-.095,.095,p.x));
     // Seated, the skirt of the coat lies on the lap.
     p.z*=1.+(top>.5?.25:.17+.45*max(0.,drop)+.1*run)*drape;
     p.x*=1.+(skirt?.2:.09)*drape;
     if(seated)p.z+=reach*lead*.5;
     else{
       // The panel ahead of a rising knee is pushed out and up by it, and
       // the one behind by the trailing thigh. The other hangs.
       float front=smoothstep(-.05,.07,position.z);
       float push=max(0.,lead)*front+min(0.,lead)*(1.-front);
       p.z+=reach*(lead*(.88-.26*run)+push*(.12+.3*run)+(.42+.9*run)*push*push*push);
       p.y+=reach*run*.55*push*push*front;
     }
   }
   if(kind>=4.&&kind<=6.){
     float y=position.y;
     float dye=dice2.w;
     vec3 cloths=dye<.42?mix(vec3(.075,.1,.15),vec3(.235,.32,.41),dye*2.38):
       dye<.68?vec3(.095,.098,.108):dye<.84?vec3(.17,.168,.167):vec3(.31,.265,.2);
     pigment=cloths;
     garment.w=dye<.42?0.:1.;
     // Shorts and bare legs in summer, tights under a skirt in winter.
     bool shorts=cold<.22&&dice.w<.45;
     if(skirt||shorts)garment.w=cold<.4?2.:3.;
     if(garment.w==3.)pigment=vec3(.085,.08,.09);
     float slim=garment.w>=2.?(1.-smoothstep(.55,.62,y))*.24+(skirt?.16:0.):.06*woman+.1*step(.5,dice2.y);
     vec2 angles=side>0.?legs.xy:legs.zw;
     float hem=.852-max(0.,drop);
     if(kind==4.){
       // The waist stays inside even a thin shirt.
       slim+=.2*smoothstep(.8,.88,y);
       p.x=side*(.088-.014*smoothstep(.8,.88,y))+(p.x-side*.088)*(.93+.13*heft-slim);
       p.z*=.94+.11*heft-slim;
       p.x*=mix(1.,build.z,smoothstep(.5,.85,y));
       shade=mix(.42,1.,smoothstep(-.02,.2,hem-y))*(1.-.4*max(0.,-n.x*side)*smoothstep(.3,.75,y));
     }else{
       pigment=dice.y<.35?vec3(.5,.5,.485):dice.y<.7?vec3(.06,.058,.06):vec3(.19,.115,.07);
       // Toes point slightly outward.
       p.x+=side*.15*position.z;
       if(woman>.5)p.x=side*.088+(p.x-side*.088)*.9;
       bend(p,n,${ankleHeight},side>0.?shoes.x:shoes.y);
     }
     bend(p,n,${kneeHeight},angles.y*(1.-smoothstep(.445,.57,y)));
     bend(p,n,${hipHeight},angles.x*(1.-.55*smoothstep(.9,.985,y)));
     // Walkers place their feet close to one line.
     p.x-=side*.026*pace*(1.-smoothstep(.05,.8,y));
     float hipLine=smoothstep(.15,.85,y);
     p.z+=position.x*.09*cos(gait.x)*pace*hipLine;
     p.y+=position.x*.05*sin(gait.x)*pace*hipLine;
   }else{
     if(arm){
       float thick=(kind==7.?padding*(style<.27&&top<.5?1.08:top>.5?.95:.98):1.)*(.93+.12*heft)*(1.-.08*woman);
       float sx=side*(top>.5?.176:.183)*build.x,y=position.y;
       bool tee=top>1.5&&kind==7.;
       if(tee){
         // Two rings meet at the hem: the sleeve ends and the arm begins.
         float skinRow=1.-step(1.24,y);
         y+=y>1.25&&y<1.3?-.026:y>1.19&&y<1.22?.034:0.;
         // Biceps, a narrow elbow, the belly of the forearm and the wrist.
         float limbs=.70+.10*smoothstep(1.17,1.235,y)+.115*exp(-pow((y-1.1)*17.,2.))-.09*smoothstep(1.06,.95,y)-.24*smoothstep(.95,.91,y);
         thick=mix(thick*1.02,(.9+.16*heft)*(1.-.09*woman)*limbs,skinRow);
         p.y=y;
         // The point of the elbow.
         p.z-=skinRow*.007*exp(-pow((y-1.16)*30.,2.))*step(p.z,0.);
       }
       p=vec3(sx+(p.x-side*.19)*thick,p.y,p.z*thick);
       if(kind==7.)deltoid(n,p,build.x,smoothstep(1.27,1.36,y));
       vec3 src=p,rest=n;
       float fore=kind==7.?1.-smoothstep(1.08,1.24,y):1.;
       shade=1.-.4*max(0.,-n.x*side)*(1.-.5*fore);
       // Loose swing. The elbow folds as the arm comes forward.
       float swing=.27+.17*dice2.y+.16*run;
       float back=.05*idle+.5*stride+.5;
       float raise=swing*(stride-.12)+.03*idle-stoop-lean;
       p.x+=side*clamp((1.42-y)*2.,0.,1.)*(.022+.035*(padding-.9)+.05*max(0.,build.z-.92));
       p.x-=side*.018*fore*clamp((1.16-y)*3.,0.,1.);
       bend(p,n,1.16,(-.2-.42*(1.-back)*pace-.06*idle-.95*run)*fore);
       bend(p,n,1.42,raise);
       // Hands with something to do reach a point in front of the body.
       vec4 hold=vec4(0.);
       float talk=sin(shoes.w*2.6+gait.w*50.+side)*smoothstep(-.2,.6,sin(shoes.w*.7+gait.z*60.));
       if(grip.x*side>0.)hold=vec4(abs(grip.x),grip.yzw);
       else if(prop==1.){if(side>0.)hold=vec4(1.,.27,mix(.93,.9,pace),mix(-.1,-.25,pace));}
       else if(prop==2.)hold=vec4(1.,side*.16,1.03,.34);
       else if(prop==3.){if(side>0.)hold=vec4(1.,.28,.93,.16);}
       else if(run>.1);
       else if(checking&&side>0.)hold=vec4(1.,.055,mix(1.2,1.06,attention)+.012*stride,.285);
       else if(seated)hold=vec4(1.,side*.1,1.02,.27);
       else if(checking)hold=vec4(idle,-.09,1.12,.2);
       else if(cold>.45&&top<.5&&dice2.w>.62)hold=vec4(1.,side*.15*build.z,.925,.075);
       else if(dice2.w<.3)hold=vec4(idle,-side*.075,1.17-side*.018,.2+side*.02);
       else if(dice2.w<.48)hold=vec4(idle*step(0.,side*(dice2.z-.4)),side*.11,1.13+.05*talk,.27);
       if(hold.x>0.){
         bool pocket=!load&&cold>.45&&!seated&&hold.z<1.&&hold.x>.9&&free>.9;
         if(pocket&&kind==9.)${hide}
         // Analytic two-link reach. Keep the elbow behind the hand, with a
         // small outward bend so the sleeve clears the torso and backpack.
         vec3 shoulder=vec3(sx,1.42,0.);
         vec3 axis=normalize(hold.yzw-shoulder);
         float span=min(.575,length(hold.yzw-shoulder));
         vec3 wrist=shoulder+axis*span;
         vec3 pole=vec3(side*(pocket?.7:.3),0.,-1.);
         vec3 outDir=normalize(pole-axis*dot(axis,pole));
         float along=(span*span+.26*.26-.32*.32)/max(.01,2.*span);
         vec3 elbow=shoulder+along*axis+sqrt(max(.0,.26*.26-along*along))*outDir;
         vec3 upper=normalize(elbow-shoulder),lower=normalize(wrist-elbow);
         vec3 b=kind==7.?elbow+aimDown(src-vec3(sx,1.16,0.),lower):
           wrist+aimDown(src-vec3(sx,.84,.013),lower);
         p=mix(p,mix(shoulder+aimDown(src-shoulder,upper),b,fore),hold.x);
         n=mix(n,mix(aimDown(rest,upper),aimDown(rest,lower),fore),hold.x);
       }
     }
     // Long looks to either side, held for a moment.
     float look=sin(shoes.w*.9+gait.w*21.);
     look=(.16+.42*idle)*sign(look)*smoothstep(.45,.8,abs(look));
     // Something worth a look: a tram coming in, or whoever walks up.
     look=mix(look,gaze,min(1.,abs(gaze)*8.));
     if(face){
       float pitch=(checking?.36:.03+.05*sin(shoes.w*1.35+gait.w*54.)*idle)-stoop*.7;
       bend(p,n,1.535,mix(pitch,-.13,attention));
       p.y-=.01*smoothstep(1.5,1.58,position.y);
       p.z+=.05*age*age;
     }
     float high=arm||face?1.:smoothstep(.93,1.42,position.y);
     float turn=face?(checking?-.12:look):mix(.09,-${shoulderTwist},high)*cos(gait.x)*pace;
     if(seated)turn=mix(turn,grip.y*(face?1.:.22),attention);
     mat2 rot=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
     p.xz=rot*p.xz;n.xz=rot*n.xz;
     float breath=sin(shoes.w*2.15+gait.z*37.);
     // Hips drop on the swinging side and the shoulders level them out.
     p.y+=p.x*mix(.05,-.03,high)*sin(gait.x)*pace*(face?0.:free);
     if(!face)bend(p,n,1.2,stoop*(arm?1.:smoothstep(1.06,1.4,position.y)));
     else p.z+=sin(stoop)*.33;
     // Standing weight rests on one leg, then the other.
     float weight=idle*(.06*smoothstep(-.35,.35,sin(shoes.w*.24+gait.z*61.))-.03+.005*breath);
     p.y+=idle*.004*breath*smoothstep(1.,1.4,p.y)*free;
     p.x+=weight*smoothstep(.86,1.54,p.y)*free*(seated?.3:1.);
     // The body leans from the hip. What hangs below it stays upright.
     float hang=kind==0.||kind==22.||kind==32.?smoothstep(.7,1.,p.y):1.;
     bend(p,n,${hipHeight},(lean+.012*idle*breath)*free*hang);
   }
   p.y+=shoes.z;
   p.x+=${weightShift}*sin(gait.x)*pace*smoothstep(.15,.83,position.y);
   // The IK solver plants the bottom of the sole at 18 mm in model
   // coordinates. Match the local pavement plane below the knee.
   p.y-=.018;
   }
   mat3 basis=mat3(axisScale.x,0.,-axisScale.y,0.,axisScale.z,0.,axisScale.y,0.,axisScale.x);
   wPos=basis*p+origin;
   wPos.y+=dot(grade.xy,wPos.xz-origin.xz)*(1.-smoothstep(.15,.83,p.y));
   N=basis*n;
   shading=vec2(shade,joint.y);
   gl_Position=projectionMatrix*viewMatrix*vec4(wPos,1.);
 }`;

// Colour and small relief of skin, hair and cloth, up to 52 m away.
// Grey garment photographs in a 2x2 sheet are projected from the undeformed
// body, so folds are carried by the arm when it reaches for the rail.
export const walkerSurface = `
 varying vec3 pigment,wPos,N;
 varying vec3 cloth;
 varying vec2 shading;
 flat varying vec4 garment;flat varying vec3 bare,mane;
 flat varying vec2 identity;flat varying float waiting,eyeCoverage;
 uniform sampler2D fabricSheet;
 uniform bool fabricReady;
 ${portraitFragment}
 // Tilt a normal by a height in metres.
 vec3 emboss(vec3 n,float h){
   vec3 u=dFdx(wPos),v=dFdy(wPos);
   vec3 r=cross(v,n),s=cross(n,u);
   float det=dot(u,r);
   vec3 tilt=(dFdx(h)*r+dFdy(h)*s)*sign(det)/max(abs(det),1e-9);
   // Edge-on pixels would otherwise tilt without limit and sparkle.
   return normalize(n-tilt*min(1.,.7/(length(tilt)+.001)));
 }
 // Slope of a smooth pattern coordinate across the surface. Waves drawn
 // along it keep an exact normal instead of steps between pixel pairs.
 vec3 slope(vec3 n,float f){
   vec3 u=dFdx(wPos),v=dFdy(wPos);
   vec3 r=cross(v,n),s=cross(n,u);
   float det=dot(u,r);
   return (dFdx(f)*r+dFdy(f)*s)*sign(det)/max(abs(det),1e-9);
 }
 vec3 rib(vec3 n,float f,float size,float phase){
   vec3 tilt=slope(n,f);
   float bend=min(1.,.8/(size*length(tilt)+.001));
   return normalize(n+tilt*size*bend*sin(phase));
 }
 float outerwear(bool sleeve,float style){
   float cell=garment.z>.5?2.:style<.27?0.:style<.48?1.:style<.61?2.:3.;
   vec2 panel=vec2(mod(cell,2.),floor(cell*.5));
   float h=cloth.y,x=cloth.x,u,t=(1.495-h)*1.53;
   if(sleeve){
     u=.244+.167*sin(atan(abs(x)-.19,cloth.z)+.84);
     t=(1.475-h)*1.62;
   }else if(garment.x==26.||garment.x==25.){
     u=.242+x*1.07;
     t=(1.58-h)*2.65;
   }else{
     // Only the front of a jacket has a zip.
     float rear=garment.z>.5?1.:1.-smoothstep(-.09,.035,cloth.z);
     u=mix(.5+x*2.16,.24+.83*x,rear);
     t+=.028*sin(19.*x+style*7.)*(1.-smoothstep(.92,1.24,h));
   }
   vec2 uv=.5*(panel+clamp(vec2(u,t),.019,.981));
   // A softer level leaves folds without the weave's noise.
   return texture2D(fabricSheet,uv,2.).r-(cell==2.?.491:cell==3.?.437:.399);
 }
 // Share of the pixel that the surface covers.
 float opacity=1.;
 bool flesh=false;
 // Returns the specular strength of the surface.
 float dress(inout vec3 dye,inout vec3 n,vec3 v,float range){
   float kind=garment.x,h=cloth.y,x=abs(cloth.x),relief=0.,gloss=0.;
   float focus=1.-smoothstep(14.,40.,range);
   float fres=pow(1.-clamp(dot(n,v),0.,1.),3.);
   if(kind==1.){
     if(range<34.){
       // The hairline: single hairs over skin, denser towards the crown.
       float angle=atan(cloth.x,cloth.z-.022),wide=fwidth(angle);
       float line=mix(1.606,1.729+garment.y,smoothstep(-.05,.1,cloth.z));
       float stray=.003*sin(angle*61.+4.*sin(angle*23.))*sin(angle*97.)*(1.-smoothstep(.01,.03,wide))+
         .0025*sin(angle*233.+5.*sin(angle*41.))*(1.-smoothstep(.004,.012,wide));
       float cover=smoothstep(line-.004,line+.016+fwidth(h),h+stray);
       if(garment.z>.5)cover*=1.-smoothstep(1.67,1.712,h-stray*2.);
       dye=bare;
       // Blood lies closer to the skin on the cheeks, nose and ears.
       dye*=1.-vec3(.0,.075,.07)*exp(-pow((x-.043)*32.,2.)-pow((h-1.632)*34.,2.))*step(.03,cloth.z);
       if(faceReady&&h>1.54&&cloth.z>.029)dye=complexion(cloth,dye,identity);
       dye=mix(dye,mane,cover);flesh=cover<.5;
     }else if(faceReady&&h>1.54&&cloth.z>.029)dye=complexion(cloth,dye,identity);
     return .035+.09*fres;
   }
   if(kind==0.||kind==7.||kind==25.||kind==26.){
     bool sleeve=kind==7.;
     if(garment.z>1.5&&sleeve&&h<1.238){
       dye=bare;flesh=true;
       // Shade below the hem, a darker elbow and paler inside of the arm.
       dye*=1.-.36*smoothstep(1.168,1.212,h);
       float joint=exp(-pow((h-1.16)*30.,2.));
       dye*=1.-vec3(.10,.17,.18)*joint*smoothstep(.01,-.03,cloth.z);
       dye*=1.-.11*exp(-pow((h-1.166)*95.,2.))*smoothstep(.0,.03,cloth.z)*focus;
       dye*=1.+.05*smoothstep(.0,.05,cloth.z);
       return .04+.08*fres;
     }
     bool down=garment.y<.27&&garment.z<.5;
     if(fabricReady){
       float weave=outerwear(sleeve,garment.y);
       weave*=smoothstep(.86,.92,h)*(sleeve?1.-smoothstep(1.39,1.43,h):1.);
       relief=weave*(down?.016:garment.y>.61&&garment.z<.5?.002:garment.y<.48&&garment.z<.5?.01:.006);
       dye*=1.+.75*weave*focus;
     }else if(down)relief=.004*abs(sin(h*31.4+cloth.x*cloth.x*6.));
     // Creases gather inside the elbow and above the hem.
     float bunch=sleeve?exp(-pow((h-1.16)*11.,2.))+.7*exp(-pow((h-.93)*16.,2.)):1.-smoothstep(.88,1.16,h);
     relief+=.0022*bunch*sin(h*62.+cloth.x*31.+3.*sin(cloth.z*19.+h*11.));
     if(garment.z<.5){
       if(sleeve)dye*=1.-.35*smoothstep(.918,.91,h);
       dye+=(garment.y<.48?.05:.022)*(.3+fres*2.)*vec3(.94,.97,1.);
       gloss=garment.y<.48?.16:.0;
     }else dye*=.95+.1*fres;
   }else if(kind==2.||kind==15.||kind==19.){
     // Follow the fall of the hair around the head, curving into the part.
     float angle=atan(cloth.x,cloth.z-.022);
     float flow=angle*14.+7.*sin(identity.x*3.74)*smoothstep(1.63,1.79,h)+.8*sin(13.*angle+h*23.);
     float blur=1.-smoothstep(.42,1.8,fwidth(flow));
     float locks=.5*sin(flow)+.35*sin(flow*2.7+.51)+.3*sin(4.5*flow+cos(flow*2.2));
     float fine=sin(flow*11.+4.*sin(flow*1.3))*(1.-smoothstep(.06,.3,fwidth(flow)));
     // Single hairs thin out toward the hairline and the tips.
     if(kind==2.)opacity=smoothstep(.09,.2,shading.y+.012*sin(flow*7.7)*blur);
     dye*=1.+(.13*locks*blur+.12*fine);
     n=rib(n,flow,.0011*blur,flow*2.7);
     // Two highlights shifted along the strands.
     vec3 t=normalize(vec3(0.,1.,0.)-n*n.y+vec3(.001));
     float s=dot(normalize(t+n*(.12+.12*locks)),normalize(sunVector+v));
     dye+=(dye+.03)*pow(max(0.,1.-s*s),18.)*.55;
     // The ends thin out over a finger's width, not in separate teeth.
     if(kind==15.)opacity=smoothstep(1.485,1.503+.005*sin(flow*2.7)+.003*sin(flow*7.),h+fwidth(h)*.5);
   }else if(kind==4.){
     if(garment.w==2.&&h<.565){dye=bare;flesh=true;return .04;}
     float bunch=exp(-pow((h-.5)*9.,2.))+.9*exp(-pow((h-.13)*15.,2.))+.5*smoothstep(.68,.85,h);
     relief=.003*bunch*sin(h*64.+cloth.z*(h>.3?38.:9.)+2.*sin(cloth.x*31.+h*17.))*step(garment.w,1.5);
     relief+=.0016*sin(cloth.z*22.+h*5.)*step(garment.w,1.5);
     if(garment.w<.5){
       // Denim fades on the thigh and at the seams.
       float seam=smoothstep(.006,.001,abs(cloth.z))*step(.08,x);
       dye*=.88+.3*smoothstep(-.01,.08,cloth.z)*smoothstep(.45,.62,h)*(1.-smoothstep(.72,.88,h))+.2*seam*focus;
     }
   }else if(kind==9.||kind==19.5){
     // Fingers.
     float gap=smoothstep(.82,.80,h)*(1.-smoothstep(.0,.0022,abs(abs(cloth.z-.016)-.0095))+
       1.-smoothstep(.0,.0022,abs(cloth.z-.016)))*step(x,.215);
     dye*=1.-.4*clamp(gap,0.,1.)*focus;
     return .03;
   }else if(kind==3.||kind==20.||kind==27.||kind==33.){
     float a=atan(cloth.x,cloth.z-.05);
     relief=.0006*sin(h*534.+sin(71.*a))*cos(a*115.)*.4*(1.-smoothstep(.0012,.006,fwidth(h)));
     dye*=1.+.05*sin(a*37.+h*31.);
     if(kind==3.)dye*=.64+.36*smoothstep(.004,.03,abs(h-1.128));
     if(kind==33.){dye*=.6+.4*smoothstep(.0,.006,abs(h-.93-.02*cos(cloth.z*20.)));gloss=.12;}
   }else if(kind==10.||kind==16.){
     bool band=kind==10.&&garment.z>1.5;
     float knit=atan(cloth.x,cloth.z)*(band?37.:14.)+sin(49.*h)*.12;
     float near=(1.-smoothstep(.22,.96,fwidth(knit)))*(band?.4:1.);
     float round=knit*6.283;
     n=rib(n,round,.0011*near,round);
     n=rib(n,h*105.,.0016*(1.-smoothstep(.0,.6,fwidth(h)*105.)),h*105.+1.57);
     dye*=1.+.13*cos(round)*near;
   }else if(kind==6.){
     dye=mix(n.y<-.4?vec3(.1):vec3(.36,.35,.33),dye,smoothstep(.034,.04,h));
     dye*=1.-.35*smoothstep(.0,.003,.004-abs(h-.04))*focus;
     relief=.002*sin(cloth.z*130.)*smoothstep(.02,.05,cloth.z)*smoothstep(.12,.07,cloth.z)*step(.06,h);
     gloss=.1;
   }else if(kind==17.)gloss=.6;
   n=emboss(n,relief*focus);
   return gloss;
 }
`;
