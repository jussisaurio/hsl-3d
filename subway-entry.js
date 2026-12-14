import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

// Local +Z points out to the pavement. Door centres, footprint widths and
// directions from the HSL OSM extract, ways 86361765 and 86361769.
// Only the occupants of a single shaft affect its brushed stainless panels.
export const reflections = Array.from({ length: 2 }, () => ({
  riders: { value: new Float32Array(20) },
  coats: { value: new Float32Array(15) },
  occupants: { value: 0 },
}));
export const treadPhase = { value: 0 };
export const portals = [
  { code: "K", x: 106.22, z: 399.13, width: 4.82, yaw: 0.054 - Math.PI / 2 },
  { code: "L", x: 175.14, z: 395.48, width: 6.56, yaw: 0.054 + Math.PI / 2 },
];
// Signed horizontal distance in each oriented footprint's frame.
// Use the continuous distance for the free camera, including at corners.
export function entryDistance(x, z) {
  if (x < 100 || x > 182 || z < 385 || z > 409) return Infinity;
  let nearest = Infinity;
  for (const p of portals) {
    const dx = x - p.x,
      dz = z - p.z,
      c = Math.cos(p.yaw),
      s = Math.sin(p.yaw);
    const along = Math.abs(-dx * s - dz * c - 4.85) - 4.85;
    const across = Math.abs(c * dx - s * dz) - p.width / 2;
    nearest = Math.min(
      nearest,
      Math.hypot(Math.max(0, along), Math.max(0, across)) +
        Math.min(0, Math.max(along, across)),
    );
  }
  return nearest;
}
export function entryAt(x, z, margin = 0) {
  return entryDistance(x, z) <= margin;
}
export function entryLift(x, z) {
  const t = Math.max(0, Math.min(1, (2.5 - entryDistance(x, z)) / 1.48));
  return 4.93 * t * t * (3 - 2 * t);
}
export const cutEntries = portals
  .map(({ x, z, yaw, width }) => {
    const c = Math.cos(yaw),
      s = Math.sin(yaw);
    return `{
  vec2 d=pos.xz-vec2(${x},${z});
  float along=dot(d,vec2(${-s},${-c}));
  if(along>1.46&&along<9.19&&abs(dot(d,vec2(${c},${-s})))<${(width / 2 - 0.37).toFixed(3)})discard;
 }`;
  })
  .join("\n");

