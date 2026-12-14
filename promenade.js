import * as T from "three";

export const promenade = {
  timber: { value: null },
  hasTimber: { value: false },
};
let requested = false;
export function loadTimber() {
  if (requested) return;
  requested = true;
  new T.TextureLoader().load(
    "/ferry-wood.jpg",
    (texture) => {
      texture.wrapS = texture.wrapT = T.RepeatWrapping;
      texture.anisotropy = 4;
      promenade.timber.value = texture;
      promenade.hasTimber.value = true;
    },
    undefined,
    () => console.warn("Using plain ferry benches"),
  );
}
export const promenadeGLSL = `
uniform sampler2D timber;
uniform bool hasTimber;
vec3 promenadeSurface(vec3 base,vec3 p,float material, vec2 uv){
  vec2 q=abs(p.xz);
  if(material==27. || material==28.){
    float row=floor((q.y-6.1)/1.44);
    float age=fract(row*.384+p.z*.013+sign(p.x)*.31);
    vec2 wood=vec2((material==27.?p.y:q.y+p.y*.71)*.87+age,p.x*.52+age*3.);
    float grain=hasTimber?texture2D(timber,wood).r:.23;
    base*=clamp(.19+grain*3.4,.33,1.76)*(.8+.24*age);
    if(material==27.){
      // Three boards, dark rebates and steel heads through the bearers.
      vec2 m=uv*vec2(2.59,.56);
      float dy=.56/3.;
      float y=mod(m.y,dy);
      float aa=clamp(fwidth(m.y),.0005,.027);
      float joint=min(y,dy-y);
      base*=.26+.74*smoothstep(.002,.006+aa,joint);
      base+=.072*(1.-smoothstep(.0,.004+aa,abs(y-.009)));
      float dx=min(m.x,2.59-m.x);
      float r=length(vec2(dx-.122,y-dy*.5));
      float bolt=1.-smoothstep(.008,.014+aa,r);
      base=mix(base,vec3(.39,.42,.43)*(.52+.4*step(y,dy*.5)),bolt);
      base*=1.-.33*exp(-abs(r-.016)*320.);
      base*=.78+.22*smoothstep(.0,.18,m.y);
    }
  }else if(material==29.){
    // Grit in the painted deck and a polished strip down the aisle.
    float pixels=min(.1,fwidth(p.z)+fwidth(p.x));
    vec2 cell=floor(p.xz*114.);
    float grit=fract(52.982*fract(dot(cell,vec2(.06711,.005837))));
    float wear=hasTimber?texture2D(timber,p.xz*.19).r:.23;
    base*=.85+wear*.59+.37*(grit-.5)*(1.-smoothstep(.004,.032,pixels));
    base*=1.+.21*(1.-smoothstep(.18,.79,q.x));
    float dz=abs(q.y-6.82-1.44*clamp(round((q.y-6.82)/1.44),0.,4.));
    float contact=length(max(vec2(abs(q.x-2.04)-1.145,dz-.17),0.));
    base*=1.-.64*exp(-contact*6.);
    // Deck panel edges run clear of the seats.
    float seam=abs(q.x-.69);
    base*=1.-.41*(1.-smoothstep(.004,.01+pixels,seam));
  }
  return base;
}
`;
