import { bookshopFrame } from "./presentation/bookshop-frame.js";
import { drawOrder } from "./domain/draw-order.js";
import {streetPhoto} from "./street-photo.js";
import * as T from "three";
import { lampGLSL, lampUniforms } from "./street-irradiance.js";
import { daylight } from "./lighting.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { atmosphereGLSL } from "./look.js";
import { facade, setGlass, glazingUniforms, glazingGLSL } from "./glazing.js";

import { nx, nz, point, piers, upper, aisle, entrance, shopfronts, shopBays } from "./domain/bookshop.js";
export { shopPage, openArcade } from "./arcade.js";

export function fittings() {
  const solids = [],
    glass = [];
  const bronze = [0.232, 0.208, 0.164],
    dark = [0.115, 0.123, 0.114],
    oak = [0.66, 0.47, 0.29],
    stone = [0.67, 0.656, 0.62],
    linen = [0.87, 0.843, 0.757],
    lamp = [1, 0.872, 0.679];
  function box(
    l,
    r,
    b,
    t,
    back,
    front,
    color,
    kind = 0,
    region = [0, 0, 0, 0],
  ) {
    const [x, z] = point((l + r) / 2, (back + front) / 2);
    const w = r - l,
      h = t - b,
      d = front - back;
    const matrix = new T.Matrix4().set(
      nz * w,
      0,
      nx * d,
      x,
      0,
      h,
      0,
      (b + t) / 2,
      -nx * w,
      0,
      nz * d,
      z,
      0,
      0,
      0,
      1,
    );
    (kind === 5 ? glass : solids).push({ matrix, color, kind, region });
  }
  // Sealed 6.4 m deep display interior. The surveyed street slopes
  // downhill by about 70 cm. Conceal this step behind a granite plinth.
  // Five rows of fourteen bays measured on the 642 x 418 rectification.
  // Place the sill pans ahead of the generic flat glazing and photo.
  const patina = [0.34, 0.372, 0.338],
    frame = [0.746, 0.745, 0.678];
  box(0.01, 40.04, 10.72, 31.12, 0.025, 0.213, patina);
  for (let i = 0; i <= upper.bays; i++) {
    const a = upper.start + i * upper.pitch;
    box(a - 0.097, a + 0.097, 10.72, 31.12, 0.202, 0.443, bronze);
    box(a - 0.052, a + 0.052, 10.72, 31.12, 0.438, 0.46, patina);
    if (i === upper.bays) continue;
    for (let j = 0; j < upper.rows; j++) {
      const b = upper.sill + j * upper.rise;
      box(a + 0.114, a + 2.665, b, b + 2.91, 0.222, 0.278, frame);
      box(a + 0.21, a + 2.569, b + 0.111, b + 2.806, 0.276, 0.29, dark, 6);
      box(a + 0.108, a + 2.67, b - 0.066, b + 0.04, 0.242, 0.447, patina);
      box(a + 0.108, a + 2.67, b - 0.095, b - 0.058, 0.425, 0.456, bronze);
      box(a + 0.108, a + 2.67, b + 2.911, b + 2.946, 0.22, 0.33, bronze);
    }
  }
  // Clear a central aisle through the shelf line to a deeper, lit hall.
  for (const [a, b] of [
    [0, aisle.left],
    [aisle.right, 40.09],
  ])
    box(a, b, 4.98, 10.72, -6.45, -6.32, linen);
  box(aisle.left, aisle.right, 9.12, 10.72, -6.45, -6.32, linen);
  box(25.4, 31, 5.1, 9.42, -12.1, -11.99, oak);
  box(25.4, 31, 9.15, 9.34, -12, -6.34, linen);
  box(25.4, 31, 5.08, 6.35, -12, -6.4, stone, 4);
  for (const a of [25.39, 30.81]) {
    box(a, a + 0.12, 5.08, 9.18, -12, -6.35, linen);
    for (let i = 0; i < 5; i++)
      box(a - 0.04, a + 0.16, 6.1, 9.16, -7.2 - i, -7.14 - i, oak);
  }
  for (let i = 0; i < 6; i++) {
    box(
      25.5,
      30.81,
      6.42 + i * 0.38,
      6.76 + i * 0.38,
      -11.95,
      -11.72,
      linen,
      2,
      [0, 96 + (i % 4) * 128, 1800, 124],
    );
    box(25.47, 30.82, 6.36 + i * 0.38, 6.42 + i * 0.38, -12, -11.69, oak);
    box(26.02, 30.2, 9.11, 9.16, -6.71 - i * 0.86, -6.63 - i * 0.86, lamp, 1);
  }

  for (const x of [0, 39.96]) box(x, x + 0.13, 5, 10.73, -6.42, 0.09, bronze);
  box(0.01, 40.08, 5.1, 6.35, -6.4, -3.19, stone, 4);
  box(0.05, 16.98, 5.02, 6.92, -3.18, 0.09, stone);
  box(16.95, 40.03, 5.05, 6.35, -3.19, 0.03, stone, 4);
  box(0, 40.08, 9.93, 10.04, -6.42, 0.2, linen);
  box(0, 40.08, 10.04, 10.72, -6.43, 0.23, bronze);
  box(0, 40.08, 10.64, 10.76, 0.21, 0.34, [0.324, 0.376, 0.33]);
  box(0.03, 40.05, 9.97, 10.06, 0.18, 0.27, dark);
  for (let i = 1; i < 30; i++)
    box(i * 1.345, i * 1.345 + 0.009, 10.06, 10.64, 0.225, 0.238, dark);
  box(19, 37, 10.051, 10.641, 0.24, 0.253, linen, 3, [0, 0, 2048, 88]);
  // A projecting glass display on the west and a sheltered entrance.
  function pane(l, r, b, z, doors = false) {
    box(l, r, b, 9.91, z - 0.025, z, linen, 5);
    for (const x of [l, r])
      box(x - 0.046, x + 0.046, b - 0.04, 9.97, z - 0.09, z + 0.062, bronze);
    for (const y of [b + 0.06, 9.84, ...(doors ? [8.76] : [])])
      box(l, r, y - 0.044, y + 0.044, z - 0.06, z + 0.055, dark);
    if (doors) {
      const x = (l + r) / 2;
      box(x - 0.038, x + 0.038, b, 8.76, z - 0.077, z + 0.068, bronze);
      for (const a of [x - 0.142, x + 0.142]) {
        box(
          a - 0.018,
          a + 0.018,
          6.91,
          7.77,
          z + 0.115,
          z + 0.148,
          [0.801, 0.648, 0.391],
        );
        for (const y of [7.03, 7.65])
          box(a - 0.016, a + 0.016, y, y + 0.03, z + 0.02, z + 0.14, bronze);
      }
      box(
        l + 0.07,
        r - 0.07,
        8.94,
        9.43,
        z + 0.017,
        z + 0.033,
        linen,
        2,
        [0, 850, 1024, 160],
      );
    }
  }
  box(16.85, 17.04, 6.1, 10, -3.32, 0.19, bronze);
  const stands = [];
  for (const run of shopfronts) {
    for (const { left, right, door, stand } of shopBays(run)) {
      pane(left, right, run.base, run.depth, door);
      if (stand) stands.push(stand);
    }
  }
  for (const x of piers) {
    box(x - 0.31, x + 0.31, 5.12, 9.96, -0.73, -0.125, stone);
    box(x - 0.32, x + 0.32, 5.11, 6.46, -0.75, -0.1, dark);
    box(x - 0.32, x + 0.32, 9.74, 9.96, -0.75, -0.1, bronze);
  }
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 24; i++) {
      const x = 0.86 + i * 1.66,
        z = -0.67 - j * 1.56;
      box(x - 0.17, x + 0.17, 9.857, 9.94, z - 0.17, z + 0.17, dark);
      box(x - 0.115, x + 0.115, 9.848, 9.861, z - 0.115, z + 0.115, lamp, 1);
    }
  // Rows of spines use one strip per shelf. Display books have independent
  // covers and page blocks for parallax through street glass.
  for (let i = 0; i < 22; i++) {
    const x = 0.25 + i * 1.8,
      z = -5.85 + (i % 3) * 0.07;
    if (x + 1.79 > aisle.left && x < aisle.right) continue;
    box(x, x + 0.045, 6.16, 9.14, -6.28, z + 0.04, oak);
    for (let j = 0; j < 7; j++) {
      const y = 6.25 + j * 0.407;
      box(x, x + 1.79, y, y + 0.044, -6.29, z + 0.04, oak);
      box(x + 0.05, x + 1.78, y + 0.045, y + 0.406, -6.26, z, linen, 2, [
        ((i * 3 + j) % 4) * 512,
        96 + 128 * ((i + j) % 4),
        505,
        124,
      ]);
    }
    box(x, x + 1.79, 9.13, 9.2, -6.3, z + 0.1, oak);
  }
  for (const [i, { x, y, z }] of stands.entries()) {
    box(x, x + 1.85, y, y + 0.52, z - 0.91, z, oak);
    for (let j = 0; j < 3; j++) {
      const h = y + 0.52 + j * 0.32,
        d = z - j * 0.305;
      box(x - 0.035, x + 1.89, h, h + 0.04, d - 0.33, d + 0.04, linen);
      for (let k = 0; k < 6; k++) {
        const a = x + 0.047 + k * 0.303,
          w = 0.165 + 0.035 * ((k + j + i) % 3);
        const title = (i * 7 + j * 3 + k * 5) % 16;
        box(
          a,
          a + w,
          h + 0.04,
          h + 0.285 + w * 0.3,
          d - 0.115,
          d - 0.044,
          linen,
          2,
          [title * 128 + 2, 642, 124, 188],
        );
      }
    }
  }
  return { solids, glass };
}
const vertexShader = `
 ${bookshopFrame}
 attribute float kind;
 attribute vec4 crop;
 varying vec3 p,n,base;
 varying vec2 st;
 flat varying float k;
 void main(){
  p=(instanceMatrix*vec4(position,1.)).xyz;
  if(kind==4.&&p.y>6.){
    // Use the same sloping plane across the full width of every slab.
    // The aisle rises slightly toward the rear to clear the terrain.
    float depth=shopCoords(p.xz).y;
    p.y=6.404-.016*(p.x-251.88)+.089*clamp(-depth/3.15,0.,1.);
  }
  n=normalize(mat3(instanceMatrix)*normal);
  base=instanceColor;
  st=(crop.xy+vec2(uv.x,1.-uv.y)*crop.zw)/vec2(2048.,1024.);
  k=kind;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`;
