// Survey-free elevations use the same four-bay grid as bake-facades.
// Only resolve joints and painted joinery when a texel spans screen pixels.
export const facadeRelief = `
void facadeDetail(inout vec4 a, vec2 st, int style, vec2 footprint) {
 const vec2 opening[9]=vec2[](vec2(53,76),vec2(78,62),vec2(62,68),
   vec2(84,58),vec2(48,66),vec2(111,79),vec2(57,79),vec2(96,88),vec2(74,83));
 vec2 p=vec2(fract(st.x),1.-(st.y<4.?st.y:1.+mod(st.y-1.,3.))*.25);
 p=(.004+.992*p)*512.;
 vec2 center=mod(p,128.)-vec2(64.,54.);
 vec2 halfSize=opening[style]*.5;
 float bay=floor(p.x/128.);
 bool upstairs=p.y<384.;
 bool entry=!upstairs&&bay==(style==4?1.:2.);
 bool balcony=upstairs&&((style==1&&bay==3.)||((style==3||style==8)&&bay==1.));
 if(balcony){
   center.y-=42.-halfSize.y;
   halfSize.y=42.;
 }
 vec2 edge=halfSize-abs(center);
 float rim=min(edge.x,edge.y);
 float aa=max(.12,max(footprint.x,footprint.y)*.55);
 float resolve=1.-smoothstep(.38,1.35,aa);
 if(!entry&&(!balcony||mod(p.y,128.)<66.)&&rim>-1.2){
   vec2 pane=(halfSize-vec2(4.,4.5))-abs(center-vec2(1.,1.5));
   float seal=min(pane.x,pane.y);
   float dark=1.-smoothstep(.4-aa,.4+aa,abs(seal+.4));
   float lip=1.-smoothstep(.43-aa,.43+aa,abs(seal+1.23));
   a.rgb=mix(a.rgb,a.rgb*(1.-.56*dark)+.13*lip,resolve);
   float frame=1.-smoothstep(.49-aa,.49+aa,abs(rim+.42));
   a.rgb*=1.-.58*frame*resolve;
   a.a=mix(a.a,smoothstep(.22,.78,a.a),resolve);
   float ratio=(style==8||style==5)?.18:(style==1||style==3)?.22:0.;
   if(ratio>0.&&seal>0.){
     float dx=abs(center.x-1.)-(2.*halfSize.x-8.)*ratio;
     float mullion=1.-smoothstep(.9-aa,.9+aa,abs(dx));
     float glint=1.-smoothstep(.22-aa,.22+aa,abs(dx+.7));
     vec3 paint=style==1||style==3?vec3(.85,.815,.75):vec3(.19,.2,.205);
     a.rgb=mix(a.rgb,paint+.21*glint,resolve*mullion);
     a.a*=1.-mullion*resolve;
   }
 }else if(p.y<481.&&
   (entry?abs(center.x)>36.:balcony?abs(center.x)>51.:rim< -1.2)){
   float pipe=p.x-128.;
   if(style!=5&&abs(pipe)<3.){
     float band=1.-smoothstep(.88-aa,.88+aa,abs(mod(p.y+20.,64.)-32.));
     float cylinder=1.-smoothstep(2.-aa,2.+aa,abs(pipe));
     float shine=exp(-3.*abs(pipe+.63));
     vec3 metal=vec3(.39,.395,.374)*(.97-.19*abs(pipe)+.58*shine);
     a.rgb=mix(a.rgb,metal*(1.-.4*band),resolve*max(band,cylinder));
     return;
   }
   if(style==2||style==7||style==8){
     float u=p.x+mod(floor(p.y*.25),2.)*5.9;
     float joint=min(abs(mod(u+6.12,11.8)-5.9),abs(mod(p.y+2.19,4.)-2.));
     float mortar=1.-smoothstep(.2-aa,.2+aa,joint);
     a.rgb=mix(a.rgb,vec3(.735,.662,.566),.58*mortar*resolve);
   }else if(style==4){
     float groove=mod(p.y+2.5,5.)-2.5;
     a.rgb*=1.+resolve*(.12*exp(-abs(groove-1.)*3.)-.38*exp(-abs(groove)*4.));
   }
 }
}
`;
