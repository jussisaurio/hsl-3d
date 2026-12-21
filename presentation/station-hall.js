import {
  coveredWidth,
  hall,
  hallLamps as lamps,
  soffit,
  officeTop,
} from "../domain/station-hall.js";
const f = (n) => n.toFixed(8);

// Shared by the street, platforms, buffer geometry and office façade.
export const hallCoordinates = `
vec2 westHallPosition(vec2 p){
 return mat2(${f(hall.c)},${f(hall.s)},${f(-hall.s)},${f(hall.c)})*
   (p-vec2(${f(hall.x)},${f(hall.z)}));
}`;
export const hallLighting =
  hallCoordinates +
  `
float westHallCover(vec2 p){
 return smoothstep(-4.,3.,p.y)*step(p.y,${f(hall.depth)})*
        step(p.x,0.)*step(${f(-coveredWidth)},p.x);
}
float westHallLight(vec2 p){
 vec2 pitch=vec2(${f(lamps.across)},${f(lamps.along)});
 vec2 d=p-vec2(${f(lamps.firstX)},${f(lamps.firstZ)});
 vec2 index=clamp(floor(d/pitch+.5),vec2(${f(1 - lamps.columns)},0.),vec2(0.,${f(lamps.rows - 1)}));
 vec2 delta=d-index*pitch;
 return exp(-dot(delta,delta)*${f(lamps.falloff)});
}`;

// Municipal north photo, rectified to 1200 x 335. Four rows centred at
// y=33, 85, 137 and 189. The source projects part of the rooftop plant
// onto two sections of the wall. Use clear bays to guide the glazing.
export const westOfficesGLSL =
  hallCoordinates +
  `
vec3 westOffices(vec3 base,vec3 p,vec3 n,vec3 view){
 vec2 q=westHallPosition(p.xz);
 if(abs(q.y)>.045||q.x>0.02||q.x< -${(hall.width + 0.03).toFixed(4)}||abs(n.z)<.96||p.y<${(soffit - 0.01).toFixed(3)}||p.y>${(officeTop + 0.01).toFixed(3)})return base;
 float u=-q.x;
 float z=(23.62-p.y)/3.533;
 float row=floor(z+.5);
 float cell=u/1.003;
 float x=fract(cell)-.5;
 float y=(z-row)*3.533;
 vec2 w=max(fwidth(vec2(cell,z*3.533)),vec2(.004));
 float frame=smoothstep(.454-.5*w.x,.454+.5*w.x,abs(x));
 float edge=1.-smoothstep(.59-.5*w.y,.59+.5*w.y,abs(y));
 float sill=1.-smoothstep(.035,.035+w.y,abs(y-.692));
 float join=1.-smoothstep(.006,.006+w.x,abs(x+.16));
 float bay=floor(cell);
 float seed=fract(sin(dot(vec2(bay,row),vec2(41.759,5.691)))*482.9);
 vec3 ray=reflect(-view,n);
 float sky=smoothstep(-.05,.14,ray.y+.018*sin(17.*ray.x));
 vec3 glass=mix(vec3(.096,.144,.171),horizonColor(ray)*vec3(.62,.715,.782),sky);
 float blind=step(.73,seed)*smoothstep(-.13,.01,.9-y-seed*1.14);
 glass=mix(glass,vec3(.563,.574,.546),blind*.78);
 if(!daylight){
   float room=floor(bay/3.);
   float lit=step(.615,fract(sin(room*3.42+row*18.78)*96.27));
   float ceiling=.35+.51*smoothstep(-.14,.44,-y+ray.y*.42);
   glass=glass*.54+mix(vec3(1.,.712,.45),vec3(.705,.824,.958),step(.65,seed))*lit*(ceiling+.24*blind);
 }
 glass*=.77+.28*seed;
 glass*=1.-.44*smoothstep(.4,.61,-y);
 vec3 metal=daylight?vec3(.235,.254,.258):vec3(.091,.118,.165);
 float err=max(step(21.,u)*step(u,36.),step(53.,u)*step(u,67.));
 vec3 panel=mix(base,metal,.61+.39*err);
 panel*=1.-.18*join-.21*exp(-abs(y-.78)*7.);
 panel+=sill*metal*.51;
 panel=mix(panel,mix(glass,metal*.58,frame),edge);
 float flashing=1.-smoothstep(.075,.075+w.y,abs(p.y-25.62));
 return mix(panel,metal*1.93,flashing);
}`;
