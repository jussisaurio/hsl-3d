// Invented gallery prints for shelters, columns and cabinets. Flat shapes
// with one antialiased edge each, so a whole poster costs a few dozen
// operations and no texture. `seed` is a small integer per panel.
export const posterArtGLSL = `
float inkEdge(float d){return clamp(.5-d/max(.0016,fwidth(d)),0.,1.);}
vec3 posterArt(vec2 uv,float seed){
 vec2 p=(uv-vec2(.5,.56))*vec2(1.,1.5);
 float design=mod(seed,5.),tone=mod(floor(seed/5.),3.);
 vec3 ground=tone<.5?vec3(.955,.92,.82):tone<1.5?vec3(.075,.20,.31):vec3(.90,.42,.25);
 vec3 a=tone<.5?vec3(.86,.25,.16):tone<1.5?vec3(.97,.72,.28):vec3(.98,.90,.76);
 vec3 b=tone<.5?vec3(.08,.27,.42):tone<1.5?vec3(.86,.44,.35):vec3(.16,.19,.33);
 vec3 c=ground;
 if(design<.5){ // Low sun over the archipelago
  c=mix(c,a,inkEdge(length(p-vec2(0.,.17))-.235));
  float sea=p.y+.10;
  c=mix(c,b,inkEdge(sea));
  float swell=abs(fract((p.y+.012*sin(p.x*26.+floor(p.y*22.)*2.))*22.)-.5)-.13;
  c=mix(c,a,inkEdge(max(max(swell,sea+.02),abs(p.x)-.235-.3*sea)));
  c=mix(c,b*.62,inkEdge(max(abs(p.x+.20)+.75*(p.y+.075)-.105,-.09-p.y)));
 }else if(design<1.5){ // Stacked arches
  vec2 q=vec2(p.x,max(0.,p.y+.12));
  float r=length(q);
  float ring=floor(r/.075);
  if(r<.45&&p.y>-.50)c=mix(c,mod(ring,3.)<.5?a:mod(ring,3.)<1.5?b:mix(a,ground,.55),inkEdge(max(r-.45,-.5-p.y)));
  c=mix(c,ground,inkEdge(r-.074));
 }else if(design<2.5){ // Quarter circle tiles
  vec2 q=p*4.,id=floor(q),f=fract(q);
  float h=fract(sin(dot(id,vec2(12.7,78.2))+seed)*4375.5);
  if(h<.5)f.x=1.-f.x;
  if(fract(h*7.)<.5)f.y=1.-f.y;
  c=mix(c,h<.36?a:h<.7?b:mix(a,b,.5),inkEdge((length(f)-.94)*.25));
  c=mix(c,ground,inkEdge((length(f)-.36)*.25));
 }else if(design<3.5){ // Spruces under a moon
  c=mix(c,a,inkEdge(length(p-vec2(.15,.27))-.13));
  for(int i=0;i<3;i++){
   float s=float(i),w=.30-.06*s;
   float x=fract(p.x/w+.31*s+.2)-.5;
   float tier=.34-.12*s-.05*sin(floor(p.x/w+.31*s+.2)*4.);
   float y=p.y+.26+.1*s;
   float edge=abs(x)*w-.42*w*clamp((tier-y)/tier,0.,1.)*(.62+.38*fract((tier-y)*9.));
   c=mix(c,mix(b,ground,.45-.22*s),inkEdge(max(y<0.?-.01:edge,y-tier)));
  }
 }else{ // Sails
  for(int i=0;i<4;i++){
   float s=float(i);
   vec2 q=p-vec2(-.27+.18*s,-.20+.05*mod(s,2.));
   float sail=max(max(-q.x-.02,-q.y),q.x*1.9+q.y-.46+.05*s);
   c=mix(c,mod(s,2.)<.5?a:b,inkEdge(sail));
  }
  c=mix(c,b,inkEdge(p.y+.21+.012*sin(p.x*31.)));
 }
 // A plain caption strip with a mark, an opening line and small print.
 float strip=inkEdge(uv.y-.135);
 vec3 foot=vec3(.965,.955,.93);
 foot=mix(foot,b,inkEdge(length((uv-vec2(.12,.068))*vec2(1.,1.5))-.04));
 foot=mix(foot,b,inkEdge(max(abs(uv.x-.49)-.27,abs(uv.y-.086)-.013)));
 foot=mix(foot,b,.6*inkEdge(max(abs(uv.x-.42)-.20,abs(uv.y-.048)-.006)));
 return mix(c,foot,strip);
}`;
