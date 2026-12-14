// The survey models the office block above tracks 12–19 as a solid prism.
// Raise the foot of the north and east faces in place. Retain all triangle
// ranges for replacement pages, and preserve the original UV scale.
export const soffit = 10.68;
export const hallCorners = [
  [9.71, 172],
  [92.72, 167.45],
  [94.76, 204.78],
];
export function openWestHall(data) {
  let faces = 0;
  for (let i = 0; i < data.length; i += 15) {
    if (data[i] < 9.6 || data[i] > 95 || data[i + 2] < 167 || data[i + 2] > 205)
      continue;
    let mask = 0,
      lo = -1,
      hi = -1;
    for (let j = i; j < i + 15; j += 5) {
      const n = hallCorners.findIndex(
        ([x, z]) =>
          Math.abs(data[j] - x) < 0.03 && Math.abs(data[j + 2] - z) < 0.03,
      );
      if (n < 0) {
        mask = 0;
        break;
      }
      mask |= 1 << n;
      for (let k = i; k < i + 15; k += 5) {
        if (
          data[j + 1] < 4 &&
          Math.abs(data[k + 1] - 25.86) < 0.05 &&
          Math.abs(data[j] - data[k]) < 0.01 &&
          Math.abs(data[j + 2] - data[k + 2]) < 0.01
        ) {
          lo = j;
          hi = k;
        }
      }
    }
    if ((mask !== 3 && mask !== 6) || lo < 0) continue;
    const du = (data[hi + 3] - data[lo + 3]) / (data[hi + 1] - data[lo + 1]);
    const dv = (data[hi + 4] - data[lo + 4]) / (data[hi + 1] - data[lo + 1]);
    for (let j = i; j < i + 15; j += 5) {
      if (data[j + 1] >= 4) continue;
      data[j + 3] += du * (soffit - data[j + 1]);
      data[j + 4] += dv * (soffit - data[j + 1]);
      data[j + 1] = soffit;
    }
    faces++;
  }
  return faces;
}

// Municipal north photo, rectified to 1200 x 335. Four rows centred at
// y=33, 85, 137 and 189. The source projects part of the rooftop plant
// onto two sections of the wall. Use clear bays to guide the glazing.
export const westOfficesGLSL = `
vec3 westOffices(vec3 base,vec3 p,vec3 n,vec3 view){
 vec2 q=mat2(.9985,.05475,-.05475,.9985)*(p.xz-vec2(92.72,167.45));
 if(abs(q.y)>.045||q.x>0.02||q.x< -83.16||abs(n.z)<.96||p.y<10.67||p.y>25.87)return base;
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

// Both the near room detector and its distant night batch saw parts
// of the projected rooftop as windows. Keep the underlying files intact.
export function excludeOfficeWindows(records, xyzOffset) {
  let next = 0;
  for (let i = 0; i < records.length; i += 8) {
    const k = i + xyzOffset,
      x = records[k],
      z = records[k + 2];
    if (
      x >= 9.68 &&
      x <= 92.76 &&
      Math.abs(z - 167.45 + 0.05481 * (x - 92.72)) < 0.095
    )
      continue;
    if (i !== next) records.copyWithin(next, i, i + 8);
    next += 8;
  }
  return records.subarray(0, next);
}
