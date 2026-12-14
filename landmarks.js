import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { orthoSlot } from "./ortho.js";
import { heightAt } from "./terrain.js";
import * as T from "three";
import { atmosphereGLSL } from "./look.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { daylight } from "./lighting.js";

// A mipmapped grain field supplies stone aggregate, weather stains and
// brushed metal variation without introducing subpixel noise.
const grains = new Uint8Array(256 * 256);
let seed = 574;
for (let i = 0; i < grains.length; i++) {
  seed = (seed * 16807) % 2147483647;
  grains[i] = seed >>> 23;
}
const grain = new T.DataTexture(grains, 256, 256, T.RedFormat);
grain.wrapS = grain.wrapT = T.RepeatWrapping;
grain.minFilter = T.LinearMipmapLinearFilter;
grain.magFilter = T.LinearFilter;
grain.generateMipmaps = true;
grain.needsUpdate = true;

// Match the colour space and sun direction of the streamed city.
const material = new T.ShaderMaterial({
  uniforms: {
    daylight,
    ...sunUniforms,
    aerial: orthoSlot(),
    grain: { value: grain },
    hands: { value: new T.Vector4() },
  },
  vertexShader: `
    attribute vec4 finish;
    varying vec4 surface;
    varying vec3 n, p;
    varying vec2 dial;
    void main() {
      p = (modelMatrix * vec4(position,1.)).xyz;
      n = mat3(modelMatrix) * normal;
      // Distant steps share an exact ramp with the shadow pass. Unfold
      // the treads and risers only when their profile can be resolved.
      if(finish.w>6.5 && finish.w<8.5){
        float nearWeight=1.-smoothstep(42.,95.,length(cameraPosition-p));
        p.y+=nearWeight*uv.x;
        if(uv.y==0.)n=mix(mat3(modelMatrix)*vec3(0.,.935,.355),n,nearWeight);
      }
      surface = finish;
      dial = uv * 2. - 1.;
      gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
    }`,
  fragmentShader: `
    uniform bool daylight;
    uniform vec4 hands;
    uniform sampler2D aerial,grain;
    ${atmosphereGLSL}
${sunlightGLSL}
    varying vec4 surface;
    varying vec3 n, p;
    varying vec2 dial;

    float hand(vec2 dir, float len, float width, float aa) {
      float d = length(dial - dir * clamp(dot(dial,dir),-.1,len));
      return 1. - smoothstep(width-aa,width+aa,d);
    }
    float joint(float phase,float halfWidth,float footprint){
      float w=max(.001,footprint);
      float d=abs(fract(phase+.5)-.5);
      float coverage=clamp((halfWidth+.5*w-d)/w,0.,min(1.,2.*halfWidth/w));
      return mix(coverage,2.*halfWidth,smoothstep(.32,.85,w));
    }
    float blocks(vec2 coord,vec2 widths){
      vec2 aa=fwidth(coord);
      coord.x+=.5*mod(floor(coord.y),2.);
      return max(joint(coord.x,widths.x,aa.x),joint(coord.y,widths.y,aa.y));
    }
    void main(){
      vec3 N = normalize(n);
      vec3 view = cameraPosition - p;
      vec3 L = normalize(vec3(.72,1.,.54));
      float sun = max(0.,dot(N,L))*exposureAt(p,N,1.);
      float ao = .67 + .33 * smoothstep(0.,6.,p.y);
      vec3 light = daylight ? vec3(.64,.7,.8) + vec3(.56,.49,.37)*sun :
        vec3(.34,.43,.58) + vec3(.47,.32,.16) * max(0.,.78-N.y)*(.9+.28*N.x);
      vec3 col = surface.rgb * light * ao;
      float kind = surface.w;
      vec2 q=(p.xz-vec2(730.96,437.06))*mat2(.99861,-.05272,.05272,.99861);
      vec2 plane=q+p.y*vec2(.714,-1.082);
      float grains=texture2D(grain,plane/6.4).r-.5;
      float flecks=texture2D(grain,plane/43.).r-.5;
      float wear=texture2D(grain,plane/703.).r-.5;
      float dirt=texture2D(grain,plane/2117.).r-.5;
      col*=1.+grains*.19+flecks*.081+wear*.052+dirt*.045;
      if(kind>9.5){
        float r=length(dial);
        float aa=max(.001,.5*length(fwidth(dial)));
        float a=atan(dial.y,dial.x);
        vec2 ticks=vec2(sin(a*6.)*r/6.,r-.84);
        float bead=length(vec2(sin(a*30.)*r/30.,r-.973));
        float minute=1.-smoothstep(.013-aa,.013+aa,bead);
        float outline=1.-smoothstep(.104-aa,.104+aa,length(ticks));
        float ring=1.-smoothstep(.012-aa,.012+aa,abs(r-.714));
        float fill=1.-smoothstep(.088-aa,.088+aa,length(ticks));
        float tick=1.-smoothstep(.024-aa,.024+aa,abs(ticks.x));
        vec3 black=vec3(.042,.062,.07);
        vec3 enamel=daylight?vec3(.91,.952,.96):vec3(1.,.817,.485)*1.24;
        float patina=texture2D(grain,vec2(dial.x*.036,dial.y*.004)).r-.5;
        col*=1.+.39*patina+.23*wear;
        col=mix(col,black,.65*max(ring,outline));
        col=mix(col,mix(enamel,black,tick),fill);
        col+=vec3(.98,.77,.398)*minute*(1.-smoothstep(.02,.096,aa));
        float h=dot(dial,hands.xy);
        float m=dot(dial,hands.zw);
        float wh=.053+.031*smoothstep(.15,.43,h)-.046*smoothstep(.43,.69,h);
        float wm=.034+.021*smoothstep(.18,.67,m)-.038*smoothstep(.67,.91,m);
        float border=max(hand(hands.xy,.665,wh+.028,aa), hand(hands.zw,.9,wm+.024,aa));
        float core=max(hand(hands.xy,.665,wh,aa),hand(hands.zw,.9,wm,aa));
        col=mix(col,black,max(border,1.-smoothstep(.117-aa,.117+aa,r)));
        col=mix(col,enamel,max(core,1.-smoothstep(.068-aa,.068+aa,r)));
      }else if(kind>8.5){
        // Oxidised sheets, narrow raised seams and run-off on the domes.
        vec2 sheets=(dial+1.)*vec2(24.,6.);
        vec2 aa=fwidth(sheets);
        float seam=joint(sheets.x,.022,aa.x);
        float edge=joint(sheets.x-.038,.013,aa.x);
        float overlap=joint(sheets.y,.012,aa.y);
        float runoff=texture2D(grain,sheets*vec2(.041,.0023)).r-.5;
        col*=vec3(1.09,1.,.945)*(1.+runoff*.31+wear*.3-.29*seam-.25*overlap+.22*edge);
        float spec=pow(max(0.,dot(N,normalize(L+normalize(view)))),13.);
        col+=vec3(.128,.152,.151)*spec*sun;
        if(!daylight)col+=vec3(.082,.083,.061)*(1.-smoothstep(.0,.65,N.y));
      }else if(kind>6.5){
        bool upper=kind>7.5;
        float phase=upper?(q.y-28.79)/.42:(q.y-40.)*(36./17.);
        float aa=fwidth(phase);
        float nose=joint(phase,.045,aa);
        float line=joint(phase-.118,.057,aa);
        float joins=joint(q.x*.64+.5*mod(floor(phase),2.),.006,fwidth(q.x)*.64);
        col*=.94-.24*nose+.105*line-.16*joins*(1.-smoothstep(.25,.68,aa));
        col*=1.+.14*wear+.08*dirt;
        if(!upper)col*=.72+.28*smoothstep(.0,3.8,31.43-abs(q.x));
      }else if(kind>4.5){
        vec4 photo=texture2D(aerial,vec2(p.x,1216.-p.z)/1216.);
        float luma=dot(photo.rgb,vec3(.27,.63,.1));
        if(kind>5.5){
          float gutter=blocks(q*vec2(.82,1.58),vec2(.006,.011));
          col*=1.-.33*gutter+.11*wear;
          // Use pavement variation away from roofs and surveyed traffic.
          if(N.y>.9)col*=mix(1.,clamp(.65+.59*luma,.77,1.15),photo.a);
          float baseShadow=length(max(abs(q)-vec2(11.9,29.3),vec2(0.)));
          col*=.67+.33*smoothstep(.1,2.4,baseShadow);
        }else{
          float jointMask=blocks(q*vec2(3.92,6.45),vec2(.029,.044));
          vec2 grid=(q-vec2(0.,97.))/3.07;
          vec2 w=fwidth(grid);
          float stripe=max(joint(grid.x,.021,w.x),joint(grid.y,.021,w.y));
          float r=length(q-vec2(0.,97.));
          // Retain mineral colour from the survey while attenuating the
          // shadows and statue baked into the original image.
          vec3 stone=clamp(photo.rgb*1.04,vec3(.35),vec3(.85));
          col=mix(col,light*stone,photo.a*.78*smoothstep(4.,8.,r));
          col*=.97-.32*jointMask+.14*stripe+.12*wear+.091*dirt;
          col*=.68+.32*smoothstep(4.,10.,r);
        }
      } else if (kind > 3.5) {
        // Enamel clock. Filter narrow minute marks as the tower recedes.
        float aa = max(.001, .5*length(fwidth(dial)));
        float r = length(dial);
        float a = atan(dial.y,dial.x);
        float marks = abs(sin(a * 6.)) * r / 6.;
        float ink = (1.-smoothstep(.025-aa,.025+aa,marks))*smoothstep(.72-aa,.72+aa,r);
        ink = max(ink,max(hand(hands.xy,.55,.047,aa), hand(hands.zw,.82,.029,aa)));
        ink = max(ink,1.-smoothstep(.085-aa,.085+aa,r));
        col = mix(daylight ? vec3(.93,.88,.77) : vec3(1.,.83,.47),vec3(.12,.13,.14),ink*(1.-smoothstep(.08,.33,aa)));
      } else if (kind > 2.5) {
        float angle=atan(N.x,N.z);
        vec2 above=vec2(dial.x*1.5,p.y*1.52);
        float lead=max(joint(above.x,.027,fwidth(above.x)),joint(above.y,.024,fwidth(above.y)));
        float rim=smoothstep(.58,1.,max(abs(dial.x),abs(dial.y)));
        if(daylight){
          vec3 reflection=reflect(-normalize(view),N);
          float fresnel=pow(1.-abs(dot(N,normalize(view))),4.);
          col=mix(vec3(.092,.132,.16),horizonColor(reflection),.24+.52*fresnel);
          col*=.92-.26*rim+.095*wear+.18*sun;
        }else{
          float bay=.59+.19*sin(7.*angle+2.)+.154*cos(angle*3.);
          float pool=smoothstep(-1.,.25,dial.y)*(1.-smoothstep(.4,.99,dial.y));
          float luminosity=bay*(.51+.61*pool)*(1.-rim*.66);
          col=mix(vec3(.077,.129,.19),vec3(1.22,.71,.302),luminosity);
        }
        col*=1.-.54*lead;
      } else if (kind > 1.5) {
        vec2 stone=vec2(abs(N.x)>.7?p.z:p.x,p.y);
        float seams=blocks(stone*vec2(.86,1.67),vec2(.008,.015));
        col*=1.-.38*seams+.17*wear+.12*dirt;
        if(q.y>53.&&q.y<56.){
          col*=.62+.38*smoothstep(9.8,12.6,p.y);
          col*=.78+.22*smoothstep(.125,.66,16.98-p.y);
          col*=1.+.16*(texture2D(grain,stone*vec2(.037,.0011)).r-.5);
        }
      } else if (kind > .5) {
        float spec = pow(max(0.,dot(N,normalize(L+normalize(view)))),24.);
        float edge = pow(1.-clamp(dot(N,normalize(view)),0.,1.),3.);
        col += vec3(.6,.81,1.)*(spec*.27+edge*.18)*(daylight?1.:.53);
      }
      gl_FragColor=vec4(airlight(view,col),1.);
    }`,
});

