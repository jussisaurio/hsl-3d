// The blades wait until the opening view is up. A lawn made before then
// grows them later and draws once at zero size to link its program early.
let meadow;
export function lawn(entry, mask) {
  let update, fresh;
  meadow ??= new Promise((done) => (globalThis.requestIdleCallback ?? setTimeout)(done))
    .then(() => import("./meadow.js"));
  meadow.then((m) => {
    update = m.lawn(entry, mask);
    entry.blades.visible = fresh = true;
  }).catch(() => { meadow = undefined; });
  return (camera) => {
    if (!fresh) update?.(camera);
    fresh = false;
  };
}

// Lawns beyond the blades: mower bands up close, as from the air they looked printed,
// then drier and lusher patches that never repeat within a view.
export const turfGLSL = `
uniform vec2 season;
float strands(vec2 q){
 return .85*max(texture(grain,vec2(dot(q,vec2(.8,.6))*.31,dot(q,vec2(-.6,.8))*1.9),-.7).r,
  texture(grain,vec2(dot(q,vec2(.34,-.94))*.37,dot(q,vec2(.94,.34))*1.7),-.7).r)-.55;
}
vec3 turf(vec3 c,vec2 p,vec2 dx,vec2 dy,float park,float dry){
 float light=dot(c,vec3(.27,.62,.11));
 float cover=park*smoothstep(-.025,.03,c.g-max(c.r,c.b));
 if(cover<=0.)return c;
 // Neighbouring lawns are cut in different directions.
 vec2 way=sin(p.x/71.)+sin(p.y/59.+1.)>0.?vec2(.87,.49):vec2(-.34,.94);
 float pixel=(abs(dot(dx,way))+abs(dot(dy,way)))*.5;
 // Close to the lens the lawn is made of blades, lying two ways. Tufts take
 // over before the blades shrink below a pixel.
 if(pixel<.12){
  vec2 q=p+.05*sin(p.yx*3.1);
  c*=1.+cover*(1.-smoothstep(.007,.024,pixel))*strands(q)
   +cover*smoothstep(.005,.02,pixel)*(1.-smoothstep(.04,.12,pixel))*strands(q*.27);
 }
 float band=smoothstep(-.4,.4,sin(dot(p,way)*2.9))-.5;
 band*=(1.-smoothstep(.06,.2,pixel))*smoothstep(.2,.36,light)*season.x;
 c*=mix(vec3(1.),mix(vec3(.93,1.03,.92),vec3(1.08,1.04,.90),smoothstep(-.3,.3,dry))+.05*band,cover);
 // From above, soil and dry stalks between the blades take the green down. The
 // orthophotos (public/ortho) show lawns far greyer than these are close up.
 c=mix(c,vec3(1.06,.99,.90)*dot(c,vec3(.27,.62,.11)),.32*cover*season.x*smoothstep(.15,.7,pixel));
 float chill=cover*(1.-season.x);
 if(chill<=0.)return c;
 // The painted map holds summer crowns in a stronger green. Bare ones let the
 // lawn through, and stand in as twigs only where the trees have faded out.
 // Nearer than that the ground has its own tones and no crowns, only lush spots.
 float crown=smoothstep(1.27,1.35,c.g/max(.001,c.r))*smoothstep(.5,1.2,pixel);
 if(daylight)light=mix(light,mix(.37,.24,smoothstep(.7,1.4,pixel)),crown);
 // Without snow a winter lawn is a patchwork: dull green where it is sheltered,
 // bleached straw, and trodden soil in the thin spots and along the paths.
 vec3 dead=mix(vec3(.92,1.03,.80),vec3(1.09,1.025,.83),smoothstep(-.3,.14,dry+.05*sin(p.x*.31)*sin(p.y*.27)));
 float worn=max(.5*smoothstep(.22,.42,dry),smoothstep(.25,.9,4.*park*(1.-park)));
 return mix(c,light*mix(dead,vec3(.98,.88,.74),worn),chill*.88);
}
`;