const fragmentShader = `
 ${bookshopFrame}
 uniform bool daylight,ready;
 uniform sampler2D grain,ink;
 varying vec3 p,n,base;
 varying vec2 st;
 flat varying float k;
 ${atmosphereGLSL}
 ${sunlightGLSL}
 ${lampGLSL}
 ${glazingGLSL}
 void main(){
  vec3 eye=cameraPosition-p;
  vec3 v=normalize(eye);
  vec2 localShop=shopCoords(p.xz);
  float x=localShop.x,z=localShop.y;
  float facing=dot(shopAxis,n.xz);
  float inside=1.-smoothstep(-.57,.14,z);
  float y=p.y;
  vec2 coord=vec2(x+z,y+z);
  float grit=texture2D(grain,coord*.24).r-.5;
  float stain=texture2D(grain,coord*vec2(.153,.011)).r-.5;
  vec3 color=base;
  float alpha=1.;
  if(k>5.5){
    vec3 ray=reflect(-v,n);
    float row=floor((y-11.)/${upper.rise});
    float col=floor((x-${upper.start})/${upper.pitch});
    float seed=fract(sin(row*13.+col*43.)*328.18);
    float blind=smoothstep(.57,.61,seed)*smoothstep(.0,.045,y-(12.2+row*${upper.rise}+seed*1.6)-.16*v.y);
    float sky=smoothstep(.12,.58,ray.y);
    vec3 env=streetImage(mix(daylight?vec3(.21,.26,.25):vec3(.049,.061,.099),horizonColor(ray),sky),p,n,vec2(.004*seed));
    float light=step(.73,fract(seed*7.));
    vec3 room=daylight?vec3(.16,.18,.184):mix(vec3(.061,.083,.127),vec3(.94,.677,.375),light);
    // Trace an inward ray to the ceiling grid or a back partition.
    float localY=y-(${upper.sill}+${upper.rise}*row);
    float slope=max(.02,-v.y);
    float ceiling=(3.24-localY)/slope;
    float back=4.8/max(.05,dot(shopAxis,v.xz));
    float t=min(ceiling,back);
    float across=x-t*dot(vec2(shopAxis.y,-shopAxis.x),v.xz);
    float inward=t*dot(shopAxis,v.xz);
    float cell=fract((across-${upper.start})/${upper.pitch});
    float band=fract(inward/2.4);
    float panel=1.-smoothstep(.0,.06,min(min(cell,1.-cell),min(band,1.-band)));
    float tube=(1.-smoothstep(.19,.225,abs(cell-.5)))*(1.-smoothstep(.05,.074,abs(band-.5)));
    room*=.76+.18*seed;
    if(ceiling<back){
      room*=.93-.29*panel;
      room+=vec3(.62,.54,.42)*tube*(daylight?.17:light);
    }else{
      room*=.8+.23*step(.38,cell);
    }
    float slats=1.-smoothstep(.043,.13,fwidth(y));
    room=mix(room,vec3(.26,.26,.226)+light*vec3(.44,.26,.144),blind*.81);
    room*=1.+blind*slats*.08*cos(y*95.);
    room*=.61+.39*smoothstep(.07,.38,min(localY,2.95-localY));

    color=mix(room,env,(daylight?.53:.16)+.34*pow(1.-clamp(dot(n,v),0.,1.),4.));
  }else if(k>4.5){
    vec3 r=reflect(-v,n);
    vec3 fallback=mix(daylight?vec3(.17,.24,.22):vec3(.087,.113,.135),horizonColor(r),smoothstep(.0,.45,r.y));
    vec3 env=streetImage(fallback,p,n,.002*vec2(sin(x*5.),sin(y*6.)));
    float edge=pow(1.-clamp(dot(n,v),0.,1.),4.);
    color=env*vec3(.88,.975,1.);
    alpha=(daylight?.37:.16)+.54*edge;
    if(z< -3. && abs(y-7.34)<.023 && abs(x-${entrance.center})<${entrance.width / 2 - 0.01}){
      alpha=.63;color=vec3(.88,.87,.803);
    }
  }else{
    vec3 pic=texture2D(ink,st).rgb;
    float sun=daylight?max(dot(n,sunVector),0.)*exposureAt(p,n,1.):0.;
    float skylight=(.78+.22*n.y)*(1.-.44*inside);
    vec3 streetLight=daylight?vec3(.73,.80,.92)*skylight+sun*vec3(.48,.408,.34):vec3(.234,.31,.466)*skylight;
    // The canopy shades the recessed windows. Keep street spill on
    // outward surfaces, fading through the first metres of the arcade.
    if(!daylight && z> -3.2 && y<12.)
      streetLight+=smoothstep(-3.2,.0,z)*localLamp(p,n,v,.08);
    vec2 d=mod(vec2(x-.86,z+.67)+vec2(.83,.78),vec2(1.66,1.56))-vec2(.83,.78);
    float spots=.46+.54*exp(-dot(d,d)*3.);
    vec3 warm=vec3(1.,.819,.568);
    vec3 light=streetLight+warm*(.34+.42*spots)*inside*(.85+.15*n.y);
    float contact=.57+.43*smoothstep(0.,.26,abs(y-6.15));
    if(k==2.&&ready&&facing>.97)color=pic;
    if(z< -5.3)light*=.8+.17*sin(x*1.04+y*.68);
    if(k==2.&&z< -5.3){
       float edge=fract((y-6.295)/.407);
       light*=.66+.34*smoothstep(.0,.17,min(edge,1.-edge));
    }
    if(y<9.91 && y>8.9 && n.y<-.9)light+=warm*.48*exp(-dot(d,d)*6.);
    if(base.r==.66)color*=.93+.065*sin(y*245.+.8*sin(x*2.9)+grit*.6);
    color*=light*contact*(1.+grit*.092+stain*.069);
    if(k==1.)color=vec3(1.,.969,.824);
    if(k==3.&&ready&&facing>.97){
      float glyph=smoothstep(.22,.83,pic.r);
      color=mix(vec3(.166,.176,.157)*light,daylight?vec3(.98,.976,.91):vec3(1.,.942,.799),glyph);
    }
    if(k==0.&&base.r<.3)color+=.12*pow(1.-abs(dot(v,n)),3.)*vec3(.77,.85,.89);
    if(k==4.&&n.y>.95){
      vec2 tile=fract(vec2(x,z)/.65);
      vec2 joint=min(tile,1.-tile);
      color*=.72+.28*smoothstep(.0,.012,min(joint.x,joint.y));
      color+=warm*.17*spots;
      color*=1.-.52*exp(-2.7*abs(z+.44)-2.4*shopPierDistance(x));
    }
  }
  gl_FragColor=vec4(airlight(eye,color),alpha);
 }`;
