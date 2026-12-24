import { Matrix4 } from "three";

// Rain on paving: a thin film that fills the pores and mirrors in long
// streaks, and still water in the hollows that mirrors like glass until a drop
// lands in it. wet-mirror.js supplies what there is to be seen in it.
export const wetUniforms = {
  // Film on the stone and level of the puddles, both from dry to soaked.
  roadFilm: { value: 0 },
  puddles: { value: 0 },
  rainClock: { value: 0 },
  // The mirrored light of the last drawing, and where that saw the world.
  wetImage: { value: null },
  wetClip: { value: new Matrix4() },
  wetShow: { value: 0 },
};
// The last drawing itself, small and with blurred levels, for the drops.
export const seenUniforms = { seenImage: { value: null }, seenReady: wetUniforms.wetShow };
// Set by the weather. optics.js calls it with every finished city.
export const wetStreet = { mirror: null };

export const wetGLSL = `
uniform float roadFilm,puddles,rainClock,wetShow;
uniform sampler2D wetImage;
uniform mat4 wetClip;
// Share of the ground under film, share under standing water.
struct Wet { float film,water; vec2 slope; };
// Value noise with rounded cells, \`metres\` wide.
float hollow(sampler2D noise,vec2 p,float metres){
 p=p/metres-.5;
 vec2 i=floor(p),f=p-i;
 return textureLod(noise,(i+.5+f*f*(3.-2.*f))/256.,0.).r;
}
// Rings around drops that fell into a cell of the ground.
vec2 rings(vec2 p,float side,float speed){
 vec2 cell=p/side,spot=floor(cell);
 float seed=fract(sin(dot(spot,vec2(12.9898,78.233)))*43758.5453),beat=rainClock*speed+seed*7.;
 float age=fract(beat);
 seed=fract(seed*31.7+floor(beat)*.618);
 vec2 from=(fract(cell)-.5-.24*sin(vec2(seed*91.,seed*57.)))*side;
 float r=length(from),front=(r-age*.5*side)/(.05*side);
 return from/max(.01,r)*exp(-front*front)*front*(1.-age)*(1.-age);
}
// Darkens the ground. \`low\` is how deep a place lies, from its shape: gutters
// and wheel tracks more than the crown of the road.
Wet damp(inout vec3 base,vec3 eye,sampler2D noise,vec2 slope,inout float gloss,float grit,float low,float amount){
 vec2 p=(cameraPosition-eye).xz;
 float away=length(eye),foot=away*away*.0011/max(.3,eye.y);
 Wet wet;
 wet.film=roadFilm*amount;
 // Large hollows, and an edge as soft as a pixel there is wide.
 float bed=.62*hollow(noise,p,4.6)+.38*hollow(noise,p.yx+37.,1.7)+.05*grit*(1.-min(1.,foot))+low;
 float line=1.02-.44*puddles,soft=.035+.20*min(1.,foot);
 wet.water=puddles<=0.?0.:smoothstep(line,line+soft,bed)*min(1.,2.*amount);
 // Soaked stone around a puddle is darker still.
 float soaked=wet.film*(.80+.20*smoothstep(line-.16,line,bed));
 base*=1.-(daylight?.42:.54)*soaked;
 // The highest grains stand out of the film.
 wet.film*=clamp(1.-1.6*grit,.25,1.);
 wet.slope=slope*mix(1.,.55,wet.film)*(1.-wet.water);
 if(foot<.08&&rainClock>=0.){
  vec2 drops=rings(p,.31,1.7)+rings(p.yx+7.3,.47,1.2);
  wet.slope+=drops*(.05+.22*wet.water)*roadFilm*(1.-smoothstep(.02,.08,foot));
 }
 gloss=mix(gloss,1.,max(.6*wet.film,wet.water));
 return wet;
}
// Lay the mirror over a finished colour.
vec3 mirrored(vec3 c,vec3 eye,Wet wet){
 float away=length(eye);
 vec3 view=eye/away;
 float cosine=clamp(view.y-dot(wet.slope,view.xz)*.5,.01,1.),graze=1.-cosine;
 float fresnel=.030+.970*graze*graze*graze*graze*graze;
 // Pores that stay open break the film, less so at a flat angle.
 float cover=max(wet.film*mix(.50,.86,graze*graze),wet.water);
 vec3 open=daylight?mix(vec3(.17),skyAway*skyAway,smoothstep(.04,.40,cosine)):vec3(.022,.021,.028);
 vec3 light=open;
 if(wetShow>0.){
  vec4 at=wetClip*vec4(cameraPosition-eye,1.);
  vec2 uv=at.xy/at.w*.5+.5;
  float rough=mix(.30,.012,wet.water)*(1.-.35*smoothstep(60.,300.,away));
  // Tilted facets look past the mirrored point, further up and down than
  // sideways.
  vec2 flat_=normalize(view.xz);
  vec2 lean=vec2(dot(wet.slope,vec2(-flat_.y,flat_.x)),dot(wet.slope,flat_));
  float far=clamp((textureLod(wetImage,uv,2.).a-.25)/.75,0.,1.);
  uv+=lean*vec2(.10,.34)*(.12+far)*mix(.3,1.,graze);
  float tall=rough*(.05+.55*far),wide=.0012+tall*.075;
  vec4 image=textureGrad(wetImage,uv,vec2(wide,0.),vec2(0.,tall));
  float known=smoothstep(.02,.2,image.a)*step(0.,at.w);
  vec2 edge=abs(uv-.5);
  known*=1.-smoothstep(.5,.6,max(edge.x,edge.y));
  light=mix(open,image.rgb/max(.02,image.a),known);
 }
 float share=min(1.,fresnel*cover*1.25)*exp2(-away*(.0011+weatherAir.y));
 return sqrt(mix(c*c,light,share));
}
`;
