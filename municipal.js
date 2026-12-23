import { snowGLSL } from "./snow.js";
import { surveyVariant } from "./domain/survey-landmarks.js";
import { updateLandmarks, disposeLandmarks } from "./survey-landmarks.js";
import { tileSize, stationTile } from "./domain/grid.js";
import { prepareAtlas } from "./aerial-atlas.js";
import { clipSurvey } from "./survey-view.js";
import {streetPhoto} from "./street-photo.js";
import { westOfficesGLSL } from "./presentation/station-hall.js";
import { jettyGLSL } from "./jetty.js";
import { churchGLSL, churchRotation, centre as churchCentre } from "./island-church.js";
import { westTerminalGLSL } from "./west-terminal.js";
import {lampGLSL,lampUniforms} from "./street-irradiance.js";
import { uploadSlot } from "./uploads.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { facadeEngine } from "./facade-engine.js";
import { roofEngine } from "./roof-engine.js";
import { roofRow, roofTexels } from "./roof-kinds.js";
import { trimRoofs } from "./roofs.js";
import { disposeFronts, hasFront, openFronts, updateFronts } from "./street-fronts.js";
import { prepareSigns } from "./shop-signs.js";
import { recordTexels, styles } from "./wall-frames.js";
import { heightAt } from "./terrain.js";
import * as T from "three";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";