let sheet;
function signs() {
  if (sheet) return sheet;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const g = canvas.getContext("2d");
  g.textBaseline = "middle";
  for (const [i, p] of portals.entries()) {
    const y = i * 128;
    g.fillStyle = "#f1f0e9";
    g.fillRect(0, y, 1024, 128);
    g.fillStyle = "#cf1525";
    g.fillRect(0, y, 1024, 75);
    g.fillStyle = "#fff";
    g.font = "bold 66px Arial";
    g.fillText("M", 12, y + 42);
    g.font = "48px Arial";
    g.fillText("Rautatientori  Järnvägstorget", 91, y + 41, 600);
    g.font = "33px Arial";
    g.fillText("Central Railway Station", 715, y + 43, 288);
    g.fillStyle = "#10549b";
    g.fillRect(0, y + 75, 65, 53);
    g.fillRect(957, y + 75, 67, 53);
    g.fillStyle = "#fff";
    g.font = "bold 45px Arial";
    g.fillText(p.code, 17, y + 105);
    g.fillText(p.code, 973, y + 105);
    g.fillStyle = "#19314e";
    g.font = "bold 31px Arial";
    g.fillText("↓    Asematunneli    Stationstunneln", 94, y + 105);
  }
  g.fillStyle = "#d21b2c";
  g.fillRect(0, 256, 256, 256);
  g.fillStyle = "#fff";
  g.font = "bold 245px Arial";
  g.fillText("M", 25, 397);
  // An illustrated local transit diagram, not a routing interface.
  g.fillStyle = "#133969";
  g.fillRect(256, 256, 768, 256);
  g.fillStyle = "#faf6ed";
  g.fillRect(263, 302, 754, 203);
  g.font = "bold 28px Arial";
  g.fillText("Metro    •    Rautatientori", 284, 282);
  g.strokeStyle = "#dd301b";
  g.lineWidth = 7;
  g.beginPath();
  g.moveTo(276, 429);
  g.lineTo(425, 429);
  g.lineTo(486, 368);
  g.lineTo(820, 368);
  g.lineTo(893, 441);
  g.lineTo(993, 441);
  g.stroke();
  for (const [i, name] of [
    "Ruoholahti",
    "Kamppi",
    "Rautatientori",
    "Helsingin yliopisto",
    "Hakaniemi",
    "Sörnäinen",
  ].entries()) {
    const x = [297, 414, 554, 687, 808, 940][i],
      y = [429, 429, 368, 368, 368, 441][i];
    g.beginPath();
    g.arc(x, y, i === 2 ? 11 : 7, 0, Math.PI * 2);
    g.fillStyle = "#fff";
    g.fill();
    g.stroke();
    g.fillStyle = "#102645";
    g.font = "bold 15px Arial";
    g.fillText(name, x - 28, y + 27, 98);
  }
  sheet = new T.CanvasTexture(canvas);
  sheet.anisotropy = 4;
  return sheet;
}
const metal = [0.28, 0.302, 0.317],
  brass = [0.599, 0.467, 0.297],
  light = [1, 0.87, 0.61, 1],
  rubber = [0.076, 0.086, 0.091],
  stone = [0.417, 0.383, 0.37, 2],
  copper = [0.243, 0.411, 0.338, 3],
  glass = [0.22, 0.34, 0.36, 4],
  silver = [0.671, 0.703, 0.71],
  dark = [0.136, 0.16, 0.154],
  yellow = [0.967, 0.716, 0.12];
