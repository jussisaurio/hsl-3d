import { tileSize } from "../domain/grid.js";
import { cover } from "../domain/paving-layers.js";
import { layerGLSL, metresGLSL } from "../paving.js";

// Close surface of the terrain between the modelled streets. The cover map
// says what lies there, the aerial survey says how light it is, and one
// material fetch supplies everything smaller than a metre.
export const groundDeclarations = `
uniform sampler2D cover;
struct Ground { vec3 colour; vec2 slope; float pores; float gloss; };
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
 float layer=${layerGLSL("asphalt")},metres=${metresGLSL("asphalt")},depth=1.;
 vec3 tint=vec3(.43,.437,.446);
 if(kind==${cover.slabs}){layer=${layerGLSL("slabs")};metres=2.4;tint=vec3(.55,.548,.538);}
 else if(kind==${cover.fan}){layer=${layerGLSL("fan")};metres=2.4;tint=vec3(.545,.53,.52);}
 else if(kind==${cover.rows}){layer=${layerGLSL("rows")};metres=2.4;tint=vec3(.55,.53,.518);}
 else if(kind==${cover.gravel}){layer=${layerGLSL("gravel")};metres=1.9;tint=vec3(.61,.555,.465);}
 else if(kind==${cover.ballast}){layer=${layerGLSL("gravel")};metres=3.4;tint=vec3(.41,.385,.36);depth=1.5;}
 else if(kind==${cover.rock}){metres=5.;tint=vec3(.52,.49,.47);}
 bool lawn=kind==${cover.grass}||(kind!=${cover.fan}&&kind!=${cover.rows}&&green>.62);
 vec3 m=material(lawn?${layerGLSL("turf")}:layer,q/metres,qx/metres,qy/metres);
 Ground g;
 g.slope=m.yz*depth;
 g.pores=.1*soil+.9*field;
 g.gloss=.2;
 float rake=daylight?sunny*dot(g.slope,sunVector.xz):-.3*g.slope.y;
 if(lawn){
   // Turf keeps its photographed colour. Bare trodden soil shows through.
   float tufts=textureGrad(grain,p/72.,dx/72.,dy/72.).r-.5;
   float bare=smoothstep(.12,.34,tufts+.6*field)*(1.-green);
   vec3 turf=c*mix(vec3(.80,.92,.62),vec3(1.10,1.06,.88),.55+tufts+.5*m.x);
   g.colour=mix(turf,daylight?vec3(.46,.40,.31)*(.5+.95*lum):c*vec3(1.1,1.,.86),bare*.6);
   g.colour*=1.+1.7*m.x+.35*rake+.24*tufts;
   g.slope*=.4;
 }else{
   float stain=.10*field+.05*soil;
   vec3 stone=daylight?tint*(.44+1.02*lum):c*tint*2.;
   stone*=1.+(kind==${cover.yard}?1.15:1.35)*m.x+.8*rake+stain;
   if(kind==${cover.yard}){
     // Yards are resurfaced in pieces, crack, and are cut for pipes.
     // A paver leaves strips five and a half metres wide.
     float pass=floor(q.x/5.5);
     vec2 at=vec2(q.x,q.y+fract(sin(pass*12.99)*4375.85)*70.);
     float day=floor(at.y/19.);
     vec2 own=fract(sin(vec2(pass+day*7.,pass*3.+day)*12.9898)*4375.85);
     vec3 slow=material(${layerGLSL("wear")},at/11.+own,qx/11.,qy/11.);
     float wide=max(length(qx),length(qy));
     float joint=max(scoreLine(abs(fract(q.x/5.5)-.5)*5.5-2.75,.016,wide),scoreLine(abs(fract(at.y/19.)-.5)*19.-9.5,.016,wide));
     stone*=(.97+.06*own.x)*(1.-.10*slow.z)*(1.-clamp(-slow.x*2.-.03,0.,.7))*(1.-.33*joint);
     g.pores+=.3*max(0.,-slow.x);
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
