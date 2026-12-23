import * as T from "three";
import { daylight, season } from "./lighting.js";
import { atmosphereGLSL, waveTime } from "./look.js";
import berths from "./winter-berths.json";

// Small boats left in the water for the winter under a cover on a ridge pole.
// The berths lie along mapped piers where a hull floats clear, but which boats
// winter there is invented, so none carries a name, number or flag.
const stations = 11;
// Half beam, sheer and ridge along a nine metre hull, stern to bow.
const beam = (t) => 1.42 * Math.pow(Math.max(0, 1 - Math.pow(Math.max(0, t), 2.3)), 0.62) * (0.86 + 0.14 * Math.min(1, 1 + t));
const sheer = (t) => 0.72 + 0.20 * t * t + (t > 0 ? 0.22 * t : 0);
export function coveredBoat() {
  const xyz = [], part = [], index = [];
  // Rows run over the boat from one waterline to the other.
  for (let i = 0; i <= stations; i++) {
    const t = -1 + (2 * i) / stations, z = 4.5 * t, b = Math.max(0.03, beam(t)), s = sheer(t);
    // The cloth hangs between hoops and is pulled down at both ends.
    const ridge = s + 0.12 + 1.02 * (1 - Math.pow(Math.abs(t), 3.2)) - (i % 2 ? 0.07 : 0);
    const half = [[0.62 * b, -0.25, 0], [0.94 * b, 0.22, 0], [b, s, 0], [b + 0.06, s + 0.03, 1], [b + 0.05, s - 0.2, 1], [b + 0.07, s + 0.05, 1], [0.55 * b, s + 0.62 * (ridge - s), 1], [0, ridge, 1]];
    const row = [...half, ...half.slice(0, -1).reverse().map(([x, y, k]) => [-x, y, k])];
    for (const [x, y, k] of row) {
      xyz.push(x, y, z);
      part.push(k);
    }
    if (!i) continue;
    const n = row.length, o = i * n;
    for (let j = 1; j < n; j++) index.push(o - n + j - 1, o - n + j, o + j, o - n + j - 1, o + j, o + j - 1);
  }
  // Close the stern. The bow has already run out to a stem.
  for (let j = 1; j < 14; j++) index.push(0, j + 1, j);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute("part", new T.Float32BufferAttribute(part, 1));
  g.setIndex(index);
  return g;
}

const material = () => new T.ShaderMaterial({
  uniforms: { daylight, season, waveTime },
  side: T.DoubleSide,
  vertexShader: `
    attribute float part;
    uniform vec2 season;
    uniform float waveTime;
    varying vec3 p, q, tint;
    varying float cloth;
    void main(){
      q=position;
      cloth=part;
      // The covers come off and the boats go out in spring.
      vec4 at=instanceMatrix*vec4(position*step(season.x,.3),1.);
      float lift=waveTime*.9+instanceMatrix[3].x;
      at.y+=.03*sin(lift)+.012*position.x*sin(lift*.8+1.);
      p=(modelMatrix*at).xyz;
      tint=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
  fragmentShader: `
    uniform bool daylight;
    varying vec3 p, q, tint;
    varying float cloth;
    ${atmosphereGLSL}
    void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      if(dot(n,cameraPosition-p)<0.)n=-n;
      float fine=1.-smoothstep(.01,.05,length(fwidth(q)));
      vec3 c;
      if(cloth>.5){
        // Weathered tarpaulin with creases that fall from the ridge.
        float crease=sin(q.z*5.3+2.2*sin(q.z*1.7))*sin(q.y*3.+q.z);
        c=tint*(1.+.10*crease)*(.86+.14*smoothstep(.7,1.6,q.y));
        c*=1.-.4*fine*(1.-smoothstep(.012,.03,abs(fract(q.z*1.25)-.5)))*step(q.y,1.);
      }else{
        // White topsides over dark antifouling, with a line in the cover's colour.
        c=mix(vec3(.09,.10,.12),vec3(.80,.81,.79),smoothstep(.10,.13,q.y));
        c=mix(c,tint*.7,step(.50,q.y)*step(q.y,.57));
        c*=1.-.25*smoothstep(.45,.13,q.y);
      }
      vec3 light=daylight?vec3(.62,.69,.79)*skyLight*(.72+.28*n.y)+vec3(.55,.46,.36)*sunLight*max(0.,dot(n,sunVector)):vec3(.13,.17,.25)*(.7+.3*n.y);
      c*=light;
      #ifdef SNOW
      if(cloth>.5)c=snowCap(c,cameraPosition-p);
      #endif
      gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
    }`,
});

const covers = [[0.30, 0.36, 0.42], [0.20, 0.30, 0.25], [0.55, 0.56, 0.54], [0.17, 0.24, 0.40], [0.42, 0.38, 0.31]];
export function winterBoats(scene) {
  const geometry = coveredBoat(), paint = material(), pose = new T.Object3D(), colour = new T.Color();
  for (const { at, boats } of berths) {
    const mesh = new T.InstancedMesh(geometry, paint, boats.length);
    mesh.name = "Boats under winter covers";
    boats.forEach(([x, z, yaw], i) => {
      const size = 0.72 + 0.34 * (((x * 7.3 + z * 3.1) % 1 + 1) % 1);
      pose.position.set(x - at[0], 0, z - at[1]);
      pose.rotation.y = yaw + (i % 3 ? 0 : Math.PI);
      pose.scale.set(size * 0.95, size, size);
      pose.updateMatrix();
      mesh.setMatrixAt(i, pose.matrix);
      mesh.setColorAt(i, colour.setRGB(...covers[Math.floor(Math.abs(x * 1.7 + z)) % covers.length]));
    });
    mesh.computeBoundingSphere();
    mesh.layers.enable(1);
    const lod = new T.LOD();
    lod.position.set(at[0], 0, at[1]);
    lod.addLevel(mesh, 0);
    lod.addLevel(new T.Group(), 650, 0.08);
    scene.add(lod);
  }
}
