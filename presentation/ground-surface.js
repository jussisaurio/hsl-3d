import { cover } from "../domain/paving-layers.js";
import { layerGLSL, metresGLSL } from "../paving.js";
import { senateGLSL } from "./senate-paving.js";

// Close surface of the terrain between the modelled streets. groundTone has
// looked up what lies there and its colour. One material fetch supplies
// everything smaller than a metre.
export const groundDeclarations = `
${senateGLSL}
struct Ground { vec3 colour; vec3 stone; vec2 slope; float pores; float gloss; };
Ground groundSurface(vec3 c,vec2 p,vec2 dx,vec2 dy,float soil,float field,float sunny,float near){
 vec3 k=classes.rgb;
 vec3 on=step(.5,k),rim=abs(k-.5);
 int kind=int(on.x+2.*on.y+4.*on.z+.5);
 // Distance to the nearest change of surface. The painted coverage falls
 // over about three metres.
 float border=min(rim.x,min(rim.y,rim.z))*3.4;
 vec2 q=mat2(.99854,.05397,-.05397,.99854)*p;
 vec2 qx=mat2(.99854,.05397,-.05397,.99854)*dx,qy=mat2(.99854,.05397,-.05397,.99854)*dy;
 float layer=${layerGLSL("asphalt")},metres=${metresGLSL("asphalt")},unit=.05,depth=1.;
 if(kind==${cover.slabs}){layer=${layerGLSL("slabs")};metres=2.4;unit=.5;}
 else if(kind==${cover.fan}){layer=${layerGLSL("fan")};metres=2.4;unit=.16;}
 else if(kind==${cover.rows}){layer=${layerGLSL("rows")};metres=2.4;unit=.18;}
 else if(kind==${cover.gravel}){layer=${layerGLSL("gravel")};metres=1.9;unit=.10;}
 else if(kind==${cover.ballast}){layer=${layerGLSL("gravel")};metres=3.4;unit=.16;depth=1.5;}
 else if(kind==${cover.rock}){metres=5.;unit=.16;}
 bool lawn=kind==${cover.grass};
 float reach=reachOf(dx,dy);
 vec2 laid=kind==${cover.slabs}?bond(q/.6)*.6:q;
 mat2 lie=mat2(1.);
 #ifdef STATION
 if(kind==${cover.fan}&&senateLaid(p,laid,lie)){layer=${layerGLSL("rows")};unit=.18;qx=dx*lie;qy=dy*lie;}
 #endif
 vec3 m=detail(lawn?${layerGLSL("turf")}:layer,metres,lawn?.13:unit,laid,qx,qy,reach);
 Ground g;
 g.stone=lawn?vec3(0.):m;
 g.slope=lie*m.yz*depth;
 g.pores=.1*soil+.9*field;
 g.gloss=kind==${cover.yard}?1.:.3;
 float rake=daylight?sunny*dot(g.slope,sunVector.xz):-.3*g.slope.y;
 if(lawn){
   // Bare trodden soil shows through where the lawn is thin.
   float tufts=.7*soil+.6*field;
   float bare=smoothstep(.20,.42,tufts+.6*field);
   vec3 turf=c*mix(vec3(.80,.92,.62),vec3(1.10,1.06,.88),.55+tufts+.5*m.x);
   g.colour=mix(turf,c*vec3(1.22,.93,1.18),bare*.6);
   g.colour*=1.+1.7*m.x+.35*rake+.24*tufts;
   g.slope*=.4;
 }else{
   float stain=.16*field+.06*soil;
   vec3 stone=c;
   // Among the grey granite some stones are red, as in the quarries nearby.
   if(kind==${cover.fan}||kind==${cover.rows})stone*=1.+vec3(.045,-.004,-.028)*smoothstep(.02,.12,m.x);
   stone*=1.+(kind==${cover.yard}?1.45:1.45)*m.x+.8*rake+stain;
   if(kind==${cover.slabs})stone*=1.+slabTone(q/.6,reach);
   if(kind==${cover.yard}){
     // A paver leaves strips five and a half metres wide, with a faint seam. It
     // stops somewhere along each, and the next load is a little different.
     float pass=floor(q.x/5.5),lot=fract(sin(pass*12.99)*4375.85),wide=max(length(qx),length(qy));
     float run=q.y/38.+lot*7.,load=fract(sin(pass*12.99+floor(run)*78.23)*4375.85);
     stone*=.95+.10*load;
     stone*=1.-.17*scoreLine(abs(fract(q.x/5.5)-.5)*5.5-2.75+.05*soil,.016,wide);
     stone*=1.-.14*scoreLine((abs(fract(run)-.5)-.5)*38.+.05*soil,.014,wide);
     // Most yards are sound. Here and there one has cracked or been dug up.
     vec2 cell=floor(q/26.),own=fract(sin(cell*mat2(12.99,78.23,39.35,11.14))*4375.85);
     float worn=step(.55,own.x)*(1.-smoothstep(5.,12.,length(q-cell*26.-13.+own.yx*3.)));
     if(worn>0.&&reach<.07){
       float turn=6.28*own.y;
       mat2 lay=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
       vec3 slow=material(${layerGLSL("wear")},lay*q/11.,lay*qx/11.,lay*qy/11.);
       stone*=1.-worn*(.06*slow.z+clamp(-slow.x*1.3-.03,0.,.3));
     }
   }
   g.colour=stone;
 }
 // Damp grit lies where one surface meets the next.
 float dirt=1.-smoothstep(.0,.34,border+soil*.4);
 g.colour*=1.-(lawn?.10:.13)*dirt;
 // Beside a gravel path the grass is trodden thin, and tufts stray into it.
 if(k.x>.5&&k.z<.5&&rim.y<rim.x&&rim.y<rim.z){
   float worn=1.-smoothstep(.05,lawn?.75:.32,border+soil*1.1+.35*field);
   g.colour=mix(g.colour,lawn?vec3(.43,.385,.30)*(1.+1.6*m.x):g.colour*vec3(.74,.84,.60),worn*(lawn?.62:.3));
 }
 g.colour=mix(g.colour,c*(1.+.8*m.x+.2*soil),edging);
 g.colour=mix(c,g.colour,near);
 g.slope*=near;
 return g;
}
`;
