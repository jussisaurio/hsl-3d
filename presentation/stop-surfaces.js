import { shelterPoster } from "../domain/shelter-poster.js";
import { shelterLayout } from "../domain/shelter.js";

// Instance attribute shared by the shelter builder and its shader.
// The second component always carries the stop's atlas slot.
export const finish = Object.freeze({
  frame: 0,
  light: 1,
  pole: 2,
  departure: 3,
  rearGlass: 4,
  contact: 5,
  map: 6,
  timetable: 7,
  header: 8,
  benchFloor: 9,
  sideGlass: 10,
  floor: 11,
  poster: 12,
  pool: 13,
  wood: 14,
});

const { slab, bench } = shelterLayout;
export const floorGLSL = `
      if((surface.x==${finish.benchFloor}.||surface.x==${finish.floor}.)&&N.y>.9){
        vec2 q=(st-.5)*vec2(${slab.length},-${slab.depth});
        float seam=abs(fract(q.x/${slab.length / 4}+.5)-.5);
        float fine=1.-smoothstep(.007,.009+.6*fwidth(q.x),seam);
        float grit=fract(52.982*fract(dot(floor(q*245.),vec2(.06711,.00584))))-.5;
        float cover=0.,feet=1.;
        if(surface.x==${finish.benchFloor}.){
          cover=exp(-max(0.,abs(q.x-${bench.x})-${bench.length / 2 - 0.06})*6.-abs(q.y-${bench.supportZ})*3.);
          ${bench.supports
            .map(
              (x) => `
          feet=min(feet,length(max(abs(q-vec2(${x},${bench.supportZ}))-vec2(${bench.supportWidth / 2},${bench.supportDepth / 2}),0.)));`,
            )
            .join("")}
        }
        base*=1.-.23*fine-.37*cover-.27*exp(-9.*feet)+grit*.17*(1.-smoothstep(.003,.012,fwidth(q.x)));
        if(!daylight)base+=vec3(.40,.345,.255)*(1.-.75*cover)*(.85+.15*cos(q.x*1.5));
      }`;

// Convert the fragment's bottom-up UV to a displacement in print pixels.
const paper=shelterPoster;
export const posterPinGLSL = `(uv*vec2(${paper.width},${paper.height})-vec2(${paper.x(0)},${paper.height-paper.y(0)}))-world.xz*vec2(${paper.scale},-${paper.scale})`;
