import { tileSize } from "../domain/grid.js";
import { cover } from "../domain/paving-layers.js";
import { layerGLSL, metresGLSL } from "../paving.js";

// Close surface of the terrain between the modelled streets. The cover map
// says what lies there, the aerial survey says how light it is, and one
// material fetch supplies everything smaller than a metre.
export const groundDeclarations = `
uniform sampler2D cover;
struct Ground { vec3 colour; vec3 stone; vec2 slope; float pores; float gloss; };
Ground groundSurface(vec3 c,vec2 p,vec2 dx,vec2 dy,float soil,float field,float sunny,float near){
 vec3 k=textureLod(cover,p/${tileSize}.,0.).rgb;
 vec3 on=step(.5,k),rim=abs(k-.5);
 int kind=int(on.x+2.*on.y+4.*on.z+.5);
 // Distance to the nearest change of surface. The painted coverage falls
 // over about three metres.
 float border=min(rim.x,min(rim.y,rim.z))*3.4;
 float lum=dot(c,vec3(.3,.59,.11));
 float green=smoothstep(.0,.05,c.g-max(c.r,c.b));
 vec2 q=mat2(.99854,.05397,-.05397,.99854)*p;
 vec2 qx=mat2(.99854,.05397,-.05397,.99854)*dx,qy=mat2(.99854,.05397,-.05397,.99854)*dy;
 float layer=${layerGLSL("asphalt")},metres=${metresGLSL("asphalt")},unit=.05,depth=1.;
 vec3 tint=vec3(.43,.437,.446);
 if(kind==${cover.slabs}){layer=${layerGLSL("slabs")};metres=2.4;unit=.5;tint=vec3(.54,.545,.545);}
 else if(kind==${cover.fan}){layer=${layerGLSL("fan")};metres=2.4;unit=.16;tint=vec3(.500,.508,.515);}
 else if(kind==${cover.rows}){layer=${layerGLSL("rows")};metres=2.4;unit=.18;tint=vec3(.505,.51,.513);}
 else if(kind==${cover.gravel}){layer=${layerGLSL("gravel")};metres=1.9;unit=.10;tint=vec3(.61,.555,.465);}
 else if(kind==${cover.ballast}){layer=${layerGLSL("gravel")};metres=3.4;unit=.16;tint=vec3(.41,.385,.36);depth=1.5;}
 else if(kind==${cover.rock}){metres=5.;unit=.16;tint=vec3(.52,.49,.47);}
 bool lawn=kind==${cover.grass}||(kind==${cover.yard}&&green>.62);
 float reach=reachOf(dx,dy);
 vec3 m=detail(lawn?${layerGLSL("turf")}:layer,metres,lawn?.13:unit,q,qx,qy,reach);
 Ground g;
 g.stone=lawn?vec3(0.):m;
 g.slope=m.yz*depth;
 g.pores=.1*soil+.9*field;
 g.gloss=kind==${cover.yard}?1.:.3;
 float rake=daylight?sunny*dot(g.slope,sunVector.xz):-.3*g.slope.y;
 if(lawn){
   // Turf keeps its photographed colour. Bare trodden soil shows through.
   float tufts=.7*soil+.6*field;
   float bare=smoothstep(.12,.34,tufts+.6*field)*(1.-green);
   vec3 turf=c*mix(vec3(.80,.92,.62),vec3(1.10,1.06,.88),.55+tufts+.5*m.x);
   g.colour=mix(turf,daylight?vec3(.46,.40,.31)*(.5+.95*lum):c*vec3(1.1,1.,.86),bare*.6);
   g.colour*=1.+1.7*m.x+.35*rake+.24*tufts;
   g.slope*=.4;
 }else{
   float stain=.16*field+.06*soil;
   vec3 stone=daylight?tint*(.44+1.02*lum):mix(vec3(lum)*vec3(.92,1.,1.12),c,.62)*tint*2./(1.+.5*lum);
   // Among the grey granite some stones are red, as in the quarries nearby.
   if(kind==${cover.fan}||kind==${cover.rows})stone*=1.+vec3(.055,-.01,-.035)*smoothstep(.03,.13,m.x);
   stone*=1.+(kind==${cover.yard}?1.15:1.35)*m.x+.8*rake+stain;
   if(kind==${cover.yard}){
     // A paver leaves strips five and a half metres wide, with a faint seam.
     float pass=floor(q.x/5.5),wide=max(length(qx),length(qy));
     stone*=.985+.03*fract(sin(pass*12.99)*4375.85);
     stone*=1.-.13*scoreLine(abs(fract(q.x/5.5)-.5)*5.5-2.75+.05*soil,.012,wide);
     // Most yards are sound. Here and there one has cracked or been dug up.
     vec2 cell=floor(q/26.),own=fract(sin(cell*mat2(12.99,78.23,39.35,11.14))*4375.85);
     float worn=step(.74,own.x)*(1.-smoothstep(5.,12.,length(q-cell*26.-13.+own.yx*3.)));
     if(worn>0.&&reach<.07){
       float turn=6.28*own.y;
       mat2 lay=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
       vec3 slow=material(${layerGLSL("wear")},lay*q/11.,lay*qx/11.,lay*qy/11.);
       stone*=1.-worn*(.06*slow.z+clamp(-slow.x*1.3-.03,0.,.3));
     }
   }
   g.colour=stone;
 }
 // Grit, leaves and moss collect where one surface meets the next. Lawns
 // and gravel beds are held in by a strip of granite set on edge.
 float pixel=max(length(dx),length(dy));
 bool bed=rim.x<rim.y+.02&&rim.x<rim.z+.02;
 float dirt=(1.-smoothstep(.0,.42,border+soil*.4));
 g.colour*=1.-(lawn?.10:.20)*dirt;
 if(bed&&rim.x<.2){
   float strip=scoreLine(border,.075,pixel);
   vec3 granite=(daylight?vec3(.60,.585,.565)*(.5+lum):c*1.35)*(1.+.8*m.x+.2*soil);
   g.colour=mix(g.colour,granite,strip);
   g.colour*=1.-.4*scoreLine(border-.092,.014,pixel);
 }
 g.colour=mix(c,g.colour,near);
 g.slope*=near;
 return g;
}
`;
