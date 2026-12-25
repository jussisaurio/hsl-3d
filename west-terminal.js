import { terminal } from "./domain/west-terminal.js";

// Municipal vertices use scene metres. The terrain mesh is translated
// by its tile origin, so apply the same axes with a tile-local anchor.
function projection(point, [x, z]) {
  const { east, south } = terminal;
  return `mat2(${east},${-south},${south},${east})*(${point}-vec2(${x},${z}))`;
}

function inside([left, right, near, far]) {
  return `(uv.x>float(${left})&&uv.x<float(${right})&&uv.y>float(${near})&&uv.y<float(${far}))`;
}

// A branch, not a define: a ground program of its own stopped the map for a
// quarter of a second as soon as the harbour came into range.
export const terminalPavingGLSL = `
 if(portApron){
 // The survey sees the top of the elevated departure lounge. Keep the
 // photographed roof off the vehicle lanes and the covered entrance.
 vec2 hall=${projection("pos.xz", terminal.tileOrigin)}-vec2(${terminal.hallAxis},0.);
 float lateral=abs(hall.x);
 float lobby=max(lateral-17.,abs(hall.y+72.)-12.);
 float wings=max(lateral-float(${terminal.hallHalfWidth}),max(hall.y-53.-.35*lateral,1.+lateral*.69-hall.y));
 float pavement=min(lobby,wings);
 if(pavement<5.&&water<.01){
    vec2 course=hall/(lobby<wings?vec2(.8,.4):vec2(4.,6.));
    vec2 pixel=max(fwidth(course),vec2(.0001));
    vec2 gap=smoothstep(.486-.5*pixel,.486+.5*pixel,abs(fract(course)-.5));
    float joints=max(gap.x,gap.y)*(1.-smoothstep(.15,.85,max(pixel.x,pixel.y)));
    float fleck=textureGrad(grain,p/5.,dx/5.,dy/5.).r-.5;
    float shade=1.-smoothstep(-6.,4.,pavement);
    vec3 tint=daylight?vec3(.46,.463,.47):vec3(.115,.145,.20);
    tint*=1.+.23*fleck+.14*soil-.23*joints-.34*shade;
    if(lobby<wings){
      float glow=exp(-abs(hall.y+66.)*.18)*(.73-.26*cos(hall.x*1.0134));
      tint+=daylight?vec3(.045):vec3(.45,.32,.18)*glow;
    }
    float laid=1.-smoothstep(.3,5.,pavement);
    c=mix(c,tint,laid);
    paveOver(vec3(.23*fleck,0.,0.),laid);
 }
 }
`;

