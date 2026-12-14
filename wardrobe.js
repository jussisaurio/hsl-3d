import * as T from "three";

// Garment accessories share the jacket's rest coordinates, with +Z forward.
// Unused pieces collapse inside the torso, keeping all outfits in one batch.
export function wardrobe({ rings, add }) {
  // For woven strips, fit the curve in an unscaled coordinate system before
  // flattening its cross section. Both ends are sewn into the parent garment.
  function piping(kind, path, segments, radius, width = 1, depth = 1) {
    const curve = new T.CatmullRomCurve3(
      path.map(([x, y, z]) => new T.Vector3(x / width, y, z / depth)),
    );
    const geometry = new T.TubeGeometry(curve, segments, radius, 6);
    geometry.scale(width, 1, depth);
    add(geometry, 0, 0, 0, kind);
  }
  function block(kind, x, y, z, width, height, depth, roll = 0) {
    const geometry = new T.BoxGeometry(width, height, depth).rotateZ(roll);
    add(geometry, x, y, z, kind);
  }
  for (const s of [-1, 1]) {
    // Padded straps wrap the shoulder and turn into the side of the pack.
    piping(
      20,
      [
        [0.109 * s, 1.355, -0.174],
        [0.116 * s, 1.437, -0.104],
        [0.123 * s, 1.498, -0.031],
        [0.128 * s, 1.485, 0.048],
        [0.127 * s, 1.405, 0.128],
        [0.132 * s, 1.306, 0.127],
        [0.145 * s, 1.217, 0.1],
        [0.166 * s, 1.147, 0.052],
        [0.176 * s, 1.112, -0.013],
        [0.12 * s, 1.084, -0.151],
      ],
      11,
      0.014,
      2.1,
    );
    block(21, 0.133 * s, 1.298, 0.136, 0.049, 0.022, 0.014, -s * 0.09);
    // Welt pockets slant toward the flanks below the rib cage.
    piping(
      22,
      [
        [0.077 * s, 1.132, 0.101],
        [0.092 * s, 1.11, 0.117],
        [0.134 * s, 1.014, 0.115],
        [0.156 * s, 0.97, 0.076],
      ],
      4,
      0.009,
      1.5,
    );
    // Hood cords and metal tips.
    piping(
      23,
      [
        [0.063 * s, 1.468, 0.105],
        [0.056 * s, 1.431, 0.149],
        [0.057 * s, 1.38, 0.164],
        [0.051 * s, 1.327 + 0.022 * s, 0.163],
      ],
      4,
      0.0038,
    );
    block(24, 0.051 * s, 1.323 + 0.022 * s, 0.163, 0.008, 0.021, 0.008);
    // A stitched fold rolls over the front of a long wool coat.
    piping(
      25,
      [
        [0.086 * s, 1.479, 0.064],
        [0.092 * s, 1.431, 0.122],
        [0.071 * s, 1.355, 0.159],
        [0.038 * s, 1.282, 0.157],
        [0.012 * s, 1.196, 0.13],
      ],
      5,
      0.014,
      2.15,
      0.84,
    );
  }
  // Folded hood at the back of the neck.
  rings(
    26,
    0,
    0,
    -0.106,
    [
      [1.239, 0, 0],
      [1.28, 0.101, 0.079, -0.027],
      [1.36, 0.147, 0.093, -0.035],
      [1.433, 0.16, 0.105, -0.018],
      [1.461, 0.149, 0.097, -0.015],
      [1.495, 0.136, 0.091],
      [1.526, 0.109, 0.071, 0.016],
      [1.51, 0.072, 0.036, 0.034],
      [1.464, 0, 0, 0.026],
    ],
    12,
  );
  // A separate front compartment, zip tape, grab handle and leather patch
  // make the pack legible from a following camera.
  rings(
    27,
    0,
    0,
    -0.234,
    [
      [1.047, 0, 0],
      [1.056, 0.113, 0.039],
      [1.085, 0.134, 0.05],
      [1.194, 0.131, 0.054],
      [1.222, 0.117, 0.037],
      [1.232, 0, 0],
    ],
    10,
  );
  piping(
    28,
    [
      [-0.122, 1.172, -0.246],
      [-0.106, 1.205, -0.269],
      [0, 1.211, -0.284],
      [0.106, 1.205, -0.269],
      [0.122, 1.172, -0.246],
    ],
    8,
    0.005,
  );
  piping(
    28,
    [
      [-0.054, 1.396, -0.166],
      [-0.039, 1.456, -0.177],
      [0.039, 1.456, -0.177],
      [0.054, 1.396, -0.166],
    ],
    6,
    0.009,
  );
  block(29, -0.081, 1.188, -0.279, 0.012, 0.043, 0.012, -0.15);
  block(30, 0, 1.314, -0.259, 0.062, 0.032, 0.012);
  // Jacket hardware.
  block(31, 0.003, 1.382, 0.157, 0.012, 0.037, 0.016, 0.16);
  for (const y of [1.174, 1.076, 0.978, 0.88])
    block(32, 0.034, y, y > 1 ? 0.134 : 0.149, 0.016, 0.016, 0.015);
}

