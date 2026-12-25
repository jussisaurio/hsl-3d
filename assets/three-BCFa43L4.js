const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/snow-cover-C-fc0dPE.js","assets/kauppatori-Bg1SxNCW.js","assets/core-sJdwnwAa.js","assets/card-only-BB7kUKy5.js"])))=>i.map(i=>d[i]);
import{U as Nt,b as Ko,N as Vt,S as $o,C as Je,M as gn,d as qo,e as Qe,w as Ve,f as ct,l as rr,h as Yo,i as ba,W as ar,j as Ft,k as tt,m as jt,H as Wt,D as Ht,n as At,o as Ln,V as We,p as Zo,q as or,r as Qo,s as Jo,A as Sn,O as jo,t as es,u as ts,v as ns,x as is,y as rs,z as as,E as os,G as ss,I as fs,J as ls,K as us,P as cs,Q as bn,Z as Ca,T as ds,X as Ti,Y as ps,_ as si,$ as wt,a0 as Hn,a1 as hs,a2 as en,a3 as ms,a4 as _s,a5 as Pa,a6 as gs,a7 as Ua,a8 as vs,a9 as wa,aa as Ms,ab as Oe,ac as Es,ad as xs,ae as Ss,af as Yt,a as _t,B as La,ag as Ts,ah as sn,ai as Kn,aj as As,ak as dn,al as An,am as vn,an as yn,ao as Kt,ap as Dn,aq as ya,ar as fn,F as sr,as as Rs,at as bs,au as tn,av as Mn,aw as $e,ax as Cs,ay as fi,az as Ps,aA as li,aB as $t,aC as Us,aD as ws,aE as Ls,aF as cn,aG as Da,aH as Ia,aI as Na,aJ as qn,aK as Fa,aL as Oa,aM as ys,aN as Ds,aO as Is,aP as Ns,aQ as Fs,aR as Os,aS as Bs,aT as Gs,aU as fr,aV as Hs,aW as pn,aX as Ni,aY as lr,aZ as ur,a_ as cr,a$ as ks,b0 as dr,b1 as Vs,b2 as Fi,b3 as Ai,b4 as Ba,b5 as Ga,b6 as Ha,b7 as Ri,b8 as ka,b9 as Ws,ba as zs,bb as Xs,bc as Ks,bd as Va,be as $s,bf as qs,bg as Ys,bh as ui,bi as ci,bj as di,bk as pi,bl as pr,bm as hr,bn as mr,bo as _r,bp as gr,bq as vr,br as Mr,bs as Er,bt as xr,bu as bi,bv as Sr,bw as Tr,bx as Ar,by as Rr,bz as br,bA as Cr,bB as Pr,bC as Ur,bD as wr,bE as Lr,bF as yr,bG as Dr,bH as Ir,bI as Nr,bJ as Fr,bK as Or,bL as Br,bM as Gr,bN as Hr,bO as kr,bP as Ci,bQ as Vr,bR as Wa,bS as Wr,bT as za,bU as Zs,bV as Qs,bW as zr,bX as Et,L as Js,bY as Xa,bZ as Ka,b_ as $a,b$ as qa,c0 as Ya,c1 as Za,c2 as Qa,c3 as hi,c4 as mi,c5 as Oi,c6 as Yn,c7 as In,c8 as js,c9 as ef,ca as tf,cb as nf,cc as rf,cd as af,ce as of,cf as sf,cg as ff,ch as lf,ci as uf}from"./core-sJdwnwAa.js";const xt=Math.PI/180,_i=2*Math.PI,Ja=e=>(e%_i+_i)%_i,ja=Object.freeze({lat:60.1699,lon:24.9414}),Bi=e=>e/864e5-10957.5,eo=e=>(23.4393-3563e-10*e)*xt;function cf(e,n=ja.lon){return Ja((280.46061837+360.98564736629*Bi(e)+n)*xt)}function to(e,n,t){const i=Math.cos(e)*Math.cos(n),a=Math.sin(e)*Math.cos(n),s=Math.sin(n);return{ascension:Ja(Math.atan2(a*Math.cos(t)-s*Math.sin(t),i)),declination:Math.asin(a*Math.sin(t)+s*Math.cos(t))}}function Cn({ascension:e,declination:n},t,{lat:i,lon:a}=ja){const s=cf(t,a)-e,l=i*xt,h=Math.cos(n),b=Math.sin(n);return[-h*Math.sin(s),b*Math.sin(l)+h*Math.cos(l)*Math.cos(s),-(b*Math.cos(l)-h*Math.sin(l)*Math.cos(s))]}function no(e){const n=(357.529+.98560028*e)*xt;return(280.459+.98564736*e+1.915*Math.sin(n)+.02*Math.sin(2*n))*xt}function Gi(e,n){const t=Bi(e);return Cn(to(no(t),0,eo(t)),e,n)}function df(e,n){const t=Bi(e),i=(218.316+13.176396*t)*xt,a=(134.963+13.064993*t)*xt,s=(93.272+13.22935*t)*xt,l=(297.85+12.190749*t)*xt,h=(357.529+.98560028*t)*xt,b=i+xt*(6.289*Math.sin(a)+1.274*Math.sin(2*l-a)+.658*Math.sin(2*l)+.214*Math.sin(2*a)-.186*Math.sin(h)-.114*Math.sin(2*s)),T=xt*(5.128*Math.sin(s)+.281*Math.sin(a+s)+.278*Math.sin(a-s)+.173*Math.sin(2*l-s)),[B,D,M]=Cn(to(b,T,eo(t)),e,n),_=.0166*Math.hypot(B,M),R=Math.cos(Math.asin(D)-_)/Math.max(1e-6,Math.hypot(B,M)),F=Math.acos(Math.cos(b-no(t))*Math.cos(T));return{direction:[B*R,Math.sin(Math.asin(D)-_),M*R],illuminated:(1-Math.cos(F))/2}}function Hi([,e]){const n=Math.asin(Math.max(-1,Math.min(1,e)))/xt;return n<-1?n:n+1.02/Math.tan((n+10.3/(n+5.11))*xt)/60}function pf(e,n){const t=Math.PI/2;return[...Cn({ascension:0,declination:0},e,n),...Cn({ascension:t,declination:0},e,n),...Cn({ascension:0,declination:t},e,n)]}function kp(e,n,t,i=864e5){const a=b=>Hi(Gi(b,t))-n,l={};let h=a(e);for(let b=e+6e5;b<=e+i;b+=6e5){const T=a(b);if(h<0!=T<0){let B=b-6e5,D=b;for(;D-B>1e3;){const _=(B+D)/2;a(_)<0==h<0?B=_:D=_}const M=h<0?"rise":"set";l[M]??(l[M]=D)}h=T}return l}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function io(){let e=null,n=!1,t=null,i=null;function a(s,l){i=e.requestAnimationFrame(a),t(s,l)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(s){t=s},setContext:function(s){e=s}}}function hf(e){const n=new WeakMap;function t(h,b){const T=h.array,B=h.usage,D=T.byteLength,M=e.createBuffer();e.bindBuffer(b,M),e.bufferData(b,T,B),h.onUploadCallback();let _;if(T instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&T instanceof Float16Array)_=e.HALF_FLOAT;else if(T instanceof Uint16Array)h.isFloat16BufferAttribute?_=e.HALF_FLOAT:_=e.UNSIGNED_SHORT;else if(T instanceof Int16Array)_=e.SHORT;else if(T instanceof Uint32Array)_=e.UNSIGNED_INT;else if(T instanceof Int32Array)_=e.INT;else if(T instanceof Int8Array)_=e.BYTE;else if(T instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(T instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+T);return{buffer:M,type:_,bytesPerElement:T.BYTES_PER_ELEMENT,version:h.version,size:D}}function i(h,b,T){const B=b.array,D=b.updateRanges;if(e.bindBuffer(T,h),D.length===0)e.bufferSubData(T,0,B);else{D.sort((_,R)=>_.start-R.start);let M=0;for(let _=1;_<D.length;_++){const R=D[M],F=D[_];F.start<=R.start+R.count+1?R.count=Math.max(R.count,F.start+F.count-R.start):(++M,D[M]=F)}D.length=M+1;for(let _=0,R=D.length;_<R;_++){const F=D[_];e.bufferSubData(T,F.start*B.BYTES_PER_ELEMENT,B,F.start,F.count)}b.clearUpdateRanges()}b.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function s(h){h.isInterleavedBufferAttribute&&(h=h.data);const b=n.get(h);b&&(e.deleteBuffer(b.buffer),n.delete(h))}function l(h,b){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const B=n.get(h);(!B||B.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const T=n.get(h);if(T===void 0)n.set(h,t(h,b));else if(T.version<h.version){if(T.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(T.buffer,h,b),T.version=h.version}}return{get:a,remove:s,update:l}}var mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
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
#endif`,gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,Sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tf=`#ifdef USE_BATCHING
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
#endif`,Af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf="#error Unbundled Three material",Pf="#error Unbundled Three material",Uf="#error Unbundled Three material",wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bf=`#define PI 3.141592653589793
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
} // validated`,Gf=`vec3 transformedNormal = objectNormal;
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
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vf="#error Unbundled Three material",Wf="#error Unbundled Three material",zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,el=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tl="#error Unbundled Three material",nl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,il="#error Unbundled Three material",rl="#error Unbundled Three material",al="#error Unbundled Three material",ol="#error Unbundled Three material",sl="#error Unbundled Three material",fl="#error Unbundled Three material",ll="#error Unbundled Three material",ul="#error Unbundled Three material",cl="#error Unbundled Three material",dl="#error Unbundled Three material",pl="#error Unbundled Three material",hl="#error Unbundled Three material",ml="#error Unbundled Three material",_l="#error Unbundled Three material",gl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ml=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,El=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Al=`#if defined( USE_POINTS_UV )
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
#endif`,Rl="#error Unbundled Three material",bl="#error Unbundled Three material",Cl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pl=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ul=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wl=`#ifdef USE_MORPHTARGETS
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
#endif`,Ll=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yl="#error Unbundled Three material",Dl="#error Unbundled Three material",Il="#error Unbundled Three material",Nl="#error Unbundled Three material",Fl="#error Unbundled Three material",Ol="#error Unbundled Three material",Bl="#error Unbundled Three material",Gl="#error Unbundled Three material",Hl="#error Unbundled Three material",kl="#error Unbundled Three material",Vl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$l=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ql="#error Unbundled Three material",Yl="#error Unbundled Three material",Zl="#error Unbundled Three material",Ql="#error Unbundled Three material",Jl="#error Unbundled Three material",jl="#error Unbundled Three material",eu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tu=`#ifdef USE_SKINNING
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
#endif`,nu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iu=`#ifdef USE_SKINNING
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
#endif`,ru=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,au=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ou=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,su=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fu="#error Unbundled Three material",lu="#error Unbundled Three material",uu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,du=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mu=`uniform sampler2D t2D;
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
}`,_u=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gu=`uniform float backgroundBlurriness;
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
}`,vu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eu=`#include <common>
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
}`,xu=`#if DEPTH_PACKING == 3200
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
}`,Su=`#define DISTANCE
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
}`,Tu=`#define DISTANCE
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
}`,Au=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ru=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bu=`uniform float scale;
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
}`,Cu=`uniform vec3 diffuse;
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
}`,Pu=`#include <common>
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
}`,Uu=`uniform vec3 diffuse;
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
}`,wu="#error Unbundled Three material",Lu="#error Unbundled Three material",yu="#error Unbundled Three material",Du="#error Unbundled Three material",Iu="#error Unbundled Three material",Nu="#error Unbundled Three material",Fu="#error Unbundled Three material",Ou="#error Unbundled Three material",Bu="#error Unbundled Three material",Gu="#error Unbundled Three material",Hu="#error Unbundled Three material",ku="#error Unbundled Three material",Vu=`uniform float size;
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
}`,Wu=`uniform vec3 diffuse;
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
}`,zu="#error Unbundled Three material",Xu="#error Unbundled Three material",Ku=`uniform float rotation;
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
}`,$u=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:mf,alphahash_pars_fragment:_f,alphamap_fragment:gf,alphamap_pars_fragment:vf,alphatest_fragment:Mf,alphatest_pars_fragment:Ef,aomap_fragment:xf,aomap_pars_fragment:Sf,batching_pars_vertex:Tf,batching_vertex:Af,begin_vertex:Rf,beginnormal_vertex:bf,bsdfs:Cf,iridescence_fragment:Pf,bumpmap_pars_fragment:Uf,clipping_planes_fragment:wf,clipping_planes_pars_fragment:Lf,clipping_planes_pars_vertex:yf,clipping_planes_vertex:Df,color_fragment:If,color_pars_fragment:Nf,color_pars_vertex:Ff,color_vertex:Of,common:Bf,defaultnormal_vertex:Gf,displacementmap_pars_vertex:Hf,displacementmap_vertex:kf,emissivemap_fragment:Vf,emissivemap_pars_fragment:Wf,colorspace_fragment:zf,colorspace_pars_fragment:Xf,envmap_fragment:Kf,envmap_common_pars_fragment:$f,envmap_pars_fragment:qf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:ol,envmap_vertex:Zf,fog_vertex:Qf,fog_pars_vertex:Jf,fog_fragment:jf,fog_pars_fragment:el,gradientmap_pars_fragment:tl,lightmap_pars_fragment:nl,lights_lambert_fragment:il,lights_lambert_pars_fragment:rl,lights_pars_begin:al,lights_toon_fragment:sl,lights_toon_pars_fragment:fl,lights_phong_fragment:ll,lights_phong_pars_fragment:ul,lights_physical_fragment:cl,lights_physical_pars_fragment:dl,lights_fragment_begin:pl,lights_fragment_maps:hl,lights_fragment_end:ml,lightprobes_pars_fragment:_l,logdepthbuf_fragment:gl,logdepthbuf_pars_fragment:vl,logdepthbuf_pars_vertex:Ml,logdepthbuf_vertex:El,map_fragment:xl,map_pars_fragment:Sl,map_particle_fragment:Tl,map_particle_pars_fragment:Al,metalnessmap_fragment:Rl,metalnessmap_pars_fragment:bl,morphinstance_vertex:Cl,morphcolor_vertex:Pl,morphnormal_vertex:Ul,morphtarget_pars_vertex:wl,morphtarget_vertex:Ll,normal_fragment_begin:yl,normal_fragment_maps:Dl,normal_pars_fragment:Il,normal_pars_vertex:Nl,normal_vertex:Fl,normalmap_pars_fragment:Ol,clearcoat_normal_fragment_begin:Bl,clearcoat_normal_fragment_maps:Gl,clearcoat_pars_fragment:Hl,iridescence_pars_fragment:kl,opaque_fragment:Vl,packing:Wl,premultiplied_alpha_fragment:zl,project_vertex:Xl,dithering_fragment:Kl,dithering_pars_fragment:$l,roughnessmap_fragment:ql,roughnessmap_pars_fragment:Yl,shadowmap_pars_fragment:Zl,shadowmap_pars_vertex:Ql,shadowmap_vertex:Jl,shadowmask_pars_fragment:jl,skinbase_vertex:eu,skinning_pars_vertex:tu,skinning_vertex:nu,skinnormal_vertex:iu,specularmap_fragment:ru,specularmap_pars_fragment:au,tonemapping_fragment:ou,tonemapping_pars_fragment:su,transmission_fragment:fu,transmission_pars_fragment:lu,uv_pars_fragment:uu,uv_pars_vertex:cu,uv_vertex:du,worldpos_vertex:pu,background_vert:hu,background_frag:mu,backgroundCube_vert:_u,backgroundCube_frag:gu,cube_vert:vu,cube_frag:Mu,depth_vert:Eu,depth_frag:xu,distance_vert:Su,distance_frag:Tu,equirect_vert:Au,equirect_frag:Ru,linedashed_vert:bu,linedashed_frag:Cu,meshbasic_vert:Pu,meshbasic_frag:Uu,meshlambert_vert:wu,meshlambert_frag:Lu,meshmatcap_vert:yu,meshmatcap_frag:Du,meshnormal_vert:Iu,meshnormal_frag:Nu,meshphong_vert:Fu,meshphong_frag:Ou,meshphysical_vert:Bu,meshphysical_frag:Gu,meshtoon_vert:Hu,meshtoon_frag:ku,points_vert:Vu,points_frag:Wu,shadow_vert:zu,shadow_frag:Xu,sprite_vert:Ku,sprite_frag:$u},de={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},It={basic:{uniforms:Et([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:Et([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:Et([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:Et([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:Et([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Je(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:Et([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:Et([de.points,de.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:Et([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:Et([de.common,de.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:Et([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:Et([de.sprite,de.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:Et([de.common,de.displacementmap,{referencePosition:{value:new We},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:Et([de.lights,de.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};It.physical={uniforms:Et([It.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};const kn={r:0,b:0,g:0},qu=new gn,ro=new Oe;ro.set(-1,0,0,0,1,0,0,0,1);function Yu(e,n,t,i,a,s){const l=new Je(0);let h=a===!0?0:1,b,T,B=null,D=0,M=null;function _(v){let L=v.isScene===!0?v.background:null;if(L&&L.isTexture){const x=v.backgroundBlurriness>0;L=n.get(L,x)}return L}function R(v){let L=!1;const x=_(v);x===null?c(l,h):x&&x.isColor&&(c(x,1),L=!0);const U=e.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,s):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(e.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function F(v,L){const x=_(L);x&&x.isCubeTexture?(T===void 0&&(T=new sn(new Fi(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Ai(It.backgroundCube.uniforms),vertexShader:It.backgroundCube.vertexShader,fragmentShader:It.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),T.geometry.deleteAttribute("normal"),T.geometry.deleteAttribute("uv"),T.onBeforeRender=function(U,E,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(T.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(T)),T.material.uniforms.envMap.value=x,T.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,T.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,T.material.uniforms.backgroundRotation.value.setFromMatrix4(qu.makeRotationFromEuler(L.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&T.material.uniforms.backgroundRotation.value.premultiply(ro),T.material.toneMapped=tt.getTransfer(x.colorSpace)!==$e,(B!==x||D!==x.version||M!==e.toneMapping)&&(T.material.needsUpdate=!0,B=x,D=x.version,M=e.toneMapping),T.layers.enableAll(),v.unshift(T,T.geometry,T.material,0,0,null)):x&&x.isTexture&&(b===void 0&&(b=new sn(new Ba(2,2),new Yt({name:"BackgroundMaterial",uniforms:Ai(It.background.uniforms),vertexShader:It.background.vertexShader,fragmentShader:It.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),b.geometry.deleteAttribute("normal"),Object.defineProperty(b.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(b)),b.material.uniforms.t2D.value=x,b.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,b.material.toneMapped=tt.getTransfer(x.colorSpace)!==$e,x.matrixAutoUpdate===!0&&x.updateMatrix(),b.material.uniforms.uvTransform.value.copy(x.matrix),(B!==x||D!==x.version||M!==e.toneMapping)&&(b.material.needsUpdate=!0,B=x,D=x.version,M=e.toneMapping),b.layers.enableAll(),v.unshift(b,b.geometry,b.material,0,0,null))}function c(v,L){v.getRGB(kn,Ga(e)),t.buffers.color.setClear(kn.r,kn.g,kn.b,L,s)}function u(){T!==void 0&&(T.geometry.dispose(),T.material.dispose(),T=void 0),b!==void 0&&(b.geometry.dispose(),b.material.dispose(),b=void 0)}return{getClearColor:function(){return l},setClearColor:function(v,L=1){l.set(v),h=L,c(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(v){h=v,c(l,h)},render:R,addToRenderList:F,dispose:u}}function Zu(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=M(null);let s=a,l=!1;function h(N,X,Y,A,Q){let q=!1;const k=D(N,A,Y,X);s!==k&&(s=k,T(s.object)),q=_(N,A,Y,Q),q&&R(N,A,Y,Q),Q!==null&&n.update(Q,e.ELEMENT_ARRAY_BUFFER),(q||l)&&(l=!1,x(N,X,Y,A),Q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Q).buffer))}function b(){return e.createVertexArray()}function T(N){return e.bindVertexArray(N)}function B(N){return e.deleteVertexArray(N)}function D(N,X,Y,A){const Q=A.wireframe===!0;let q=i[X.id];q===void 0&&(q={},i[X.id]=q);const k=N.isInstancedMesh===!0?N.id:0;let ue=q[k];ue===void 0&&(ue={},q[k]=ue);let K=ue[Y.id];K===void 0&&(K={},ue[Y.id]=K);let j=K[Q];return j===void 0&&(j=M(b()),K[Q]=j),j}function M(N){const X=[],Y=[],A=[];for(let Q=0;Q<t;Q++)X[Q]=0,Y[Q]=0,A[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:Y,attributeDivisors:A,object:N,attributes:{},index:null}}function _(N,X,Y,A){const Q=s.attributes,q=X.attributes;let k=0;const ue=Y.getAttributes();for(const K in ue)if(ue[K].location>=0){const ie=Q[K];let Ae=q[K];if(Ae===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(Ae=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(Ae=N.instanceColor)),ie===void 0||ie.attribute!==Ae||Ae&&ie.data!==Ae.data)return!0;k++}return s.attributesNum!==k||s.index!==A}function R(N,X,Y,A){const Q={},q=X.attributes;let k=0;const ue=Y.getAttributes();for(const K in ue)if(ue[K].location>=0){let ie=q[K];ie===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor));const Ae={};Ae.attribute=ie,ie&&ie.data&&(Ae.data=ie.data),Q[K]=Ae,k++}s.attributes=Q,s.attributesNum=k,s.index=A}function F(){const N=s.newAttributes;for(let X=0,Y=N.length;X<Y;X++)N[X]=0}function c(N){u(N,0)}function u(N,X){const Y=s.newAttributes,A=s.enabledAttributes,Q=s.attributeDivisors;Y[N]=1,A[N]===0&&(e.enableVertexAttribArray(N),A[N]=1),Q[N]!==X&&(e.vertexAttribDivisor(N,X),Q[N]=X)}function v(){const N=s.newAttributes,X=s.enabledAttributes;for(let Y=0,A=X.length;Y<A;Y++)X[Y]!==N[Y]&&(e.disableVertexAttribArray(Y),X[Y]=0)}function L(N,X,Y,A,Q,q,k){k===!0?e.vertexAttribIPointer(N,X,Y,Q,q):e.vertexAttribPointer(N,X,Y,A,Q,q)}function x(N,X,Y,A){F();const Q=A.attributes,q=Y.getAttributes(),k=X.defaultAttributeValues;for(const ue in q){const K=q[ue];if(K.location>=0){let j=Q[ue];if(j===void 0&&(ue==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),ue==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){const ie=j.normalized,Ae=j.itemSize,De=n.get(j);if(De===void 0)continue;const W=De.buffer,he=De.type,Me=De.bytesPerElement,Re=he===e.INT||he===e.UNSIGNED_INT||j.gpuType===Va;if(j.isInterleavedBufferAttribute){const me=j.data,ye=me.isInterleavedBuffer===!0?me.stride:me.itemSize,vt=j.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let be=0;be<K.locationSize;be++)u(K.location+be,me.meshPerAttribute);N.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let be=0;be<K.locationSize;be++)c(K.location+be);e.bindBuffer(e.ARRAY_BUFFER,W);for(let be=0;be<K.locationSize;be++)L(K.location+be,Ae/K.locationSize,he,ie,ye*Me,(vt+Ae/K.locationSize*be)*Me,Re)}else{if(j.isInstancedBufferAttribute){for(let me=0;me<K.locationSize;me++)u(K.location+me,j.meshPerAttribute);N.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let me=0;me<K.locationSize;me++)c(K.location+me);e.bindBuffer(e.ARRAY_BUFFER,W);for(let me=0;me<K.locationSize;me++)L(K.location+me,Ae/K.locationSize,he,ie,Ae*Me,Ae/K.locationSize*me*Me,Re)}}else if(k!==void 0){const ie=k[ue];if(ie!==void 0)switch(ie.length){case 2:e.vertexAttrib2fv(K.location,ie);break;case 3:e.vertexAttrib3fv(K.location,ie);break;case 4:e.vertexAttrib4fv(K.location,ie);break;default:e.vertexAttrib1fv(K.location,ie)}}}}v()}function U(){$();for(const N in i){const X=i[N];for(const Y in X){const A=X[Y];for(const Q in A){const q=A[Q];for(const k in q)B(q[k].object),delete q[k];delete A[Q]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;const X=i[N.id];for(const Y in X){const A=X[Y];for(const Q in A){const q=A[Q];for(const k in q)B(q[k].object),delete q[k];delete A[Q]}}delete i[N.id]}function f(N){for(const X in i){const Y=i[X];for(const A in Y){const Q=Y[A];if(Q[N.id]===void 0)continue;const q=Q[N.id];for(const k in q)B(q[k].object),delete q[k];delete Q[N.id]}}}function p(N){for(const X in i){const Y=i[X],A=N.isInstancedMesh===!0?N.id:0,Q=Y[A];if(Q!==void 0){for(const q in Q){const k=Q[q];for(const ue in k)B(k[ue].object),delete k[ue];delete Q[q]}delete Y[A],Object.keys(Y).length===0&&delete i[X]}}}function $(){y(),l=!0,s!==a&&(s=a,T(s.object))}function y(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:h,reset:$,resetDefaultState:y,dispose:U,releaseStatesOfGeometry:E,releaseStatesOfObject:p,releaseStatesOfProgram:f,initAttributes:F,enableAttribute:c,disableUnusedAttributes:v}}function Qu(e,n,t){let i;function a(b){i=b}function s(b,T){e.drawArrays(i,b,T),t.update(T,i,1)}function l(b,T,B){B!==0&&(e.drawArraysInstanced(i,b,T,B),t.update(T,i,B))}function h(b,T,B){if(B===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,b,0,T,0,B);let M=0;for(let _=0;_<B;_++)M+=T[_];t.update(M,i,1)}this.setMode=a,this.render=s,this.renderInstances=l,this.renderMultiDraw=h}function Ju(e,n,t,i){let a;function s(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const f=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function l(f){return!(f!==$t&&i.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(f){const p=f===Wt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(f!==Nt&&f!==Kt&&!p&&i.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function b(f){if(f==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let T=t.precision!==void 0?t.precision:"highp";const B=b(T);B!==T&&(Ve("WebGLRenderer:",T,"not supported, using",B,"instead."),T=B);const D=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),M=t.logarithmicDepthBuffer===!0&&D===!1;t.reversedDepthBuffer===!0&&D===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&D===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const _=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),F=e.getParameter(e.MAX_TEXTURE_SIZE),c=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),L=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),U=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:b,textureFormatReadable:l,textureTypeReadable:h,precision:T,logarithmicDepthBuffer:M,reversedDepthBuffer:D,maxTextures:_,maxVertexTextures:R,maxTextureSize:F,maxCubemapSize:c,maxAttributes:u,maxVertexUniforms:v,maxVaryings:L,maxFragmentUniforms:x,maxSamples:U,samples:E}}function ju(e){const n=this;let t=null,i=0,a=!1,s=!1;const l=new Es,h=new Oe,b={value:null,needsUpdate:!1};this.uniform=b,this.numPlanes=0,this.numIntersection=0,this.init=function(D,M){const _=D.length!==0||M||i!==0||a;return a=M,i=D.length,_},this.beginShadows=function(){s=!0,B(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(D,M){t=B(D,M,0)},this.setState=function(D,M,_){const R=D.clippingPlanes,F=D.clipIntersection,c=D.clipShadows,u=e.get(D);if(!a||R===null||R.length===0||s&&!c)s?B(null):T();else{const v=s?0:i,L=v*4;let x=u.clippingState||null;b.value=x,x=B(R,M,L,_);for(let U=0;U!==L;++U)x[U]=t[U];u.clippingState=x,this.numIntersection=F?this.numPlanes:0,this.numPlanes+=v}};function T(){b.value!==t&&(b.value=t,b.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function B(D,M,_,R){const F=D!==null?D.length:0;let c=null;if(F!==0){if(c=b.value,R!==!0||c===null){const u=_+F*4,v=M.matrixWorldInverse;h.getNormalMatrix(v),(c===null||c.length<u)&&(c=new Float32Array(u));for(let L=0,x=_;L!==F;++L,x+=4)l.copy(D[L]).applyMatrix4(v,h),l.normal.toArray(c,x),c[x+3]=l.constant}b.value=c,b.needsUpdate=!0}return n.numPlanes=F,n.numIntersection=0,c}}class ki extends Ft{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},a=[i,i,i,i,i,i];this.texture=new Ha(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Fi(5,5,5),s=new Yt({name:"CubemapFromEquirect",uniforms:Ai(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:At,blending:dn});s.uniforms.tEquirect.value=t;const l=new sn(a,s),h=t.minFilter;return t.minFilter===jt&&(t.minFilter=wt),new Ri(1,10,this).update(n,l),t.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(n,t=!0,i=!0,a=!0){const s=n.getRenderTarget();for(let l=0;l<6;l++)n.setRenderTarget(this,l),n.clear(t,i,a);n.setRenderTarget(s)}}const Xr=256,ec=3,tc=20,ao=256,oo=16,nc=3,ic=new We,rc=new Je;class Zn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ri(1,10,null),this._boxMesh=new sn(new Fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,a=100,s={}){const{size:l=256,position:h=ic}=s,b=this._renderer;this._setSize(l);const T=this._allocateTarget(),B=this._getSourceTarget(!0);t>0&&(B.texture.mipmapsAutoUpdate=!1);const D=b.autoClear,M=b.autoClearColor,_=b.autoClearDepth,R=b.autoClearStencil,F=n.background;b.autoClear=!0,b.autoClearColor=!0,b.autoClearDepth=!0,b.autoClearStencil=!0,F===null&&(n.background=b.getClearColor(rc));const c=new Ri(i,a,B);return c.position.copy(h),c.update(b,n),b.autoClear=D,b.autoClearColor=M,b.autoClearDepth=_,b.autoClearStencil=R,n.background=F,t>0&&(B.texture.mipmapsAutoUpdate=!0,this._blur(T,t)),this._applyPMREM(T),T}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$r(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Xr,js(n))}_fromTexture(n,t){n.mapping===Yn||n.mapping===In?this._setSize(n.image.length===0?Xr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Kr(n,!1,!1),i=Math.log2(n)-ec;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:n>>a,height:n>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kr(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=n,s.activeMipmapLevel=t;const l=n.width>>t;n.viewport.set(0,0,l,l),s.update(this._renderer,a),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===Yn||n.mapping===In?(this._cubemapMaterial===null&&(this._cubemapMaterial=qr()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$r()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=ac(),this._integrationMaterial=oc());const t=this._cubeSize,i=n.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/oo);for(let l=0;l<=i;l++){const h=Zn.lodToRoughness(l,i);if(l>i-nc)s.roughness.value=h,this._renderCube(n,l,this._integrationMaterial);else{const b=h>0?Math.log2(t)+.5*Math.log2(6/(ao*Math.pow(h,4)))+.5:0;a.roughness.value=h,a.lodBias.value=b,this._renderCube(n,l,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=sc());const i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(n,0,i),a.envMap.value=n.texture,this._renderCube(s,0,i)}}function Kr(e,n,t){return new ki(e,{minFilter:jt,generateMipmaps:n,type:Wt,colorSpace:Oi,depthBuffer:t})}function On(e,n,t){return new Yt({name:e,uniforms:n,vertexShader:Le.cube_vert,fragmentShader:t,side:At,blending:dn,depthTest:!1,depthWrite:!1})}function ac(){return On("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

#define GGX_SAMPLES ${ao}u

varying vec3 vWorldDirection;

uniform samplerCube envMap;
uniform float roughness;
uniform float lodBias;

#include <common>


float radicalInverse_VdC( uint bits ) {

bits = ( bits << 16u ) | ( bits >> 16u );
bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

}


vec2 hammersley( uint i, uint N ) {

return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

}

void main() {

vec3 N = normalize( vWorldDirection );


if ( roughness < 0.001 ) {

gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
return;

}

float alpha = roughness * roughness;
float alpha2 = alpha * alpha;


vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
vec3 tangent = normalize( cross( up, N ) );
vec3 bitangent = cross( N, tangent );

vec3 prefilteredColor = vec3( 0.0 );
float totalWeight = 0.0;

for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

vec2 Xi = hammersley( i, GGX_SAMPLES );


float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

if ( NdotL > 0.0 ) {

float phi = 2.0 * PI * Xi.y;
float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;



float d = alpha2 * invQ;
float lod = max( log2( d ) + lodBias, 0.0 );


prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
totalWeight += NdotL;

}

}

gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

}
	`)}function oc(){return On("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:oo}},`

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


for ( int face = 0; face < 3; face ++ ) {

for ( int y = 0; y < sourceSize; y ++ ) {

for ( int x = 0; x < sourceSize; x ++ ) {

vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
float NdotL = dot( N, texelDirection );
texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
NdotL = abs( NdotL ) * invDistance;



float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
totalWeight += weight;

}

}

}

gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

}
	`)}function sc(){return On("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

#define SAMPLES ${tc}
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


float thetaMax = min( 3.0 * sigma, PI );
float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

vec3 accumColor = vec3( 0.0 );
float accumWeight = 0.0;

for ( int i = 0; i < SAMPLES; i ++ ) {


float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
float phi = float( i ) * GOLDEN_ANGLE;

vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;


float weight = sin( theta ) / theta;

accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
accumWeight += weight;

}

gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

}
	`)}function $r(){return On("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

varying vec3 vWorldDirection;

uniform sampler2D envMap;

#include <common>

void main() {


vec3 direction = normalize( vWorldDirection );
vec3 dx = dFdx( direction ) * 0.25;
vec3 dy = dFdy( direction ) * 0.25;

vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
gl_FragColor = vec4( color * 0.25, 1.0 );

}
	`)}function qr(){return On("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

varying vec3 vWorldDirection;

uniform samplerCube envMap;
uniform float flipEnvMap;

void main() {

gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

}
	`)}function fc(e){let n=new WeakMap,t=new WeakMap,i=null;function a(M,_=!1){return M==null?null:_?l(M):s(M)}function s(M){if(M&&M.isTexture){const _=M.mapping;if(_===hi||_===mi)if(n.has(M)){const R=n.get(M).texture;return h(R,M.mapping)}else{const R=M.image;if(R&&R.height>0){const F=new ki(R.height);return F.fromEquirectangularTexture(e,M),n.set(M,F),M.addEventListener("dispose",T),h(F.texture,M.mapping)}else return null}}return M}function l(M){if(M&&M.isTexture&&M.isPMREMTexture!==!0){const _=M.mapping,R=_===hi||_===mi,F=_===Yn||_===In;if(R||F){let c=t.get(M);const u=c!==void 0?c.texture.pmremVersion:0;if(M.isRenderTargetTexture&&M.pmremVersion!==u)return i===null&&(i=new Zn(e)),c=R?i.fromEquirectangular(M,c):i.fromCubemap(M,c),c.texture.pmremVersion=M.pmremVersion,t.set(M,c),c.texture;if(c!==void 0)return c.texture;{const v=M.image;return R&&v&&v.height>0||F&&v&&b(v)?(i===null&&(i=new Zn(e)),c=R?i.fromEquirectangular(M):i.fromCubemap(M),c.texture.pmremVersion=M.pmremVersion,t.set(M,c),M.addEventListener("dispose",B),c.texture):null}}}return M}function h(M,_){return _===hi?M.mapping=Yn:_===mi&&(M.mapping=In),M}function b(M){let _=0;const R=6;for(let F=0;F<R;F++)M[F]!==void 0&&_++;return _===R}function T(M){const _=M.target;_.removeEventListener("dispose",T);const R=n.get(_);R!==void 0&&(n.delete(_),R.dispose())}function B(M){const _=M.target;_.removeEventListener("dispose",B);const R=t.get(_);R!==void 0&&(t.delete(_),R.dispose())}function D(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:D}}function lc(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const a=e.getExtension(i);return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&Ls("WebGLRenderer: "+i+" extension not supported."),a}}}function uc(e,n,t,i){const a={},s=new WeakMap,l=new FinalizationRegistry(R=>delete a[R]);function h(R){b(R.target)}function b(R){R.index!==null&&n.remove(R.index);for(const c in R.attributes)n.remove(R.attributes[c]);R.removeEventListener("dispose",h),delete a[R.id],l.unregister(R);const F=s.get(R);F&&(n.remove(F),s.delete(R)),i.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,t.memory.geometries--}function T(R,F){return a[F.id]!==void 0||(F.addEventListener("dispose",h),a[F.id]=new WeakRef(F),l.register(F,F.id,F),t.memory.geometries++),F}function B(R){const F=R.attributes;for(const c in F)n.update(F[c],e.ARRAY_BUFFER)}function D(R){const F=R.index,c=R.attributes.position;let u=0;if(c===void 0)return;const v=F!==null?F.array.length:c.array.length/3-1,L=c.count>=65535?Zs:Qs,x=new L(Math.ceil(v/3)*6,1),U=x.array;if(F!==null){const f=F.array;u=F.version;for(let p=0,$=0;p<v;p+=3){const y=f[p+0],N=f[p+1],X=f[p+2];U[$++]=y,U[$++]=N,U[$++]=N,U[$++]=X,U[$++]=X,U[$++]=y}}else{u=c.version;for(let f=0,p=0;f<v;f+=3){const $=f+0,y=f+1,N=f+2;U[p++]=$,U[p++]=y,U[p++]=y,U[p++]=N,U[p++]=N,U[p++]=$}}x.version=u;const E=s.get(R);E&&n.remove(E),s.set(R,x)}function M(R){const F=s.get(R);if(F){const c=R.index;c!==null&&F.version<c.version&&D(R)}else D(R);return s.get(R)}function _(){for(const R in a){const F=a[R].deref();F!==void 0&&b(F)}}return{get:T,update:B,getWireframeAttribute:M,dispose:_}}function cc(e,n,t){let i;function a(D){i=D}let s,l;function h(D){s=D.type,l=D.bytesPerElement}function b(D,M){e.drawElements(i,M,s,D*l),t.update(M,i,1)}function T(D,M,_){_!==0&&(e.drawElementsInstanced(i,M,s,D*l,_),t.update(M,i,_))}function B(D,M,_){if(_===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,M,0,s,D,0,_);let F=0;for(let c=0;c<_;c++)F+=M[c];t.update(F,i,1)}this.setMode=a,this.setIndex=h,this.render=b,this.renderInstances=T,this.renderMultiDraw=B}function dc(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,l,h){switch(t.calls++,l){case e.TRIANGLES:t.triangles+=h*(s/3);break;case e.LINES:t.lines+=h*(s/2);break;case e.LINE_STRIP:t.lines+=h*(s-1);break;case e.LINE_LOOP:t.lines+=h*s;break;case e.POINTS:t.points+=h*s;break;default:Qe("WebGLInfo: Unknown draw mode:",l);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function pc(e,n,t){const i=new WeakMap,a=new ct;function s(l,h,b){const T=l.morphTargetInfluences,B=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,D=B!==void 0?B.length:0;let M=i.get(h);if(M===void 0||M.count!==D){let $=function(){f.dispose(),i.delete(h),h.removeEventListener("dispose",$)};M!==void 0&&M.texture.dispose();const _=h.morphAttributes.position!==void 0,R=h.morphAttributes.normal!==void 0,F=h.morphAttributes.color!==void 0,c=h.morphAttributes.position||[],u=h.morphAttributes.normal||[],v=h.morphAttributes.color||[];let L=0;_===!0&&(L=1),R===!0&&(L=2),F===!0&&(L=3);let x=h.attributes.position.count*L,U=1;x>n.maxTextureSize&&(U=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);const E=new Float32Array(x*U*4*D),f=new Wa(E,x,U,D);f.type=Kt,f.needsUpdate=!0;const p=L*4;for(let y=0;y<D;y++){const N=c[y],X=u[y],Y=v[y],A=x*U*4*y;for(let Q=0;Q<N.count;Q++){const q=Q*p;_===!0&&(a.fromBufferAttribute(N,Q),E[A+q+0]=a.x,E[A+q+1]=a.y,E[A+q+2]=a.z,E[A+q+3]=0),R===!0&&(a.fromBufferAttribute(X,Q),E[A+q+4]=a.x,E[A+q+5]=a.y,E[A+q+6]=a.z,E[A+q+7]=0),F===!0&&(a.fromBufferAttribute(Y,Q),E[A+q+8]=a.x,E[A+q+9]=a.y,E[A+q+10]=a.z,E[A+q+11]=Y.itemSize===4?a.w:1)}}M={count:D,texture:f,size:new _t(x,U)},i.set(h,M),h.addEventListener("dispose",$)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)b.getUniforms().setValue(e,"morphTexture",l.morphTexture,t);else{let _=0;for(let F=0;F<T.length;F++)_+=T[F];const R=h.morphTargetsRelative?1:1-_;b.getUniforms().setValue(e,"morphTargetBaseInfluence",R),b.getUniforms().setValue(e,"morphTargetInfluences",T)}b.getUniforms().setValue(e,"morphTargetsTexture",M.texture,t),b.getUniforms().setValue(e,"morphTargetsTextureSize",M.size)}return{update:s}}function hc(e,n,t,i,a){let s=new WeakMap;function l(T){const B=a.render.frame,D=T.geometry,M=n.get(T,D);if(s.get(M)!==B&&(n.update(M),s.set(M,B)),T.isInstancedMesh&&(T.hasEventListener("dispose",b)===!1&&T.addEventListener("dispose",b),s.get(T)!==B&&(t.update(T.instanceMatrix,e.ARRAY_BUFFER),T.instanceColor!==null&&t.update(T.instanceColor,e.ARRAY_BUFFER),s.set(T,B))),T.isSkinnedMesh){const _=T.skeleton;s.get(_)!==B&&(_.update(),s.set(_,B))}return M}function h(){s=new WeakMap}function b(T){const B=T.target;B.removeEventListener("dispose",b),i.releaseStatesOfObject(B),t.remove(B.instanceMatrix),B.instanceColor!==null&&t.remove(B.instanceColor)}return{update:l,dispose:h}}const mc={[Qa]:"LINEAR_TONE_MAPPING",[Za]:"REINHARD_TONE_MAPPING",[Ya]:"CINEON_TONE_MAPPING",[qa]:"ACES_FILMIC_TONE_MAPPING",[$a]:"AGX_TONE_MAPPING",[Ka]:"NEUTRAL_TONE_MAPPING",[Xa]:"CUSTOM_TONE_MAPPING"};function _c(e,n,t,i,a,s){const l=new Ft(n,t,{type:e,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,b=null,T=null;const B=new La;B.setAttribute("position",new sr([-1,3,0,-1,-1,0,3,-1,0],3)),B.setAttribute("uv",new sr([0,2,0,0,2,0],2));const D=new Rs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
}`,depthTest:!1,depthWrite:!1}),M=new sn(B,D),_=new bs(-1,1,1,-1,0,1);let R=null,F=null,c=!1,u,v=null,L=[],x=!1;this.setSize=function(U,E){l.setSize(U,E),h!==null&&h.setSize(U,E),b!==null&&b.setSize(U,E);for(let f=0;f<L.length;f++){const p=L[f];p.setSize&&p.setSize(U,E)}},this.setEffects=function(U){L=U,x=L.length>0&&L[0].isRenderPass===!0;const E=l.width,f=l.height;L.length>0&&h===null&&(h=new Ft(E,f,{type:Wt,depthBuffer:!1,stencilBuffer:!1}),b=new Ft(E,f,{type:Wt,depthBuffer:!1,stencilBuffer:!1}));const p=a===!0&&L.some($=>$.needsDepthTexture===!0);p!==(l.depthTexture!==null)&&(p===!0&&T===null&&(T=new yn(E,f),s===!0&&(T.format=tn,T.type=Mn)),l.dispose(),l.depthTexture=p?T:null,l.resolveDepthBuffer=p,l.storeMultisampledDepthBuffer=p);for(let $=0;$<L.length;$++){const y=L[$];y.setSize&&y.setSize(E,f),p&&y.needsDepthTexture===!0&&y.setDepthTexture&&y.setDepthTexture(T)}},this.begin=function(U,E){if(c||U.toneMapping===Vt&&L.length===0)return!1;if(v=E,E!==null){const f=E.width,p=E.height;(l.width!==f||l.height!==p)&&this.setSize(f,p)}return x===!1&&U.setRenderTarget(l),u=U.toneMapping,U.toneMapping=Vt,!0},this.hasRenderPass=function(){return x},this.end=function(U,E){U.toneMapping=u,c=!0;let f=l,p=h;for(let $=0;$<L.length;$++){const y=L[$];y.enabled!==!1&&(y.render(U,p,f,E),y.needsSwap!==!1&&(f=p,p=p===h?b:h))}if(R!==U.outputColorSpace||F!==U.toneMapping){R=U.outputColorSpace,F=U.toneMapping,D.defines={},tt.getTransfer(R)===$e&&(D.defines.SRGB_TRANSFER="");const $=mc[F];$&&(D.defines[$]=""),D.needsUpdate=!0}D.uniforms.tDiffuse.value=f.texture,U.setRenderTarget(v),U.render(M,_),v=null,c=!1},this.isCompositing=function(){return c},this.dispose=function(){l.dispose(),h!==null&&h.dispose(),b!==null&&b.dispose(),B.dispose(),D.dispose()}}const so=new of,fo=new yn(1,1),lo=new ya(1),uo=new Wa,co=new af,po=new Ha,Yr=[],Zr=[],Qr=new Float32Array(16),Jr=new Float32Array(9),jr=new Float32Array(4);function En(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let s=Yr[a];if(s===void 0&&(s=new Float32Array(a),Yr[a]=s),n!==0){i.toArray(s,0);for(let l=1,h=0;l!==n;++l)h+=t,e[l].toArray(s,h)}return s}function ot(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function st(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function ei(e,n){let t=Zr[n];t===void 0&&(t=new Int32Array(n),Zr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function gc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function vc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2fv(this.addr,n),st(t,n)}}function Mc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ot(t,n))return;e.uniform3fv(this.addr,n),st(t,n)}}function Ec(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4fv(this.addr,n),st(t,n)}}function xc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;jr.set(i),e.uniformMatrix2fv(this.addr,!1,jr),st(t,i)}}function Sc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;Jr.set(i),e.uniformMatrix3fv(this.addr,!1,Jr),st(t,i)}}function Tc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;Qr.set(i),e.uniformMatrix4fv(this.addr,!1,Qr),st(t,i)}}function Ac(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Rc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2iv(this.addr,n),st(t,n)}}function bc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ot(t,n))return;e.uniform3iv(this.addr,n),st(t,n)}}function Cc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4iv(this.addr,n),st(t,n)}}function Pc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Uc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2uiv(this.addr,n),st(t,n)}}function wc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ot(t,n))return;e.uniform3uiv(this.addr,n),st(t,n)}}function Lc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4uiv(this.addr,n),st(t,n)}}function ti(e){return e.version===0&&(e.compareFunction=wa,e.needsUpdate=!0),e}function yc(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let s;this.type===e.SAMPLER_2D_SHADOW?s=ti(fo):s=so,t.setTexture2D(n||s,a)}function Dc(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||co,a)}function Ic(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=ti(lo):s=po,t.setTextureCube(n||s,a)}function Nc(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||uo,a)}function Fc(e){switch(e){case 5126:return gc;case 35664:return vc;case 35665:return Mc;case 35666:return Ec;case 35674:return xc;case 35675:return Sc;case 35676:return Tc;case 5124:case 35670:return Ac;case 35667:case 35671:return Rc;case 35668:case 35672:return bc;case 35669:case 35673:return Cc;case 5125:return Pc;case 36294:return Uc;case 36295:return wc;case 36296:return Lc;case 35678:case 36198:case 36298:case 36306:case 35682:return yc;case 35679:case 36299:case 36307:return Dc;case 35680:case 36300:case 36308:case 36293:return Ic;case 36289:case 36303:case 36311:case 36292:return Nc}}function Oc(e,n){e.uniform1fv(this.addr,n)}function Bc(e,n){const t=En(n,this.size,2);e.uniform2fv(this.addr,t)}function Gc(e,n){const t=En(n,this.size,3);e.uniform3fv(this.addr,t)}function Hc(e,n){const t=En(n,this.size,4);e.uniform4fv(this.addr,t)}function kc(e,n){const t=En(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Vc(e,n){const t=En(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Wc(e,n){const t=En(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function zc(e,n){e.uniform1iv(this.addr,n)}function Xc(e,n){e.uniform2iv(this.addr,n)}function Kc(e,n){e.uniform3iv(this.addr,n)}function $c(e,n){e.uniform4iv(this.addr,n)}function qc(e,n){e.uniform1uiv(this.addr,n)}function Yc(e,n){e.uniform2uiv(this.addr,n)}function Zc(e,n){e.uniform3uiv(this.addr,n)}function Qc(e,n){e.uniform4uiv(this.addr,n)}function Jc(e,n,t){const i=this.cache,a=n.length,s=ei(t,a);ot(i,s)||(e.uniform1iv(this.addr,s),st(i,s));let l;this.type===e.SAMPLER_2D_SHADOW?l=ti(fo):l=so;for(let h=0;h!==a;++h)t.setTexture2D(n[h]||l,s[h])}function jc(e,n,t){const i=this.cache,a=n.length,s=ei(t,a);ot(i,s)||(e.uniform1iv(this.addr,s),st(i,s));for(let l=0;l!==a;++l)t.setTexture3D(n[l]||co,s[l])}function ed(e,n,t){const i=this.cache,a=n.length,s=ei(t,a);ot(i,s)||(e.uniform1iv(this.addr,s),st(i,s));let l;this.type===e.SAMPLER_CUBE_SHADOW?l=ti(lo):l=po;for(let h=0;h!==a;++h)t.setTextureCube(n[h]||l,s[h])}function td(e,n,t){const i=this.cache,a=n.length,s=ei(t,a);ot(i,s)||(e.uniform1iv(this.addr,s),st(i,s));for(let l=0;l!==a;++l)t.setTexture2DArray(n[l]||uo,s[l])}function nd(e){switch(e){case 5126:return Oc;case 35664:return Bc;case 35665:return Gc;case 35666:return Hc;case 35674:return kc;case 35675:return Vc;case 35676:return Wc;case 5124:case 35670:return zc;case 35667:case 35671:return Xc;case 35668:case 35672:return Kc;case 35669:case 35673:return $c;case 5125:return qc;case 36294:return Yc;case 36295:return Zc;case 36296:return Qc;case 35678:case 36198:case 36298:case 36306:case 35682:return Jc;case 35679:case 36299:case 36307:return jc;case 35680:case 36300:case 36308:case 36293:return ed;case 36289:case 36303:case 36311:case 36292:return td}}class id{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Fc(t.type)}}class rd{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nd(t.type)}}class ad{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let s=0,l=a.length;s!==l;++s){const h=a[s];h.setValue(n,t[h.id],i)}}}const gi=/(\w+)(\])?(\[|\.)?/g;function ea(e,n){e.seq.push(n),e.map[n.id]=n}function od(e,n,t){const i=e.name,a=i.length;for(gi.lastIndex=0;;){const s=gi.exec(i),l=gi.lastIndex;let h=s[1];const b=s[2]==="]",T=s[3];if(b&&(h=h|0),T===void 0||T==="["&&l+2===a){ea(t,T===void 0?new id(h,e,n):new rd(h,e,n));break}else{let D=t.map[h];D===void 0&&(D=new ad(h),ea(t,D)),t=D}}}class $n{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let l=0;l<i;++l){const h=n.getActiveUniform(t,l),b=n.getUniformLocation(t,h.name);od(h,b,this)}const a=[],s=[];for(const l of this.seq)l.type===n.SAMPLER_2D_SHADOW||l.type===n.SAMPLER_CUBE_SHADOW||l.type===n.SAMPLER_2D_ARRAY_SHADOW?a.push(l):s.push(l);a.length>0&&(this.seq=a.concat(s))}setValue(n,t,i,a){const s=this.map[t];s!==void 0&&s.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let s=0,l=t.length;s!==l;++s){const h=t[s],b=i[h.id];b.needsUpdate!==!1&&h.setValue(n,b.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,s=n.length;a!==s;++a){const l=n[a];l.id in t&&i.push(l)}return i}}function ta(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const sd=37297;let fd=0;function ld(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),s=Math.min(n+6,t.length);for(let l=a;l<s;l++){const h=l+1;i.push(`${h===n?">":" "} ${h}: ${t[l]}`)}return i.join(`
`)}const na=new Oe;function ud(e){tt._getMatrix(na,tt.workingColorSpace,e);const n=`mat3( ${na.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(e)){case za:return[n,"LinearTransferOETF"];case $e:return[n,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function ia(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),s=(e.getShaderInfoLog(n)||"").trim();if(i&&s==="")return"";const l=/ERROR: 0:(\d+)/.exec(s);if(l){const h=parseInt(l[1]);return t.toUpperCase()+`

`+s+`

`+ld(e.getShaderSource(n),h)}else return s}function cd(e,n){const t=ud(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const dd={[Qa]:"Linear",[Za]:"Reinhard",[Ya]:"Cineon",[qa]:"ACESFilmic",[$a]:"AgX",[Ka]:"Neutral",[Xa]:"Custom"};function pd(e,n){const t=dd[n];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Vn=new We;function hd(){tt.getLuminanceCoefficients(Vn);const e=Vn.x.toFixed(4),n=Vn.y.toFixed(4),t=Vn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function md(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rn).join(`
`)}function _d(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function gd(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=e.getActiveAttrib(n,a),l=s.name;let h=1;s.type===e.FLOAT_MAT2&&(h=2),s.type===e.FLOAT_MAT3&&(h=3),s.type===e.FLOAT_MAT4&&(h=4),t[l]={type:s.type,location:e.getAttribLocation(n,l),locationSize:h}}return t}function Rn(e){return e!==""}function ra(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function aa(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const vd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pi(e){return e.replace(vd,Md)}function Md(e,n){const t=Le[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Pi(t)}const Ed=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oa(e){return e.replace(Ed,xd)}function xd(e,n,t,i){let a="";for(let s=parseInt(n);s<parseInt(t);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function sa(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const Sd={[Kn]:"SHADOWMAP_TYPE_PCF",[An]:"SHADOWMAP_TYPE_VSM"};function Td(e){return Sd[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ad={[In]:"ENVMAP_MODE_REFRACTION"};function Rd(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Ad[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const bd={[rf]:"ENVMAP_BLENDING_MULTIPLY",[nf]:"ENVMAP_BLENDING_MIX",[tf]:"ENVMAP_BLENDING_ADD"};function Cd(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":bd[e.combine]||"ENVMAP_BLENDING_NONE"}function Pd(e,n,t,i){const a=e.getContext(),s=t.defines;let l=t.vertexShader,h=t.fragmentShader;const b=Td(t),T=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",B=Rd(t),D=Cd(t),M=md(t),_=_d(s),R=a.createProgram();let F,c,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(F=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Rn).join(`
`),F.length>0&&(F+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Rn).join(`
`),c.length>0&&(c+=`
`)):(F=[sa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+B:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+b:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rn).join(`
`),c=[sa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+T:"",t.envMap?"#define "+B:"",t.envMap?"#define "+D:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+b:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vt?"#define TONE_MAPPING":"",t.toneMapping!==Vt?Le.tonemapping_pars_fragment:"",t.toneMapping!==Vt?pd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,cd("linearToOutputTexel",t.outputColorSpace),hd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rn).join(`
`)),l=Pi(l),l=ra(l,t),l=aa(l,t),h=Pi(h),h=ra(h,t),h=aa(h,t),l=oa(l),h=oa(h),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,F=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+F,c=["#define varying in",t.glslVersion===zr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const v=u+F+l,L=u+c+h,x=ta(a,a.VERTEX_SHADER,v),U=ta(a,a.FRAGMENT_SHADER,L);a.attachShader(R,x),a.attachShader(R,U),t.index0AttributeName!==void 0?a.bindAttribLocation(R,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(R,0,"position"),a.linkProgram(R);function E(y){if(e.debug.checkShaderErrors){const N=a.getProgramInfoLog(R)||"",X=a.getShaderInfoLog(x)||"",Y=a.getShaderInfoLog(U)||"",A=N.trim(),Q=X.trim(),q=Y.trim();let k=!0,ue=!0;if(a.getProgramParameter(R,a.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,R,x,U);else{const K=ia(a,x,"vertex"),j=ia(a,U,"fragment");Qe("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(R,a.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+A+`
`+K+`
`+j)}else A!==""?Ve("WebGLProgram: Program Info Log:",A):(Q===""||q==="")&&(ue=!1);ue&&(y.diagnostics={runnable:k,programLog:A,vertexShader:{log:Q,prefix:F},fragmentShader:{log:q,prefix:c}})}a.deleteShader(x),a.deleteShader(U),f=new $n(a,R),p=gd(a,R)}let f;this.getUniforms=function(){return f===void 0&&E(this),f};let p;this.getAttributes=function(){return p===void 0&&E(this),p};let $=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=a.getProgramParameter(R,sd)),$},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fd++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=x,this.fragmentShader=U,this}let Ud=0;class wd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const a=this._getShaderCacheForMaterial(n);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Ld(n),t.set(n,i)),i}}class Ld{constructor(n){this.id=Ud++,this.code=n,this.usedTimes=0}}function yd(e){return e===vn||e===bi||e===Ci}function Dd(e,n,t,i,a,s){const l=new Js,h=new wd,b=new Set,T=[],B=new Map,D=i.logarithmicDepthBuffer,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(f){return b.add(f),f===0?"uv":`uv${f}`}function R(f,p,$,y,N,X){const Y=y.fog,A=N.geometry,Q=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?y.environment:null,q=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,k=n.get(f.envMap||Q,q),ue=M[f.type];let K=i.precision;f.precision!==null&&(K=i.getMaxPrecision(f.precision),K!==f.precision&&Ve("WebGLProgram.getParameters:",f.precision,"not supported, using",K,"instead."));const j=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ie=j!==void 0?j.length:0;let Ae=0;A.morphAttributes.position!==void 0&&(Ae=1),A.morphAttributes.normal!==void 0&&(Ae=2),A.morphAttributes.color!==void 0&&(Ae=3);let De,W,he,Me;if(ue){const ce=It[ue];De=ce.vertexShader,W=ce.fragmentShader}else{De=f.vertexShader,W=f.fragmentShader;const ce=h.getVertexShaderStage(f),He=h.getFragmentShaderStage(f);h.update(f,ce,He),he=ce.id,Me=He.id}const Re=e.getRenderTarget(),me=e.state.buffers.depth.getReversed(),ye=N.isInstancedMesh===!0,vt=N.isBatchedMesh===!0,be=!!f.map,qe=!!f.matcap,ze=!!k,Ie=ze&&k.isPMREMTexture===!0,dt=!!f.aoMap,rt=!!f.lightMap,Mt=!!f.bumpMap&&f.wireframe===!1,je=!!f.normalMap,yt=!!f.displacementMap,ft=!!f.emissiveMap,Rt=!!f.metalnessMap,bt=!!f.roughnessMap,Ct=f.anisotropy>0,S=f.clearcoat>0,Pt=f.diffuseRoughness>0,Ye=f.dispersion>0,Ze=f.retroreflectivity>0,le=f.iridescence>0,at=f.sheen>0,Te=f.transmission>0,Ce=Ct&&!!f.anisotropyMap,d=S&&!!f.clearcoatMap,r=S&&!!f.clearcoatNormalMap,P=S&&!!f.clearcoatRoughnessMap,Z=Pt&&!!f.diffuseRoughnessMap,z=le&&!!f.iridescenceMap,te=le&&!!f.iridescenceThicknessMap,se=at&&!!f.sheenColorMap,G=at&&!!f.sheenRoughnessMap,H=!!f.specularMap,re=!!f.specularColorMap,m=!!f.specularIntensityMap,V=Te&&!!f.transmissionMap,O=Te&&!!f.thicknessMap,ae=!!f.gradientMap,ee=!!f.alphaMap,ne=f.alphaTest>0,xe=!!f.alphaHash,we=!!f.extensions;let J=Vt;f.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(J=e.toneMapping);const Se=Ie?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ue={shaderID:ue,shaderType:f.type,shaderName:f.name,vertexShader:De,fragmentShader:W,defines:f.defines,customVertexShaderID:he,customFragmentShaderID:Me,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:K,batching:vt,batchingColor:vt&&N._colorsTexture!==null,instancing:ye,instancingColor:ye&&N.instanceColor!==null,instancingMorph:ye&&N.morphTexture!==null,outputColorSpace:Re===null?e.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:be,matcap:qe,envMap:ze,envMapMode:ze&&k.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?Se.length-1:null,envMapSize:Ie?Se[0].width:null,aoMap:dt,lightMap:rt,bumpMap:Mt,normalMap:je,displacementMap:yt,emissiveMap:ft,normalMapObjectSpace:je&&f.normalMapType===Vs,normalMapTangentSpace:je&&f.normalMapType===dr,packedNormalMap:je&&f.normalMapType===dr&&yd(f.normalMap.format),metalnessMap:Rt,roughnessMap:bt,anisotropy:Ct,anisotropyMap:Ce,clearcoat:S,clearcoatMap:d,clearcoatNormalMap:r,clearcoatRoughnessMap:P,diffuseRoughness:Pt,diffuseRoughnessMap:Z,dispersion:Ye,retroreflection:Ze,iridescence:le,iridescenceMap:z,iridescenceThicknessMap:te,sheen:at,sheenColorMap:se,sheenRoughnessMap:G,specularMap:H,specularColorMap:re,specularIntensityMap:m,transmission:Te,transmissionMap:V,thicknessMap:O,gradientMap:ae,opaque:f.transparent===!1&&f.blending===pn&&f.alphaToCoverage===!1,alphaMap:ee,alphaTest:ne,alphaHash:xe,combine:f.combine,mapUv:be&&_(f.map.channel),aoMapUv:dt&&_(f.aoMap.channel),lightMapUv:rt&&_(f.lightMap.channel),bumpMapUv:Mt&&_(f.bumpMap.channel),normalMapUv:je&&_(f.normalMap.channel),displacementMapUv:yt&&_(f.displacementMap.channel),emissiveMapUv:ft&&_(f.emissiveMap.channel),metalnessMapUv:Rt&&_(f.metalnessMap.channel),roughnessMapUv:bt&&_(f.roughnessMap.channel),anisotropyMapUv:Ce&&_(f.anisotropyMap.channel),clearcoatMapUv:d&&_(f.clearcoatMap.channel),clearcoatNormalMapUv:r&&_(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&_(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&_(f.diffuseRoughnessMap.channel),iridescenceMapUv:z&&_(f.iridescenceMap.channel),iridescenceThicknessMapUv:te&&_(f.iridescenceThicknessMap.channel),sheenColorMapUv:se&&_(f.sheenColorMap.channel),sheenRoughnessMapUv:G&&_(f.sheenRoughnessMap.channel),specularMapUv:H&&_(f.specularMap.channel),specularColorMapUv:re&&_(f.specularColorMap.channel),specularIntensityMapUv:m&&_(f.specularIntensityMap.channel),transmissionMapUv:V&&_(f.transmissionMap.channel),thicknessMapUv:O&&_(f.thicknessMap.channel),alphaMapUv:ee&&_(f.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(je||Ct),vertexNormals:!!A.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!A.attributes.uv&&(be||ee),fog:!!Y,useFog:f.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||A.attributes.normal===void 0&&je===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:D,reversedDepthBuffer:me,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ae,numSunLights:p.sun.length,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numSunLightShadows:p.sunShadowMap.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numLightProbeGrids:X.filter(ce=>ce.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&$.length>0,shadowMapType:e.shadowMap.type,toneMapping:J,decodeVideoTexture:be&&f.map.isVideoTexture===!0&&tt.getTransfer(f.map.colorSpace)===$e,decodeVideoTextureEmissive:ft&&f.emissiveMap.isVideoTexture===!0&&tt.getTransfer(f.emissiveMap.colorSpace)===$e,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ht,flipSided:f.side===At,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:we&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&f.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ue.vertexUv1s=b.has(1),Ue.vertexUv2s=b.has(2),Ue.vertexUv3s=b.has(3),b.clear(),Ue}function F(f){const p=[];if(f.shaderID?p.push(f.shaderID):(p.push(f.customVertexShaderID),p.push(f.customFragmentShaderID)),f.defines!==void 0)for(const $ in f.defines)p.push($),p.push(f.defines[$]);return f.isRawShaderMaterial===!1&&(c(p,f),u(p,f),p.push(e.outputColorSpace)),p.push(f.customProgramCacheKey),p.join()}function c(f,p){f.push(p.precision),f.push(p.outputColorSpace),f.push(p.envMapMode),f.push(p.envMapPMREM),f.push(p.envMapMaxLod),f.push(p.envMapSize),f.push(p.mapUv),f.push(p.alphaMapUv),f.push(p.lightMapUv),f.push(p.aoMapUv),f.push(p.bumpMapUv),f.push(p.normalMapUv),f.push(p.displacementMapUv),f.push(p.emissiveMapUv),f.push(p.metalnessMapUv),f.push(p.roughnessMapUv),f.push(p.anisotropyMapUv),f.push(p.clearcoatMapUv),f.push(p.clearcoatNormalMapUv),f.push(p.clearcoatRoughnessMapUv),f.push(p.diffuseRoughnessMapUv),f.push(p.iridescenceMapUv),f.push(p.iridescenceThicknessMapUv),f.push(p.sheenColorMapUv),f.push(p.sheenRoughnessMapUv),f.push(p.specularMapUv),f.push(p.specularColorMapUv),f.push(p.specularIntensityMapUv),f.push(p.transmissionMapUv),f.push(p.thicknessMapUv),f.push(p.combine),f.push(p.fogExp2),f.push(p.sizeAttenuation),f.push(p.morphTargetsCount),f.push(p.numSunLights),f.push(p.numDirLights),f.push(p.numPointLights),f.push(p.numSpotLights),f.push(p.numSpotLightMaps),f.push(p.numHemiLights),f.push(p.numRectAreaLights),f.push(p.numSunLightShadows),f.push(p.numDirLightShadows),f.push(p.numPointLightShadows),f.push(p.numSpotLightShadows),f.push(p.numSpotLightShadowsWithMaps),f.push(p.numLightProbes),f.push(p.numLightProbeGrids),f.push(p.shadowMapType),f.push(p.toneMapping),f.push(p.numClippingPlanes),f.push(p.numClipIntersection),f.push(p.depthPacking)}function u(f,p){l.disableAll(),p.instancing&&l.enable(0),p.instancingColor&&l.enable(1),p.instancingMorph&&l.enable(2),p.matcap&&l.enable(3),p.envMap&&l.enable(4),p.normalMapObjectSpace&&l.enable(5),p.normalMapTangentSpace&&l.enable(6),p.clearcoat&&l.enable(7),p.iridescence&&l.enable(8),p.alphaTest&&l.enable(9),p.vertexColors&&l.enable(10),p.vertexAlphas&&l.enable(11),p.vertexUv1s&&l.enable(12),p.vertexUv2s&&l.enable(13),p.vertexUv3s&&l.enable(14),p.vertexTangents&&l.enable(15),p.anisotropy&&l.enable(16),p.alphaHash&&l.enable(17),p.batching&&l.enable(18),p.dispersion&&l.enable(19),p.retroreflection&&l.enable(24),p.diffuseRoughness&&l.enable(25),p.batchingColor&&l.enable(20),p.gradientMap&&l.enable(21),p.packedNormalMap&&l.enable(22),p.vertexNormals&&l.enable(23),f.push(l.mask),l.disableAll(),p.fog&&l.enable(0),p.useFog&&l.enable(1),p.flatShading&&l.enable(2),p.logarithmicDepthBuffer&&l.enable(3),p.reversedDepthBuffer&&l.enable(4),p.skinning&&l.enable(5),p.morphTargets&&l.enable(6),p.morphNormals&&l.enable(7),p.morphColors&&l.enable(8),p.premultipliedAlpha&&l.enable(9),p.shadowMapEnabled&&l.enable(10),p.doubleSided&&l.enable(11),p.flipSided&&l.enable(12),p.useDepthPacking&&l.enable(13),p.dithering&&l.enable(14),p.transmission&&l.enable(15),p.sheen&&l.enable(16),p.opaque&&l.enable(17),p.pointsUvs&&l.enable(18),p.decodeVideoTexture&&l.enable(19),p.decodeVideoTextureEmissive&&l.enable(20),p.alphaToCoverage&&l.enable(21),p.numLightProbeGrids>0&&l.enable(22),p.hasPositionAttribute&&l.enable(23),f.push(l.mask)}function v(f){const p=M[f.type];let $;if(p){const y=It[p];$=ks.clone(y.uniforms)}else $=f.uniforms;return $}function L(f,p){let $=B.get(p);return $!==void 0?++$.usedTimes:($=new Pd(e,p,f,a),T.push($),B.set(p,$)),$}function x(f){if(--f.usedTimes===0){const p=T.indexOf(f);T[p]=T[T.length-1],T.pop(),B.delete(f.cacheKey),f.destroy()}}function U(f){h.remove(f)}function E(){h.dispose()}return{getParameters:R,getProgramCacheKey:F,getUniforms:v,acquireProgram:L,releaseProgram:x,releaseShaderCache:U,programs:T,dispose:E}}function Id(){let e=new WeakMap;function n(l){return e.has(l)}function t(l){let h=e.get(l);return h===void 0&&(h={},e.set(l,h)),h}function i(l){e.delete(l)}function a(l,h,b){e.get(l)[h]=b}function s(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:s}}function Nd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function fa(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function la(){const e=[];let n=0;const t=[],i=[],a=[];function s(){n=0,t.length=0,i.length=0,a.length=0}function l(M){let _=0;return M.isInstancedMesh&&(_+=2),M.isSkinnedMesh&&(_+=1),_}function h(M,_,R,F,c,u){let v=e[n];return v===void 0?(v={id:M.id,object:M,geometry:_,material:R,materialVariant:l(M),groupOrder:F,renderOrder:M.renderOrder,z:c,group:u},e[n]=v):(v.id=M.id,v.object=M,v.geometry=_,v.material=R,v.materialVariant=l(M),v.groupOrder=F,v.renderOrder=M.renderOrder,v.z=c,v.group=u),n++,v}function b(M,_,R,F,c,u,v){v.reversedDepth===!0&&(c=-c);const L=h(M,_,R,F,c,u);R.transmission>0?i.push(L):R.transparent===!0?a.push(L):t.push(L)}function T(M,_,R,F,c,u){const v=h(M,_,R,F,c,u);R.transmission>0?i.unshift(v):R.transparent===!0?a.unshift(v):t.unshift(v)}function B(M,_){t.length>1&&t.sort(M||Nd),i.length>1&&i.sort(_||fa),a.length>1&&a.sort(_||fa)}function D(){for(let M=n,_=e.length;M<_;M++){const R=e[M];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:t,transmissive:i,transparent:a,init:s,push:b,unshift:T,finish:D,sort:B}}function Fd(){let e=new WeakMap;function n(i,a){const s=e.get(i);let l;return s===void 0?(l=new la,e.set(i,[l])):a>=s.length?(l=new la,s.push(l)):l=s[a],l}function t(){e=new WeakMap}return{get:n,dispose:t}}function Od(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new We,color:new Je};break;case"SpotLight":t={position:new We,direction:new We,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new We,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new We,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new We,halfWidth:new We,halfHeight:new We};break}return e[n.id]=t,t}}}function Bd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Gd=0;function Hd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function kd(e){const n=new Od,t=Bd(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let T=0;T<9;T++)i.probe.push(new We);const a=new We,s=new gn,l=new gn;function h(T){let B=0,D=0,M=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let _=0,R=0,F=0,c=0,u=0,v=0,L=0,x=0,U=0,E=0,f=0,p=0,$=0,y=0;T.sort(Hd);for(let X=0,Y=T.length;X<Y;X++){const A=T[X],Q=A.color,q=A.intensity,k=A.distance;let ue=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===vn?ue=A.shadow.map.texture:ue=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)B+=Q.r*q,D+=Q.g*q,M+=Q.b*q;else if(A.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(A.sh.coefficients[K],q);y++}else if(A.isSunLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const j=A.shadow,ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[R]=ie,i.sunShadowMap[R]=ue;const Ae=j.getViewportCount();for(let De=0;De<Ae;De++)i.sunShadowMatrix[F+De]=j.getMatrix(De),i.sunShadowCascade[F+De]=j._cascadeData[De];F+=Ae,R++}i.sun[_]=K,_++}else if(A.isDirectionalLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const j=A.shadow,ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,i.directionalShadow[c]=ie,i.directionalShadowMap[c]=ue,i.directionalShadowMatrix[c]=A.shadow.matrix,U++}i.directional[c]=K,c++}else if(A.isSpotLight){const K=n.get(A);K.position.setFromMatrixPosition(A.matrixWorld),K.color.copy(Q).multiplyScalar(q),K.distance=k,K.coneCos=Math.cos(A.angle),K.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),K.decay=A.decay,i.spot[v]=K;const j=A.shadow;if(A.map&&(i.spotLightMap[p]=A.map,p++,j.updateMatrices(A),A.castShadow&&$++),i.spotLightMatrix[v]=j.matrix,A.castShadow){const ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,i.spotShadow[v]=ie,i.spotShadowMap[v]=ue,f++}v++}else if(A.isRectAreaLight){const K=n.get(A);K.color.copy(Q).multiplyScalar(q),K.halfWidth.set(A.width*.5,0,0),K.halfHeight.set(0,A.height*.5,0),i.rectArea[L]=K,L++}else if(A.isPointLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),K.distance=A.distance,K.decay=A.decay,A.castShadow){const j=A.shadow,ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,ie.shadowCameraNear=j.camera.near,ie.shadowCameraFar=j.camera.far,i.pointShadow[u]=ie,i.pointShadowMap[u]=ue,i.pointShadowMatrix[u]=A.shadow.matrix,E++}i.point[u]=K,u++}else if(A.isHemisphereLight){const K=n.get(A);K.skyColor.copy(A.color).multiplyScalar(q),K.groundColor.copy(A.groundColor).multiplyScalar(q),i.hemi[x]=K,x++}}L>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=B,i.ambient[1]=D,i.ambient[2]=M;const N=i.hash;(N.sunLength!==_||N.directionalLength!==c||N.pointLength!==u||N.spotLength!==v||N.rectAreaLength!==L||N.hemiLength!==x||N.numSunShadows!==R||N.numDirectionalShadows!==U||N.numPointShadows!==E||N.numSpotShadows!==f||N.numSpotMaps!==p||N.numLightProbes!==y)&&(i.sun.length=_,i.directional.length=c,i.spot.length=v,i.rectArea.length=L,i.point.length=u,i.hemi.length=x,i.sunShadow.length=R,i.sunShadowMap.length=R,i.sunShadowMatrix.length=F,i.sunShadowCascade.length=F,i.directionalShadow.length=U,i.directionalShadowMap.length=U,i.directionalShadowMatrix.length=U,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+p-$,i.spotLightMap.length=p,i.numSpotLightShadowsWithMaps=$,i.numLightProbes=y,N.sunLength=_,N.directionalLength=c,N.pointLength=u,N.spotLength=v,N.rectAreaLength=L,N.hemiLength=x,N.numSunShadows=R,N.numDirectionalShadows=U,N.numPointShadows=E,N.numSpotShadows=f,N.numSpotMaps=p,N.numLightProbes=y,i.version=Gd++)}function b(T,B){let D=0,M=0,_=0,R=0,F=0,c=0;const u=B.matrixWorldInverse;for(let v=0,L=T.length;v<L;v++){const x=T[v];if(x.isSunLight){const U=i.sun[D];U.direction.setFromMatrixPosition(x.matrixWorld),U.direction.transformDirection(u),D++}else if(x.isDirectionalLight){const U=i.directional[M];U.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),U.direction.sub(a),U.direction.transformDirection(u),M++}else if(x.isSpotLight){const U=i.spot[R];U.position.setFromMatrixPosition(x.matrixWorld),U.position.applyMatrix4(u),U.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),U.direction.sub(a),U.direction.transformDirection(u),R++}else if(x.isRectAreaLight){const U=i.rectArea[F];U.position.setFromMatrixPosition(x.matrixWorld),U.position.applyMatrix4(u),l.identity(),s.copy(x.matrixWorld),s.premultiply(u),l.extractRotation(s),U.halfWidth.set(x.width*.5,0,0),U.halfHeight.set(0,x.height*.5,0),U.halfWidth.applyMatrix4(l),U.halfHeight.applyMatrix4(l),F++}else if(x.isPointLight){const U=i.point[_];U.position.setFromMatrixPosition(x.matrixWorld),U.position.applyMatrix4(u),_++}else if(x.isHemisphereLight){const U=i.hemi[c];U.direction.setFromMatrixPosition(x.matrixWorld),U.direction.transformDirection(u),c++}}}return{setup:h,setupView:b,state:i}}function ua(e){const n=new kd(e),t=[],i=[],a=[];function s(D){B.camera=D,t.length=0,i.length=0,a.length=0}function l(D){D.isLightProbeGrid?a.push(D):t.push(D)}function h(D){i.push(D)}function b(){n.setup(t),a.sort((D,M)=>D.priority-M.priority||D.id-M.id)}function T(D){n.setupView(t,D)}const B={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:B,setupLights:b,setupLightsView:T,pushLight:l,pushShadow:h}}function Vd(e){let n=new WeakMap;function t(a,s=0){const l=n.get(a);let h;return l===void 0?(h=new ua(e),n.set(a,[h])):s>=l.length?(h=new ua(e),l.push(h)):h=l[s],h}function i(){n=new WeakMap}return{get:t,dispose:i}}const Wd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zd=`uniform sampler2D shadow_pass;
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
}`,Xd=[new We(1,0,0),new We(-1,0,0),new We(0,1,0),new We(0,-1,0),new We(0,0,1),new We(0,0,-1)],Kd=[new We(0,-1,0),new We(0,-1,0),new We(0,0,1),new We(0,0,-1),new We(0,-1,0),new We(0,-1,0)],ca=new gn,Tn=new We,vi=new We;function $d(e,n,t){let i=new ba;const a=new _t,s=new _t,l=new ct,h=new xs,b=new Ss,T={},B=t.maxTextureSize,D={[Ln]:At,[At]:Ln,[Ht]:Ht},M=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Wd,fragmentShader:zd}),_=M.clone();_.defines.HORIZONTAL_PASS=1;const R=new La;R.setAttribute("position",new Ts(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const F=new sn(R,M),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kn;let u=this.type;this.render=function(E,f,p){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||E.length===0)return;this.type===As&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kn);const $=e.getRenderTarget(),y=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),X=e.state;X.setBlending(dn),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const Y=u!==this.type;Y&&f.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(Q=>Q.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,Q=E.length;A<Q;A++){const q=E[A],k=q.shadow;if(k===void 0){Ve("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;a.copy(k.mapSize);const ue=k.getFrameExtents();a.multiply(ue),s.copy(k.mapSize),(a.x>B||a.y>B)&&(a.x>B&&(s.x=Math.floor(B/ue.x),a.x=s.x*ue.x,k.mapSize.x=s.x),a.y>B&&(s.y=Math.floor(B/ue.y),a.y=s.y*ue.y,k.mapSize.y=s.y));const K=e.state.buffers.depth.getReversed();if(k.camera._reversedDepth=K,k.map===null||Y===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===An){if(q.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ft(a.x,a.y,{format:vn,type:Wt,minFilter:wt,magFilter:wt,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new yn(a.x,a.y,Kt),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=Dn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=en,k.map.depthTexture.magFilter=en}else q.isPointLight?(k.map=new ki(a.x),k.map.depthTexture=new ya(a.x,fn)):(k.map=new Ft(a.x,a.y),k.map.depthTexture=new yn(a.x,a.y,fn)),k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=Dn,this.type===Kn?(k.map.depthTexture.compareFunction=K?Pa:Ua,k.map.depthTexture.minFilter=wt,k.map.depthTexture.magFilter=wt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=en,k.map.depthTexture.magFilter=en);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==a.x||k.map.height!==a.y)&&k.map.setSize(a.x,a.y);const j=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();q.isPointLight!==!0&&k.updateMatrices(q,p);const ie=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:p.layers;for(let Ae=0;Ae<j;Ae++){const De=k.getCamera(Ae);if(q.isPointLight){const W=k.camera,he=k.matrix,Me=q.distance||W.far;Me!==W.far&&(W.far=Me,W.updateProjectionMatrix()),Tn.setFromMatrixPosition(q.matrixWorld),W.position.copy(Tn),vi.copy(W.position),vi.add(Xd[Ae]),W.up.copy(Kd[Ae]),W.lookAt(vi),W.updateMatrixWorld(),he.makeTranslation(-Tn.x,-Tn.y,-Tn.z),ca.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ca,W.coordinateSystem,W.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)e.setRenderTarget(k.map,Ae),e.clear();else{Ae===0&&(e.setRenderTarget(k.map),e.clear());const W=k.getViewport(Ae);l.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),X.viewport(l)}i=k.getFrustum(Ae),x(f,p,De,q,ie,this.type)}k.isPointLightShadow!==!0&&this.type===An&&v(k,p),k.needsUpdate=!1}u=this.type,c.needsUpdate=!1,e.setRenderTarget($,y,N)};function v(E,f){const p=n.update(F);M.defines.VSM_SAMPLES!==E.blurSamples&&(M.defines.VSM_SAMPLES=E.blurSamples,_.defines.VSM_SAMPLES=E.blurSamples,M.needsUpdate=!0,_.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ft(a.x,a.y,{format:vn,type:Wt}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),M.uniforms.shadow_pass.value=E.map.depthTexture,M.uniforms.resolution.value.set(E.map.width,E.map.height),M.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(f,null,p,M,F,null),_.uniforms.shadow_pass.value=E.mapPass.texture,_.uniforms.resolution.value.set(E.map.width,E.map.height),_.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(f,null,p,_,F,null)}function L(E,f,p,$){let y=null;const N=p.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)y=N;else if(y=p.isPointLight===!0?b:h,e.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){const X=y.uuid,Y=f.uuid;let A=T[X];A===void 0&&(A={},T[X]=A);let Q=A[Y];Q===void 0&&(Q=y.clone(),A[Y]=Q,f.addEventListener("dispose",U)),y=Q}if(y.visible=f.visible,y.wireframe=f.wireframe,$===An?y.side=f.shadowSide!==null?f.shadowSide:f.side:y.side=f.shadowSide!==null?f.shadowSide:D[f.side],y.alphaMap=f.alphaMap,y.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,y.map=f.map,y.clipShadows=f.clipShadows,y.clippingPlanes=f.clippingPlanes,y.clipIntersection=f.clipIntersection,y.displacementMap=f.displacementMap,y.displacementScale=f.displacementScale,y.displacementBias=f.displacementBias,y.wireframeLinewidth=f.wireframeLinewidth,y.linewidth=f.linewidth,p.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const X=e.properties.get(y);X.light=p}return y}function x(E,f,p,$,y,N){if(E.visible===!1)return;if(E.layers.test(y)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===An)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,E.matrixWorld);const A=n.update(E),Q=E.material;if(Array.isArray(Q)){const q=A.groups;for(let k=0,ue=q.length;k<ue;k++){const K=q[k],j=Q[K.materialIndex];if(j&&j.visible){const ie=L(E,j,$,N);E.onBeforeShadow(e,E,f,p,A,ie,K),e.renderBufferDirect(p,null,A,ie,E,K),E.onAfterShadow(e,E,f,p,A,ie,K)}}}else if(Q.visible){const q=L(E,Q,$,N);E.onBeforeShadow(e,E,f,p,A,q,null),e.renderBufferDirect(p,null,A,q,E,null),E.onAfterShadow(e,E,f,p,A,q,null)}}const Y=E.children;for(let A=0,Q=Y.length;A<Q;A++)x(Y[A],f,p,$,y,N)}function U(E){E.target.removeEventListener("dispose",U);for(const p in T){const $=T[p],y=E.target.uuid;y in $&&($[y].dispose(),delete $[y])}}}function qd(e,n){function t(){let m=!1;const V=new ct;let O=null;const ae=new ct(0,0,0,0);return{setMask:function(ee){O!==ee&&!m&&(e.colorMask(ee,ee,ee,ee),O=ee)},setLocked:function(ee){m=ee},setClear:function(ee,ne,xe,we,J){J===!0&&(ee*=we,ne*=we,xe*=we),V.set(ee,ne,xe,we),ae.equals(V)===!1&&(e.clearColor(ee,ne,xe,we),ae.copy(V))},reset:function(){m=!1,O=null,ae.set(-1,0,0,0)}}}function i(){let m=!1,V=!1,O=null,ae=null,ee=null;return{setReversed:function(ne){if(V!==ne){const xe=n.get("EXT_clip_control");ne?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),V=ne;const we=ee;ee=null,this.setClear(we)}},getReversed:function(){return V},setTest:function(ne){ne?me(e.DEPTH_TEST):ye(e.DEPTH_TEST)},setMask:function(ne){O!==ne&&!m&&(e.depthMask(ne),O=ne)},setFunc:function(ne){if(V&&(ne=sf[ne]),ae!==ne){switch(ne){case Bs:e.depthFunc(e.NEVER);break;case Os:e.depthFunc(e.ALWAYS);break;case Fs:e.depthFunc(e.LESS);break;case or:e.depthFunc(e.LEQUAL);break;case Ns:e.depthFunc(e.EQUAL);break;case Is:e.depthFunc(e.GEQUAL);break;case Ds:e.depthFunc(e.GREATER);break;case ys:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ae=ne}},setLocked:function(ne){m=ne},setClear:function(ne){ee!==ne&&(ee=ne,V&&(ne=1-ne),e.clearDepth(ne))},reset:function(){m=!1,O=null,ae=null,ee=null,V=!1}}}function a(){let m=!1,V=null,O=null,ae=null,ee=null,ne=null,xe=null,we=null,J=null;return{setTest:function(Se){m||(Se?me(e.STENCIL_TEST):ye(e.STENCIL_TEST))},setMask:function(Se){V!==Se&&!m&&(e.stencilMask(Se),V=Se)},setFunc:function(Se,Ue,ce){(O!==Se||ae!==Ue||ee!==ce)&&(e.stencilFunc(Se,Ue,ce),O=Se,ae=Ue,ee=ce)},setOp:function(Se,Ue,ce){(ne!==Se||xe!==Ue||we!==ce)&&(e.stencilOp(Se,Ue,ce),ne=Se,xe=Ue,we=ce)},setLocked:function(Se){m=Se},setClear:function(Se){J!==Se&&(e.clearStencil(Se),J=Se)},reset:function(){m=!1,V=null,O=null,ae=null,ee=null,ne=null,xe=null,we=null,J=null}}}const s=new t,l=new i,h=new a;let b={};const T=new WeakMap;let B={},D={},M={},_=new WeakMap,R=[],F=null,c=!1,u=null,v=null,L=null,x=null,U=null,E=null,f=null,p=new Je(0,0,0),$=0,y=!1,N=null,X=null,Y=null,A=null,Q=null;const q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ue=0;const K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(K)[1]),k=ue>=1):K.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),k=ue>=2);let j=null,ie={};const Ae=e.getParameter(e.SCISSOR_BOX),De=e.getParameter(e.VIEWPORT),W=new ct().fromArray(Ae),he=new ct().fromArray(De);function Me(m,V,O,ae){const ee=new Uint8Array(4),ne=e.createTexture();e.bindTexture(m,ne),e.texParameteri(m,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(m,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let xe=0;xe<O;xe++)m===e.TEXTURE_3D||m===e.TEXTURE_2D_ARRAY?e.texImage3D(V,0,e.RGBA,1,1,ae,0,e.RGBA,e.UNSIGNED_BYTE,ee):e.texImage2D(V+xe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ee);return ne}const Re={};Re[e.TEXTURE_2D]=Me(e.TEXTURE_2D,e.TEXTURE_2D,1),Re[e.TEXTURE_CUBE_MAP]=Me(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[e.TEXTURE_2D_ARRAY]=Me(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Re[e.TEXTURE_3D]=Me(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),l.setClear(1),h.setClear(0),me(e.DEPTH_TEST),l.setFunc(or),Mt(!1),je(fr),me(e.CULL_FACE),dt(dn);function me(m){B[m]!==!0&&(e.enable(m),B[m]=!0)}function ye(m){B[m]!==!1&&(e.disable(m),B[m]=!1)}function vt(m,V){return M[m]!==V?(e.bindFramebuffer(m,V),M[m]=V,m===e.DRAW_FRAMEBUFFER&&(M[e.FRAMEBUFFER]=V),m===e.FRAMEBUFFER&&(M[e.DRAW_FRAMEBUFFER]=V),!0):!1}function be(m,V){let O=R,ae=!1;if(m){O=_.get(V),O===void 0&&(O=[],_.set(V,O));const ee=m.textures;if(O.length!==ee.length||O[0]!==e.COLOR_ATTACHMENT0){for(let ne=0,xe=ee.length;ne<xe;ne++)O[ne]=e.COLOR_ATTACHMENT0+ne;O.length=ee.length,ae=!0}}else O[0]!==e.BACK&&(O[0]=e.BACK,ae=!0);ae&&e.drawBuffers(O)}function qe(m){return F!==m?(e.useProgram(m),F=m,!0):!1}const ze={[Sn]:e.FUNC_ADD,[Jo]:e.FUNC_SUBTRACT,[Qo]:e.FUNC_REVERSE_SUBTRACT};ze[ff]=e.MIN,ze[lf]=e.MAX;const Ie={[Ca]:e.ZERO,[bn]:e.ONE,[cs]:e.SRC_COLOR,[us]:e.SRC_ALPHA,[ls]:e.SRC_ALPHA_SATURATE,[fs]:e.DST_COLOR,[ss]:e.DST_ALPHA,[os]:e.ONE_MINUS_SRC_COLOR,[as]:e.ONE_MINUS_SRC_ALPHA,[rs]:e.ONE_MINUS_DST_COLOR,[is]:e.ONE_MINUS_DST_ALPHA,[ns]:e.CONSTANT_COLOR,[ts]:e.ONE_MINUS_CONSTANT_COLOR,[es]:e.CONSTANT_ALPHA,[jo]:e.ONE_MINUS_CONSTANT_ALPHA};function dt(m,V,O,ae,ee,ne,xe,we,J,Se){if(m===dn){c===!0&&(ye(e.BLEND),c=!1);return}if(c===!1&&(me(e.BLEND),c=!0),m!==Ni){if(m!==u||Se!==y){if((v!==Sn||U!==Sn)&&(e.blendEquation(e.FUNC_ADD),v=Sn,U=Sn),Se)switch(m){case pn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case cr:e.blendFunc(e.ONE,e.ONE);break;case ur:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case lr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Qe("WebGLState: Invalid blending: ",m);break}else switch(m){case pn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case cr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ur:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lr:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",m);break}L=null,x=null,E=null,f=null,p.set(0,0,0),$=0,u=m,y=Se}return}ee=ee||V,ne=ne||O,xe=xe||ae,(V!==v||ee!==U)&&(e.blendEquationSeparate(ze[V],ze[ee]),v=V,U=ee),(O!==L||ae!==x||ne!==E||xe!==f)&&(e.blendFuncSeparate(Ie[O],Ie[ae],Ie[ne],Ie[xe]),L=O,x=ae,E=ne,f=xe),(we.equals(p)===!1||J!==$)&&(e.blendColor(we.r,we.g,we.b,J),p.copy(we),$=J),u=m,y=!1}function rt(m,V){m.side===Ht?ye(e.CULL_FACE):me(e.CULL_FACE);let O=m.side===At;V&&(O=!O),Mt(O),m.blending===pn&&m.transparent===!1?dt(dn):dt(m.blending,m.blendEquation,m.blendSrc,m.blendDst,m.blendEquationAlpha,m.blendSrcAlpha,m.blendDstAlpha,m.blendColor,m.blendAlpha,m.premultipliedAlpha),l.setFunc(m.depthFunc),l.setTest(m.depthTest),l.setMask(m.depthWrite),s.setMask(m.colorWrite);const ae=m.stencilWrite;h.setTest(ae),ae&&(h.setMask(m.stencilWriteMask),h.setFunc(m.stencilFunc,m.stencilRef,m.stencilFuncMask),h.setOp(m.stencilFail,m.stencilZFail,m.stencilZPass)),ft(m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits),m.alphaToCoverage===!0?me(e.SAMPLE_ALPHA_TO_COVERAGE):ye(e.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(m){N!==m&&(m?e.frontFace(e.CW):e.frontFace(e.CCW),N=m)}function je(m){m!==Gs?(me(e.CULL_FACE),m!==X&&(m===fr?e.cullFace(e.BACK):m===Hs?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ye(e.CULL_FACE),X=m}function yt(m){m!==Y&&(k&&e.lineWidth(m),Y=m)}function ft(m,V,O){m?(me(e.POLYGON_OFFSET_FILL),(A!==V||Q!==O)&&(A=V,Q=O,l.getReversed()&&(V=-V,O=-O),e.polygonOffset(V,O))):ye(e.POLYGON_OFFSET_FILL)}function Rt(m){m?me(e.SCISSOR_TEST):ye(e.SCISSOR_TEST)}function bt(m){m===void 0&&(m=e.TEXTURE0+q-1),j!==m&&(e.activeTexture(m),j=m)}function Ct(m,V,O){O===void 0&&(j===null?O=e.TEXTURE0+q-1:O=j);let ae=ie[O];ae===void 0&&(ae={type:void 0,texture:void 0},ie[O]=ae),(ae.type!==m||ae.texture!==V)&&(j!==O&&(e.activeTexture(O),j=O),e.bindTexture(m,V||Re[m]),ae.type=m,ae.texture=V)}function S(){const m=ie[j];m!==void 0&&m.type!==void 0&&(e.bindTexture(m.type,null),m.type=void 0,m.texture=void 0)}function Pt(){try{e.compressedTexImage2D(...arguments)}catch(m){Qe("WebGLState:",m)}}function Ye(){try{e.compressedTexImage3D(...arguments)}catch(m){Qe("WebGLState:",m)}}function Ze(){try{e.texSubImage2D(...arguments)}catch(m){Qe("WebGLState:",m)}}function le(){try{e.texSubImage3D(...arguments)}catch(m){Qe("WebGLState:",m)}}function at(){try{e.compressedTexSubImage2D(...arguments)}catch(m){Qe("WebGLState:",m)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(m){Qe("WebGLState:",m)}}function Ce(){try{e.texStorage2D(...arguments)}catch(m){Qe("WebGLState:",m)}}function d(){try{e.texStorage3D(...arguments)}catch(m){Qe("WebGLState:",m)}}function r(){try{e.texImage2D(...arguments)}catch(m){Qe("WebGLState:",m)}}function P(){try{e.texImage3D(...arguments)}catch(m){Qe("WebGLState:",m)}}function Z(m){return D[m]!==void 0?D[m]:e.getParameter(m)}function z(m,V){D[m]!==V&&(e.pixelStorei(m,V),D[m]=V)}function te(m){W.equals(m)===!1&&(e.scissor(m.x,m.y,m.z,m.w),W.copy(m))}function se(m){he.equals(m)===!1&&(e.viewport(m.x,m.y,m.z,m.w),he.copy(m))}function G(m,V){let O=T.get(V);O===void 0&&(O=new WeakMap,T.set(V,O));let ae=O.get(m);ae===void 0&&(ae=e.getUniformBlockIndex(V,m.name),e.uniformBlockBinding(V,ae,ae),O.set(m,ae))}function H(m,V,O){const ee=T.get(V).get(m);b[ee]!==O&&(e.bindBufferBase(e.UNIFORM_BUFFER,ee,O),b[ee]=O)}function re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),l.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),B={},D={},j=null,ie={},M={},b={},_=new WeakMap,R=[],F=null,c=!1,u=null,v=null,L=null,x=null,U=null,E=null,f=null,p=new Je(0,0,0),$=0,y=!1,N=null,X=null,Y=null,A=null,Q=null,W.set(0,0,e.canvas.width,e.canvas.height),he.set(0,0,e.canvas.width,e.canvas.height),s.reset(),l.reset(),h.reset()}return{buffers:{color:s,depth:l,stencil:h},enable:me,disable:ye,bindFramebuffer:vt,drawBuffers:be,useProgram:qe,setBlending:dt,setMaterial:rt,setFlipSided:Mt,setCullFace:je,setLineWidth:yt,setPolygonOffset:ft,setScissorTest:Rt,activeTexture:bt,bindTexture:Ct,unbindTexture:S,compressedTexImage2D:Pt,compressedTexImage3D:Ye,texImage2D:r,texImage3D:P,pixelStorei:z,getParameter:Z,updateUBOMapping:G,uniformBlockBinding:H,texStorage2D:Ce,texStorage3D:d,texSubImage2D:Ze,texSubImage3D:le,compressedTexSubImage2D:at,compressedTexSubImage3D:Te,scissor:te,viewport:se,reset:re}}function Yd(e,n,t,i,a,s,l){const h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,b=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),T=new _t,B=new WeakMap,D=new Set;let M;const _=new WeakMap,R=new Set,F=new FinalizationRegistry(d=>R.delete(d));let c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(d,r){return c?new OffscreenCanvas(d,r):ef("canvas")}function v(d,r,P){let Z=1;const z=Ce(d);if((z.width>P||z.height>P)&&(Z=P/Math.max(z.width,z.height)),Z<1)if(typeof HTMLImageElement<"u"&&d instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&d instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&d instanceof ImageBitmap||typeof VideoFrame<"u"&&d instanceof VideoFrame){const te=Math.floor(Z*z.width),se=Math.floor(Z*z.height);M===void 0&&(M=u(te,se));const G=r?u(te,se):M;return G.width=te,G.height=se,G.getContext("2d").drawImage(d,0,0,te,se),Ve("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+te+"x"+se+")."),G}else return"data"in d&&Ve("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),d;return d}function L(d){return d.generateMipmaps}function x(d){e.generateMipmap(d)}function U(d){return d.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:d.isWebGL3DRenderTarget?e.TEXTURE_3D:d.isWebGLArrayRenderTarget||d.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(d,r,P,Z,z,te=!1){if(d!==null){if(e[d]!==void 0)return e[d];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+d+"'")}let se;Z&&(se=n.get("EXT_texture_norm16"),se||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=r;if(r===e.RED&&(P===e.FLOAT&&(G=e.R32F),P===e.HALF_FLOAT&&(G=e.R16F),P===e.UNSIGNED_BYTE&&(G=e.R8),P===e.UNSIGNED_SHORT&&se&&(G=se.R16_EXT),P===e.SHORT&&se&&(G=se.R16_SNORM_EXT)),r===e.RED_INTEGER&&(P===e.UNSIGNED_BYTE&&(G=e.R8UI),P===e.UNSIGNED_SHORT&&(G=e.R16UI),P===e.UNSIGNED_INT&&(G=e.R32UI),P===e.BYTE&&(G=e.R8I),P===e.SHORT&&(G=e.R16I),P===e.INT&&(G=e.R32I)),r===e.RG&&(P===e.FLOAT&&(G=e.RG32F),P===e.HALF_FLOAT&&(G=e.RG16F),P===e.UNSIGNED_BYTE&&(G=e.RG8),P===e.UNSIGNED_SHORT&&se&&(G=se.RG16_EXT),P===e.SHORT&&se&&(G=se.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(P===e.UNSIGNED_BYTE&&(G=e.RG8UI),P===e.UNSIGNED_SHORT&&(G=e.RG16UI),P===e.UNSIGNED_INT&&(G=e.RG32UI),P===e.BYTE&&(G=e.RG8I),P===e.SHORT&&(G=e.RG16I),P===e.INT&&(G=e.RG32I)),r===e.RGB_INTEGER&&(P===e.UNSIGNED_BYTE&&(G=e.RGB8UI),P===e.UNSIGNED_SHORT&&(G=e.RGB16UI),P===e.UNSIGNED_INT&&(G=e.RGB32UI),P===e.BYTE&&(G=e.RGB8I),P===e.SHORT&&(G=e.RGB16I),P===e.INT&&(G=e.RGB32I)),r===e.RGBA_INTEGER&&(P===e.UNSIGNED_BYTE&&(G=e.RGBA8UI),P===e.UNSIGNED_SHORT&&(G=e.RGBA16UI),P===e.UNSIGNED_INT&&(G=e.RGBA32UI),P===e.BYTE&&(G=e.RGBA8I),P===e.SHORT&&(G=e.RGBA16I),P===e.INT&&(G=e.RGBA32I)),r===e.RGB&&(P===e.UNSIGNED_SHORT&&se&&(G=se.RGB16_EXT),P===e.SHORT&&se&&(G=se.RGB16_SNORM_EXT),P===e.UNSIGNED_INT_5_9_9_9_REV&&(G=e.RGB9_E5),P===e.UNSIGNED_INT_10F_11F_11F_REV&&(G=e.R11F_G11F_B10F)),r===e.RGBA){const H=te?za:tt.getTransfer(z);P===e.FLOAT&&(G=e.RGBA32F),P===e.HALF_FLOAT&&(G=e.RGBA16F),P===e.UNSIGNED_BYTE&&(G=H===$e?e.SRGB8_ALPHA8:e.RGBA8),P===e.UNSIGNED_SHORT&&se&&(G=se.RGBA16_EXT),P===e.SHORT&&se&&(G=se.RGBA16_SNORM_EXT),P===e.UNSIGNED_SHORT_4_4_4_4&&(G=e.RGBA4),P===e.UNSIGNED_SHORT_5_5_5_1&&(G=e.RGB5_A1)}return(G===e.R16F||G===e.R32F||G===e.RG16F||G===e.RG32F||G===e.RGBA16F||G===e.RGBA32F)&&n.get("EXT_color_buffer_float"),G}function f(d,r){let P;return d?r===null||r===fn||r===Mn?P=e.DEPTH24_STENCIL8:r===Kt?P=e.DEPTH32F_STENCIL8:r===qn&&(P=e.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):r===null||r===fn||r===Mn?P=e.DEPTH_COMPONENT24:r===Kt?P=e.DEPTH_COMPONENT32F:r===qn&&(P=e.DEPTH_COMPONENT16),P}function p(d,r){return L(d)===!0||d.isFramebufferTexture&&d.minFilter!==en&&d.minFilter!==wt?Math.log2(Math.max(r.width,r.height))+1:d.mipmaps.length>0?d.mipmaps.length:d.isCompressedTexture&&Array.isArray(d.image)?r.mipmaps.length:1}function $(d){const r=new WeakRef(d);i.get(d).__ref=r,R.add(r),F.register(d,r,r)}function y(d){const r=i.get(d).__ref;r!==void 0&&(R.delete(r),F.unregister(r))}function N(d){Y(d.target)}function X(d){A(d.target)}function Y(d){d.removeEventListener("dispose",N),y(d),q(d),d.isVideoTexture&&B.delete(d),d.isHTMLTexture&&D.delete(d)}function A(d){d.removeEventListener("dispose",X),y(d),ue(d)}function Q(){for(const d of R){const r=d.deref();r!==void 0&&(r.isRenderTarget===!0?A(r):Y(r))}R.clear(),D.clear()}function q(d){const r=i.get(d);if(r.__webglInit===void 0)return;const P=d.source,Z=_.get(P);if(Z){const z=Z[r.__cacheKey];z.usedTimes--,z.usedTimes===0&&k(d),Object.keys(Z).length===0&&_.delete(P)}i.remove(d)}function k(d){const r=i.get(d);e.deleteTexture(r.__webglTexture);const P=d.source,Z=_.get(P);delete Z[r.__cacheKey],l.memory.textures--}function ue(d){const r=i.get(d);r.__depthDisposeCallback&&r.__depthDisposeCallback();const P=d.depthTexture;if(P&&P.renderTarget===d&&Y(P),d.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(r.__webglFramebuffer[z]))for(let te=0;te<r.__webglFramebuffer[z].length;te++)e.deleteFramebuffer(r.__webglFramebuffer[z][te]);else e.deleteFramebuffer(r.__webglFramebuffer[z]);r.__webglDepthbuffer&&e.deleteRenderbuffer(r.__webglDepthbuffer[z])}else{if(Array.isArray(r.__webglFramebuffer))for(let z=0;z<r.__webglFramebuffer.length;z++)e.deleteFramebuffer(r.__webglFramebuffer[z]);else e.deleteFramebuffer(r.__webglFramebuffer);if(r.__webglDepthbuffer&&e.deleteRenderbuffer(r.__webglDepthbuffer),r.__webglMultisampledFramebuffer&&e.deleteFramebuffer(r.__webglMultisampledFramebuffer),r.__webglColorRenderbuffer)for(let z=0;z<r.__webglColorRenderbuffer.length;z++)r.__webglColorRenderbuffer[z]&&e.deleteRenderbuffer(r.__webglColorRenderbuffer[z]);r.__webglDepthRenderbuffer&&e.deleteRenderbuffer(r.__webglDepthRenderbuffer)}const Z=d.textures;for(let z=0,te=Z.length;z<te;z++){const se=i.get(Z[z]);se.__webglTexture&&(e.deleteTexture(se.__webglTexture),l.memory.textures--),i.remove(Z[z])}i.remove(d)}let K=0;function j(){K=0}function ie(){return K}function Ae(d){K=d}function De(){const d=K;return d>=a.maxTextures&&Ve("WebGLTextures: Trying to use "+(d+1)+" texture units while this GPU supports only "+a.maxTextures),K+=1,d}function W(d){const r=[];return r.push(d.wrapS),r.push(d.wrapT),r.push(d.wrapR||0),r.push(d.magFilter),r.push(d.minFilter),r.push(d.anisotropy),r.push(d.internalFormat),r.push(d.format),r.push(d.type),r.push(d.generateMipmaps),r.push(d.mipmapsAutoUpdate),r.push(d.premultiplyAlpha),r.push(d.flipY),r.push(d.unpackAlignment),r.push(d.colorSpace),r.join()}function he(d,r){const P=i.get(d);if(d.isVideoTexture&&at(d),d.isRenderTargetTexture===!1&&d.isExternalTexture!==!0&&d.version>0&&P.__version!==d.version){const Z=d.image;if(Z===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(P,d,r);return}}else d.isExternalTexture&&(P.__webglTexture=d.sourceTexture?d.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,P.__webglTexture,e.TEXTURE0+r)}function Me(d,r){const P=i.get(d);if(d.isRenderTargetTexture===!1&&d.version>0&&P.__version!==d.version){rt(P,d,r);return}else d.isExternalTexture&&(P.__webglTexture=d.sourceTexture?d.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,P.__webglTexture,e.TEXTURE0+r)}function Re(d,r){const P=i.get(d);if(d.isRenderTargetTexture===!1&&d.version>0&&P.__version!==d.version){rt(P,d,r);return}t.bindTexture(e.TEXTURE_3D,P.__webglTexture,e.TEXTURE0+r)}function me(d,r){const P=i.get(d);if(d.version>0&&P.__version!==d.version){Mt(P,d,r);return}t.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+r)}const ye={[ps]:e.REPEAT,[Ti]:e.CLAMP_TO_EDGE,[ds]:e.MIRRORED_REPEAT},vt={[en]:e.NEAREST,[hs]:e.NEAREST_MIPMAP_NEAREST,[Hn]:e.NEAREST_MIPMAP_LINEAR,[wt]:e.LINEAR,[si]:e.LINEAR_MIPMAP_NEAREST,[jt]:e.LINEAR_MIPMAP_LINEAR},be={[Ms]:e.NEVER,[wa]:e.ALWAYS,[vs]:e.LESS,[Ua]:e.LEQUAL,[gs]:e.EQUAL,[Pa]:e.GEQUAL,[_s]:e.GREATER,[ms]:e.NOTEQUAL};function qe(d,r){if(r.type===Kt&&n.has("OES_texture_float_linear")===!1&&(r.magFilter===wt||r.magFilter===si||r.magFilter===Hn||r.magFilter===jt||r.minFilter===wt||r.minFilter===si||r.minFilter===Hn||r.minFilter===jt)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(d,e.TEXTURE_WRAP_S,ye[r.wrapS]),e.texParameteri(d,e.TEXTURE_WRAP_T,ye[r.wrapT]),(d===e.TEXTURE_3D||d===e.TEXTURE_2D_ARRAY)&&e.texParameteri(d,e.TEXTURE_WRAP_R,ye[r.wrapR]),e.texParameteri(d,e.TEXTURE_MAG_FILTER,vt[r.magFilter]),e.texParameteri(d,e.TEXTURE_MIN_FILTER,vt[r.minFilter]),r.compareFunction&&(e.texParameteri(d,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(d,e.TEXTURE_COMPARE_FUNC,be[r.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(r.magFilter===en||r.minFilter!==Hn&&r.minFilter!==jt||r.type===Kt&&n.has("OES_texture_float_linear")===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){const P=n.get("EXT_texture_filter_anisotropic");e.texParameterf(d,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,a.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function ze(d,r){let P=!1;d.__webglInit===void 0&&(d.__webglInit=!0,r.addEventListener("dispose",N),$(r));const Z=r.source;let z=_.get(Z);z===void 0&&(z={},_.set(Z,z));const te=W(r);if(te!==d.__cacheKey){z[te]===void 0&&(z[te]={texture:e.createTexture(),usedTimes:0},l.memory.textures++,P=!0),z[te].usedTimes++;const se=z[d.__cacheKey];se!==void 0&&(z[d.__cacheKey].usedTimes--,se.usedTimes===0&&k(r)),d.__cacheKey=te,d.__webglTexture=z[te].texture}return P}function Ie(d,r,P){return Math.floor(Math.floor(d/P)/r)}function dt(d,r,P,Z){const te=d.updateRanges;if(te.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,P,Z,r.data);else{te.sort((m,V)=>m.start-V.start);let se=0;for(let m=1;m<te.length;m++){const V=te[se],O=te[m],ae=V.start+V.count,ee=Ie(O.start,r.width,4),ne=Ie(V.start,r.width,4);O.start<=ae+1&&ee===ne&&Ie(O.start+O.count-1,r.width,4)===ee?V.count=Math.max(V.count,O.start+O.count-V.start):(++se,te[se]=O)}te.length=se+1;const G=t.getParameter(e.UNPACK_ROW_LENGTH),H=t.getParameter(e.UNPACK_SKIP_PIXELS),re=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let m=0,V=te.length;m<V;m++){const O=te[m],ae=Math.floor(O.start/4),ee=Math.ceil(O.count/4),ne=ae%r.width,xe=Math.floor(ae/r.width),we=ee,J=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(e.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(e.TEXTURE_2D,0,ne,xe,we,J,P,Z,r.data)}d.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,G),t.pixelStorei(e.UNPACK_SKIP_PIXELS,H),t.pixelStorei(e.UNPACK_SKIP_ROWS,re)}}function rt(d,r,P){let Z=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(Z=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(Z=e.TEXTURE_3D);const z=ze(d,r),te=r.source;t.bindTexture(Z,d.__webglTexture,e.TEXTURE0+P);const se=i.get(te);if(te.version!==se.__version||z===!0){if(t.activeTexture(e.TEXTURE0+P),(typeof ImageBitmap<"u"&&r.image instanceof ImageBitmap)===!1){const J=tt.getPrimaries(tt.workingColorSpace),Se=r.colorSpace===cn?null:tt.getPrimaries(r.colorSpace),Ue=r.colorSpace===cn||J===Se?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let H=v(r.image,!1,a.maxTextureSize);H=Te(r,H);const re=s.convert(r.format,r.colorSpace),m=s.convert(r.type);let V=E(r.internalFormat,re,m,r.normalized,r.colorSpace,r.isVideoTexture);qe(Z,r);let O;const ae=r.mipmaps,ee=r.isVideoTexture!==!0,ne=se.__version===void 0||z===!0,xe=te.dataReady,we=p(r,H);if(r.isDepthTexture)V=f(r.format===tn,r.type),ne&&(ee?t.texStorage2D(e.TEXTURE_2D,1,V,H.width,H.height):t.texImage2D(e.TEXTURE_2D,0,V,H.width,H.height,0,re,m,null));else if(r.isDataTexture)if(ae.length>0){ee&&ne&&t.texStorage2D(e.TEXTURE_2D,we,V,ae[0].width,ae[0].height);for(let J=0,Se=ae.length;J<Se;J++)O=ae[J],ee?xe&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,O.width,O.height,re,m,O.data):t.texImage2D(e.TEXTURE_2D,J,V,O.width,O.height,0,re,m,O.data);r.generateMipmaps=!1}else ee?(ne&&t.texStorage2D(e.TEXTURE_2D,we,V,H.width,H.height),xe&&dt(r,H,re,m)):t.texImage2D(e.TEXTURE_2D,0,V,H.width,H.height,0,re,m,H.data);else if(r.isCompressedTexture)if(r.isCompressedArrayTexture){ee&&ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,we,V,ae[0].width,ae[0].height,H.depth);for(let J=0,Se=ae.length;J<Se;J++)if(O=ae[J],r.format!==$t)if(re!==null)if(ee){if(xe)if(r.layerUpdates.size>0){const Ue=Wr(O.width,O.height,r.format,r.type);for(const ce of r.layerUpdates){const He=O.data.subarray(ce*Ue/O.data.BYTES_PER_ELEMENT,(ce+1)*Ue/O.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,ce,O.width,O.height,1,re,He)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,O.width,O.height,H.depth,re,O.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,V,O.width,O.height,H.depth,0,O.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?xe&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,O.width,O.height,H.depth,re,m,O.data):t.texImage3D(e.TEXTURE_2D_ARRAY,J,V,O.width,O.height,H.depth,0,re,m,O.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{ee&&ne&&t.texStorage2D(e.TEXTURE_2D,we,V,ae[0].width,ae[0].height);for(let J=0,Se=ae.length;J<Se;J++)O=ae[J],r.format!==$t?re!==null?ee?xe&&t.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,O.width,O.height,re,O.data):t.compressedTexImage2D(e.TEXTURE_2D,J,V,O.width,O.height,0,O.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?xe&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,O.width,O.height,re,m,O.data):t.texImage2D(e.TEXTURE_2D,J,V,O.width,O.height,0,re,m,O.data)}else if(r.isDataArrayTexture)if(ee){if(ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,we,V,H.width,H.height,H.depth),xe)if(r.layerUpdates.size>0){const J=Wr(H.width,H.height,r.format,r.type);for(const Se of r.layerUpdates){const Ue=H.data.subarray(Se*J/H.data.BYTES_PER_ELEMENT,(Se+1)*J/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Se,H.width,H.height,1,re,m,Ue)}r.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,re,m,H.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,V,H.width,H.height,H.depth,0,re,m,H.data);else if(r.isData3DTexture)ee?(ne&&t.texStorage3D(e.TEXTURE_3D,we,V,H.width,H.height,H.depth),xe&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,re,m,H.data)):t.texImage3D(e.TEXTURE_3D,0,V,H.width,H.height,H.depth,0,re,m,H.data);else if(r.isFramebufferTexture){if(ne)if(ee)t.texStorage2D(e.TEXTURE_2D,we,V,H.width,H.height);else{let J=H.width,Se=H.height;for(let Ue=0;Ue<we;Ue++)t.texImage2D(e.TEXTURE_2D,Ue,V,J,Se,0,re,m,null),J>>=1,Se>>=1}}else if(r.isHTMLTexture){if("texElementImage2D"in e){const J=e.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),H.parentNode!==J){J.appendChild(H),D.add(r),J.onpaint=Se=>{const Ue=Se.changedElements;for(const ce of D)Ue.includes(ce.image)&&(ce.needsUpdate=!0)},J.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,H);else{const Ue=e.RGBA,ce=e.RGBA,He=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Ue,ce,He,H)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ee&&ne){const J=Ce(ae[0]);t.texStorage2D(e.TEXTURE_2D,we,V,J.width,J.height)}for(let J=0,Se=ae.length;J<Se;J++)O=ae[J],ee?xe&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,re,m,O):t.texImage2D(e.TEXTURE_2D,J,V,re,m,O);r.generateMipmaps=!1}else if(ee){if(ne){const J=Ce(H);t.texStorage2D(e.TEXTURE_2D,we,V,J.width,J.height)}xe&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,re,m,H)}else t.texImage2D(e.TEXTURE_2D,0,V,re,m,H);L(r)&&r.mipmapsAutoUpdate===!0&&x(Z),se.__version=te.version,r.onUpdate&&r.onUpdate(r)}d.__version=r.version}function Mt(d,r,P){if(r.image.length!==6)return;const Z=ze(d,r),z=r.source;t.bindTexture(e.TEXTURE_CUBE_MAP,d.__webglTexture,e.TEXTURE0+P);const te=i.get(z);if(z.version!==te.__version||Z===!0){t.activeTexture(e.TEXTURE0+P);const se=tt.getPrimaries(tt.workingColorSpace),G=r.colorSpace===cn?null:tt.getPrimaries(r.colorSpace),H=r.colorSpace===cn||se===G?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);const re=r.isCompressedTexture||r.image[0].isCompressedTexture,m=r.image[0]&&r.image[0].isDataTexture,V=[];for(let ce=0;ce<6;ce++)!re&&!m?V[ce]=v(r.image[ce],!0,a.maxCubemapSize):V[ce]=m?r.image[ce].image:r.image[ce],V[ce]=Te(r,V[ce]);const O=V[0],ae=s.convert(r.format,r.colorSpace),ee=s.convert(r.type);let ne=E(r.internalFormat,ae,ee,r.normalized,r.colorSpace);const xe=r.isVideoTexture!==!0,we=te.__version===void 0||Z===!0,J=z.dataReady;let Se=p(r,O);qe(e.TEXTURE_CUBE_MAP,r);let Ue;if(r.isDepthTexture){if(ne=f(r.format===tn,r.type),we)if(xe)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ne,O.width,O.height);else for(let ce=0;ce<6;ce++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,O.width,O.height,0,ae,ee,null)}else if(re){xe&&we&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Se,ne,O.width,O.height);for(let ce=0;ce<6;ce++){Ue=V[ce].mipmaps;for(let He=0;He<Ue.length;He++){const lt=Ue[He];r.format!==$t?ae!==null?xe?J&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,0,0,lt.width,lt.height,ae,lt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,ne,lt.width,lt.height,0,lt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,0,0,lt.width,lt.height,ae,ee,lt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,ne,lt.width,lt.height,0,ae,ee,lt.data)}}}else{if(Ue=r.mipmaps,xe&&we){Ue.length>0&&Se++;const ce=Ce(V[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Se,ne,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(m){xe?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,V[ce].width,V[ce].height,ae,ee,V[ce].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,V[ce].width,V[ce].height,0,ae,ee,V[ce].data);for(let He=0;He<Ue.length;He++){const zt=Ue[He].image[ce].image;xe?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,0,0,zt.width,zt.height,ae,ee,zt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,ne,zt.width,zt.height,0,ae,ee,zt.data)}}else{xe?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ae,ee,V[ce]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,ae,ee,V[ce]);for(let He=0;He<Ue.length;He++){const lt=Ue[He];xe?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,0,0,ae,ee,lt.image[ce]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,ne,ae,ee,lt.image[ce])}}}L(r)&&r.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),te.__version=z.version,r.onUpdate&&r.onUpdate(r)}d.__version=r.version}function je(d,r,P,Z,z,te){const se=s.convert(P.format,P.colorSpace),G=s.convert(P.type),H=E(P.internalFormat,se,G,P.normalized,P.colorSpace),re=i.get(r),m=i.get(P);if(m.__renderTarget=r,!re.__hasExternalTextures){const V=Math.max(1,r.width>>te),O=Math.max(1,r.height>>te);z===e.TEXTURE_3D||z===e.TEXTURE_2D_ARRAY?t.texImage3D(z,te,H,V,O,r.depth,0,se,G,null):t.texImage2D(z,te,H,V,O,0,se,G,null)}t.bindFramebuffer(e.FRAMEBUFFER,d),le(r)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,z,m.__webglTexture,0,Ze(r)):(z===e.TEXTURE_2D||z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Z,z,m.__webglTexture,te),t.bindFramebuffer(e.FRAMEBUFFER,null)}function yt(d,r,P){if(e.bindRenderbuffer(e.RENDERBUFFER,d),r.depthBuffer){const Z=r.depthTexture,z=Z&&Z.isDepthTexture?Z.type:null,te=f(r.stencilBuffer,z),se=r.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;le(r)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ze(r),te,r.width,r.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ze(r),te,r.width,r.height):e.renderbufferStorage(e.RENDERBUFFER,te,r.width,r.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,d)}else{const Z=r.textures;for(let z=0;z<Z.length;z++){const te=Z[z],se=s.convert(te.format,te.colorSpace),G=s.convert(te.type),H=E(te.internalFormat,se,G,te.normalized,te.colorSpace);le(r)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ze(r),H,r.width,r.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ze(r),H,r.width,r.height):e.renderbufferStorage(e.RENDERBUFFER,H,r.width,r.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ft(d,r,P){const Z=r.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,d),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const z=i.get(r.depthTexture);z.__renderTarget=r;const te=Z?r.depthTexture.image[0]:r.depthTexture.image;(!z.__webglTexture||te.width!==r.width||te.height!==r.height)&&(te.width=r.width,te.height=r.height,r.depthTexture.needsUpdate=!0),Z?me(r.depthTexture,0):he(r.depthTexture,0);const se=z.__webglTexture,G=Ze(r),H=Z?e.TEXTURE_CUBE_MAP_POSITIVE_X+P:e.TEXTURE_2D,re=r.depthTexture.format===tn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===Dn)le(r)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,H,se,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,re,H,se,0);else if(r.depthTexture.format===tn)le(r)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,H,se,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,re,H,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(d){const r=i.get(d),P=d.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==d.depthTexture){const Z=d.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),Z){const z=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,Z.removeEventListener("dispose",z)};Z.addEventListener("dispose",z),r.__depthDisposeCallback=z}r.__boundDepthTexture=Z}if(d.depthTexture&&!r.__autoAllocateDepthBuffer)if(P)for(let Z=0;Z<6;Z++)ft(r.__webglFramebuffer[Z],d,Z);else d.texture.mipmaps.length>0?ft(r.__webglFramebuffer[0],d,0):ft(r.__webglFramebuffer,d,0);else if(P){r.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[Z]),r.__webglDepthbuffer[Z]===void 0)r.__webglDepthbuffer[Z]=e.createRenderbuffer(),yt(r.__webglDepthbuffer[Z],d,!1);else{const z=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=r.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,te)}}else if(d.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),yt(r.__webglDepthbuffer,d,!1);else{const z=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,te)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function bt(d,r,P){const Z=i.get(d);r!==void 0&&je(Z.__webglFramebuffer,d,d.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),P!==void 0&&Rt(d)}function Ct(d){const r=d.texture,P=i.get(d),Z=i.get(r);d.addEventListener("dispose",X),$(d);const z=d.textures,te=d.isWebGLCubeRenderTarget===!0,se=z.length>1;if(se||(Z.__webglTexture===void 0&&(Z.__webglTexture=e.createTexture()),Z.__version=r.version,l.memory.textures++),te){P.__webglFramebuffer=[];for(let G=0;G<6;G++)if(r.mipmaps.length>0){P.__webglFramebuffer[G]=[];for(let H=0;H<r.mipmaps.length;H++)P.__webglFramebuffer[G][H]=e.createFramebuffer()}else P.__webglFramebuffer[G]=e.createFramebuffer()}else{if(r.mipmaps.length>0){P.__webglFramebuffer=[];for(let G=0;G<r.mipmaps.length;G++)P.__webglFramebuffer[G]=e.createFramebuffer()}else P.__webglFramebuffer=e.createFramebuffer();if(se)for(let G=0,H=z.length;G<H;G++){const re=i.get(z[G]);re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture(),l.memory.textures++)}if(d.samples>0&&le(d)===!1){P.__webglMultisampledFramebuffer=e.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let G=0;G<z.length;G++){const H=z[G];P.__webglColorRenderbuffer[G]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,P.__webglColorRenderbuffer[G]);const re=s.convert(H.format,H.colorSpace),m=s.convert(H.type),V=E(H.internalFormat,re,m,H.normalized,H.colorSpace,d.isXRRenderTarget===!0),O=Ze(d);e.renderbufferStorageMultisample(e.RENDERBUFFER,O,V,d.width,d.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+G,e.RENDERBUFFER,P.__webglColorRenderbuffer[G])}e.bindRenderbuffer(e.RENDERBUFFER,null),d.depthBuffer&&(P.__webglDepthRenderbuffer=e.createRenderbuffer(),yt(P.__webglDepthRenderbuffer,d,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(te){t.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),qe(e.TEXTURE_CUBE_MAP,r);for(let G=0;G<6;G++)if(r.mipmaps.length>0)for(let H=0;H<r.mipmaps.length;H++)je(P.__webglFramebuffer[G][H],d,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,H);else je(P.__webglFramebuffer[G],d,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);L(r)?x(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),t.unbindTexture()}else if(se){for(let G=0,H=z.length;G<H;G++){const re=z[G],m=i.get(re);let V=e.TEXTURE_2D;(d.isWebGL3DRenderTarget||d.isWebGLArrayRenderTarget)&&(V=d.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(V,m.__webglTexture),qe(V,re),je(P.__webglFramebuffer,d,re,e.COLOR_ATTACHMENT0+G,V,0),L(re)&&x(V)}t.unbindTexture()}else{let G=e.TEXTURE_2D;if((d.isWebGL3DRenderTarget||d.isWebGLArrayRenderTarget)&&(G=d.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(G,Z.__webglTexture),qe(G,r),r.mipmaps.length>0)for(let H=0;H<r.mipmaps.length;H++)je(P.__webglFramebuffer[H],d,r,e.COLOR_ATTACHMENT0,G,H);else je(P.__webglFramebuffer,d,r,e.COLOR_ATTACHMENT0,G,0);L(r)?x(G):r.mipmaps.length>0&&e.texParameteri(G,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),t.unbindTexture()}d.depthBuffer&&Rt(d)}function S(d){const r=d.textures;for(let P=0,Z=r.length;P<Z;P++){const z=r[P];if(L(z)&&z.mipmapsAutoUpdate===!0){const te=U(d),se=i.get(z).__webglTexture;t.bindTexture(te,se),x(te),t.unbindTexture()}}}const Pt=[];function Ye(d){if(d.samples>0){if(le(d)===!1){const r=d.textures,P=d.width,Z=d.height;let z=e.COLOR_BUFFER_BIT;const te=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=i.get(d),G=r.length>1;if(G)for(let re=0;re<r.length;re++)t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),d.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let re=0;re<r.length;re++){if(d.resolveDepthBuffer&&(d.depthBuffer&&(z|=e.DEPTH_BUFFER_BIT),d.stencilBuffer&&d.resolveStencilBuffer&&(z|=e.STENCIL_BUFFER_BIT)),G){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,se.__webglColorRenderbuffer[re]);const m=i.get(r[re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,m,0)}e.blitFramebuffer(0,0,P,Z,0,0,P,Z,z,e.NEAREST),b===!0&&(Pt.length=0,Pt.push(e.COLOR_ATTACHMENT0+re),d.depthBuffer&&d.storeMultisampledDepthBuffer===!1&&Pt.push(te),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),G)for(let re=0;re<r.length;re++){t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,se.__webglColorRenderbuffer[re]);const m=i.get(r[re]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,m,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(d.depthBuffer&&d.storeMultisampledDepthBuffer===!1&&b){const r=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[r])}}}function Ze(d){return Math.min(a.maxSamples,d.samples)}function le(d){const r=i.get(d);return d.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&r.__useRenderToTexture!==!1}function at(d){const r=l.render.frame;B.get(d)!==r&&(B.set(d,r),d.update())}function Te(d,r){const P=d.colorSpace,Z=d.format,z=d.type;return d.isCompressedTexture===!0||d.isVideoTexture===!0||P!==Oi&&P!==cn&&(tt.getTransfer(P)===$e?(Z!==$t||z!==Nt)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",P)),r}function Ce(d){return typeof HTMLImageElement<"u"&&d instanceof HTMLImageElement?(T.width=d.naturalWidth||d.width,T.height=d.naturalHeight||d.height):typeof VideoFrame<"u"&&d instanceof VideoFrame?(T.width=d.displayWidth,T.height=d.displayHeight):(T.width=d.width,T.height=d.height),T}this.allocateTextureUnit=De,this.resetTextureUnits=j,this.getTextureUnits=ie,this.setTextureUnits=Ae,this.setTexture2D=he,this.setTexture2DArray=Me,this.setTexture3D=Re,this.setTextureCube=me,this.rebindTextures=bt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=S,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=je,this.useMultisampledRTT=le,this.dispose=Q}function Zd(e,n){function t(i,a=cn){let s;const l=tt.getTransfer(a);if(i===Nt)return e.UNSIGNED_BYTE;if(i===Fa)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Oa)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ws)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===zs)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xs)return e.BYTE;if(i===Ks)return e.SHORT;if(i===qn)return e.UNSIGNED_SHORT;if(i===Va)return e.INT;if(i===fn)return e.UNSIGNED_INT;if(i===Kt)return e.FLOAT;if(i===Wt)return e.HALF_FLOAT;if(i===$s)return e.ALPHA;if(i===qs)return e.RGB;if(i===$t)return e.RGBA;if(i===Dn)return e.DEPTH_COMPONENT;if(i===tn)return e.DEPTH_STENCIL;if(i===Ys)return e.RED;if(i===Na)return e.RED_INTEGER;if(i===vn)return e.RG;if(i===Ia)return e.RG_INTEGER;if(i===Da)return e.RGBA_INTEGER;if(i===ui||i===ci||i===di||i===pi)if(l===$e)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ui)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ci)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===di)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pi)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ui)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ci)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===di)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pi)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pr||i===hr||i===mr||i===_r)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===pr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_r)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gr||i===vr||i===Mr||i===Er||i===xr||i===bi||i===Sr)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(i===gr||i===vr)return l===$e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Mr)return l===$e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Er)return s.COMPRESSED_R11_EAC;if(i===xr)return s.COMPRESSED_SIGNED_R11_EAC;if(i===bi)return s.COMPRESSED_RG11_EAC;if(i===Sr)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Tr||i===Ar||i===Rr||i===br||i===Cr||i===Pr||i===Ur||i===wr||i===Lr||i===yr||i===Dr||i===Ir||i===Nr||i===Fr)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Tr)return l===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ar)return l===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rr)return l===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===br)return l===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cr)return l===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pr)return l===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ur)return l===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wr)return l===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lr)return l===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yr)return l===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dr)return l===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ir)return l===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nr)return l===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fr)return l===$e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Or||i===Br||i===Gr)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(i===Or)return l===$e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Br)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hr||i===kr||i===Ci||i===Vr)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(i===Hr)return s.COMPRESSED_RED_RGTC1_EXT;if(i===kr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ci)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Qd=`
void main() {

gl_Position = vec4( position, 1.0 );

}`,Jd=`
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

}`;class jd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new ka(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Yt({vertexShader:Qd,fragmentShader:Jd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sn(new Ba(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ep extends Cs{constructor(n,t){super();const i=this;let a=null,s=1,l=null,h="local-floor",b=1,T=null,B=null,D=null,M=null,_=null,R=null;const F=typeof XRWebGLBinding<"u",c=new jd,u={},v=t.getContextAttributes();let L=null,x=null;const U=[],E=[],f=new _t;let p=null,$=null;const y=new fi;y.viewport=new ct;const N=new fi;N.viewport=new ct;const X=[y,N],Y=new Ps;let A=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let he=U[W];return he===void 0&&(he=new li,U[W]=he),he.getTargetRaySpace()},this.getControllerGrip=function(W){let he=U[W];return he===void 0&&(he=new li,U[W]=he),he.getGripSpace()},this.getHand=function(W){let he=U[W];return he===void 0&&(he=new li,U[W]=he),he.getHandSpace()};function q(W){const he=E.indexOf(W.inputSource);if(he===-1)return;const Me=U[he];Me!==void 0&&(Me.update(W.inputSource,W.frame,T||l),Me.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){a.removeEventListener("select",q),a.removeEventListener("selectstart",q),a.removeEventListener("selectend",q),a.removeEventListener("squeeze",q),a.removeEventListener("squeezestart",q),a.removeEventListener("squeezeend",q),a.removeEventListener("end",k),a.removeEventListener("inputsourceschange",ue);for(let W=0;W<U.length;W++){const he=E[W];he!==null&&(E[W]=null,U[W].disconnect(he))}A=null,Q=null,c.reset();for(const W in u)delete u[W];if(n.setRenderTarget(L),_=null,M=null,D=null,a=null,x=null,De.stop(),i.isPresenting=!1,n.setPixelRatio(p),n.setSize(f.width,f.height,!1),$!==null){const W=$.camera;W.fov=$.fov,W.zoom=$.zoom,W.updateProjectionMatrix(),$=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){h=W,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return T||l},this.setReferenceSpace=function(W){T=W},this.getBaseLayer=function(){return M!==null?M:_},this.getBinding=function(){return D===null&&F&&(D=new XRWebGLBinding(a,t)),D},this.getFrame=function(){return R},this.getSession=function(){return a},this.setSession=async function(W){if(a=W,a!==null){if(L=n.getRenderTarget(),a.addEventListener("select",q),a.addEventListener("selectstart",q),a.addEventListener("selectend",q),a.addEventListener("squeeze",q),a.addEventListener("squeezestart",q),a.addEventListener("squeezeend",q),a.addEventListener("end",k),a.addEventListener("inputsourceschange",ue),v.xrCompatible!==!0&&await t.makeXRCompatible(),p=n.getPixelRatio(),n.getSize(f),F&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Re=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=v.stencil?tn:Dn,Re=v.stencil?Mn:fn);const ye={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};D=this.getBinding(),M=D.createProjectionLayer(ye),a.updateRenderState({layers:[M]}),n.setPixelRatio(1),n.setSize(M.textureWidth,M.textureHeight,!1),x=new Ft(M.textureWidth,M.textureHeight,{format:$t,type:Nt,depthTexture:new yn(M.textureWidth,M.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:v.stencil,colorSpace:n.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}else{const Me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(a,t,Me),a.updateRenderState({baseLayer:_}),n.setPixelRatio(1),n.setSize(_.framebufferWidth,_.framebufferHeight,!1),x=new Ft(_.framebufferWidth,_.framebufferHeight,{format:$t,type:Nt,colorSpace:n.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(b),T=null,l=await a.requestReferenceSpace(h),De.setContext(a),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return c.getDepthTexture()};function ue(W){for(let he=0;he<W.removed.length;he++){const Me=W.removed[he],Re=E.indexOf(Me);Re>=0&&(E[Re]=null,U[Re].disconnect(Me))}for(let he=0;he<W.added.length;he++){const Me=W.added[he];let Re=E.indexOf(Me);if(Re===-1){for(let ye=0;ye<U.length;ye++)if(ye>=E.length){E.push(Me),Re=ye;break}else if(E[ye]===null){E[ye]=Me,Re=ye;break}if(Re===-1)break}const me=U[Re];me&&me.connect(Me)}}function K(W,he){he===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(he.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(a===null)return;let he=W.near,Me=W.far;c.texture!==null&&(c.depthNear>0&&(he=c.depthNear),c.depthFar>0&&(Me=c.depthFar)),Y.near=N.near=y.near=he,Y.far=N.far=y.far=Me,(A!==Y.near||Q!==Y.far)&&(a.updateRenderState({depthNear:Y.near,depthFar:Y.far}),A=Y.near,Q=Y.far),Y.layers.mask=W.layers.mask|6,y.layers.mask=Y.layers.mask&-5,N.layers.mask=Y.layers.mask&-3;const Re=W.parent,me=Y.cameras;K(Y,Re);for(let ye=0;ye<me.length;ye++)K(me[ye],Re);Y.projectionMatrix.copy(y.projectionMatrix),Y.projectionMatrixInverse.copy(y.projectionMatrixInverse),$===null&&W.isPerspectiveCamera&&($={camera:W,fov:W.fov,zoom:W.zoom}),j(W,Y,Re)};function j(W,he,Me){Me===null?W.matrix.copy(he.matrixWorld):(W.matrix.copy(Me.matrixWorld),W.matrix.invert(),W.matrix.multiply(he.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(he.projectionMatrix),W.projectionMatrixInverse.copy(he.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Us*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(M===null&&_===null))return b},this.setFoveation=function(W){b=W,M!==null&&(M.fixedFoveation=W),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=W)},this.hasDepthSensing=function(){return c.texture!==null},this.getDepthSensingMesh=function(){return c.getMesh(Y)},this.getCameraTexture=function(W){return u[W]};let ie=null;function Ae(W,he){if(B=he.getViewerPose(T||l),R=he,B!==null){const Me=B.views;_!==null&&(n.setRenderTargetFramebuffer(x,_.framebuffer),n.setRenderTarget(x));let Re=!1;Me.length!==Y.cameras.length&&(Y.cameras.length=0,Re=!0);for(let be=0;be<Me.length;be++){const qe=Me[be];let ze=null;if(_!==null)ze=_.getViewport(qe);else{const dt=D.getViewSubImage(M,qe);ze=dt.viewport,be===0&&(n.setRenderTargetTextures(x,dt.colorTexture,dt.depthStencilTexture),n.setRenderTarget(x))}let Ie=X[be];Ie===void 0&&(Ie=new fi,Ie.layers.enable(be),Ie.viewport=new ct,X[be]=Ie),Ie.matrix.fromArray(qe.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(qe.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(ze.x,ze.y,ze.width,ze.height),be===0&&(Y.matrix.copy(Ie.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Re===!0&&Y.cameras.push(Ie)}const me=a.enabledFeatures;if(me&&me.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&F){D=i.getBinding();const be=D.getDepthInformation(Me[0]);be&&be.isValid&&be.texture&&c.init(be,a.renderState)}if(me&&me.includes("camera-access")&&F){n.state.unbindTexture(),D=i.getBinding();for(let be=0;be<Me.length;be++){const qe=Me[be].camera;if(qe){let ze=u[qe];ze||(ze=new ka,u[qe]=ze);const Ie=D.getCameraImage(qe);ze.sourceTexture=Ie}}}}for(let Me=0;Me<U.length;Me++){const Re=E[Me],me=U[Me];Re!==null&&me!==void 0&&me.update(Re,he,T||l)}ie&&ie(W,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),R=null}const De=new io;De.setAnimationLoop(Ae),this.setAnimationLoop=function(W){ie=W},this.dispose=function(){}}}const tp=new gn,ho=new Oe;ho.set(-1,0,0,0,1,0,0,0,1);function np(e,n){function t(c,u){c.matrixAutoUpdate===!0&&c.updateMatrix(),u.value.copy(c.matrix)}function i(c,u){u.color.getRGB(c.fogColor.value,Ga(e)),u.isFog?(c.fogNear.value=u.near,c.fogFar.value=u.far):u.isFogExp2&&(c.fogDensity.value=u.density)}function a(c,u,v,L,x){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?s(c,u):u.isMeshLambertMaterial?(s(c,u),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(s(c,u),D(c,u)):u.isMeshPhongMaterial?(s(c,u),B(c,u),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(s(c,u),M(c,u),u.isMeshPhysicalMaterial&&_(c,u,x)):u.isMeshMatcapMaterial?(s(c,u),R(c,u)):u.isMeshDepthMaterial?s(c,u):u.isMeshDistanceMaterial?(s(c,u),F(c,u)):u.isMeshNormalMaterial?s(c,u):u.isLineBasicMaterial?(l(c,u),u.isLineDashedMaterial&&h(c,u)):u.isPointsMaterial?b(c,u,v,L):u.isSpriteMaterial?T(c,u):u.isShadowMaterial?(c.color.value.copy(u.color),c.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(c,u){c.opacity.value=u.opacity,u.color&&c.diffuse.value.copy(u.color),u.emissive&&c.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(c.map.value=u.map,t(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.bumpMap&&(c.bumpMap.value=u.bumpMap,t(u.bumpMap,c.bumpMapTransform),c.bumpScale.value=u.bumpScale,u.side===At&&(c.bumpScale.value*=-1)),u.normalMap&&(c.normalMap.value=u.normalMap,t(u.normalMap,c.normalMapTransform),c.normalScale.value.copy(u.normalScale),u.side===At&&c.normalScale.value.negate()),u.displacementMap&&(c.displacementMap.value=u.displacementMap,t(u.displacementMap,c.displacementMapTransform),c.displacementScale.value=u.displacementScale,c.displacementBias.value=u.displacementBias),u.emissiveMap&&(c.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,c.emissiveMapTransform)),u.specularMap&&(c.specularMap.value=u.specularMap,t(u.specularMap,c.specularMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest);const v=n.get(u),L=v.envMap,x=v.envMapRotation;L&&(c.envMap.value=L,c.envMapRotation.value.setFromMatrix4(tp.makeRotationFromEuler(x)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&c.envMapRotation.value.premultiply(ho),c.reflectivity.value=u.reflectivity,c.ior.value=u.ior,c.refractionRatio.value=u.refractionRatio),u.lightMap&&(c.lightMap.value=u.lightMap,c.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,c.lightMapTransform)),u.aoMap&&(c.aoMap.value=u.aoMap,c.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,c.aoMapTransform))}function l(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform))}function h(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale}function b(c,u,v,L){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*v,c.scale.value=L*.5,u.map&&(c.map.value=u.map,t(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)}function T(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)}function B(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)}function D(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)}function M(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)}function _(c,u,v){c.ior.value=u.ior,u.diffuseRoughness>0&&(c.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===At&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.retroreflectivity>0&&(c.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=v.texture,c.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,c.specularIntensityMapTransform))}function R(c,u){u.matcap&&(c.matcap.value=u.matcap)}function F(c,u){const v=n.get(u).light;c.referencePosition.value.setFromMatrixPosition(v.matrixWorld),c.nearDistance.value=v.shadow.camera.near,c.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function ip(e,n,t,i){let a={},s={};function l(v,L){const x=L.program;i.uniformBlockBinding(v,x,a[v.id])}function h(v,L){let x=a[v.id];x===void 0&&(R(v),x=b(v),a[v.id]=x,v.addEventListener("dispose",c));const U=L.program;i.updateUBOMapping(v,U);const E=n.render.frame;s[v.id]!==E&&(T(v),s[v.id]=E)}function b(v){const L=e.createBuffer(),x=v.__size,U=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,L),e.bufferData(e.UNIFORM_BUFFER,x,U),e.bindBuffer(e.UNIFORM_BUFFER,null),L}function T(v){const L=a[v.id],x=v.uniforms,U=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,L);for(let E=0,f=x.length;E<f;E++){const p=x[E];if(Array.isArray(p))for(let $=0,y=p.length;$<y;$++)B(p[$],E,$,U);else B(p,E,0,U)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function B(v,L,x,U){if(M(v,L,x,U)===!0){const E=v.__offset,f=v.value;if(Array.isArray(f)){let p=0;for(let $=0;$<f.length;$++){const y=f[$],N=F(y,!0);D(y,v.__data,p),p+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else D(f,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,v.__data)}}function D(v,L,x){typeof v=="number"||typeof v=="boolean"?L[x]=v:v.isMatrix3?(L[x]=v.elements[0],L[x+1]=v.elements[1],L[x+2]=v.elements[2],L[x+3]=0,L[x+4]=v.elements[3],L[x+5]=v.elements[4],L[x+6]=v.elements[5],L[x+7]=0,L[x+8]=v.elements[6],L[x+9]=v.elements[7],L[x+10]=v.elements[8],L[x+11]=0):ArrayBuffer.isView(v)?L.set(v.subarray(0,L.length-x),x):v.toArray(L,x)}function M(v,L,x,U){const E=v.value,f=L+"_"+x;if(Array.isArray(E)){U[f]===void 0&&(U[f]=[]);const p=U[f];let $=!1;for(let y=0;y<E.length;y++)_(E[y],p,y)===!0&&($=!0);return $}return _(E,U,f)}function _(v,L,x){if(L[x]===void 0)return typeof v=="number"||typeof v=="boolean"?L[x]=v:ArrayBuffer.isView(v)?L[x]=v.slice():L[x]=v.clone(),!0;{const U=L[x];if(typeof v=="number"||typeof v=="boolean"){if(U!==v)return L[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(U.equals(v)===!1)return U.copy(v),!0}}return!1}function R(v){const L=v.uniforms;let x=0;const U=16;for(let f=0,p=L.length;f<p;f++){const $=Array.isArray(L[f])?L[f]:[L[f]];for(let y=0,N=$.length;y<N;y++){const X=$[y],Y=Array.isArray(X.value)?X.value:[X.value],A=Array.isArray(L[f])||Array.isArray(X.value);let Q=x;for(let k=0,ue=Y.length;k<ue;k++){const K=Y[k],j=F(K,A),ie=x%U,Ae=ie%j.boundary,De=ie+Ae;x+=Ae,De!==0&&U-De<j.storage&&(x+=U-De),k===0&&(Q=x),x+=j.storage}const q=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new q((x-Q)/Float32Array.BYTES_PER_ELEMENT),X.__offset=Q}}const E=x%U;return E>0&&(x+=U-E),v.__size=x,v.__cache={},this}function F(v,L){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),L===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function c(v){const L=v.target;L.removeEventListener("dispose",c),e.deleteBuffer(a[L.id]),delete a[L.id],delete s[L.id]}function u(){for(const v in a)e.deleteBuffer(a[v]);a={},s={}}return{bind:l,update:h,dispose:u}}const rp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Dt=null;function ap(){return Dt===null&&(Dt=new ws(rp,16,16,vn,Wt),Dt.name="DFG_LUT",Dt.minFilter=wt,Dt.magFilter=wt,Dt.wrapS=Ti,Dt.wrapT=Ti,Dt.generateMipmaps=!1,Dt.needsUpdate=!0),Dt}class op{constructor(n={}){const{canvas:t=Ko(),context:i=null,depth:a=!0,stencil:s=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:b=!0,preserveDrawingBuffer:T=!1,powerPreference:B="default",failIfMajorPerformanceCaveat:D=!1,reversedDepthBuffer:M=!1,outputBufferType:_=Nt}=n;this.isWebGLRenderer=!0;let R;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=i.getContextAttributes().alpha}else R=l;const F=_,c=new Set([Da,Ia,Na]),u=new Set([Nt,fn,qn,Mn,Fa,Oa]),v=new Uint32Array(4),L=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let U=null,E=null;const f=[],p=[];let $=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let N=!1,X=null,Y=null,A=null,Q=null;this._outputColorSpace=$o;let q=0,k=0,ue=null,K=-1,j=null;const ie=new ct,Ae=new ct;let De=null;const W=new Je(0);let he=0,Me=t.width,Re=t.height,me=1,ye=null,vt=null;const be=new ct(0,0,Me,Re),qe=new ct(0,0,Me,Re);let ze=!1;const Ie=new ba,dt=new Yo;let rt=!1,Mt=!1;const je=new gn,yt=new We,ft=new ct,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function Ct(){return ue===null?me:1}let S=i;function Pt(o,g){return t.getContext(o,g)}let Ye,Ze,le,at,Te,Ce,d,r,P,Z,z,te,se,G,H,re,m,V,O,ae,ee,ne,xe;try{const o={alpha:!0,depth:a,stencil:s,antialias:h,premultipliedAlpha:b,preserveDrawingBuffer:T,powerPreference:B,failIfMajorPerformanceCaveat:D};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qo}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ce,!1),S===null){const g="webgl2";if(S=Pt(g,o),S===null)throw Pt(g)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(o){throw t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Qe("WebGLRenderer: "+o.message),o}function we(){Ye=new lc(S),Ye.init(),ee=new Zd(S,Ye),Ze=new Ju(S,Ye,n,ee),le=new qd(S,Ye),Ze.reversedDepthBuffer&&M&&le.buffers.depth.setReversed(!0),Y=S.createFramebuffer(),A=S.createFramebuffer(),Q=S.createFramebuffer(),at=new dc(S),Te=new Id,Ce=new Yd(S,Ye,le,Te,Ze,ee,at),d=new fc(y),r=new hf(S),ne=new Zu(S,r),P=new uc(S,r,at,ne),Z=new hc(S,P,r,ne,at),V=new pc(S,Ze,Ce),H=new ju(Te),z=new Dd(y,d,Ye,Ze,ne,H),te=new np(y,Te),se=new Fd,G=new Vd(Ye),m=new Yu(y,d,le,Z,R,b),re=new $d(y,Z,Ze),xe=new ip(S,at,Ze,le),O=new Qu(S,Ye,at),ae=new cc(S,Ye,at),at.programs=z.programs,y.capabilities=Ze,y.extensions=Ye,y.properties=Te,y.renderLists=se,y.shadowMap=re,y.state=le,y.info=at}F!==Nt&&($=new _c(F,t.width,t.height,h,a,s));const J=new ep(y,S);this.xr=J,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){const o=Ye.get("WEBGL_lose_context");o&&o.loseContext()},this.forceContextRestore=function(){const o=Ye.get("WEBGL_lose_context");o&&o.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(o){o!==void 0&&(me=o,this.setSize(Me,Re,!1))},this.getSize=function(o){return o.set(Me,Re)},this.setSize=function(o,g,I=!0){if(J.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=o,Re=g,t.width=Math.floor(o*me),t.height=Math.floor(g*me),I===!0&&(t.style.width=o+"px",t.style.height=g+"px"),$!==null&&$.setSize(t.width,t.height),this.setViewport(0,0,o,g)},this.getDrawingBufferSize=function(o){return o.set(Me*me,Re*me).floor()},this.setDrawingBufferSize=function(o,g,I){Me=o,Re=g,me=I,t.width=Math.floor(o*I),t.height=Math.floor(g*I),this.setViewport(0,0,o,g)},this.setEffects=function(o){if(F===Nt){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(o){for(let g=0;g<o.length;g++)if(o[g].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(o||[])},this.getCurrentViewport=function(o){return o.copy(ie)},this.getViewport=function(o){return o.copy(be)},this.setViewport=function(o,g,I,C){o.isVector4?be.set(o.x,o.y,o.z,o.w):be.set(o,g,I,C),le.viewport(ie.copy(be).multiplyScalar(Ct()).round())},this.getScissor=function(o){return o.copy(qe)},this.setScissor=function(o,g,I,C){o.isVector4?qe.set(o.x,o.y,o.z,o.w):qe.set(o,g,I,C),le.scissor(Ae.copy(qe).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(o){le.setScissorTest(ze=o)},this.setOpaqueSort=function(o){ye=o},this.setTransparentSort=function(o){vt=o},this.getClearColor=function(o){return o.copy(m.getClearColor())},this.setClearColor=function(){m.setClearColor(...arguments)},this.getClearAlpha=function(){return m.getClearAlpha()},this.setClearAlpha=function(){m.setClearAlpha(...arguments)},this.clear=function(o=!0,g=!0,I=!0){let C=0;if(o){let w=!1;if(ue!==null){const fe=ue.texture.format;w=c.has(fe)}if(w){const fe=ue.texture.type,_e=u.has(fe),oe=m.getClearColor(),pe=m.getClearAlpha(),Ee=oe.r,Pe=oe.g,Ne=oe.b;_e?(v[0]=Ee,v[1]=Pe,v[2]=Ne,v[3]=pe,S.clearBufferuiv(S.COLOR,0,v)):(L[0]=Ee,L[1]=Pe,L[2]=Ne,L[3]=pe,S.clearBufferiv(S.COLOR,0,L))}else C|=S.COLOR_BUFFER_BIT}g&&(C|=S.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),I&&(C|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&S.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(o){o.setRenderer(this),X=o},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),m.dispose(),se.dispose(),G.dispose(),Ce.dispose(),Te.dispose(),d.dispose(),Z.dispose(),P.dispose(),ne.dispose(),xe.dispose(),z.dispose(),J.dispose(),J.removeEventListener("sessionstart",qi),J.removeEventListener("sessionend",Yi),Zt.stop()};function Se(o){o.preventDefault(),rr("WebGLRenderer: Context Lost."),N=!0}function Ue(){rr("WebGLRenderer: Context Restored."),N=!1;const o=at.autoReset,g=re.enabled,I=re.autoUpdate,C=re.needsUpdate,w=re.type;we(),at.autoReset=o,re.enabled=g,re.autoUpdate=I,re.needsUpdate=C,re.type=w}function ce(o){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",o.statusMessage)}function He(o){const g=o.target;g.removeEventListener("dispose",He),lt(g)}function lt(o){zt(o),Te.remove(o)}function zt(o){const g=Te.get(o).programs;g!==void 0&&(g.forEach(function(I){z.releaseProgram(I)}),o.isShaderMaterial&&z.releaseShaderCache(o))}this.renderBufferDirect=function(o,g,I,C,w,fe){g===null&&(g=Rt);const _e=w.isMesh&&w.matrixWorld.determinantAffine()<0,oe=Wo(o,g,I,C,w);le.setMaterial(C,_e);let pe=I.index,Ee=1;if(C.wireframe===!0){if(pe=P.getWireframeAttribute(I),pe===void 0)return;Ee=2}const Pe=I.drawRange,Ne=I.attributes.position;let ge=Pe.start*Ee,Fe=(Pe.start+Pe.count)*Ee;fe!==null&&(ge=Math.max(ge,fe.start*Ee),Fe=Math.min(Fe,(fe.start+fe.count)*Ee)),pe!==null?(ge=Math.max(ge,0),Fe=Math.min(Fe,pe.count)):Ne!=null&&(ge=Math.max(ge,0),Fe=Math.min(Fe,Ne.count));const it=Fe-ge;if(it<0||it===1/0)return;ne.setup(w,C,oe,I,pe);let Ke,Xe=O;if(pe!==null&&(Ke=r.get(pe),Xe=ae,Xe.setIndex(Ke)),w.isMesh)C.wireframe===!0?(le.setLineWidth(C.wireframeLinewidth*Ct()),Xe.setMode(S.LINES)):Xe.setMode(S.TRIANGLES);else if(w.isLine){let ht=C.linewidth;ht===void 0&&(ht=1),le.setLineWidth(ht*Ct()),w.isLineSegments?Xe.setMode(S.LINES):w.isLineLoop?Xe.setMode(S.LINE_LOOP):Xe.setMode(S.LINE_STRIP)}else w.isPoints?Xe.setMode(S.POINTS):w.isSprite&&Xe.setMode(S.TRIANGLES);if(w.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Xe.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{const ht=w._multiDrawStarts,ve=w._multiDrawCounts,gt=w._multiDrawCount,Ge=pe?r.get(pe).bytesPerElement:1,Qt=Te.get(C).currentProgram.getUniforms();for(let mt=0;mt<gt;mt++)Qt.setValue(S,"_gl_DrawID",mt),Xe.render(ht[mt]/Ge,ve[mt])}else if(w.isInstancedMesh)Xe.renderInstances(ge,it,w.count);else if(I.isInstancedBufferGeometry){const ht=I._maxInstanceCount!==void 0?I._maxInstanceCount:1/0,ve=Math.min(I.instanceCount,ht);Xe.renderInstances(ge,it,ve)}else Xe.render(ge,it)};function $i(o,g,I,C){X!==null&&o.isNodeMaterial&&X.setObject(C,o),rt===!0&&H.setState(o,I,!1),o.transparent===!0&&o.side===Ht&&o.forceSinglePass===!1?(o.side=At,o.needsUpdate=!0,xn(o,g,C),o.side=Ln,o.needsUpdate=!0,xn(o,g,C),o.side=Ht):xn(o,g,C)}this.compile=function(o,g,I=null){I===null&&(I=o),X!==null&&X.renderStart(o,g,I),E=G.get(I),E.init(g),p.push(E),I.traverseVisible(function(w){w.isLight&&w.layers.test(g.layers)&&(E.pushLight(w),w.castShadow&&E.pushShadow(w))}),o!==I&&o.traverseVisible(function(w){w.isLight&&w.layers.test(g.layers)&&(E.pushLight(w),w.castShadow&&E.pushShadow(w))}),E.setupLights(),X!==null&&X.updateLights(E.state.lightsArray),Mt=this.localClippingEnabled,rt=H.init(this.clippingPlanes,Mt),rt===!0&&H.setGlobalState(this.clippingPlanes,g),X!==null&&re.render(E.state.shadowsArray,I,g);const C=new Set;return o.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;const fe=w.material;if(fe)if(Array.isArray(fe))for(let _e=0;_e<fe.length;_e++){const oe=fe[_e];$i(oe,I,g,w),C.add(oe)}else $i(fe,I,g,w),C.add(fe)}),E=p.pop(),X!==null&&X.renderEnd(),C},this.compileAsync=function(o,g,I=null){const C=this.compile(o,g,I);return new Promise(w=>{function fe(){if(C.forEach(function(_e){const pe=Te.get(_e).currentProgram;(pe===void 0||pe.isReady())&&C.delete(_e)}),C.size===0){w(o);return}setTimeout(fe,10)}Ye.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let ai=null;function ko(o){ai&&ai(o)}function qi(){Zt.stop()}function Yi(){Zt.start()}const Zt=new io;Zt.setAnimationLoop(ko),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(o){ai=o,J.setAnimationLoop(o),o===null?Zt.stop():Zt.start()},J.addEventListener("sessionstart",qi),J.addEventListener("sessionend",Yi),this.render=function(o,g){if(g!==void 0&&g.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;X!==null&&X.renderStart(o,g);const I=J.enabled===!0&&J.isPresenting===!0,C=$!==null&&(ue===null||I)&&$.begin(y,ue);if(o.matrixWorldAutoUpdate===!0&&o.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(g),g=J.getCamera()),o.isScene===!0&&o.onBeforeRender(y,o,g,ue),E=G.get(o,p.length),E.init(g),E.state.textureUnits=Ce.getTextureUnits(),p.push(E),je.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),g.isArrayCamera?dt.setFromArrayCamera(g):Ie.setFromProjectionMatrix(je,ar,g.reversedDepth),Mt=this.localClippingEnabled,rt=H.init(this.clippingPlanes,Mt),U=se.get(o,f.length),U.init(),f.push(U),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){const _e=y.xr.getDepthSensingMesh();_e!==null&&oi(_e,g,-1/0,y.sortObjects)}oi(o,g,0,y.sortObjects),U.finish(),X!==null&&X.updateLights(E.state.lightsArray),y.sortObjects===!0&&U.sort(ye,vt),bt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,bt&&m.addToRenderList(U,o),this.info.autoReset===!0&&this.info.reset(),rt===!0&&H.beginShadows();const w=E.state.shadowsArray;if(re.render(w,o,g),rt===!0&&H.endShadows(),(C&&$.hasRenderPass())===!1){const _e=U.opaque,oe=U.transmissive;if(E.setupLights(),g.isArrayCamera){const pe=g.cameras;if(oe.length>0)for(let Ee=0,Pe=pe.length;Ee<Pe;Ee++){const Ne=pe[Ee];Qi(_e,oe,o,Ne)}bt&&m.render(o);for(let Ee=0,Pe=pe.length;Ee<Pe;Ee++){const Ne=pe[Ee];Zi(U,o,Ne,Ne.viewport)}}else oe.length>0&&Qi(_e,oe,o,g),bt&&m.render(o),Zi(U,o,g)}ue!==null&&k===0&&(Ce.updateMultisampleRenderTarget(ue),Ce.updateRenderTargetMipmap(ue)),C&&$.end(y),o.isScene===!0&&o.onAfterRender(y,o,g),ne.resetDefaultState(),K=-1,j=null,p.pop(),p.length>0?(E=p[p.length-1],Ce.setTextureUnits(E.state.textureUnits),rt===!0&&H.setGlobalState(y.clippingPlanes,E.state.camera)):E=null,f.pop(),f.length>0?U=f[f.length-1]:U=null,X!==null&&X.renderEnd()};function oi(o,g,I,C){if(o.visible===!1)return;if(o.layers.test(g.layers)){if(o.isGroup)I=o.renderOrder;else if(o.isLOD)o.autoUpdate===!0&&o.update(g);else if(o.isLight)E.pushLight(o),o.castShadow&&E.pushShadow(o);else if(o.isSprite){const _e=g.isArrayCamera?dt:Ie;if(!o.frustumCulled||o.intersectsFrustum(_e)){C&&ft.setFromMatrixPosition(o.matrixWorld).applyMatrix4(je);const oe=Z.update(o),pe=o.material;pe.visible&&U.push(o,oe,pe,I,ft.z,null,g)}}else if(o.isMesh||o.isLine||o.isPoints){const _e=g.isArrayCamera?dt:Ie;if(!o.frustumCulled||o.intersectsFrustum(_e)){const oe=Z.update(o),pe=o.material;if(C&&(o.boundingSphere!==void 0?(o.boundingSphere===null&&o.computeBoundingSphere(),ft.copy(o.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),ft.copy(oe.boundingSphere.center)),ft.applyMatrix4(o.matrixWorld).applyMatrix4(je)),Array.isArray(pe)){const Ee=oe.groups;for(let Pe=0,Ne=Ee.length;Pe<Ne;Pe++){const ge=Ee[Pe],Fe=pe[ge.materialIndex];Fe&&Fe.visible&&U.push(o,oe,Fe,I,ft.z,ge,g)}}else pe.visible&&U.push(o,oe,pe,I,ft.z,null,g)}}}const fe=o.children;for(let _e=0,oe=fe.length;_e<oe;_e++)oi(fe[_e],g,I,C)}function Zi(o,g,I,C){const{opaque:w,transmissive:fe,transparent:_e}=o;E.setupLightsView(I),rt===!0&&H.setGlobalState(y.clippingPlanes,I),C&&le.viewport(ie.copy(C)),w.length>0&&Bn(w,g,I),fe.length>0&&Bn(fe,g,I),_e.length>0&&Bn(_e,g,I),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Qi(o,g,I,C){if((I.isScene===!0?I.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[C.id]===void 0){const ge=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[C.id]=new Ft(1,1,{generateMipmaps:!0,type:ge?Wt:Nt,minFilter:jt,samples:Math.max(4,Ze.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const fe=E.state.transmissionRenderTarget[C.id],_e=C.viewport||ie;fe.setSize(_e.z*y.transmissionResolutionScale,_e.w*y.transmissionResolutionScale);const oe=y.getRenderTarget(),pe=y.getActiveCubeFace(),Ee=y.getActiveMipmapLevel();y.setRenderTarget(fe),y.getClearColor(W),he=y.getClearAlpha(),he<1&&y.setClearColor(16777215,.5),y.clear(),bt&&m.render(I);const Pe=y.toneMapping;y.toneMapping=Vt;const Ne=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),E.setupLightsView(C),rt===!0&&H.setGlobalState(y.clippingPlanes,C),Bn(o,I,C),Ce.updateMultisampleRenderTarget(fe),Ce.updateRenderTargetMipmap(fe),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Fe=0,it=g.length;Fe<it;Fe++){const Ke=g[Fe],{object:Xe,geometry:ht,material:ve,group:gt}=Ke;if(ve.side===Ht&&Xe.layers.test(C.layers)){const Ge=ve.side;ve.side=At,ve.needsUpdate=!0,Ji(Xe,I,C,ht,ve,gt),ve.side=Ge,ve.needsUpdate=!0,ge=!0}}ge===!0&&(Ce.updateMultisampleRenderTarget(fe),Ce.updateRenderTargetMipmap(fe))}y.setRenderTarget(oe,pe,Ee),y.setClearColor(W,he),Ne!==void 0&&(C.viewport=Ne),y.toneMapping=Pe}function Bn(o,g,I){const C=g.isScene===!0?g.overrideMaterial:null;for(let w=0,fe=o.length;w<fe;w++){const _e=o[w],{object:oe,geometry:pe,group:Ee}=_e;let Pe=_e.material;Pe.allowOverride===!0&&C!==null&&(Pe=C),oe.layers.test(I.layers)&&Ji(oe,g,I,pe,Pe,Ee)}}function Ji(o,g,I,C,w,fe){X!==null&&w.isNodeMaterial&&X.setObject(o,w),o.onBeforeRender(y,g,I,C,w,fe),o.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,o.matrixWorld),o.normalMatrix.getNormalMatrix(o.modelViewMatrix),w.onBeforeRender(y,g,I,C,o,fe),w.transparent===!0&&w.side===Ht&&w.forceSinglePass===!1?(w.side=At,w.needsUpdate=!0,y.renderBufferDirect(I,g,C,w,o,fe),w.side=Ln,w.needsUpdate=!0,y.renderBufferDirect(I,g,C,w,o,fe),w.side=Ht):y.renderBufferDirect(I,g,C,w,o,fe),o.onAfterRender(y,g,I,C,w,fe)}function ji(o){let g=0;for(const I of o)I.texture!==null&&g++;return g}function xn(o,g,I){g.isScene!==!0&&(g=Rt);const C=Te.get(o),w=E.state.lights,fe=E.state.shadowsArray,_e=w.state.version,oe=z.getParameters(o,w.state,fe,g,I,E.state.lightProbeGridArray),pe=z.getProgramCacheKey(oe);let Ee=C.programs;C.environment=o.isMeshStandardMaterial||o.isMeshLambertMaterial||o.isMeshPhongMaterial?g.environment:null,C.fog=g.fog;const Pe=o.isMeshStandardMaterial||o.isMeshLambertMaterial&&!o.envMap||o.isMeshPhongMaterial&&!o.envMap;C.envMap=d.get(o.envMap||C.environment,Pe),C.envMapRotation=C.environment!==null&&o.envMap===null?g.environmentRotation:o.envMapRotation,Ee===void 0&&(o.addEventListener("dispose",He),Ee=new Map,C.programs=Ee,C.programVariants=new Map);let Ne=Ee.get(pe);if(Ne!==void 0){if(C.currentProgram===Ne&&C.lightsStateVersion===_e)return tr(o,oe),Ne}else oe.uniforms=z.getUniforms(o),X!==null&&o.isNodeMaterial&&X.build(o,I,oe),o.onBeforeCompile(oe,y),Ne=z.acquireProgram(oe,pe),Ee.set(pe,Ne),C.uniforms=oe.uniforms;const ge=C.uniforms;return(!o.isShaderMaterial&&!o.isRawShaderMaterial||o.clipping===!0)&&(ge.clippingPlanes=H.uniform),tr(o,oe),C.needsLights=Xo(o),C.lightsStateVersion=_e,C.needsLights&&(ge.ambientLightColor.value=w.state.ambient,ge.lightProbe.value=w.state.probe,ge.sunLights.value=w.state.sun,ge.sunLightShadows.value=w.state.sunShadow,ge.directionalLights.value=w.state.directional,ge.directionalLightShadows.value=w.state.directionalShadow,ge.spotLights.value=w.state.spot,ge.spotLightShadows.value=w.state.spotShadow,ge.rectAreaLights.value=w.state.rectArea,ge.ltc_1.value=w.state.rectAreaLTC1,ge.ltc_2.value=w.state.rectAreaLTC2,ge.pointLights.value=w.state.point,ge.pointLightShadows.value=w.state.pointShadow,ge.hemisphereLights.value=w.state.hemi,ge.sunShadowMatrix.value=w.state.sunShadowMatrix,ge.sunShadowCascade.value=w.state.sunShadowCascade,ge.directionalShadowMatrix.value=w.state.directionalShadowMatrix,ge.spotLightMatrix.value=w.state.spotLightMatrix,ge.spotLightMap.value=w.state.spotLightMap,ge.pointShadowMatrix.value=w.state.pointShadowMatrix),C.numLightProbeGrids=ji(E.state.lightProbeGridArray),C.currentProgram=Ne,C.uniformsList=null,Ne}function Vo(o,g,I,C,w){const fe=Te.get(o),_e=fe.currentProgram.id+","+C+","+w;let oe=fe.programVariants.get(_e);return oe===void 0?(oe=xn(o,g,I),fe.programVariants.set(_e,oe)):(fe.currentProgram=oe,fe.uniformsList=null,fe.outputColorSpace=C,fe.toneMapping=w),oe}function er(o){if(o.uniformsList===null){const g=o.currentProgram.getUniforms();o.uniformsList=$n.seqWithValue(g.seq,o.uniforms)}return o.uniformsList}function tr(o,g){const I=Te.get(o);I.outputColorSpace=g.outputColorSpace,I.batching=g.batching,I.batchingColor=g.batchingColor,I.instancing=g.instancing,I.instancingColor=g.instancingColor,I.instancingMorph=g.instancingMorph,I.skinning=g.skinning,I.morphTargets=g.morphTargets,I.morphNormals=g.morphNormals,I.morphColors=g.morphColors,I.morphTargetsCount=g.morphTargetsCount,I.numClippingPlanes=g.numClippingPlanes,I.numIntersection=g.numClipIntersection,I.vertexAlphas=g.vertexAlphas,I.vertexTangents=g.vertexTangents,I.toneMapping=g.toneMapping}function Wo(o,g,I,C,w){g.isScene!==!0&&(g=Rt),Ce.resetTextureUnits();const fe=g.fog,_e=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?g.environment:null,oe=ue===null?y.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:tt.workingColorSpace,pe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,Ee=d.get(C.envMap||_e,pe),Pe=C.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,Ne=!!I.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),ge=!!I.morphAttributes.position,Fe=!!I.morphAttributes.normal,it=!!I.morphAttributes.color;let Ke=Vt;C.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Ke=y.toneMapping);const Xe=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ht=Xe!==void 0?Xe.length:0,ve=Te.get(C),gt=E.state.lights;if(rt===!0&&(Mt===!0||o!==j)){const et=o===j&&C.id===K;H.setState(C,o,et)}let Ge=!1,Qt=!1;C.version===ve.__version?ve.needsLights&&ve.lightsStateVersion!==gt.state.version||w.isBatchedMesh&&ve.batching===!1||!w.isBatchedMesh&&ve.batching===!0||w.isBatchedMesh&&ve.batchingColor===!0&&w._colorsTexture===null||w.isBatchedMesh&&ve.batchingColor===!1&&w._colorsTexture!==null||w.isInstancedMesh&&ve.instancing===!1||!w.isInstancedMesh&&ve.instancing===!0||w.isSkinnedMesh&&ve.skinning===!1||!w.isSkinnedMesh&&ve.skinning===!0||w.isInstancedMesh&&ve.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&ve.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&ve.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&ve.instancingMorph===!1&&w.morphTexture!==null||ve.envMap!==Ee||C.fog===!0&&ve.fog!==fe||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==H.numPlanes||ve.numIntersection!==H.numIntersection)||ve.vertexAlphas!==Pe||ve.vertexTangents!==Ne||ve.morphTargets!==ge||ve.morphNormals!==Fe||ve.morphColors!==it||ve.morphTargetsCount!==ht||ve.numLightProbeGrids!==ji(E.state.lightProbeGridArray)?Ge=!0:(ve.outputColorSpace!==oe||ve.toneMapping!==Ke)&&(Qt=!0):(Ge=!0,ve.__version=C.version);let mt=ve.currentProgram;(Ge===!0||Qt===!0)&&(mt=Qt===!0?Vo(C,g,w,oe,Ke):xn(C,g,w),X&&C.isNodeMaterial&&X.onUpdateProgram(C,mt,ve));let Gn=!1,Xt=!1,Jt=!1;const Be=mt.getUniforms(),pt=ve.uniforms;if(le.useProgram(mt.program)&&(Gn=!0,Xt=!0,Jt=!0),C.id!==K&&(K=C.id,Xt=!0),Gn||j!==o){le.buffers.depth.getReversed()&&o.reversedDepth!==!0&&(o._reversedDepth=!0,o.updateProjectionMatrix()),Be.setValue(S,"projectionMatrix",o.projectionMatrix),Be.setValue(S,"viewMatrix",o.matrixWorldInverse);const ut=Be.map.cameraPosition;ut!==void 0&&ut.setValue(S,yt.setFromMatrixPosition(o.matrixWorld)),Ze.logarithmicDepthBuffer&&Be.setValue(S,"logDepthBufFC",2/(Math.log(o.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&Be.setValue(S,"isOrthographic",o.isOrthographicCamera===!0),j!==o&&(j=o,Xt=!0,Jt=!0)}if(ve.needsLights&&(gt.state.sunShadowMap.length>0&&Be.setValue(S,"sunShadowMap",gt.state.sunShadowMap,Ce),gt.state.directionalShadowMap.length>0&&Be.setValue(S,"directionalShadowMap",gt.state.directionalShadowMap,Ce),gt.state.spotShadowMap.length>0&&Be.setValue(S,"spotShadowMap",gt.state.spotShadowMap,Ce),gt.state.pointShadowMap.length>0&&Be.setValue(S,"pointShadowMap",gt.state.pointShadowMap,Ce)),w.isSkinnedMesh){Be.setOptional(S,w,"bindMatrix"),Be.setOptional(S,w,"bindMatrixInverse");const et=w.skeleton;et&&(et.boneTexture===null&&et.computeBoneTexture(),Be.setValue(S,"boneTexture",et.boneTexture,Ce))}w.isBatchedMesh&&(Be.setOptional(S,w,"batchingTexture"),Be.setValue(S,"batchingTexture",w._matricesTexture,Ce),Be.setOptional(S,w,"batchingIdTexture"),Be.setValue(S,"batchingIdTexture",w._indirectTexture,Ce),Be.setOptional(S,w,"batchingColorTexture"),w._colorsTexture!==null&&Be.setValue(S,"batchingColorTexture",w._colorsTexture,Ce));const Ut=I.morphAttributes;if((Ut.position!==void 0||Ut.normal!==void 0||Ut.color!==void 0)&&V.update(w,I,mt),(Xt||ve.receiveShadow!==w.receiveShadow)&&(ve.receiveShadow=w.receiveShadow,Be.setValue(S,"receiveShadow",w.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&g.environment!==null&&(pt.envMapIntensity.value=g.environmentIntensity),pt.dfgLUT!==void 0&&(pt.dfgLUT.value=ap()),Xt){if(Be.setValue(S,"toneMappingExposure",y.toneMappingExposure),ve.needsLights&&zo(pt,Jt),fe&&C.fog===!0&&te.refreshFogUniforms(pt,fe),te.refreshMaterialUniforms(pt,C,me,Re,E.state.transmissionRenderTarget[o.id]),ve.needsLights&&ve.numLightProbeGrids>0){const et=x;let ut=0;for(const Bt of E.state.lightProbeGridArray)Bt.texture!==null&&(et.textures[ut]=Bt.texture,et.min[ut]=Bt.boundingBox.min,et.max[ut]=Bt.boundingBox.max,et.resolution[ut]=Bt.resolution,ut++);for(const Bt in et)et[Bt].length=ut;pt.probesSH.value=et.textures,pt.probesMin.value=et.min,pt.probesMax.value=et.max,pt.probesResolution.value=et.resolution}$n.upload(S,er(ve),pt,Ce)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&($n.upload(S,er(ve),pt,Ce),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&Be.setValue(S,"center",w.center),Be.setValue(S,"modelViewMatrix",w.modelViewMatrix),Be.setValue(S,"normalMatrix",w.normalMatrix),Be.setValue(S,"modelMatrix",w.matrixWorld),C.uniformsGroups!==void 0){const et=C.uniformsGroups;for(let ut=0,Bt=et.length;ut<Bt;ut++){const ir=et[ut];xe.update(ir,mt),xe.bind(ir,mt)}}return mt}function zo(o,g){o.ambientLightColor.needsUpdate=g,o.lightProbe.needsUpdate=g,o.sunLights.needsUpdate=g,o.sunLightShadows.needsUpdate=g,o.directionalLights.needsUpdate=g,o.directionalLightShadows.needsUpdate=g,o.pointLights.needsUpdate=g,o.pointLightShadows.needsUpdate=g,o.spotLights.needsUpdate=g,o.spotLightShadows.needsUpdate=g,o.rectAreaLights.needsUpdate=g,o.hemisphereLights.needsUpdate=g}function Xo(o){return o.isMeshLambertMaterial||o.isMeshToonMaterial||o.isMeshPhongMaterial||o.isMeshStandardMaterial||o.isShadowMaterial||o.isShaderMaterial&&o.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(o,g,I){const C=Te.get(o);C.__autoAllocateDepthBuffer=o.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),Te.get(o.texture).__webglTexture=g,Te.get(o.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:I,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(o,g){const I=Te.get(o);I.__webglFramebuffer=g,I.__useDefaultFramebuffer=g===void 0},this.setRenderTarget=function(o,g=0,I=0){ue=o,q=g,k=I;let C=null,w=!1,fe=!1;if(o){const oe=Te.get(o);if(oe.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(S.FRAMEBUFFER,oe.__webglFramebuffer),ie.copy(o.viewport),Ae.copy(o.scissor),De=o.scissorTest,le.viewport(ie),le.scissor(Ae),le.setScissorTest(De),K=-1;return}else if(oe.__webglFramebuffer===void 0)Ce.setupRenderTarget(o);else if(oe.__hasExternalTextures)Ce.rebindTextures(o,Te.get(o.texture).__webglTexture,Te.get(o.depthTexture).__webglTexture);else if(o.depthBuffer){const Pe=o.depthTexture;if(oe.__boundDepthTexture!==Pe){if(Pe!==null&&Te.has(Pe)&&(o.width!==Pe.image.width||o.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(o)}}const pe=o.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(fe=!0);const Ee=Te.get(o).__webglFramebuffer;o.isWebGLCubeRenderTarget?(Array.isArray(Ee[g])?C=Ee[g][I]:C=Ee[g],w=!0):o.samples>0&&Ce.useMultisampledRTT(o)===!1?C=Te.get(o).__webglMultisampledFramebuffer:Array.isArray(Ee)?C=Ee[I]:C=Ee,ie.copy(o.viewport),Ae.copy(o.scissor),De=o.scissorTest}else ie.copy(be).multiplyScalar(me).floor(),Ae.copy(qe).multiplyScalar(me).floor(),De=ze;if(I!==0&&(C=Y),le.bindFramebuffer(S.FRAMEBUFFER,C)&&le.drawBuffers(o,C),le.viewport(ie),le.scissor(Ae),le.setScissorTest(De),w){const oe=Te.get(o.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+g,oe.__webglTexture,I)}else if(fe){const oe=g;for(let pe=0;pe<o.textures.length;pe++){const Ee=Te.get(o.textures[pe]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+pe,Ee.__webglTexture,I,oe)}}else if(o!==null&&I!==0){const oe=Te.get(o.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,oe.__webglTexture,I)}K=-1};function nr(o){const g=Te.get(o);return(g.__readFormat!==o.format||g.__readType!==o.type)&&(g.__readFormat=o.format,g.__readType=o.type,g.__formatReadable=Ze.textureFormatReadable(o.format),g.__typeReadable=Ze.textureTypeReadable(o.type)),g}this.readRenderTargetPixels=function(o,g,I,C,w,fe,_e,oe=0){if(!(o&&o.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Te.get(o).__webglFramebuffer;if(o.isWebGLCubeRenderTarget&&_e!==void 0&&(pe=pe[_e],Array.isArray(pe)&&(pe=pe[0])),pe){le.bindFramebuffer(S.FRAMEBUFFER,pe);try{const Ee=o.textures[oe],Pe=Ee.format,Ne=Ee.type;o.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+oe);const ge=nr(Ee);if(ge.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}g>=0&&g<=o.width-C&&I>=0&&I<=o.height-w&&S.readPixels(g,I,C,w,ee.convert(Pe),ee.convert(Ne),fe)}finally{const Ee=ue!==null?Te.get(ue).__webglFramebuffer:null;le.bindFramebuffer(S.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(o,g,I,C,w,fe,_e,oe=0){if(!(o&&o.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Te.get(o).__webglFramebuffer;if(o.isWebGLCubeRenderTarget&&_e!==void 0&&(pe=pe[_e],Array.isArray(pe)&&(pe=pe[0])),pe)if(g>=0&&g<=o.width-C&&I>=0&&I<=o.height-w){le.bindFramebuffer(S.FRAMEBUFFER,pe);const Ee=o.textures[oe],Pe=Ee.format,Ne=Ee.type;o.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+oe);const ge=nr(Ee);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Fe=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,Fe),S.bufferData(S.PIXEL_PACK_BUFFER,fe.byteLength,S.STREAM_READ),S.readPixels(g,I,C,w,ee.convert(Pe),ee.convert(Ne),0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null);const it=ue!==null?Te.get(ue).__webglFramebuffer:null;le.bindFramebuffer(S.FRAMEBUFFER,it);const Ke=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await Zo(S,Ke,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,Fe),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,fe),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),S.deleteBuffer(Fe),S.deleteSync(Ke),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(o,g=null,I=0){const C=Math.pow(2,-I),w=Math.floor(o.image.width*C),fe=Math.floor(o.image.height*C),_e=g!==null?g.x:0,oe=g!==null?g.y:0;Ce.setTexture2D(o,0),S.copyTexSubImage2D(S.TEXTURE_2D,I,0,0,_e,oe,w,fe),le.unbindTexture()},this.copyTextureToTexture=function(o,g,I=null,C=null,w=0,fe=0){let _e,oe,pe,Ee,Pe,Ne,ge,Fe,it;const Ke=o.isCompressedTexture?o.mipmaps[fe]:o.image;if(I!==null)_e=I.max.x-I.min.x,oe=I.max.y-I.min.y,pe=I.isBox3?I.max.z-I.min.z:1,Ee=I.min.x,Pe=I.min.y,Ne=I.isBox3?I.min.z:0;else{const Be=Math.pow(2,-w);_e=Math.floor(Ke.width*Be),oe=Math.floor(Ke.height*Be),o.isDataArrayTexture?pe=Ke.depth:o.isData3DTexture?pe=Math.floor(Ke.depth*Be):pe=1,Ee=0,Pe=0,Ne=0}C!==null?(ge=C.x,Fe=C.y,it=C.z):(ge=0,Fe=0,it=0);const Xe=ee.convert(g.format),ht=ee.convert(g.type);let ve;g.isData3DTexture?(Ce.setTexture3D(g,0),ve=S.TEXTURE_3D):g.isDataArrayTexture||g.isCompressedArrayTexture?(Ce.setTexture2DArray(g,0),ve=S.TEXTURE_2D_ARRAY):(Ce.setTexture2D(g,0),ve=S.TEXTURE_2D),le.activeTexture(S.TEXTURE0),le.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,g.flipY),le.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),le.pixelStorei(S.UNPACK_ALIGNMENT,g.unpackAlignment);const gt=le.getParameter(S.UNPACK_ROW_LENGTH),Ge=le.getParameter(S.UNPACK_IMAGE_HEIGHT),Qt=le.getParameter(S.UNPACK_SKIP_PIXELS),mt=le.getParameter(S.UNPACK_SKIP_ROWS),Gn=le.getParameter(S.UNPACK_SKIP_IMAGES);le.pixelStorei(S.UNPACK_ROW_LENGTH,Ke.width),le.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Ke.height),le.pixelStorei(S.UNPACK_SKIP_PIXELS,Ee),le.pixelStorei(S.UNPACK_SKIP_ROWS,Pe),le.pixelStorei(S.UNPACK_SKIP_IMAGES,Ne);const Xt=o.isDataArrayTexture||o.isData3DTexture,Jt=g.isDataArrayTexture||g.isData3DTexture;if(o.isDepthTexture){const Be=Te.get(o),pt=Te.get(g),Ut=Te.get(Be.__renderTarget),et=Te.get(pt.__renderTarget);le.bindFramebuffer(S.READ_FRAMEBUFFER,Ut.__webglFramebuffer),le.bindFramebuffer(S.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let ut=0;ut<pe;ut++)Xt&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Te.get(o).__webglTexture,w,Ne+ut),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Te.get(g).__webglTexture,fe,it+ut)),S.blitFramebuffer(Ee,Pe,Ee+_e,Pe+oe,ge,Fe,ge+_e,Fe+oe,S.DEPTH_BUFFER_BIT,S.NEAREST);le.bindFramebuffer(S.READ_FRAMEBUFFER,null),le.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(w!==0||o.isRenderTargetTexture||Te.has(o)){const Be=Te.get(o),pt=Te.get(g);le.bindFramebuffer(S.READ_FRAMEBUFFER,A),le.bindFramebuffer(S.DRAW_FRAMEBUFFER,Q);for(let Ut=0;Ut<pe;Ut++)Xt?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Be.__webglTexture,w,Ne+Ut):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Be.__webglTexture,w),Jt?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,pt.__webglTexture,fe,it+Ut):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,pt.__webglTexture,fe),w!==0?S.blitFramebuffer(Ee,Pe,Ee+_e,Pe+oe,ge,Fe,ge+_e,Fe+oe,S.COLOR_BUFFER_BIT,S.NEAREST):Jt?S.copyTexSubImage3D(ve,fe,ge,Fe,it+Ut,Ee,Pe,_e,oe):S.copyTexSubImage2D(ve,fe,ge,Fe,Ee,Pe,_e,oe);le.bindFramebuffer(S.READ_FRAMEBUFFER,null),le.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else Jt?o.isDataTexture||o.isData3DTexture?S.texSubImage3D(ve,fe,ge,Fe,it,_e,oe,pe,Xe,ht,Ke.data):g.isCompressedArrayTexture?S.compressedTexSubImage3D(ve,fe,ge,Fe,it,_e,oe,pe,Xe,Ke.data):S.texSubImage3D(ve,fe,ge,Fe,it,_e,oe,pe,Xe,ht,Ke):o.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,fe,ge,Fe,_e,oe,Xe,ht,Ke.data):o.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,fe,ge,Fe,Ke.width,Ke.height,Xe,Ke.data):S.texSubImage2D(S.TEXTURE_2D,fe,ge,Fe,_e,oe,Xe,ht,Ke);le.pixelStorei(S.UNPACK_ROW_LENGTH,gt),le.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Ge),le.pixelStorei(S.UNPACK_SKIP_PIXELS,Qt),le.pixelStorei(S.UNPACK_SKIP_ROWS,mt),le.pixelStorei(S.UNPACK_SKIP_IMAGES,Gn),fe===0&&g.generateMipmaps===!0&&g.mipmapsAutoUpdate===!0&&S.generateMipmap(ve),le.unbindTexture()},this.initRenderTarget=function(o){Te.get(o).__webglFramebuffer===void 0&&Ce.setupRenderTarget(o)},this.initTexture=function(o){o.isCubeTexture?Ce.setTextureCube(o,0):o.isData3DTexture?Ce.setTexture3D(o,0):o.isDataArrayTexture||o.isCompressedArrayTexture?Ce.setTexture2DArray(o,0):Ce.setTexture2D(o,0),le.unbindTexture()},this.resetState=function(){q=0,k=0,ue=null,le.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(n),t.unpackColorSpace=tt._getUnpackColorSpace()}}var xa,Sa;const mo=((Sa=(xa=globalThis.matchMedia)==null?void 0:xa.call(globalThis,"(pointer: coarse) and (hover: none)"))==null?void 0:Sa.matches)===!0;function _o(e=navigator,n=mo){return Mo||n||e.hardwareConcurrency<=4||e.deviceMemory<=4}var Ta;const go=mo&&!(((Ta=globalThis.navigator)==null?void 0:Ta.deviceMemory)<=2),sp=.6,fp="hsl3d-pace";function lp(){try{return Number(localStorage[fp]||1)<sp}catch{return!1}}var Aa;const vo=go&&!lp()&&!((Aa=globalThis.hslStart)!=null&&Aa.less),Vp=go&&!vo;function up({vendor:e="",architecture:n="",isFallbackAdapter:t}={}){if(t||/swiftshader|warp|software/i.test(n))return!0;if(/apple|nvidia|qualcomm|arm|img|samsung/i.test(e))return!1;if(/intel/i.test(e)&&n)return/^gen-(\d|11|12-?lp)$/i.test(n)}function cp(e){return/SwiftShader|llvmpipe|Microsoft Basic Render|Intel.*(?:UHD|HD Graphics|Iris)|AMD Radeon\(TM\) Graphics/i.test(e)}let Mo=!1;function dp(e,n=pp){Mo=up(e)??cp(n())}function pp(){var e;try{const n=new OffscreenCanvas(1,1).getContext("webgl"),t=n.getExtension("WEBGL_debug_renderer_info"),i=n.getParameter(t?t.UNMASKED_RENDERER_WEBGL:n.RENDERER);return(e=n.getExtension("WEBGL_lose_context"))==null||e.loseContext(),i}catch{return""}}var Ra;const Wp=((Ra=globalThis.navigator)==null?void 0:Ra.vendor)==="Apple Computer, Inc.",Ui=864e5,Pn=(e,n,t)=>{const i=Math.min(1,Math.max(0,(t-e)/(n-e)));return i*i*(3-2*i)};function hp(e){const n=new Date(e).getUTCFullYear(),t=(e-Date.UTC(n,0))/Ui,i=t>200?t-(Date.UTC(n+1,0)-Date.UTC(n,0))/Ui:t;return Pn(-30,28,i)*(1-Pn(84,108,i))}function Eo(e){const n=(e-Date.UTC(new Date(e).getUTCFullYear(),0))/Ui;return[Pn(124,148,n)*(1-Pn(272,306,n)),n>200?Pn(250,282,n):0]}const Mi={value:1};let xo=1,wi;function So(){const e=Mi.value,n=Number.isFinite(wi)?Math.min(1,Math.max(0,wi/5)):0;return Mi.value=xo*(1-.7*n),Math.abs(Mi.value-e)>.01}function To(e){xo=e?hp(e):1,So()}function zp(e){return wi=e,So()}const Wn=[{at:-12,away:[.105,.16,.265],glow:[.18,.175,.25],zenith:[.018,.035,.092],sun:[0,0,0],ambient:[.17,.24,.42],fire:[.02,.02,.04],noon:0,veil:0},{at:-8.5,away:[.135,.205,.385],glow:[.52,.335,.33],zenith:[.036,.088,.255],sun:[0,0,0],ambient:[.23,.32,.54],fire:[.1,.055,.1],noon:0,veil:0},{at:-5.5,away:[.25,.325,.53],glow:[.92,.57,.345],zenith:[.085,.18,.41],sun:[0,0,0],ambient:[.35,.445,.7],fire:[.42,.17,.22],noon:0,veil:.04},{at:-3,away:[.37,.395,.585],glow:[.97,.57,.33],zenith:[.125,.235,.475],sun:[0,0,0],ambient:[.47,.545,.78],fire:[.9,.33,.25],noon:0,veil:.15},{at:-.8,away:[.49,.46,.61],glow:[.98,.55,.3],zenith:[.18,.27,.49],sun:[.1,.035,.01],ambient:[.58,.63,.82],fire:[1.08,.47,.26],noon:0,veil:.42},{at:1.5,away:[.565,.6,.725],glow:[1,.68,.4],zenith:[.145,.285,.47],sun:[1.75,.98,.45],ambient:[.75,.77,.86],fire:[1.1,.64,.39],noon:0,veil:.75},{at:3.5,away:[.55,.67,.8],glow:[1,.78,.56],zenith:[.13,.315,.52],sun:[1.82,1.18,.63],ambient:[.86,.86,.91],fire:[1.09,.75,.52],noon:.16,veil:.52},{at:6,away:[.6,.72,.845],glow:[1,.87,.71],zenith:[.145,.37,.61],sun:[1.82,1.34,.82],ambient:[.9,.9,.945],fire:[1.08,.83,.64],noon:.34,veil:.36},{at:14,away:[.66,.76,.85],glow:[.95,.87,.74],zenith:[.21,.44,.7],sun:[1.35,1.13,.86],ambient:[.92,.94,.99],fire:[1.04,.92,.78],noon:.6,veil:.15},{at:32,away:[.64,.77,.87],glow:[.86,.88,.87],zenith:[.176,.451,.722],sun:[1,1,1],ambient:[1,1,1],fire:[1,.97,.92],noon:1,veil:0}],mp=(e,n,t)=>Array.isArray(e)?e.map((i,a)=>i+(n[a]-i)*t):e+(n-e)*t,Vi=(e,n,t)=>{const i=Math.min(1,Math.max(0,(t-e)/(n-e)));return i*i*(3-2*i)};function Wi(e){let n=1;for(;n<Wn.length-1&&e>Wn[n].at;)n++;const t=Wn[n-1],i=Wn[n],a=Math.min(1,Math.max(0,(e-t.at)/(i.at-t.at))),s={};for(const l of Object.keys(t))l!=="at"&&(s[l]=mp(t[l],i[l],a));return s}const zi=e=>Vi(-11,-5.5,e),Xi=e=>1-Vi(-3.4,-.4,e),_p=e=>1-Vi(-13,-5,e),Ao={value:!1},Ro=[.72,1,.54],gp=Math.hypot(...Ro),ni=Object.freeze(Ro.map(e=>e/gp)),Un=Object.freeze([-.79,.56,.25].map((e,n,t)=>e/Math.hypot(...t))),vp="vec3(.53517,.743294,.401379)",ln=Wi(90),St=e=>({value:new Float32Array(e)}),nt={dayMix:{value:0},lampMix:{value:1},sunRay:St(ni),sunSide:St([.8,.6]),sunLight:St(ln.sun),skyLight:St(ln.ambient),skyAway:St(ln.away),skyGlow:St(ln.glow),skyZenith:St(ln.zenith),skyParams:St([1,0,1,0]),skyFire:St(ln.fire),weatherAir:St([0,0])},Nn={moonRay:St([0,-1,0]),starFrame:St([1,0,0,0,1,0,0,0,1])},bo=St([1,0]);let ii=0;const un={mix:0,lamps:1,elevation:90,ray:[...ni]},Xp=()=>ii,Co=()=>{ii++},Mp=()=>nt.lampMix.value>0,Po=()=>Mp()&&nt.dayMix.value>0;function Kp(e,n,t=Po()){for(let i=e;;i=Math.min(n,i+12e4)){const a=Hi(Gi(i));if((Xi(a)>0&&zi(a)>0)!==t)return!0;if(i>=n)return!1}}const $p=()=>nt.skyParams.value[2]===1;let Li,an,da=0;function qp(e,n,t){an=t;const i=nt.weatherAir.value;if(Math.abs(e-i[0])<.004&&e&&e!==1&&n===i[1])return;const a=e!==i[0];i[0]=e,i[1]=n,!(!a||!Li)&&(ri(...Li),Math.abs(e-da)>.05&&(da=e,ii++))}function ri(e,n,t,i,a,s){Li=[e,n,t,i,a,s];const l=Wi(n),h=nt.weatherAir.value[0];h&&(an==null||an(l,h),a=Math.min(.99,a),s*=1-h),nt.sunRay.value.set(e);const b=Math.hypot(e[0],e[2])||1;nt.sunSide.value.set([e[0]/b,e[2]/b]),nt.sunLight.value.set(l.sun),nt.skyLight.value.set(l.ambient),nt.skyAway.value.set(l.away),nt.skyGlow.value.set(l.glow),nt.skyZenith.value.set(l.zenith),nt.skyFire.value.set(l.fire),nt.skyParams.value.set([l.noon,l.veil,a,s]),nt.dayMix.value=t,nt.lampMix.value=i,Ao.value=t>.5;const T=e.reduce((B,D,M)=>B+D*un.ray[M],0);return Math.abs(t-un.mix)<.012&&Math.abs(n-un.elevation)<.12&&T>.999995&&t===0==(un.mix===0)&&i===0==(un.lamps===0)?!1:(Object.assign(un,{mix:t,lamps:i,elevation:n,ray:e}),ii++,!0)}function Yp(){const e=Wi(90),n=nt.weatherAir.value[0];return n&&(an==null||an(e,n)),{ray:new Float32Array(Un),sun:new Float32Array(e.sun),air:new Float32Array(e.ambient)}}function Zp(e,n){return bo.value.set(n?Eo(n):[1,0]),To(n),Nn.moonRay.value.set([0,-1,0]),ri([...e?Un:ni],90,e?1:0,e?0:1,e?0:1,0)}function Qp(e){const[n,t,i]=nt.sunRay.value,a=.7,s=_=>_*180/Math.PI,l=Math.atan2(Un[2],Un[0]),h=s(Math.asin(Un[1])),b=nt.dayMix.value?s(Math.asin(t)):-13,T=nt.dayMix.value?Math.atan2(i,n):l-a,B=e?h:-13,D=e?l:T+a,M=e?Math.atan2(Math.sin(D-T),Math.cos(D-T)):D-T;return Nn.moonRay.value.set([0,-1,0]),_=>{const R=b+(B-b)*_,F=R*Math.PI/180,c=T+M*_,u=[Math.cos(F)*Math.cos(c),Math.sin(F),Math.cos(F)*Math.sin(c)];return ri(u,e&&_>=1?90:R,zi(R),Xi(R),0,0)}}function Jp(e){bo.value.set(Eo(e)),To(e);const n=Gi(e),t=Hi(n);Nn.moonRay.value.set(df(e).direction),Nn.starFrame.value.set(pf(e));const i=n.reduce((s,l,h)=>s+l*ni[h],0),a=Math.min(.99,Math.max(0,(i-.95)/.05));return ri(n,t,zi(t),Xi(t),a,_p(t))}const on={value:0};let kt,pa;const jp=()=>pa??(pa=uf(()=>import("./snow-cover-C-fc0dPE.js"),__vite__mapDeps([0,1,2,3])).then(e=>{kt=e,Co()}).catch(e=>{throw pa=void 0,e})),Ep=()=>on.value>0&&!!kt;let Fn=0,ha=0,Ei=0;const eh=e=>Number.isFinite(e)&&e>0?Math.min(1,.25+.75*e/12):0;function th(e,n=!1){Fn=e,n&&Uo(e)}const nh=()=>Fn!==on.value;function Uo(e){on.value=e,(Math.abs(e-Ei)>.03||e!==Ei&&e===Fn)&&(Ei=e,Co())}function ih(e,n,t,i){kt&&n&&kt.furnish(n,t.position,on.value,i);const a=Math.min(100,Math.max(0,e-ha))/1e3;ha=e;const s=Fn-on.value;if(!s)return;const l=a/(s>0?8:3);Uo(Math.abs(s)<=l?Fn:on.value+Math.sign(s)*l)}const Ki={cloudNow:{value:null},cloudNext:{value:null},cloudDrift:{value:new ct},cloudWind:{value:new _t},cloudBlend:{value:new ct(0,0,4e-4,0)}},rh={value:null},xp={cloudNext:Ki.cloudNext,cloudFrame:{value:new ct(0,0,0,0)},cloudTurn:{value:0}},wo={share:.25,sheet:0,low:1.25,high:2.15,thick:46,groups:.7,ice:.55,windX:3.4,windZ:-1.6},Sp={asked:wo};function ah(e,n=0){Sp.asked=e??wo,Ki.cloudBlend.value.w=n}const oh=6371,Lo=5/6,Qn=.006,Gt=.3125,qt=.05,nn=.2618,ke=e=>e.toFixed(7),sh=`
vec3 rayAt(vec2 at){
float side=(at.x-${ke(Qn)})/${ke(1-2*Qn)},up;
if(at.y<${ke(2*Gt)}){
float half_=step(${ke(Gt)},at.y),y=((at.y-half_*${ke(Gt)})/${ke(Gt)}-${ke(qt)})/${ke(1-2*qt)};
side=.5*(side+half_);
up=max(0.,${ke(nn)}*y*(.6+.4*y));
}else{
float y=((at.y-${ke(2*Gt)})/${ke(1-2*Gt)}-${ke(qt)})/${ke(1-qt)};
up=${ke(nn)}+${ke(Math.PI/2-nn)}*.5*y*(1.+y);
}
side=(side-.5)*6.2831853;
return vec3(cos(side)*cos(up),sin(up),sin(side)*cos(up));
}`,fh=`
#ifndef CLOUD_NEXT
#define CLOUD_NEXT
uniform sampler2D cloudNext;
#endif
#ifdef SKY_BLEND
uniform sampler2D cloudNow;
#endif
uniform vec4 cloudDrift,cloudBlend;
vec2 cloudUV(vec3 ray){
float side=.5+atan(ray.z,ray.x)*.15915494,up=asin(clamp(ray.y,0.,1.));
vec2 at;
if(up<${ke(nn)}){
float half_=step(.5,side),y=(sqrt(.36+1.6*up*${ke(1/nn)})-.6)*1.25;
at=vec2(2.*side-half_,${ke(Gt)}*(half_+${ke(qt)}+${ke(1-2*qt)}*y));
}else{
float y=.5*(sqrt(1.+8.*(up-${ke(nn)})*${ke(1/(Math.PI/2-nn))})-1.);
at=vec2(side,${ke(2*Gt)}+${ke(1-2*Gt)}*(${ke(qt)}+${ke(1-qt)}*y));
}
return vec2((${ke(Qn)}+${ke(1-2*Qn)}*at.x)*${ke(Lo)},at.y);
}

vec2 cloudPlace(vec3 ray){
float y=max(ray.y,0.);
return ray.xz*(sqrt(y*y+cloudBlend.z)-y)*2./cloudBlend.z;
}
vec3 cloudRay(vec2 at){
return normalize(vec3(at.x,max(0.,1.-dot(at,at)*.25*cloudBlend.z),at.y));
}
float mistAt(vec3 ray){return min(.988,cloudBlend.w*exp2((6.*cloudBlend.w-11.)*max(0.,ray.y)));}
#ifdef SKY_BLEND


vec4 cloudTexel(sampler2D map,vec2 uv,float lod){
vec2 size=vec2(textureSize(map,0)),at=uv*size-.5,f=fract(at),g=1.-f;
at-=f;
vec2 a=g*g*g/6.,b=(4.-3.*f*f*(2.-f))/6.,d=f*f*f/6.,c=1.-a-b-d,s0=a+b,s1=c+d;
vec2 p0=(at-.5+b/s0)/size,p1=(at+1.5+d/s1)/size;
return s0.y*(s0.x*textureLod(map,p0,0.)+s1.x*textureLod(map,vec2(p1.x,p0.y),0.))
+s1.y*(s0.x*textureLod(map,vec2(p0.x,p1.y),0.)+s1.x*textureLod(map,p1,0.));
}
#else
#define cloudTexel textureLod
#endif

vec4 cloudsAt(vec3 ray,float lod){
if(cloudBlend.y<=0.||ray.y<=0.)return vec4(0.);
vec2 at=cloudPlace(ray);

if(lod>0.&&ray.y<.26)lod+=1.;
vec4 c=cloudTexel(cloudNext,cloudUV(cloudRay(at+cloudDrift.zw)),lod);
#ifdef SKY_BLEND
if(cloudBlend.x<1.)c=mix(cloudTexel(cloudNow,cloudUV(cloudRay(at+cloudDrift.xy)),lod),c,cloudBlend.x);
#endif
return c*cloudBlend.y;
}`,Tp=e=>`
${e==="fragment"?`#ifdef CLOUD_ABOVE
varying float cloudAbove;
float cloudSun(vec3 p){return cloudAbove;}
#else`:"#if 1"}
#ifndef CLOUD_NEXT
#define CLOUD_NEXT
uniform sampler2D cloudNext;
#endif
uniform vec4 cloudFrame;
uniform float cloudTurn;
float cloudSun(vec3 p){
if(cloudFrame.w<=0.)return 1.;
vec2 at=p.xz-sunRay.xz*(p.y/max(.1,sunRay.y));
at=clamp(at*cloudFrame.z+cloudFrame.xy,.003,.997);
vec2 share=textureLod(cloudNext,vec2(mix(${Lo.toFixed(8)},1.,at.x),at.y),0.).rg;
return mix(1.,mix(share.r,share.g,cloudTurn),cloudFrame.w);
}
#endif
`,Ap={value:0},lh={...Ki},uh=`
vec3 nightLights(vec3 ray,vec3 sky){
if(moonRay.y<-.03)return sky;
const float radius=.0078;
float c=dot(ray,moonRay);
if(c<.96)return sky;
float night=daylight?.0:skyParams.w;
float phase=.5-.5*dot(moonRay,sunRay);
sky+=vec3(.12,.135,.16)*night*phase*pow(max(0.,(c-.96)*25.),5.);
vec3 right=normalize(cross(vec3(0.,1.,0.),moonRay));
vec3 up=cross(moonRay,right);
vec2 p=vec2(dot(ray,right),dot(ray,up))/radius;
float r=length(p),aa=max(.02,fwidth(r));
if(r>1.+aa)return sky;
vec3 n=normalize(right*p.x+up*p.y-moonRay*sqrt(max(0.,1.-min(1.,r*r))));
float lit=smoothstep(-.03,.16,dot(n,sunRay));
float maria=.5+.25*sin(p.x*4.1+1.7*sin(p.y*3.2))+.25*sin(p.y*5.3+1.3*sin(p.x*4.7+.8));
vec3 disc=vec3(.98,.96,.90)*(.76+.24*maria);
float low=1.-smoothstep(.02,.32,moonRay.y);
disc*=mix(vec3(1.),vec3(1.,.77,.52),low);

float strength=daylight?.42*(1.-.55*skyParams.y):1.;
vec3 dark=daylight?sky:max(sky,sky*.8+vec3(.022,.026,.034)*night);
return mix(sky,mix(dark,disc,lit*strength),1.-smoothstep(1.-aa,1.+aa,r));
}
`,ch=`
float hazeShare(vec3 eye,float height,bool day,float sunset,vec3 sun,float mist) {
float rangeXZ=length(eye.xz);
vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));


float haze=1.-exp2(-rangeXZ*(.00010+.00017*(1.-abs(ray.y))));
float aerial=smoothstep(.45,.94,-ray.y)*smoothstep(600.,2600.,height);
haze=mix(haze, haze*.28,aerial);
haze=mix(haze,1.,smoothstep(4200.,9400.,rangeXZ)*(1.-aerial));
if(day) {

haze=1.-(1.-haze)*exp2(-rangeXZ*.00020*(1.-smoothstep(40.,320.,height)));

if(sunset>0.){
float forward=pow(max(0.,dot(ray,sun)),6.);
float low=(1.-smoothstep(60.,420.,height))*(1.-smoothstep(.2,.8,abs(ray.y)));
haze=1.-(1.-haze)*exp2(-rangeXZ*sunset*low*(.0002+.0015*forward));
}
}
return 1.-(1.-haze)*exp2(-rangeXZ*mist*(1.-aerial));
}`,xi=12,Rp=5,zn=4,dh=2048,ph=[2048,4096,8192],Si=512,bp={cityShade:{value:null},cityGlow:{value:null},cityFrame:{value:new ct(0,0,0,0)},leafClock:Ap},Cp=`
uniform sampler2D cityShade,cityGlow;
uniform vec4 cityFrame;
uniform float leafClock;
float cityEdge(vec2 uv){
vec2 e=abs(uv-.5);
return cityFrame.w>0.?1.-smoothstep(.42,.495,max(e.x,e.y)):0.;
}

float treeSun=1.;

float skyward=0.;

float citySun(vec3 p,vec3 n,float outside){
treeSun=1.;

vec2 uv=(p.xz-cityFrame.xy)*cityFrame.w+n.xz*max(1.2*cityFrame.w,${.6/2048});
float inside=cityEdge(uv);
if(inside<=0.)return outside;
vec4 shade=textureLod(cityShade,uv,0.);
if(shade.g>.01){
float off=abs(p.y*shade.g-shade.b)/(shade.a+.5*shade.g);


float gust=sin(leafClock*1.25-dot(p.xz,vec2(.047,.031)));
float spots=sin(p.y*2.1+.22*gust+2.4*sin(dot(p.xz,vec2(.83,.61))))*sin(p.y*.9-.16*gust-dot(p.xz,vec2(1.13,-1.37)));
treeSun=exp(-shade.g*inside*(1.+.6*spots)*(1.-smoothstep(.55,1.3,off)));
}
return mix(outside,smoothstep(-1.3,-.1,p.y+n.y-shade.r),inside);
}
vec4 cityLevel(vec2 uv,float level){
vec2 at=vec2(mod(level,${zn}.),floor(level/${zn}.));
return textureLod(cityGlow,(at+uv)/vec2(${zn}.,${xi/zn}.),0.);
}


vec4 cityLight(vec3 p,vec3 n){
skyward=max(0.,n.y);
vec2 uv=(p.xz-cityFrame.xy)*cityFrame.w+n.xz*max(2.6*cityFrame.w,${.65/Si*.5});
float inside=cityEdge(uv);

vec4 far=vec4(.10,.095,.085,mix(.80,.97,max(0.,n.y)));
if(inside<=0.)return cityFrame.w>0.?far:vec4(0.,0.,0.,1.);
uv=clamp(uv,vec2(${1/Si}),vec2(${1-1/Si}));

float up=smoothstep(.3,.8,n.y);
float level=clamp((p.y-cityFrame.z)/${Rp}.+up*.9,0.,${xi-1}.);
float low=min(floor(level),${xi-2}.);
vec4 near=mix(cityLevel(uv,low),cityLevel(uv,low+1.),level-low);
float open=min(1.05,near.a/mix(.52,.96,max(0.,n.y)));

return mix(far,vec4(near.rgb*mix(1.,.3,up),open),inside);
}
`,Pp=e=>{var n;return(n=globalThis.location)==null?void 0:n.search.includes("no-"+e)},yo={value:1},Do={value:0},Io={value:1},No={value:0};function hh(e,n=e){yo.value=e,Do.value=Math.log2(e),Io.value=n,No.value=Math.log2(n)}const Up={value:new We(0,0,1)},mh={value:new _t},_h=`
uniform vec2 calm;
float covered(float a){
if(calm.y<.5)return a;
return floor(clamp(a,0.,1.)*4.+fract(52.9829189*fract(dot(gl_FragCoord.xy+calm.y*5.588238,vec2(.06711056,.00583715)))))*.25;
}
`;function wp(e,n){var t;!n||n.transparent||(t=e.defines)!=null&&t.MOVES||(n.alphaToCoverage&&(e.fragmentShader=e.fragmentShader.replace(Jn,"void leafMain()")+`
void main(){leafMain();gl_FragColor.a=gl_FragColor.a>.002?max(gl_FragColor.a,.25):0.;}`),n.alphaToCoverage&&n.blending===pn?Object.assign(n,{blending:Ni,blendSrc:bn,blendDst:Ca,blendSrcAlpha:bn,blendDstAlpha:bn}).userData.fills=!0:!n.alphaToCoverage&&n.userData.fills&&(n.blending=pn,n.userData.fills=!1))}const Lp=new Set;function ma(e,n){var a;const t=(n==null?void 0:n.transparent)||(n==null?void 0:n.alphaToCoverage);if(t&&Lp.add(n),wp(e,n),!((a=e.defines)!=null&&a.MOVES))return;const i=(s,l)=>`uniform vec3 ownMotion;
`+s.replace(Jn,"void ownMain()")+`
void main(){ownMain();${l}}`;e.vertexShader=i(e.vertexShader,"gl_Position.xy-=ownMotion.xy*gl_Position.w;"),t?n.blending===Ni&&n.blendSrc===bn&&(e.fragmentShader=i(e.fragmentShader,"gl_FragColor.a=max(gl_FragColor.a,(1.-ownMotion.z)*.07*smoothstep(.002,.02,max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b))));")):e.fragmentShader=i(e.fragmentShader,"gl_FragColor.a*=ownMotion.z;"),e.uniforms.ownMotion=Up,e.uniforms.detailScale=Io,e.uniforms.detailBias=No}const Fo={daylight:Ao,...nt,...Nn,...bp,...xp,snowCover:on,detailScale:yo,detailBias:Do},yp=`
uniform float dayMix,lampMix;
uniform vec3 sunRay,sunLight,skyLight,skyAway,skyGlow,skyZenith,moonRay;
uniform vec4 skyParams;
uniform vec2 sunSide,weatherAir;
uniform mat3 starFrame;

float sunHit=.3,sunUsed=.3;

float selfLit=0.;
#define sunVector (daylight?sunRay:${vp})



vec3 shown(vec3 c){
 ${Pp("tone")?"return c;":""}
if(daylight){


c*=max(.90,1.07-.015*dot(skyLight,vec3(.333))/max(.01,dot(c,vec3(.3,.59,.11))));
float peak=max(c.r,max(c.g,c.b));


float open=1.334/(1.+.45*peak);
c*=open;peak*=open;
float over=max(peak-.7,0.),top=peak-over+over/(1.+over*2.5);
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
`,Dp={vertex:`uniform vec4 cityFrame;
vec3 facingOf(vec3 eye){return vec3(0.);}
float treeSun=1.,skyward=0.;
float citySun(vec3 p,vec3 n,float outside){return outside;}
vec4 cityLight(vec3 p,vec3 n){return vec4(0.,0.,0.,1.);}
`,fragment:`vec3 facingOf(vec3 eye){
vec3 n=cross(dFdx(eye),dFdy(eye));
return n*(dot(n,eye)<0.?-1.:1.)/max(1e-9,length(n));
}
${Cp}
uniform float detailScale,detailBias;
#undef texture2D
#define texture2D(image,at) texture(image,at,detailBias)
#define dFdx(x) (detailScale*dFdx(x))
#define dFdy(x) (detailScale*dFdy(x))
#define fwidth(x) (detailScale*fwidth(x))
`},_a="sunHit=sunUsed=.3;selfLit=0.;",Jn=/\bvoid\s+main\s*\(\s*(?:void)?\s*\)/g,yi=/\b(?:daylight|sunVector|dayMix|lampMix|sunRay|skyLight|sunLight|skyParams|sunSide|starFrame|moonRay|sunThrow|sunThrown)\b/;function Ip(e){const n=[],t=[],i=e.replace(/\/\/[^\n]*/g,"");for(const[,a,s,l,h]of i.matchAll(new RegExp("(?<=^|\\n)[ \\t]*#(if\\w*|else|endif)\\b([^\\n]*)|(?<=^|[;}\\n])\\s*varying\\s+(float|vec[234])\\s+([^;]+);","g")))if(a==="endif")t.pop();else if(a==="else"){const b=t.pop();t.push(b.startsWith("#ifdef")?b.replace("#ifdef","#ifndef"):b.replace("#ifndef","#ifdef"))}else if(a)t.push(`#${a}${s}`.trim());else for(const b of h.split(","))n.push({type:l,name:b.trim(),within:[...t]});return n}const Xn=(e,n)=>e.map((t,i)=>{const{within:a=[]}=t;return a.length?`
${a.join(`
`)}
${n(t,i)}${`
#endif`.repeat(a.length)}
`:n(t,i)}).join("");function Di(e,n,t=!1,i=""){if(!yi.test(e))return e;const s=[...i.matchAll(/^uniform \w+ \w+;$/gm)].map(([_])=>_).reduce((_,R)=>_.replaceAll(R,""),e).replace(/uniform\s+bool\s+daylight\s*;|const\s+bool\s+daylight\s*=\s*true\s*;/g,"").replace(/uniform\s+bool\s+daylight\s*,/g,"uniform bool "),l=yp+Tp(n)+Dp[n]+i;if(!t||n==="vertex"&&!/\b(?:daylight|sunVector)\b/.test(e))return"uniform bool daylight;"+l+s;const h=e.match(Jn);if((h==null?void 0:h.length)!==1)throw Error("Expected one shader entry point");const b=n==="fragment"?[{type:"vec4",name:"gl_FragColor"}]:Ip(e),T=Xn(b,({type:_},R)=>`${_} sum${R}=${_}(0.);`),B=n==="fragment"?"sum0=gl_FragColor;":Xn(b,({name:_},R)=>`sum${R}=dayMix*${_};`),D=n==="fragment"?`{
vec4 lamps=gl_FragColor;

float power=mix(lampMix,sqrt(lampMix),smoothstep(.45,.85,max(lamps.r,lamps.g)));
float gain=dot(power*lamps.rgb-sum0.rgb,vec3(.3,.6,.1));
vec3 dusk=mix(max(sum0.rgb,power*lamps.rgb),lamps.rgb,power*smoothstep(-.04,.10,gain));


float amber=max(0.,lamps.r-lamps.b);
dusk.g+=.62*min(1.,5.*power*amber)*min(max(0.,.5*(dusk.r+dusk.b)-dusk.g),.096*(dusk.r+dusk.g+dusk.b));


float grey=1.-smoothstep(.3,.5,1.-min(dusk.g,dusk.b)/max(.02,dusk.r));
float dim=grey*min(1.,3.*power*amber/max(.02,lamps.r))*(1.-smoothstep(.22,.42,dusk.r));
dusk=mix(dusk,dot(dusk,vec3(.3,.6,.1))*vec3(1.04,1.,.95),.8*dim);
sum0=mix(lamps,vec4(dusk,sum0.a),dayMix);
}`:Xn(b,({name:_},R)=>`sum${R}+=(1.-dayMix)*${_};`),M=Xn(b,({name:_},R)=>`${_}=sum${R};`);return`bool daylight;${l}${s.replace(Jn,"void litMain()")}
void main(){
 ${T}
 // Straight on, without a loop or a way round either half: what both rigs work
 // out alike (patterns, textures, normals) the driver then does only once.
 daylight=true;
 ${_a}
 litMain();
 ${B}
 daylight=false;
 ${_a}
 litMain();
 ${D}
 ${M}
}`}const ga=new Map;function va(e,n,t,i){const a=n+t+!!i+e;let s=ga.get(a);return s===void 0&&ga.set(a,s=Di(e,n,t,i)),s}let Tt=!1,Ot=!1;const Lt=new Map,hn=new Map;let Ii=!1;const Oo=e=>!Ii&&Lt.get(e)||{dusk:Tt,snow:Ot},Bo=e=>/\bSNOW\b/.test(e.fragmentShader)||/\bSNOW\b/.test(e.vertexShader),Np=`#define SNOW
uniform float snowCover;
`;function Fp(e){const{dusk:n,snow:t}=Oo(this),i=t&&Bo(e),a=va(e.vertexShader,"vertex",n),s=va(e.fragmentShader,"fragment",n,i&&kt&&/\bsnow[A-Z]/.test(e.fragmentShader)?kt.snowLibrary:"");if(a===e.vertexShader&&s===e.fragmentShader)return ma(e,this);const l=i?Np:"";e.vertexShader=l+a,e.fragmentShader=l+s,Object.assign(e.uniforms,Fo,i&&(kt==null?void 0:kt.snowUniforms)),ma(e,this)}function gh(e,n){e.onBeforeCompile=t=>{t.vertexShader=Di(t.vertexShader,"vertex"),t.fragmentShader=Di(t.fragmentShader,"fragment"),Object.assign(t.uniforms,Fo,{daylight:n})},e.customProgramCacheKey=()=>"alone"}const rn=new Map,Go=({target:e})=>{e.removeEventListener("dispose",Go),rn.delete(e),Lt.delete(e)},Ma=new WeakSet;function Op(){let e=rn.has(this);!e&&!Ma.has(this)&&(e=yi.test(this.fragmentShader)||yi.test(this.vertexShader),e||Ma.add(this)),e&&!rn.has(this)&&(rn.set(this,Bo(this)),this.addEventListener("dispose",Go));const{dusk:n,snow:t}=Oo(this);return this.onBeforeCompile.toString()+(e&&n?"dusk":"")+(t&&rn.get(this)?"snow":"")}const mn=new Set;let wn;const vh=e=>{wn=e,mn.clear(),hn.clear(),Lt.clear()},Mh=e=>{mn.add(e)},Eh=e=>mn.has(e);function xh(){let e=Po();const n=Ep();if(wn&&mn.size&&!mn.has(e)?(wn(e),e=Tt):mn.add(e),Bp(),Tt===e&&Ot===n)return;const t={dusk:Tt,snow:Ot},i=hn.get(JSON.stringify({dusk:e,snow:n}));for(const[a,s]of rn)if(Lt.has(a)||Gp(t,a),!(Tt===e&&!s)){if(wn&&i&&!i.has(a)){Lt.has(a)||Lt.set(a,t);continue}Lt.delete(a),a.needsUpdate=!0}Tt=e,Ot=n}let Ea=-1/0;function Bp(){if(!Lt.size)return;const e=hn.get(JSON.stringify({dusk:Tt,snow:Ot})),n=performance.now();for(const[t,i]of Lt)!(e!=null&&e.has(t))&&(i.dusk!==Tt||i.snow!==Ot)||(Lt.delete(t),t.needsUpdate=!0);!Lt.size||n-Ea<1e3||(Ea=n,wn(Tt))}function Gp(e,n){const t=JSON.stringify(e);hn.has(t)||hn.set(t,new WeakSet),hn.get(t).add(n)}const Sh=()=>({dusk:Tt,snow:Ot});function Th(e,n){const t={dusk:Tt,snow:Ot};({dusk:Tt,snow:Ot}=e),Ii=!0;try{return n()}finally{({dusk:Tt,snow:Ot}=t),Ii=!1}}const Ah=rn;Yt.prototype.onBeforeCompile=Fp;Yt.prototype.customProgramCacheKey=Op;const Ho=!_o()||vo,_n=globalThis.hslStart,jn=new op({canvas:document.getElementById("city"),context:_n==null?void 0:_n.context,antialias:!1,depth:!Ho,powerPreference:"default"});globalThis.hslFaults&&(hslFaults.renderer=jn);jn.sceneSamples=Ho?Math.min(4,jn.capabilities.maxSamples):0;dp(_n==null?void 0:_n.context.card);_o()&&(jn.outputColorSpace=Oi);export{uh as $,Nn as A,df as B,kp as C,Hi as D,Gi as E,Wi as F,zi as G,Up as H,Po as I,Lp as J,Xp as K,Co as L,qp as M,ah as N,zp as O,vo as P,eh as Q,ma as R,It as S,ph as T,de as U,Rp as V,xi as W,zn as X,$p as Y,Pp as Z,ch as _,Th as a,Mi as a0,ki as a1,sp as a2,hh as a3,gh as a4,Wp as a5,_h as a6,Qp as a7,Jp as a8,Zp as a9,_n as aa,jn as ab,vh as ac,th as ad,jp as ae,Eh as af,Vp as ag,nh as ah,ih as ai,xh as aj,Sh as ak,Mh as al,Kp as am,Ao as b,Mp as c,Yp as d,bp as e,dh as f,on as g,Fp as h,bo as i,lh as j,mh as k,Ah as l,Gp as m,fh as n,rh as o,fp as p,Ki as q,xp as r,nt as s,mo as t,oh as u,_o as v,Ap as w,Sp as x,sh as y,Lo as z};
