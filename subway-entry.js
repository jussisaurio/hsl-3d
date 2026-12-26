import { pictureOnly } from "./presentation/card-only.js";
import { makeSmaller } from "./presentation/smaller-pictures.js";
import { drawOrder } from "./domain/draw-order.js";
import * as T from "three";
import { portals, belt } from "./domain/station-entrances.js";
import { heightAt } from "./terrain.js";
import { addFootprints } from "./domain/footprints.js";
import { addRoom } from "./domain/indoors.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

// Each shaft reflects only the people on its own escalators.
const capacity = 5;
export const reflections = Object.fromEntries(portals.map(({code}) => [code, {
  riders: { value: new Float32Array(4 * capacity) },
  coats: { value: new Float32Array(3 * capacity) },
  occupants: { value: 0 },
}]));
export const treadPhase = { value: 0 };
let sheet;
function signs() {
  if (sheet) return sheet;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const g = canvas.getContext("2d");
  g.textBaseline = "middle";
  for (const p of portals) {
    const y = p.signY;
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
  sheet = pictureOnly(new T.CanvasTexture(canvas));
  makeSmaller(sheet);
  sheet.anisotropy = 4;
  return sheet;
}
// The stairs without a roof, exits O, Q and R, are drawn with entrance K, see presentation/open-stair-geometry.js.
const seen = 400;
let railed = false;
// Their plan comes when somebody is near enough to see them, not for a look from above.
async function openTheStairs(entry) {
  const { openRoom, railings } = await import("./domain/open-stairs.js");
  if (entry.retired) return;
  const leave = addRoom(openRoom), release = entry.releaseConcourse;
  entry.releaseConcourse = () => { leave(); release(); };
  if (railed) return;
  railed = true;
  // People in the street walk round the railings.
  addFootprints(railings(heightAt));
}
export function mountEntries(entry, ground, meshes, unpack) {
  for (const p of portals) {
    for (const role of ["solid", "glass", "behind"]) {
      const geometry = unpack(meshes[p.code][role]);
      const panes = role === "glass";
      const material = new T.ShaderMaterial({
        uniforms: {
          daylight,
          ...sunUniforms,
          treadPhase,
          ...reflections[p.code],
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
        float stepIndex=round((-position.z-${belt.top})/${belt.pitch});
        local.zy-=vec2(${belt.pitch},${belt.rise})*shift;
        local.z=clamp(local.z,-${belt.top + belt.pitch * belt.steps + 0.17},-${belt.top + 0.012});
        float j=clamp(stepIndex+shift,0.,${belt.steps.toFixed(1)});
        local.y=position.y+stepIndex*${belt.rise}-.0025+${belt.landing}-j*(${belt.drop}/${belt.steps.toFixed(1)});
      }
      P=(modelMatrix*vec4(local,1.)).xyz;
      // Far behind K lie the stairs without a roof. No lamp or tunnel there.
      if(position.z<-15.)local.z=-local.z;
      toEye=(cameraPosition-P)*mat3(modelMatrix);
      N=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
    }`,
        fragmentShader: `
    uniform sampler2D signs;
    uniform vec4 riders[${capacity}];
    uniform vec3 coats[${capacity}];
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
      vec3 light=daylight?skyTone+sun*sunTone:vec3(.27,.34,.49);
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
          for(int i=0;i<${capacity};i++){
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
      mesh.position.set(p.x, ground(p.x, p.z) + 0.01, p.z);
      if (panes) mesh.renderOrder = drawOrder.entryGlass;
      else mesh.layers.enable(1);
      if (role === "behind") (entry.sham ??= []).push(mesh);
      entry.group.add(mesh);
      entry.concourse.push(mesh);
      // Near by the stairs, from afar the slabs in their holes, which come first. The sun always sees the stairs.
      const { own } = meshes[p.code];
      if (own && role === "solid") mesh.onBeforeRender = (renderer, _, camera) => {
        const near = camera.isOrthographicCamera || camera.position.distanceTo(mesh.position) < seen;
        geometry.setDrawRange(near ? own.from : 0, near ? Infinity : own.to);
      };
    }
  }
  // Asked in every picture, also below ground, from where one may come up.
  const ask = () => {
    entry.nearStairs = undefined;
    openTheStairs(entry).catch(() => { setTimeout(() => { entry.nearStairs = ask; }, 20000); });
  };
  entry.nearStairs = ask;
}

export function reflectCommuter(r) {
  if (!r.riding) return;
  const p = r.entrance,
    data = reflections[p.code],
    n = data.occupants.value;
  if (n >= capacity) return;
  data.occupants.value++;
  const x = r.px - p.x,
    z = r.pz - p.z,
    c = Math.cos(p.yaw),
    s = Math.sin(p.yaw);
  const a = data.riders.value;
  a[4 * n] = x * c - z * s;
  a[4 * n + 1] = r.y - (heightAt(p.x, p.z) + 0.01);
  a[4 * n + 2] = x * s + z * c;
  a[4 * n + 3] = r.size;
  data.coats.value.set(r.coat, n * 3);
}
export function syncSteps(time) {
  for (const entry of Object.values(reflections)) entry.occupants.value = 0;
  treadPhase.value = (time / belt.seconds) % 1;
}