// Walls and roofs are drawn from the records the tile worker measured.
// Landmarks with their own finish still ask which faces lack survey
// photography, so their tiles keep the texture coordinates.
const vertexShader = `
attribute float wall;
flat varying float wallId;
varying vec3 world;
#ifdef DETAIL_FLAT
flat varying vec3 faceNormal;
#else
varying vec3 faceNormal;
#endif
#ifdef LANDMARK
varying vec2 st;
#endif
void main(){
 world=position;faceNormal=normal;wallId=wall;
 #ifdef LANDMARK
 st=uv;
 #endif
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
const fragmentShader = `
uniform sampler2D horizon,grain;
uniform vec2 origin;
uniform bool daylight;
varying vec3 world;
#ifdef DETAIL_FLAT
flat varying vec3 faceNormal;
#else
varying vec3 faceNormal;
#endif
${atmosphereGLSL}
${snowGLSL}
${sunlightGLSL}
${lampGLSL}
${facadeEngine}
${roofEngine}
flat varying float wallId;
#ifdef LANDMARK
varying vec2 st;
${westTerminalGLSL}
${churchGLSL}
${jettyGLSL}
#endif
#ifdef WEST_OFFICES
uniform sampler2D copperRoof;
${westOfficesGLSL}
#endif
void main(){
 vec3 eye=cameraPosition-world;
 vec3 n=normalize(faceNormal)*(gl_FrontFacing?1.:-1.);
 vec3 view=normalize(eye);
 vec2 coord=(world.xz-origin+1.6*n.xz)/${tileSize}.;
 float blocker=textureLod(horizon,coord,0.).r*255.;
 float openSky=smoothstep(-1.5,2.,world.y+2.-blocker);
 // Back-facing surfaces cannot receive direct sun. Skip all four depth taps.
 float facing=max(dot(n,sunVector),0.);
 float exposure=facing>0.?.04+.96*exposureAt(world,n,openSky):0.;
 float ambient=1.-.19*smoothstep(0.,18.,blocker-world.y);
 vec3 c;
 if(wallId>=0.)c=facade(wallId,world,n,view,facing/max(.02,facing)*exposure,ambient);
 else if(wallId<-1.5)c=roofing(-2.-wallId,world,n,view,exposure,ambient);
 // Soffits and the undersides of bridges between houses.
 else c=vec3(.36,.355,.35)*(daylight?vec3(.62,.70,.82)*ambient+vec3(.68,.57,.41)*facing*exposure:vec3(.15,.20,.335));
 #ifdef WEST_OFFICES
 // The long copper roof across Kaivokatu keeps its own aerial survey.
 float across=world.z-459.96+(world.x-110.)*.0476;
 if(world.x>110.&&world.x<194.&&across>0.&&across<9.8&&world.y>33.6&&world.y<35.3&&n.y>.5){
   vec2 atlas=(world.xz-vec2(104.,452.))/vec2(96.,24.);
   vec4 measured=texture2D(copperRoof,atlas);
   float edge=min(min(world.x-110.,194.-world.x),min(across,9.8-across));
   float mask=measured.a*smoothstep(.03,.61,edge)*(1.-smoothstep(220.,470.,length(eye)));
   measured.rgb*=daylight?vec3(.66,.74,.84)*ambient+vec3(.70,.585,.42)*facing*exposure:vec3(.22,.29,.45);
   c=mix(c,measured.rgb,mask);
 }
 #endif
 float sun=facing*exposure;
 #ifdef SNOW
 c=snowOn(c,n,daylight?sun:0.,world.xz);
 #endif
 #ifdef WEST_OFFICES
 c=westOffices(c,world,n,view);
 #endif
 #ifdef LANDMARK
 vec2 footprint=fwidth(st);
 bool placeholder=st.x<-.5||max(footprint.x,footprint.y)<.0000005;
 #endif
 #ifdef SUOMENLINNA
 c=jettyWall(c,world,n,view,sun);
 vec2 parish=${churchRotation}*(world.xz-vec2(${churchCentre.join(",")}));
 if(placeholder&&dot(parish,parish)<24.*24.&&world.y>11.8)
   c=churchFinish(parish,world.y,n,view,sun);
 #endif
 #ifdef WEST_TERMINAL
 if(placeholder)c=westFinish(c,world,n,view,sun,openSky);
 #endif
 gl_FragColor=vec4(airlight(eye,c),1.);
}`;

// Pace the tile's programs and vertex buffers, one sheet per upload slot,
// before committing the tile atomically.
export async function stageMunicipal(parts, renderer, wanted, prepare, opening) {
  if (!renderer) return;
  for (const [step, part] of parts.entries()) {
    await uploadSlot(opening ? 64 : prepare && part.small ? 48 : 125, opening);
    if (!wanted()) return;
    prepare?.(step);
  }
}

// One table each for the walls and roofs of a tile. Offset every sheet's
// numbers to its own rows.
function mergeRecords(parts) {
  const total = (name) => parts.reduce((sum, part) => sum + part[name], 0);
  const wallRows = total("recordRows"), roofRows = total("roofRows");
  const walls = new Float32Array(wallRows * 256 * recordTexels * 4);
  const roofs = new Float32Array(roofRows * roofRow * 4);
  let row = 0, at = 0;
  for (const part of parts) {
    walls.set(part.records, row * 256 * recordTexels * 4);
    // A roof number addresses its record directly, so sheets start on a
    // multiple of the record size.
    const start = at * roofRow, planes = Math.ceil(start / roofTexels), shift = planes * roofTexels;
    for (let i = 0; i < part.planes; i++) part.roofs[(i * roofTexels + 2) * 4 + 3] += shift * 32;
    roofs.set(part.roofs.subarray(0, (part.roofRows * roofRow - (shift - start)) * 4), shift * 4);
    const { wall } = part;
    for (let i = 0; i < wall.length; i++)
      if (wall[i] >= 0) wall[i] += row * 256;
      else if (wall[i] < -1) wall[i] -= planes;
    row += part.recordRows;
    at += part.roofRows;
  }
  const table = new T.DataTexture(roofs, roofRow, Math.max(1, roofRows), T.RGBAFormat, T.FloatType);
  table.needsUpdate = true;
  return { walls: wallTexture(walls, wallRows), roofs: table };
}

// Foundations reach below the street. Storeys start at the pavement.
function wallTexture(records, rows) {
  for (let i = 0; i < records.length; i += recordTexels * 4) {
    const width = records[i + 6];
    if (!width) continue;
    const x = records[i] + records[i + 4] * width * 0.5, z = records[i + 1] + records[i + 5] * width * 0.5;
    const above = heightAt(x, z) - records[i + 2];
    if (width > 5 && hasFront(x, z)) records[i + 11] = styles.blank;
    const rise = Math.min(records[i + 7] - 2.4, above);
    // Penthouses and setbacks start on a roof. Keep that height, up to
    // 98 m, in the fraction of the style.
    records[i + 11] += Math.min(0.49, Math.max(0, -above) / 200);
    if (rise > 0) {
      records[i + 2] += rise;
      records[i + 7] -= rise;
    }
  }
  const map = new T.DataTexture(records, 256 * recordTexels, rows, T.RGBAFormat, T.FloatType);
  map.needsUpdate = true;
  return map;
}

export function mountMunicipal(entry, parts, map) {
  const variant = surveyVariant(entry.key);
  if (entry.key === stationTile) {
    entry.copper = streetPhoto("/roofs/kaivokatu.jpg", false, null, 8);
  }
  entry.city = [];
  entry.tables = mergeRecords(parts);
  entry.kits = parts.map((part) => part.kit);
  for (const { vertices, indices, boxes, normals, min, max, center, radius, wall } of parts) {
      openFronts(entry.key, { vertices, wall });
      const geo = new T.BufferGeometry();
      geo.setIndex(new T.BufferAttribute(indices, 1));
      geo.setDrawRange(0, indices.length);
      const buffer = new T.InterleavedBuffer(vertices, 5);
      geo.setAttribute(
        "position",
        new T.InterleavedBufferAttribute(buffer, 3, 0),
      );
      geo.setAttribute("uv", new T.InterleavedBufferAttribute(buffer, 2, 3));
      geo.setAttribute("normal", new T.BufferAttribute(normals, 4, true));
      geo.setAttribute("wall", new T.BufferAttribute(wall, 1));
      geo.boundingBox = new T.Box3(
        new T.Vector3(...min),
        new T.Vector3(...max),
      );
      geo.boundingSphere = new T.Sphere(new T.Vector3(...center), radius);
      const mat = new T.ShaderMaterial({
        defines: variant ? { [variant]: 1, LANDMARK: 1 } : {},
        vertexShader,
        fragmentShader,
        side: T.DoubleSide,
        uniforms: {
          daylight,
          ...lampUniforms, ...sunUniforms,
          roofLimit: { value: max[1] },
          grain: entry.ground.material.uniforms.grain,
          copperRoof: { value: entry.copper ?? null },
          horizon: { value: map },
          shopSigns: prepareSigns(),
          wallRecords: { value: entry.tables.walls },
          roofRecords: { value: entry.tables.roofs },
          origin: { value: new T.Vector2(entry.x * tileSize, entry.y * tileSize) },
        },
      });
      const mesh = new T.Mesh(geo, mat);
      mesh.layers.enable(1);
      clipSurvey(mesh, boxes, undefined, true);
      entry.city.push(mesh);
      entry.group.add(mesh);
  }
}
export function disposeMunicipal(entry) {
  disposeLandmarks(entry);
  disposeFronts(entry);
  entry.copper?.dispose();
  entry.tables?.walls.dispose();
  entry.tables?.roofs.dispose();
  entry.tables = entry.kits = null;
  for (const mesh of entry.city || []) {
    mesh.geometry.dispose();
    mesh.material.dispose();
  }
}

export function cityDetail(entry, x, z, distance, camera, renderer, baseReady) {
  if (!entry.city) return;
  prepareAtlas(entry, renderer, camera, baseReady);
  updateLandmarks(entry,x,z,distance);
  updateFronts(entry, camera?.position);
  trimRoofs(entry, camera);
}