export function bookshopPrint() {
  const ready = { value: false },
    ink = { value: null };
  if (typeof document !== "undefined") {
    ink.value = streetPhoto("/kirjatalo.webp", false, () => {ready.value = true;});
  }
  return { ink, ready };
}

export function installBookshop(parent, grain, { ink, ready } = bookshopPrint()) {
  const group = new T.Group();
  parent.add(group);
  const { solids, glass } = fittings();
  for (const rows of [solids, glass]) {
    const g = new T.BoxGeometry();
    g.setAttribute(
      "kind",
      new T.InstancedBufferAttribute(
        Float32Array.from(rows, (r) => r.kind),
        1,
      ),
    );
    g.setAttribute(
      "crop",
      new T.InstancedBufferAttribute(
        new Float32Array(rows.flatMap((r) => r.region)),
        4,
      ),
    );
    const mat = new T.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        ...sunUniforms,
        ...lampUniforms,
        ...glazingUniforms,
        daylight,
        grain: grain ?? { value: null },
        ink,
        ready,
      },
      transparent: rows === glass,
      depthWrite: rows !== glass,
    });
    const mesh = new T.InstancedMesh(g, mat, rows.length);
    rows.forEach(({ matrix, color }, i) => {
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, new T.Color(...color));
    });
    mesh.name = rows === glass ? "Bookstore glass" : "Kirjatalo";
    if (rows === glass) mesh.renderOrder = drawOrder.bookshopGlass;
    else mesh.layers.enable(1);
    group.add(mesh);
  }
  setGlass(group, [
    facade(...point(20, 0.29), nx, nz, 39.2, upper.sill, 30.52, 0.62),
    ...shopfronts.map(({ start, pitch, bays, depth, base }) => {
      const span = pitch * bays;
      return facade(...point(start + span / 2, depth), nx, nz, span, base, 9.91);
    }),
  ]);
  return () => {
    setGlass(group, null);
    group.removeFromParent();
    for (const child of group.children) {
      child.geometry.dispose();
      child.material.dispose();
      child.dispose();
    }
    ink.value?.dispose();
  };
}
