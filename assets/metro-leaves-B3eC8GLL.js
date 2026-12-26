import{f as a}from"./card-only-RD6dG7wJ.js";const s=5,e={out:.085,along:.7},f=(o,t)=>a*(s+(o>0?2:0)+(t>0?1:0)),n={entrance:{motions:Object.fromEntries([-1,1].flatMap(o=>[-1,1].map(t=>[f(o,t),{unplug:-o*e.out,travel:t*e.along}])))}},l=127,r=(o,t)=>o>0&&t?Math.max(1,Math.round(o*l))+(t>0?128:0):0,c=`
 float slides=service.w;service.w=0.;
 if(coat.a>=${a*s}.){
  float leaf=floor(coat.a/${a}.)-${s}.,right=step(1.5,leaf);
  float open=right==step(128.,slides)?mod(slides,128.)/${l}.:0.;
  p.x+=(right*2.-1.)*${e.out}*smoothstep(0.,.2,open);
  p.z+=(mod(leaf,2.)*2.-1.)*${e.along.toFixed(2)}*smoothstep(.12,1.,open);
 }`,p=`if(coat.a>=${a*s}.)finish=mod(floor(coat.a),${a}.);`;export{p as a,n as b,f as c,r as d,c as l};
