// The folds of an outer ear, drawn for each pixel on the shallow shell that
// domain/face-shape.js gives it: the rolled rim, the furrow inside it, the
// second ridge that forks at the top, the bowl, the flap ahead of it and the
// lobe. auricle() returns the height in metres and how deep a place lies.
export const auricle = `
 // Forward and up from the middle of the ear, one at its outline.
 vec2 auricleAt(vec3 c){
   float up=(c.y-1.655)/.0305;
   return vec2((c.z+.005+(c.y-1.655)*.2)/(.0175*(up<0.?1.-.42*up*up:1.+.1*up)),up);
 }
 float auricle(vec3 c,out float shut){
   vec2 q=auricleAt(c);
   float r=length(q),back=smoothstep(.55,-.15,q.x),lobe=smoothstep(-.42,-.72,q.y);
   // The rim starts in the bowl, runs over the top and down the back.
   float rim=exp(-pow((r-.89)*8.5,2.))*max(back,smoothstep(.1,.5,q.y))*(1.-lobe);
   float furrow=exp(-pow((r-.7)*9.,2.))*back*(1.-lobe);
   vec2 fork=q-vec2(.16,.0);
   float ridge=exp(-pow((length(fork*vec2(1.,.86))-.5)*8.,2.))*smoothstep(.35,-.1,fork.x)*(1.-lobe);
   float bowl=1.-smoothstep(.16,.46,length((q-vec2(.24,-.12))*vec2(1.,.8)));
   float flap=exp(-dot((q-vec2(.72,-.16))*vec2(5.5,4.),(q-vec2(.72,-.16))*vec2(5.5,4.)));
   float notch=exp(-dot((q-vec2(.18,-.56))*5.5,(q-vec2(.18,-.56))*5.5));
   shut=clamp(.62*furrow+.95*bowl*(1.-flap)-.2*ridge,0.,1.);
   return .0024*rim+.002*ridge+.0022*flap+.0012*notch+.0008*lobe-.0014*furrow-.0042*bowl;
 }`;
