import { ferryLayout } from "./domain/ferry.js";
import { wakeCapacity } from "./look.js";

// Pixels of one half of the mirrored sky, and how far its horizon is from the
// middle, as a share of the half. The rest is for the filter.
export const skyMirrorSize = 256;
export const skyMirrorEdge = .49;

// Open water shared by the street tiles and the regional backdrop. Both
// evaluate the same world-space fields, so their edge never shows at sea.
export const seaGLSL = `
uniform sampler2D waveField,skyMirror;
uniform float waveTime;
uniform vec4 seaWind;
// Metres along the wind and across it.
vec2 seaAlong(vec2 p){return vec2(dot(p,seaWind.xy),dot(p,vec2(-seaWind.y,seaWind.x)));}
// One pixel of sea. The sun glitter, the Fresnel term and the wave normals
// split one slope variance between waves wider than a pixel and the rest.
struct Sea { vec2 wind,dx,dy,slope,quick; vec4 swell,chop,fine; vec3 normal,ray; float gust,fresnel,span,variance; };
const mat2 seaTurn=mat2(.8,-.6,.6,.8);
// Water turns green, then dark, as the bottom drops away. The depth is a
// guess from the distance to the shore, never a sounding.
vec3 seaBody(float depth,float floorTone){
 vec3 deep=daylight?vec3(.040,.132,.165)*skyLight:vec3(.032,.070,.110);
 if(depth>9.)return deep;
 vec3 rock=(daylight?vec3(.33,.32,.235)*skyLight:vec3(.05,.075,.105))*floorTone;
 return mix(deep,rock,exp(-depth*vec3(.80,.60,.80)));
}
// What a shadow leaves of the light that comes back out of the water. The sky
// still lights it from all sides, and what it mirrors does not change at all.
// A low sun glances off and lights nothing below, so there is nothing to take.
vec3 seaShade(float sun){
 return 1.-(1.-sun)*(1.-weatherAir.x)*smoothstep(.02,.55,sunRay.y)*vec3(.52,.46,.37);
}
// How sheltered a place is: houses and hills upwind that cover part of the sky.
float seaLee(vec2 p){
 float level=clamp(floor((7.-cityFrame.z)/5.),0.,10.),lee=0.;
 vec2 at=(p-cityFrame.xy)*cityFrame.w,up=seaWind.xy*cityFrame.w,side=vec2(-up.y,up.x);
 float inside=cityEdge(at-up*90.);
 if(inside<=0.)return 0.;
 lee=1.6-cityLevel(at-up*24.+side*5.,level).a*.6-cityLevel(at-up*62.-side*9.,level).a*.6-cityLevel(at-up*120.+side*14.,level).a*.4;
 return inside*smoothstep(.12,.62,lee);
}
Sea seaState(vec2 p,vec2 wx,vec2 wy,vec3 eye){
 Sea s;
 s.wind=seaAlong(p);
 s.dx=wx;s.dy=wy;
 s.span=max(length(wx),length(wy));
 vec2 drift=vec2(1.,.12)*waveTime;
 // Squalls some hundred metres wide ride on kilometre-long bands. Three
 // unrelated sines keep the bands from repeating with the texture.
 float band=sin(dot(p,vec2(.00113,.00087))+1.4*sin(p.y*.00071))+.7*sin(dot(p,vec2(-.0021,.0016))+2.1);
 vec2 patchSize=vec2(2310.,870.);
 vec4 squall=textureGrad(waveField,(s.wind-drift*4.6)/patchSize,wx/patchSize,wy/patchSize)-.5;
 float streak=0.,lee=seaLee(p);
 // Windrows: slack lines a dozen metres apart along the wind.
 if(daylight&&s.span>.35&&s.span<18.){
   vec2 row=vec2(1730.,211.);
   vec4 lines=textureGrad(waveField,(s.wind-drift*1.4)/row,wx/row,wy/row)-.5;
   streak=(lines.z+.6*lines.w)*smoothstep(.35,.8,s.span)*(1.-smoothstep(7.,18.,s.span));
 }
 s.gust=clamp(.47+(squall.z*1.25+band*.105+streak*.62)*min(1.6,seaWind.w),0.,1.)*(1.-.8*lee);
 s.swell=s.chop=s.fine=vec4(0.);
 // Skip each band once its waves are smaller than a pixel.
 float force=(.55+.9*s.gust)*seaWind.w*(1.-.35*lee);
 // From above many tiles of one band lie side by side. A second set of another
 // size and turn, mixed in there, never lines up with the first.
 if(s.span<12.){
   s.swell=textureGrad(waveField,(s.wind-drift*2.7)/93.,wx/93.,wy/93.)-.5;
   if(s.span>.5)s.swell=mix(s.swell,.72*(s.swell+textureGrad(waveField,(s.wind*seaTurn-drift*2.9)/143.,wx*seaTurn/143.,wy*seaTurn/143.)-.5),smoothstep(.5,1.,s.span));
   s.swell*=1.-smoothstep(6.,12.,s.span);
 }
 if(s.span<4.){
   s.chop=textureGrad(waveField,(seaTurn*s.wind-drift*1.1)/25.,seaTurn*wx/25.,seaTurn*wy/25.)-.5;
   if(s.span>.12)s.chop=mix(s.chop,.72*(s.chop+textureGrad(waveField,(s.wind-drift*1.2)/38.7,wx/38.7,wy/38.7)-.5),smoothstep(.12,.3,s.span));
   s.chop*=1.-smoothstep(1.8,4.,s.span);
 }
 if(s.span<1.2)s.fine=(textureGrad(waveField,(s.wind*seaTurn-drift*.53)/6.1,wx*seaTurn/6.1,wy*seaTurn/6.1)-.5)*(1.-smoothstep(.6,1.2,s.span));
 // Capillary ripples only matter to somebody standing at the edge.
 vec2 ripple=vec2(0.);
 if(s.span<.09)ripple=(textureGrad(waveField,(seaTurn*s.wind-drift*.31)/1.37,seaTurn*wx/1.37,seaTurn*wy/1.37).xy-.5)*seaTurn*(1.-smoothstep(.045,.09,s.span));
 s.quick=force*(.55*ripple+.42*(seaTurn*s.fine.xy));
 s.slope=force*(.36*ripple+(.23*s.swell.xy+.31*(s.chop.xy*seaTurn)+.30*(seaTurn*s.fine.xy)));
 s.normal=normalize(vec3(dot(s.slope,vec2(-seaWind.x,seaWind.y)),1.,dot(s.slope,-seaWind.yx)));
 vec3 view=normalize(eye);
 s.variance=mix(.010,.052,s.gust)*seaWind.z*(1.-.5*lee)*mix(.10,1.,smoothstep(.02,5.,s.span));
 float sigma=sqrt(s.variance), facing=clamp(dot(view,s.normal),0.,1.);
 s.fresnel=.02+.98*pow(1.-facing,5.*exp(-2.69*sigma))/(1.+22.7*s.variance/sqrt(sigma));
 s.ray=reflect(-view,s.normal);
 // Facets below pixel size face the viewer and return light from higher up.
 s.ray.y=abs(s.ray.y)+.55*sigma;
 s.ray=normalize(s.ray);
 return s;
}
// Light of the lamps ashore. shore-glow.js bakes it into the green of the water
// on the night maps. Land under the same texel is redder than any water.
vec3 seaGlow(Sea s,vec3 eye,vec3 chart){
 float glow=clamp((chart.g-.118-1.1*max(0.,chart.r-.031))*3.64,0.,1.);
 // The crests carry it and a gust pulls it apart. Near the eye the lamps have
 // paths of their own.
 float broken=clamp(.60+1.65*(s.swell.z+s.chop.z)+.8*(.47-s.gust),.15,2.);
 float range=length(eye);
 // From high up the crests are finer than a pixel and only their mean is left,
 // and the water stays darker than the streets that light it.
 broken=mix(broken,.55,smoothstep(700.,2200.,range));
 return vec3(.34,.180,.062)*glow*(.12+.60*glow)*broken*mix(.08,1.,smoothstep(90.,420.,range))*(1.-.45*smoothstep(700.,2200.,range));
}
// The sky with its clouds in this direction, painted by sea-sky.js: day on the
// left, night on the right.
vec3 seaSky(vec3 ray){
 vec2 at=.5+ray.xz*(${skyMirrorEdge.toFixed(3)}/(1.+ray.y));
 return textureLod(skyMirror,vec2(.5*at.x+(daylight?0.:.5),at.y),0.).rgb;
}
// Cox and Munk's Gaussian slopes give a round patch under a high sun and a
// long path under a low one from the same expression.
vec3 seaGlitter(Sea s,vec3 eye){
 bool moonlit=!daylight&&moonRay.y>-.99;
 vec3 lamp=moonlit?moonRay:sunVector, view=normalize(eye), h=normalize(view+lamp);
 float c=max(.05,dot(h,s.normal)), c2=c*c;
 float lobe=exp((c2-1.)/(c2*s.variance))/(s.variance*c2*c2);
 float f=.02+.98*pow(1.-clamp(dot(h,view),0.,1.),5.);
 float glint=lobe*f/max(.10,view.y);
 if(glint<.002)return vec3(0.);
 // Break the unresolved path into sparks of neighbouring crests.
 float spark=clamp(.55+3.4*max(s.swell.w+s.chop.w,0.)+1.6*(s.swell.z+s.chop.z),.12,2.6);
 glint=.66*(1.-exp(-1.5*glint*.21*mix(1.,spark,smoothstep(.05,.8,s.span))));
 return glint*(daylight?vec3(1.,.95,.83)*sunLight:moonlit?vec3(.30,.31,.31)*smoothstep(-.02,.05,moonRay.y)*(.5-.5*dot(moonRay,sunRay)):vec3(.035,.048,.062));
}
vec3 seaSurface(Sea s,vec3 eye,float depth,float floorTone,vec3 sky,float sun){
 vec3 c=seaBody(depth,floorTone);
 // Light entering a wave leaves its near side green.
 float crest=.55*s.swell.z+.62*s.chop.z+.2*s.fine.z;
 c+=(daylight?vec3(.035,.125,.12)*skyLight*(.65+.35*sunLight.g):vec3(.02,.04,.055))*crest;
 c*=(daylight?1.25:1.28)-(daylight?.52:.56)*s.gust;
 // Under a closed sky the water has no colour of its own to show, and a low
 // sun sends little light down to be coloured.
 if(daylight)c=mix(c,vec3(dot(c,vec3(.2,.5,.3)))*vec3(.92,1.,1.04),.55*weatherAir.x)*seaShade(sun)*mix(.68,1.,smoothstep(.02,.42,sunRay.y));
 // Steep facets and spray add a little sky to every view, so the open sea
 // carries the clouds and pales towards the horizon.
 return mix(c,sky,min(.97,s.fresnel+(daylight?mix(.15,.062,smoothstep(.02,.42,sunRay.y)):.10)));
}
`;

