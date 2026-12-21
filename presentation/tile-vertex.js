import { Sphere, Vector3 } from "three";

export function unpackSphere([x, y, z, radius]) {
  return new Sphere(new Vector3(x, y, z), radius);
}

// Explicit extension points keep the three tile materials independent of
// the spelling and whitespace of a shared shader body.
export function tileVertex({
  declarations = "",
  attributes = "",
  uv = "uv",
  depth = "",
} = {}) {
  return `
${declarations}
varying vec3 pos;
varying vec2 st;
varying vec3 eyeVector;
void main(){
 pos=position;
 st=${uv};
 ${attributes}
 vec4 v=modelViewMatrix*vec4(position,1.);
 eyeVector=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*v;
 ${depth}
}`;
}