export const stationHands = material.uniforms.hands;
export const minerals = material.uniforms.grain;
const time = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Helsinki",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
let minute = -1;
export function updateClock() {
  const now = Date.now();
  if (minute === Math.floor(now / 60000)) return;
  minute = Math.floor(now / 60000);
  const [h, m] = time.format(now).split(":").map(Number);
  const hour = ((h + m / 60) * Math.PI) / 6,
    min = (m * Math.PI) / 30;
  material.uniforms.hands.value.set(
    Math.sin(hour),
    Math.cos(hour),
    Math.sin(min),
    Math.cos(min),
  );
}

const stone = [0xddd5c5],
  white = [0xfff9ed],
  shade = [0xb7ad9d],
  copper = [0x42695c, 1],
  bronze = [0x275659, 1],
  gold = [0xffcb65, 1],
  granite = [0xbb8068, 2],
  sill = [0x986557, 2],
  glass = [0x4d565a, 3],
  recess = [0x343b40],
  clock = [0xffffff, 4];

// Build in aligned local coordinates, then rotate each complete structure.
// Each landmark is one independently culled draw call.
const patinaDial = [0x52877d, 10],
  trim = [0x619789, 1],
  fold = [0x335b55, 1];
const fallbacks = [],
  supplements = [];
export function showFallbacks(heights = [], aerial = orthoSlot()) {
  material.uniforms.aerial = aerial;
  fallbacks.forEach((mesh, i) => (mesh.visible = !(heights[i] > 25)));
  supplements.forEach((mesh, i) => (mesh.visible = heights[i] > 25));
}
export function landmarks(scene) {
  const parts = [];
  function add(g, x, y, z, [hex, kind = 0], angle = 0) {
    const color = new T.Color(hex).convertLinearToSRGB();
    const data = new Float32Array(g.attributes.position.count * 4);
    for (let i = 0; i < data.length; i += 4) {
      color.toArray(data, i);
      data[i + 3] = kind;
    }
    g.setAttribute("finish", new T.BufferAttribute(data, 4));
    g.rotateY(angle);
    g.translate(x, y, z);
    parts.push(g);
  }
  function finish(x, z, detail = false) {
    const mesh = new T.Mesh(mergeGeometries(parts), material);
    mesh.rotation.y = 0.055;
    mesh.position.set(x, detail ? 0 : heightAt(x, z), z);
    mesh.layers.enable(1);
    scene.add(mesh);
    mesh.visible = !detail;
    (detail ? supplements : fallbacks).push(mesh);
    parts.length = 0;
    return mesh;
  }
  function box(x, y, z, w, h, d, c, rot = 0) {
    add(new T.BoxGeometry(w, h, d), x, y, z, c, rot);
  }
  function tube(x, y, z, r, h, c, r2 = r, sides = 12) {
    add(new T.CylinderGeometry(r2, r, h, sides), x, y, z, c);
  }
  function sides(fn) {
    for (let j = 0; j < 4; j++) {
      const a = (j * Math.PI) / 2,
        s = Math.sin(a),
        c = Math.cos(a);
      function panel(x, y, z, w, h, d, mat) {
        box(z * s + x * c, y, z * c - x * s, w, h, d, mat, a);
      }
      fn(panel, a, s, c);
    }
  }

  // Cathedral crossing and four porticoes. A closed triangular prism forms
  // each pediment, with separate copper slopes and stone raking cornices.
  box(0, 14, 0, 23, 28, 23, stone);
  box(0, 28.15, 0, 23.5, 0.5, 23.5, copper);
  sides((panel, a, s, c) => {
    panel(0, 10, 18, 22.8, 20, 13.2, stone);
    panel(0, 9.3, 24.64, 21.8, 15.2, 0.22, shade);
    panel(0, 5.3, 24.8, 5.6, 8.2, 0.45, white);
    panel(0, 5, 25, 4.4, 7.6, 0.38, recess);
    panel(0, 5, 25.25, 0.12, 7.6, 0.18, bronze);
    panel(0, 9.7, 24.95, 6.4, 0.51, 0.84, stone);
    panel(0, 0.63, 22, 25.7, 1.3, 18, shade);
    for (let i = -10; i <= 10; i += 4) {
      const x = s * 28 + c * i,
        z = c * 28 - s * i;
      tube(x, 1.68, z, 1.15, 0.88, stone);
      tube(x, 9.18, z, 0.93, 14.4, white, 0.75, 16);
      tube(x, 16.3, z, 0.79, 1, white, 1.19);
      panel(i, 16.84, 28, 2.4, 0.34, 2.4, stone);
    }
    panel(0, 18.55, 21, 24, 3.3, 17.4, stone);
    panel(0, 17.32, 21, 24.6, 0.48, 17.7, white);
    panel(0, 19.74, 21, 24.65, 0.3, 17.95, shade);
    panel(0, 20.18, 21, 25, 0.64, 18.3, white);
    const shape = new T.Shape();
    shape.moveTo(-12.4, 0);
    shape.lineTo(12.4, 0);
    shape.lineTo(0, 4.55);
    shape.closePath();
    const prism = new T.ExtrudeGeometry(shape, {
      depth: 18.4,
      bevelEnabled: false,
    });
    // ExtrudeGeometry is non-indexed, unlike the other primitives.
    prism.setIndex(
      Array.from({ length: prism.attributes.position.count }, (_, i) => i),
    );
    add(prism, 11.45 * s, 20.46, 11.45 * c, stone, a);
    for (const sign of [-1, 1]) {
      const x = sign * 6.2,
        slope = -sign * Math.atan(4.55 / 12.4);
      add(
        new T.BoxGeometry(13.71, 0.36, 18.82).rotateZ(slope),
        20.77 * s + x * c,
        22.91,
        20.77 * c - x * s,
        copper,
        a,
      );
      add(
        new T.BoxGeometry(13.62, 0.45, 0.42).rotateZ(slope),
        30.08 * s + x * c,
        22.61,
        30.08 * c - x * s,
        white,
        a,
      );
    }
  });
  for (let i = 0; i < 20; i++)
    box(
      0,
      0.62 - i * 0.032,
      31.25 + i * 0.61,
      37,
      1.32 - i * 0.064,
      0.63,
      stone,
    );

  function dome(x, z, y, r) {
    tube(x, y, z, r * 1.04, 0.68, white, r * 1.08, 32);
    tube(x, y + 0.55, z, r * 1.08, 0.46, bronze, r, 32);
    const shell = new T.SphereGeometry(
      r,
      64,
      16,
      0,
      Math.PI * 2,
      0,
      Math.PI / 2,
    );
    // Fold standing seams directly into the shell so the ribs cannot flicker.
    const p = shell.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const factor = (i % 65) % 4 === 0 ? 1.026 : 1;
      p.setXYZ(i, p.getX(i) * factor, p.getY(i) * 1.09, p.getZ(i) * factor);
    }
    shell.computeVertexNormals();
    add(shell, x, y + 0.7, z, [0x395f54, 9]);
    const peak = y + 0.7 + r * 1.09;
    tube(x, peak, z, r * 0.23, r * 0.33, bronze, r * 0.2);
    tube(x, peak + r * 0.27, z, r * 0.24, r * 0.23, copper, r * 0.04);
    tube(x, peak + r * 0.48, z, r * 0.023, r * 0.35, gold);
    box(x, peak + r * 0.53, z, r * 0.26, r * 0.04, r * 0.043, gold);
  }
  tube(0, 30, 0, 8.35, 4, stone, 8, 32);
  tube(0, 31.85, 0, 8.74, 0.94, white, 8.74, 32);
  tube(0, 37, 0, 7.82, 10, shade, 7.82, 32);
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8,
      b = a + Math.PI / 16;
    tube(Math.sin(a) * 8.06, 37, Math.cos(a) * 8.06, 0.53, 9.7, white, 0.43);
    box(Math.sin(b) * 7.84, 37, Math.cos(b) * 7.84, 1.76, 6.6, 0.28, recess, b);
    box(Math.sin(b) * 8, 37, Math.cos(b) * 8, 1.34, 6.1, 0.15, glass, b);
    box(Math.sin(b) * 8.12, 37, Math.cos(b) * 8.12, 0.09, 6.16, 0.13, stone, b);
  }
  tube(0, 42.6, 0, 8.66, 2.25, stone, 8.66, 32);
  dome(0, 0, 43.8, 8.65);
  for (const x of [-13.7, 13.7])
    for (const z of [-13, 13]) {
      box(x, 14.5, z, 7.6, 29, 7.6, white);
      // Recesses in the two exposed faces of each corner belfry.
      for (const a of [(Math.sign(x) * Math.PI) / 2, z < 0 ? Math.PI : 0]) {
        const s = Math.sin(a),
          c = Math.cos(a);
        box(x + s * 3.79, 10.1, z + c * 3.79, 3.56, 12.6, 0.2, shade, a);
        box(x + s * 3.92, 10.1, z + c * 3.92, 2.45, 10.9, 0.18, recess, a);
        box(x + s * 4.01, 10.1, z + c * 4.01, 2.06, 10.47, 0.12, glass, a);
        box(x + s * 4.09, 10.1, z + c * 4.09, 0.16, 10.7, 0.15, stone, a);
        for (const y of [6.9, 10.1, 13.3])
          box(x + s * 4.08, y, z + c * 4.08, 2.14, 0.16, 0.15, stone, a);
        box(x + s * 3.86, 24.7, z + c * 3.86, 3.1, 4.65, 0.19, shade, a);
        box(x + s * 3.99, 24.7, z + c * 3.99, 2.26, 4.02, 0.14, recess, a);
        for (let i = 0; i < 6; i++)
          box(
            x + s * 4.12,
            23.1 + i * 0.62,
            z + c * 4.12,
            2.4,
            0.31,
            0.29,
            bronze,
            a,
          );
      }
      box(x, 18.1, z, 8, 0.66, 8, stone);
      box(x, 28.8, z, 8.1, 0.92, 8.1, stone);
      tube(x, 29.89, z, 3.42, 1.42, shade, 3.42, 24);
      dome(x, z, 30.5, 3.62);
    }
  finish(731, 437);

  // Central railway station clock tower, in the mapped ten-metre footprint.
  box(0, 18.5, 0, 9.8, 37, 9.8, granite);
  box(0, 35.6, 0, 10.22, 0.62, 10.22, sill);
  box(0, 36.16, 0, 10.56, 0.54, 10.56, stone);
  box(0, 40.31, 0, 9.93, 7.9, 9.93, bronze);
  sides((panel, a, s, c) => {
    for (let i = -1; i <= 1; i++) {
      panel(i * 1.74, 24.66, 4.9, 1.33, 16.72, 0.24, sill);
      panel(i * 1.74, 24.66, 5.02, 0.92, 16.04, 0.21, recess);
      for (let j = 0; j < 6; j++)
        panel(i * 1.74, 17.98 + j * 2.7, 5.14, 0.6, 2.26, 0.11, glass);
    }
    for (const sign of [-1, 1]) {
      panel(sign * 3.59, 24.56, 4.94, 0.97, 21.62, 0.41, granite);
      panel(sign * 4.47, 40.26, 4.98, 0.49, 7.8, 0.26, copper);
    }
    add(
      new T.CylinderGeometry(2.84, 2.84, 0.19, 48).rotateX(Math.PI / 2),
      s * 5.02,
      40.28,
      c * 5.02,
      gold,
      a,
    );
    add(
      new T.CylinderGeometry(2.71, 2.71, 0.17, 48).rotateX(Math.PI / 2),
      s * 5.14,
      40.28,
      c * 5.14,
      recess,
      a,
    );
    add(
      new T.CircleGeometry(2.53, 48),
      s * 5.27,
      40.28,
      c * 5.27,
      patinaDial,
      a,
    );
  });
  box(0, 44.36, 0, 10.8, 0.51, 10.8, copper);
  const crown = new T.CylinderGeometry(3.43, 7.49, 4.8, 4).rotateY(Math.PI / 4);
  add(crown, 0, 46.94, 0, copper);
  box(0, 49.43, 0, 5, 0.42, 5, bronze);
  tube(0, 50.43, 0, 2.36, 1.84, copper, 1.86, 16);
  tube(0, 51.72, 0, 2.05, 0.86, bronze, 0.54, 16);
  tube(0, 52.64, 0, 0.24, 1.14, gold);
  finish(190, 362).onBeforeRender = updateClock;
  // The municipal mesh is in absolute N2000 elevations. The centre and
  // rotation follow its drum and the long southern portico edge.
  const cx = 730.96,
    cz = 437.06,
    yaw = 0.05274;
  const cos = Math.cos(yaw),
    sin = Math.sin(yaw);
  const surface = (x, z) =>
    heightAt(cx + cos * x + sin * z, cz + cos * z - sin * x);
  function dial(x, z, y, radius, offset, angle, face = clock) {
    const s = Math.sin(angle),
      c = Math.cos(angle);
    const disc = (r, depth, shift, finish) => {
      const g = new T.CylinderGeometry(r, r, depth, 48).rotateX(Math.PI / 2);
      add(
        g,
        x + s * (offset + shift),
        y,
        z + c * (offset + shift),
        finish,
        angle,
      );
    };
    disc(radius * 1.1, 0.42, -0.19, bronze);
    disc(radius * 1.04, 0.12, 0.064, face === clock ? gold : trim);
    add(
      new T.CircleGeometry(radius, 48),
      x + s * (offset + 0.135),
      y,
      z + c * (offset + 0.135),
      face,
      angle,
    );
  }

  // Restore the colonnade, clock faces and ribbed copper cap on top of
  // the otherwise smooth cylindrical scan. The scan peaks at 72.33 m.
  tube(0, 46.6, 0, 8.77, 1.03, stone, 8.53, 48);
  tube(0, 47.41, 0, 8.54, 0.59, white, 8.77, 48);
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8 + Math.PI / 16,
      s = Math.sin(a),
      c = Math.cos(a);
    const x = s * 8.46,
      z = c * 8.46;
    tube(x, 48.09, z, 0.7, 0.84, stone, 0.54);
    tube(x, 53.79, z, 0.53, 10.69, white, 0.43);
    tube(x, 59.42, z, 0.43, 0.82, white, 0.72);
    box(x, 59.91, z, 1.45, 0.31, 1.47, stone, a);
    const b = a - Math.PI / 16;
    const inset = (r, y, w, h, d, mat) =>
      box(Math.sin(b) * r, y, Math.cos(b) * r, w, h, d, mat, b);
    inset(8.17, 53.66, 1.98, 7.44, 0.38, shade);
    inset(8.37, 53.72, 1.57, 6.95, 0.16, recess);
    inset(8.47, 53.72, 1.38, 6.73, 0.11, glass);
    inset(8.56, 53.72, 0.092, 6.81, 0.12, white);
    for (const h of [51.83, 53.72, 55.61])
      inset(8.56, h, 1.42, 0.09, 0.11, white);
    inset(8.31, 50.02, 2.24, 0.33, 0.79, stone);
  }
  tube(0, 60.43, 0, 8.96, 0.89, shade, 8.96, 48);
  tube(0, 61.78, 0, 8.76, 1.93, white, 8.76, 48);
  tube(0, 62.93, 0, 8.99, 0.53, stone, 9.12, 48);
  sides((_, a) => dial(0, 0, 61.05, 1.52, 9.06, a));
  dome(0, 0, 63.41, 8.41);
  // Gilt rosettes sit on the curve, clear of the standing seams.
  for (let row = 0; row < 3; row++) {
    const phi = 0.3 + row * 0.35,
      r = 8.42 * Math.cos(phi),
      y = 64.11 + 9.18 * Math.sin(phi);
    for (let i = 0; i < 16; i++) {
      const a = ((i + 0.5) * Math.PI) / 8;
      add(
        new T.SphereGeometry(0.19, 5, 4),
        Math.sin(a) * r,
        y,
        Math.cos(a) * r,
        gold,
      );
    }
  }
  for (const x of [-14.04, 14.18])
    for (const z of [-14.16, 14.16]) {
      tube(x, 49.94, z, 2.98, 0.83, white, 3.04, 24);
      dome(x, z, 50.29, 2.84);
    }

  const graniteStep = [0xaaa19b],
    pavement = [0xb5a89d, 5],
    terrace = [0xada59a, 6];
  const landing = 16.95;
  box(0, landing - 5, 28.15, 66, 10, 23.7, terrace);
  // Encode the tread displacement in UV.x. Vertices at a shared nosing
  // have identical attributes across both faces except for the normal.
  function stairs(width, start, depth, count, top, bottom, kind) {
    const xyz = [],
      normals = [],
      uv = [],
      indices = [];
    const rise = (top - bottom) / count;
    function edge(z, y, displace, up) {
      for (const x of [-width * 0.5, width * 0.5]) {
        xyz.push(x, y, z);
        normals.push(0, up, 1 - up);
        uv.push(displace, 0);
      }
    }
    for (let i = 0; i < count; i++) {
      const index = xyz.length / 3,
        z = start + i * depth,
        y = top - rise * i;
      edge(z, y, 0, 1);
      edge(z + depth, y - rise, rise, 1);
      edge(z + depth, y - rise, rise, 0);
      edge(z + depth, y - rise, 0, 0);
      for (const n of [index, index + 4])
        indices.push(n, n + 2, n + 1, n + 1, n + 2, n + 3);
      // The side returns use the same vertex displacement as the treads.
      for (const sign of [-1, 1]) {
        const k = xyz.length / 3;
        const x = sign * width * 0.5;
        xyz.push(
          x,
          y,
          z,
          x,
          bottom - 1,
          z,
          x,
          y - rise,
          z + depth,
          x,
          bottom - 1,
          z + depth,
        );
        uv.push(0, 1, 0, 1, rise, 1, 0, 1);
        for (let j = 0; j < 4; j++) normals.push(sign, 0, 0);
        if (sign > 0) indices.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
        else indices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
    }
    const geometry = new T.BufferGeometry();
    geometry.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
    geometry.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
    geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geometry.setIndex(indices);
    add(geometry, 0, 0, 0, [0x948e87, kind]);
    if (kind === 7)
      box(
        0,
        bottom - 0.5,
        start + depth * count - 0.19,
        width - 0.01,
        1,
        0.38,
        [0x948e87, 2],
      );
  }
  const foot = surface(0, 57) + 0.1;
  stairs(23.38, 28.79, 0.42, 7, landing + 1.148, landing, 8);
  stairs(62.9, 40, 17 / 36, 36, landing, foot, 7);
  for (const sign of [-1, 1]) {
    const x = sign * 43.62;
    box(x, 11.86, 47.16, 24.24, 10.1, 14.8, terrace);
    box(x, 13.41, 54.64, 24.29, 6.94, 0.37, [0xa3988f, 2]);
    box(x, 16.91, 54.69, 24.44, 0.36, 0.78, stone);
    for (let i = 0; i < 9; i++) {
      const post = sign * (31.78 + i * 2.95);
      box(post, 17.74, 54.68, 0.37, 1.42, 0.38, stone);
      box(post, 18.48, 54.68, 0.5, 0.13, 0.53, white);
      box(post, 17.22, 54.68, 0.54, 0.24, 0.55, shade);
      if (i < 8)
        for (let j = 1; j < 8; j++) {
          const rail = post + (sign * j * 2.95) / 8;
          box(rail, 17.82, 54.67, 0.039, 0.84, 0.042, bronze);
        }
      if (i % 4 === 0) {
        tube(post, 18.64, 54.68, 0.163, 0.22, bronze, 0.09);
        add(new T.SphereGeometry(0.14, 10, 6), post, 18.825, 54.68, bronze);
      }
    }
    for (const y of [17.42, 18.23])
      box(x, y, 54.67, 23.86, 0.086, 0.093, bronze);
    add(
      new T.BoxGeometry(0.61, 0.49, Math.hypot(17, landing - foot)).rotateX(
        Math.atan2(landing - foot, 17),
      ),
      sign * 31.54,
      (landing + foot) / 2 + 0.24,
      48.5,
      stone,
    );
  }
  // Drape the plaza between the mapped perimeter streets and keep the
  // paving just above the ground mesh on the fall towards the harbour.
  const plaza = new T.PlaneGeometry(111, 55, 74, 37).rotateX(-Math.PI / 2);
  const points = plaza.attributes.position;
  for (let i = 0; i < points.count; i++) {
    points.setY(i, surface(points.getX(i), points.getZ(i) + 96.5) + 0.165);
  }
  plaza.computeVertexNormals();
  add(plaza, 0, 0, 96.5, pavement);

  // The plinth and bronze silhouette at the centre of Senate Square.
  const base = surface(0, 97),
    monument = [0x3e554c, 1],
    rose = [0x8e6556];
  tube(0, base + 0.24, 97, 5.25, 0.78, stone, 5.25, 32);
  tube(0, base + 0.75, 97, 4.9, 0.35, shade, 4.48, 32);
  box(0, base + 1.35, 97, 5.4, 0.94, 5.4, rose);
  box(0, base + 2.01, 97, 4.79, 0.46, 4.79, graniteStep);
  box(0, base + 3.83, 97, 2.83, 3.48, 2.83, rose);
  box(0, base + 5.68, 97, 3.16, 0.41, 3.16, sill);
  tube(0, base + 6.03, 97, 1.19, 0.4, monument, 1);
  tube(0, base + 7.61, 97, 0.7, 2.84, monument, 0.47);
  add(new T.SphereGeometry(0.35, 10, 7), 0, base + 9.32, 97, monument);
  for (const sign of [-1, 1])
    add(
      new T.CylinderGeometry(0.19, 0.13, 1.35, 8).rotateZ(sign * 0.56),
      sign * 0.67,
      base + 8.23,
      97,
      monument,
    );
  const church = finish(cx, cz, true);
  church.rotation.y = yaw;
  church.onBeforeRender = updateClock;

  // Four square boxes around the round dials. The measured east-west
  // span of the tower is half a metre narrower than the other axis.

  sides((panel, a, s) => {
    const z = Math.abs(s) > 0.5 ? 4.02 : 4.27;
    panel(0, 39.1, z - 0.19, 5.62, 5.63, 0.43, fold);
    for (const dir of [-1, 1]) {
      panel(2.76 * dir, 39.1, z + 0.087, 0.14, 5.69, 0.195, trim);
      panel(0, 39.1 + 2.76 * dir, z + 0.087, 5.42, 0.14, 0.195, trim);
      panel(dir * 0.52, 35.28, z, 0.126, 2.1, 0.19, trim);
      panel(dir * 2.99, 35.65, z - 0.16, 1.67, 2.52, 0.49, fold);
      for (let i = 0; i < 3; i++) {
        const span = 0.71 - 0.194 * i;
        const depth = z + 0.134 - 0.041 * i;
        for (const side of [-1, 1])
          panel(
            dir * 2.99 + side * span,
            35.46,
            depth,
            0.132,
            2.25 - 0.341 * i,
            0.135,
            trim,
          );
        panel(
          dir * 2.99,
          36.57 - 0.17 * i,
          depth,
          span * 2,
          0.124,
          0.144,
          trim,
        );
      }
      panel(dir * 2.99, 34.35, z + 0.021, 1.84, 0.151, 0.486, trim);
      panel(dir * 2.99, 37.05, z - 0.134, 1.59, 0.243, 0.677, trim);
      panel(dir * 2.99, 27.28, z - 0.263, 1.71, 13.97, 0.64, granite);
      for (const side of [-1, 1])
        panel(
          dir * 2.99 + side * 0.738,
          27.28,
          z + 0.077,
          0.144,
          13.97,
          0.15,
          sill,
        );
      for (let i = 0; i < 3; i++) {
        const span = 2.91 + i * 0.321;
        panel(
          dir * span,
          39.93,
          z - 0.18 - i * 0.28,
          0.335,
          5.67 - i * 0.46,
          0.46,
          i % 2 ? fold : trim,
        );
      }
    }
    // Continue the narrow recessed fluting down the shaft. Keep the
    // stone backing behind the folded edge of the copper apron.
    panel(0, 27.31, z - 0.353, 4.31, 14.19, 0.816, [0x9d715d, 2]);
    for (const dir of [-1, 1]) {
      panel(dir * 1.918, 27.28, z + 0.135, 0.436, 14.18, 0.203, sill);
      panel(dir * 0.472, 25.9, z + 0.126, 0.131, 11.31, 0.174, granite);
      panel(dir * 1.376, 27.28, z + 0.099, 0.286, 14.16, 0.131, granite);
    }
    for (let i = -2; i <= 2; i++) {
      panel(i * 0.277, 33.16, z + 0.084, 0.112, 2.44, 0.109, [0x533d35, 2]);
      panel(i * 0.277 + 0.083, 33.16, z + 0.151, 0.054, 2.44, 0.117, granite);
    }
    panel(0, 26.01, z + 0.065, 0.713, 11.48, 0.065, [0x725244, 2]);
    panel(0, 34.41, z + 0.115, 4.23, 0.151, 0.277, fold);
    panel(0, 35.29, z - 0.15, 1.18, 2.1, 0.298, fold);
    panel(0, 35.46, z + 0.06, 1.04, 0.119, 0.149, trim);
    panel(0, 42.57, z - 0.22, 6.42, 0.19, 0.52, trim);
    panel(0, 42.81, z - 0.32, 6.1, 0.31, 0.52, fold);
    dial(0, 0, 39.1, 2.49, z + 0.19, a, patinaDial);
  });
  // Octagonal lantern follows the surveyed cap profile. Overclad the
  // misregistered photographic clock that extended up onto its drum.
  const crownRows = [
    [44.26, 3.03],
    [44.66, 3.01],
    [45.96, 2.98],
    [47.54, 2.94],
    [48.72, 2.84],
    [49.83, 2.56],
    [50.76, 2.09],
    [51.44, 1.47],
    [51.91, 0.79],
    [52.12, 0.09],
  ];
  for (let k = 1; k < crownRows.length; k++) {
    const [y0, r0] = crownRows[k - 1],
      [y1, r1] = crownRows[k];
    const sector = Math.PI / 8,
      radius = (r0 + r1) * 0.5;
    const h = y1 - y0,
      length = Math.hypot(h, r1 - r0);
    const shell = new T.CylinderGeometry(
      r1 / Math.cos(sector),
      r0 / Math.cos(sector),
      h,
      8,
      1,
      true,
    ).rotateY(sector);
    add(shell, 0, y0 + h / 2, 0, k % 2 ? [0x568b7d, 1] : [0x4c8276, 1]);
    for (let j = 0; j < 8; j++) {
      const a = j * 2 * sector;
      const strip = (x, y, out, w, height, d, mat) => {
        const pitch = Math.atan2(r1 - r0, h);
        const z = radius + y * Math.sin(pitch) + out * Math.cos(pitch);
        add(
          new T.BoxGeometry(w, height, d).rotateX(pitch),
          Math.sin(a) * z + Math.cos(a) * x,
          y0 + h / 2 + y * Math.cos(pitch) - out * Math.sin(pitch),
          Math.cos(a) * z - Math.sin(a) * x,
          mat,
          a,
        );
      };
      const width = radius * 2 * Math.tan(sector);
      strip(
        0,
        -length * 0.5,
        0.025,
        r0 * 2 * Math.tan(sector),
        0.104,
        0.094,
        trim,
      );
      if (k < 9) {
        const rib = new T.BoxGeometry(
          0.098,
          Math.hypot(h, (r1 - r0) / Math.cos(sector)),
          0.128,
        );
        const az = a + sector;
        add(
          rib.rotateX(Math.atan2((r1 - r0) / Math.cos(sector), h)),
          (Math.sin(az) * radius) / Math.cos(sector),
          y0 + h * 0.5,
          (Math.cos(az) * radius) / Math.cos(sector),
          trim,
          az,
        );
      }
      if (k > 1 && k < 7) {
        strip(0, 0, 0.026, width * 0.79, length * 0.77, 0.064, fold);
        strip(
          0,
          0,
          0.059,
          width * 0.713,
          length * 0.658,
          0.039,
          k === 3 && j % 2 ? recess : [0x598f80, 1],
        );
        for (const dir of [-1, 1]) {
          strip(
            dir * width * 0.397,
            0,
            0.077,
            0.089,
            length * 0.83,
            0.139,
            trim,
          );
          strip(0, dir * length * 0.383, 0.081, width * 0.8, 0.083, 0.15, trim);
        }
      }
    }
  }
  tube(0, 52.12, 0, 0.155, 0.091, trim, 0.08, 8);
  const station = finish(190.34, 361.61, true);
  station.rotation.y = 0.057;
  station.onBeforeRender = updateClock;
}
