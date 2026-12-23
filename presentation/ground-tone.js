import { tileSize } from "../domain/grid.js";
import { tones } from "../domain/paving-layers.js";

const tone = (k) => "vec3(" + tones[k].map((v) => v.toFixed(3)) + ")";

export const groundNightGLSL = `
// The same ground under street lamps. The night map holds their pools: only
// what is brighter than its own paint counts as light. Between the pools the
// stone keeps a trace of the sky, or it would pass for snow.
vec3 groundNight(vec3 lit,vec3 day){
 return day*(vec3(.180,.216,.278)+lit*smoothstep(.20,.62,lit.r)*vec3(1.24,.98,.68));
}
`;

// The drawn ground between the rooftops and the pavement. Coverage of the
// classes is sharpened to one pixel, so an edge is crisp at any height and
// hands over to the painted picture where a pixel outgrows its texels.
export const groundToneGLSL = `
${groundNightGLSL}uniform sampler2D cover;
vec4 classes=vec4(0.);
float edging=0.;
vec3 groundTone(vec3 picture,vec2 p,float pixel){
 edging=0.;
 float crisp=1.-smoothstep(.9,1.7,pixel);
 if(crisp<=0.)return picture;
 classes=textureLod(cover,p/${tileSize}.,0.);
 // A tile without its classes yet keeps the picture.
 if(classes.a<.5)return picture;
 vec3 w=clamp((classes.rgb-.5)*3.4/max(pixel,.02)+.5,0.,1.);
 vec3 low=mix(mix(${tone(0)},${tone(1)},w.x),mix(${tone(2)},${tone(3)},w.x),w.y);
 vec3 high=mix(mix(${tone(4)},${tone(5)},w.x),mix(${tone(6)},${tone(7)},w.x),w.y);
 vec3 c=mix(low,high,w.z);
 // Courses of long flags divide the setts of an open square.
 float square=w.z*w.y*(1.-w.x);
 if(square>.5){
   vec2 q=abs(fract(mat2(.99854,.05397,-.05397,.99854)*p/9.6)-.5)*9.6;
   vec2 flags=clamp((.3+.5*pixel-q)/max(pixel,.01),0.,min(1.,.6/pixel));
   c*=1.+.11*max(flags.x,flags.y);
 }
 // Lawns and gravel beds are held in by a strip of granite set on edge.
 vec3 rim=abs(classes.rgb-.5);
 if(rim.x<min(.2,min(rim.y,rim.z)+.02)){
   float d=rim.x*3.4;
   edging=clamp((.075+.5*pixel-d)/max(pixel,.01),0.,min(1.,.15/pixel));
   c=mix(c,vec3(.60,.595,.585),edging);
 }
 return mix(picture,c,crisp);
}
`;