export const westTerminalGLSL = `
float jointAt(float x,float halfWidth,float pixel){
 float p=max(.001,pixel);
 return (1.-smoothstep(halfWidth-.5*p,halfWidth+.5*p,abs(fract(x+.5)-.5)))*
   min(1.,2.*halfWidth/p)*(1.-smoothstep(.42,1.3,p));
}
vec3 westFinish(vec3 base,vec3 p,vec3 n,vec3 view,float sun,float sky){
 vec2 uv=${projection("p.xz", [terminal.x, terminal.z])};
 float across=uv.x-float(${terminal.hallAxis}), along=uv.y, h=p.y;
 bool hall=${inside(terminal.hall)};
 bool gallery=${terminal.galleries.map(inside).join("||") || "false"};
 bool apron=${inside(terminal.apron)};
 if(!(hall||gallery||apron)||abs(n.y)>.48)return base;
 // Measure bay spacing along the real plane, including the diagonal wings.
 vec3 tangent=normalize(vec3(-n.z,0.,n.x));
 float u=dot(p-vec3(${terminal.x},0.,${terminal.z}),tangent);
 float px=max(.002,fwidth(u)),py=max(.002,fwidth(h));
 float head=along< -46.?19.55:26.7-abs(across)*.154;
 float metal=jointAt(u/1.48,.008,px/1.48);
 float seam=jointAt(h/.72,.014,py/.72);
 float relief=1.-.4*metal-.22*seam+.04*cos(floor(u/1.48)*.65);
 vec3 light=daylight?vec3(.69,.78,.9)*(.74+.26*sky)+sun*vec3(.56,.45,.32):vec3(.21,.3,.475);
 vec3 aluminium=vec3(.6,.64,.65)*relief*light;
 vec3 concrete=vec3(.43,.438,.433)*light*(.81+.19*smoothstep(2.,5.,h))*(1.-.29*jointAt(u/5.,.006,px/5.));
 bool upper=hall&&h>11.95;
 bool entrance=hall&&along< -45.&&abs(across)<16.&&h<11.;
 bool ribbon=gallery&&h>12.2&&h<16.55;
 if(!(upper||entrance||ribbon)){
   if(gallery&&h<10.9){
     float pier=jointAt(u/10.,.043,px/10.);
     float grille=jointAt(h/.17,.15,py/.17);
     return concrete*(.4+.12*grille+.48*pier+.17*smoothstep(3.,4.,h));
   }
   if(hall&&along< -11.&&h<11.95)
     return vec3(.56,.355,.215)*light*(1.-.5*jointAt(u/.14,.08,px/.14));
   return h<4.2?concrete:aluminium;
 }
 if(upper&&h>head-.69)return aluminium;
 float pitch=ribbon?1.68:float(${terminal.entrance.pitch});
 float sill=ribbon?12.2:entrance?3.2:12.1;
 float bay=floor(u/pitch);
 float fine=jointAt(u/pitch,.026,px/pitch);
 float post=jointAt(u/(pitch*4.),.014,px/(pitch*4.));
 float bar=jointAt((h-sill)/2.16,.016,py/2.16);
 vec3 ray=reflect(-view,n);
 float fresnel=pow(1.-clamp(dot(n,view),0.,1.),4.);
 float ripple=.5+.5*sin(bay*17.273);
 ray.y+=(ripple-.5)*.022;
 vec3 reflected=mix(vec3(.095,.176,.215),horizonColor(ray)*vec3(.64,.74,.81),smoothstep(-.16,.04,ray.y));
 float farSide=ribbon?5.8:12.;
 float offset=farSide/max(.2,dot(n,view));
 float back=u-offset*dot(tangent,view);
 float height=h-offset*view.y;
 float columns=jointAt(back/6.2,.027,px/6.2);
 float inner=jointAt(back/float(${terminal.entrance.pitch}),.026,px/float(${terminal.entrance.pitch}));
 float ceiling=ribbon?16.45:entrance?10.8:head-1.;
 float overhead=smoothstep(ceiling-.35,ceiling+.12,height);
 float floorLit=1.-smoothstep(sill-.3,sill+.16,height);
 float fixture=jointAt(back/(3.*float(${terminal.entrance.pitch})),.052,px/4.65)*smoothstep(ceiling-1.6,ceiling-.55,height);
 vec3 pine=vec3(.77,.48,.25)*(.86+.14*cos(back*6.));
 vec3 interior=mix(vec3(.26,.35,.37),pine,overhead);
 interior=mix(interior,vec3(.19,.21,.23),floorLit);
 interior*=1.-.5*columns-.26*inner;
 vec3 glass=daylight?mix(interior*.58,reflected,.58+.35*fresnel):interior*vec3(1.,.79,.58)+vec3(.14,.083,.045);
 glass*=.89+.15*ripple;
 glass+=vec3(1.,.76,.46)*fixture*(daylight?.19:1.25);
 if(!daylight)glass+=vec3(.46,.29,.12)*exp(-abs(h-ceiling+.56)*1.7);
 vec3 frame=mix(vec3(.12,.15,.17)*light,aluminium,post);
 return mix(glass,frame,max(post,max(fine,bar)));
}
`;
