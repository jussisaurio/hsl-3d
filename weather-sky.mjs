import * as T from "three";
// Display-referred, like look.js. Only the sky plane passes depth at z = w.
// Short-circuit the veil at altitude to keep the regional map clear.
const screen = `
varying vec3 direction;
void main(){
 vec3 ray=vec3((position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.);
 direction=ray*mat3(viewMatrix);
 gl_Position=vec4(position.xy,1.,1.);
}`;
const stratus = `
varying vec3 direction;
uniform sampler2D noiseMap;
uniform vec2 drift;
uniform float cover,mist;
uniform bool day;
void main(){
 vec3 ray=normalize(direction);
 float up=clamp(ray.y,0.,1.);
 vec2 uv=(cameraPosition.xz+ray.xz*890./max(.09,up+.06)-drift)/98304.;
 mat2 rotate=mat2(1.63,1.22,-1.22,1.63);
 float mass=.54*texture2D(noiseMap,uv).r;
 uv=rotate*uv;mass+=.27*texture2D(noiseMap,uv).r;
 uv=rotate*uv;mass+=.13*texture2D(noiseMap,uv).r;
 uv=rotate*uv;mass+=.06*texture2D(noiseMap,uv).r;
 float light=pow(max(0.,dot(ray,vec3(.53517,.743294,.401379))),5.);
 float horizon=exp2(-7.*up);
 float edge=smoothstep(.72-.65*cover,.91-.65*cover,mass);
 vec3 veil=day?mix(vec3(.71,.771,.806),vec3(.37,.438,.52),mass):mix(vec3(.055,.078,.131),vec3(.183,.174,.198),mass);
 veil+=day?light*vec3(.185,.17,.14):vec3(.015,.006,0.);
 vec3 air=day?vec3(.76,.802,.82):vec3(.235,.191,.18);
 veil=mix(veil,air,clamp(.87*horizon+mist*.14,0.,1.));
 gl_FragColor=vec4(veil,min(.986,cover*(.45+.56*edge)+.24*mist*horizon));
}`;
const bounce = `
varying vec3 direction;
uniform float cover,mist;
uniform bool day;
void main(){
 float facing=normalize(direction).y;
 float low=1.-smoothstep(.0,.32,abs(facing));
 vec3 base=day?vec3(.07,.111,.157):vec3(.108,.105,.15);
 vec3 air=day?vec3(.728,.763,.795):vec3(.318,.278,.26);
 float haze=mist*low;
 gl_FragColor=vec4(mix(base,air,haze),(.18*cover+.084*haze)*(day?1.:.65));
}`;
export function skyLayer(scene, noise) {
  const uniforms = {
    noiseMap: { value: noise },
    day: { value: true },
    cover: { value: 0 },
    mist: { value: 0 },
    drift: { value: new T.Vector2() },
  };
  const geometry = new T.PlaneGeometry(2, 2);
  function plane(fragmentShader, order, depthTest) {
    const mat = new T.ShaderMaterial({
      vertexShader: screen,
      fragmentShader,
      uniforms,
      transparent: true,
      depthTest,
      depthWrite: false,
      toneMapped: false,
    });
    const mesh = new T.Mesh(geometry, mat);
    mesh.renderOrder = order;
    mesh.frustumCulled = false;
    mesh.visible = false;
    scene.add(mesh);
    return mesh;
  }
  const sky = plane(stratus, -10000, true),
    ambient = plane(bounce, 898, false);
  let prev;
  function hide() {
    sky.visible = ambient.visible = false;
  }
  function update(now, state, day, altitude, indoor) {
    hide();
    const dt = prev == null ? 0 : Math.min(1, Math.max(0, now - prev) / 1000);
    prev = now;
    const blend = dt ? 1 - Math.exp(-dt * 1.35) : 1;
    const fade = Math.max(0, Math.min(1, (1300 - altitude) / 650));
    uniforms.day.value = day;
    for (const k of ["cover", "mist"])
      uniforms[k].value += (state[k] * fade - uniforms[k].value) * blend;
    if (uniforms.cover.value < 0.005 && uniforms.mist.value < 0.005) return;
    const d = uniforms.drift.value;
    d.x += dt * state.windX;
    d.y += dt * state.windZ;
    sky.visible = true;
    ambient.visible = !indoor;
  }
  function dispose() {
    for (const mesh of [sky, ambient]) {
      mesh.removeFromParent();
      mesh.material.dispose();
    }
    geometry.dispose();
  }
  return { dispose, update, hide };
}
