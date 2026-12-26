// The setts of the Senate square, measured in the city's orthophotos of 2025 (see
// ORTHO.md): 35 by 16 fields of red stone between bands of grey, with a light square in
// each of the outermost. The four pictures from 2021 to 2025 agree within 15 cm. That the
// stones lie in rings around every second crossing comes from a photograph, which stone
// blocks at the edge of the square tie to the picture of the same year.
// The plan is in the metres of the station tile, and only its ground has this code.
export const senate = Object.freeze({
  middle: [736, 533.5], offset: [1.29, 0.02], field: [3.046, 3.036],
  east: [0.99901, -0.04449], south: [0.04972, 0.99876],
  columns: [-17, 18], rows: [-8, 8], band: 0.34, square: 1.04,
});
const vec = (v) => `vec2(${v.map((x) => x.toFixed(5)).join(",")})`, { columns, rows, band } = senate;
// The layer "rows" has 18 rows to 2.4 m.
const row = 2.4 / 18;

export const senateGLSL = `
#ifdef STATION
const vec2 senateField=${vec(senate.field)},senateEast=${vec(senate.east)},senateSouth=${vec(senate.south)};
// Counted in fields, a whole number in the middle of each band.
vec2 senateAt(vec2 p){
 p-=${vec(senate.middle)};
 return (vec2(dot(p,senateEast),dot(p,senateSouth))+${vec(senate.offset)})/senateField;
}
bool inSenate(vec2 g){return g.x>${columns[0]}.06&&g.x<${columns[1]}.06&&g.y>${rows[0]}.06&&g.y<${rows[1]}.06;}
// Light over the red fields and the grey bands.
vec3 senateTone(vec2 p,float foot){
 vec2 g=senateAt(p);
 if(!inSenate(g))return vec3(1.);
 vec2 line=abs(g-floor(g+.5))*senateField,middle=abs(fract(g)-.5)*senateField;
 float grey=max(scoreLine(line.x,${(band / 2).toFixed(3)},foot),scoreLine(line.y,${(band / 2).toFixed(3)},foot));
 if(g.x<${columns[0] + 1}.||g.x>${columns[1] - 1}.||g.y<${rows[0] + 1}.||g.y>${rows[1] - 1}.)
   grey=max(grey,clamp((${(senate.square / 2).toFixed(3)}-max(middle.x,middle.y))/max(foot,.01)+.5,0.,1.));
 return mix(vec3(.965,.905,.880),vec3(1.042,1.006,.987),grey);
}
// Where a stone lies in the straight rows of the map, three rows along each band and
// rings in the fields. The columns of lie are the ways along a row and across it.
bool senateLaid(vec2 p,inout vec2 laid,inout mat2 lie){
 vec2 g=senateAt(p);
 if(!inSenate(g))return false;
 vec2 near=floor(g+.5),off=(g-near)*senateField,line=abs(off);
 if(min(line.x,line.y)<${(band / 2).toFixed(3)}){
   bool down=line.x<line.y;
   float side=down?off.x:off.y,number=down?near.x:near.y;
   laid=vec2(down?g.y*senateField.y:g.x*senateField.x,(side+${(band / 2).toFixed(3)})*${(3 * row / band).toFixed(4)}+${(3 * row).toFixed(4)}*number);
   lie=down?mat2(senateSouth,senateEast):mat2(senateEast,senateSouth);
   return true;
 }
 vec2 away=(g-2.*floor(.5*g+.5))*senateField;
 float r=length(away);
 vec2 ray=(away.x*senateEast+away.y*senateSouth)/r;
 laid=vec2(atan(away.y,away.x)*(floor(r/${row.toFixed(5)})+.5)*${row.toFixed(5)},r);
 lie=mat2(vec2(-ray.y,ray.x),ray);
 return true;
}
#endif
`;
