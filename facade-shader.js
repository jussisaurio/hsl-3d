// st is measured in repeats of four bays horizontally, storeys vertically.
// Only the ground floor has doors. Derivatives precede both wrap operations.
export const facadeGLSL = `
vec4 elevation(vec2 t, float finish, vec2 dx, vec2 dy){
 float kind=floor(finish), tint=fract(finish);
 vec2 cell=vec2(mod(kind,3.),2.-floor(kind/3.));
 vec2 uv=vec2(fract(t.x),t.y<4.?t.y:1.+mod(t.y-1.,3.));
 uv.y*=.25;
 vec4 a=textureGrad(facades,(cell+.004+.992*uv)/3.,dx*.330667,dy*.330667);
 // The close sheet streams directly from ImageBitmap, with its packed
 // glass mask intact. The smaller DataTextures unpack in facade.worker.
 if(textureSize(facades,0).x==3072)a.a=clamp((a.a*255.-128.)/127.,0.,1.);
 vec3 dye=mix(vec3(.82,.87,.91),vec3(1.09,1.02,.91),tint);
 // Falun red, sage, honey, cream and white painted weatherboards.
 if(kind==4.)dye=tint<.17?vec3(.69,.31,.31):tint<.34?vec3(.62,.95,1.24):
 tint<.54?vec3(1.07,1.,.82):vec3(1.15,1.42,2.06);
 if(kind==6.||kind==0.)dye=tint<.2?vec3(.71,.91,1.12):tint<.46?
 vec3(1.03,.86,.92):mix(vec3(1.),vec3(1.11,1.19,1.34),tint);
 if(kind==2.||kind==8.)dye=tint<.24?vec3(.75,.77,.8):tint<.65?vec3(.99,.97,.99):vec3(1.17,1.35,1.46);
 a.rgb*=mix(vec3(1.),dye,(1.-a.a)*smoothstep(.07,.31,a.r)*(1.-smoothstep(.76,.91,a.b)));
 return a;
}
`;
