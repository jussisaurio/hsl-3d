const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/snow-cover-DdEvn4mm.js","assets/kauppatori-BCimmEFt.js","assets/core-C_w0crWR.js","assets/surface-DOSZVC3J.js"])))=>i.map(i=>d[i]);
import{U as Dt,c as Ms,N as Ht,S as Ss,C as Qe,M as ln,R as xs,e as Ze,w as Ve,V as mt,l as Ki,F as Ts,a as da,W as qi,b as Nt,d as et,L as Zt,H as Vt,D as Bt,B as xt,f as An,g as ke,p as As,h as Yi,i as Rs,j as bs,A as mn,O as Cs,k as Ps,m as Us,n as Ls,o as ws,q as ys,r as Is,s as Ds,t as Ns,u as Fs,v as Os,x as Bs,y as Gs,z as Hs,Z as Vs,E as ks,G as hi,I as Ws,J as Jn,K as Ut,P as In,Q as Xs,T as Qt,X as zs,Y as Ks,_ as pa,$ as qs,a0 as ha,a1 as Ys,a2 as ma,a3 as $s,a4 as Oe,a5 as Zs,a6 as Qs,a7 as Js,a8 as Kt,a9 as Mt,aa as _a,ab as js,ac as nn,ad as Bn,ae as eo,af as on,ag as vn,ah as cn,ai as Rn,aj as Xt,ak as bn,al as ga,am as rn,an as $i,ao as to,ap as no,aq as Jt,ar as dn,as as Ke,at as io,au as jn,av as ro,aw as ei,ax as zt,ay as ao,az as so,aA as oo,aB as sn,aC as va,aD as Ea,aE as Ma,aF as Vn,aG as Sa,aH as xa,aI as fo,aJ as uo,aK as lo,aL as co,aM as po,aN as ho,aO as mo,aP as _o,aQ as Zi,aR as go,aS as Gn,aT as vo,aU as Qi,aV as Ji,aW as ji,aX as Eo,aY as er,aZ as Mo,a_ as Ri,a$ as mi,b0 as Ta,b1 as Aa,b2 as Ra,b3 as _i,b4 as ba,b5 as So,b6 as xo,b7 as To,b8 as Ao,b9 as Ca,ba as Ro,bb as bo,bc as Co,bd as ti,be as ni,bf as ii,bg as ri,bh as tr,bi as nr,bj as ir,bk as rr,bl as ar,bm as sr,bn as or,bo as fr,bp as ur,bq as gi,br as lr,bs as cr,bt as dr,bu as pr,bv as hr,bw as mr,bx as _r,by as gr,bz as vr,bA as Er,bB as Mr,bC as Sr,bD as xr,bE as Tr,bF as Ar,bG as Rr,bH as br,bI as Cr,bJ as Pr,bK as Ur,bL as vi,bM as Lr,bN as Pa,bO as wr,bP as Ua,bQ as Po,bR as Uo,bS as yr,bT as vt,bU as Lo,bV as La,bW as wa,bX as ya,bY as Ia,bZ as Da,b_ as Na,b$ as Fa,c0 as ai,c1 as si,c2 as bi,c3 as kn,c4 as Cn,c5 as wo,c6 as yo,c7 as Io,c8 as Do,c9 as No,ca as Fo,cb as Oo,cc as Bo,cd as Go,ce as Ho}from"./core-C_w0crWR.js";const Vo="modulepreload",ko=function(e){return"/hsl-3d/"+e},Ir={},Wo=function(n,t,i){let o=Promise.resolve();if(t&&t.length>0){let u=function(x){return Promise.all(x.map(O=>Promise.resolve(O).then(P=>({status:"fulfilled",value:P}),P=>({status:"rejected",reason:P}))))};document.getElementsByTagName("link");const p=document.querySelector("meta[property=csp-nonce]"),b=(p==null?void 0:p.nonce)||(p==null?void 0:p.getAttribute("nonce"));o=u(t.map(x=>{if(x=ko(x),x in Ir)return;Ir[x]=!0;const O=x.endsWith(".css"),P=O?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${x}"]${P}`))return;const _=document.createElement("link");if(_.rel=O?"stylesheet":Vo,O||(_.as="script"),_.crossOrigin="",_.href=x,b&&_.setAttribute("nonce",b),document.head.appendChild(_),O)return new Promise((v,R)=>{_.addEventListener("load",v),_.addEventListener("error",()=>R(new Error(`Unable to preload CSS for ${x}`)))})}))}function s(u){const p=new Event("vite:preloadError",{cancelable:!0});if(p.payload=u,window.dispatchEvent(p),!p.defaultPrevented)throw u}return o.then(u=>{for(const p of u||[])p.status==="rejected"&&s(p.reason);return n().catch(s)})},Et=Math.PI/180,oi=2*Math.PI,Oa=e=>(e%oi+oi)%oi,Ba=Object.freeze({lat:60.1699,lon:24.9414}),Ci=e=>e/864e5-10957.5,Ga=e=>(23.4393-3563e-10*e)*Et;function Xo(e,n=Ba.lon){return Oa((280.46061837+360.98564736629*Ci(e)+n)*Et)}function Ha(e,n,t){const i=Math.cos(e)*Math.cos(n),o=Math.sin(e)*Math.cos(n),s=Math.sin(n);return{ascension:Oa(Math.atan2(o*Math.cos(t)-s*Math.sin(t),i)),declination:Math.asin(o*Math.sin(t)+s*Math.cos(t))}}function Mn({ascension:e,declination:n},t,{lat:i,lon:o}=Ba){const s=Xo(t,o)-e,u=i*Et,p=Math.cos(n),b=Math.sin(n);return[-p*Math.sin(s),b*Math.sin(u)+p*Math.cos(u)*Math.cos(s),-(b*Math.cos(u)-p*Math.sin(u)*Math.cos(s))]}function Va(e){const n=(357.529+.98560028*e)*Et;return(280.459+.98564736*e+1.915*Math.sin(n)+.02*Math.sin(2*n))*Et}function Pi(e,n){const t=Ci(e);return Mn(Ha(Va(t),0,Ga(t)),e,n)}function zo(e,n){const t=Ci(e),i=(218.316+13.176396*t)*Et,o=(134.963+13.064993*t)*Et,s=(93.272+13.22935*t)*Et,u=(297.85+12.190749*t)*Et,p=(357.529+.98560028*t)*Et,b=i+Et*(6.289*Math.sin(o)+1.274*Math.sin(2*u-o)+.658*Math.sin(2*u)+.214*Math.sin(2*o)-.186*Math.sin(p)-.114*Math.sin(2*s)),x=Et*(5.128*Math.sin(s)+.281*Math.sin(o+s)+.278*Math.sin(o-s)+.173*Math.sin(2*u-s)),[O,P,_]=Mn(Ha(b,x,Ga(t)),e,n),v=.0166*Math.hypot(O,_),R=Math.cos(Math.asin(P)-v)/Math.max(1e-6,Math.hypot(O,_)),F=Math.acos(Math.cos(b-Va(t))*Math.cos(x));return{direction:[O*R,Math.sin(Math.asin(P)-v),_*R],illuminated:(1-Math.cos(F))/2}}function Ui([,e]){const n=Math.asin(Math.max(-1,Math.min(1,e)))/Et;return n<-1?n:n+1.02/Math.tan((n+10.3/(n+5.11))*Et)/60}function Ko(e,n){const t=Math.PI/2;return[...Mn({ascension:0,declination:0},e,n),...Mn({ascension:t,declination:0},e,n),...Mn({ascension:0,declination:t},e,n)]}function hp(e,n,t,i=864e5){const o=b=>Ui(Pi(b,t))-n,u={};let p=o(e);for(let b=e+6e5;b<=e+i;b+=6e5){const x=o(b);if(p<0!=x<0){let O=b-6e5,P=b;for(;P-O>1e3;){const v=(O+P)/2;o(v)<0==p<0?O=v:P=v}const _=p<0?"rise":"set";u[_]??(u[_]=P)}p=x}return u}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ka(){let e=null,n=!1,t=null,i=null;function o(s,u){i=e.requestAnimationFrame(o),t(s,u)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(o),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(s){t=s},setContext:function(s){e=s}}}function qo(e){const n=new WeakMap;function t(p,b){const x=p.array,O=p.usage,P=x.byteLength,_=e.createBuffer();e.bindBuffer(b,_),e.bufferData(b,x,O),p.onUploadCallback();let v;if(x instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&x instanceof Float16Array)v=e.HALF_FLOAT;else if(x instanceof Uint16Array)p.isFloat16BufferAttribute?v=e.HALF_FLOAT:v=e.UNSIGNED_SHORT;else if(x instanceof Int16Array)v=e.SHORT;else if(x instanceof Uint32Array)v=e.UNSIGNED_INT;else if(x instanceof Int32Array)v=e.INT;else if(x instanceof Int8Array)v=e.BYTE;else if(x instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(x instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:_,type:v,bytesPerElement:x.BYTES_PER_ELEMENT,version:p.version,size:P}}function i(p,b,x){const O=b.array,P=b.updateRanges;if(e.bindBuffer(x,p),P.length===0)e.bufferSubData(x,0,O);else{P.sort((v,R)=>v.start-R.start);let _=0;for(let v=1;v<P.length;v++){const R=P[_],F=P[v];F.start<=R.start+R.count+1?R.count=Math.max(R.count,F.start+F.count-R.start):(++_,P[_]=F)}P.length=_+1;for(let v=0,R=P.length;v<R;v++){const F=P[v];e.bufferSubData(x,F.start*O.BYTES_PER_ELEMENT,O,F.start,F.count)}b.clearUpdateRanges()}b.onUploadCallback()}function o(p){return p.isInterleavedBufferAttribute&&(p=p.data),n.get(p)}function s(p){p.isInterleavedBufferAttribute&&(p=p.data);const b=n.get(p);b&&(e.deleteBuffer(b.buffer),n.delete(p))}function u(p,b){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const O=n.get(p);(!O||O.version<p.version)&&n.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const x=n.get(p);if(x===void 0)n.set(p,t(p,b));else if(x.version<p.version){if(x.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(x.buffer,p,b),x.version=p.version}}return{get:o,remove:s,update:u}}var Yo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$o=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Zo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jo=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ef=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,of="#error Unbundled Three material",ff="#error Unbundled Three material",uf="#error Unbundled Three material",lf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,vf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ef=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xf="#error Unbundled Three material",Tf="#error Unbundled Three material",Af="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,If=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nf="#error Unbundled Three material",Ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Of="#error Unbundled Three material",Bf="#error Unbundled Three material",Gf="#error Unbundled Three material",Hf="#error Unbundled Three material",Vf="#error Unbundled Three material",kf="#error Unbundled Three material",Wf="#error Unbundled Three material",Xf="#error Unbundled Three material",zf="#error Unbundled Three material",Kf="#error Unbundled Three material",qf="#error Unbundled Three material",Yf="#error Unbundled Three material",$f="#error Unbundled Three material",Zf="#error Unbundled Three material",Qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ru=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,au="#error Unbundled Three material",su="#error Unbundled Three material",ou=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fu=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lu=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,cu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,du="#error Unbundled Three material",pu="#error Unbundled Three material",hu="#error Unbundled Three material",mu="#error Unbundled Three material",_u="#error Unbundled Three material",gu="#error Unbundled Three material",vu="#error Unbundled Three material",Eu="#error Unbundled Three material",Mu="#error Unbundled Three material",Su="#error Unbundled Three material",xu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Au=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ru=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pu="#error Unbundled Three material",Uu="#error Unbundled Three material",Lu="#error Unbundled Three material",wu="#error Unbundled Three material",yu="#error Unbundled Three material",Iu="#error Unbundled Three material",Du=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nu=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ou=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Bu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vu=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ku="#error Unbundled Three material",Wu="#error Unbundled Three material",Xu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,qu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$u=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qu=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ju=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ju=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,el=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,tl=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,nl=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,il=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,rl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,al=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sl=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ol=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fl=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ul=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ll="#error Unbundled Three material",cl="#error Unbundled Three material",dl="#error Unbundled Three material",pl="#error Unbundled Three material",hl="#error Unbundled Three material",ml="#error Unbundled Three material",_l="#error Unbundled Three material",gl="#error Unbundled Three material",vl="#error Unbundled Three material",El="#error Unbundled Three material",Ml="#error Unbundled Three material",Sl="#error Unbundled Three material",xl=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Tl=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Al="#error Unbundled Three material",Rl="#error Unbundled Three material",bl=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cl=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,we={alphahash_fragment:Yo,alphahash_pars_fragment:$o,alphamap_fragment:Zo,alphamap_pars_fragment:Qo,alphatest_fragment:Jo,alphatest_pars_fragment:jo,aomap_fragment:ef,aomap_pars_fragment:tf,batching_pars_vertex:nf,batching_vertex:rf,begin_vertex:af,beginnormal_vertex:sf,bsdfs:of,iridescence_fragment:ff,bumpmap_pars_fragment:uf,clipping_planes_fragment:lf,clipping_planes_pars_fragment:cf,clipping_planes_pars_vertex:df,clipping_planes_vertex:pf,color_fragment:hf,color_pars_fragment:mf,color_pars_vertex:_f,color_vertex:gf,common:vf,defaultnormal_vertex:Ef,displacementmap_pars_vertex:Mf,displacementmap_vertex:Sf,emissivemap_fragment:xf,emissivemap_pars_fragment:Tf,colorspace_fragment:Af,colorspace_pars_fragment:Rf,envmap_fragment:bf,envmap_common_pars_fragment:Cf,envmap_pars_fragment:Pf,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:Hf,envmap_vertex:Lf,fog_vertex:wf,fog_pars_vertex:yf,fog_fragment:If,fog_pars_fragment:Df,gradientmap_pars_fragment:Nf,lightmap_pars_fragment:Ff,lights_lambert_fragment:Of,lights_lambert_pars_fragment:Bf,lights_pars_begin:Gf,lights_toon_fragment:Vf,lights_toon_pars_fragment:kf,lights_phong_fragment:Wf,lights_phong_pars_fragment:Xf,lights_physical_fragment:zf,lights_physical_pars_fragment:Kf,lights_fragment_begin:qf,lights_fragment_maps:Yf,lights_fragment_end:$f,lightprobes_pars_fragment:Zf,logdepthbuf_fragment:Qf,logdepthbuf_pars_fragment:Jf,logdepthbuf_pars_vertex:jf,logdepthbuf_vertex:eu,map_fragment:tu,map_pars_fragment:nu,map_particle_fragment:iu,map_particle_pars_fragment:ru,metalnessmap_fragment:au,metalnessmap_pars_fragment:su,morphinstance_vertex:ou,morphcolor_vertex:fu,morphnormal_vertex:uu,morphtarget_pars_vertex:lu,morphtarget_vertex:cu,normal_fragment_begin:du,normal_fragment_maps:pu,normal_pars_fragment:hu,normal_pars_vertex:mu,normal_vertex:_u,normalmap_pars_fragment:gu,clearcoat_normal_fragment_begin:vu,clearcoat_normal_fragment_maps:Eu,clearcoat_pars_fragment:Mu,iridescence_pars_fragment:Su,opaque_fragment:xu,packing:Tu,premultiplied_alpha_fragment:Au,project_vertex:Ru,dithering_fragment:bu,dithering_pars_fragment:Cu,roughnessmap_fragment:Pu,roughnessmap_pars_fragment:Uu,shadowmap_pars_fragment:Lu,shadowmap_pars_vertex:wu,shadowmap_vertex:yu,shadowmask_pars_fragment:Iu,skinbase_vertex:Du,skinning_pars_vertex:Nu,skinning_vertex:Fu,skinnormal_vertex:Ou,specularmap_fragment:Bu,specularmap_pars_fragment:Gu,tonemapping_fragment:Hu,tonemapping_pars_fragment:Vu,transmission_fragment:ku,transmission_pars_fragment:Wu,uv_pars_fragment:Xu,uv_pars_vertex:zu,uv_vertex:Ku,worldpos_vertex:qu,background_vert:Yu,background_frag:$u,backgroundCube_vert:Zu,backgroundCube_frag:Qu,cube_vert:Ju,cube_frag:ju,depth_vert:el,depth_frag:tl,distance_vert:nl,distance_frag:il,equirect_vert:rl,equirect_frag:al,linedashed_vert:sl,linedashed_frag:ol,meshbasic_vert:fl,meshbasic_frag:ul,meshlambert_vert:ll,meshlambert_frag:cl,meshmatcap_vert:dl,meshmatcap_frag:pl,meshnormal_vert:hl,meshnormal_frag:ml,meshphong_vert:_l,meshphong_frag:gl,meshphysical_vert:vl,meshphysical_frag:El,meshtoon_vert:Ml,meshtoon_frag:Sl,points_vert:xl,points_frag:Tl,shadow_vert:Al,shadow_frag:Rl,sprite_vert:bl,sprite_frag:Cl},de={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},It={basic:{uniforms:vt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:vt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:vt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:vt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:vt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Qe(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:vt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:vt([de.points,de.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:vt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:vt([de.common,de.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:vt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:vt([de.sprite,de.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:vt([de.common,de.displacementmap,{referencePosition:{value:new ke},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:vt([de.lights,de.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};It.physical={uniforms:vt([It.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};const Dn={r:0,b:0,g:0},Pl=new ln,Wa=new Oe;Wa.set(-1,0,0,0,1,0,0,0,1);function Ul(e,n,t,i,o,s){const u=new Qe(0);let p=o===!0?0:1,b,x,O=null,P=0,_=null;function v(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){const S=E.backgroundBlurriness>0;y=n.get(y,S)}return y}function R(E){let y=!1;const S=v(E);S===null?c(u,p):S&&S.isColor&&(c(S,1),y=!0);const L=e.xr.getEnvironmentBlendMode();L==="additive"?t.buffers.color.setClear(0,0,0,1,s):L==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(e.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function F(E,y){const S=v(y);S&&S.isCubeTexture?(x===void 0&&(x=new nn(new Ri(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:mi(It.backgroundCube.uniforms),vertexShader:It.backgroundCube.vertexShader,fragmentShader:It.backgroundCube.fragmentShader,side:xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(L,M,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(x)),x.material.uniforms.envMap.value=S,x.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(Pl.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&x.material.uniforms.backgroundRotation.value.premultiply(Wa),x.material.toneMapped=et.getTransfer(S.colorSpace)!==Ke,(O!==S||P!==S.version||_!==e.toneMapping)&&(x.material.needsUpdate=!0,O=S,P=S.version,_=e.toneMapping),x.layers.enableAll(),E.unshift(x,x.geometry,x.material,0,0,null)):S&&S.isTexture&&(b===void 0&&(b=new nn(new Ta(2,2),new Kt({name:"BackgroundMaterial",uniforms:mi(It.background.uniforms),vertexShader:It.background.vertexShader,fragmentShader:It.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),b.geometry.deleteAttribute("normal"),Object.defineProperty(b.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(b)),b.material.uniforms.t2D.value=S,b.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,b.material.toneMapped=et.getTransfer(S.colorSpace)!==Ke,S.matrixAutoUpdate===!0&&S.updateMatrix(),b.material.uniforms.uvTransform.value.copy(S.matrix),(O!==S||P!==S.version||_!==e.toneMapping)&&(b.material.needsUpdate=!0,O=S,P=S.version,_=e.toneMapping),b.layers.enableAll(),E.unshift(b,b.geometry,b.material,0,0,null))}function c(E,y){E.getRGB(Dn,Aa(e)),t.buffers.color.setClear(Dn.r,Dn.g,Dn.b,y,s)}function l(){x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0),b!==void 0&&(b.geometry.dispose(),b.material.dispose(),b=void 0)}return{getClearColor:function(){return u},setClearColor:function(E,y=1){u.set(E),p=y,c(u,p)},getClearAlpha:function(){return p},setClearAlpha:function(E){p=E,c(u,p)},render:R,addToRenderList:F,dispose:l}}function Ll(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},o=_(null);let s=o,u=!1;function p(N,z,$,A,Q){let Y=!1;const V=P(N,A,$,z);s!==V&&(s=V,x(s.object)),Y=v(N,A,$,Q),Y&&R(N,A,$,Q),Q!==null&&n.update(Q,e.ELEMENT_ARRAY_BUFFER),(Y||u)&&(u=!1,S(N,z,$,A),Q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Q).buffer))}function b(){return e.createVertexArray()}function x(N){return e.bindVertexArray(N)}function O(N){return e.deleteVertexArray(N)}function P(N,z,$,A){const Q=A.wireframe===!0;let Y=i[z.id];Y===void 0&&(Y={},i[z.id]=Y);const V=N.isInstancedMesh===!0?N.id:0;let le=Y[V];le===void 0&&(le={},Y[V]=le);let K=le[$.id];K===void 0&&(K={},le[$.id]=K);let j=K[Q];return j===void 0&&(j=_(b()),K[Q]=j),j}function _(N){const z=[],$=[],A=[];for(let Q=0;Q<t;Q++)z[Q]=0,$[Q]=0,A[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:$,attributeDivisors:A,object:N,attributes:{},index:null}}function v(N,z,$,A){const Q=s.attributes,Y=z.attributes;let V=0;const le=$.getAttributes();for(const K in le)if(le[K].location>=0){const ie=Q[K];let Ae=Y[K];if(Ae===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(Ae=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(Ae=N.instanceColor)),ie===void 0||ie.attribute!==Ae||Ae&&ie.data!==Ae.data)return!0;V++}return s.attributesNum!==V||s.index!==A}function R(N,z,$,A){const Q={},Y=z.attributes;let V=0;const le=$.getAttributes();for(const K in le)if(le[K].location>=0){let ie=Y[K];ie===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor));const Ae={};Ae.attribute=ie,ie&&ie.data&&(Ae.data=ie.data),Q[K]=Ae,V++}s.attributes=Q,s.attributesNum=V,s.index=A}function F(){const N=s.newAttributes;for(let z=0,$=N.length;z<$;z++)N[z]=0}function c(N){l(N,0)}function l(N,z){const $=s.newAttributes,A=s.enabledAttributes,Q=s.attributeDivisors;$[N]=1,A[N]===0&&(e.enableVertexAttribArray(N),A[N]=1),Q[N]!==z&&(e.vertexAttribDivisor(N,z),Q[N]=z)}function E(){const N=s.newAttributes,z=s.enabledAttributes;for(let $=0,A=z.length;$<A;$++)z[$]!==N[$]&&(e.disableVertexAttribArray($),z[$]=0)}function y(N,z,$,A,Q,Y,V){V===!0?e.vertexAttribIPointer(N,z,$,Q,Y):e.vertexAttribPointer(N,z,$,A,Q,Y)}function S(N,z,$,A){F();const Q=A.attributes,Y=$.getAttributes(),V=z.defaultAttributeValues;for(const le in Y){const K=Y[le];if(K.location>=0){let j=Q[le];if(j===void 0&&(le==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),le==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){const ie=j.normalized,Ae=j.itemSize,Ie=n.get(j);if(Ie===void 0)continue;const W=Ie.buffer,he=Ie.type,Ee=Ie.bytesPerElement,Re=he===e.INT||he===e.UNSIGNED_INT||j.gpuType===Ca;if(j.isInterleavedBufferAttribute){const me=j.data,ye=me.isInterleavedBuffer===!0?me.stride:me.itemSize,_t=j.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let be=0;be<K.locationSize;be++)l(K.location+be,me.meshPerAttribute);N.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let be=0;be<K.locationSize;be++)c(K.location+be);e.bindBuffer(e.ARRAY_BUFFER,W);for(let be=0;be<K.locationSize;be++)y(K.location+be,Ae/K.locationSize,he,ie,ye*Ee,(_t+Ae/K.locationSize*be)*Ee,Re)}else{if(j.isInstancedBufferAttribute){for(let me=0;me<K.locationSize;me++)l(K.location+me,j.meshPerAttribute);N.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let me=0;me<K.locationSize;me++)c(K.location+me);e.bindBuffer(e.ARRAY_BUFFER,W);for(let me=0;me<K.locationSize;me++)y(K.location+me,Ae/K.locationSize,he,ie,Ae*Ee,Ae/K.locationSize*me*Ee,Re)}}else if(V!==void 0){const ie=V[le];if(ie!==void 0)switch(ie.length){case 2:e.vertexAttrib2fv(K.location,ie);break;case 3:e.vertexAttrib3fv(K.location,ie);break;case 4:e.vertexAttrib4fv(K.location,ie);break;default:e.vertexAttrib1fv(K.location,ie)}}}}E()}function L(){q();for(const N in i){const z=i[N];for(const $ in z){const A=z[$];for(const Q in A){const Y=A[Q];for(const V in Y)O(Y[V].object),delete Y[V];delete A[Q]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;const z=i[N.id];for(const $ in z){const A=z[$];for(const Q in A){const Y=A[Q];for(const V in Y)O(Y[V].object),delete Y[V];delete A[Q]}}delete i[N.id]}function f(N){for(const z in i){const $=i[z];for(const A in $){const Q=$[A];if(Q[N.id]===void 0)continue;const Y=Q[N.id];for(const V in Y)O(Y[V].object),delete Y[V];delete Q[N.id]}}}function h(N){for(const z in i){const $=i[z],A=N.isInstancedMesh===!0?N.id:0,Q=$[A];if(Q!==void 0){for(const Y in Q){const V=Q[Y];for(const le in V)O(V[le].object),delete V[le];delete Q[Y]}delete $[A],Object.keys($).length===0&&delete i[z]}}}function q(){I(),u=!0,s!==o&&(s=o,x(s.object))}function I(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:p,reset:q,resetDefaultState:I,dispose:L,releaseStatesOfGeometry:M,releaseStatesOfObject:h,releaseStatesOfProgram:f,initAttributes:F,enableAttribute:c,disableUnusedAttributes:E}}function wl(e,n,t){let i;function o(b){i=b}function s(b,x){e.drawArrays(i,b,x),t.update(x,i,1)}function u(b,x,O){O!==0&&(e.drawArraysInstanced(i,b,x,O),t.update(x,i,O))}function p(b,x,O){if(O===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,b,0,x,0,O);let _=0;for(let v=0;v<O;v++)_+=x[v];t.update(_,i,1)}this.setMode=o,this.render=s,this.renderInstances=u,this.renderMultiDraw=p}function yl(e,n,t,i){let o;function s(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){const f=n.get("EXT_texture_filter_anisotropic");o=e.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(f){return!(f!==zt&&i.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(f){const h=f===Vt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(f!==Dt&&f!==Xt&&!h&&i.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function b(f){if(f==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let x=t.precision!==void 0?t.precision:"highp";const O=b(x);O!==x&&(Ve("WebGLRenderer:",x,"not supported, using",O,"instead."),x=O);const P=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&P===!1;t.reversedDepthBuffer===!0&&P===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&P===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const v=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),F=e.getParameter(e.MAX_TEXTURE_SIZE),c=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),l=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=e.getParameter(e.MAX_SAMPLES),M=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:b,textureFormatReadable:u,textureTypeReadable:p,precision:x,logarithmicDepthBuffer:_,reversedDepthBuffer:P,maxTextures:v,maxVertexTextures:R,maxTextureSize:F,maxCubemapSize:c,maxAttributes:l,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:S,maxSamples:L,samples:M}}function Il(e){const n=this;let t=null,i=0,o=!1,s=!1;const u=new Zs,p=new Oe,b={value:null,needsUpdate:!1};this.uniform=b,this.numPlanes=0,this.numIntersection=0,this.init=function(P,_){const v=P.length!==0||_||i!==0||o;return o=_,i=P.length,v},this.beginShadows=function(){s=!0,O(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(P,_){t=O(P,_,0)},this.setState=function(P,_,v){const R=P.clippingPlanes,F=P.clipIntersection,c=P.clipShadows,l=e.get(P);if(!o||R===null||R.length===0||s&&!c)s?O(null):x();else{const E=s?0:i,y=E*4;let S=l.clippingState||null;b.value=S,S=O(R,_,y,v);for(let L=0;L!==y;++L)S[L]=t[L];l.clippingState=S,this.numIntersection=F?this.numPlanes:0,this.numPlanes+=E}};function x(){b.value!==t&&(b.value=t,b.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function O(P,_,v,R){const F=P!==null?P.length:0;let c=null;if(F!==0){if(c=b.value,R!==!0||c===null){const l=v+F*4,E=_.matrixWorldInverse;p.getNormalMatrix(E),(c===null||c.length<l)&&(c=new Float32Array(l));for(let y=0,S=v;y!==F;++y,S+=4)u.copy(P[y]).applyMatrix4(E,p),u.normal.toArray(c,S),c[S+3]=u.constant}b.value=c,b.needsUpdate=!0}return n.numPlanes=F,n.numIntersection=0,c}}class Li extends Nt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},o=[i,i,i,i,i,i];this.texture=new Ra(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new Ri(5,5,5),s=new Kt({name:"CubemapFromEquirect",uniforms:mi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xt,blending:on});s.uniforms.tEquirect.value=t;const u=new nn(o,s),p=t.minFilter;return t.minFilter===Zt&&(t.minFilter=Ut),new _i(1,10,this).update(n,u),t.minFilter=p,u.geometry.dispose(),u.material.dispose(),this}clear(n,t=!0,i=!0,o=!0){const s=n.getRenderTarget();for(let u=0;u<6;u++)n.setRenderTarget(this,u),n.clear(t,i,o);n.setRenderTarget(s)}}const Dr=256,Dl=3,Nl=20,Xa=256,za=16,Fl=3,Ol=new ke,Bl=new Qe;class Wn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _i(1,10,null),this._boxMesh=new nn(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,o=100,s={}){const{size:u=256,position:p=Ol}=s,b=this._renderer;this._setSize(u);const x=this._allocateTarget(),O=this._getSourceTarget(!0);t>0&&(O.texture.mipmapsAutoUpdate=!1);const P=b.autoClear,_=b.autoClearColor,v=b.autoClearDepth,R=b.autoClearStencil,F=n.background;b.autoClear=!0,b.autoClearColor=!0,b.autoClearDepth=!0,b.autoClearStencil=!0,F===null&&(n.background=b.getClearColor(Bl));const c=new _i(i,o,O);return c.position.copy(p),c.update(b,n),b.autoClear=P,b.autoClearColor=_,b.autoClearDepth=v,b.autoClearStencil=R,n.background=F,t>0&&(O.texture.mipmapsAutoUpdate=!0,this._blur(x,t)),this._applyPMREM(x),x}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Or(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Dr,wo(n))}_fromTexture(n,t){n.mapping===kn||n.mapping===Cn?this._setSize(n.image.length===0?Dr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Nr(n,!1,!1),i=Math.log2(n)-Dl;for(let o=0;o<=i;o++)t.texture.mipmaps.push({width:n>>o,height:n>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Nr(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const o=this._boxMesh,s=this._cubeCamera;o.material=i,s.renderTarget=n,s.activeMipmapLevel=t;const u=n.width>>t;n.viewport.set(0,0,u,u),s.update(this._renderer,o),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===kn||n.mapping===Cn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Or()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fr()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Gl(),this._integrationMaterial=Hl());const t=this._cubeSize,i=n.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/za);for(let u=0;u<=i;u++){const p=Wn.lodToRoughness(u,i);if(u>i-Fl)s.roughness.value=p,this._renderCube(n,u,this._integrationMaterial);else{const b=p>0?Math.log2(t)+.5*Math.log2(6/(Xa*Math.pow(p,4)))+.5:0;o.roughness.value=p,o.lodBias.value=b,this._renderCube(n,u,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Vl());const i=this._blurMaterial,o=i.uniforms,s=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=s.texture,this._renderCube(n,0,i),o.envMap.value=n.texture,this._renderCube(s,0,i)}}function Nr(e,n,t){return new Li(e,{minFilter:Zt,generateMipmaps:n,type:Vt,colorSpace:bi,depthBuffer:t})}function Ln(e,n,t){return new Kt({name:e,uniforms:n,vertexShader:we.cube_vert,fragmentShader:t,side:xt,blending:on,depthTest:!1,depthWrite:!1})}function Gl(){return Ln("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xa}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Hl(){return Ln("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:za}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Vl(){return Ln("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nl}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Fr(){return Ln("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Or(){return Ln("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kl(e){let n=new WeakMap,t=new WeakMap,i=null;function o(_,v=!1){return _==null?null:v?u(_):s(_)}function s(_){if(_&&_.isTexture){const v=_.mapping;if(v===ai||v===si)if(n.has(_)){const R=n.get(_).texture;return p(R,_.mapping)}else{const R=_.image;if(R&&R.height>0){const F=new Li(R.height);return F.fromEquirectangularTexture(e,_),n.set(_,F),_.addEventListener("dispose",x),p(F.texture,_.mapping)}else return null}}return _}function u(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const v=_.mapping,R=v===ai||v===si,F=v===kn||v===Cn;if(R||F){let c=t.get(_);const l=c!==void 0?c.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==l)return i===null&&(i=new Wn(e)),c=R?i.fromEquirectangular(_,c):i.fromCubemap(_,c),c.texture.pmremVersion=_.pmremVersion,t.set(_,c),c.texture;if(c!==void 0)return c.texture;{const E=_.image;return R&&E&&E.height>0||F&&E&&b(E)?(i===null&&(i=new Wn(e)),c=R?i.fromEquirectangular(_):i.fromCubemap(_),c.texture.pmremVersion=_.pmremVersion,t.set(_,c),_.addEventListener("dispose",O),c.texture):null}}}return _}function p(_,v){return v===ai?_.mapping=kn:v===si&&(_.mapping=Cn),_}function b(_){let v=0;const R=6;for(let F=0;F<R;F++)_[F]!==void 0&&v++;return v===R}function x(_){const v=_.target;v.removeEventListener("dispose",x);const R=n.get(v);R!==void 0&&(n.delete(v),R.dispose())}function O(_){const v=_.target;v.removeEventListener("dispose",O);const R=t.get(v);R!==void 0&&(t.delete(v),R.dispose())}function P(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:o,dispose:P}}function Wl(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const o=e.getExtension(i);return n[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&oo("WebGLRenderer: "+i+" extension not supported."),o}}}function Xl(e,n,t,i){const o={},s=new WeakMap,u=new FinalizationRegistry(R=>delete o[R]);function p(R){b(R.target)}function b(R){R.index!==null&&n.remove(R.index);for(const c in R.attributes)n.remove(R.attributes[c]);R.removeEventListener("dispose",p),delete o[R.id],u.unregister(R);const F=s.get(R);F&&(n.remove(F),s.delete(R)),i.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,t.memory.geometries--}function x(R,F){return o[F.id]!==void 0||(F.addEventListener("dispose",p),o[F.id]=new WeakRef(F),u.register(F,F.id,F),t.memory.geometries++),F}function O(R){const F=R.attributes;for(const c in F)n.update(F[c],e.ARRAY_BUFFER)}function P(R){const F=R.index,c=R.attributes.position;let l=0;if(c===void 0)return;const E=F!==null?F.array.length:c.array.length/3-1,y=c.count>=65535?Po:Uo,S=new y(Math.ceil(E/3)*6,1),L=S.array;if(F!==null){const f=F.array;l=F.version;for(let h=0,q=0;h<E;h+=3){const I=f[h+0],N=f[h+1],z=f[h+2];L[q++]=I,L[q++]=N,L[q++]=N,L[q++]=z,L[q++]=z,L[q++]=I}}else{l=c.version;for(let f=0,h=0;f<E;f+=3){const q=f+0,I=f+1,N=f+2;L[h++]=q,L[h++]=I,L[h++]=I,L[h++]=N,L[h++]=N,L[h++]=q}}S.version=l;const M=s.get(R);M&&n.remove(M),s.set(R,S)}function _(R){const F=s.get(R);if(F){const c=R.index;c!==null&&F.version<c.version&&P(R)}else P(R);return s.get(R)}function v(){for(const R in o){const F=o[R].deref();F!==void 0&&b(F)}}return{get:x,update:O,getWireframeAttribute:_,dispose:v}}function zl(e,n,t){let i;function o(P){i=P}let s,u;function p(P){s=P.type,u=P.bytesPerElement}function b(P,_){e.drawElements(i,_,s,P*u),t.update(_,i,1)}function x(P,_,v){v!==0&&(e.drawElementsInstanced(i,_,s,P*u,v),t.update(_,i,v))}function O(P,_,v){if(v===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,s,P,0,v);let F=0;for(let c=0;c<v;c++)F+=_[c];t.update(F,i,1)}this.setMode=o,this.setIndex=p,this.render=b,this.renderInstances=x,this.renderMultiDraw=O}function Kl(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,u,p){switch(t.calls++,u){case e.TRIANGLES:t.triangles+=p*(s/3);break;case e.LINES:t.lines+=p*(s/2);break;case e.LINE_STRIP:t.lines+=p*(s-1);break;case e.LINE_LOOP:t.lines+=p*s;break;case e.POINTS:t.points+=p*s;break;default:Ze("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:o,update:i}}function ql(e,n,t){const i=new WeakMap,o=new mt;function s(u,p,b){const x=u.morphTargetInfluences,O=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,P=O!==void 0?O.length:0;let _=i.get(p);if(_===void 0||_.count!==P){let q=function(){f.dispose(),i.delete(p),p.removeEventListener("dispose",q)};_!==void 0&&_.texture.dispose();const v=p.morphAttributes.position!==void 0,R=p.morphAttributes.normal!==void 0,F=p.morphAttributes.color!==void 0,c=p.morphAttributes.position||[],l=p.morphAttributes.normal||[],E=p.morphAttributes.color||[];let y=0;v===!0&&(y=1),R===!0&&(y=2),F===!0&&(y=3);let S=p.attributes.position.count*y,L=1;S>n.maxTextureSize&&(L=Math.ceil(S/n.maxTextureSize),S=n.maxTextureSize);const M=new Float32Array(S*L*4*P),f=new Pa(M,S,L,P);f.type=Xt,f.needsUpdate=!0;const h=y*4;for(let I=0;I<P;I++){const N=c[I],z=l[I],$=E[I],A=S*L*4*I;for(let Q=0;Q<N.count;Q++){const Y=Q*h;v===!0&&(o.fromBufferAttribute(N,Q),M[A+Y+0]=o.x,M[A+Y+1]=o.y,M[A+Y+2]=o.z,M[A+Y+3]=0),R===!0&&(o.fromBufferAttribute(z,Q),M[A+Y+4]=o.x,M[A+Y+5]=o.y,M[A+Y+6]=o.z,M[A+Y+7]=0),F===!0&&(o.fromBufferAttribute($,Q),M[A+Y+8]=o.x,M[A+Y+9]=o.y,M[A+Y+10]=o.z,M[A+Y+11]=$.itemSize===4?o.w:1)}}_={count:P,texture:f,size:new Mt(S,L)},i.set(p,_),p.addEventListener("dispose",q)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)b.getUniforms().setValue(e,"morphTexture",u.morphTexture,t);else{let v=0;for(let F=0;F<x.length;F++)v+=x[F];const R=p.morphTargetsRelative?1:1-v;b.getUniforms().setValue(e,"morphTargetBaseInfluence",R),b.getUniforms().setValue(e,"morphTargetInfluences",x)}b.getUniforms().setValue(e,"morphTargetsTexture",_.texture,t),b.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}return{update:s}}function Yl(e,n,t,i,o){let s=new WeakMap;function u(x){const O=o.render.frame,P=x.geometry,_=n.get(x,P);if(s.get(_)!==O&&(n.update(_),s.set(_,O)),x.isInstancedMesh&&(x.hasEventListener("dispose",b)===!1&&x.addEventListener("dispose",b),s.get(x)!==O&&(t.update(x.instanceMatrix,e.ARRAY_BUFFER),x.instanceColor!==null&&t.update(x.instanceColor,e.ARRAY_BUFFER),s.set(x,O))),x.isSkinnedMesh){const v=x.skeleton;s.get(v)!==O&&(v.update(),s.set(v,O))}return _}function p(){s=new WeakMap}function b(x){const O=x.target;O.removeEventListener("dispose",b),i.releaseStatesOfObject(O),t.remove(O.instanceMatrix),O.instanceColor!==null&&t.remove(O.instanceColor)}return{update:u,dispose:p}}const $l={[Fa]:"LINEAR_TONE_MAPPING",[Na]:"REINHARD_TONE_MAPPING",[Da]:"CINEON_TONE_MAPPING",[Ia]:"ACES_FILMIC_TONE_MAPPING",[ya]:"AGX_TONE_MAPPING",[wa]:"NEUTRAL_TONE_MAPPING",[La]:"CUSTOM_TONE_MAPPING"};function Zl(e,n,t,i,o,s){const u=new Nt(n,t,{type:e,depthBuffer:o,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let p=null,b=null,x=null;const O=new _a;O.setAttribute("position",new $i([-1,3,0,-1,-1,0,3,-1,0],3)),O.setAttribute("uv",new $i([0,2,0,0,2,0],2));const P=new to({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new nn(O,P),v=new no(-1,1,1,-1,0,1);let R=null,F=null,c=!1,l,E=null,y=[],S=!1;this.setSize=function(L,M){u.setSize(L,M),p!==null&&p.setSize(L,M),b!==null&&b.setSize(L,M);for(let f=0;f<y.length;f++){const h=y[f];h.setSize&&h.setSize(L,M)}},this.setEffects=function(L){y=L,S=y.length>0&&y[0].isRenderPass===!0;const M=u.width,f=u.height;y.length>0&&p===null&&(p=new Nt(M,f,{type:Vt,depthBuffer:!1,stencilBuffer:!1}),b=new Nt(M,f,{type:Vt,depthBuffer:!1,stencilBuffer:!1}));const h=o===!0&&y.some(q=>q.needsDepthTexture===!0);h!==(u.depthTexture!==null)&&(h===!0&&x===null&&(x=new Rn(M,f),s===!0&&(x.format=Jt,x.type=dn)),u.dispose(),u.depthTexture=h?x:null,u.resolveDepthBuffer=h,u.storeMultisampledDepthBuffer=h);for(let q=0;q<y.length;q++){const I=y[q];I.setSize&&I.setSize(M,f),h&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(x)}},this.begin=function(L,M){if(c||L.toneMapping===Ht&&y.length===0)return!1;if(E=M,M!==null){const f=M.width,h=M.height;(u.width!==f||u.height!==h)&&this.setSize(f,h)}return S===!1&&L.setRenderTarget(u),l=L.toneMapping,L.toneMapping=Ht,!0},this.hasRenderPass=function(){return S},this.end=function(L,M){L.toneMapping=l,c=!0;let f=u,h=p;for(let q=0;q<y.length;q++){const I=y[q];I.enabled!==!1&&(I.render(L,h,f,M),I.needsSwap!==!1&&(f=h,h=h===p?b:p))}if(R!==L.outputColorSpace||F!==L.toneMapping){R=L.outputColorSpace,F=L.toneMapping,P.defines={},et.getTransfer(R)===Ke&&(P.defines.SRGB_TRANSFER="");const q=$l[F];q&&(P.defines[q]=""),P.needsUpdate=!0}P.uniforms.tDiffuse.value=f.texture,L.setRenderTarget(E),L.render(_,v),E=null,c=!1},this.isCompositing=function(){return c},this.dispose=function(){u.dispose(),p!==null&&p.dispose(),b!==null&&b.dispose(),O.dispose(),P.dispose()}}const Ka=new Oo,qa=new Rn(1,1),Ya=new ga(1),$a=new Pa,Za=new Fo,Qa=new Ra,Br=[],Gr=[],Hr=new Float32Array(16),Vr=new Float32Array(9),kr=new Float32Array(4);function pn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const o=n*t;let s=Br[o];if(s===void 0&&(s=new Float32Array(o),Br[o]=s),n!==0){i.toArray(s,0);for(let u=1,p=0;u!==n;++u)p+=t,e[u].toArray(s,p)}return s}function at(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function st(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function zn(e,n){let t=Gr[n];t===void 0&&(t=new Int32Array(n),Gr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Ql(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Jl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2fv(this.addr,n),st(t,n)}}function jl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(at(t,n))return;e.uniform3fv(this.addr,n),st(t,n)}}function ec(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4fv(this.addr,n),st(t,n)}}function tc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),st(t,n)}else{if(at(t,i))return;kr.set(i),e.uniformMatrix2fv(this.addr,!1,kr),st(t,i)}}function nc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),st(t,n)}else{if(at(t,i))return;Vr.set(i),e.uniformMatrix3fv(this.addr,!1,Vr),st(t,i)}}function ic(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),st(t,n)}else{if(at(t,i))return;Hr.set(i),e.uniformMatrix4fv(this.addr,!1,Hr),st(t,i)}}function rc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function ac(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2iv(this.addr,n),st(t,n)}}function sc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(at(t,n))return;e.uniform3iv(this.addr,n),st(t,n)}}function oc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4iv(this.addr,n),st(t,n)}}function fc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function uc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2uiv(this.addr,n),st(t,n)}}function lc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(at(t,n))return;e.uniform3uiv(this.addr,n),st(t,n)}}function cc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4uiv(this.addr,n),st(t,n)}}function Kn(e){return e.version===0&&(e.compareFunction=ma,e.needsUpdate=!0),e}function dc(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o);let s;this.type===e.SAMPLER_2D_SHADOW?s=Kn(qa):s=Ka,t.setTexture2D(n||s,o)}function pc(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(n||Za,o)}function hc(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Kn(Ya):s=Qa,t.setTextureCube(n||s,o)}function mc(e,n,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(n||$a,o)}function _c(e){switch(e){case 5126:return Ql;case 35664:return Jl;case 35665:return jl;case 35666:return ec;case 35674:return tc;case 35675:return nc;case 35676:return ic;case 5124:case 35670:return rc;case 35667:case 35671:return ac;case 35668:case 35672:return sc;case 35669:case 35673:return oc;case 5125:return fc;case 36294:return uc;case 36295:return lc;case 36296:return cc;case 35678:case 36198:case 36298:case 36306:case 35682:return dc;case 35679:case 36299:case 36307:return pc;case 35680:case 36300:case 36308:case 36293:return hc;case 36289:case 36303:case 36311:case 36292:return mc}}function gc(e,n){e.uniform1fv(this.addr,n)}function vc(e,n){const t=pn(n,this.size,2);e.uniform2fv(this.addr,t)}function Ec(e,n){const t=pn(n,this.size,3);e.uniform3fv(this.addr,t)}function Mc(e,n){const t=pn(n,this.size,4);e.uniform4fv(this.addr,t)}function Sc(e,n){const t=pn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function xc(e,n){const t=pn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Tc(e,n){const t=pn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Ac(e,n){e.uniform1iv(this.addr,n)}function Rc(e,n){e.uniform2iv(this.addr,n)}function bc(e,n){e.uniform3iv(this.addr,n)}function Cc(e,n){e.uniform4iv(this.addr,n)}function Pc(e,n){e.uniform1uiv(this.addr,n)}function Uc(e,n){e.uniform2uiv(this.addr,n)}function Lc(e,n){e.uniform3uiv(this.addr,n)}function wc(e,n){e.uniform4uiv(this.addr,n)}function yc(e,n,t){const i=this.cache,o=n.length,s=zn(t,o);at(i,s)||(e.uniform1iv(this.addr,s),st(i,s));let u;this.type===e.SAMPLER_2D_SHADOW?u=Kn(qa):u=Ka;for(let p=0;p!==o;++p)t.setTexture2D(n[p]||u,s[p])}function Ic(e,n,t){const i=this.cache,o=n.length,s=zn(t,o);at(i,s)||(e.uniform1iv(this.addr,s),st(i,s));for(let u=0;u!==o;++u)t.setTexture3D(n[u]||Za,s[u])}function Dc(e,n,t){const i=this.cache,o=n.length,s=zn(t,o);at(i,s)||(e.uniform1iv(this.addr,s),st(i,s));let u;this.type===e.SAMPLER_CUBE_SHADOW?u=Kn(Ya):u=Qa;for(let p=0;p!==o;++p)t.setTextureCube(n[p]||u,s[p])}function Nc(e,n,t){const i=this.cache,o=n.length,s=zn(t,o);at(i,s)||(e.uniform1iv(this.addr,s),st(i,s));for(let u=0;u!==o;++u)t.setTexture2DArray(n[u]||$a,s[u])}function Fc(e){switch(e){case 5126:return gc;case 35664:return vc;case 35665:return Ec;case 35666:return Mc;case 35674:return Sc;case 35675:return xc;case 35676:return Tc;case 5124:case 35670:return Ac;case 35667:case 35671:return Rc;case 35668:case 35672:return bc;case 35669:case 35673:return Cc;case 5125:return Pc;case 36294:return Uc;case 36295:return Lc;case 36296:return wc;case 35678:case 36198:case 36298:case 36306:case 35682:return yc;case 35679:case 36299:case 36307:return Ic;case 35680:case 36300:case 36308:case 36293:return Dc;case 36289:case 36303:case 36311:case 36292:return Nc}}class Oc{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_c(t.type)}}class Bc{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fc(t.type)}}class Gc{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const o=this.seq;for(let s=0,u=o.length;s!==u;++s){const p=o[s];p.setValue(n,t[p.id],i)}}}const fi=/(\w+)(\])?(\[|\.)?/g;function Wr(e,n){e.seq.push(n),e.map[n.id]=n}function Hc(e,n,t){const i=e.name,o=i.length;for(fi.lastIndex=0;;){const s=fi.exec(i),u=fi.lastIndex;let p=s[1];const b=s[2]==="]",x=s[3];if(b&&(p=p|0),x===void 0||x==="["&&u+2===o){Wr(t,x===void 0?new Oc(p,e,n):new Bc(p,e,n));break}else{let P=t.map[p];P===void 0&&(P=new Gc(p),Wr(t,P)),t=P}}}class Hn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let u=0;u<i;++u){const p=n.getActiveUniform(t,u),b=n.getUniformLocation(t,p.name);Hc(p,b,this)}const o=[],s=[];for(const u of this.seq)u.type===n.SAMPLER_2D_SHADOW||u.type===n.SAMPLER_CUBE_SHADOW||u.type===n.SAMPLER_2D_ARRAY_SHADOW?o.push(u):s.push(u);o.length>0&&(this.seq=o.concat(s))}setValue(n,t,i,o){const s=this.map[t];s!==void 0&&s.setValue(n,i,o)}setOptional(n,t,i){const o=t[i];o!==void 0&&this.setValue(n,i,o)}static upload(n,t,i,o){for(let s=0,u=t.length;s!==u;++s){const p=t[s],b=i[p.id];b.needsUpdate!==!1&&p.setValue(n,b.value,o)}}static seqWithValue(n,t){const i=[];for(let o=0,s=n.length;o!==s;++o){const u=n[o];u.id in t&&i.push(u)}return i}}function Xr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Vc=37297;let kc=0;function Wc(e,n){const t=e.split(`
`),i=[],o=Math.max(n-6,0),s=Math.min(n+6,t.length);for(let u=o;u<s;u++){const p=u+1;i.push(`${p===n?">":" "} ${p}: ${t[u]}`)}return i.join(`
`)}const zr=new Oe;function Xc(e){et._getMatrix(zr,et.workingColorSpace,e);const n=`mat3( ${zr.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(e)){case Ua:return[n,"LinearTransferOETF"];case Ke:return[n,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Kr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),s=(e.getShaderInfoLog(n)||"").trim();if(i&&s==="")return"";const u=/ERROR: 0:(\d+)/.exec(s);if(u){const p=parseInt(u[1]);return t.toUpperCase()+`

`+s+`

`+Wc(e.getShaderSource(n),p)}else return s}function zc(e,n){const t=Xc(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Kc={[Fa]:"Linear",[Na]:"Reinhard",[Da]:"Cineon",[Ia]:"ACESFilmic",[ya]:"AgX",[wa]:"Neutral",[La]:"Custom"};function qc(e,n){const t=Kc[n];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Nn=new ke;function Yc(){et.getLuminanceCoefficients(Nn);const e=Nn.x.toFixed(4),n=Nn.y.toFixed(4),t=Nn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $c(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(En).join(`
`)}function Zc(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Qc(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const s=e.getActiveAttrib(n,o),u=s.name;let p=1;s.type===e.FLOAT_MAT2&&(p=2),s.type===e.FLOAT_MAT3&&(p=3),s.type===e.FLOAT_MAT4&&(p=4),t[u]={type:s.type,location:e.getAttribLocation(n,u),locationSize:p}}return t}function En(e){return e!==""}function qr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Yr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Jc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ei(e){return e.replace(Jc,jc)}function jc(e,n){const t=we[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Ei(t)}const ed=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $r(e){return e.replace(ed,td)}function td(e,n,t,i){let o="";for(let s=parseInt(n);s<parseInt(t);s++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function Zr(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const nd={[Bn]:"SHADOWMAP_TYPE_PCF",[vn]:"SHADOWMAP_TYPE_VSM"};function id(e){return nd[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const rd={[Cn]:"ENVMAP_MODE_REFRACTION"};function ad(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":rd[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const sd={[No]:"ENVMAP_BLENDING_MULTIPLY",[Do]:"ENVMAP_BLENDING_MIX",[Io]:"ENVMAP_BLENDING_ADD"};function od(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":sd[e.combine]||"ENVMAP_BLENDING_NONE"}function fd(e,n,t,i){const o=e.getContext(),s=t.defines;let u=t.vertexShader,p=t.fragmentShader;const b=id(t),x=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",O=ad(t),P=od(t),_=$c(t),v=Zc(s),R=o.createProgram();let F,c,l=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(F=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(En).join(`
`),F.length>0&&(F+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(En).join(`
`),c.length>0&&(c+=`
`)):(F=[Zr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+O:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+b:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(En).join(`
`),c=[Zr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.envMap?"#define "+O:"",t.envMap?"#define "+P:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+b:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ht?"#define TONE_MAPPING":"",t.toneMapping!==Ht?we.tonemapping_pars_fragment:"",t.toneMapping!==Ht?qc("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,zc("linearToOutputTexel",t.outputColorSpace),Yc(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(En).join(`
`)),u=Ei(u),u=qr(u,t),u=Yr(u,t),p=Ei(p),p=qr(p,t),p=Yr(p,t),u=$r(u),p=$r(p),t.isRawShaderMaterial!==!0&&(l=`#version 300 es
`,F=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+F,c=["#define varying in",t.glslVersion===yr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const E=l+F+u,y=l+c+p,S=Xr(o,o.VERTEX_SHADER,E),L=Xr(o,o.FRAGMENT_SHADER,y);o.attachShader(R,S),o.attachShader(R,L),t.index0AttributeName!==void 0?o.bindAttribLocation(R,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(R,0,"position"),o.linkProgram(R);function M(I){if(e.debug.checkShaderErrors){const N=o.getProgramInfoLog(R)||"",z=o.getShaderInfoLog(S)||"",$=o.getShaderInfoLog(L)||"",A=N.trim(),Q=z.trim(),Y=$.trim();let V=!0,le=!0;if(o.getProgramParameter(R,o.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,R,S,L);else{const K=Kr(o,S,"vertex"),j=Kr(o,L,"fragment");Ze("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(R,o.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+A+`
`+K+`
`+j)}else A!==""?Ve("WebGLProgram: Program Info Log:",A):(Q===""||Y==="")&&(le=!1);le&&(I.diagnostics={runnable:V,programLog:A,vertexShader:{log:Q,prefix:F},fragmentShader:{log:Y,prefix:c}})}o.deleteShader(S),o.deleteShader(L),f=new Hn(o,R),h=Qc(o,R)}let f;this.getUniforms=function(){return f===void 0&&M(this),f};let h;this.getAttributes=function(){return h===void 0&&M(this),h};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=o.getProgramParameter(R,Vc)),q},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kc++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=S,this.fragmentShader=L,this}let ud=0;class ld{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const o=this._getShaderCacheForMaterial(n);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(i)===!1&&(o.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new cd(n),t.set(n,i)),i}}class cd{constructor(n){this.id=ud++,this.code=n,this.usedTimes=0}}function dd(e){return e===cn||e===gi||e===vi}function pd(e,n,t,i,o,s){const u=new Lo,p=new ld,b=new Set,x=[],O=new Map,P=i.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return b.add(f),f===0?"uv":`uv${f}`}function R(f,h,q,I,N,z){const $=I.fog,A=N.geometry,Q=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?I.environment:null,Y=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,V=n.get(f.envMap||Q,Y),le=_[f.type];let K=i.precision;f.precision!==null&&(K=i.getMaxPrecision(f.precision),K!==f.precision&&Ve("WebGLProgram.getParameters:",f.precision,"not supported, using",K,"instead."));const j=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ie=j!==void 0?j.length:0;let Ae=0;A.morphAttributes.position!==void 0&&(Ae=1),A.morphAttributes.normal!==void 0&&(Ae=2),A.morphAttributes.color!==void 0&&(Ae=3);let Ie,W,he,Ee;if(le){const ce=It[le];Ie=ce.vertexShader,W=ce.fragmentShader}else{Ie=f.vertexShader,W=f.fragmentShader;const ce=p.getVertexShaderStage(f),He=p.getFragmentShaderStage(f);p.update(f,ce,He),he=ce.id,Ee=He.id}const Re=e.getRenderTarget(),me=e.state.buffers.depth.getReversed(),ye=N.isInstancedMesh===!0,_t=N.isBatchedMesh===!0,be=!!f.map,qe=!!f.matcap,We=!!V,De=We&&V.isPMREMTexture===!0,lt=!!f.aoMap,it=!!f.lightMap,gt=!!f.bumpMap&&f.wireframe===!1,Je=!!f.normalMap,wt=!!f.displacementMap,ot=!!f.emissiveMap,Tt=!!f.metalnessMap,At=!!f.roughnessMap,Rt=f.anisotropy>0,T=f.clearcoat>0,bt=f.diffuseRoughness>0,Ye=f.dispersion>0,$e=f.retroreflectivity>0,ue=f.iridescence>0,rt=f.sheen>0,Te=f.transmission>0,Ce=Rt&&!!f.anisotropyMap,d=T&&!!f.clearcoatMap,r=T&&!!f.clearcoatNormalMap,U=T&&!!f.clearcoatRoughnessMap,Z=bt&&!!f.diffuseRoughnessMap,X=ue&&!!f.iridescenceMap,te=ue&&!!f.iridescenceThicknessMap,oe=rt&&!!f.sheenColorMap,G=rt&&!!f.sheenRoughnessMap,H=!!f.specularMap,re=!!f.specularColorMap,m=!!f.specularIntensityMap,k=Te&&!!f.transmissionMap,B=Te&&!!f.thicknessMap,ae=!!f.gradientMap,ee=!!f.alphaMap,ne=f.alphaTest>0,Se=!!f.alphaHash,Le=!!f.extensions;let J=Ht;f.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(J=e.toneMapping);const xe=De?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ue={shaderID:le,shaderType:f.type,shaderName:f.name,vertexShader:Ie,fragmentShader:W,defines:f.defines,customVertexShaderID:he,customFragmentShaderID:Ee,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:K,batching:_t,batchingColor:_t&&N._colorsTexture!==null,instancing:ye,instancingColor:ye&&N.instanceColor!==null,instancingMorph:ye&&N.morphTexture!==null,outputColorSpace:Re===null?e.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:be,matcap:qe,envMap:We,envMapMode:We&&V.mapping,envMapPMREM:De,envMapMaxLod:De?xe.length-1:null,envMapSize:De?xe[0].width:null,aoMap:lt,lightMap:it,bumpMap:gt,normalMap:Je,displacementMap:wt,emissiveMap:ot,normalMapObjectSpace:Je&&f.normalMapType===Mo,normalMapTangentSpace:Je&&f.normalMapType===er,packedNormalMap:Je&&f.normalMapType===er&&dd(f.normalMap.format),metalnessMap:Tt,roughnessMap:At,anisotropy:Rt,anisotropyMap:Ce,clearcoat:T,clearcoatMap:d,clearcoatNormalMap:r,clearcoatRoughnessMap:U,diffuseRoughness:bt,diffuseRoughnessMap:Z,dispersion:Ye,retroreflection:$e,iridescence:ue,iridescenceMap:X,iridescenceThicknessMap:te,sheen:rt,sheenColorMap:oe,sheenRoughnessMap:G,specularMap:H,specularColorMap:re,specularIntensityMap:m,transmission:Te,transmissionMap:k,thicknessMap:B,gradientMap:ae,opaque:f.transparent===!1&&f.blending===Gn&&f.alphaToCoverage===!1,alphaMap:ee,alphaTest:ne,alphaHash:Se,combine:f.combine,mapUv:be&&v(f.map.channel),aoMapUv:lt&&v(f.aoMap.channel),lightMapUv:it&&v(f.lightMap.channel),bumpMapUv:gt&&v(f.bumpMap.channel),normalMapUv:Je&&v(f.normalMap.channel),displacementMapUv:wt&&v(f.displacementMap.channel),emissiveMapUv:ot&&v(f.emissiveMap.channel),metalnessMapUv:Tt&&v(f.metalnessMap.channel),roughnessMapUv:At&&v(f.roughnessMap.channel),anisotropyMapUv:Ce&&v(f.anisotropyMap.channel),clearcoatMapUv:d&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:r&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&v(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&v(f.diffuseRoughnessMap.channel),iridescenceMapUv:X&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:te&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:G&&v(f.sheenRoughnessMap.channel),specularMapUv:H&&v(f.specularMap.channel),specularColorMapUv:re&&v(f.specularColorMap.channel),specularIntensityMapUv:m&&v(f.specularIntensityMap.channel),transmissionMapUv:k&&v(f.transmissionMap.channel),thicknessMapUv:B&&v(f.thicknessMap.channel),alphaMapUv:ee&&v(f.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Je||Rt),vertexNormals:!!A.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!A.attributes.uv&&(be||ee),fog:!!$,useFog:f.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||A.attributes.normal===void 0&&Je===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:P,reversedDepthBuffer:me,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ae,numSunLights:h.sun.length,numDirLights:h.directional.length,numPointLights:h.point.length,numSpotLights:h.spot.length,numSpotLightMaps:h.spotLightMap.length,numRectAreaLights:h.rectArea.length,numHemiLights:h.hemi.length,numSunLightShadows:h.sunShadowMap.length,numDirLightShadows:h.directionalShadowMap.length,numPointLightShadows:h.pointShadowMap.length,numSpotLightShadows:h.spotShadowMap.length,numSpotLightShadowsWithMaps:h.numSpotLightShadowsWithMaps,numLightProbes:h.numLightProbes,numLightProbeGrids:z.filter(ce=>ce.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&q.length>0,shadowMapType:e.shadowMap.type,toneMapping:J,decodeVideoTexture:be&&f.map.isVideoTexture===!0&&et.getTransfer(f.map.colorSpace)===Ke,decodeVideoTextureEmissive:ot&&f.emissiveMap.isVideoTexture===!0&&et.getTransfer(f.emissiveMap.colorSpace)===Ke,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Bt,flipSided:f.side===xt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Le&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&f.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ue.vertexUv1s=b.has(1),Ue.vertexUv2s=b.has(2),Ue.vertexUv3s=b.has(3),b.clear(),Ue}function F(f){const h=[];if(f.shaderID?h.push(f.shaderID):(h.push(f.customVertexShaderID),h.push(f.customFragmentShaderID)),f.defines!==void 0)for(const q in f.defines)h.push(q),h.push(f.defines[q]);return f.isRawShaderMaterial===!1&&(c(h,f),l(h,f),h.push(e.outputColorSpace)),h.push(f.customProgramCacheKey),h.join()}function c(f,h){f.push(h.precision),f.push(h.outputColorSpace),f.push(h.envMapMode),f.push(h.envMapPMREM),f.push(h.envMapMaxLod),f.push(h.envMapSize),f.push(h.mapUv),f.push(h.alphaMapUv),f.push(h.lightMapUv),f.push(h.aoMapUv),f.push(h.bumpMapUv),f.push(h.normalMapUv),f.push(h.displacementMapUv),f.push(h.emissiveMapUv),f.push(h.metalnessMapUv),f.push(h.roughnessMapUv),f.push(h.anisotropyMapUv),f.push(h.clearcoatMapUv),f.push(h.clearcoatNormalMapUv),f.push(h.clearcoatRoughnessMapUv),f.push(h.diffuseRoughnessMapUv),f.push(h.iridescenceMapUv),f.push(h.iridescenceThicknessMapUv),f.push(h.sheenColorMapUv),f.push(h.sheenRoughnessMapUv),f.push(h.specularMapUv),f.push(h.specularColorMapUv),f.push(h.specularIntensityMapUv),f.push(h.transmissionMapUv),f.push(h.thicknessMapUv),f.push(h.combine),f.push(h.fogExp2),f.push(h.sizeAttenuation),f.push(h.morphTargetsCount),f.push(h.numSunLights),f.push(h.numDirLights),f.push(h.numPointLights),f.push(h.numSpotLights),f.push(h.numSpotLightMaps),f.push(h.numHemiLights),f.push(h.numRectAreaLights),f.push(h.numSunLightShadows),f.push(h.numDirLightShadows),f.push(h.numPointLightShadows),f.push(h.numSpotLightShadows),f.push(h.numSpotLightShadowsWithMaps),f.push(h.numLightProbes),f.push(h.numLightProbeGrids),f.push(h.shadowMapType),f.push(h.toneMapping),f.push(h.numClippingPlanes),f.push(h.numClipIntersection),f.push(h.depthPacking)}function l(f,h){u.disableAll(),h.instancing&&u.enable(0),h.instancingColor&&u.enable(1),h.instancingMorph&&u.enable(2),h.matcap&&u.enable(3),h.envMap&&u.enable(4),h.normalMapObjectSpace&&u.enable(5),h.normalMapTangentSpace&&u.enable(6),h.clearcoat&&u.enable(7),h.iridescence&&u.enable(8),h.alphaTest&&u.enable(9),h.vertexColors&&u.enable(10),h.vertexAlphas&&u.enable(11),h.vertexUv1s&&u.enable(12),h.vertexUv2s&&u.enable(13),h.vertexUv3s&&u.enable(14),h.vertexTangents&&u.enable(15),h.anisotropy&&u.enable(16),h.alphaHash&&u.enable(17),h.batching&&u.enable(18),h.dispersion&&u.enable(19),h.retroreflection&&u.enable(24),h.diffuseRoughness&&u.enable(25),h.batchingColor&&u.enable(20),h.gradientMap&&u.enable(21),h.packedNormalMap&&u.enable(22),h.vertexNormals&&u.enable(23),f.push(u.mask),u.disableAll(),h.fog&&u.enable(0),h.useFog&&u.enable(1),h.flatShading&&u.enable(2),h.logarithmicDepthBuffer&&u.enable(3),h.reversedDepthBuffer&&u.enable(4),h.skinning&&u.enable(5),h.morphTargets&&u.enable(6),h.morphNormals&&u.enable(7),h.morphColors&&u.enable(8),h.premultipliedAlpha&&u.enable(9),h.shadowMapEnabled&&u.enable(10),h.doubleSided&&u.enable(11),h.flipSided&&u.enable(12),h.useDepthPacking&&u.enable(13),h.dithering&&u.enable(14),h.transmission&&u.enable(15),h.sheen&&u.enable(16),h.opaque&&u.enable(17),h.pointsUvs&&u.enable(18),h.decodeVideoTexture&&u.enable(19),h.decodeVideoTextureEmissive&&u.enable(20),h.alphaToCoverage&&u.enable(21),h.numLightProbeGrids>0&&u.enable(22),h.hasPositionAttribute&&u.enable(23),f.push(u.mask)}function E(f){const h=_[f.type];let q;if(h){const I=It[h];q=Eo.clone(I.uniforms)}else q=f.uniforms;return q}function y(f,h){let q=O.get(h);return q!==void 0?++q.usedTimes:(q=new fd(e,h,f,o),x.push(q),O.set(h,q)),q}function S(f){if(--f.usedTimes===0){const h=x.indexOf(f);x[h]=x[x.length-1],x.pop(),O.delete(f.cacheKey),f.destroy()}}function L(f){p.remove(f)}function M(){p.dispose()}return{getParameters:R,getProgramCacheKey:F,getUniforms:E,acquireProgram:y,releaseProgram:S,releaseShaderCache:L,programs:x,dispose:M}}function hd(){let e=new WeakMap;function n(u){return e.has(u)}function t(u){let p=e.get(u);return p===void 0&&(p={},e.set(u,p)),p}function i(u){e.delete(u)}function o(u,p,b){e.get(u)[p]=b}function s(){e=new WeakMap}return{has:n,get:t,remove:i,update:o,dispose:s}}function md(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Qr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Jr(){const e=[];let n=0;const t=[],i=[],o=[];function s(){n=0,t.length=0,i.length=0,o.length=0}function u(_){let v=0;return _.isInstancedMesh&&(v+=2),_.isSkinnedMesh&&(v+=1),v}function p(_,v,R,F,c,l){let E=e[n];return E===void 0?(E={id:_.id,object:_,geometry:v,material:R,materialVariant:u(_),groupOrder:F,renderOrder:_.renderOrder,z:c,group:l},e[n]=E):(E.id=_.id,E.object=_,E.geometry=v,E.material=R,E.materialVariant=u(_),E.groupOrder=F,E.renderOrder=_.renderOrder,E.z=c,E.group=l),n++,E}function b(_,v,R,F,c,l,E){E.reversedDepth===!0&&(c=-c);const y=p(_,v,R,F,c,l);R.transmission>0?i.push(y):R.transparent===!0?o.push(y):t.push(y)}function x(_,v,R,F,c,l){const E=p(_,v,R,F,c,l);R.transmission>0?i.unshift(E):R.transparent===!0?o.unshift(E):t.unshift(E)}function O(_,v){t.length>1&&t.sort(_||md),i.length>1&&i.sort(v||Qr),o.length>1&&o.sort(v||Qr)}function P(){for(let _=n,v=e.length;_<v;_++){const R=e[_];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:t,transmissive:i,transparent:o,init:s,push:b,unshift:x,finish:P,sort:O}}function _d(){let e=new WeakMap;function n(i,o){const s=e.get(i);let u;return s===void 0?(u=new Jr,e.set(i,[u])):o>=s.length?(u=new Jr,s.push(u)):u=s[o],u}function t(){e=new WeakMap}return{get:n,dispose:t}}function gd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new ke,color:new Qe};break;case"SpotLight":t={position:new ke,direction:new ke,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ke,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ke,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new ke,halfWidth:new ke,halfHeight:new ke};break}return e[n.id]=t,t}}}function vd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Ed=0;function Md(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Sd(e){const n=new gd,t=vd(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let x=0;x<9;x++)i.probe.push(new ke);const o=new ke,s=new ln,u=new ln;function p(x){let O=0,P=0,_=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let v=0,R=0,F=0,c=0,l=0,E=0,y=0,S=0,L=0,M=0,f=0,h=0,q=0,I=0;x.sort(Md);for(let z=0,$=x.length;z<$;z++){const A=x[z],Q=A.color,Y=A.intensity,V=A.distance;let le=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===cn?le=A.shadow.map.texture:le=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)O+=Q.r*Y,P+=Q.g*Y,_+=Q.b*Y;else if(A.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(A.sh.coefficients[K],Y);I++}else if(A.isSunLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const j=A.shadow,ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[R]=ie,i.sunShadowMap[R]=le;const Ae=j.getViewportCount();for(let Ie=0;Ie<Ae;Ie++)i.sunShadowMatrix[F+Ie]=j.getMatrix(Ie),i.sunShadowCascade[F+Ie]=j._cascadeData[Ie];F+=Ae,R++}i.sun[v]=K,v++}else if(A.isDirectionalLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const j=A.shadow,ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,i.directionalShadow[c]=ie,i.directionalShadowMap[c]=le,i.directionalShadowMatrix[c]=A.shadow.matrix,L++}i.directional[c]=K,c++}else if(A.isSpotLight){const K=n.get(A);K.position.setFromMatrixPosition(A.matrixWorld),K.color.copy(Q).multiplyScalar(Y),K.distance=V,K.coneCos=Math.cos(A.angle),K.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),K.decay=A.decay,i.spot[E]=K;const j=A.shadow;if(A.map&&(i.spotLightMap[h]=A.map,h++,j.updateMatrices(A),A.castShadow&&q++),i.spotLightMatrix[E]=j.matrix,A.castShadow){const ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,i.spotShadow[E]=ie,i.spotShadowMap[E]=le,f++}E++}else if(A.isRectAreaLight){const K=n.get(A);K.color.copy(Q).multiplyScalar(Y),K.halfWidth.set(A.width*.5,0,0),K.halfHeight.set(0,A.height*.5,0),i.rectArea[y]=K,y++}else if(A.isPointLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),K.distance=A.distance,K.decay=A.decay,A.castShadow){const j=A.shadow,ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,ie.shadowCameraNear=j.camera.near,ie.shadowCameraFar=j.camera.far,i.pointShadow[l]=ie,i.pointShadowMap[l]=le,i.pointShadowMatrix[l]=A.shadow.matrix,M++}i.point[l]=K,l++}else if(A.isHemisphereLight){const K=n.get(A);K.skyColor.copy(A.color).multiplyScalar(Y),K.groundColor.copy(A.groundColor).multiplyScalar(Y),i.hemi[S]=K,S++}}y>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=O,i.ambient[1]=P,i.ambient[2]=_;const N=i.hash;(N.sunLength!==v||N.directionalLength!==c||N.pointLength!==l||N.spotLength!==E||N.rectAreaLength!==y||N.hemiLength!==S||N.numSunShadows!==R||N.numDirectionalShadows!==L||N.numPointShadows!==M||N.numSpotShadows!==f||N.numSpotMaps!==h||N.numLightProbes!==I)&&(i.sun.length=v,i.directional.length=c,i.spot.length=E,i.rectArea.length=y,i.point.length=l,i.hemi.length=S,i.sunShadow.length=R,i.sunShadowMap.length=R,i.sunShadowMatrix.length=F,i.sunShadowCascade.length=F,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+h-q,i.spotLightMap.length=h,i.numSpotLightShadowsWithMaps=q,i.numLightProbes=I,N.sunLength=v,N.directionalLength=c,N.pointLength=l,N.spotLength=E,N.rectAreaLength=y,N.hemiLength=S,N.numSunShadows=R,N.numDirectionalShadows=L,N.numPointShadows=M,N.numSpotShadows=f,N.numSpotMaps=h,N.numLightProbes=I,i.version=Ed++)}function b(x,O){let P=0,_=0,v=0,R=0,F=0,c=0;const l=O.matrixWorldInverse;for(let E=0,y=x.length;E<y;E++){const S=x[E];if(S.isSunLight){const L=i.sun[P];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(l),P++}else if(S.isDirectionalLight){const L=i.directional[_];L.direction.setFromMatrixPosition(S.matrixWorld),o.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(o),L.direction.transformDirection(l),_++}else if(S.isSpotLight){const L=i.spot[R];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(l),L.direction.setFromMatrixPosition(S.matrixWorld),o.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(o),L.direction.transformDirection(l),R++}else if(S.isRectAreaLight){const L=i.rectArea[F];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(l),u.identity(),s.copy(S.matrixWorld),s.premultiply(l),u.extractRotation(s),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),L.halfWidth.applyMatrix4(u),L.halfHeight.applyMatrix4(u),F++}else if(S.isPointLight){const L=i.point[v];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(l),v++}else if(S.isHemisphereLight){const L=i.hemi[c];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(l),c++}}}return{setup:p,setupView:b,state:i}}function jr(e){const n=new Sd(e),t=[],i=[],o=[];function s(P){O.camera=P,t.length=0,i.length=0,o.length=0}function u(P){P.isLightProbeGrid?o.push(P):t.push(P)}function p(P){i.push(P)}function b(){n.setup(t),o.sort((P,_)=>P.priority-_.priority||P.id-_.id)}function x(P){n.setupView(t,P)}const O={lightsArray:t,shadowsArray:i,lightProbeGridArray:o,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:O,setupLights:b,setupLightsView:x,pushLight:u,pushShadow:p}}function xd(e){let n=new WeakMap;function t(o,s=0){const u=n.get(o);let p;return u===void 0?(p=new jr(e),n.set(o,[p])):s>=u.length?(p=new jr(e),u.push(p)):p=u[s],p}function i(){n=new WeakMap}return{get:t,dispose:i}}const Td=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ad=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Rd=[new ke(1,0,0),new ke(-1,0,0),new ke(0,1,0),new ke(0,-1,0),new ke(0,0,1),new ke(0,0,-1)],bd=[new ke(0,-1,0),new ke(0,-1,0),new ke(0,0,1),new ke(0,0,-1),new ke(0,-1,0),new ke(0,-1,0)],ea=new ln,_n=new ke,ui=new ke;function Cd(e,n,t){let i=new da;const o=new Mt,s=new Mt,u=new mt,p=new Qs,b=new Js,x={},O=t.maxTextureSize,P={[An]:xt,[xt]:An,[Bt]:Bt},_=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:Td,fragmentShader:Ad}),v=_.clone();v.defines.HORIZONTAL_PASS=1;const R=new _a;R.setAttribute("position",new js(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const F=new nn(R,_),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bn;let l=this.type;this.render=function(M,f,h){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||M.length===0)return;this.type===eo&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bn);const q=e.getRenderTarget(),I=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),z=e.state;z.setBlending(on),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const $=l!==this.type;$&&f.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(Q=>Q.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,Q=M.length;A<Q;A++){const Y=M[A],V=Y.shadow;if(V===void 0){Ve("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const le=V.getFrameExtents();o.multiply(le),s.copy(V.mapSize),(o.x>O||o.y>O)&&(o.x>O&&(s.x=Math.floor(O/le.x),o.x=s.x*le.x,V.mapSize.x=s.x),o.y>O&&(s.y=Math.floor(O/le.y),o.y=s.y*le.y,V.mapSize.y=s.y));const K=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=K,V.map===null||$===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===vn){if(Y.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Nt(o.x,o.y,{format:cn,type:Vt,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new Rn(o.x,o.y,Xt),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=bn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Qt,V.map.depthTexture.magFilter=Qt}else Y.isPointLight?(V.map=new Li(o.x),V.map.depthTexture=new ga(o.x,rn)):(V.map=new Nt(o.x,o.y),V.map.depthTexture=new Rn(o.x,o.y,rn)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=bn,this.type===Bn?(V.map.depthTexture.compareFunction=K?pa:ha,V.map.depthTexture.minFilter=Ut,V.map.depthTexture.magFilter=Ut):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Qt,V.map.depthTexture.magFilter=Qt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==o.x||V.map.height!==o.y)&&V.map.setSize(o.x,o.y);const j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,h);const ie=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:h.layers;for(let Ae=0;Ae<j;Ae++){const Ie=V.getCamera(Ae);if(Y.isPointLight){const W=V.camera,he=V.matrix,Ee=Y.distance||W.far;Ee!==W.far&&(W.far=Ee,W.updateProjectionMatrix()),_n.setFromMatrixPosition(Y.matrixWorld),W.position.copy(_n),ui.copy(W.position),ui.add(Rd[Ae]),W.up.copy(bd[Ae]),W.lookAt(ui),W.updateMatrixWorld(),he.makeTranslation(-_n.x,-_n.y,-_n.z),ea.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V._frustum.setFromProjectionMatrix(ea,W.coordinateSystem,W.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,Ae),e.clear();else{Ae===0&&(e.setRenderTarget(V.map),e.clear());const W=V.getViewport(Ae);u.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),z.viewport(u)}i=V.getFrustum(Ae),S(f,h,Ie,Y,ie,this.type)}V.isPointLightShadow!==!0&&this.type===vn&&E(V,h),V.needsUpdate=!1}l=this.type,c.needsUpdate=!1,e.setRenderTarget(q,I,N)};function E(M,f){const h=n.update(F);_.defines.VSM_SAMPLES!==M.blurSamples&&(_.defines.VSM_SAMPLES=M.blurSamples,v.defines.VSM_SAMPLES=M.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),M.mapPass===null?M.mapPass=new Nt(o.x,o.y,{format:cn,type:Vt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),_.uniforms.shadow_pass.value=M.map.depthTexture,_.uniforms.resolution.value.set(M.map.width,M.map.height),_.uniforms.radius.value=M.radius,e.setRenderTarget(M.mapPass),e.clear(),e.renderBufferDirect(f,null,h,_,F,null),v.uniforms.shadow_pass.value=M.mapPass.texture,v.uniforms.resolution.value.set(M.map.width,M.map.height),v.uniforms.radius.value=M.radius,e.setRenderTarget(M.map),e.clear(),e.renderBufferDirect(f,null,h,v,F,null)}function y(M,f,h,q){let I=null;const N=h.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)I=N;else if(I=h.isPointLight===!0?b:p,e.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){const z=I.uuid,$=f.uuid;let A=x[z];A===void 0&&(A={},x[z]=A);let Q=A[$];Q===void 0&&(Q=I.clone(),A[$]=Q,f.addEventListener("dispose",L)),I=Q}if(I.visible=f.visible,I.wireframe=f.wireframe,q===vn?I.side=f.shadowSide!==null?f.shadowSide:f.side:I.side=f.shadowSide!==null?f.shadowSide:P[f.side],I.alphaMap=f.alphaMap,I.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,I.map=f.map,I.clipShadows=f.clipShadows,I.clippingPlanes=f.clippingPlanes,I.clipIntersection=f.clipIntersection,I.displacementMap=f.displacementMap,I.displacementScale=f.displacementScale,I.displacementBias=f.displacementBias,I.wireframeLinewidth=f.wireframeLinewidth,I.linewidth=f.linewidth,h.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const z=e.properties.get(I);z.light=h}return I}function S(M,f,h,q,I,N){if(M.visible===!1)return;if(M.layers.test(I)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===vn)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(h.matrixWorldInverse,M.matrixWorld);const A=n.update(M),Q=M.material;if(Array.isArray(Q)){const Y=A.groups;for(let V=0,le=Y.length;V<le;V++){const K=Y[V],j=Q[K.materialIndex];if(j&&j.visible){const ie=y(M,j,q,N);M.onBeforeShadow(e,M,f,h,A,ie,K),e.renderBufferDirect(h,null,A,ie,M,K),M.onAfterShadow(e,M,f,h,A,ie,K)}}}else if(Q.visible){const Y=y(M,Q,q,N);M.onBeforeShadow(e,M,f,h,A,Y,null),e.renderBufferDirect(h,null,A,Y,M,null),M.onAfterShadow(e,M,f,h,A,Y,null)}}const $=M.children;for(let A=0,Q=$.length;A<Q;A++)S($[A],f,h,q,I,N)}function L(M){M.target.removeEventListener("dispose",L);for(const h in x){const q=x[h],I=M.target.uuid;I in q&&(q[I].dispose(),delete q[I])}}}function Pd(e,n){function t(){let m=!1;const k=new mt;let B=null;const ae=new mt(0,0,0,0);return{setMask:function(ee){B!==ee&&!m&&(e.colorMask(ee,ee,ee,ee),B=ee)},setLocked:function(ee){m=ee},setClear:function(ee,ne,Se,Le,J){J===!0&&(ee*=Le,ne*=Le,Se*=Le),k.set(ee,ne,Se,Le),ae.equals(k)===!1&&(e.clearColor(ee,ne,Se,Le),ae.copy(k))},reset:function(){m=!1,B=null,ae.set(-1,0,0,0)}}}function i(){let m=!1,k=!1,B=null,ae=null,ee=null;return{setReversed:function(ne){if(k!==ne){const Se=n.get("EXT_clip_control");ne?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),k=ne;const Le=ee;ee=null,this.setClear(Le)}},getReversed:function(){return k},setTest:function(ne){ne?me(e.DEPTH_TEST):ye(e.DEPTH_TEST)},setMask:function(ne){B!==ne&&!m&&(e.depthMask(ne),B=ne)},setFunc:function(ne){if(k&&(ne=Bo[ne]),ae!==ne){switch(ne){case mo:e.depthFunc(e.NEVER);break;case ho:e.depthFunc(e.ALWAYS);break;case po:e.depthFunc(e.LESS);break;case Yi:e.depthFunc(e.LEQUAL);break;case co:e.depthFunc(e.EQUAL);break;case lo:e.depthFunc(e.GEQUAL);break;case uo:e.depthFunc(e.GREATER);break;case fo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ae=ne}},setLocked:function(ne){m=ne},setClear:function(ne){ee!==ne&&(ee=ne,k&&(ne=1-ne),e.clearDepth(ne))},reset:function(){m=!1,B=null,ae=null,ee=null,k=!1}}}function o(){let m=!1,k=null,B=null,ae=null,ee=null,ne=null,Se=null,Le=null,J=null;return{setTest:function(xe){m||(xe?me(e.STENCIL_TEST):ye(e.STENCIL_TEST))},setMask:function(xe){k!==xe&&!m&&(e.stencilMask(xe),k=xe)},setFunc:function(xe,Ue,ce){(B!==xe||ae!==Ue||ee!==ce)&&(e.stencilFunc(xe,Ue,ce),B=xe,ae=Ue,ee=ce)},setOp:function(xe,Ue,ce){(ne!==xe||Se!==Ue||Le!==ce)&&(e.stencilOp(xe,Ue,ce),ne=xe,Se=Ue,Le=ce)},setLocked:function(xe){m=xe},setClear:function(xe){J!==xe&&(e.clearStencil(xe),J=xe)},reset:function(){m=!1,k=null,B=null,ae=null,ee=null,ne=null,Se=null,Le=null,J=null}}}const s=new t,u=new i,p=new o;let b={};const x=new WeakMap;let O={},P={},_={},v=new WeakMap,R=[],F=null,c=!1,l=null,E=null,y=null,S=null,L=null,M=null,f=null,h=new Qe(0,0,0),q=0,I=!1,N=null,z=null,$=null,A=null,Q=null;const Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,le=0;const K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(K)[1]),V=le>=1):K.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),V=le>=2);let j=null,ie={};const Ae=e.getParameter(e.SCISSOR_BOX),Ie=e.getParameter(e.VIEWPORT),W=new mt().fromArray(Ae),he=new mt().fromArray(Ie);function Ee(m,k,B,ae){const ee=new Uint8Array(4),ne=e.createTexture();e.bindTexture(m,ne),e.texParameteri(m,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(m,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Se=0;Se<B;Se++)m===e.TEXTURE_3D||m===e.TEXTURE_2D_ARRAY?e.texImage3D(k,0,e.RGBA,1,1,ae,0,e.RGBA,e.UNSIGNED_BYTE,ee):e.texImage2D(k+Se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ee);return ne}const Re={};Re[e.TEXTURE_2D]=Ee(e.TEXTURE_2D,e.TEXTURE_2D,1),Re[e.TEXTURE_CUBE_MAP]=Ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[e.TEXTURE_2D_ARRAY]=Ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Re[e.TEXTURE_3D]=Ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),u.setClear(1),p.setClear(0),me(e.DEPTH_TEST),u.setFunc(Yi),gt(!1),Je(Zi),me(e.CULL_FACE),lt(on);function me(m){O[m]!==!0&&(e.enable(m),O[m]=!0)}function ye(m){O[m]!==!1&&(e.disable(m),O[m]=!1)}function _t(m,k){return _[m]!==k?(e.bindFramebuffer(m,k),_[m]=k,m===e.DRAW_FRAMEBUFFER&&(_[e.FRAMEBUFFER]=k),m===e.FRAMEBUFFER&&(_[e.DRAW_FRAMEBUFFER]=k),!0):!1}function be(m,k){let B=R,ae=!1;if(m){B=v.get(k),B===void 0&&(B=[],v.set(k,B));const ee=m.textures;if(B.length!==ee.length||B[0]!==e.COLOR_ATTACHMENT0){for(let ne=0,Se=ee.length;ne<Se;ne++)B[ne]=e.COLOR_ATTACHMENT0+ne;B.length=ee.length,ae=!0}}else B[0]!==e.BACK&&(B[0]=e.BACK,ae=!0);ae&&e.drawBuffers(B)}function qe(m){return F!==m?(e.useProgram(m),F=m,!0):!1}const We={[mn]:e.FUNC_ADD,[bs]:e.FUNC_SUBTRACT,[Rs]:e.FUNC_REVERSE_SUBTRACT};We[Go]=e.MIN,We[Ho]=e.MAX;const De={[Vs]:e.ZERO,[Hs]:e.ONE,[Gs]:e.SRC_COLOR,[Bs]:e.SRC_ALPHA,[Os]:e.SRC_ALPHA_SATURATE,[Fs]:e.DST_COLOR,[Ns]:e.DST_ALPHA,[Ds]:e.ONE_MINUS_SRC_COLOR,[Is]:e.ONE_MINUS_SRC_ALPHA,[ys]:e.ONE_MINUS_DST_COLOR,[ws]:e.ONE_MINUS_DST_ALPHA,[Ls]:e.CONSTANT_COLOR,[Us]:e.ONE_MINUS_CONSTANT_COLOR,[Ps]:e.CONSTANT_ALPHA,[Cs]:e.ONE_MINUS_CONSTANT_ALPHA};function lt(m,k,B,ae,ee,ne,Se,Le,J,xe){if(m===on){c===!0&&(ye(e.BLEND),c=!1);return}if(c===!1&&(me(e.BLEND),c=!0),m!==vo){if(m!==l||xe!==I){if((E!==mn||L!==mn)&&(e.blendEquation(e.FUNC_ADD),E=mn,L=mn),xe)switch(m){case Gn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ji:e.blendFunc(e.ONE,e.ONE);break;case Ji:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Qi:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ze("WebGLState: Invalid blending: ",m);break}else switch(m){case Gn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ji:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ji:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qi:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",m);break}y=null,S=null,M=null,f=null,h.set(0,0,0),q=0,l=m,I=xe}return}ee=ee||k,ne=ne||B,Se=Se||ae,(k!==E||ee!==L)&&(e.blendEquationSeparate(We[k],We[ee]),E=k,L=ee),(B!==y||ae!==S||ne!==M||Se!==f)&&(e.blendFuncSeparate(De[B],De[ae],De[ne],De[Se]),y=B,S=ae,M=ne,f=Se),(Le.equals(h)===!1||J!==q)&&(e.blendColor(Le.r,Le.g,Le.b,J),h.copy(Le),q=J),l=m,I=!1}function it(m,k){m.side===Bt?ye(e.CULL_FACE):me(e.CULL_FACE);let B=m.side===xt;k&&(B=!B),gt(B),m.blending===Gn&&m.transparent===!1?lt(on):lt(m.blending,m.blendEquation,m.blendSrc,m.blendDst,m.blendEquationAlpha,m.blendSrcAlpha,m.blendDstAlpha,m.blendColor,m.blendAlpha,m.premultipliedAlpha),u.setFunc(m.depthFunc),u.setTest(m.depthTest),u.setMask(m.depthWrite),s.setMask(m.colorWrite);const ae=m.stencilWrite;p.setTest(ae),ae&&(p.setMask(m.stencilWriteMask),p.setFunc(m.stencilFunc,m.stencilRef,m.stencilFuncMask),p.setOp(m.stencilFail,m.stencilZFail,m.stencilZPass)),ot(m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits),m.alphaToCoverage===!0?me(e.SAMPLE_ALPHA_TO_COVERAGE):ye(e.SAMPLE_ALPHA_TO_COVERAGE)}function gt(m){N!==m&&(m?e.frontFace(e.CW):e.frontFace(e.CCW),N=m)}function Je(m){m!==_o?(me(e.CULL_FACE),m!==z&&(m===Zi?e.cullFace(e.BACK):m===go?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ye(e.CULL_FACE),z=m}function wt(m){m!==$&&(V&&e.lineWidth(m),$=m)}function ot(m,k,B){m?(me(e.POLYGON_OFFSET_FILL),(A!==k||Q!==B)&&(A=k,Q=B,u.getReversed()&&(k=-k,B=-B),e.polygonOffset(k,B))):ye(e.POLYGON_OFFSET_FILL)}function Tt(m){m?me(e.SCISSOR_TEST):ye(e.SCISSOR_TEST)}function At(m){m===void 0&&(m=e.TEXTURE0+Y-1),j!==m&&(e.activeTexture(m),j=m)}function Rt(m,k,B){B===void 0&&(j===null?B=e.TEXTURE0+Y-1:B=j);let ae=ie[B];ae===void 0&&(ae={type:void 0,texture:void 0},ie[B]=ae),(ae.type!==m||ae.texture!==k)&&(j!==B&&(e.activeTexture(B),j=B),e.bindTexture(m,k||Re[m]),ae.type=m,ae.texture=k)}function T(){const m=ie[j];m!==void 0&&m.type!==void 0&&(e.bindTexture(m.type,null),m.type=void 0,m.texture=void 0)}function bt(){try{e.compressedTexImage2D(...arguments)}catch(m){Ze("WebGLState:",m)}}function Ye(){try{e.compressedTexImage3D(...arguments)}catch(m){Ze("WebGLState:",m)}}function $e(){try{e.texSubImage2D(...arguments)}catch(m){Ze("WebGLState:",m)}}function ue(){try{e.texSubImage3D(...arguments)}catch(m){Ze("WebGLState:",m)}}function rt(){try{e.compressedTexSubImage2D(...arguments)}catch(m){Ze("WebGLState:",m)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(m){Ze("WebGLState:",m)}}function Ce(){try{e.texStorage2D(...arguments)}catch(m){Ze("WebGLState:",m)}}function d(){try{e.texStorage3D(...arguments)}catch(m){Ze("WebGLState:",m)}}function r(){try{e.texImage2D(...arguments)}catch(m){Ze("WebGLState:",m)}}function U(){try{e.texImage3D(...arguments)}catch(m){Ze("WebGLState:",m)}}function Z(m){return P[m]!==void 0?P[m]:e.getParameter(m)}function X(m,k){P[m]!==k&&(e.pixelStorei(m,k),P[m]=k)}function te(m){W.equals(m)===!1&&(e.scissor(m.x,m.y,m.z,m.w),W.copy(m))}function oe(m){he.equals(m)===!1&&(e.viewport(m.x,m.y,m.z,m.w),he.copy(m))}function G(m,k){let B=x.get(k);B===void 0&&(B=new WeakMap,x.set(k,B));let ae=B.get(m);ae===void 0&&(ae=e.getUniformBlockIndex(k,m.name),e.uniformBlockBinding(k,ae,ae),B.set(m,ae))}function H(m,k,B){const ee=x.get(k).get(m);b[ee]!==B&&(e.bindBufferBase(e.UNIFORM_BUFFER,ee,B),b[ee]=B)}function re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),u.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),O={},P={},j=null,ie={},_={},b={},v=new WeakMap,R=[],F=null,c=!1,l=null,E=null,y=null,S=null,L=null,M=null,f=null,h=new Qe(0,0,0),q=0,I=!1,N=null,z=null,$=null,A=null,Q=null,W.set(0,0,e.canvas.width,e.canvas.height),he.set(0,0,e.canvas.width,e.canvas.height),s.reset(),u.reset(),p.reset()}return{buffers:{color:s,depth:u,stencil:p},enable:me,disable:ye,bindFramebuffer:_t,drawBuffers:be,useProgram:qe,setBlending:lt,setMaterial:it,setFlipSided:gt,setCullFace:Je,setLineWidth:wt,setPolygonOffset:ot,setScissorTest:Tt,activeTexture:At,bindTexture:Rt,unbindTexture:T,compressedTexImage2D:bt,compressedTexImage3D:Ye,texImage2D:r,texImage3D:U,pixelStorei:X,getParameter:Z,updateUBOMapping:G,uniformBlockBinding:H,texStorage2D:Ce,texStorage3D:d,texSubImage2D:$e,texSubImage3D:ue,compressedTexSubImage2D:rt,compressedTexSubImage3D:Te,scissor:te,viewport:oe,reset:re}}function Ud(e,n,t,i,o,s,u){const p=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,b=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new Mt,O=new WeakMap,P=new Set;let _;const v=new WeakMap,R=new Set,F=new FinalizationRegistry(d=>R.delete(d));let c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(d,r){return c?new OffscreenCanvas(d,r):yo("canvas")}function E(d,r,U){let Z=1;const X=Ce(d);if((X.width>U||X.height>U)&&(Z=U/Math.max(X.width,X.height)),Z<1)if(typeof HTMLImageElement<"u"&&d instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&d instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&d instanceof ImageBitmap||typeof VideoFrame<"u"&&d instanceof VideoFrame){const te=Math.floor(Z*X.width),oe=Math.floor(Z*X.height);_===void 0&&(_=l(te,oe));const G=r?l(te,oe):_;return G.width=te,G.height=oe,G.getContext("2d").drawImage(d,0,0,te,oe),Ve("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+te+"x"+oe+")."),G}else return"data"in d&&Ve("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),d;return d}function y(d){return d.generateMipmaps}function S(d){e.generateMipmap(d)}function L(d){return d.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:d.isWebGL3DRenderTarget?e.TEXTURE_3D:d.isWebGLArrayRenderTarget||d.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(d,r,U,Z,X,te=!1){if(d!==null){if(e[d]!==void 0)return e[d];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+d+"'")}let oe;Z&&(oe=n.get("EXT_texture_norm16"),oe||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=r;if(r===e.RED&&(U===e.FLOAT&&(G=e.R32F),U===e.HALF_FLOAT&&(G=e.R16F),U===e.UNSIGNED_BYTE&&(G=e.R8),U===e.UNSIGNED_SHORT&&oe&&(G=oe.R16_EXT),U===e.SHORT&&oe&&(G=oe.R16_SNORM_EXT)),r===e.RED_INTEGER&&(U===e.UNSIGNED_BYTE&&(G=e.R8UI),U===e.UNSIGNED_SHORT&&(G=e.R16UI),U===e.UNSIGNED_INT&&(G=e.R32UI),U===e.BYTE&&(G=e.R8I),U===e.SHORT&&(G=e.R16I),U===e.INT&&(G=e.R32I)),r===e.RG&&(U===e.FLOAT&&(G=e.RG32F),U===e.HALF_FLOAT&&(G=e.RG16F),U===e.UNSIGNED_BYTE&&(G=e.RG8),U===e.UNSIGNED_SHORT&&oe&&(G=oe.RG16_EXT),U===e.SHORT&&oe&&(G=oe.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(U===e.UNSIGNED_BYTE&&(G=e.RG8UI),U===e.UNSIGNED_SHORT&&(G=e.RG16UI),U===e.UNSIGNED_INT&&(G=e.RG32UI),U===e.BYTE&&(G=e.RG8I),U===e.SHORT&&(G=e.RG16I),U===e.INT&&(G=e.RG32I)),r===e.RGB_INTEGER&&(U===e.UNSIGNED_BYTE&&(G=e.RGB8UI),U===e.UNSIGNED_SHORT&&(G=e.RGB16UI),U===e.UNSIGNED_INT&&(G=e.RGB32UI),U===e.BYTE&&(G=e.RGB8I),U===e.SHORT&&(G=e.RGB16I),U===e.INT&&(G=e.RGB32I)),r===e.RGBA_INTEGER&&(U===e.UNSIGNED_BYTE&&(G=e.RGBA8UI),U===e.UNSIGNED_SHORT&&(G=e.RGBA16UI),U===e.UNSIGNED_INT&&(G=e.RGBA32UI),U===e.BYTE&&(G=e.RGBA8I),U===e.SHORT&&(G=e.RGBA16I),U===e.INT&&(G=e.RGBA32I)),r===e.RGB&&(U===e.UNSIGNED_SHORT&&oe&&(G=oe.RGB16_EXT),U===e.SHORT&&oe&&(G=oe.RGB16_SNORM_EXT),U===e.UNSIGNED_INT_5_9_9_9_REV&&(G=e.RGB9_E5),U===e.UNSIGNED_INT_10F_11F_11F_REV&&(G=e.R11F_G11F_B10F)),r===e.RGBA){const H=te?Ua:et.getTransfer(X);U===e.FLOAT&&(G=e.RGBA32F),U===e.HALF_FLOAT&&(G=e.RGBA16F),U===e.UNSIGNED_BYTE&&(G=H===Ke?e.SRGB8_ALPHA8:e.RGBA8),U===e.UNSIGNED_SHORT&&oe&&(G=oe.RGBA16_EXT),U===e.SHORT&&oe&&(G=oe.RGBA16_SNORM_EXT),U===e.UNSIGNED_SHORT_4_4_4_4&&(G=e.RGBA4),U===e.UNSIGNED_SHORT_5_5_5_1&&(G=e.RGB5_A1)}return(G===e.R16F||G===e.R32F||G===e.RG16F||G===e.RG32F||G===e.RGBA16F||G===e.RGBA32F)&&n.get("EXT_color_buffer_float"),G}function f(d,r){let U;return d?r===null||r===rn||r===dn?U=e.DEPTH24_STENCIL8:r===Xt?U=e.DEPTH32F_STENCIL8:r===Vn&&(U=e.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):r===null||r===rn||r===dn?U=e.DEPTH_COMPONENT24:r===Xt?U=e.DEPTH_COMPONENT32F:r===Vn&&(U=e.DEPTH_COMPONENT16),U}function h(d,r){return y(d)===!0||d.isFramebufferTexture&&d.minFilter!==Qt&&d.minFilter!==Ut?Math.log2(Math.max(r.width,r.height))+1:d.mipmaps.length>0?d.mipmaps.length:d.isCompressedTexture&&Array.isArray(d.image)?r.mipmaps.length:1}function q(d){const r=new WeakRef(d);i.get(d).__ref=r,R.add(r),F.register(d,r,r)}function I(d){const r=i.get(d).__ref;r!==void 0&&(R.delete(r),F.unregister(r))}function N(d){$(d.target)}function z(d){A(d.target)}function $(d){d.removeEventListener("dispose",N),I(d),Y(d),d.isVideoTexture&&O.delete(d),d.isHTMLTexture&&P.delete(d)}function A(d){d.removeEventListener("dispose",z),I(d),le(d)}function Q(){for(const d of R){const r=d.deref();r!==void 0&&(r.isRenderTarget===!0?A(r):$(r))}R.clear(),P.clear()}function Y(d){const r=i.get(d);if(r.__webglInit===void 0)return;const U=d.source,Z=v.get(U);if(Z){const X=Z[r.__cacheKey];X.usedTimes--,X.usedTimes===0&&V(d),Object.keys(Z).length===0&&v.delete(U)}i.remove(d)}function V(d){const r=i.get(d);e.deleteTexture(r.__webglTexture);const U=d.source,Z=v.get(U);delete Z[r.__cacheKey],u.memory.textures--}function le(d){const r=i.get(d);r.__depthDisposeCallback&&r.__depthDisposeCallback();const U=d.depthTexture;if(U&&U.renderTarget===d&&$(U),d.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(r.__webglFramebuffer[X]))for(let te=0;te<r.__webglFramebuffer[X].length;te++)e.deleteFramebuffer(r.__webglFramebuffer[X][te]);else e.deleteFramebuffer(r.__webglFramebuffer[X]);r.__webglDepthbuffer&&e.deleteRenderbuffer(r.__webglDepthbuffer[X])}else{if(Array.isArray(r.__webglFramebuffer))for(let X=0;X<r.__webglFramebuffer.length;X++)e.deleteFramebuffer(r.__webglFramebuffer[X]);else e.deleteFramebuffer(r.__webglFramebuffer);if(r.__webglDepthbuffer&&e.deleteRenderbuffer(r.__webglDepthbuffer),r.__webglMultisampledFramebuffer&&e.deleteFramebuffer(r.__webglMultisampledFramebuffer),r.__webglColorRenderbuffer)for(let X=0;X<r.__webglColorRenderbuffer.length;X++)r.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(r.__webglColorRenderbuffer[X]);r.__webglDepthRenderbuffer&&e.deleteRenderbuffer(r.__webglDepthRenderbuffer)}const Z=d.textures;for(let X=0,te=Z.length;X<te;X++){const oe=i.get(Z[X]);oe.__webglTexture&&(e.deleteTexture(oe.__webglTexture),u.memory.textures--),i.remove(Z[X])}i.remove(d)}let K=0;function j(){K=0}function ie(){return K}function Ae(d){K=d}function Ie(){const d=K;return d>=o.maxTextures&&Ve("WebGLTextures: Trying to use "+(d+1)+" texture units while this GPU supports only "+o.maxTextures),K+=1,d}function W(d){const r=[];return r.push(d.wrapS),r.push(d.wrapT),r.push(d.wrapR||0),r.push(d.magFilter),r.push(d.minFilter),r.push(d.anisotropy),r.push(d.internalFormat),r.push(d.format),r.push(d.type),r.push(d.generateMipmaps),r.push(d.mipmapsAutoUpdate),r.push(d.premultiplyAlpha),r.push(d.flipY),r.push(d.unpackAlignment),r.push(d.colorSpace),r.join()}function he(d,r){const U=i.get(d);if(d.isVideoTexture&&rt(d),d.isRenderTargetTexture===!1&&d.isExternalTexture!==!0&&d.version>0&&U.__version!==d.version){const Z=d.image;if(Z===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{it(U,d,r);return}}else d.isExternalTexture&&(U.__webglTexture=d.sourceTexture?d.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+r)}function Ee(d,r){const U=i.get(d);if(d.isRenderTargetTexture===!1&&d.version>0&&U.__version!==d.version){it(U,d,r);return}else d.isExternalTexture&&(U.__webglTexture=d.sourceTexture?d.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+r)}function Re(d,r){const U=i.get(d);if(d.isRenderTargetTexture===!1&&d.version>0&&U.__version!==d.version){it(U,d,r);return}t.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+r)}function me(d,r){const U=i.get(d);if(d.version>0&&U.__version!==d.version){gt(U,d,r);return}t.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+r)}const ye={[Ws]:e.REPEAT,[hi]:e.CLAMP_TO_EDGE,[ks]:e.MIRRORED_REPEAT},_t={[Qt]:e.NEAREST,[Xs]:e.NEAREST_MIPMAP_NEAREST,[In]:e.NEAREST_MIPMAP_LINEAR,[Ut]:e.LINEAR,[Jn]:e.LINEAR_MIPMAP_NEAREST,[Zt]:e.LINEAR_MIPMAP_LINEAR},be={[$s]:e.NEVER,[ma]:e.ALWAYS,[Ys]:e.LESS,[ha]:e.LEQUAL,[qs]:e.EQUAL,[pa]:e.GEQUAL,[Ks]:e.GREATER,[zs]:e.NOTEQUAL};function qe(d,r){if(r.type===Xt&&n.has("OES_texture_float_linear")===!1&&(r.magFilter===Ut||r.magFilter===Jn||r.magFilter===In||r.magFilter===Zt||r.minFilter===Ut||r.minFilter===Jn||r.minFilter===In||r.minFilter===Zt)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(d,e.TEXTURE_WRAP_S,ye[r.wrapS]),e.texParameteri(d,e.TEXTURE_WRAP_T,ye[r.wrapT]),(d===e.TEXTURE_3D||d===e.TEXTURE_2D_ARRAY)&&e.texParameteri(d,e.TEXTURE_WRAP_R,ye[r.wrapR]),e.texParameteri(d,e.TEXTURE_MAG_FILTER,_t[r.magFilter]),e.texParameteri(d,e.TEXTURE_MIN_FILTER,_t[r.minFilter]),r.compareFunction&&(e.texParameteri(d,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(d,e.TEXTURE_COMPARE_FUNC,be[r.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(r.magFilter===Qt||r.minFilter!==In&&r.minFilter!==Zt||r.type===Xt&&n.has("OES_texture_float_linear")===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){const U=n.get("EXT_texture_filter_anisotropic");e.texParameterf(d,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,o.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function We(d,r){let U=!1;d.__webglInit===void 0&&(d.__webglInit=!0,r.addEventListener("dispose",N),q(r));const Z=r.source;let X=v.get(Z);X===void 0&&(X={},v.set(Z,X));const te=W(r);if(te!==d.__cacheKey){X[te]===void 0&&(X[te]={texture:e.createTexture(),usedTimes:0},u.memory.textures++,U=!0),X[te].usedTimes++;const oe=X[d.__cacheKey];oe!==void 0&&(X[d.__cacheKey].usedTimes--,oe.usedTimes===0&&V(r)),d.__cacheKey=te,d.__webglTexture=X[te].texture}return U}function De(d,r,U){return Math.floor(Math.floor(d/U)/r)}function lt(d,r,U,Z){const te=d.updateRanges;if(te.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,U,Z,r.data);else{te.sort((m,k)=>m.start-k.start);let oe=0;for(let m=1;m<te.length;m++){const k=te[oe],B=te[m],ae=k.start+k.count,ee=De(B.start,r.width,4),ne=De(k.start,r.width,4);B.start<=ae+1&&ee===ne&&De(B.start+B.count-1,r.width,4)===ee?k.count=Math.max(k.count,B.start+B.count-k.start):(++oe,te[oe]=B)}te.length=oe+1;const G=t.getParameter(e.UNPACK_ROW_LENGTH),H=t.getParameter(e.UNPACK_SKIP_PIXELS),re=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let m=0,k=te.length;m<k;m++){const B=te[m],ae=Math.floor(B.start/4),ee=Math.ceil(B.count/4),ne=ae%r.width,Se=Math.floor(ae/r.width),Le=ee,J=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(e.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(e.TEXTURE_2D,0,ne,Se,Le,J,U,Z,r.data)}d.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,G),t.pixelStorei(e.UNPACK_SKIP_PIXELS,H),t.pixelStorei(e.UNPACK_SKIP_ROWS,re)}}function it(d,r,U){let Z=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(Z=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(Z=e.TEXTURE_3D);const X=We(d,r),te=r.source;t.bindTexture(Z,d.__webglTexture,e.TEXTURE0+U);const oe=i.get(te);if(te.version!==oe.__version||X===!0){if(t.activeTexture(e.TEXTURE0+U),(typeof ImageBitmap<"u"&&r.image instanceof ImageBitmap)===!1){const J=et.getPrimaries(et.workingColorSpace),xe=r.colorSpace===sn?null:et.getPrimaries(r.colorSpace),Ue=r.colorSpace===sn||J===xe?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let H=E(r.image,!1,o.maxTextureSize);H=Te(r,H);const re=s.convert(r.format,r.colorSpace),m=s.convert(r.type);let k=M(r.internalFormat,re,m,r.normalized,r.colorSpace,r.isVideoTexture);qe(Z,r);let B;const ae=r.mipmaps,ee=r.isVideoTexture!==!0,ne=oe.__version===void 0||X===!0,Se=te.dataReady,Le=h(r,H);if(r.isDepthTexture)k=f(r.format===Jt,r.type),ne&&(ee?t.texStorage2D(e.TEXTURE_2D,1,k,H.width,H.height):t.texImage2D(e.TEXTURE_2D,0,k,H.width,H.height,0,re,m,null));else if(r.isDataTexture)if(ae.length>0){ee&&ne&&t.texStorage2D(e.TEXTURE_2D,Le,k,ae[0].width,ae[0].height);for(let J=0,xe=ae.length;J<xe;J++)B=ae[J],ee?Se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,B.width,B.height,re,m,B.data):t.texImage2D(e.TEXTURE_2D,J,k,B.width,B.height,0,re,m,B.data);r.generateMipmaps=!1}else ee?(ne&&t.texStorage2D(e.TEXTURE_2D,Le,k,H.width,H.height),Se&&lt(r,H,re,m)):t.texImage2D(e.TEXTURE_2D,0,k,H.width,H.height,0,re,m,H.data);else if(r.isCompressedTexture)if(r.isCompressedArrayTexture){ee&&ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Le,k,ae[0].width,ae[0].height,H.depth);for(let J=0,xe=ae.length;J<xe;J++)if(B=ae[J],r.format!==zt)if(re!==null)if(ee){if(Se)if(r.layerUpdates.size>0){const Ue=wr(B.width,B.height,r.format,r.type);for(const ce of r.layerUpdates){const He=B.data.subarray(ce*Ue/B.data.BYTES_PER_ELEMENT,(ce+1)*Ue/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,ce,B.width,B.height,1,re,He)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,B.width,B.height,H.depth,re,B.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,k,B.width,B.height,H.depth,0,B.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Se&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,B.width,B.height,H.depth,re,m,B.data):t.texImage3D(e.TEXTURE_2D_ARRAY,J,k,B.width,B.height,H.depth,0,re,m,B.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{ee&&ne&&t.texStorage2D(e.TEXTURE_2D,Le,k,ae[0].width,ae[0].height);for(let J=0,xe=ae.length;J<xe;J++)B=ae[J],r.format!==zt?re!==null?ee?Se&&t.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,B.width,B.height,re,B.data):t.compressedTexImage2D(e.TEXTURE_2D,J,k,B.width,B.height,0,B.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,B.width,B.height,re,m,B.data):t.texImage2D(e.TEXTURE_2D,J,k,B.width,B.height,0,re,m,B.data)}else if(r.isDataArrayTexture)if(ee){if(ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Le,k,H.width,H.height,H.depth),Se)if(r.layerUpdates.size>0){const J=wr(H.width,H.height,r.format,r.type);for(const xe of r.layerUpdates){const Ue=H.data.subarray(xe*J/H.data.BYTES_PER_ELEMENT,(xe+1)*J/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,xe,H.width,H.height,1,re,m,Ue)}r.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,re,m,H.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,k,H.width,H.height,H.depth,0,re,m,H.data);else if(r.isData3DTexture)ee?(ne&&t.texStorage3D(e.TEXTURE_3D,Le,k,H.width,H.height,H.depth),Se&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,re,m,H.data)):t.texImage3D(e.TEXTURE_3D,0,k,H.width,H.height,H.depth,0,re,m,H.data);else if(r.isFramebufferTexture){if(ne)if(ee)t.texStorage2D(e.TEXTURE_2D,Le,k,H.width,H.height);else{let J=H.width,xe=H.height;for(let Ue=0;Ue<Le;Ue++)t.texImage2D(e.TEXTURE_2D,Ue,k,J,xe,0,re,m,null),J>>=1,xe>>=1}}else if(r.isHTMLTexture){if("texElementImage2D"in e){const J=e.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),H.parentNode!==J){J.appendChild(H),P.add(r),J.onpaint=xe=>{const Ue=xe.changedElements;for(const ce of P)Ue.includes(ce.image)&&(ce.needsUpdate=!0)},J.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,H);else{const Ue=e.RGBA,ce=e.RGBA,He=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Ue,ce,He,H)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ee&&ne){const J=Ce(ae[0]);t.texStorage2D(e.TEXTURE_2D,Le,k,J.width,J.height)}for(let J=0,xe=ae.length;J<xe;J++)B=ae[J],ee?Se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,re,m,B):t.texImage2D(e.TEXTURE_2D,J,k,re,m,B);r.generateMipmaps=!1}else if(ee){if(ne){const J=Ce(H);t.texStorage2D(e.TEXTURE_2D,Le,k,J.width,J.height)}Se&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,re,m,H)}else t.texImage2D(e.TEXTURE_2D,0,k,re,m,H);y(r)&&r.mipmapsAutoUpdate===!0&&S(Z),oe.__version=te.version,r.onUpdate&&r.onUpdate(r)}d.__version=r.version}function gt(d,r,U){if(r.image.length!==6)return;const Z=We(d,r),X=r.source;t.bindTexture(e.TEXTURE_CUBE_MAP,d.__webglTexture,e.TEXTURE0+U);const te=i.get(X);if(X.version!==te.__version||Z===!0){t.activeTexture(e.TEXTURE0+U);const oe=et.getPrimaries(et.workingColorSpace),G=r.colorSpace===sn?null:et.getPrimaries(r.colorSpace),H=r.colorSpace===sn||oe===G?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);const re=r.isCompressedTexture||r.image[0].isCompressedTexture,m=r.image[0]&&r.image[0].isDataTexture,k=[];for(let ce=0;ce<6;ce++)!re&&!m?k[ce]=E(r.image[ce],!0,o.maxCubemapSize):k[ce]=m?r.image[ce].image:r.image[ce],k[ce]=Te(r,k[ce]);const B=k[0],ae=s.convert(r.format,r.colorSpace),ee=s.convert(r.type);let ne=M(r.internalFormat,ae,ee,r.normalized,r.colorSpace);const Se=r.isVideoTexture!==!0,Le=te.__version===void 0||Z===!0,J=X.dataReady;let xe=h(r,B);qe(e.TEXTURE_CUBE_MAP,r);let Ue;if(r.isDepthTexture){if(ne=f(r.format===Jt,r.type),Le)if(Se)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ne,B.width,B.height);else for(let ce=0;ce<6;ce++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,B.width,B.height,0,ae,ee,null)}else if(re){Se&&Le&&t.texStorage2D(e.TEXTURE_CUBE_MAP,xe,ne,B.width,B.height);for(let ce=0;ce<6;ce++){Ue=k[ce].mipmaps;for(let He=0;He<Ue.length;He++){const ft=Ue[He];r.format!==zt?ae!==null?Se?J&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,0,0,ft.width,ft.height,ae,ft.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,ne,ft.width,ft.height,0,ft.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,0,0,ft.width,ft.height,ae,ee,ft.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,ne,ft.width,ft.height,0,ae,ee,ft.data)}}}else{if(Ue=r.mipmaps,Se&&Le){Ue.length>0&&xe++;const ce=Ce(k[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,xe,ne,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(m){Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,k[ce].width,k[ce].height,ae,ee,k[ce].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,k[ce].width,k[ce].height,0,ae,ee,k[ce].data);for(let He=0;He<Ue.length;He++){const kt=Ue[He].image[ce].image;Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,0,0,kt.width,kt.height,ae,ee,kt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,ne,kt.width,kt.height,0,ae,ee,kt.data)}}else{Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ae,ee,k[ce]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,ae,ee,k[ce]);for(let He=0;He<Ue.length;He++){const ft=Ue[He];Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,0,0,ae,ee,ft.image[ce]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,ne,ae,ee,ft.image[ce])}}}y(r)&&r.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),te.__version=X.version,r.onUpdate&&r.onUpdate(r)}d.__version=r.version}function Je(d,r,U,Z,X,te){const oe=s.convert(U.format,U.colorSpace),G=s.convert(U.type),H=M(U.internalFormat,oe,G,U.normalized,U.colorSpace),re=i.get(r),m=i.get(U);if(m.__renderTarget=r,!re.__hasExternalTextures){const k=Math.max(1,r.width>>te),B=Math.max(1,r.height>>te);X===e.TEXTURE_3D||X===e.TEXTURE_2D_ARRAY?t.texImage3D(X,te,H,k,B,r.depth,0,oe,G,null):t.texImage2D(X,te,H,k,B,0,oe,G,null)}t.bindFramebuffer(e.FRAMEBUFFER,d),ue(r)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,X,m.__webglTexture,0,$e(r)):(X===e.TEXTURE_2D||X>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Z,X,m.__webglTexture,te),t.bindFramebuffer(e.FRAMEBUFFER,null)}function wt(d,r,U){if(e.bindRenderbuffer(e.RENDERBUFFER,d),r.depthBuffer){const Z=r.depthTexture,X=Z&&Z.isDepthTexture?Z.type:null,te=f(r.stencilBuffer,X),oe=r.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ue(r)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,$e(r),te,r.width,r.height):U?e.renderbufferStorageMultisample(e.RENDERBUFFER,$e(r),te,r.width,r.height):e.renderbufferStorage(e.RENDERBUFFER,te,r.width,r.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,d)}else{const Z=r.textures;for(let X=0;X<Z.length;X++){const te=Z[X],oe=s.convert(te.format,te.colorSpace),G=s.convert(te.type),H=M(te.internalFormat,oe,G,te.normalized,te.colorSpace);ue(r)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,$e(r),H,r.width,r.height):U?e.renderbufferStorageMultisample(e.RENDERBUFFER,$e(r),H,r.width,r.height):e.renderbufferStorage(e.RENDERBUFFER,H,r.width,r.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ot(d,r,U){const Z=r.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,d),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const X=i.get(r.depthTexture);X.__renderTarget=r;const te=Z?r.depthTexture.image[0]:r.depthTexture.image;(!X.__webglTexture||te.width!==r.width||te.height!==r.height)&&(te.width=r.width,te.height=r.height,r.depthTexture.needsUpdate=!0),Z?me(r.depthTexture,0):he(r.depthTexture,0);const oe=X.__webglTexture,G=$e(r),H=Z?e.TEXTURE_CUBE_MAP_POSITIVE_X+U:e.TEXTURE_2D,re=r.depthTexture.format===Jt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===bn)ue(r)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,H,oe,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,re,H,oe,0);else if(r.depthTexture.format===Jt)ue(r)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,H,oe,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,re,H,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(d){const r=i.get(d),U=d.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==d.depthTexture){const Z=d.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),Z){const X=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,Z.removeEventListener("dispose",X)};Z.addEventListener("dispose",X),r.__depthDisposeCallback=X}r.__boundDepthTexture=Z}if(d.depthTexture&&!r.__autoAllocateDepthBuffer)if(U)for(let Z=0;Z<6;Z++)ot(r.__webglFramebuffer[Z],d,Z);else d.texture.mipmaps.length>0?ot(r.__webglFramebuffer[0],d,0):ot(r.__webglFramebuffer,d,0);else if(U){r.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[Z]),r.__webglDepthbuffer[Z]===void 0)r.__webglDepthbuffer[Z]=e.createRenderbuffer(),wt(r.__webglDepthbuffer[Z],d,!1);else{const X=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=r.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,te)}}else if(d.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),wt(r.__webglDepthbuffer,d,!1);else{const X=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,te)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function At(d,r,U){const Z=i.get(d);r!==void 0&&Je(Z.__webglFramebuffer,d,d.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),U!==void 0&&Tt(d)}function Rt(d){const r=d.texture,U=i.get(d),Z=i.get(r);d.addEventListener("dispose",z),q(d);const X=d.textures,te=d.isWebGLCubeRenderTarget===!0,oe=X.length>1;if(oe||(Z.__webglTexture===void 0&&(Z.__webglTexture=e.createTexture()),Z.__version=r.version,u.memory.textures++),te){U.__webglFramebuffer=[];for(let G=0;G<6;G++)if(r.mipmaps.length>0){U.__webglFramebuffer[G]=[];for(let H=0;H<r.mipmaps.length;H++)U.__webglFramebuffer[G][H]=e.createFramebuffer()}else U.__webglFramebuffer[G]=e.createFramebuffer()}else{if(r.mipmaps.length>0){U.__webglFramebuffer=[];for(let G=0;G<r.mipmaps.length;G++)U.__webglFramebuffer[G]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(oe)for(let G=0,H=X.length;G<H;G++){const re=i.get(X[G]);re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture(),u.memory.textures++)}if(d.samples>0&&ue(d)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let G=0;G<X.length;G++){const H=X[G];U.__webglColorRenderbuffer[G]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[G]);const re=s.convert(H.format,H.colorSpace),m=s.convert(H.type),k=M(H.internalFormat,re,m,H.normalized,H.colorSpace,d.isXRRenderTarget===!0),B=$e(d);e.renderbufferStorageMultisample(e.RENDERBUFFER,B,k,d.width,d.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+G,e.RENDERBUFFER,U.__webglColorRenderbuffer[G])}e.bindRenderbuffer(e.RENDERBUFFER,null),d.depthBuffer&&(U.__webglDepthRenderbuffer=e.createRenderbuffer(),wt(U.__webglDepthRenderbuffer,d,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(te){t.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),qe(e.TEXTURE_CUBE_MAP,r);for(let G=0;G<6;G++)if(r.mipmaps.length>0)for(let H=0;H<r.mipmaps.length;H++)Je(U.__webglFramebuffer[G][H],d,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,H);else Je(U.__webglFramebuffer[G],d,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);y(r)?S(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let G=0,H=X.length;G<H;G++){const re=X[G],m=i.get(re);let k=e.TEXTURE_2D;(d.isWebGL3DRenderTarget||d.isWebGLArrayRenderTarget)&&(k=d.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(k,m.__webglTexture),qe(k,re),Je(U.__webglFramebuffer,d,re,e.COLOR_ATTACHMENT0+G,k,0),y(re)&&S(k)}t.unbindTexture()}else{let G=e.TEXTURE_2D;if((d.isWebGL3DRenderTarget||d.isWebGLArrayRenderTarget)&&(G=d.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(G,Z.__webglTexture),qe(G,r),r.mipmaps.length>0)for(let H=0;H<r.mipmaps.length;H++)Je(U.__webglFramebuffer[H],d,r,e.COLOR_ATTACHMENT0,G,H);else Je(U.__webglFramebuffer,d,r,e.COLOR_ATTACHMENT0,G,0);y(r)?S(G):r.mipmaps.length>0&&e.texParameteri(G,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),t.unbindTexture()}d.depthBuffer&&Tt(d)}function T(d){const r=d.textures;for(let U=0,Z=r.length;U<Z;U++){const X=r[U];if(y(X)&&X.mipmapsAutoUpdate===!0){const te=L(d),oe=i.get(X).__webglTexture;t.bindTexture(te,oe),S(te),t.unbindTexture()}}}const bt=[];function Ye(d){if(d.samples>0){if(ue(d)===!1){const r=d.textures,U=d.width,Z=d.height;let X=e.COLOR_BUFFER_BIT;const te=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=i.get(d),G=r.length>1;if(G)for(let re=0;re<r.length;re++)t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),d.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let re=0;re<r.length;re++){if(d.resolveDepthBuffer&&(d.depthBuffer&&(X|=e.DEPTH_BUFFER_BIT),d.stencilBuffer&&d.resolveStencilBuffer&&(X|=e.STENCIL_BUFFER_BIT)),G){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);const m=i.get(r[re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,m,0)}e.blitFramebuffer(0,0,U,Z,0,0,U,Z,X,e.NEAREST),b===!0&&(bt.length=0,bt.push(e.COLOR_ATTACHMENT0+re),d.depthBuffer&&d.storeMultisampledDepthBuffer===!1&&bt.push(te),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),G)for(let re=0;re<r.length;re++){t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);const m=i.get(r[re]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,m,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(d.depthBuffer&&d.storeMultisampledDepthBuffer===!1&&b){const r=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[r])}}}function $e(d){return Math.min(o.maxSamples,d.samples)}function ue(d){const r=i.get(d);return d.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&r.__useRenderToTexture!==!1}function rt(d){const r=u.render.frame;O.get(d)!==r&&(O.set(d,r),d.update())}function Te(d,r){const U=d.colorSpace,Z=d.format,X=d.type;return d.isCompressedTexture===!0||d.isVideoTexture===!0||U!==bi&&U!==sn&&(et.getTransfer(U)===Ke?(Z!==zt||X!==Dt)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",U)),r}function Ce(d){return typeof HTMLImageElement<"u"&&d instanceof HTMLImageElement?(x.width=d.naturalWidth||d.width,x.height=d.naturalHeight||d.height):typeof VideoFrame<"u"&&d instanceof VideoFrame?(x.width=d.displayWidth,x.height=d.displayHeight):(x.width=d.width,x.height=d.height),x}this.allocateTextureUnit=Ie,this.resetTextureUnits=j,this.getTextureUnits=ie,this.setTextureUnits=Ae,this.setTexture2D=he,this.setTexture2DArray=Ee,this.setTexture3D=Re,this.setTextureCube=me,this.rebindTextures=At,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=ue,this.dispose=Q}function Ld(e,n){function t(i,o=sn){let s;const u=et.getTransfer(o);if(i===Dt)return e.UNSIGNED_BYTE;if(i===Sa)return e.UNSIGNED_SHORT_4_4_4_4;if(i===xa)return e.UNSIGNED_SHORT_5_5_5_1;if(i===So)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===xo)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===To)return e.BYTE;if(i===Ao)return e.SHORT;if(i===Vn)return e.UNSIGNED_SHORT;if(i===Ca)return e.INT;if(i===rn)return e.UNSIGNED_INT;if(i===Xt)return e.FLOAT;if(i===Vt)return e.HALF_FLOAT;if(i===Ro)return e.ALPHA;if(i===bo)return e.RGB;if(i===zt)return e.RGBA;if(i===bn)return e.DEPTH_COMPONENT;if(i===Jt)return e.DEPTH_STENCIL;if(i===Co)return e.RED;if(i===Ma)return e.RED_INTEGER;if(i===cn)return e.RG;if(i===Ea)return e.RG_INTEGER;if(i===va)return e.RGBA_INTEGER;if(i===ti||i===ni||i===ii||i===ri)if(u===Ke)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ti)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ni)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ii)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ri)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ti)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ni)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ii)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ri)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tr||i===nr||i===ir||i===rr)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===tr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ir)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ar||i===sr||i===or||i===fr||i===ur||i===gi||i===lr)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ar||i===sr)return u===Ke?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===or)return u===Ke?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===fr)return s.COMPRESSED_R11_EAC;if(i===ur)return s.COMPRESSED_SIGNED_R11_EAC;if(i===gi)return s.COMPRESSED_RG11_EAC;if(i===lr)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cr||i===dr||i===pr||i===hr||i===mr||i===_r||i===gr||i===vr||i===Er||i===Mr||i===Sr||i===xr||i===Tr||i===Ar)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(i===cr)return u===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dr)return u===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pr)return u===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hr)return u===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mr)return u===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_r)return u===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gr)return u===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vr)return u===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Er)return u===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mr)return u===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sr)return u===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xr)return u===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tr)return u===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ar)return u===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rr||i===br||i===Cr)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(i===Rr)return u===Ke?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===br)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pr||i===Ur||i===vi||i===Lr)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(i===Pr)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ur)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vi)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const wd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yd=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Id{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new ba(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Kt({vertexShader:wd,fragmentShader:yd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nn(new Ta(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dd extends io{constructor(n,t){super();const i=this;let o=null,s=1,u=null,p="local-floor",b=1,x=null,O=null,P=null,_=null,v=null,R=null;const F=typeof XRWebGLBinding<"u",c=new Id,l={},E=t.getContextAttributes();let y=null,S=null;const L=[],M=[],f=new Mt;let h=null,q=null;const I=new jn;I.viewport=new mt;const N=new jn;N.viewport=new mt;const z=[I,N],$=new ro;let A=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let he=L[W];return he===void 0&&(he=new ei,L[W]=he),he.getTargetRaySpace()},this.getControllerGrip=function(W){let he=L[W];return he===void 0&&(he=new ei,L[W]=he),he.getGripSpace()},this.getHand=function(W){let he=L[W];return he===void 0&&(he=new ei,L[W]=he),he.getHandSpace()};function Y(W){const he=M.indexOf(W.inputSource);if(he===-1)return;const Ee=L[he];Ee!==void 0&&(Ee.update(W.inputSource,W.frame,x||u),Ee.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){o.removeEventListener("select",Y),o.removeEventListener("selectstart",Y),o.removeEventListener("selectend",Y),o.removeEventListener("squeeze",Y),o.removeEventListener("squeezestart",Y),o.removeEventListener("squeezeend",Y),o.removeEventListener("end",V),o.removeEventListener("inputsourceschange",le);for(let W=0;W<L.length;W++){const he=M[W];he!==null&&(M[W]=null,L[W].disconnect(he))}A=null,Q=null,c.reset();for(const W in l)delete l[W];if(n.setRenderTarget(y),v=null,_=null,P=null,o=null,S=null,Ie.stop(),i.isPresenting=!1,n.setPixelRatio(h),n.setSize(f.width,f.height,!1),q!==null){const W=q.camera;W.fov=q.fov,W.zoom=q.zoom,W.updateProjectionMatrix(),q=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){p=W,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return x||u},this.setReferenceSpace=function(W){x=W},this.getBaseLayer=function(){return _!==null?_:v},this.getBinding=function(){return P===null&&F&&(P=new XRWebGLBinding(o,t)),P},this.getFrame=function(){return R},this.getSession=function(){return o},this.setSession=async function(W){if(o=W,o!==null){if(y=n.getRenderTarget(),o.addEventListener("select",Y),o.addEventListener("selectstart",Y),o.addEventListener("selectend",Y),o.addEventListener("squeeze",Y),o.addEventListener("squeezestart",Y),o.addEventListener("squeezeend",Y),o.addEventListener("end",V),o.addEventListener("inputsourceschange",le),E.xrCompatible!==!0&&await t.makeXRCompatible(),h=n.getPixelRatio(),n.getSize(f),F&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Re=null,me=null;E.depth&&(me=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=E.stencil?Jt:bn,Re=E.stencil?dn:rn);const ye={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};P=this.getBinding(),_=P.createProjectionLayer(ye),o.updateRenderState({layers:[_]}),n.setPixelRatio(1),n.setSize(_.textureWidth,_.textureHeight,!1),S=new Nt(_.textureWidth,_.textureHeight,{format:zt,type:Dt,depthTexture:new Rn(_.textureWidth,_.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:E.stencil,colorSpace:n.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const Ee={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};v=new XRWebGLLayer(o,t,Ee),o.updateRenderState({baseLayer:v}),n.setPixelRatio(1),n.setSize(v.framebufferWidth,v.framebufferHeight,!1),S=new Nt(v.framebufferWidth,v.framebufferHeight,{format:zt,type:Dt,colorSpace:n.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(b),x=null,u=await o.requestReferenceSpace(p),Ie.setContext(o),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return c.getDepthTexture()};function le(W){for(let he=0;he<W.removed.length;he++){const Ee=W.removed[he],Re=M.indexOf(Ee);Re>=0&&(M[Re]=null,L[Re].disconnect(Ee))}for(let he=0;he<W.added.length;he++){const Ee=W.added[he];let Re=M.indexOf(Ee);if(Re===-1){for(let ye=0;ye<L.length;ye++)if(ye>=M.length){M.push(Ee),Re=ye;break}else if(M[ye]===null){M[ye]=Ee,Re=ye;break}if(Re===-1)break}const me=L[Re];me&&me.connect(Ee)}}function K(W,he){he===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(he.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(o===null)return;let he=W.near,Ee=W.far;c.texture!==null&&(c.depthNear>0&&(he=c.depthNear),c.depthFar>0&&(Ee=c.depthFar)),$.near=N.near=I.near=he,$.far=N.far=I.far=Ee,(A!==$.near||Q!==$.far)&&(o.updateRenderState({depthNear:$.near,depthFar:$.far}),A=$.near,Q=$.far),$.layers.mask=W.layers.mask|6,I.layers.mask=$.layers.mask&-5,N.layers.mask=$.layers.mask&-3;const Re=W.parent,me=$.cameras;K($,Re);for(let ye=0;ye<me.length;ye++)K(me[ye],Re);$.projectionMatrix.copy(I.projectionMatrix),$.projectionMatrixInverse.copy(I.projectionMatrixInverse),q===null&&W.isPerspectiveCamera&&(q={camera:W,fov:W.fov,zoom:W.zoom}),j(W,$,Re)};function j(W,he,Ee){Ee===null?W.matrix.copy(he.matrixWorld):(W.matrix.copy(Ee.matrixWorld),W.matrix.invert(),W.matrix.multiply(he.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(he.projectionMatrix),W.projectionMatrixInverse.copy(he.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ao*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(_===null&&v===null))return b},this.setFoveation=function(W){b=W,_!==null&&(_.fixedFoveation=W),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=W)},this.hasDepthSensing=function(){return c.texture!==null},this.getDepthSensingMesh=function(){return c.getMesh($)},this.getCameraTexture=function(W){return l[W]};let ie=null;function Ae(W,he){if(O=he.getViewerPose(x||u),R=he,O!==null){const Ee=O.views;v!==null&&(n.setRenderTargetFramebuffer(S,v.framebuffer),n.setRenderTarget(S));let Re=!1;Ee.length!==$.cameras.length&&($.cameras.length=0,Re=!0);for(let be=0;be<Ee.length;be++){const qe=Ee[be];let We=null;if(v!==null)We=v.getViewport(qe);else{const lt=P.getViewSubImage(_,qe);We=lt.viewport,be===0&&(n.setRenderTargetTextures(S,lt.colorTexture,lt.depthStencilTexture),n.setRenderTarget(S))}let De=z[be];De===void 0&&(De=new jn,De.layers.enable(be),De.viewport=new mt,z[be]=De),De.matrix.fromArray(qe.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(qe.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(We.x,We.y,We.width,We.height),be===0&&($.matrix.copy(De.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Re===!0&&$.cameras.push(De)}const me=o.enabledFeatures;if(me&&me.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&F){P=i.getBinding();const be=P.getDepthInformation(Ee[0]);be&&be.isValid&&be.texture&&c.init(be,o.renderState)}if(me&&me.includes("camera-access")&&F){n.state.unbindTexture(),P=i.getBinding();for(let be=0;be<Ee.length;be++){const qe=Ee[be].camera;if(qe){let We=l[qe];We||(We=new ba,l[qe]=We);const De=P.getCameraImage(qe);We.sourceTexture=De}}}}for(let Ee=0;Ee<L.length;Ee++){const Re=M[Ee],me=L[Ee];Re!==null&&me!==void 0&&me.update(Re,he,x||u)}ie&&ie(W,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),R=null}const Ie=new ka;Ie.setAnimationLoop(Ae),this.setAnimationLoop=function(W){ie=W},this.dispose=function(){}}}const Nd=new ln,Ja=new Oe;Ja.set(-1,0,0,0,1,0,0,0,1);function Fd(e,n){function t(c,l){c.matrixAutoUpdate===!0&&c.updateMatrix(),l.value.copy(c.matrix)}function i(c,l){l.color.getRGB(c.fogColor.value,Aa(e)),l.isFog?(c.fogNear.value=l.near,c.fogFar.value=l.far):l.isFogExp2&&(c.fogDensity.value=l.density)}function o(c,l,E,y,S){l.isNodeMaterial?l.uniformsNeedUpdate=!1:l.isMeshBasicMaterial?s(c,l):l.isMeshLambertMaterial?(s(c,l),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(s(c,l),P(c,l)):l.isMeshPhongMaterial?(s(c,l),O(c,l),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(s(c,l),_(c,l),l.isMeshPhysicalMaterial&&v(c,l,S)):l.isMeshMatcapMaterial?(s(c,l),R(c,l)):l.isMeshDepthMaterial?s(c,l):l.isMeshDistanceMaterial?(s(c,l),F(c,l)):l.isMeshNormalMaterial?s(c,l):l.isLineBasicMaterial?(u(c,l),l.isLineDashedMaterial&&p(c,l)):l.isPointsMaterial?b(c,l,E,y):l.isSpriteMaterial?x(c,l):l.isShadowMaterial?(c.color.value.copy(l.color),c.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function s(c,l){c.opacity.value=l.opacity,l.color&&c.diffuse.value.copy(l.color),l.emissive&&c.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(c.map.value=l.map,t(l.map,c.mapTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.bumpMap&&(c.bumpMap.value=l.bumpMap,t(l.bumpMap,c.bumpMapTransform),c.bumpScale.value=l.bumpScale,l.side===xt&&(c.bumpScale.value*=-1)),l.normalMap&&(c.normalMap.value=l.normalMap,t(l.normalMap,c.normalMapTransform),c.normalScale.value.copy(l.normalScale),l.side===xt&&c.normalScale.value.negate()),l.displacementMap&&(c.displacementMap.value=l.displacementMap,t(l.displacementMap,c.displacementMapTransform),c.displacementScale.value=l.displacementScale,c.displacementBias.value=l.displacementBias),l.emissiveMap&&(c.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,c.emissiveMapTransform)),l.specularMap&&(c.specularMap.value=l.specularMap,t(l.specularMap,c.specularMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest);const E=n.get(l),y=E.envMap,S=E.envMapRotation;y&&(c.envMap.value=y,c.envMapRotation.value.setFromMatrix4(Nd.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.envMapRotation.value.premultiply(Ja),c.reflectivity.value=l.reflectivity,c.ior.value=l.ior,c.refractionRatio.value=l.refractionRatio),l.lightMap&&(c.lightMap.value=l.lightMap,c.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,c.lightMapTransform)),l.aoMap&&(c.aoMap.value=l.aoMap,c.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,c.aoMapTransform))}function u(c,l){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,l.map&&(c.map.value=l.map,t(l.map,c.mapTransform))}function p(c,l){c.dashSize.value=l.dashSize,c.totalSize.value=l.dashSize+l.gapSize,c.scale.value=l.scale}function b(c,l,E,y){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,c.size.value=l.size*E,c.scale.value=y*.5,l.map&&(c.map.value=l.map,t(l.map,c.uvTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest)}function x(c,l){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,c.rotation.value=l.rotation,l.map&&(c.map.value=l.map,t(l.map,c.mapTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest)}function O(c,l){c.specular.value.copy(l.specular),c.shininess.value=Math.max(l.shininess,1e-4)}function P(c,l){l.gradientMap&&(c.gradientMap.value=l.gradientMap)}function _(c,l){c.metalness.value=l.metalness,l.metalnessMap&&(c.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,c.metalnessMapTransform)),c.roughness.value=l.roughness,l.roughnessMap&&(c.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,c.roughnessMapTransform)),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)}function v(c,l,E){c.ior.value=l.ior,l.diffuseRoughness>0&&(c.diffuseRoughness.value=l.diffuseRoughness,l.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=l.diffuseRoughnessMap,t(l.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),l.sheen>0&&(c.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),c.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(c.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,c.sheenColorMapTransform)),l.sheenRoughnessMap&&(c.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,c.sheenRoughnessMapTransform))),l.clearcoat>0&&(c.clearcoat.value=l.clearcoat,c.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(c.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,c.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(c.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===xt&&c.clearcoatNormalScale.value.negate())),l.dispersion>0&&(c.dispersion.value=l.dispersion),l.retroreflectivity>0&&(c.retroreflectivity.value=l.retroreflectivity),l.iridescence>0&&(c.iridescence.value=l.iridescence,c.iridescenceIOR.value=l.iridescenceIOR,c.iridescenceThicknessMinimum.value=l.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=l.iridescenceThicknessMaximum,l.iridescenceMap&&(c.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,c.iridescenceMapTransform)),l.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),l.transmission>0&&(c.transmission.value=l.transmission,c.transmissionSamplerMap.value=E.texture,c.transmissionSamplerSize.value.set(E.width,E.height),l.transmissionMap&&(c.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,c.transmissionMapTransform)),c.thickness.value=l.thickness,l.thicknessMap&&(c.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=l.attenuationDistance,c.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(c.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(c.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=l.specularIntensity,c.specularColor.value.copy(l.specularColor),l.specularColorMap&&(c.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,c.specularColorMapTransform)),l.specularIntensityMap&&(c.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,c.specularIntensityMapTransform))}function R(c,l){l.matcap&&(c.matcap.value=l.matcap)}function F(c,l){const E=n.get(l).light;c.referencePosition.value.setFromMatrixPosition(E.matrixWorld),c.nearDistance.value=E.shadow.camera.near,c.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Od(e,n,t,i){let o={},s={};function u(E,y){const S=y.program;i.uniformBlockBinding(E,S,o[E.id])}function p(E,y){let S=o[E.id];S===void 0&&(R(E),S=b(E),o[E.id]=S,E.addEventListener("dispose",c));const L=y.program;i.updateUBOMapping(E,L);const M=n.render.frame;s[E.id]!==M&&(x(E),s[E.id]=M)}function b(E){const y=e.createBuffer(),S=E.__size,L=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,S,L),e.bindBuffer(e.UNIFORM_BUFFER,null),y}function x(E){const y=o[E.id],S=E.uniforms,L=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let M=0,f=S.length;M<f;M++){const h=S[M];if(Array.isArray(h))for(let q=0,I=h.length;q<I;q++)O(h[q],M,q,L);else O(h,M,0,L)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function O(E,y,S,L){if(_(E,y,S,L)===!0){const M=E.__offset,f=E.value;if(Array.isArray(f)){let h=0;for(let q=0;q<f.length;q++){const I=f[q],N=F(I,!0);P(I,E.__data,h),h+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else P(f,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,M,E.__data)}}function P(E,y,S){typeof E=="number"||typeof E=="boolean"?y[S]=E:E.isMatrix3?(y[S]=E.elements[0],y[S+1]=E.elements[1],y[S+2]=E.elements[2],y[S+3]=0,y[S+4]=E.elements[3],y[S+5]=E.elements[4],y[S+6]=E.elements[5],y[S+7]=0,y[S+8]=E.elements[6],y[S+9]=E.elements[7],y[S+10]=E.elements[8],y[S+11]=0):ArrayBuffer.isView(E)?y.set(E.subarray(0,y.length-S),S):E.toArray(y,S)}function _(E,y,S,L){const M=E.value,f=y+"_"+S;if(Array.isArray(M)){L[f]===void 0&&(L[f]=[]);const h=L[f];let q=!1;for(let I=0;I<M.length;I++)v(M[I],h,I)===!0&&(q=!0);return q}return v(M,L,f)}function v(E,y,S){if(y[S]===void 0)return typeof E=="number"||typeof E=="boolean"?y[S]=E:ArrayBuffer.isView(E)?y[S]=E.slice():y[S]=E.clone(),!0;{const L=y[S];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return y[S]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(L.equals(E)===!1)return L.copy(E),!0}}return!1}function R(E){const y=E.uniforms;let S=0;const L=16;for(let f=0,h=y.length;f<h;f++){const q=Array.isArray(y[f])?y[f]:[y[f]];for(let I=0,N=q.length;I<N;I++){const z=q[I],$=Array.isArray(z.value)?z.value:[z.value],A=Array.isArray(y[f])||Array.isArray(z.value);let Q=S;for(let V=0,le=$.length;V<le;V++){const K=$[V],j=F(K,A),ie=S%L,Ae=ie%j.boundary,Ie=ie+Ae;S+=Ae,Ie!==0&&L-Ie<j.storage&&(S+=L-Ie),V===0&&(Q=S),S+=j.storage}const Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((S-Q)/Float32Array.BYTES_PER_ELEMENT),z.__offset=Q}}const M=S%L;return M>0&&(S+=L-M),E.__size=S,E.__cache={},this}function F(E,y){const S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=16,S.storage=48):E.isMatrix4?(S.boundary=16,S.storage=64):E.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(S.boundary=16,S.storage=E.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",E),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function c(E){const y=E.target;y.removeEventListener("dispose",c),e.deleteBuffer(o[y.id]),delete o[y.id],delete s[y.id]}function l(){for(const E in o)e.deleteBuffer(o[E]);o={},s={}}return{bind:u,update:p,dispose:l}}const Bd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yt=null;function Gd(){return yt===null&&(yt=new so(Bd,16,16,cn,Vt),yt.name="DFG_LUT",yt.minFilter=Ut,yt.magFilter=Ut,yt.wrapS=hi,yt.wrapT=hi,yt.generateMipmaps=!1,yt.needsUpdate=!0),yt}class Hd{constructor(n={}){const{canvas:t=Ms(),context:i=null,depth:o=!0,stencil:s=!1,alpha:u=!1,antialias:p=!1,premultipliedAlpha:b=!0,preserveDrawingBuffer:x=!1,powerPreference:O="default",failIfMajorPerformanceCaveat:P=!1,reversedDepthBuffer:_=!1,outputBufferType:v=Dt}=n;this.isWebGLRenderer=!0;let R;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=i.getContextAttributes().alpha}else R=u;const F=v,c=new Set([va,Ea,Ma]),l=new Set([Dt,rn,Vn,dn,Sa,xa]),E=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let L=null,M=null;const f=[],h=[];let q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ht,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let N=!1,z=null,$=null,A=null,Q=null;this._outputColorSpace=Ss;let Y=0,V=0,le=null,K=-1,j=null;const ie=new mt,Ae=new mt;let Ie=null;const W=new Qe(0);let he=0,Ee=t.width,Re=t.height,me=1,ye=null,_t=null;const be=new mt(0,0,Ee,Re),qe=new mt(0,0,Ee,Re);let We=!1;const De=new da,lt=new Ts;let it=!1,gt=!1;const Je=new ln,wt=new ke,ot=new mt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let At=!1;function Rt(){return le===null?me:1}let T=i;function bt(a,g){return t.getContext(a,g)}let Ye,$e,ue,rt,Te,Ce,d,r,U,Z,X,te,oe,G,H,re,m,k,B,ae,ee,ne,Se;try{const a={alpha:!0,depth:o,stencil:s,antialias:p,premultipliedAlpha:b,preserveDrawingBuffer:x,powerPreference:O,failIfMajorPerformanceCaveat:P};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xs}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ce,!1),T===null){const g="webgl2";if(T=bt(g,a),T===null)throw bt(g)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(a){throw t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ze("WebGLRenderer: "+a.message),a}function Le(){Ye=new Wl(T),Ye.init(),ee=new Ld(T,Ye),$e=new yl(T,Ye,n,ee),ue=new Pd(T,Ye),$e.reversedDepthBuffer&&_&&ue.buffers.depth.setReversed(!0),$=T.createFramebuffer(),A=T.createFramebuffer(),Q=T.createFramebuffer(),rt=new Kl(T),Te=new hd,Ce=new Ud(T,Ye,ue,Te,$e,ee,rt),d=new kl(I),r=new qo(T),ne=new Ll(T,r),U=new Xl(T,r,rt,ne),Z=new Yl(T,U,r,ne,rt),k=new ql(T,$e,Ce),H=new Il(Te),X=new pd(I,d,Ye,$e,ne,H),te=new Fd(I,Te),oe=new _d,G=new xd(Ye),m=new Ul(I,d,ue,Z,R,b),re=new Cd(I,Z,$e),Se=new Od(T,rt,$e,ue),B=new wl(T,Ye,rt),ae=new zl(T,Ye,rt),rt.programs=X.programs,I.capabilities=$e,I.extensions=Ye,I.properties=Te,I.renderLists=oe,I.shadowMap=re,I.state=ue,I.info=rt}F!==Dt&&(q=new Zl(F,t.width,t.height,p,o,s));const J=new Dd(I,T);this.xr=J,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const a=Ye.get("WEBGL_lose_context");a&&a.loseContext()},this.forceContextRestore=function(){const a=Ye.get("WEBGL_lose_context");a&&a.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(a){a!==void 0&&(me=a,this.setSize(Ee,Re,!1))},this.getSize=function(a){return a.set(Ee,Re)},this.setSize=function(a,g,D=!0){if(J.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=a,Re=g,t.width=Math.floor(a*me),t.height=Math.floor(g*me),D===!0&&(t.style.width=a+"px",t.style.height=g+"px"),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,a,g)},this.getDrawingBufferSize=function(a){return a.set(Ee*me,Re*me).floor()},this.setDrawingBufferSize=function(a,g,D){Ee=a,Re=g,me=D,t.width=Math.floor(a*D),t.height=Math.floor(g*D),this.setViewport(0,0,a,g)},this.setEffects=function(a){if(F===Dt){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(a){for(let g=0;g<a.length;g++)if(a[g].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(a||[])},this.getCurrentViewport=function(a){return a.copy(ie)},this.getViewport=function(a){return a.copy(be)},this.setViewport=function(a,g,D,C){a.isVector4?be.set(a.x,a.y,a.z,a.w):be.set(a,g,D,C),ue.viewport(ie.copy(be).multiplyScalar(Rt()).round())},this.getScissor=function(a){return a.copy(qe)},this.setScissor=function(a,g,D,C){a.isVector4?qe.set(a.x,a.y,a.z,a.w):qe.set(a,g,D,C),ue.scissor(Ae.copy(qe).multiplyScalar(Rt()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(a){ue.setScissorTest(We=a)},this.setOpaqueSort=function(a){ye=a},this.setTransparentSort=function(a){_t=a},this.getClearColor=function(a){return a.copy(m.getClearColor())},this.setClearColor=function(){m.setClearColor(...arguments)},this.getClearAlpha=function(){return m.getClearAlpha()},this.setClearAlpha=function(){m.setClearAlpha(...arguments)},this.clear=function(a=!0,g=!0,D=!0){let C=0;if(a){let w=!1;if(le!==null){const fe=le.texture.format;w=c.has(fe)}if(w){const fe=le.texture.type,_e=l.has(fe),se=m.getClearColor(),pe=m.getClearAlpha(),Me=se.r,Pe=se.g,Ne=se.b;_e?(E[0]=Me,E[1]=Pe,E[2]=Ne,E[3]=pe,T.clearBufferuiv(T.COLOR,0,E)):(y[0]=Me,y[1]=Pe,y[2]=Ne,y[3]=pe,T.clearBufferiv(T.COLOR,0,y))}else C|=T.COLOR_BUFFER_BIT}g&&(C|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),D&&(C|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&T.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(a){a.setRenderer(this),z=a},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),m.dispose(),oe.dispose(),G.dispose(),Ce.dispose(),Te.dispose(),d.dispose(),Z.dispose(),U.dispose(),ne.dispose(),Se.dispose(),X.dispose(),J.dispose(),J.removeEventListener("sessionstart",Fi),J.removeEventListener("sessionend",Oi),qt.stop()};function xe(a){a.preventDefault(),Ki("WebGLRenderer: Context Lost."),N=!0}function Ue(){Ki("WebGLRenderer: Context Restored."),N=!1;const a=rt.autoReset,g=re.enabled,D=re.autoUpdate,C=re.needsUpdate,w=re.type;Le(),rt.autoReset=a,re.enabled=g,re.autoUpdate=D,re.needsUpdate=C,re.type=w}function ce(a){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",a.statusMessage)}function He(a){const g=a.target;g.removeEventListener("dispose",He),ft(g)}function ft(a){kt(a),Te.remove(a)}function kt(a){const g=Te.get(a).programs;g!==void 0&&(g.forEach(function(D){X.releaseProgram(D)}),a.isShaderMaterial&&X.releaseShaderCache(a))}this.renderBufferDirect=function(a,g,D,C,w,fe){g===null&&(g=Tt);const _e=w.isMesh&&w.matrixWorld.determinantAffine()<0,se=gs(a,g,D,C,w);ue.setMaterial(C,_e);let pe=D.index,Me=1;if(C.wireframe===!0){if(pe=U.getWireframeAttribute(D),pe===void 0)return;Me=2}const Pe=D.drawRange,Ne=D.attributes.position;let ge=Pe.start*Me,Fe=(Pe.start+Pe.count)*Me;fe!==null&&(ge=Math.max(ge,fe.start*Me),Fe=Math.min(Fe,(fe.start+fe.count)*Me)),pe!==null?(ge=Math.max(ge,0),Fe=Math.min(Fe,pe.count)):Ne!=null&&(ge=Math.max(ge,0),Fe=Math.min(Fe,Ne.count));const tt=Fe-ge;if(tt<0||tt===1/0)return;ne.setup(w,C,se,D,pe);let ze,Xe=B;if(pe!==null&&(ze=r.get(pe),Xe=ae,Xe.setIndex(ze)),w.isMesh)C.wireframe===!0?(ue.setLineWidth(C.wireframeLinewidth*Rt()),Xe.setMode(T.LINES)):Xe.setMode(T.TRIANGLES);else if(w.isLine){let dt=C.linewidth;dt===void 0&&(dt=1),ue.setLineWidth(dt*Rt()),w.isLineSegments?Xe.setMode(T.LINES):w.isLineLoop?Xe.setMode(T.LINE_LOOP):Xe.setMode(T.LINE_STRIP)}else w.isPoints?Xe.setMode(T.POINTS):w.isSprite&&Xe.setMode(T.TRIANGLES);if(w.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Xe.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{const dt=w._multiDrawStarts,ve=w._multiDrawCounts,ht=w._multiDrawCount,Ge=pe?r.get(pe).bytesPerElement:1,Yt=Te.get(C).currentProgram.getUniforms();for(let pt=0;pt<ht;pt++)Yt.setValue(T,"_gl_DrawID",pt),Xe.render(dt[pt]/Ge,ve[pt])}else if(w.isInstancedMesh)Xe.renderInstances(ge,tt,w.count);else if(D.isInstancedBufferGeometry){const dt=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,ve=Math.min(D.instanceCount,dt);Xe.renderInstances(ge,tt,ve)}else Xe.render(ge,tt)};function Ni(a,g,D,C){z!==null&&a.isNodeMaterial&&z.setObject(C,a),it===!0&&H.setState(a,D,!1),a.transparent===!0&&a.side===Bt&&a.forceSinglePass===!1?(a.side=xt,a.needsUpdate=!0,hn(a,g,C),a.side=An,a.needsUpdate=!0,hn(a,g,C),a.side=Bt):hn(a,g,C)}this.compile=function(a,g,D=null){D===null&&(D=a),z!==null&&z.renderStart(a,g,D),M=G.get(D),M.init(g),h.push(M),D.traverseVisible(function(w){w.isLight&&w.layers.test(g.layers)&&(M.pushLight(w),w.castShadow&&M.pushShadow(w))}),a!==D&&a.traverseVisible(function(w){w.isLight&&w.layers.test(g.layers)&&(M.pushLight(w),w.castShadow&&M.pushShadow(w))}),M.setupLights(),z!==null&&z.updateLights(M.state.lightsArray),gt=this.localClippingEnabled,it=H.init(this.clippingPlanes,gt),it===!0&&H.setGlobalState(this.clippingPlanes,g),z!==null&&re.render(M.state.shadowsArray,D,g);const C=new Set;return a.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;const fe=w.material;if(fe)if(Array.isArray(fe))for(let _e=0;_e<fe.length;_e++){const se=fe[_e];Ni(se,D,g,w),C.add(se)}else Ni(fe,D,g,w),C.add(fe)}),M=h.pop(),z!==null&&z.renderEnd(),C},this.compileAsync=function(a,g,D=null){const C=this.compile(a,g,D);return new Promise(w=>{function fe(){if(C.forEach(function(_e){const pe=Te.get(_e).currentProgram;(pe===void 0||pe.isReady())&&C.delete(_e)}),C.size===0){w(a);return}setTimeout(fe,10)}Ye.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Zn=null;function ms(a){Zn&&Zn(a)}function Fi(){qt.stop()}function Oi(){qt.start()}const qt=new ka;qt.setAnimationLoop(ms),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(a){Zn=a,J.setAnimationLoop(a),a===null?qt.stop():qt.start()},J.addEventListener("sessionstart",Fi),J.addEventListener("sessionend",Oi),this.render=function(a,g){if(g!==void 0&&g.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(a,g);const D=J.enabled===!0&&J.isPresenting===!0,C=q!==null&&(le===null||D)&&q.begin(I,le);if(a.matrixWorldAutoUpdate===!0&&a.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(g),g=J.getCamera()),a.isScene===!0&&a.onBeforeRender(I,a,g,le),M=G.get(a,h.length),M.init(g),M.state.textureUnits=Ce.getTextureUnits(),h.push(M),Je.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),g.isArrayCamera?lt.setFromArrayCamera(g):De.setFromProjectionMatrix(Je,qi,g.reversedDepth),gt=this.localClippingEnabled,it=H.init(this.clippingPlanes,gt),L=oe.get(a,f.length),L.init(),f.push(L),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){const _e=I.xr.getDepthSensingMesh();_e!==null&&Qn(_e,g,-1/0,I.sortObjects)}Qn(a,g,0,I.sortObjects),L.finish(),z!==null&&z.updateLights(M.state.lightsArray),I.sortObjects===!0&&L.sort(ye,_t),At=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,At&&m.addToRenderList(L,a),this.info.autoReset===!0&&this.info.reset(),it===!0&&H.beginShadows();const w=M.state.shadowsArray;if(re.render(w,a,g),it===!0&&H.endShadows(),(C&&q.hasRenderPass())===!1){const _e=L.opaque,se=L.transmissive;if(M.setupLights(),g.isArrayCamera){const pe=g.cameras;if(se.length>0)for(let Me=0,Pe=pe.length;Me<Pe;Me++){const Ne=pe[Me];Gi(_e,se,a,Ne)}At&&m.render(a);for(let Me=0,Pe=pe.length;Me<Pe;Me++){const Ne=pe[Me];Bi(L,a,Ne,Ne.viewport)}}else se.length>0&&Gi(_e,se,a,g),At&&m.render(a),Bi(L,a,g)}le!==null&&V===0&&(Ce.updateMultisampleRenderTarget(le),Ce.updateRenderTargetMipmap(le)),C&&q.end(I),a.isScene===!0&&a.onAfterRender(I,a,g),ne.resetDefaultState(),K=-1,j=null,h.pop(),h.length>0?(M=h[h.length-1],Ce.setTextureUnits(M.state.textureUnits),it===!0&&H.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,f.pop(),f.length>0?L=f[f.length-1]:L=null,z!==null&&z.renderEnd()};function Qn(a,g,D,C){if(a.visible===!1)return;if(a.layers.test(g.layers)){if(a.isGroup)D=a.renderOrder;else if(a.isLOD)a.autoUpdate===!0&&a.update(g);else if(a.isLight)M.pushLight(a),a.castShadow&&M.pushShadow(a);else if(a.isSprite){const _e=g.isArrayCamera?lt:De;if(!a.frustumCulled||a.intersectsFrustum(_e)){C&&ot.setFromMatrixPosition(a.matrixWorld).applyMatrix4(Je);const se=Z.update(a),pe=a.material;pe.visible&&L.push(a,se,pe,D,ot.z,null,g)}}else if(a.isMesh||a.isLine||a.isPoints){const _e=g.isArrayCamera?lt:De;if(!a.frustumCulled||a.intersectsFrustum(_e)){const se=Z.update(a),pe=a.material;if(C&&(a.boundingSphere!==void 0?(a.boundingSphere===null&&a.computeBoundingSphere(),ot.copy(a.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),ot.copy(se.boundingSphere.center)),ot.applyMatrix4(a.matrixWorld).applyMatrix4(Je)),Array.isArray(pe)){const Me=se.groups;for(let Pe=0,Ne=Me.length;Pe<Ne;Pe++){const ge=Me[Pe],Fe=pe[ge.materialIndex];Fe&&Fe.visible&&L.push(a,se,Fe,D,ot.z,ge,g)}}else pe.visible&&L.push(a,se,pe,D,ot.z,null,g)}}}const fe=a.children;for(let _e=0,se=fe.length;_e<se;_e++)Qn(fe[_e],g,D,C)}function Bi(a,g,D,C){const{opaque:w,transmissive:fe,transparent:_e}=a;M.setupLightsView(D),it===!0&&H.setGlobalState(I.clippingPlanes,D),C&&ue.viewport(ie.copy(C)),w.length>0&&wn(w,g,D),fe.length>0&&wn(fe,g,D),_e.length>0&&wn(_e,g,D),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Gi(a,g,D,C){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[C.id]===void 0){const ge=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[C.id]=new Nt(1,1,{generateMipmaps:!0,type:ge?Vt:Dt,minFilter:Zt,samples:Math.max(4,$e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}const fe=M.state.transmissionRenderTarget[C.id],_e=C.viewport||ie;fe.setSize(_e.z*I.transmissionResolutionScale,_e.w*I.transmissionResolutionScale);const se=I.getRenderTarget(),pe=I.getActiveCubeFace(),Me=I.getActiveMipmapLevel();I.setRenderTarget(fe),I.getClearColor(W),he=I.getClearAlpha(),he<1&&I.setClearColor(16777215,.5),I.clear(),At&&m.render(D);const Pe=I.toneMapping;I.toneMapping=Ht;const Ne=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),M.setupLightsView(C),it===!0&&H.setGlobalState(I.clippingPlanes,C),wn(a,D,C),Ce.updateMultisampleRenderTarget(fe),Ce.updateRenderTargetMipmap(fe),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Fe=0,tt=g.length;Fe<tt;Fe++){const ze=g[Fe],{object:Xe,geometry:dt,material:ve,group:ht}=ze;if(ve.side===Bt&&Xe.layers.test(C.layers)){const Ge=ve.side;ve.side=xt,ve.needsUpdate=!0,Hi(Xe,D,C,dt,ve,ht),ve.side=Ge,ve.needsUpdate=!0,ge=!0}}ge===!0&&(Ce.updateMultisampleRenderTarget(fe),Ce.updateRenderTargetMipmap(fe))}I.setRenderTarget(se,pe,Me),I.setClearColor(W,he),Ne!==void 0&&(C.viewport=Ne),I.toneMapping=Pe}function wn(a,g,D){const C=g.isScene===!0?g.overrideMaterial:null;for(let w=0,fe=a.length;w<fe;w++){const _e=a[w],{object:se,geometry:pe,group:Me}=_e;let Pe=_e.material;Pe.allowOverride===!0&&C!==null&&(Pe=C),se.layers.test(D.layers)&&Hi(se,g,D,pe,Pe,Me)}}function Hi(a,g,D,C,w,fe){z!==null&&w.isNodeMaterial&&z.setObject(a,w),a.onBeforeRender(I,g,D,C,w,fe),a.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,a.matrixWorld),a.normalMatrix.getNormalMatrix(a.modelViewMatrix),w.onBeforeRender(I,g,D,C,a,fe),w.transparent===!0&&w.side===Bt&&w.forceSinglePass===!1?(w.side=xt,w.needsUpdate=!0,I.renderBufferDirect(D,g,C,w,a,fe),w.side=An,w.needsUpdate=!0,I.renderBufferDirect(D,g,C,w,a,fe),w.side=Bt):I.renderBufferDirect(D,g,C,w,a,fe),a.onAfterRender(I,g,D,C,w,fe)}function Vi(a){let g=0;for(const D of a)D.texture!==null&&g++;return g}function hn(a,g,D){g.isScene!==!0&&(g=Tt);const C=Te.get(a),w=M.state.lights,fe=M.state.shadowsArray,_e=w.state.version,se=X.getParameters(a,w.state,fe,g,D,M.state.lightProbeGridArray),pe=X.getProgramCacheKey(se);let Me=C.programs;C.environment=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?g.environment:null,C.fog=g.fog;const Pe=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap;C.envMap=d.get(a.envMap||C.environment,Pe),C.envMapRotation=C.environment!==null&&a.envMap===null?g.environmentRotation:a.envMapRotation,Me===void 0&&(a.addEventListener("dispose",He),Me=new Map,C.programs=Me,C.programVariants=new Map);let Ne=Me.get(pe);if(Ne!==void 0){if(C.currentProgram===Ne&&C.lightsStateVersion===_e)return Wi(a,se),Ne}else se.uniforms=X.getUniforms(a),z!==null&&a.isNodeMaterial&&z.build(a,D,se),a.onBeforeCompile(se,I),Ne=X.acquireProgram(se,pe),Me.set(pe,Ne),C.uniforms=se.uniforms;const ge=C.uniforms;return(!a.isShaderMaterial&&!a.isRawShaderMaterial||a.clipping===!0)&&(ge.clippingPlanes=H.uniform),Wi(a,se),C.needsLights=Es(a),C.lightsStateVersion=_e,C.needsLights&&(ge.ambientLightColor.value=w.state.ambient,ge.lightProbe.value=w.state.probe,ge.sunLights.value=w.state.sun,ge.sunLightShadows.value=w.state.sunShadow,ge.directionalLights.value=w.state.directional,ge.directionalLightShadows.value=w.state.directionalShadow,ge.spotLights.value=w.state.spot,ge.spotLightShadows.value=w.state.spotShadow,ge.rectAreaLights.value=w.state.rectArea,ge.ltc_1.value=w.state.rectAreaLTC1,ge.ltc_2.value=w.state.rectAreaLTC2,ge.pointLights.value=w.state.point,ge.pointLightShadows.value=w.state.pointShadow,ge.hemisphereLights.value=w.state.hemi,ge.sunShadowMatrix.value=w.state.sunShadowMatrix,ge.sunShadowCascade.value=w.state.sunShadowCascade,ge.directionalShadowMatrix.value=w.state.directionalShadowMatrix,ge.spotLightMatrix.value=w.state.spotLightMatrix,ge.spotLightMap.value=w.state.spotLightMap,ge.pointShadowMatrix.value=w.state.pointShadowMatrix),C.numLightProbeGrids=Vi(M.state.lightProbeGridArray),C.currentProgram=Ne,C.uniformsList=null,Ne}function _s(a,g,D,C,w){const fe=Te.get(a),_e=fe.currentProgram.id+","+C+","+w;let se=fe.programVariants.get(_e);return se===void 0?(se=hn(a,g,D),fe.programVariants.set(_e,se)):(fe.currentProgram=se,fe.uniformsList=null,fe.outputColorSpace=C,fe.toneMapping=w),se}function ki(a){if(a.uniformsList===null){const g=a.currentProgram.getUniforms();a.uniformsList=Hn.seqWithValue(g.seq,a.uniforms)}return a.uniformsList}function Wi(a,g){const D=Te.get(a);D.outputColorSpace=g.outputColorSpace,D.batching=g.batching,D.batchingColor=g.batchingColor,D.instancing=g.instancing,D.instancingColor=g.instancingColor,D.instancingMorph=g.instancingMorph,D.skinning=g.skinning,D.morphTargets=g.morphTargets,D.morphNormals=g.morphNormals,D.morphColors=g.morphColors,D.morphTargetsCount=g.morphTargetsCount,D.numClippingPlanes=g.numClippingPlanes,D.numIntersection=g.numClipIntersection,D.vertexAlphas=g.vertexAlphas,D.vertexTangents=g.vertexTangents,D.toneMapping=g.toneMapping}function gs(a,g,D,C,w){g.isScene!==!0&&(g=Tt),Ce.resetTextureUnits();const fe=g.fog,_e=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?g.environment:null,se=le===null?I.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:et.workingColorSpace,pe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,Me=d.get(C.envMap||_e,pe),Pe=C.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,Ne=!!D.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),ge=!!D.morphAttributes.position,Fe=!!D.morphAttributes.normal,tt=!!D.morphAttributes.color;let ze=Ht;C.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ze=I.toneMapping);const Xe=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,dt=Xe!==void 0?Xe.length:0,ve=Te.get(C),ht=M.state.lights;if(it===!0&&(gt===!0||a!==j)){const je=a===j&&C.id===K;H.setState(C,a,je)}let Ge=!1,Yt=!1;C.version===ve.__version?ve.needsLights&&ve.lightsStateVersion!==ht.state.version||w.isBatchedMesh&&ve.batching===!1||!w.isBatchedMesh&&ve.batching===!0||w.isBatchedMesh&&ve.batchingColor===!0&&w._colorsTexture===null||w.isBatchedMesh&&ve.batchingColor===!1&&w._colorsTexture!==null||w.isInstancedMesh&&ve.instancing===!1||!w.isInstancedMesh&&ve.instancing===!0||w.isSkinnedMesh&&ve.skinning===!1||!w.isSkinnedMesh&&ve.skinning===!0||w.isInstancedMesh&&ve.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&ve.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&ve.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&ve.instancingMorph===!1&&w.morphTexture!==null||ve.envMap!==Me||C.fog===!0&&ve.fog!==fe||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==H.numPlanes||ve.numIntersection!==H.numIntersection)||ve.vertexAlphas!==Pe||ve.vertexTangents!==Ne||ve.morphTargets!==ge||ve.morphNormals!==Fe||ve.morphColors!==tt||ve.morphTargetsCount!==dt||ve.numLightProbeGrids!==Vi(M.state.lightProbeGridArray)?Ge=!0:(ve.outputColorSpace!==se||ve.toneMapping!==ze)&&(Yt=!0):(Ge=!0,ve.__version=C.version);let pt=ve.currentProgram;(Ge===!0||Yt===!0)&&(pt=Yt===!0?_s(C,g,w,se,ze):hn(C,g,w),z&&C.isNodeMaterial&&z.onUpdateProgram(C,pt,ve));let yn=!1,Wt=!1,$t=!1;const Be=pt.getUniforms(),ct=ve.uniforms;if(ue.useProgram(pt.program)&&(yn=!0,Wt=!0,$t=!0),C.id!==K&&(K=C.id,Wt=!0),yn||j!==a){ue.buffers.depth.getReversed()&&a.reversedDepth!==!0&&(a._reversedDepth=!0,a.updateProjectionMatrix()),Be.setValue(T,"projectionMatrix",a.projectionMatrix),Be.setValue(T,"viewMatrix",a.matrixWorldInverse);const ut=Be.map.cameraPosition;ut!==void 0&&ut.setValue(T,wt.setFromMatrixPosition(a.matrixWorld)),$e.logarithmicDepthBuffer&&Be.setValue(T,"logDepthBufFC",2/(Math.log(a.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&Be.setValue(T,"isOrthographic",a.isOrthographicCamera===!0),j!==a&&(j=a,Wt=!0,$t=!0)}if(ve.needsLights&&(ht.state.sunShadowMap.length>0&&Be.setValue(T,"sunShadowMap",ht.state.sunShadowMap,Ce),ht.state.directionalShadowMap.length>0&&Be.setValue(T,"directionalShadowMap",ht.state.directionalShadowMap,Ce),ht.state.spotShadowMap.length>0&&Be.setValue(T,"spotShadowMap",ht.state.spotShadowMap,Ce),ht.state.pointShadowMap.length>0&&Be.setValue(T,"pointShadowMap",ht.state.pointShadowMap,Ce)),w.isSkinnedMesh){Be.setOptional(T,w,"bindMatrix"),Be.setOptional(T,w,"bindMatrixInverse");const je=w.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Be.setValue(T,"boneTexture",je.boneTexture,Ce))}w.isBatchedMesh&&(Be.setOptional(T,w,"batchingTexture"),Be.setValue(T,"batchingTexture",w._matricesTexture,Ce),Be.setOptional(T,w,"batchingIdTexture"),Be.setValue(T,"batchingIdTexture",w._indirectTexture,Ce),Be.setOptional(T,w,"batchingColorTexture"),w._colorsTexture!==null&&Be.setValue(T,"batchingColorTexture",w._colorsTexture,Ce));const Pt=D.morphAttributes;if((Pt.position!==void 0||Pt.normal!==void 0||Pt.color!==void 0)&&k.update(w,D,pt),(Wt||ve.receiveShadow!==w.receiveShadow)&&(ve.receiveShadow=w.receiveShadow,Be.setValue(T,"receiveShadow",w.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&g.environment!==null&&(ct.envMapIntensity.value=g.environmentIntensity),ct.dfgLUT!==void 0&&(ct.dfgLUT.value=Gd()),Wt){if(Be.setValue(T,"toneMappingExposure",I.toneMappingExposure),ve.needsLights&&vs(ct,$t),fe&&C.fog===!0&&te.refreshFogUniforms(ct,fe),te.refreshMaterialUniforms(ct,C,me,Re,M.state.transmissionRenderTarget[a.id]),ve.needsLights&&ve.numLightProbeGrids>0){const je=S;let ut=0;for(const Ot of M.state.lightProbeGridArray)Ot.texture!==null&&(je.textures[ut]=Ot.texture,je.min[ut]=Ot.boundingBox.min,je.max[ut]=Ot.boundingBox.max,je.resolution[ut]=Ot.resolution,ut++);for(const Ot in je)je[Ot].length=ut;ct.probesSH.value=je.textures,ct.probesMin.value=je.min,ct.probesMax.value=je.max,ct.probesResolution.value=je.resolution}Hn.upload(T,ki(ve),ct,Ce)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(Hn.upload(T,ki(ve),ct,Ce),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&Be.setValue(T,"center",w.center),Be.setValue(T,"modelViewMatrix",w.modelViewMatrix),Be.setValue(T,"normalMatrix",w.normalMatrix),Be.setValue(T,"modelMatrix",w.matrixWorld),C.uniformsGroups!==void 0){const je=C.uniformsGroups;for(let ut=0,Ot=je.length;ut<Ot;ut++){const zi=je[ut];Se.update(zi,pt),Se.bind(zi,pt)}}return pt}function vs(a,g){a.ambientLightColor.needsUpdate=g,a.lightProbe.needsUpdate=g,a.sunLights.needsUpdate=g,a.sunLightShadows.needsUpdate=g,a.directionalLights.needsUpdate=g,a.directionalLightShadows.needsUpdate=g,a.pointLights.needsUpdate=g,a.pointLightShadows.needsUpdate=g,a.spotLights.needsUpdate=g,a.spotLightShadows.needsUpdate=g,a.rectAreaLights.needsUpdate=g,a.hemisphereLights.needsUpdate=g}function Es(a){return a.isMeshLambertMaterial||a.isMeshToonMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isShadowMaterial||a.isShaderMaterial&&a.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(a,g,D){const C=Te.get(a);C.__autoAllocateDepthBuffer=a.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),Te.get(a.texture).__webglTexture=g,Te.get(a.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:D,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(a,g){const D=Te.get(a);D.__webglFramebuffer=g,D.__useDefaultFramebuffer=g===void 0},this.setRenderTarget=function(a,g=0,D=0){le=a,Y=g,V=D;let C=null,w=!1,fe=!1;if(a){const se=Te.get(a);if(se.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(T.FRAMEBUFFER,se.__webglFramebuffer),ie.copy(a.viewport),Ae.copy(a.scissor),Ie=a.scissorTest,ue.viewport(ie),ue.scissor(Ae),ue.setScissorTest(Ie),K=-1;return}else if(se.__webglFramebuffer===void 0)Ce.setupRenderTarget(a);else if(se.__hasExternalTextures)Ce.rebindTextures(a,Te.get(a.texture).__webglTexture,Te.get(a.depthTexture).__webglTexture);else if(a.depthBuffer){const Pe=a.depthTexture;if(se.__boundDepthTexture!==Pe){if(Pe!==null&&Te.has(Pe)&&(a.width!==Pe.image.width||a.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(a)}}const pe=a.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(fe=!0);const Me=Te.get(a).__webglFramebuffer;a.isWebGLCubeRenderTarget?(Array.isArray(Me[g])?C=Me[g][D]:C=Me[g],w=!0):a.samples>0&&Ce.useMultisampledRTT(a)===!1?C=Te.get(a).__webglMultisampledFramebuffer:Array.isArray(Me)?C=Me[D]:C=Me,ie.copy(a.viewport),Ae.copy(a.scissor),Ie=a.scissorTest}else ie.copy(be).multiplyScalar(me).floor(),Ae.copy(qe).multiplyScalar(me).floor(),Ie=We;if(D!==0&&(C=$),ue.bindFramebuffer(T.FRAMEBUFFER,C)&&ue.drawBuffers(a,C),ue.viewport(ie),ue.scissor(Ae),ue.setScissorTest(Ie),w){const se=Te.get(a.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+g,se.__webglTexture,D)}else if(fe){const se=g;for(let pe=0;pe<a.textures.length;pe++){const Me=Te.get(a.textures[pe]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+pe,Me.__webglTexture,D,se)}}else if(a!==null&&D!==0){const se=Te.get(a.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,se.__webglTexture,D)}K=-1};function Xi(a){const g=Te.get(a);return(g.__readFormat!==a.format||g.__readType!==a.type)&&(g.__readFormat=a.format,g.__readType=a.type,g.__formatReadable=$e.textureFormatReadable(a.format),g.__typeReadable=$e.textureTypeReadable(a.type)),g}this.readRenderTargetPixels=function(a,g,D,C,w,fe,_e,se=0){if(!(a&&a.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Te.get(a).__webglFramebuffer;if(a.isWebGLCubeRenderTarget&&_e!==void 0&&(pe=pe[_e],Array.isArray(pe)&&(pe=pe[0])),pe){ue.bindFramebuffer(T.FRAMEBUFFER,pe);try{const Me=a.textures[se],Pe=Me.format,Ne=Me.type;a.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+se);const ge=Xi(Me);if(ge.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}g>=0&&g<=a.width-C&&D>=0&&D<=a.height-w&&T.readPixels(g,D,C,w,ee.convert(Pe),ee.convert(Ne),fe)}finally{const Me=le!==null?Te.get(le).__webglFramebuffer:null;ue.bindFramebuffer(T.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(a,g,D,C,w,fe,_e,se=0){if(!(a&&a.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Te.get(a).__webglFramebuffer;if(a.isWebGLCubeRenderTarget&&_e!==void 0&&(pe=pe[_e],Array.isArray(pe)&&(pe=pe[0])),pe)if(g>=0&&g<=a.width-C&&D>=0&&D<=a.height-w){ue.bindFramebuffer(T.FRAMEBUFFER,pe);const Me=a.textures[se],Pe=Me.format,Ne=Me.type;a.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+se);const ge=Xi(Me);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Fe=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Fe),T.bufferData(T.PIXEL_PACK_BUFFER,fe.byteLength,T.STREAM_READ),T.readPixels(g,D,C,w,ee.convert(Pe),ee.convert(Ne),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null);const tt=le!==null?Te.get(le).__webglFramebuffer:null;ue.bindFramebuffer(T.FRAMEBUFFER,tt);const ze=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await As(T,ze,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Fe),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,fe),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(Fe),T.deleteSync(ze),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(a,g=null,D=0){const C=Math.pow(2,-D),w=Math.floor(a.image.width*C),fe=Math.floor(a.image.height*C),_e=g!==null?g.x:0,se=g!==null?g.y:0;Ce.setTexture2D(a,0),T.copyTexSubImage2D(T.TEXTURE_2D,D,0,0,_e,se,w,fe),ue.unbindTexture()},this.copyTextureToTexture=function(a,g,D=null,C=null,w=0,fe=0){let _e,se,pe,Me,Pe,Ne,ge,Fe,tt;const ze=a.isCompressedTexture?a.mipmaps[fe]:a.image;if(D!==null)_e=D.max.x-D.min.x,se=D.max.y-D.min.y,pe=D.isBox3?D.max.z-D.min.z:1,Me=D.min.x,Pe=D.min.y,Ne=D.isBox3?D.min.z:0;else{const Be=Math.pow(2,-w);_e=Math.floor(ze.width*Be),se=Math.floor(ze.height*Be),a.isDataArrayTexture?pe=ze.depth:a.isData3DTexture?pe=Math.floor(ze.depth*Be):pe=1,Me=0,Pe=0,Ne=0}C!==null?(ge=C.x,Fe=C.y,tt=C.z):(ge=0,Fe=0,tt=0);const Xe=ee.convert(g.format),dt=ee.convert(g.type);let ve;g.isData3DTexture?(Ce.setTexture3D(g,0),ve=T.TEXTURE_3D):g.isDataArrayTexture||g.isCompressedArrayTexture?(Ce.setTexture2DArray(g,0),ve=T.TEXTURE_2D_ARRAY):(Ce.setTexture2D(g,0),ve=T.TEXTURE_2D),ue.activeTexture(T.TEXTURE0),ue.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,g.flipY),ue.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),ue.pixelStorei(T.UNPACK_ALIGNMENT,g.unpackAlignment);const ht=ue.getParameter(T.UNPACK_ROW_LENGTH),Ge=ue.getParameter(T.UNPACK_IMAGE_HEIGHT),Yt=ue.getParameter(T.UNPACK_SKIP_PIXELS),pt=ue.getParameter(T.UNPACK_SKIP_ROWS),yn=ue.getParameter(T.UNPACK_SKIP_IMAGES);ue.pixelStorei(T.UNPACK_ROW_LENGTH,ze.width),ue.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ze.height),ue.pixelStorei(T.UNPACK_SKIP_PIXELS,Me),ue.pixelStorei(T.UNPACK_SKIP_ROWS,Pe),ue.pixelStorei(T.UNPACK_SKIP_IMAGES,Ne);const Wt=a.isDataArrayTexture||a.isData3DTexture,$t=g.isDataArrayTexture||g.isData3DTexture;if(a.isDepthTexture){const Be=Te.get(a),ct=Te.get(g),Pt=Te.get(Be.__renderTarget),je=Te.get(ct.__renderTarget);ue.bindFramebuffer(T.READ_FRAMEBUFFER,Pt.__webglFramebuffer),ue.bindFramebuffer(T.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let ut=0;ut<pe;ut++)Wt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Te.get(a).__webglTexture,w,Ne+ut),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Te.get(g).__webglTexture,fe,tt+ut)),T.blitFramebuffer(Me,Pe,Me+_e,Pe+se,ge,Fe,ge+_e,Fe+se,T.DEPTH_BUFFER_BIT,T.NEAREST);ue.bindFramebuffer(T.READ_FRAMEBUFFER,null),ue.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(w!==0||a.isRenderTargetTexture||Te.has(a)){const Be=Te.get(a),ct=Te.get(g);ue.bindFramebuffer(T.READ_FRAMEBUFFER,A),ue.bindFramebuffer(T.DRAW_FRAMEBUFFER,Q);for(let Pt=0;Pt<pe;Pt++)Wt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Be.__webglTexture,w,Ne+Pt):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Be.__webglTexture,w),$t?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ct.__webglTexture,fe,tt+Pt):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,ct.__webglTexture,fe),w!==0?T.blitFramebuffer(Me,Pe,Me+_e,Pe+se,ge,Fe,ge+_e,Fe+se,T.COLOR_BUFFER_BIT,T.NEAREST):$t?T.copyTexSubImage3D(ve,fe,ge,Fe,tt+Pt,Me,Pe,_e,se):T.copyTexSubImage2D(ve,fe,ge,Fe,Me,Pe,_e,se);ue.bindFramebuffer(T.READ_FRAMEBUFFER,null),ue.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else $t?a.isDataTexture||a.isData3DTexture?T.texSubImage3D(ve,fe,ge,Fe,tt,_e,se,pe,Xe,dt,ze.data):g.isCompressedArrayTexture?T.compressedTexSubImage3D(ve,fe,ge,Fe,tt,_e,se,pe,Xe,ze.data):T.texSubImage3D(ve,fe,ge,Fe,tt,_e,se,pe,Xe,dt,ze):a.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,fe,ge,Fe,_e,se,Xe,dt,ze.data):a.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,fe,ge,Fe,ze.width,ze.height,Xe,ze.data):T.texSubImage2D(T.TEXTURE_2D,fe,ge,Fe,_e,se,Xe,dt,ze);ue.pixelStorei(T.UNPACK_ROW_LENGTH,ht),ue.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ge),ue.pixelStorei(T.UNPACK_SKIP_PIXELS,Yt),ue.pixelStorei(T.UNPACK_SKIP_ROWS,pt),ue.pixelStorei(T.UNPACK_SKIP_IMAGES,yn),fe===0&&g.generateMipmaps===!0&&g.mipmapsAutoUpdate===!0&&T.generateMipmap(ve),ue.unbindTexture()},this.initRenderTarget=function(a){Te.get(a).__webglFramebuffer===void 0&&Ce.setupRenderTarget(a)},this.initTexture=function(a){a.isCubeTexture?Ce.setTextureCube(a,0):a.isData3DTexture?Ce.setTexture3D(a,0):a.isDataArrayTexture||a.isCompressedArrayTexture?Ce.setTexture2DArray(a,0):Ce.setTexture2D(a,0),ue.unbindTexture()},this.resetState=function(){Y=0,V=0,le=null,ue.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(n),t.unpackColorSpace=et._getUnpackColorSpace()}}var ua,la;const Vd=((la=(ua=globalThis.matchMedia)==null?void 0:ua.call(globalThis,"(pointer: coarse) and (hover: none)"))==null?void 0:la.matches)===!0;function ja(e=navigator,n=Vd){return es||n||e.hardwareConcurrency<=4||e.deviceMemory<=4}function kd(e){return/SwiftShader|llvmpipe|Microsoft Basic Render|Intel.*(?:UHD|HD Graphics|Iris)|AMD Radeon\(TM\) Graphics/i.test(e)}let es=!1;function Wd(e){const n=e.getExtension("WEBGL_debug_renderer_info");es=!!n&&kd(e.getParameter(n.UNMASKED_RENDERER_WEBGL))}var ca;const mp=((ca=globalThis.navigator)==null?void 0:ca.vendor)==="Apple Computer, Inc.",Mi=864e5,Sn=(e,n,t)=>{const i=Math.min(1,Math.max(0,(t-e)/(n-e)));return i*i*(3-2*i)};function Xd(e){const n=new Date(e).getUTCFullYear(),t=(e-Date.UTC(n,0))/Mi,i=t>200?t-(Date.UTC(n+1,0)-Date.UTC(n,0))/Mi:t;return Sn(-30,28,i)*(1-Sn(84,108,i))}function ts(e){const n=(e-Date.UTC(new Date(e).getUTCFullYear(),0))/Mi;return[Sn(124,148,n)*(1-Sn(272,306,n)),n>200?Sn(250,282,n):0]}const li={value:1};let ns=1,Si;function is(){const e=li.value,n=Number.isFinite(Si)?Math.min(1,Math.max(0,Si/5)):0;return li.value=ns*(1-.7*n),Math.abs(li.value-e)>.01}function rs(e){ns=e?Xd(e):1,is()}function _p(e){return Si=e,is()}const Fn=[{at:-12,away:[.105,.16,.265],glow:[.18,.175,.25],zenith:[.018,.035,.092],sun:[0,0,0],ambient:[.17,.24,.42],photo:0,veil:0},{at:-8.5,away:[.135,.205,.385],glow:[.52,.335,.33],zenith:[.036,.088,.255],sun:[0,0,0],ambient:[.23,.32,.54],photo:0,veil:0},{at:-5.5,away:[.25,.325,.53],glow:[.92,.57,.345],zenith:[.085,.18,.41],sun:[0,0,0],ambient:[.35,.445,.7],photo:0,veil:.04},{at:-3,away:[.37,.395,.585],glow:[.97,.57,.33],zenith:[.125,.235,.475],sun:[0,0,0],ambient:[.47,.545,.78],photo:0,veil:.15},{at:-.8,away:[.49,.46,.61],glow:[.98,.55,.3],zenith:[.18,.27,.49],sun:[.1,.035,.01],ambient:[.58,.63,.82],photo:0,veil:.42},{at:1.5,away:[.62,.58,.69],glow:[1,.66,.37],zenith:[.23,.335,.56],sun:[1.73,.96,.43],ambient:[.66,.71,.87],photo:0,veil:.85},{at:6,away:[.65,.745,.85],glow:[1,.85,.67],zenith:[.2,.41,.69],sun:[1.85,1.32,.78],ambient:[.79,.83,.95],photo:.3,veil:.45},{at:14,away:[.66,.76,.85],glow:[.95,.87,.74],zenith:[.21,.44,.7],sun:[1.35,1.13,.86],ambient:[.92,.94,.99],photo:.6,veil:.15},{at:32,away:[.64,.77,.87],glow:[.86,.88,.87],zenith:[.176,.451,.722],sun:[1,1,1],ambient:[1,1,1],photo:1,veil:0}],zd=(e,n,t)=>Array.isArray(e)?e.map((i,o)=>i+(n[o]-i)*t):e+(n-e)*t,wi=(e,n,t)=>{const i=Math.min(1,Math.max(0,(t-e)/(n-e)));return i*i*(3-2*i)};function yi(e){let n=1;for(;n<Fn.length-1&&e>Fn[n].at;)n++;const t=Fn[n-1],i=Fn[n],o=Math.min(1,Math.max(0,(e-t.at)/(i.at-t.at))),s={};for(const u of Object.keys(t))u!=="at"&&(s[u]=zd(t[u],i[u],o));return s}const Ii=e=>wi(-11,-5.5,e),Di=e=>1-wi(-5.5,-.4,e),Kd=e=>1-wi(-13,-5,e),as={value:!1},ss=[.72,1,.54],qd=Math.hypot(...ss),qn=Object.freeze(ss.map(e=>e/qd)),xn=Object.freeze([-.79,.56,.25].map((e,n,t)=>e/Math.hypot(...t))),Yd="vec3(.53517,.743294,.401379)",gn=yi(90),Ct=e=>({value:new Float32Array(e)}),nt={dayMix:{value:0},lampMix:{value:1},sunRay:Ct(qn),sunSide:Ct([.8,.6]),sunLight:Ct(gn.sun),skyLight:Ct(gn.ambient),skyAway:Ct(gn.away),skyGlow:Ct(gn.glow),skyZenith:Ct(gn.zenith),skyParams:Ct([1,0,1,0]),weatherAir:Ct([0,0])},Pn={moonRay:Ct([0,-1,0]),starFrame:Ct([1,0,0,0,1,0,0,0,1])},os=Ct([1,0]);let Yn=0;const an={mix:0,lamps:1,elevation:90,ray:[...qn]},gp=()=>Yn,fs=()=>{Yn++},$d=()=>nt.lampMix.value>0,us=()=>$d()&&nt.dayMix.value>0;function vp(e,n,t=us()){for(let i=e;;i=Math.min(n,i+12e4)){const o=Ui(Pi(i));if((Di(o)>0&&Ii(o)>0)!==t)return!0;if(i>=n)return!1}}const Ep=()=>nt.skyParams.value[2]===1;let xi,en,ta=0;function Mp(e,n,t){en=t;const i=nt.weatherAir.value;if(Math.abs(e-i[0])<.004&&e&&e!==1&&n===i[1])return;const o=e!==i[0];i[0]=e,i[1]=n,!(!o||!xi)&&($n(...xi),Math.abs(e-ta)>.05&&(ta=e,Yn++))}function $n(e,n,t,i,o,s){xi=[e,n,t,i,o,s];const u=yi(n),p=nt.weatherAir.value[0];p&&(en==null||en(u,p),o=Math.min(.99,o),s*=1-p),nt.sunRay.value.set(e);const b=Math.hypot(e[0],e[2])||1;nt.sunSide.value.set([e[0]/b,e[2]/b]),nt.sunLight.value.set(u.sun),nt.skyLight.value.set(u.ambient),nt.skyAway.value.set(u.away),nt.skyGlow.value.set(u.glow),nt.skyZenith.value.set(u.zenith),nt.skyParams.value.set([u.photo,u.veil,o,s]),nt.dayMix.value=t,nt.lampMix.value=i,as.value=t>.5;const x=e.reduce((O,P,_)=>O+P*an.ray[_],0);return Math.abs(t-an.mix)<.012&&Math.abs(n-an.elevation)<.12&&x>.999995&&t===0==(an.mix===0)&&i===0==(an.lamps===0)?!1:(Object.assign(an,{mix:t,lamps:i,elevation:n,ray:e}),Yn++,!0)}function Sp(){const e=yi(90),n=nt.weatherAir.value[0];return n&&(en==null||en(e,n)),{ray:new Float32Array(xn),sun:new Float32Array(e.sun),air:new Float32Array(e.ambient)}}function xp(e,n){return os.value.set(n?ts(n):[1,0]),rs(n),Pn.moonRay.value.set([0,-1,0]),$n([...e?xn:qn],90,e?1:0,e?0:1,e?0:1,0)}function Tp(e){const[n,t,i]=nt.sunRay.value,o=.7,s=v=>v*180/Math.PI,u=Math.atan2(xn[2],xn[0]),p=s(Math.asin(xn[1])),b=nt.dayMix.value?s(Math.asin(t)):-13,x=nt.dayMix.value?Math.atan2(i,n):u-o,O=e?p:-13,P=e?u:x+o,_=e?Math.atan2(Math.sin(P-x),Math.cos(P-x)):P-x;return Pn.moonRay.value.set([0,-1,0]),v=>{const R=b+(O-b)*v,F=R*Math.PI/180,c=x+_*v,l=[Math.cos(F)*Math.cos(c),Math.sin(F),Math.cos(F)*Math.sin(c)];return $n(l,e&&v>=1?90:R,Ii(R),Di(R),0,0)}}function Ap(e){os.value.set(ts(e)),rs(e);const n=Pi(e),t=Ui(n);Pn.moonRay.value.set(zo(e).direction),Pn.starFrame.value.set(Ko(e));const i=n.reduce((s,u,p)=>s+u*qn[p],0),o=Math.min(.99,Math.max(0,(i-.95)/.05));return $n(n,t,Ii(t),Di(t),o,Kd(t))}const tn={value:0};let Gt,na;const Rp=()=>na??(na=Wo(()=>import("./snow-cover-DdEvn4mm.js"),__vite__mapDeps([0,1,2,3])).then(e=>{Gt=e,fs()}).catch(e=>{throw na=void 0,e})),Zd=()=>tn.value>0&&!!Gt;let Un=0,ia=0,ci=0;const bp=e=>Number.isFinite(e)&&e>0?Math.min(1,.25+.75*e/12):0;function Cp(e,n=!1){Un=e,n&&ls(e)}const Pp=()=>Un!==tn.value;function ls(e){tn.value=e,(Math.abs(e-ci)>.03||e!==ci&&e===Un)&&(ci=e,fs())}function Up(e,n,t,i){Gt&&n&&Gt.furnish(n,t.position,tn.value,i);const o=Math.min(100,Math.max(0,e-ia))/1e3;ia=e;const s=Un-tn.value;if(!s)return;const u=o/(s>0?8:3);ls(Math.abs(s)<=u?Un:tn.value+Math.sign(s)*u)}const di=12,Qd=5,On=4,Lp=2048,wp=[2048,4096,8192],pi=512,Jd={cityShade:{value:null},cityGlow:{value:null},cityFrame:{value:new mt(0,0,0,0)}},jd=`
uniform sampler2D cityShade,cityGlow;
uniform vec4 cityFrame;
float cityEdge(vec2 uv){
vec2 e=abs(uv-.5);
return cityFrame.w>0.?1.-smoothstep(.42,.495,max(e.x,e.y)):0.;
}

float treeSun=1.;

float citySun(vec3 p,vec3 n,float outside){
treeSun=1.;

vec2 uv=(p.xz-cityFrame.xy)*cityFrame.w+n.xz*max(1.2*cityFrame.w,${.6/2048});
float inside=cityEdge(uv);
if(inside<=0.)return outside;
vec4 shade=textureLod(cityShade,uv,0.);
if(shade.g>.01){
float off=abs(p.y*shade.g-shade.b)/(shade.a+.5*shade.g);

float spots=sin(p.y*2.1+2.4*sin(dot(p.xz,vec2(.83,.61))))*sin(p.y*.9-dot(p.xz,vec2(1.13,-1.37)));
treeSun=exp(-shade.g*inside*(1.+.6*spots)*(1.-smoothstep(.55,1.3,off)));
}
return mix(outside,smoothstep(-1.3,-.1,p.y+n.y-shade.r),inside);
}
vec4 cityLevel(vec2 uv,float level){
vec2 at=vec2(mod(level,${On}.),floor(level/${On}.));
return textureLod(cityGlow,(at+uv)/vec2(${On}.,${di/On}.),0.);
}


vec4 cityLight(vec3 p,vec3 n){
vec2 uv=(p.xz-cityFrame.xy)*cityFrame.w+n.xz*max(2.6*cityFrame.w,${.65/pi*.5});
float inside=cityEdge(uv);

vec4 far=vec4(.10,.095,.085,mix(.80,.97,max(0.,n.y)));
if(inside<=0.)return cityFrame.w>0.?far:vec4(0.,0.,0.,1.);
uv=clamp(uv,vec2(${1/pi}),vec2(${1-1/pi}));

float up=smoothstep(.3,.8,n.y);
float level=clamp((p.y-cityFrame.z)/${Qd}.+up*.9,0.,${di-1}.);
float low=min(floor(level),${di-2}.);
vec4 near=mix(cityLevel(uv,low),cityLevel(uv,low+1.),level-low);
float open=min(1.05,near.a/mix(.52,.96,max(0.,n.y)));

return mix(far,vec4(near.rgb*mix(1.,.3,up),open),inside);
}
`,ep=e=>{var n;return(n=globalThis.location)==null?void 0:n.search.includes("no-"+e)},tp={value:1},np={daylight:as,...nt,...Pn,...Jd,snowCover:tn,detailScale:tp},ip=`
uniform float dayMix,lampMix;
uniform vec3 sunRay,sunLight,skyLight,skyAway,skyGlow,skyZenith,moonRay;
uniform vec4 skyParams;
uniform vec2 sunSide,weatherAir;
uniform mat3 starFrame;

float sunHit=.3,sunUsed=.3;

float selfLit=0.;
#define sunVector (daylight?sunRay:${Yd})



vec3 shown(vec3 c){
 ${ep("tone")?"return c;":""}
if(daylight){


c*=max(.90,1.07-.015*dot(skyLight,vec3(.333))/max(.01,dot(c,vec3(.3,.59,.11))));
float peak=max(c.r,max(c.g,c.b)),over=max(peak-.7,0.),top=peak-over+over/(1.+over*2.5);
return mix(c*(top/peak),vec3(top),.22*smoothstep(.1,1.2,over));
}
c=max(vec3(.008),c*vec3(1.065,1.072,1.14)-vec3(.013,.011,.008));


c.g+=.62*min(max(0.,.5*(c.r+c.b)-c.g),.096*(c.r+c.g+c.b));
vec3 over=max(c-.78,0.);
return c-over+over/(1.+over*4.4);
}



const float longThrow=4.;
vec2 sunThrow(){
if(dayMix<=0.)return vec2(1e-4,0.);
vec2 d=-sunRay.xz/max(.04,sunRay.y);
return d*min(1.,longThrow/length(d));
}
float sunThrown(){return min(1.,longThrow*max(.04,sunRay.y)/length(sunRay.xz));}
`,rp={vertex:`uniform vec4 cityFrame;
vec3 facingOf(vec3 eye){return vec3(0.);}
float treeSun=1.;
float citySun(vec3 p,vec3 n,float outside){return outside;}
vec4 cityLight(vec3 p,vec3 n){return vec4(0.,0.,0.,1.);}
`,fragment:`vec3 facingOf(vec3 eye){
vec3 n=cross(dFdx(eye),dFdy(eye));
return n*(dot(n,eye)<0.?-1.:1.)/max(1e-9,length(n));
}
${jd}
uniform float detailScale;
#define dFdx(x) (detailScale*dFdx(x))
#define dFdy(x) (detailScale*dFdy(x))
#define fwidth(x) (detailScale*fwidth(x))
`},ap="sunHit=sunUsed=.3;selfLit=0.;",ra=/\bvoid\s+main\s*\(\s*(?:void)?\s*\)/g,Ti=/\b(?:daylight|sunVector|dayMix|lampMix|sunRay|skyLight|sunLight|skyParams|sunSide|starFrame|moonRay|sunThrow|sunThrown)\b/;function sp(e){const n=[],t=e.replace(/\/\/[^\n]*/g,"");for(const[,i,o]of t.matchAll(new RegExp("(?<=^|[;}\\n])\\s*varying\\s+(float|vec[234])\\s+([^;]+);","g")))for(const s of o.split(","))n.push({type:i,name:s.trim()});return n}function op(e,n,t=!1,i=""){if(!Ti.test(e))return e;const o=e.replace(/uniform\s+bool\s+daylight\s*;|const\s+bool\s+daylight\s*=\s*true\s*;/g,"").replace(/uniform\s+bool\s+daylight\s*,/g,"uniform bool "),s=ip+rp[n]+i;if(!t||n==="vertex"&&!/\b(?:daylight|sunVector)\b/.test(e))return"uniform bool daylight;"+s+o;const u=e.match(ra);if((u==null?void 0:u.length)!==1)throw Error("Expected one shader entry point");const p=n==="fragment"?[{type:"vec4",name:"gl_FragColor"}]:sp(e),b=p.map(({type:P},_)=>`${P} sum${_}=${P}(0.);`).join(""),x=n==="fragment"?`if(daylight)sum0=gl_FragColor;else{
vec4 lamps=gl_FragColor;

float power=mix(lampMix,sqrt(lampMix),smoothstep(.45,.85,max(lamps.r,lamps.g)));
float gain=dot(power*lamps.rgb-sum0.rgb,vec3(.3,.6,.1));
vec3 dusk=mix(max(sum0.rgb,power*lamps.rgb),lamps.rgb,power*smoothstep(-.04,.10,gain));


dusk.g+=.62*min(1.,5.*power*max(0.,lamps.r-lamps.b))*min(max(0.,.5*(dusk.r+dusk.b)-dusk.g),.096*(dusk.r+dusk.g+dusk.b));
sum0=mix(lamps,vec4(dusk,sum0.a),dayMix);
}`:p.map(({name:P},_)=>`sum${_}+=share*${P};`).join(""),O=p.map(({name:P},_)=>`${P}=sum${_};`).join("");return`bool daylight;${s}${o.replace(ra,"void litMain()")}
void main(){
 ${b}
for(int rig=0;rig<2;rig++){
float share=rig==0?dayMix:${n==="fragment"?"lampMix":"1.-dayMix"};
if(share<=0.)continue;
daylight=rig==0;
  ${ap}
litMain();
  ${x}
}
 ${O}
}`}const aa=new Map;function sa(e,n,t,i){const o=n+t+!!i+e;let s=aa.get(o);return s===void 0&&aa.set(o,s=op(e,n,t,i)),s}let St=!1,Ft=!1;const Lt=new Map,fn=new Map;let Ai=!1;const cs=e=>!Ai&&Lt.get(e)||{dusk:St,snow:Ft},ds=e=>/\bSNOW\b/.test(e.fragmentShader)||/\bSNOW\b/.test(e.vertexShader),fp=`#define SNOW
uniform float snowCover;
`;function up(e){const{dusk:n,snow:t}=cs(this),i=t&&ds(e),o=sa(e.vertexShader,"vertex",n),s=sa(e.fragmentShader,"fragment",n,i&&Gt&&/\bsnow[A-Z]/.test(e.fragmentShader)?Gt.snowLibrary:"");if(o===e.vertexShader&&s===e.fragmentShader)return;const u=i?fp:"";e.vertexShader=u+o,e.fragmentShader=u+s,Object.assign(e.uniforms,np,i&&(Gt==null?void 0:Gt.snowUniforms))}const jt=new Map,ps=({target:e})=>{e.removeEventListener("dispose",ps),jt.delete(e),Lt.delete(e)},oa=new WeakSet;function lp(){let e=jt.has(this);!e&&!oa.has(this)&&(e=Ti.test(this.fragmentShader)||Ti.test(this.vertexShader),e||oa.add(this)),e&&!jt.has(this)&&(jt.set(this,ds(this)),this.addEventListener("dispose",ps));const{dusk:n,snow:t}=cs(this);return this.onBeforeCompile.toString()+(e&&n?"dusk":"")+(t&&jt.get(this)?"snow":"")}const un=new Set;let Tn;const yp=e=>{Tn=e,un.clear(),fn.clear(),Lt.clear()},Ip=e=>{un.add(e)},Dp=e=>un.has(e);function Np(){let e=us();const n=Zd();if(Tn&&un.size&&!un.has(e)?(Tn(e),e=St):un.add(e),cp(),St===e&&Ft===n)return;const t={dusk:St,snow:Ft},i=fn.get(JSON.stringify({dusk:e,snow:n}));for(const[o,s]of jt)if(Lt.has(o)||dp(t,o),!(St===e&&!s)){if(Tn&&i&&!i.has(o)){Lt.has(o)||Lt.set(o,t);continue}Lt.delete(o),o.needsUpdate=!0}St=e,Ft=n}let fa=-1/0;function cp(){if(!Lt.size)return;const e=fn.get(JSON.stringify({dusk:St,snow:Ft})),n=performance.now();for(const[t,i]of Lt)!(e!=null&&e.has(t))&&(i.dusk!==St||i.snow!==Ft)||(Lt.delete(t),t.needsUpdate=!0);!Lt.size||n-fa<1e3||(fa=n,Tn(St))}function dp(e,n){const t=JSON.stringify(e);fn.has(t)||fn.set(t,new WeakSet),fn.get(t).add(n)}const Fp=()=>({dusk:St,snow:Ft});function Op(e,n){const t={dusk:St,snow:Ft};({dusk:St,snow:Ft}=e),Ai=!0;try{n()}finally{({dusk:St,snow:Ft}=t),Ai=!1}}const Bp=jt;Kt.prototype.onBeforeCompile=up;Kt.prototype.customProgramCacheKey=lp;const hs=!ja(),Xn=new Hd({canvas:document.getElementById("city"),antialias:!1,depth:!hs,powerPreference:"default"});Xn.sceneSamples=hs?Math.min(4,Xn.capabilities.maxSamples):0;Wd(Xn.getContext());ja()&&(Xn.outputColorSpace=bi);export{On as A,Ep as B,ep as C,li as D,tp as E,mp as F,up as G,us as H,xp as I,Ap as J,Tp as K,yp as L,Xn as M,Rp as N,Dp as O,Vd as P,Cp as Q,Pp as R,It as S,Up as T,de as U,Np as V,Li as W,Fp as X,vp as Y,Ip as Z,Wo as _,Op as a,as as b,$d as c,Sp as d,Jd as e,Lp as f,tn as g,gp as h,ja as i,os as j,zo as k,Bp as l,dp as m,hp as n,Ui as o,Pi as p,yi as q,Ii as r,nt as s,Mp as t,_p as u,bp as v,fs as w,wp as x,Qd as y,di as z};