export const wardrobeGLSL = `
  if(kind==3. || (kind>=20. && kind<=32.)){
    bool carrying=gait.w>=.55;
    bool shell=style<.48;
    bool overcoat=style>.61;
    vec3 webbing=vec3(.113,.121,.136);
    vec3 brass=vec3(.594,.526,.381);
    float dye=fract(gait.z*41.7+gait.w*21.3);
    vec3 canvas=dye<.33 ? vec3(.24,.155,.091) :
      dye<.67 ? vec3(.103,.146,.175) : vec3(.157,.17,.138);
    bool visible=true;
    if(kind==3. || kind==20. || kind==21. || (kind>=27. && kind<=30.)){
      visible=carrying;
      if(kind==3.)pigment=canvas;
      if(kind==20.)pigment=mix(webbing,canvas,.35);
      if(kind==21.)pigment=webbing*.48;
      if(kind==27.)pigment=canvas*1.14;
      if(kind==28.)pigment=webbing*.61;
      if(kind==29.)pigment=brass;
      if(kind==30.)pigment=mix(brass,vec3(.75,.73,.695),step(.51,dye));
      if(carrying&&shell&&position.z<-.1)p.z-=.026*smoothstep(1.17,1.41,p.y);
    }
    if(kind==22. || kind==32.){
      p.y-=smoothstep(.59,.62,style)*.158*(1.-smoothstep(.87,1.19,p.y));
      pigment=jacket*.54;
      if(kind==32.){
        visible=overcoat&&!fabricReady;
        pigment=mix(webbing,brass,.21);
      }
    }
    if(kind==23. || kind==24. || kind==26.){
      visible=shell;
      pigment=kind==26. ? jacket*(.73+.24*smoothstep(1.29,1.5,p.y)) :
        kind==24. ? brass : mix(jacket,webbing,.67);
      if(kind==26. && carrying){
        p.y+=.078*(1.-smoothstep(1.32,1.51,p.y));
        p.z*=.78;
      }
    }
    if(kind==25.){
      visible=overcoat;
      pigment=jacket*1.11;
    }
    if(kind==31.){
      visible=!overcoat;
      pigment=brass;
    }
    if(!visible)p=vec3(0.,1.24,0.);
  }
`;

// Grey material references in a 2x2 sheet. Project from the undeformed
// garment so folds are carried by the arm when it reaches for the rail.
export const outerwearGLSL = `
 uniform sampler2D fabricSheet;
 uniform bool fabricReady;
 vec3 outerwear(vec3 rest, vec3 base, float part,float style,vec3 n,vec3 v,float range){
   float cell=style<.27?0.:style<.48?1.:style<.61?2.:3.;
   vec2 panel=vec2(mod(cell,2.),floor(cell*.5));
   bool sleeve=part==7.||part==8.;
   float h=rest.y;
   float x=rest.x;
   float u=.5+x*2.16;
   float t=(1.495-h)*1.53;
   if(sleeve){
      float a=atan(abs(x)-.21,rest.z);
      u=.244+.167*sin(a+.84);
      t=(1.475-h)*1.62;
   }else if(part==26.||part==25.){
      u=.242+x*1.07;
      t=(1.58-h)*2.65;
   }else{
      float rear=1.-smoothstep(-.09,.035,rest.z);
      u=mix(u,.24+.83*x,rear);
      t+=.028*sin(19.*x+style*7.)*(1.-smoothstep(.92,1.24,h));
   }
   vec2 uv=.5*(panel+clamp(vec2(u,t),.019,.981));
   float sampleValue=texture2D(fabricSheet,uv).r;
   float weave=sampleValue-(cell==2.?.491:cell==3.?.437:.399);
   float focus=1.-smoothstep(18.,49.,range);
   float fresnel=pow(1.-clamp(dot(n,v),0.,1.),3.);
   float sheen=cell<2.?.115:.065;
   float fold=weave*focus*(cell==3.?.65:1.);
   vec3 tint=base*max(.35,1.+fold*1.64);
   tint+=vec3(.94,.97,1.)*sheen*(.22+fresnel+max(0.,fold)*1.4);
   return tint;
 }
`;