export function entryGeometry({ code, width }) {
  const opaque = [],
    transparent = [],
    half = width / 2,
    k = code === "K";
  const part = (g, x, y, d, color) => {
    if (g.index) g = g.toNonIndexed();
    g.translate(x, y, -d);
    const data = new Float32Array(g.attributes.position.count * 4);
    for (let i = 0; i < data.length; i += 4) data.set(color, i);
    g.setAttribute("paint", new T.BufferAttribute(data, 4));
    (color === glass ? transparent : opaque).push(g);
  };
  function box(x, y, d, w, h, l, color, tilt = 0) {
    part(new T.BoxGeometry(w, h, l).rotateX(tilt), x, y, d, color);
  }
  function sign(x, y, d, w, h, angle, rect) {
    const g = new T.PlaneGeometry(w, h).rotateY(angle);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++)
      uv.setXY(
        i,
        (rect[0] + uv.getX(i) * rect[2]) / 1024,
        1 - (rect[1] + (1 - uv.getY(i)) * rect[3]) / 512,
      );
    part(g, x, y, d, [1, 1, 1, 7]);
  }
  // Below-grade walls close the terrain cut on all four sides.
  box(0, -0.243, 0.705, width, 0.546, 1.81, stone);
  box(0, -2.62, 1.43, width, 4.76, 0.18, dark);
  // Continue under the slab to the mapped lower landings. The glimpse
  // into the connecting passage is architectural scenery.
  const lower = k ? 11.55 : 14.15;
  const rear = lower + 5;
  box(0, -2.26, rear, width, 4.28, 0.25, stone);
  box(0, -0.191, (rear + 9.13) / 2, width, 0.142, rear - 9.13, stone);
  box(0, -3.966, (rear + 9.34) / 2, width, 0.338, rear - 9.34, stone);
  for (const s of [-1, 1]) {
    box(
      s * (half - 0.14),
      -2.19,
      (rear + 9.22) / 2,
      0.56,
      4.12,
      rear - 9.22,
      stone,
    );
    box(s * (half - 0.76), -2.08, lower + 0.8, 0.37, 3.8, 0.52, metal);
    box(s * (half - 0.76), -1.026, lower + 0.8, 0.48, 0.115, 0.61, brass);
    box(s * (half - 0.76), -1.17, lower + 0.8, 0.44, 0.16, 0.54, light);
    box(
      s * (half - 0.448),
      -2.95,
      (rear + 9.22) / 2,
      0.103,
      0.38,
      rear - 9.22,
      brass,
    );
  }
  for (let d = 10; d < rear; d += 1.75) {
    box(0, -0.403, d, width - 0.6, 0.308, 0.21, metal);
    box(0, -0.575, d, width - 1.45, 0.048, 0.125, light);
  }
  box(0, -2.05, lower + 1.33, k ? 1.07 : 1.81, 3.83, 0.195, stone);
  box(0, -1.69, lower + 1.218, 0.73, 0.789, 0.041, metal);
  sign(0, -1.69, lower + 1.184, 0.702, 0.751, 0, [1, 257, 253, 254]);
  box(0, -1.47, lower, width - 1.65, 0.53, 0.158, dark);
  sign(0, -1.47, lower - 0.085, width - 1.7, 0.492, 0, [
    3,
    k ? 2 : 130,
    1018,
    124,
  ]);
  for (const s of [-1, 1]) {
    box(s * 0.675, -2.495, rear - 0.235, 1.327, 2.58, 0.14, metal);
    box(
      s * 0.675,
      -2.285,
      rear - 0.334,
      1.15,
      1.89,
      0.062,
      [0.32, 0.401, 0.412],
    );
  }
  box(0, -0.196, 9.079, width - 0.6, 0.15, 0.11, metal);
  box(0, -0.286, 9.06, width - 0.92, 0.043, 0.055, light);
  box(0, -4.41, 5.45, width, 0.26, 8.15, metal);
  box(0, 1.43, 9.4, width, 3.21, 0.26, stone);
  box(0, 2.973, 4.81, width, 0.286, 9.65, metal);
  box(0, 3.42, 4.8, width + 0.174, 0.735, 9.9, dark);
  box(0, 3.813, 4.8, width + 0.2, 0.087, 9.94, copper);
  for (let i = 0; i < 12; i++) {
    box(0, 3.107 + i * 0.054, -0.171, width + 0.12, 0.021, 0.082, metal);
    for (const s of [-1, 1])
      box(
        s * (half + 0.089),
        3.107 + i * 0.054,
        4.82,
        0.042,
        0.022,
        9.79,
        metal,
      );
  }
  for (let x = -half + 0.226; x < half; x += 0.55)
    box(x, 3.88, 4.8, 0.032, 0.06, 9.88, copper);
  for (let d = 0.43; d < 9.5; d += 1.17) {
    box(0, 2.788, d, width - 0.18, 0.081, 0.055, brass);
    box(0, 2.805, d + 0.22, width - 0.745, 0.043, 0.097, light);
  }
  box(0, 2.62, -0.062, width - 0.08, 0.532, 0.151, rubber);
  sign(0, 2.62, -0.146, width - 0.17, 0.497, 0, [3, k ? 2 : 130, 1018, 124]);
  for (const s of [-1, 1]) {
    const x = s * (half - 0.141);
    box(x, -1.96, 5.13, 0.561, 4.73, 8.47, stone);
    box(x, 0.222, 4.785, 0.269, 0.682, 9.68, stone);
    box(x, 2.661, 4.8, 0.289, 0.38, 9.69, brass);
    for (let i = 0; i <= 6; i++) {
      const d = 0.083 + i * 1.564;
      box(x, 1.482, d, 0.224, 2.997, 0.113, metal);
      box(x + s * 0.115, 1.498, d, 0.043, 2.902, 0.064, brass);
      if (i < 6) box(x, 1.493, d + 0.782, 0.031, 2.046, 1.49, glass);
    }
    for (const y of [0.569, 1.151, 2.444])
      box(x, y, 4.812, 0.193, 0.067, 9.521, brass);
    box(x, 3.402, -0.189, 0.079, 0.782, 0.074, metal);
    box(x, 3.888, -0.034, 0.112, 1.41, 0.112, metal);
    box(x, 4.49, -0.035, 0.662, 0.822, 0.14, rubber);
    for (const a of [0, Math.PI])
      sign(
        x,
        4.518,
        -0.035 - 0.073 * Math.cos(a),
        0.627,
        0.731,
        a,
        [1, 257, 253, 254],
      );
    // Bronze sliding door leaves pulled back from the landing.
    const leaf = s * (half - 0.552);
    box(leaf, 1.178, 0.123, 0.711, 2.234, 0.043, glass);
    for (const dx of [-0.383, 0.383])
      box(leaf + dx, 1.187, 0.123, 0.06, 2.362, 0.102, brass);
    for (const y of [0.158, 1.063, 2.263])
      box(leaf, y, 0.123, 0.769, 0.103, 0.106, brass);
    box(leaf - s * 0.28, 1.172, 0.044, 0.032, 0.396, 0.044, silver);
    box(s * (half - 0.431), 1.041, 5.092, 0.214, 0.133, 8.117, metal);
  }
  // Treads advance as rigid steps, with level comb plates at the landings.
  const clear = half - 0.42,
    split = k ? 0 : 0.81;
  for (const side of [-1, 1]) {
    const escalator = k || side === 1;
    const lane = side < 0 ? (split - clear) / 2 : (split + clear) / 2;
    const span = clear + side * -split;
    const w = span - (escalator ? 0.474 : 0.224);
    const dir = k && side > 0 ? 1 : -1;
    box(lane, 0.04, 1.431, span, 0.058, 0.489, [0.55, 0.59, 0.63, 8]);
    for (const sign of [-1, 1]) {
      const x = lane + sign * (w / 2 + 0.088);
      const angle = -Math.atan(0.5);
      box(
        x,
        -1.602,
        5.508,
        0.098,
        1.137,
        8.166,
        escalator ? metal : stone,
        angle,
      );
      box(x, -0.978, 5.508, 0.115, 0.098, 8.208, rubber, angle);
      box(x, 0.91, 1.463, 0.111, 0.096, 0.857, rubber);
      box(x, 0.46, 1.411, 0.103, 0.902, 0.621, metal);
      box(x, 0.836, 1.11, 0.087, 0.127, 0.067, light);
      if (escalator) {
        part(new T.PlaneGeometry(0.099, 0.099), x, 0.627, 1.094, [
          0,
          0,
          0,
          dir < 0 ? 10 : 9,
        ]);
        box(
          x,
          -1.704,
          5.508,
          0.11,
          0.031,
          8.084,
          [0.77, 0.732, 0.645, 1],
          angle,
        );
      }
    }
    for (
      let j = escalator ? -1 : 0;
      j < (escalator && dir < 0 ? 22 : 21);
      j++
    ) {
      const d = 1.61 + j * 0.38;
      box(
        lane,
        -0.11 - j * 0.19,
        d,
        w,
        0.225,
        0.3799,
        escalator ? [0.395, 0.426, 0.433, dir < 0 ? 5 : 6] : stone,
      );
    }
    box(lane, -2.454, 5.412, w, 0.224, 8.66, dark, -Math.atan(0.5));
    box(lane, 0.077, 1.594, w, 0.015, 0.054, yellow);
  }
  for (let j = 0; j < 6; j++)
    box(0, 0.036, 0.509 + j * 0.063, width - 0.88, 0.014, 0.028, yellow);
  box(0, 1.415, 9.223, width - 0.55, 1.265, 0.08, dark);
  sign(0, 1.415, 9.17, width - 0.694, 1.145, 0, [258, 258, 764, 252]);
  return [mergeGeometries(opaque), mergeGeometries(transparent)];
}

