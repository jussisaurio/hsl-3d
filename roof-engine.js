import { edges, kinds, roofCellsGLSL, roofNear, roofRow, roofTexels } from "./roof-kinds.js";

const is = (kind) => `abs(kind-${kinds[kind]}.)<.5`;
const edge = (name) => `e.x<${edges[name]}500.`;
// Smooth noise around zero with one lattice point per metre of p.
export const clothGLSL = `float cloth(vec2 p,vec2 gx,vec2 gy){
 vec2 i=floor(p),f=p-i;
 return textureGrad(grain,(i+f*f*(3.-2.*f)+.5)/256.,gx/256.,gy/256.).r-.5;
}
`;
// One edge of a roof plane, the lowest bit of `near`. Written out as often as it
// can happen, because a loop here made every pixel of the program slower, walls
// as well: a view over the roofs took 30 % longer.
const nextEdge = ` if(near!=0){
   vec4 e=roofTexel(first+int(log2(float(near&-near))+.5));
   vec2 from=vec2(mod(e.x,1000.),e.y),along=e.zw-from,q=p-from;
   float l2=dot(along,along);
   float away=length(q-along*clamp(dot(q,along)/l2,0.,1.));
   if(${edge("eave")})eave=min(eave,away);
   else if(${edge("verge")}){
     verge=min(verge,away);
     if(level){
       vec2 o=q+lean;
       float here=q.x*along.y-q.y*along.x,there=o.x*along.y-o.y*along.x;
       if(here*there<0.){
         float k=dot(mix(q,o,here/(here-there)),along)/l2;
         if(k>0.&&k<1.)parapet=max(parapet,smoothstep(0.,max(foot,.03),abs(there)/sqrt(l2)));
       }
     }
   }
   else if(${edge("ridge")})ridge=min(ridge,away);
   else if(${edge("valley")})valley=min(valley,away);
   else walls=min(walls,away);
   near&=near-1;
 }
`;
// The covering of one measured roof plane, laid out in metres along the
// eaves and down the slope. Seams and laps are thin ribs with an analytic
// shadow, filtered over the pixel, so they settle to their mean tone from
// the air instead of shimmering.
export const roofEngine = `
uniform highp sampler2D roofRecords;
vec4 roofTexel(int i){return texelFetch(roofRecords,ivec2(i%${roofRow},i/${roofRow}),0);}
float roofHash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
${clothGLSL}// Share of a pixel at x, w wide, between a and b.
float within(float x,float a,float b,float w){return clamp((min(x+.5*w,b)-max(x-.5*w,a))/w,0.,1.);}
vec3 roofing(float id,vec3 world,vec3 n,vec3 toEye,float exposure,float ambient){
 int row=int(id+.5)*${roofTexels};
 vec4 a=roofTexel(row),b=roofTexel(row+1),c=roofTexel(row+2);
 float kind=floor(b.a),seed=fract(b.a)/.98,pitch=abs(b.z);
 vec3 t=vec3(a.z,0.,a.w);
 vec2 fall=vec2(-a.w,a.z)*sign(b.z);
 vec3 d=vec3(fall.x*pitch,-sqrt(1.-pitch*pitch),fall.y*pitch);
 vec2 p=vec2(dot(world.xz-a.xy,a.zw),dot(world.xz-a.xy,fall)/pitch);
 vec3 wx=dFdx(world),wy=dFdy(world);
 vec2 gx=vec2(dot(wx,t),dot(wx,d)),gy=vec2(dot(wy,t),dot(wy,d));
 vec2 px=max(vec2(.002),vec2(length(vec2(gx.x,gy.x)),length(vec2(gx.y,gy.y))));
 float foot=max(px.x,px.y);
 vec3 s=vec3(dot(sunVector,t),dot(sunVector,d),max(.05,dot(sunVector,n)));
 vec3 eye=vec3(dot(toEye,t),dot(toEye,d),dot(toEye,n));
 bool level=pitch>.988,steel=${is("steel")},copper=${is("copper")},tiled=${is("tile")},glass=${is("glass")};
 // Nearest edge of each type. The parapet of a flat roof throws a shadow
 // inwards, found where the line to the sun crosses an outer edge.
 float eave=99.,verge=99.,ridge=99.,valley=99.,walls=99.,parapet=0.;
 vec2 lean=daylight&&level?s.xy/s.z*.42:vec2(0.);
 lean*=min(1.,3.5/max(.01,length(lean)));
 int count=int(mod(c.a,32.)),first=int(c.a/32.);
 if(foot>1.1)count=0;
 // One bit for each edge that can matter here.
 int near=(1<<count)-1;
 ivec2 cells=${roofCellsGLSL};
 if(count>${roofNear}||count>0&&cells.x*cells.y>1){
   ivec2 at=ivec2(clamp(p/b.xy*vec2(cells),vec2(0.),vec2(cells)-.5));
   int k=at.y*cells.x+at.x;
   near=int(roofTexel(first+count+k/4)[k&3]);
 }
${nextEdge.repeat(roofNear)} vec3 albedo=c.rgb,m=vec3(0.,0.,1.);
 float shade=1.-.9*parapet,gloss=0.,power=30.;
 // Weather in patches of a few metres. The patches cross from plane to plane.
 float blot=.62*cloth(world.xz/9.,wx.xz/9.,wy.xz/9.)+.38*cloth(world.zx/3.1,wx.zx/3.1,wy.zx/3.1);
 // What rain carries down a slope: narrow tails that start at the ridge, and
 // fainter ones from the joints below it.
 float tails=0.;
 if(!level&&!glass&&px.x<1.6){
   vec2 o=p+seed*vec2(941.,617.);
   const vec2 slim=vec2(1.9,.055),broad=vec2(.62,.021);
   tails=.5*cloth(o*slim,gx*slim,gy*slim)+.62*cloth(o*broad+91.,gx*broad,gy*broad);
   tails*=1.-smoothstep(.5,1.6,px.x);
 }
 float grit=0.;
 #ifndef AERIAL_ATLAS
 float fine=1.-smoothstep(.03,.11,foot);
 if(fine>0.)grit=fine*(.4*textureGrad(grain,p/5.,gx/5.,gy/5.).r-.2);
 #endif
 if(steel||copper){
   float wide=copper?.53:.61,x=p.x/wide,tray=floor(x),r=(x-floor(x+.5))*wide;
   float trays=1.-smoothstep(.3,.8,px.x/wide);
   float reach=min(.10,.04*abs(s.x)/s.z),even=smoothstep(.25,.6,px.x/wide);
   float shadow=mix(within(-r*sign(s.x),.01,.01+reach,px.x),reach/wide,even);
   float rib=mix(within(r,-.016,.016,px.x),.053,even);
   float fresh=trays*(roofHash(vec2(tray,seed*91.))-.5);
   if(copper){
     // Even verdigris, chalky where water stands longest. Below the ridge and
     // the joints the metal still shows as soft dark tails.
     float down=exp(-p.y/(2.2+5.*(tails+.5)));
     float bare=smoothstep(.02,.42,.9*tails+.35*blot+.30*down-.10);
     albedo*=1.+.30*blot+.22*tails+.09*fresh;
     albedo=mix(albedo,albedo*vec3(1.13,1.10,1.12)+.02,smoothstep(.05,.35,-tails-.3*blot));
     albedo=mix(albedo,vec3(.14,.18,.175),.46*bare);
     gloss=.08;
   }else{
     // Paint fades unevenly and dust gathers in the runs.
     albedo*=1.+.17*blot+.16*tails+.05*fresh;
     gloss=.26;power=40.;
   }
   #ifndef AERIAL_ATLAS
   if(fine>0.){
     float lap=fract(p.y/1.96+roofHash(vec2(tray,seed*91.)))*1.96;
     albedo*=1.-fine*.26*within(lap,0.,.014,px.y)-fine*.14*within(abs(r),.011,.035,px.x);
     m.xy+=fine*.05*vec2(grit*2.+fresh,0.);
   }
   #endif
   albedo*=1.+.35*rib;
   shade*=1.-.80*shadow;
 }else if(tiled){
   vec2 q=p/vec2(.24,.345),cell=floor(q);
   float near=1.-smoothstep(.07,.2,foot),tone=roofHash(cell+seed*77.);
   albedo*=1.+.26*near*(tone-.5)+.30*blot+.22*tails;
   float wave=6.28318*q.x;
   m.x+=near*.52*sin(wave);
   float drop=fract(q.y)*.345;
   shade*=1.-near*.72*within(drop,0.,.022+.03*clamp(-s.y/s.z,0.,2.),px.y);
   albedo*=1.-near*.22*(.5-.5*cos(wave));
   gloss=.05;
 }else if(${is("gravel")}){
   albedo*=1.+.24*blot+1.3*grit;
   // A paved service path crosses the larger roofs.
   if(seed>.4&&b.y>11.){
     float path=within(p.y-b.y*.5,-.5,.5,px.y);
     vec2 slab=fract(p*2.);
     float joint=max(within(slab.x*.5,0.,.02,px.x),within(slab.y*.5,0.,.02,px.y));
     albedo=mix(albedo,(c.rgb*.6+.17)*(1.+.12*(roofHash(floor(p*2.))-.5)-.35*joint*(1.-smoothstep(.1,.3,foot))),path);
   }
 }else if(${is("sedum")}){
   // Stonecrop turns red in dry spots and yellow where it flowers.
   albedo=mix(albedo,vec3(.30,.215,.155),clamp(.18+1.1*blot,0.,.45));
   albedo=mix(albedo,vec3(.33,.34,.19),clamp(-.9*blot,0.,.35))*(1.+1.3*grit);
   albedo=mix(albedo,vec3(.42,.41,.39)*(1.+grit),within(verge,.3,.85,foot));
 }else if(${is("deck")}){
   bool wood=albedo.r>albedo.b*1.4;
   vec2 cell=wood?vec2(2.4,.145):vec2(.5),q=p/cell;
   if(wood)q.x+=.5*mod(floor(q.y),2.);
   vec2 f=fract(q)*cell,seam=vec2(within(f.x,0.,.012,px.x),within(f.y,0.,.012,px.y));
   float near=1.-smoothstep(.06,.24,foot);
   albedo*=1.+near*.24*(roofHash(floor(q))-.5)-near*.6*max(seam.x,seam.y)+.4*grit;
 }else if(glass){
   vec2 q=vec2(fract(p.x/.92)*.92,fract(p.y/2.1)*2.1);
   float bar=max(within(q.x,0.,.07,px.x),within(q.y,0.,.09,px.y));
   bar=mix(bar,.12,smoothstep(.3,.9,foot));
   vec3 ray=reflect(-toEye,n);
   float fresnel=.10+.9*pow(1.-clamp(eye.z,0.,1.),4.);
   vec3 room=daylight?vec3(.10,.135,.15)*skyLight:vec3(.86,.56,.27)*(.34+.4*roofHash(floor(p/vec2(5.5,4.2))+seed*9.))*step(.1,albedo.b);
   vec3 sky=mix(horizonColor(ray),daylight?vec3(.36,.53,.75)*skyLight:vec3(.05,.075,.14),clamp(ray.y,0.,1.));
   vec3 pane=mix(room,sky,daylight?.35+.65*fresnel:fresnel*.7);
   if(daylight)pane+=vec3(1.,.86,.62)*sunLight*exposure*pow(max(0.,dot(ray,sunVector)),260.)*2.;
   vec3 frame=vec3(.62,.64,.65)*(daylight?vec3(.62,.70,.82)*ambient+vec3(.68,.57,.41)*s.z*exposure:vec3(.17,.23,.37));
   return mix(pane,frame,bar);
 }else{
   // Bitumen felt in rolls a metre wide, with repairs. Water stands
   // in shallow hollows and leaves a dark, smoother bed.
   float roll=floor(p.y),end=fract(p.x/9.4+roofHash(vec2(roll,seed*61.)))*9.4;
   float near=1.-smoothstep(.08,.3,foot);
   albedo*=1.+.17*blot+.09*(roofHash(vec2(roll,seed*37.))-.5)*near+.9*grit;
   float lap=max(within(fract(p.y),0.,.025,px.y),within(end,0.,.025,px.x));
   albedo*=1.-.30*near*lap;
   vec2 q=p/vec2(13.7,9.1)+seed*7.,at=fract(q)*vec2(13.7,9.1);
   float mended=roofHash(floor(q)+seed*83.);
   if(mended>.62){
     vec2 size=vec2(2.+5.*fract(mended*37.),1.+2.*floor(2.9*fract(mended*71.)));
     albedo*=1.+(fract(mended*13.)>.6?.13:-.13)*within(at.x,2.,2.+size.x,px.x)*within(at.y,1.5,1.5+size.y,px.y);
   }
   float pond=smoothstep(.08,.24,blot);
   albedo*=1.-.09*pond;
   gloss=.05+.20*pond;power=14.;
 }
 // Folded metal along the edges.
 vec3 sheetMetal=mix(c.rgb,vec3(.27,.28,.29),.55);
 float occlusion=1.;
 if(count>0){
   float cap=0.;
   if(level){
     cap=within(verge,0.,.30,foot);
     #ifndef AERIAL_ATLAS
     float joints=within(fract((p.x+p.y)*.41)/.41,0.,.02,foot);
     sheetMetal*=1.-.25*joints*fine;
     #endif
     albedo=mix(albedo,sheetMetal*1.15+.01,cap);
     shade=mix(shade,1.,cap);
     albedo*=1.-.45*within(verge,.30,.40,foot);
     gloss=mix(gloss,.25,cap);
   }else{
     vec3 trim=steel||copper?c.rgb:tiled?c.rgb*.92:sheetMetal;
     cap=within(ridge,0.,.13,foot);
     albedo=mix(albedo,trim*1.22+.02,cap);
     albedo*=1.-.42*within(ridge,.13,.19,foot);
     albedo=mix(albedo,sheetMetal*(steel||copper?.62:.85),within(valley,0.,.15,foot)*.8);
     albedo=mix(albedo,trim*1.12+.02,within(verge,0.,.12,foot));
     albedo*=1.-.30*within(verge,.12,.17,foot);
     // Gutter with a bright lip, then the snow guard above it.
     albedo=mix(albedo,trim*.42,within(eave,.03,.15,foot));
     albedo=mix(albedo,trim*1.35+.05,within(eave,0.,.03,foot));
     if(b.x>4.&&b.y>2.6&&eave<2.5){
       float up=daylight?.16*clamp(-s.y/s.z,-2.,2.):0.;
       float fence=within(eave,.62,.655,px.y);
       shade*=1.-.8*within(eave,.64+min(0.,-up*.8),.64+max(.0,-up*.8),px.y);
       albedo=mix(albedo,trim*1.3+.03,fence);
       #ifndef AERIAL_ATLAS
       if(pitch<.94){
         float rails=max(within(eave,1.02,1.05,px.y),within(eave,1.12,1.15,px.y));
         float post=within(fract(p.x/.95)*.95,0.,.035,px.x)*within(eave,.99,1.17,px.y);
         float under=max(within(eave+up,1.02,1.05,px.y),within(eave+up,1.12,1.15,px.y));
         shade*=1.-.75*under;
         albedo=mix(albedo,vec3(.13,.135,.145),max(rails,post));
       }
       #endif
     }
   }
   albedo=mix(albedo,sheetMetal*1.1,.8*within(walls,0.,.14,foot));
   // Less sky reaches the foot of a wall and the bottom of a valley.
   occlusion=1.-.34*exp(-1.5*walls)-.22*exp(-2.2*valley);
   if(level)occlusion-=.16*exp(-2.4*max(0.,verge-.36))*(1.-cap);
 }
 #ifdef SNOW
 // Lying snow rounds off the seams. A little of their shadow remains.
 shade=mix(shade,1.,.8*snowPatch(world.xz)*smoothstep(.45,.80,n.y));
 #endif
 m=normalize(m);
 sunHit*=shade;sunUsed*=shade;
 float facing=max(0.,dot(m,s));
 if(!daylight){
   // Low clouds and haze give the light of the streets back.
   vec3 night=(albedo+.04)*vec3(.255,.245,.290)*(.80+.24*n.y)*ambient*occlusion;
   return night+gloss*.10*vec3(.35,.46,.66)*pow(1.-clamp(eye.z,0.,1.),3.);
 }
 vec3 col=albedo*(vec3(.60,.685,.81)*(.90+.14*n.y)*ambient*occlusion+vec3(.70,.585,.42)*facing*exposure*shade);
 vec3 halfway=normalize(s+eye);
 float glint=pow(max(0.,dot(m,halfway)),power);
 col+=gloss*(vec3(1.,.88,.68)*glint*exposure*shade*(.8+.6*tails));
 col+=gloss*.42*pow(1.-clamp(eye.z,0.,1.),4.)*horizonColor(reflect(-toEye,n))*occlusion;
 return col;
}
`;
