export const waveTime = { value: 0 };
export const skyUniforms = {
  cloudDome: { value: null },
  domeReady: { value: false },
};

// The moon is about half a degree wide. Draw it 1.7 times larger, as it
// reads to the eye in a wide lens, and light the sphere from the real sun.
export const starsGLSL = `
vec3 nightLights(vec3 ray,vec3 sky){
  if(moonRay.y<-.03)return sky;
  const float radius=.0078;
  float c=dot(ray,moonRay);
  if(c<.96)return sky;
  float night=daylight?.0:skyParams.w;
  float phase=.5-.5*dot(moonRay,sunRay);
  sky+=vec3(.12,.135,.16)*night*phase*pow(max(0.,(c-.96)*25.),5.);
  vec3 right=normalize(cross(vec3(0.,1.,0.),moonRay));
  vec3 up=cross(moonRay,right);
  vec2 p=vec2(dot(ray,right),dot(ray,up))/radius;
  float r=length(p),aa=max(.02,fwidth(r));
  if(r>1.+aa)return sky;
  vec3 n=normalize(right*p.x+up*p.y-moonRay*sqrt(max(0.,1.-min(1.,r*r))));
  float lit=smoothstep(-.03,.16,dot(n,sunRay));
  float maria=.5+.25*sin(p.x*4.1+1.7*sin(p.y*3.2))+.25*sin(p.y*5.3+1.3*sin(p.x*4.7+.8));
  vec3 disc=vec3(.98,.96,.90)*(.76+.24*maria);
  float low=1.-smoothstep(.02,.32,moonRay.y);
  disc*=mix(vec3(1.),vec3(1.,.77,.52),low);
  // The unlit part stays behind the blue air in daylight.
  float strength=daylight?.42*(1.-.55*skyParams.y):1.;
  vec3 dark=daylight?sky:max(sky,sky*.8+vec3(.022,.026,.034)*night);
  return mix(sky,mix(dark,disc,lit*strength),1.-smoothstep(1.-aa,1.+aa,r));
}
`;

// How much of a colour the air hides, for `eye` metres from the point to the
// viewer, who stands at `height`. The contact shade needs it apart from the
// colours, in a pass that has none of the city's uniforms.
export const hazeGLSL = `
float hazeShare(vec3 eye,float height,bool day,float sunset,vec3 sun,float mist) {
 float rangeXZ=length(eye.xz);
 vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
 // A shallow view traverses far more of the marine boundary layer than
 // an aerial view. Vertical zooming should never wash out the whole map.
 float haze=1.-exp2(-rangeXZ*(.00010+.00017*(1.-abs(ray.y))));
 float aerial=smoothstep(.45,.94,-ray.y)*smoothstep(600.,2600.,height);
 haze=mix(haze, haze*.28,aerial);
 haze=mix(haze,1.,smoothstep(4200.,9400.,rangeXZ)*(1.-aerial));
 if(day) {
   // From the street, set the far end of a block apart from its corner.
   haze=1.-(1.-haze)*exp2(-rangeXZ*.00042*(1.-smoothstep(40.,320.,height)));
   // Looking into a low sun, the lit air hides the far end of the street.
   if(sunset>0.){
   float forward=pow(max(0.,dot(ray,sun)),6.);
   float low=(1.-smoothstep(60.,420.,height))*(1.-smoothstep(.2,.8,abs(ray.y)));
   haze=1.-(1.-haze)*exp2(-rangeXZ*sunset*low*(.0006+.0036*forward));
   }
 }
 return 1.-(1.-haze)*exp2(-rangeXZ*mist*(1.-aerial));
}`;
