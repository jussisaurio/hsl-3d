function o(t){let e=2166136261;for(const n of t)e=Math.imul(e^n,16777619);return e>>>0}function r(t){let e=1+(t>>>0)%2147483646;return()=>(e=e*16807%2147483647)/2147483647}export{o as l,r as s};