export function mountEntries(entry, heightAt) {
  for (const p of portals) {
    entryGeometry(p).forEach((geometry, index) => {
      const panes = index === 1;
      const material = new T.ShaderMaterial({
        uniforms: {
          daylight,
          ...sunUniforms,
          treadPhase,
          ...reflections[p.code === "K" ? 0 : 1],
          signs: { value: signs() },
        },
        transparent: panes,
        depthWrite: !panes,
        side: panes ? T.DoubleSide : T.FrontSide,
        vertexShader: `
    uniform float treadPhase;
    attribute vec4 paint;
    varying vec4 tint;
    varying vec3 P,N,local,toEye;
    varying vec2 plate;
    void main(){
      plate=uv;tint=paint;
      local=position;
      if(paint.a==5.||paint.a==6.){
        float shift=treadPhase*(paint.a==5.?-1.:1.);
        float stepIndex=round((-position.z-1.61)/.38);
        local.zy-=vec2(.38,.19)*shift;
        local.z=clamp(local.z,-9.38,-1.622);
        float j=clamp(stepIndex+shift,0.,20.);
        local.y=position.y+stepIndex*.19-.0025+.069-j*(3.863/20.);
      }
      P=(modelMatrix*vec4(local,1.)).xyz;
      toEye=(cameraPosition-P)*mat3(modelMatrix);
      N=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
    }`,
        fragmentShader: `
    uniform sampler2D signs;
    uniform vec4 riders[5];
    uniform vec3 coats[5];
    uniform int occupants;
    uniform bool daylight;
    varying vec4 tint;
    varying vec3 P,N,local,toEye;
    varying vec2 plate;
    ${atmosphereGLSL}
    ${sunlightGLSL}
    void main(){
      vec3 eye=cameraPosition-P,V=normalize(eye);
      vec3 n=gl_FrontFacing?N:-N;
      float sun=max(dot(n,sunVector),0.)*exposureAt(P,n,1.);
      float under=smoothstep(.03,1.3,-local.z)*(1.-smoothstep(2.75,3.,local.y));
      float lamps=(.87+.13*cos((local.z+.65)*5.37))*under;
      vec3 light=daylight?vec3(.69,.78,.86)+sun*vec3(.66,.53,.4):vec3(.27,.34,.49);
      light+=vec3(1.,.79,.52)*lamps*(daylight?.21:.73);
      float depth=mix(.33,1.,smoothstep(-3.9,.35,local.y));
      float tunnel=smoothstep(8.,11.,-local.z);
      depth+=tunnel*(.38+.17*cos((local.z+10.)*3.59));
      light=mix(light,vec3(.94,.82,.68),tunnel);
      vec3 c=tint.rgb*light*depth;
      float alpha=1.;
      float detail=1.-smoothstep(16.,65.,length(eye));
      if(tint.a>8.5){
        vec2 q=2.*plate-1.;
        float radius=length(q);
        float mark=tint.a>9.5?max(abs(q.x)-.56,abs(q.y)-.145):min(max(abs(q.y-.31+abs(q.x)),abs(q.x)-.34),max(abs(q.x),abs(q.y+.05)-.45))-.107;
        vec3 led=tint.a>9.5?vec3(1.,.04,.012):vec3(.014,.964,.509);
        c=mix(vec3(.085,.091,.088),led,(1.-smoothstep(.76,.92,radius))*.29);
        c+=led*(1.-smoothstep(.0,.11,mark));
      }else if(tint.a>7.5){
        float grooves=local.x*97.;
        float ridges=cos(grooves*6.283)*(1.-smoothstep(.2,.8,fwidth(grooves)));
        float panel=abs(fract(local.x*3.)-.5);
        float seam=1.-smoothstep(.004,.016+fwidth(panel),panel);
        c*=.81+detail*(.106*ridges-.24*seam);
        c+=vec3(.12,.107,.081)*smoothstep(.35,.5,abs(plate.y-.5));
      }else if(tint.a>6.5)c=texture2D(signs,plate).rgb*(local.z < -8.?.79:(daylight?.95:1.04));
      else if(tint.a>4.5){
        float groove=local.x*97.;
        float rib=cos(groove*6.283)*(1.-smoothstep(.2,.8,fwidth(groove)));
        c*=.93+.18*rib;
        c+=vec3(.22,.203,.174)*smoothstep(.445,.499,abs(plate.x-.5))*depth;
        c*=N.y>.9?1.18:.57;
        if(N.y>.9){
          float width=clamp(.5*fwidth(plate.y),.012,.35);
          float nose=smoothstep(.932-width,.932+width,plate.y);
          c=mix(c,vec3(.97,.684,.111)*depth,nose*detail);
        }
      }else if(tint.a>3.5){
        vec3 r=reflect(-V,n);
        float sky=smoothstep(.03,.39,r.y);
        float edge=pow(1.-clamp(dot(n,V),0.,1.),4.);
        c=mix(c,horizonColor(r),.22+.47*sky);
        alpha=.24+.28*sky+.44*edge;
      }else if(tint.a>1.5){
        vec2 st=(abs(n.y)>.5?local.xz:vec2(local.x+local.z,local.y))*vec2(1.05,2.4);
        vec2 fw=max(fwidth(st),vec2(.001));
        vec2 joint=1.-smoothstep(vec2(0.),fw+.006,abs(fract(st+.5)-.5));
        float noise=fract(52.982*fract(dot(floor(st*149.),vec2(.06711,.00584))));
        c*=1.+(noise-.5)*.16*(1.-smoothstep(.004,.012,max(fw.x,fw.y)));
        if(tint.a<2.5)c*=1.-.24*max(joint.x,joint.y)*detail;
        else {
          // Patina accumulates along the standing seams and drip edges.

          float runoff=sin(local.x*123.+sin(local.z*.71))*sin(local.x*53.);
          float oxidation=sin(local.z*1.63+local.x*2.7)*sin(local.z*2.66-local.x*1.82);
          c*=.95+(.063*runoff+.057*oxidation+.043*cos(local.x*13.))*detail;
          c+=vec3(.017,.039,.028)*oxidation*detail;
        }
      }else if(tint.a>.5)c=tint.rgb*1.35;
      else{
        float spec=pow(max(0.,dot(n,normalize(V+sunVector))),52.);
        c+=sun*spec*.47;
        if(tint.r>.25&&local.y<1.17){
          float rail=local.y-.5*local.z;
          float strip=exp(-11.*abs(rail-1.51))+exp(-21.*abs(rail-1.03));
          c+=(vec3(.37,.349,.307)*strip+.14*pow(abs(n.y),3.))*depth;
        }
        c+=vec3(.27,.19,.12)*lamps*pow(abs(dot(n,V)),8.)*depth;
        if(abs(tint.r-.28)<.001 && abs(n.x)<.1 && local.z< -1.6 && local.z> -9.3 && local.y<1.){
          float seam=abs(fract(local.z*.76)-.5);
          c*=1.-.26*detail*(1.-smoothstep(.001,.008+fwidth(seam),seam));
          // Trace to an upright, blurred silhouette in the mirror plane.
          vec2 slope=toEye.yz/max(.015,abs(toEye.x));
          for(int i=0;i<5;i++){
            if(i>=occupants)break;
            vec4 r=riders[i];
            float dx=r.x-local.x;
            if(dx*toEye.x<=0.||abs(dx)>1.65)continue;
            vec2 uv=(local.yz-r.yz-abs(dx)*slope)/r.w;
            float body=length(vec2(uv.x-clamp(uv.x,.18,1.42),uv.y));
            float head=length(uv-vec2(1.66,0.));
            float shape=min(body-.17,head-.12);
            float blur=.12+abs(dx)*.19;
            vec3 coat=mix(vec3(.128,.15,.18),coats[i],smoothstep(.77,1.,uv.x));
            c=mix(c,coat*depth,.56*(1.-smoothstep(-blur,blur,shape))*detail);
          }
        }
      }
      gl_FragColor=vec4(airlight(eye,c),alpha);
    }`,
      });
      material.forceSinglePass = true;
      const mesh = new T.Mesh(geometry, material);
      mesh.rotation.y = p.yaw;
      mesh.position.set(p.x, heightAt(p.x, p.z) + 0.01, p.z);
      if (!panes) mesh.layers.enable(1);
      entry.group.add(mesh);
      entry.concourse.push(mesh);
    });
  }
}
