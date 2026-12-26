import * as T from "three";
import { drawOrder } from "./domain/draw-order.js";
import { daylight } from "./lighting.js";
import { waveTime, wakeUniforms } from "./look.js";
import { maxVessels } from "./ais-data.js";

// One narrow instanced patch per moving ship, from the stem to the end of
// the wake. Sea-level depth testing clips foam at raised quays. Suppress
// stale, drifting and astern wakes.
export function shipWash() {
  // A strip that widens with the wake, in shares of its width and length.
  const geometry = new T.PlaneGeometry(1, 1, 1, 4);
  geometry.rotateX(-Math.PI / 2);
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
    uniforms: { waveTime, daylight, waveField: wakeUniforms.waveField },
    vertexShader: `
    varying vec2 sea,at;
    flat varying vec4 ship;
    void main(){
      // Speed, half beam and length travel with the patch.
      vec2 size=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz));
      float t=position.z+.5;
      vec3 q=position;
      q.x*=mix(.16+instanceColor.g/size.x*1.6,1.,t);
      ship=vec4(instanceColor.rgb,size.y);
      at=vec2(q.x*size.x,t*size.y-3.);
      vec4 world=modelMatrix*instanceMatrix*vec4(q,1.);
      sea=world.xz;
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,
    fragmentShader: `
    uniform bool daylight;
    uniform float waveTime;
    uniform sampler2D waveField;
    varying vec2 sea,at;
    flat varying vec4 ship;
    void main(){
      float x=abs(at.x), y=at.y, power=ship.x, beam=ship.y, hull=ship.z;
      float aft=max(0.,y-hull*.94), last=ship.w-hull;
      // Foam stays where it was made: sample it in sea coordinates.
      vec4 lace=texture2D(waveField,sea/7.3)-.5;
      vec4 torn=texture2D(waveField,sea.yx/23.+vec2(.01,-.02)*waveTime)-.5;
      float grain=clamp(.42+1.5*lace.w+1.1*lace.z+1.4*torn.z,0.,1.);
      float side=beam*smoothstep(-1.,hull*.17,y)*(1.-.15*smoothstep(hull*.8,hull,y));
      // Bow wave: thrown off the stem and leaning back at the Kelvin angle,
      // broken into short feathered crests further out.
      float arm=side*.92+max(0.,y-hull*.05)*.30+torn.z*(1.5+.03*y);
      float feather=.55+.45*cos((y-x*1.41)*6.2832/(5.+3.5*power*3.)+torn.w*3.);
      float crest=exp(-abs(x-arm)/(.35+.10*beam+.013*y))*mix(1.,feather,smoothstep(.25,1.,y/hull));
      // A ship at rest only has the slap of the sea along her side.
      float way=smoothstep(.2,.4,power);
      crest*=way*smoothstep(-2.,2.,y)*(1.-smoothstep(hull*.6,hull+last*.75,y));
      float hem=exp(-max(0.,x-side)/(.22+.07*beam))*smoothstep(0.,3.,y)*(1.-smoothstep(hull*.92,hull*1.02,y));
      // Propeller race: dense behind the transom, then two fading seams.
      float width=beam*.62+aft*.05;
      float race=exp(-pow(x/width,2.)*1.7)*exp(-aft/(9.+last*.13))*step(.01,aft)*way;
      float seams=exp(-abs(x-width)/(.5+.022*aft))*smoothstep(0.,beam*2.,aft)*(1.-smoothstep(last*.35,last,aft))*.6*way;
      float foam=(crest*.95+hem*mix(1.6*(.6+.4*sin(waveTime*.9+y*.35)),.6,way)+race*1.5+seams)*(.25+1.15*grain);
      foam=smoothstep(.16,.95,foam)*max(power,.55*(1.-way));
      // Aerated water stays pale green long after the bubbles have gone.
      float milk=way*power*.34*exp(-pow(x/(width*1.25),2.))*(1.-smoothstep(last*.3,last,aft))*step(.01,aft);
      float alpha=min(.9,foam+milk*(1.-foam));
      if(alpha<.004)discard;
      vec3 white=daylight?vec3(.86,.94,.93)*skyLight:vec3(.34,.44,.52);
      vec3 green=daylight?vec3(.22,.45,.42)*skyLight:vec3(.06,.12,.16);
      gl_FragColor=vec4(mix(green,white,foam/max(.004,alpha)),alpha);
    }`,
  });
  const mesh = new T.InstancedMesh(geometry, material, maxVessels);
  mesh.renderOrder = drawOrder.shipWash;
  // Shader prewarming can compile the hidden mesh before the first
  // moving vessel. Three declares instanceColor only if it exists then.
  mesh.count = 0;
  mesh.instanceColor = new T.InstancedBufferAttribute(
    new Float32Array(maxVessels * 3), 3,
  ).setUsage(T.DynamicDrawUsage);
  mesh.frustumCulled = false;
  mesh.visible = false;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const m = new T.Object3D(),
    tint = new T.Color();
  function add(t, dist) {
    const still = !(t.speed >= 0.7);
    if (dist > (still ? 600 : 2600) || (!still && Math.cos(((t.fix.course - t.angle) * Math.PI) / 180) < 0.85)) return;
    const yaw = (t.angle * Math.PI) / 180;
    const tail = still ? 3 : Math.min(420, t.speed * 24 + t.width * 3),
      len = t.length + 3 + tail,
      offset = 0.5 * len - 0.5 * t.length - 3;
    m.position.set(
      t.x - Math.sin(yaw) * offset,
      0.03,
      t.z + Math.cos(yaw) * offset,
    );
    m.rotation.y = -yaw;
    m.scale.set(still ? t.width + 8 : t.width * 1.3 + len * 0.66, 1, len);
    m.updateMatrix();
    mesh.setMatrixAt(mesh.count, m.matrix);
    mesh.setColorAt(
      mesh.count++,
      tint.setRGB(
        (still ? 0.1 : Math.min(1, 0.2 + (t.speed - 0.7) * 0.2)) *
          Math.max(0, Math.min(1, (2600 - dist) / 800)),
        t.width / 2,
        t.length,
      ),
    );
  }
  function finish() {
    mesh.visible = mesh.count > 0;
    if (mesh.visible) {
      mesh.instanceMatrix.needsUpdate = true;
      mesh.instanceColor.needsUpdate = true;
    }
  }
  function dispose() {
    mesh.dispose();
    geometry.dispose();
    material.dispose();
  }
  return { mesh, add, finish, dispose };
}
