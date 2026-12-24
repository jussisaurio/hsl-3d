import * as T from "three";
import { atlas } from "./domain/foliage-atlas.js";

// Trees from high above, where a crown is ten pixels wide or less: one point
// each, lit as a ball with a dark side. A point takes one vertex where a card
// takes seven, so all the parks of the city can keep their trees. Transforms
// and colours are those of the cards.
export const pointsFrom = 1180, pointsTo = 5200;
const reach = `${pointsFrom}.,${pointsFrom + 130}.`;
// The cached view of the city divides by its alpha, which tells how much of a
// pixel the map covers. A thin edge of a crown must cover fewer samples and yet
// leave that alpha at one, or every tree gets a bright rim. So trees come after
// the ground (afterGround) and only fill up what is missing.
export const afterGround = 0.75;
export const keepAlpha = {
  blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.ZeroFactor,
  blendSrcAlpha: T.OneMinusDstAlphaFactor, blendDstAlpha: T.OneFactor,
};
let material;
const size = new T.Vector4();
const vertex = new T.BufferGeometry();
vertex.setAttribute("position", new T.Float32BufferAttribute(3, 3));

function crownMaterial(species, uniforms) {
  return new T.ShaderMaterial({
    uniforms: { ...uniforms, pixels: { value: 1 } },
    alphaToCoverage: true,
    // Blended as well as covering fewer samples, each by the root of the share.
    // Beside the map's edge there is no ground, and a cached view that moves
    // has one sample only: both then still get the right colour.
    blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneMinusSrcAlphaFactor,
    blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor,
    vertexShader: `
    uniform float pixels;
    ${species}
    varying vec4 shade,sunny;
    varying vec3 toSun;
    varying vec4 ball;
    void main(){
      vec3 center=(modelMatrix*instanceMatrix)[3].xyz;
      float r=length(instanceMatrix[0].xyz),h=instanceMatrix[1].y;
      center.y${atlas.middle < 0 ? "-" : "+"}=${Math.abs(atlas.middle)}*h;
      vec3 eye=cameraPosition-center;
      float range=length(eye),far=range*(isShrub?2.:1.);
      float keep=smoothstep(${reach},far)*(1.-smoothstep(${pointsTo - 900}.,${pointsTo}.,far));
      if(keep<.02||center.y<-50.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;}
      eye/=range;
      float seed=seedOf(),bare=step(leafShare(),seed*.98+.01);
      sunny.a=daylight?exposureAt(center+vec3(0.,.4*h,0.),vec3(0.,1.,0.),1.):0.;
      vec3 right=normalize(vec3(eye.z,0.,-eye.x)+vec3(.00001,0.,0.)),up=cross(eye,right);
      toSun=vec3(dot(right,sunVector),dot(up,sunVector),dot(eye,sunVector));
      vec3 leaf=mix(leafColor(seed,.5)*.88,twigColor()*.85,bare);
      #ifdef SNOW
      leaf=mix(leaf,vec3(.70,.74,.79),snowCover*(bare>.5?.5:.85));
      #endif
      expose(leaf,eye*range,shade.rgb,sunny.rgb);
      gl_Position=projectionMatrix*viewMatrix*vec4(center,1.);
      // Seen from the side a crown is as tall as its height, from above as wide.
      vec2 half_=vec2(1.02*r,sqrt(r*r*eye.y*eye.y+.80*h*h*(1.-eye.y*eye.y)))*pixels/gl_Position.w;
      float most=max(half_.x,half_.y)+.5;
      gl_PointSize=2.*most;
      ball=vec4(most/half_,min(half_.x,half_.y),seed*40.);
      // Bare twigs let most of the ground through.
      shade.a=keep*mix(1.,.42,bare);
    }`,
    fragmentShader: `
    varying vec4 shade,sunny;
    varying vec3 toSun;
    varying vec4 ball;
    uniform bool daylight;
    void main(){
      vec2 q=(gl_PointCoord*2.-1.)*vec2(1.,-1.)*ball.xy;
      // Boughs stand out while they are wider than a pixel.
      float rough=smoothstep(2.,5.,ball.z);
      vec2 lump=vec2(sin(q.x*5.+ball.w)+sin(q.y*6.1-ball.w),sin(q.y*5.3+ball.w*1.7)+sin(q.x*6.7+ball.w));
      float rim=length(q)*(1.+.07*rough*lump.x);
      float cover=clamp((1.-rim)*ball.z+.5,0.,1.);
      if(cover<=0.)discard;
      vec2 n=q+.22*rough*lump;
      float ndl=dot(vec3(n,sqrt(max(0.,1.-dot(n,n)))),toSun);
      float sun=sunny.a*mix(.03,.97,smoothstep(-.25,.9,ndl))*(.90+.10*rough*lump.y);
      // The sky lights the top of the dark side. Mix that too, for a factor
      // on the shade would also brighten the haze in front of it.
      if(daylight)sun+=.06+.16*n.y;
      vec3 c=mix(shade.rgb,sunny.rgb,sun);
      gl_FragColor=vec4(c,sqrt(cover*shade.a));
      #ifdef CUTOUT
      if(gl_FragColor.a<.63)discard;
      gl_FragColor.a=1.;
      #endif
    }`,
  });
}
// Three draws anything with these fields once for each transform.
class Crowns extends T.Points {
  isInstancedMesh = true;
  morphTexture = null;
  constructor(cards) {
    super(vertex, material);
    this.name = "Crowns from afar";
    this.renderOrder = afterGround;
    this.count = cards.count;
    this.instanceMatrix = cards.instanceMatrix;
    this.instanceColor = cards.instanceColor;
    this.boundingSphere = cards.boundingSphere;
  }
  dispose() { this.dispatchEvent({ type: "dispose" }); }
  raycast() {}
}
export function crownsAfar(cards, species, uniforms, checkSamples) {
  material ??= crownMaterial(species, uniforms);
  const points = new Crowns(cards);
  points.visible = false;
  points.onBeforeRender = (renderer, _, camera) => {
    checkSamples(renderer);
    material.uniforms.pixels.value = .5 * renderer.getCurrentViewport(size).w * camera.projectionMatrix.elements[5];
    material.uniformsNeedUpdate = true;
  };
  return points;
}
export const pointMaterial = () => material;