const { halfLength, halfWidth } = ferryLayout.lower;
export const waterGLSL = `
uniform int boatCount;
uniform float seaIce;
uniform vec4 ferries[${wakeCapacity}];
uniform float speeds[${wakeCapacity}],bends[${wakeCapacity}];
uniform float shoreStrength;
uniform sampler2D shoreImage;
uniform mat4 shoreProject;
${seaGLSL}
#ifdef SNOW
float bay(vec2 p,float x,float z,float r){return 1.-smoothstep(.75,1.,length(p-vec2(x,z))/r);}
#endif
// The day map stores distance from land in the green of its water. See
// shoal.js, which paints it. A texel on the coast also holds some land.
// The last value is the share of the sun that houses leave, clouds take theirs here.
vec3 harbor(vec3 eye,sampler2D noise,vec3 land,float weight,vec3 chart,float sun){
 vec2 p=(cameraPosition-eye).xz;
 vec2 wind=seaAlong(p);
 // Compute gradients before branching at the shoreline.
 vec2 dx=dFdx(wind),dy=dFdy(wind);
 // The bottom and the ice stay where they are when the wind turns.
 vec2 sx=dFdx(p),sy=dFdy(p);
 if(weight<=.001)return land;
 Sea s=seaState(p,dx,dy,eye);
 sun=daylight?sun*cloudSun(cameraPosition-eye):1.;
 float near=0.;
 if(daylight){
   float wet=clamp((chart.b-chart.r-.02)*2.95,.3,1.);
   near=clamp((.62-(chart.g-.72*(1.-wet))/wet)*3.9,0.,1.);
 }
 float offshore=-15.*log(max(.02,near));
 float depth=20., bed=1.;
 if(near>.02){
   // Still water over a still bottom, so this lookup has no drift.
   vec4 shelf=textureGrad(waveField,p/690.,sx/690.,sy/690.)-.5;
   bed=1.+1.1*shelf.w;
   depth=max(.05,offshore*max(.07,.18+.42*shelf.z)-.8*shelf.w);
 }
 // Rain dulls the sea and pocks the water at your feet with rings.
 float pock=0.;
 if(roadFilm>0.){
   s.fresnel*=1.-.22*roadFilm;
   if(s.span<.05){
     vec2 cell=p/.42, spot=floor(cell);
     float seed=fract(sin(dot(spot,vec2(12.9898,78.233)))*43758.5453);
     float age=fract(waveTime*.9+seed*7.), beat=floor(waveTime*.9+seed*7.);
     vec2 from=fract(cell)-.5-.22*sin(vec2(seed*91.+beat*2.4,seed*57.+beat*4.1));
     float r=length(from), front=r-age*.30;
     float ring=exp(-front*front*900.)*front*46.*(1.-age)*roadFilm*(1.-smoothstep(.02,.05,s.span));
     ring*=step(.42,fract(seed*31.7+beat*.618));
     vec2 push=from/max(.02,r)*ring;
     pock=ring;
     s.slope+=push*.5;
     s.ray=normalize(s.ray+vec3(push.x,0.,push.y)*.9);
     s.ray.y=abs(s.ray.y);
   }
 }
 vec3 sky=seaSky(s.ray);
 vec3 sea=seaSurface(s,eye,depth,bed,sky,sun);
 // What a bank of fog leaves of the lamps on the shore, see sea-sky.js.
 float clear=daylight?1.:textureLod(skyMirror,vec2(.75,.5),0.).a;
 #ifndef AERIAL_ATLAS
 if(shoreStrength>0.){
   vec4 projection=shoreProject*vec4(p.x,0.,p.y,1.);
   vec2 lookup=.5+.5*projection.xy/max(.01,projection.w);
   float falloff=smoothstep(.04,.11,min(min(lookup.x,lookup.y),min(1.-lookup.x,1.-lookup.y)));
   // Broaden the image over unresolved waves. Lamps smear further than
   // walls, because each facet that finds one is far brighter than the sea.
   float rough=smoothstep(.3,8.,s.span);
   float lod=.35+rough*(1.3+1.31*smoothstep(8.,95.,s.span)+.58*s.gust);
   // Short waves chop lamplight into dashes; long ones would melt it.
   vec2 offset=daylight?vec2(.059,.18)*s.slope:mix(vec2(.026,.24)*(s.quick+.35*s.slope),vec2(.03,.28)*s.slope,rough);
   vec4 reflected=textureLod(shoreImage,lookup+offset,lod);
   vec3 tint=daylight?vec3(.67,.756,.805):vec3(.91,.855,.769);
   // Transparent black clear gives premultiplied samples across silhouettes.
   // Black water at your feet mirrors far less than the sheet further out.
   float strength=shoreStrength*falloff*min(.92,(daylight?.30:mix(.16,.30,rough))+1.1*s.fresnel)*(1.-.24*rough)*clear;
   sea+=strength*(reflected.rgb*tint-reflected.a*sea);
   if(!daylight){
     // Facets that lean this way carry a lamp far down the water.
     vec3 lamps=vec3(0.);
${[0, 1, 2, 3].map((t) => `
     lamps+=${(2 ** (-.55 * t)).toFixed(4)}*max(textureLod(shoreImage,lookup+offset*1.6-vec2(0.,${((.016 + .014 * t) * t).toFixed(4)}),lod+${(.3 + .3 * t).toFixed(1)}+1.3*rough).rgb-mix(.36,.15,rough),vec3(0.));`).join("")}
     // Only lamps gain from this. Snowy roofs are bright too, but blue, and
     // from the quay a floodlit wall must not pass for a lamp either.
     vec3 glow=(max(reflected.rgb-mix(.45,.27,rough),vec3(0.))*.6+lamps*1.3)*min(1.,.25+1.2*s.fresnel+rough);
     sea+=shoreStrength*falloff*vec3(1.,.86,.62)*clear*glow*smoothstep(-.03,.05,reflected.r-reflected.b+lamps.r-lamps.b)*max(vec3(0.),1.-sea);
   }
 }
 #endif
 // Draw the lamps of the night map out into streaks that run from the shore
 // towards the camera. The reflection capture is too coarse for far lamps.
 float streaks=daylight?0.:(1.-.5*shoreStrength)*smoothstep(.08,.45,s.span);
 streaks*=clear;
 if(!daylight)sea+=clear*seaGlow(s,eye,chart);
 if(streaks>0.){
   float level=max(1.,length(eye.xz));
   vec2 look=vec2(-eye.x,eye.z)/level;
   // They are broken by the swell of open water. The pools beside Kiasma got ragged gold
   // patches from it. The coarse map only knows wide water, here or a little nearer.
   vec3 wide=textureLod(base,st,5.).rgb,open=textureLod(base,st-look*.06,5.).rgb;
   streaks*=smoothstep(.09,.14,max(wide.b-wide.r,open.b-open.r));
   // The glow, or one coarse texel, tells the open sea from water off a lit street.
   bool shore=streaks>0.&&chart.g>.13;
   if(!shore&&streaks>0.){vec3 hint=textureLod(base,st+look*.045,5.).rgb;shore=hint.r-hint.b>-.176;}
   if(shore){
     // A low view meets more facets tilted towards a far lamp.
     float slant=.6+.7*smoothstep(1.,4.,level/max(1.,eye.y));
     vec2 across=vec2(-look.y,look.x);
     // Seen from kilometres away the paths melt into a soft sheen that stays
     // darker than the street beside it.
     float afar=smoothstep(700.,2200.,length(eye));
     float wander=.16*(s.swell.x+s.chop.x)*(1.-afar);
     vec3 lamps=vec3(0.),lit;
     vec2 at;
     float d,warm=0.,high=smoothstep(.10,.35,s.span)*smoothstep(150.,420.,length(eye));
     // From high up two of these do for four.
${[0, 2, 1, 3, 4, 5].map((t) => `${t === 1 ? "     if(high<1.){" : ""}
     d=${(.004 + .005 * t + .004 * t * t).toFixed(3)}*slant;
     at=st+look*d+across*d*wander;
     lit=textureGrad(base,at,look*(.003+d*${t === 0 || t === 2 ? "(.30+.25*high)" : ".30"}),across*.0032).rgb;
     lamps+=${t === 0 || t === 2 ? "(1.+.82*high)*" : "(1.-high)*"}${Math.exp(-.2 * t).toFixed(4)}*max(lit-vec3(.10,.095,.085),vec3(0.))*smoothstep(.0,.12,lit.r-lit.b)*step(max(abs(at.x-.5),abs(at.y-.5)),.5);`).join("")}
     }
     // From high up the lamps of a quarter run together, and reach further.
     // Only their warmth is left of them, the ground around them is blue.
     // Round lookups take one sample each, long ones would take many.
     if(high>0.){${[.065, .125, .21].map((d, t) => `
       at=st+look*${d.toFixed(3)}+across*wander*.12;
       lit=textureGrad(base,at,look*${(.020 + .006 * t).toFixed(3)}*(1.+1.5*afar),across*${(.020 + .006 * t).toFixed(3)}*(1.+1.5*afar)).rgb;
       warm+=${(1.35 - .3 * t).toFixed(2)}*max(0.,lit.r-lit.b+.075)*step(max(abs(at.x-.5),abs(at.y-.5)),.5);`).join("")}
       lamps+=high*warm*.95;
     }
     lamps*=vec3(1.05,.77,.40)*smoothstep(0.,.05,.5-max(abs(st.x-.5),abs(st.y-.5)));
     float broken=clamp(.62+5.5*(s.swell.z+s.chop.z),.06,2.1);
     lamps*=streaks*mix(broken*3.,.5,afar);
     sea+=lamps/(1.+.75*lamps.r);
   }
 }
 sea+=pock*(daylight?vec3(.30,.33,.34)*skyLight:vec3(.10,.12,.16));
 if(sun>0.)sea+=sun*seaGlitter(s,eye);
 // Whitecaps where a gust steepens the swell, and foam that laps the shore
 // in broken patches instead of drawing an outline around it.
 float froth=0.;
 // Most crests never break, so only the steep ones pay for the noise.
 float ridge=s.swell.z*.75+s.chop.z*.85+(s.gust-.70)*.6+(seaWind.w-1.)*.55-.05;
 if(s.span<7.&&(offshore<9.||s.span>.06&&ridge>.16)){
   float fleck=textureGrad(noise,wind*.11,dx*.11,dy*.11).r;
   float torn=fleck+textureGrad(noise,wind*.027,dx*.027,dy*.027).r-1.;
   froth=smoothstep(.36,.52,ridge+torn*.3)*smoothstep(.16,.22,ridge)*.5*smoothstep(.06,.3,s.span);
   if(offshore<9.){
     float lace=clamp(1.+torn-fleck,0.,1.);
     // A windward shore gets more of it than a lee one.
     float surge=sin(waveTime*.7+lace*9.)*min(1.6,seaWind.w);
     float line=1.-smoothstep(0.,.5+1.1*lace,abs(offshore-1.-.5*surge-1.4*(fleck-.5)));
     froth+=line*smoothstep(.40,.68,lace)*(.2+.7*fleck)*min(1.7,seaWind.w*(.35+1.4*s.gust));
   }
   froth*=1.-smoothstep(3.,7.,s.span);
 }
 vec3 foamTone=daylight?vec3(.86,.92,.91)*skyLight*seaShade(sun):vec3(.20,.26,.34);
 sea=mix(sea,foamTone,min(.8,froth));
 #ifdef SNOW
 // Thin simulated ice once the snow has settled: first in the two bays
 // north of the centre, by late winter in all sheltered water. The blurred
 // map tells how enclosed a place is; a still field cuts the floes.
 float cold=max(smoothstep(.55,1.,seaIce),1.5*smoothstep(0.,.5,seaIce)*max(bay(p,-220.,-690.,480.),bay(p,520.,-450.,430.)));
 float shelter=1.-2.9*dot((daylight?textureLod(dayMap,st,5.2):textureLod(base,st,5.2)).rgb,vec3(-1.,0.,1.));
 vec2 floe=p, fx=sx, fy=sy;
 float sheet=textureLod(waveField,floe/1500.,3.).z-.5;
 float extent=shelter*1.5+sheet*2.1-.02-1.6*(1.-cold*smoothstep(.45,.95,snowCover));
 if(extent>-.12){
   vec4 plate=textureGrad(waveField,floe/173.,fx/173.,fy/173.)-.5;
   extent+=plate.z*.30;
   float ice=smoothstep(0.,.02+.004*s.span,extent);
   // Plates a dozen metres wide, frozen together. Near the edge of the ice
   // the swell has parted them and dark water stands in between.
   float open=smoothstep(.34,.02,extent), crack=0., tone=.5;
   if(s.span<3.5){
     vec2 at=floe/13.+plate.xy*.28, home=floor(at);
     float first=9.,second=9.;
     for(int k=0;k<9;k++){
       vec2 id=home+vec2(k%3-1,k/3-1);
       float seed=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5453);
       float d=length(id+.5+.42*sin(vec2(seed*37.,seed*71.))-at);
       if(d<first){second=first;first=d;tone=seed;}else second=min(second,d);
     }
     float gap=second-first;
     crack=(1.-smoothstep(.02+.30*open,.05+.36*open+.07*s.span,gap))*(1.-smoothstep(1.4,3.5,s.span));
     // Plates grind their rims white against each other.
     tone+=.7*(1.-smoothstep(.0,.16,abs(gap-.10-.36*open)))*(1.-smoothstep(.3,1.2,s.span));
   }
   float dusted=smoothstep(.10,.75,extent+plate.w*.6+.22*(tone-.5));
   vec3 glaze=daylight?vec3(.255,.335,.365)*skyLight:vec3(.055,.085,.13);
   vec3 drift=daylight?vec3(.60,.655,.70)*skyLight*seaShade(sun)+vec3(.12,.09,.04)*sunLight*sun:vec3(.12,.16,.24);
   vec3 top=mix(mix(glaze,drift,dusted),sky,.45*s.fresnel);
   top*=(.93+.14*tone)*(1.-crack*mix(.20,.45,open));
   sea=mix(sea,top,ice*(1.-.9*crack*open));
 }
 #endif
 selfLit=max(selfLit,weight);
 for(int i=0;i<boatCount;i++){
   vec2 delta=p-ferries[i].xy;
   vec2 aft=ferries[i].zw;
   float along=dot(delta,aft);
   const float halfLength=${halfLength.toFixed(6)};
   const float halfBeam=${halfWidth.toFixed(6)};
   float track=max(0.,along-(halfLength-1.9));
   float side=dot(delta,vec2(aft.y,-aft.x))-bends[i]*track*track;
   float across=abs(side);
   float power=speeds[i];
   float t=along+halfLength-.9;
   float lengthM=54.+190.*power;
   if(t< -9.||t>lengthM||across>9.+.42*max(0.,t))continue;
   float gap=length(vec2(across,max(0.,abs(along)-(halfLength-halfBeam-.65))))-halfBeam;
   sea*=1.-.56*exp(-max(0.,gap)*.57);
   if(power==0.||t<0.)continue;
   // The boat sails on, its foam stays where it was made.
   float foam=textureGrad(noise,p*.048,sx*.048,sy*.048).r;
   float bubbles=textureGrad(noise,p.yx*.016,sx.yx*.016,sy.yx*.016).r;
   float chop=s.chop.z+.54*s.swell.z+.5*s.fine.w;
   float run=power*smoothstep(.0,3.,t)*(1.-smoothstep(26.,lengthM,t));
   // Two arms of short crests lean back from the stem. They widen and flatten.
   float arm=across-min(halfBeam-1.05,t*1.25)-t*.30, wide=.9+.055*t;
   float arms=exp(-arm*arm/(wide*wide));
   float feather=cos((along-across*1.41)*.80+2.4*chop);
   // Between them, longer waves run after the boat.
   float astern=smoothstep(0.,14.,track)*(1.-smoothstep(-.5,1.,arm/wide))*cos(track*.55-.0045*side*side+1.6*chop);
   float height=(arms*feather/(1.+.012*t)+.42*astern*exp(-track*.012))*run*(1.-smoothstep(1.2,3.5,s.span));
   sea*=1.+.34*height;
   sea+=(daylight?vec3(.055,.085,.092)*skyLight:vec3(.012,.018,.030))*max(0.,height)*(1.+.8*s.fresnel);
   // The stem throws foam, further out only the steepest crests break.
   float torn=foam+.63*bubbles+.5*chop;
   float wash=smoothstep(.62,1.02,torn-.20+.42*arms*(.45+.55*feather)-.0085*t)*arms;
   // The race of the propellers is white at first. It tears into patches, then
   // only a pale, smooth lane is left.
   float edge=across-(halfBeam-1.7)-.045*track+chop*(1.4+.03*track)-1.6*(bubbles-.5);
   float race=(1.-smoothstep(-1.1,.9,edge))*smoothstep(halfLength-2.9,halfLength+.1,along);
   float age=track/(12.+46.*power);
   float boil=foam*1.5+bubbles*.9+.8*chop-1.2;
   float churn=race*smoothstep(-.42,.62,boil+.30-.75*age+.35*exp(-age*7.)+.22*smoothstep(-2.8,-.5,edge));
   sea+=vec3(.020,.105,.098)*(daylight?1.:.25)*race*run*exp(-1.1*age)*(.55+.9*bubbles);
   sea=mix(sea,sea*1.10+(daylight?vec3(.016,.030,.032)*skyLight:vec3(.004,.007,.011)),race*run*.8);
   sea=mix(sea,(daylight?vec3(.90,.955,.96)*skyLight*seaShade(sun):vec3(.30,.37,.45))*(.80+.28*clamp(boil+.5,0.,1.)),clamp((.85*wash+churn*(.86-.3*min(1.,age)))*run*1.2,0.,.92));
 }
 // Rock and granite at the waterline are dark with weed, and the swell
 // climbs over them and falls back.
 float lap=.13*sin(waveTime*.75+p.x*.31-p.y*.23+2.*sin(p.x*.07+p.y*.11))+.5*s.chop.z;
 vec3 weed=dot(land,vec3(.333))*(daylight?vec3(.36,.38,.29):vec3(.50,.55,.58));
 return mix(mix(land,weed,smoothstep(0.,.10,weight)),sea,smoothstep(.02,.30,weight+lap*smoothstep(0.,.08,weight)));
}
`;
