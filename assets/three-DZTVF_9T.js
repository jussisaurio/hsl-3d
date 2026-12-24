const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/snow-cover-BKa3-b-v.js","assets/kauppatori-DEj8GmXO.js","assets/core-BSImhmJw.js","assets/surface-IMETv855.js"])))=>i.map(i=>d[i]);
import{U as It,c as mo,N as Bt,S as _o,C as Qe,M as on,R as go,e as Ze,w as Ve,V as mt,l as Gi,F as vo,a as oa,W as Hi,b as Dt,d as et,L as $t,H as Gt,D as Ft,B as St,f as vn,g as ke,p as Eo,h as Vi,i as Mo,j as So,A as cn,O as xo,k as To,m as Ao,n as Ro,o as bo,q as Co,r as Po,s as Uo,t as Lo,u as wo,v as Io,x as Do,y as yo,z as No,Z as Fo,E as Oo,G as ui,I as Bo,J as Yn,K as Pt,P as Cn,Q as Go,T as Zt,X as Ho,Y as Vo,_ as sa,$ as ko,a0 as fa,a1 as Wo,a2 as ua,a3 as Xo,a4 as Oe,a5 as zo,a6 as Ko,a7 as qo,a8 as zt,a9 as Mt,aa as la,ab as Yo,ac as en,ad as In,ae as $o,af as an,ag as hn,ah as sn,ai as En,aj as kt,ak as Mn,al as ca,am as tn,an as ki,ao as Zo,ap as Qo,aq as Qt,ar as fn,as as Ke,at as Jo,au as $n,av as jo,aw as Zn,ax as Wt,ay as es,az as ts,aA as ns,aB as rn,aC as da,aD as pa,aE as ha,aF as On,aG as ma,aH as _a,aI as is,aJ as rs,aK as as,aL as os,aM as ss,aN as fs,aO as us,aP as ls,aQ as Wi,aR as cs,aS as Dn,aT as ds,aU as Xi,aV as zi,aW as Ki,aX as ps,aY as qi,aZ as hs,a_ as Ei,a$ as li,b0 as ga,b1 as va,b2 as Ea,b3 as ci,b4 as Ma,b5 as ms,b6 as _s,b7 as gs,b8 as vs,b9 as Sa,ba as Es,bb as Ms,bc as Ss,bd as Qn,be as Jn,bf as jn,bg as ei,bh as Yi,bi as $i,bj as Zi,bk as Qi,bl as Ji,bm as ji,bn as er,bo as tr,bp as nr,bq as di,br as ir,bs as rr,bt as ar,bu as or,bv as sr,bw as fr,bx as ur,by as lr,bz as cr,bA as dr,bB as pr,bC as hr,bD as mr,bE as _r,bF as gr,bG as vr,bH as Er,bI as Mr,bJ as Sr,bK as xr,bL as pi,bM as Tr,bN as xa,bO as Ar,bP as Ta,bQ as xs,bR as Ts,bS as Rr,bT as vt,bU as As,bV as Aa,bW as Ra,bX as ba,bY as Ca,bZ as Pa,b_ as Ua,b$ as La,c0 as ti,c1 as ni,c2 as Mi,c3 as Bn,c4 as Sn,c5 as Rs,c6 as bs,c7 as Cs,c8 as Ps,c9 as Us,ca as Ls,cb as ws,cc as Is,cd as Ds,ce as ys}from"./core-BSImhmJw.js";const Ns="modulepreload",Fs=function(e){return"/hsl-3d/"+e},br={},Os=function(n,t,i){let f=Promise.resolve();if(t&&t.length>0){let u=function(x){return Promise.all(x.map(O=>Promise.resolve(O).then(P=>({status:"fulfilled",value:P}),P=>({status:"rejected",reason:P}))))};document.getElementsByTagName("link");const p=document.querySelector("meta[property=csp-nonce]"),b=(p==null?void 0:p.nonce)||(p==null?void 0:p.getAttribute("nonce"));f=u(t.map(x=>{if(x=Fs(x),x in br)return;br[x]=!0;const O=x.endsWith(".css"),P=O?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${x}"]${P}`))return;const _=document.createElement("link");if(_.rel=O?"stylesheet":Ns,O||(_.as="script"),_.crossOrigin="",_.href=x,b&&_.setAttribute("nonce",b),document.head.appendChild(_),O)return new Promise((v,R)=>{_.addEventListener("load",v),_.addEventListener("error",()=>R(new Error(`Unable to preload CSS for ${x}`)))})}))}function o(u){const p=new Event("vite:preloadError",{cancelable:!0});if(p.payload=u,window.dispatchEvent(p),!p.defaultPrevented)throw u}return f.then(u=>{for(const p of u||[])p.status==="rejected"&&o(p.reason);return n().catch(o)})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wa(){let e=null,n=!1,t=null,i=null;function f(o,u){i=e.requestAnimationFrame(f),t(o,u)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(f),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function Bs(e){const n=new WeakMap;function t(p,b){const x=p.array,O=p.usage,P=x.byteLength,_=e.createBuffer();e.bindBuffer(b,_),e.bufferData(b,x,O),p.onUploadCallback();let v;if(x instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&x instanceof Float16Array)v=e.HALF_FLOAT;else if(x instanceof Uint16Array)p.isFloat16BufferAttribute?v=e.HALF_FLOAT:v=e.UNSIGNED_SHORT;else if(x instanceof Int16Array)v=e.SHORT;else if(x instanceof Uint32Array)v=e.UNSIGNED_INT;else if(x instanceof Int32Array)v=e.INT;else if(x instanceof Int8Array)v=e.BYTE;else if(x instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(x instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:_,type:v,bytesPerElement:x.BYTES_PER_ELEMENT,version:p.version,size:P}}function i(p,b,x){const O=b.array,P=b.updateRanges;if(e.bindBuffer(x,p),P.length===0)e.bufferSubData(x,0,O);else{P.sort((v,R)=>v.start-R.start);let _=0;for(let v=1;v<P.length;v++){const R=P[_],F=P[v];F.start<=R.start+R.count+1?R.count=Math.max(R.count,F.start+F.count-R.start):(++_,P[_]=F)}P.length=_+1;for(let v=0,R=P.length;v<R;v++){const F=P[v];e.bufferSubData(x,F.start*O.BYTES_PER_ELEMENT,O,F.start,F.count)}b.clearUpdateRanges()}b.onUploadCallback()}function f(p){return p.isInterleavedBufferAttribute&&(p=p.data),n.get(p)}function o(p){p.isInterleavedBufferAttribute&&(p=p.data);const b=n.get(p);b&&(e.deleteBuffer(b.buffer),n.delete(p))}function u(p,b){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const O=n.get(p);(!O||O.version<p.version)&&n.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const x=n.get(p);if(x===void 0)n.set(p,t(p,b));else if(x.version<p.version){if(x.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(x.buffer,p,b),x.version=p.version}}return{get:f,remove:o,update:u}}var Gs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hs=`#ifdef USE_ALPHAHASH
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
#endif`,Vs=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ks=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ws=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zs=`#ifdef USE_AOMAP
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
#endif`,Ks=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qs=`#ifdef USE_BATCHING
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
#endif`,Ys=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$s=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zs=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qs="#error Unbundled Three material",Js="#error Unbundled Three material",js="#error Unbundled Three material",ef=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uf=`#define PI 3.141592653589793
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
} // validated`,lf=`vec3 transformedNormal = objectNormal;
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
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pf="#error Unbundled Three material",hf="#error Unbundled Three material",mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",_f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gf=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bf="#error Unbundled Three material",Cf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pf="#error Unbundled Three material",Uf="#error Unbundled Three material",Lf="#error Unbundled Three material",wf="#error Unbundled Three material",If="#error Unbundled Three material",Df="#error Unbundled Three material",yf="#error Unbundled Three material",Nf="#error Unbundled Three material",Ff="#error Unbundled Three material",Of="#error Unbundled Three material",Bf="#error Unbundled Three material",Gf="#error Unbundled Three material",Hf="#error Unbundled Three material",Vf="#error Unbundled Three material",kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$f=`#if defined( USE_POINTS_UV )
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
#endif`,Zf="#error Unbundled Three material",Qf="#error Unbundled Three material",Jf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jf=`#if defined( USE_MORPHCOLORS )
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
#endif`,eu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tu=`#ifdef USE_MORPHTARGETS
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
#endif`,nu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iu="#error Unbundled Three material",ru="#error Unbundled Three material",au="#error Unbundled Three material",ou="#error Unbundled Three material",su="#error Unbundled Three material",fu="#error Unbundled Three material",uu="#error Unbundled Three material",lu="#error Unbundled Three material",cu="#error Unbundled Three material",du="#error Unbundled Three material",pu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_u=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eu="#error Unbundled Three material",Mu="#error Unbundled Three material",Su="#error Unbundled Three material",xu="#error Unbundled Three material",Tu="#error Unbundled Three material",Au="#error Unbundled Three material",Ru=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bu=`#ifdef USE_SKINNING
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
#endif`,Cu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pu=`#ifdef USE_SKINNING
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
#endif`,Uu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Du="#error Unbundled Three material",yu="#error Unbundled Three material",Nu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ou=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hu=`uniform sampler2D t2D;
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
}`,Vu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ku=`uniform float backgroundBlurriness;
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
}`,Wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zu=`#include <common>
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
}`,Ku=`#if DEPTH_PACKING == 3200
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
}`,qu=`#define DISTANCE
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
}`,Yu=`#define DISTANCE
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
}`,$u=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qu=`uniform float scale;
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
}`,Ju=`uniform vec3 diffuse;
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
}`,ju=`#include <common>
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
}`,el=`uniform vec3 diffuse;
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
}`,tl="#error Unbundled Three material",nl="#error Unbundled Three material",il="#error Unbundled Three material",rl="#error Unbundled Three material",al="#error Unbundled Three material",ol="#error Unbundled Three material",sl="#error Unbundled Three material",fl="#error Unbundled Three material",ul="#error Unbundled Three material",ll="#error Unbundled Three material",cl="#error Unbundled Three material",dl="#error Unbundled Three material",pl=`uniform float size;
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
}`,hl=`uniform vec3 diffuse;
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
}`,ml="#error Unbundled Three material",_l="#error Unbundled Three material",gl=`uniform float rotation;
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
}`,vl=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:Gs,alphahash_pars_fragment:Hs,alphamap_fragment:Vs,alphamap_pars_fragment:ks,alphatest_fragment:Ws,alphatest_pars_fragment:Xs,aomap_fragment:zs,aomap_pars_fragment:Ks,batching_pars_vertex:qs,batching_vertex:Ys,begin_vertex:$s,beginnormal_vertex:Zs,bsdfs:Qs,iridescence_fragment:Js,bumpmap_pars_fragment:js,clipping_planes_fragment:ef,clipping_planes_pars_fragment:tf,clipping_planes_pars_vertex:nf,clipping_planes_vertex:rf,color_fragment:af,color_pars_fragment:of,color_pars_vertex:sf,color_vertex:ff,common:uf,defaultnormal_vertex:lf,displacementmap_pars_vertex:cf,displacementmap_vertex:df,emissivemap_fragment:pf,emissivemap_pars_fragment:hf,colorspace_fragment:mf,colorspace_pars_fragment:_f,envmap_fragment:gf,envmap_common_pars_fragment:vf,envmap_pars_fragment:Ef,envmap_pars_vertex:Mf,envmap_physical_pars_fragment:wf,envmap_vertex:Sf,fog_vertex:xf,fog_pars_vertex:Tf,fog_fragment:Af,fog_pars_fragment:Rf,gradientmap_pars_fragment:bf,lightmap_pars_fragment:Cf,lights_lambert_fragment:Pf,lights_lambert_pars_fragment:Uf,lights_pars_begin:Lf,lights_toon_fragment:If,lights_toon_pars_fragment:Df,lights_phong_fragment:yf,lights_phong_pars_fragment:Nf,lights_physical_fragment:Ff,lights_physical_pars_fragment:Of,lights_fragment_begin:Bf,lights_fragment_maps:Gf,lights_fragment_end:Hf,lightprobes_pars_fragment:Vf,logdepthbuf_fragment:kf,logdepthbuf_pars_fragment:Wf,logdepthbuf_pars_vertex:Xf,logdepthbuf_vertex:zf,map_fragment:Kf,map_pars_fragment:qf,map_particle_fragment:Yf,map_particle_pars_fragment:$f,metalnessmap_fragment:Zf,metalnessmap_pars_fragment:Qf,morphinstance_vertex:Jf,morphcolor_vertex:jf,morphnormal_vertex:eu,morphtarget_pars_vertex:tu,morphtarget_vertex:nu,normal_fragment_begin:iu,normal_fragment_maps:ru,normal_pars_fragment:au,normal_pars_vertex:ou,normal_vertex:su,normalmap_pars_fragment:fu,clearcoat_normal_fragment_begin:uu,clearcoat_normal_fragment_maps:lu,clearcoat_pars_fragment:cu,iridescence_pars_fragment:du,opaque_fragment:pu,packing:hu,premultiplied_alpha_fragment:mu,project_vertex:_u,dithering_fragment:gu,dithering_pars_fragment:vu,roughnessmap_fragment:Eu,roughnessmap_pars_fragment:Mu,shadowmap_pars_fragment:Su,shadowmap_pars_vertex:xu,shadowmap_vertex:Tu,shadowmask_pars_fragment:Au,skinbase_vertex:Ru,skinning_pars_vertex:bu,skinning_vertex:Cu,skinnormal_vertex:Pu,specularmap_fragment:Uu,specularmap_pars_fragment:Lu,tonemapping_fragment:wu,tonemapping_pars_fragment:Iu,transmission_fragment:Du,transmission_pars_fragment:yu,uv_pars_fragment:Nu,uv_pars_vertex:Fu,uv_vertex:Ou,worldpos_vertex:Bu,background_vert:Gu,background_frag:Hu,backgroundCube_vert:Vu,backgroundCube_frag:ku,cube_vert:Wu,cube_frag:Xu,depth_vert:zu,depth_frag:Ku,distance_vert:qu,distance_frag:Yu,equirect_vert:$u,equirect_frag:Zu,linedashed_vert:Qu,linedashed_frag:Ju,meshbasic_vert:ju,meshbasic_frag:el,meshlambert_vert:tl,meshlambert_frag:nl,meshmatcap_vert:il,meshmatcap_frag:rl,meshnormal_vert:al,meshnormal_frag:ol,meshphong_vert:sl,meshphong_frag:fl,meshphysical_vert:ul,meshphysical_frag:ll,meshtoon_vert:cl,meshtoon_frag:dl,points_vert:pl,points_frag:hl,shadow_vert:ml,shadow_frag:_l,sprite_vert:gl,sprite_frag:vl},de={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},wt={basic:{uniforms:vt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:vt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:vt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:vt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:vt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Qe(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:vt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:vt([de.points,de.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:vt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:vt([de.common,de.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:vt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:vt([de.sprite,de.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:vt([de.common,de.displacementmap,{referencePosition:{value:new ke},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:vt([de.lights,de.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};wt.physical={uniforms:vt([wt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};const Pn={r:0,b:0,g:0},El=new on,Ia=new Oe;Ia.set(-1,0,0,0,1,0,0,0,1);function Ml(e,n,t,i,f,o){const u=new Qe(0);let p=f===!0?0:1,b,x,O=null,P=0,_=null;function v(E){let I=E.isScene===!0?E.background:null;if(I&&I.isTexture){const S=E.backgroundBlurriness>0;I=n.get(I,S)}return I}function R(E){let I=!1;const S=v(E);S===null?c(u,p):S&&S.isColor&&(c(S,1),I=!0);const L=e.xr.getEnvironmentBlendMode();L==="additive"?t.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(e.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function F(E,I){const S=v(I);S&&S.isCubeTexture?(x===void 0&&(x=new en(new Ei(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:li(wt.backgroundCube.uniforms),vertexShader:wt.backgroundCube.vertexShader,fragmentShader:wt.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(L,M,s){this.matrixWorld.copyPosition(s.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(x)),x.material.uniforms.envMap.value=S,x.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(El.makeRotationFromEuler(I.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&x.material.uniforms.backgroundRotation.value.premultiply(Ia),x.material.toneMapped=et.getTransfer(S.colorSpace)!==Ke,(O!==S||P!==S.version||_!==e.toneMapping)&&(x.material.needsUpdate=!0,O=S,P=S.version,_=e.toneMapping),x.layers.enableAll(),E.unshift(x,x.geometry,x.material,0,0,null)):S&&S.isTexture&&(b===void 0&&(b=new en(new ga(2,2),new zt({name:"BackgroundMaterial",uniforms:li(wt.background.uniforms),vertexShader:wt.background.vertexShader,fragmentShader:wt.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),b.geometry.deleteAttribute("normal"),Object.defineProperty(b.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(b)),b.material.uniforms.t2D.value=S,b.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,b.material.toneMapped=et.getTransfer(S.colorSpace)!==Ke,S.matrixAutoUpdate===!0&&S.updateMatrix(),b.material.uniforms.uvTransform.value.copy(S.matrix),(O!==S||P!==S.version||_!==e.toneMapping)&&(b.material.needsUpdate=!0,O=S,P=S.version,_=e.toneMapping),b.layers.enableAll(),E.unshift(b,b.geometry,b.material,0,0,null))}function c(E,I){E.getRGB(Pn,va(e)),t.buffers.color.setClear(Pn.r,Pn.g,Pn.b,I,o)}function l(){x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0),b!==void 0&&(b.geometry.dispose(),b.material.dispose(),b=void 0)}return{getClearColor:function(){return u},setClearColor:function(E,I=1){u.set(E),p=I,c(u,p)},getClearAlpha:function(){return p},setClearAlpha:function(E){p=E,c(u,p)},render:R,addToRenderList:F,dispose:l}}function Sl(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},f=_(null);let o=f,u=!1;function p(N,z,$,A,Q){let Y=!1;const V=P(N,A,$,z);o!==V&&(o=V,x(o.object)),Y=v(N,A,$,Q),Y&&R(N,A,$,Q),Q!==null&&n.update(Q,e.ELEMENT_ARRAY_BUFFER),(Y||u)&&(u=!1,S(N,z,$,A),Q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Q).buffer))}function b(){return e.createVertexArray()}function x(N){return e.bindVertexArray(N)}function O(N){return e.deleteVertexArray(N)}function P(N,z,$,A){const Q=A.wireframe===!0;let Y=i[z.id];Y===void 0&&(Y={},i[z.id]=Y);const V=N.isInstancedMesh===!0?N.id:0;let le=Y[V];le===void 0&&(le={},Y[V]=le);let K=le[$.id];K===void 0&&(K={},le[$.id]=K);let j=K[Q];return j===void 0&&(j=_(b()),K[Q]=j),j}function _(N){const z=[],$=[],A=[];for(let Q=0;Q<t;Q++)z[Q]=0,$[Q]=0,A[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:$,attributeDivisors:A,object:N,attributes:{},index:null}}function v(N,z,$,A){const Q=o.attributes,Y=z.attributes;let V=0;const le=$.getAttributes();for(const K in le)if(le[K].location>=0){const ie=Q[K];let Ae=Y[K];if(Ae===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(Ae=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(Ae=N.instanceColor)),ie===void 0||ie.attribute!==Ae||Ae&&ie.data!==Ae.data)return!0;V++}return o.attributesNum!==V||o.index!==A}function R(N,z,$,A){const Q={},Y=z.attributes;let V=0;const le=$.getAttributes();for(const K in le)if(le[K].location>=0){let ie=Y[K];ie===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor));const Ae={};Ae.attribute=ie,ie&&ie.data&&(Ae.data=ie.data),Q[K]=Ae,V++}o.attributes=Q,o.attributesNum=V,o.index=A}function F(){const N=o.newAttributes;for(let z=0,$=N.length;z<$;z++)N[z]=0}function c(N){l(N,0)}function l(N,z){const $=o.newAttributes,A=o.enabledAttributes,Q=o.attributeDivisors;$[N]=1,A[N]===0&&(e.enableVertexAttribArray(N),A[N]=1),Q[N]!==z&&(e.vertexAttribDivisor(N,z),Q[N]=z)}function E(){const N=o.newAttributes,z=o.enabledAttributes;for(let $=0,A=z.length;$<A;$++)z[$]!==N[$]&&(e.disableVertexAttribArray($),z[$]=0)}function I(N,z,$,A,Q,Y,V){V===!0?e.vertexAttribIPointer(N,z,$,Q,Y):e.vertexAttribPointer(N,z,$,A,Q,Y)}function S(N,z,$,A){F();const Q=A.attributes,Y=$.getAttributes(),V=z.defaultAttributeValues;for(const le in Y){const K=Y[le];if(K.location>=0){let j=Q[le];if(j===void 0&&(le==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),le==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){const ie=j.normalized,Ae=j.itemSize,De=n.get(j);if(De===void 0)continue;const W=De.buffer,he=De.type,Ee=De.bytesPerElement,Re=he===e.INT||he===e.UNSIGNED_INT||j.gpuType===Sa;if(j.isInterleavedBufferAttribute){const me=j.data,Ie=me.isInterleavedBuffer===!0?me.stride:me.itemSize,_t=j.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let be=0;be<K.locationSize;be++)l(K.location+be,me.meshPerAttribute);N.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let be=0;be<K.locationSize;be++)c(K.location+be);e.bindBuffer(e.ARRAY_BUFFER,W);for(let be=0;be<K.locationSize;be++)I(K.location+be,Ae/K.locationSize,he,ie,Ie*Ee,(_t+Ae/K.locationSize*be)*Ee,Re)}else{if(j.isInstancedBufferAttribute){for(let me=0;me<K.locationSize;me++)l(K.location+me,j.meshPerAttribute);N.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let me=0;me<K.locationSize;me++)c(K.location+me);e.bindBuffer(e.ARRAY_BUFFER,W);for(let me=0;me<K.locationSize;me++)I(K.location+me,Ae/K.locationSize,he,ie,Ae*Ee,Ae/K.locationSize*me*Ee,Re)}}else if(V!==void 0){const ie=V[le];if(ie!==void 0)switch(ie.length){case 2:e.vertexAttrib2fv(K.location,ie);break;case 3:e.vertexAttrib3fv(K.location,ie);break;case 4:e.vertexAttrib4fv(K.location,ie);break;default:e.vertexAttrib1fv(K.location,ie)}}}}E()}function L(){q();for(const N in i){const z=i[N];for(const $ in z){const A=z[$];for(const Q in A){const Y=A[Q];for(const V in Y)O(Y[V].object),delete Y[V];delete A[Q]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;const z=i[N.id];for(const $ in z){const A=z[$];for(const Q in A){const Y=A[Q];for(const V in Y)O(Y[V].object),delete Y[V];delete A[Q]}}delete i[N.id]}function s(N){for(const z in i){const $=i[z];for(const A in $){const Q=$[A];if(Q[N.id]===void 0)continue;const Y=Q[N.id];for(const V in Y)O(Y[V].object),delete Y[V];delete Q[N.id]}}}function h(N){for(const z in i){const $=i[z],A=N.isInstancedMesh===!0?N.id:0,Q=$[A];if(Q!==void 0){for(const Y in Q){const V=Q[Y];for(const le in V)O(V[le].object),delete V[le];delete Q[Y]}delete $[A],Object.keys($).length===0&&delete i[z]}}}function q(){D(),u=!0,o!==f&&(o=f,x(o.object))}function D(){f.geometry=null,f.program=null,f.wireframe=!1}return{setup:p,reset:q,resetDefaultState:D,dispose:L,releaseStatesOfGeometry:M,releaseStatesOfObject:h,releaseStatesOfProgram:s,initAttributes:F,enableAttribute:c,disableUnusedAttributes:E}}function xl(e,n,t){let i;function f(b){i=b}function o(b,x){e.drawArrays(i,b,x),t.update(x,i,1)}function u(b,x,O){O!==0&&(e.drawArraysInstanced(i,b,x,O),t.update(x,i,O))}function p(b,x,O){if(O===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,b,0,x,0,O);let _=0;for(let v=0;v<O;v++)_+=x[v];t.update(_,i,1)}this.setMode=f,this.render=o,this.renderInstances=u,this.renderMultiDraw=p}function Tl(e,n,t,i){let f;function o(){if(f!==void 0)return f;if(n.has("EXT_texture_filter_anisotropic")===!0){const s=n.get("EXT_texture_filter_anisotropic");f=e.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else f=0;return f}function u(s){return!(s!==Wt&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(s){const h=s===Gt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(s!==It&&s!==kt&&!h&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function b(s){if(s==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";s="mediump"}return s==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let x=t.precision!==void 0?t.precision:"highp";const O=b(x);O!==x&&(Ve("WebGLRenderer:",x,"not supported, using",O,"instead."),x=O);const P=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&P===!1;t.reversedDepthBuffer===!0&&P===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&P===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const v=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),F=e.getParameter(e.MAX_TEXTURE_SIZE),c=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),l=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),I=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=e.getParameter(e.MAX_SAMPLES),M=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:b,textureFormatReadable:u,textureTypeReadable:p,precision:x,logarithmicDepthBuffer:_,reversedDepthBuffer:P,maxTextures:v,maxVertexTextures:R,maxTextureSize:F,maxCubemapSize:c,maxAttributes:l,maxVertexUniforms:E,maxVaryings:I,maxFragmentUniforms:S,maxSamples:L,samples:M}}function Al(e){const n=this;let t=null,i=0,f=!1,o=!1;const u=new zo,p=new Oe,b={value:null,needsUpdate:!1};this.uniform=b,this.numPlanes=0,this.numIntersection=0,this.init=function(P,_){const v=P.length!==0||_||i!==0||f;return f=_,i=P.length,v},this.beginShadows=function(){o=!0,O(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(P,_){t=O(P,_,0)},this.setState=function(P,_,v){const R=P.clippingPlanes,F=P.clipIntersection,c=P.clipShadows,l=e.get(P);if(!f||R===null||R.length===0||o&&!c)o?O(null):x();else{const E=o?0:i,I=E*4;let S=l.clippingState||null;b.value=S,S=O(R,_,I,v);for(let L=0;L!==I;++L)S[L]=t[L];l.clippingState=S,this.numIntersection=F?this.numPlanes:0,this.numPlanes+=E}};function x(){b.value!==t&&(b.value=t,b.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function O(P,_,v,R){const F=P!==null?P.length:0;let c=null;if(F!==0){if(c=b.value,R!==!0||c===null){const l=v+F*4,E=_.matrixWorldInverse;p.getNormalMatrix(E),(c===null||c.length<l)&&(c=new Float32Array(l));for(let I=0,S=v;I!==F;++I,S+=4)u.copy(P[I]).applyMatrix4(E,p),u.normal.toArray(c,S),c[S+3]=u.constant}b.value=c,b.needsUpdate=!0}return n.numPlanes=F,n.numIntersection=0,c}}class Si extends Dt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},f=[i,i,i,i,i,i];this.texture=new Ea(f),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},f=new Ei(5,5,5),o=new zt({name:"CubemapFromEquirect",uniforms:li(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:St,blending:an});o.uniforms.tEquirect.value=t;const u=new en(f,o),p=t.minFilter;return t.minFilter===$t&&(t.minFilter=Pt),new ci(1,10,this).update(n,u),t.minFilter=p,u.geometry.dispose(),u.material.dispose(),this}clear(n,t=!0,i=!0,f=!0){const o=n.getRenderTarget();for(let u=0;u<6;u++)n.setRenderTarget(this,u),n.clear(t,i,f);n.setRenderTarget(o)}}const Cr=256,Rl=3,bl=20,Da=256,ya=16,Cl=3,Pl=new ke,Ul=new Qe;class Gn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ci(1,10,null),this._boxMesh=new en(new Ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,f=100,o={}){const{size:u=256,position:p=Pl}=o,b=this._renderer;this._setSize(u);const x=this._allocateTarget(),O=this._getSourceTarget(!0);t>0&&(O.texture.mipmapsAutoUpdate=!1);const P=b.autoClear,_=b.autoClearColor,v=b.autoClearDepth,R=b.autoClearStencil,F=n.background;b.autoClear=!0,b.autoClearColor=!0,b.autoClearDepth=!0,b.autoClearStencil=!0,F===null&&(n.background=b.getClearColor(Ul));const c=new ci(i,f,O);return c.position.copy(p),c.update(b,n),b.autoClear=P,b.autoClearColor=_,b.autoClearDepth=v,b.autoClearStencil=R,n.background=F,t>0&&(O.texture.mipmapsAutoUpdate=!0,this._blur(x,t)),this._applyPMREM(x),x}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ur(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Cr,Rs(n))}_fromTexture(n,t){n.mapping===Bn||n.mapping===Sn?this._setSize(n.image.length===0?Cr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Pr(n,!1,!1),i=Math.log2(n)-Rl;for(let f=0;f<=i;f++)t.texture.mipmaps.push({width:n>>f,height:n>>f});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pr(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const f=this._boxMesh,o=this._cubeCamera;f.material=i,o.renderTarget=n,o.activeMipmapLevel=t;const u=n.width>>t;n.viewport.set(0,0,u,u),o.update(this._renderer,f),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===Bn||n.mapping===Sn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lr()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ur()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Ll(),this._integrationMaterial=wl());const t=this._cubeSize,i=n.texture.mipmaps.length-1,f=this._ggxMaterial.uniforms;f.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/ya);for(let u=0;u<=i;u++){const p=Gn.lodToRoughness(u,i);if(u>i-Cl)o.roughness.value=p,this._renderCube(n,u,this._integrationMaterial);else{const b=p>0?Math.log2(t)+.5*Math.log2(6/(Da*Math.pow(p,4)))+.5:0;f.roughness.value=p,f.lodBias.value=b,this._renderCube(n,u,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Il());const i=this._blurMaterial,f=i.uniforms,o=this._sourceTarget;f.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,f.envMap.value=o.texture,this._renderCube(n,0,i),f.envMap.value=n.texture,this._renderCube(o,0,i)}}function Pr(e,n,t){return new Si(e,{minFilter:$t,generateMipmaps:n,type:Gt,colorSpace:Mi,depthBuffer:t})}function An(e,n,t){return new zt({name:e,uniforms:n,vertexShader:we.cube_vert,fragmentShader:t,side:St,blending:an,depthTest:!1,depthWrite:!1})}function Ll(){return An("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Da}u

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
	`)}function wl(){return An("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ya}},`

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
	`)}function Il(){return An("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bl}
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
	`)}function Ur(){return An("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lr(){return An("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Dl(e){let n=new WeakMap,t=new WeakMap,i=null;function f(_,v=!1){return _==null?null:v?u(_):o(_)}function o(_){if(_&&_.isTexture){const v=_.mapping;if(v===ti||v===ni)if(n.has(_)){const R=n.get(_).texture;return p(R,_.mapping)}else{const R=_.image;if(R&&R.height>0){const F=new Si(R.height);return F.fromEquirectangularTexture(e,_),n.set(_,F),_.addEventListener("dispose",x),p(F.texture,_.mapping)}else return null}}return _}function u(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const v=_.mapping,R=v===ti||v===ni,F=v===Bn||v===Sn;if(R||F){let c=t.get(_);const l=c!==void 0?c.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==l)return i===null&&(i=new Gn(e)),c=R?i.fromEquirectangular(_,c):i.fromCubemap(_,c),c.texture.pmremVersion=_.pmremVersion,t.set(_,c),c.texture;if(c!==void 0)return c.texture;{const E=_.image;return R&&E&&E.height>0||F&&E&&b(E)?(i===null&&(i=new Gn(e)),c=R?i.fromEquirectangular(_):i.fromCubemap(_),c.texture.pmremVersion=_.pmremVersion,t.set(_,c),_.addEventListener("dispose",O),c.texture):null}}}return _}function p(_,v){return v===ti?_.mapping=Bn:v===ni&&(_.mapping=Sn),_}function b(_){let v=0;const R=6;for(let F=0;F<R;F++)_[F]!==void 0&&v++;return v===R}function x(_){const v=_.target;v.removeEventListener("dispose",x);const R=n.get(v);R!==void 0&&(n.delete(v),R.dispose())}function O(_){const v=_.target;v.removeEventListener("dispose",O);const R=t.get(v);R!==void 0&&(t.delete(v),R.dispose())}function P(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:f,dispose:P}}function yl(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const f=e.getExtension(i);return n[i]=f,f}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const f=t(i);return f===null&&ns("WebGLRenderer: "+i+" extension not supported."),f}}}function Nl(e,n,t,i){const f={},o=new WeakMap,u=new FinalizationRegistry(R=>delete f[R]);function p(R){b(R.target)}function b(R){R.index!==null&&n.remove(R.index);for(const c in R.attributes)n.remove(R.attributes[c]);R.removeEventListener("dispose",p),delete f[R.id],u.unregister(R);const F=o.get(R);F&&(n.remove(F),o.delete(R)),i.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,t.memory.geometries--}function x(R,F){return f[F.id]!==void 0||(F.addEventListener("dispose",p),f[F.id]=new WeakRef(F),u.register(F,F.id,F),t.memory.geometries++),F}function O(R){const F=R.attributes;for(const c in F)n.update(F[c],e.ARRAY_BUFFER)}function P(R){const F=R.index,c=R.attributes.position;let l=0;if(c===void 0)return;const E=F!==null?F.array.length:c.array.length/3-1,I=c.count>=65535?xs:Ts,S=new I(Math.ceil(E/3)*6,1),L=S.array;if(F!==null){const s=F.array;l=F.version;for(let h=0,q=0;h<E;h+=3){const D=s[h+0],N=s[h+1],z=s[h+2];L[q++]=D,L[q++]=N,L[q++]=N,L[q++]=z,L[q++]=z,L[q++]=D}}else{l=c.version;for(let s=0,h=0;s<E;s+=3){const q=s+0,D=s+1,N=s+2;L[h++]=q,L[h++]=D,L[h++]=D,L[h++]=N,L[h++]=N,L[h++]=q}}S.version=l;const M=o.get(R);M&&n.remove(M),o.set(R,S)}function _(R){const F=o.get(R);if(F){const c=R.index;c!==null&&F.version<c.version&&P(R)}else P(R);return o.get(R)}function v(){for(const R in f){const F=f[R].deref();F!==void 0&&b(F)}}return{get:x,update:O,getWireframeAttribute:_,dispose:v}}function Fl(e,n,t){let i;function f(P){i=P}let o,u;function p(P){o=P.type,u=P.bytesPerElement}function b(P,_){e.drawElements(i,_,o,P*u),t.update(_,i,1)}function x(P,_,v){v!==0&&(e.drawElementsInstanced(i,_,o,P*u,v),t.update(_,i,v))}function O(P,_,v){if(v===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,o,P,0,v);let F=0;for(let c=0;c<v;c++)F+=_[c];t.update(F,i,1)}this.setMode=f,this.setIndex=p,this.render=b,this.renderInstances=x,this.renderMultiDraw=O}function Ol(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,u,p){switch(t.calls++,u){case e.TRIANGLES:t.triangles+=p*(o/3);break;case e.LINES:t.lines+=p*(o/2);break;case e.LINE_STRIP:t.lines+=p*(o-1);break;case e.LINE_LOOP:t.lines+=p*o;break;case e.POINTS:t.points+=p*o;break;default:Ze("WebGLInfo: Unknown draw mode:",u);break}}function f(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:f,update:i}}function Bl(e,n,t){const i=new WeakMap,f=new mt;function o(u,p,b){const x=u.morphTargetInfluences,O=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,P=O!==void 0?O.length:0;let _=i.get(p);if(_===void 0||_.count!==P){let q=function(){s.dispose(),i.delete(p),p.removeEventListener("dispose",q)};_!==void 0&&_.texture.dispose();const v=p.morphAttributes.position!==void 0,R=p.morphAttributes.normal!==void 0,F=p.morphAttributes.color!==void 0,c=p.morphAttributes.position||[],l=p.morphAttributes.normal||[],E=p.morphAttributes.color||[];let I=0;v===!0&&(I=1),R===!0&&(I=2),F===!0&&(I=3);let S=p.attributes.position.count*I,L=1;S>n.maxTextureSize&&(L=Math.ceil(S/n.maxTextureSize),S=n.maxTextureSize);const M=new Float32Array(S*L*4*P),s=new xa(M,S,L,P);s.type=kt,s.needsUpdate=!0;const h=I*4;for(let D=0;D<P;D++){const N=c[D],z=l[D],$=E[D],A=S*L*4*D;for(let Q=0;Q<N.count;Q++){const Y=Q*h;v===!0&&(f.fromBufferAttribute(N,Q),M[A+Y+0]=f.x,M[A+Y+1]=f.y,M[A+Y+2]=f.z,M[A+Y+3]=0),R===!0&&(f.fromBufferAttribute(z,Q),M[A+Y+4]=f.x,M[A+Y+5]=f.y,M[A+Y+6]=f.z,M[A+Y+7]=0),F===!0&&(f.fromBufferAttribute($,Q),M[A+Y+8]=f.x,M[A+Y+9]=f.y,M[A+Y+10]=f.z,M[A+Y+11]=$.itemSize===4?f.w:1)}}_={count:P,texture:s,size:new Mt(S,L)},i.set(p,_),p.addEventListener("dispose",q)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)b.getUniforms().setValue(e,"morphTexture",u.morphTexture,t);else{let v=0;for(let F=0;F<x.length;F++)v+=x[F];const R=p.morphTargetsRelative?1:1-v;b.getUniforms().setValue(e,"morphTargetBaseInfluence",R),b.getUniforms().setValue(e,"morphTargetInfluences",x)}b.getUniforms().setValue(e,"morphTargetsTexture",_.texture,t),b.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}return{update:o}}function Gl(e,n,t,i,f){let o=new WeakMap;function u(x){const O=f.render.frame,P=x.geometry,_=n.get(x,P);if(o.get(_)!==O&&(n.update(_),o.set(_,O)),x.isInstancedMesh&&(x.hasEventListener("dispose",b)===!1&&x.addEventListener("dispose",b),o.get(x)!==O&&(t.update(x.instanceMatrix,e.ARRAY_BUFFER),x.instanceColor!==null&&t.update(x.instanceColor,e.ARRAY_BUFFER),o.set(x,O))),x.isSkinnedMesh){const v=x.skeleton;o.get(v)!==O&&(v.update(),o.set(v,O))}return _}function p(){o=new WeakMap}function b(x){const O=x.target;O.removeEventListener("dispose",b),i.releaseStatesOfObject(O),t.remove(O.instanceMatrix),O.instanceColor!==null&&t.remove(O.instanceColor)}return{update:u,dispose:p}}const Hl={[La]:"LINEAR_TONE_MAPPING",[Ua]:"REINHARD_TONE_MAPPING",[Pa]:"CINEON_TONE_MAPPING",[Ca]:"ACES_FILMIC_TONE_MAPPING",[ba]:"AGX_TONE_MAPPING",[Ra]:"NEUTRAL_TONE_MAPPING",[Aa]:"CUSTOM_TONE_MAPPING"};function Vl(e,n,t,i,f,o){const u=new Dt(n,t,{type:e,depthBuffer:f,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let p=null,b=null,x=null;const O=new la;O.setAttribute("position",new ki([-1,3,0,-1,-1,0,3,-1,0],3)),O.setAttribute("uv",new ki([0,2,0,0,2,0],2));const P=new Zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new en(O,P),v=new Qo(-1,1,1,-1,0,1);let R=null,F=null,c=!1,l,E=null,I=[],S=!1;this.setSize=function(L,M){u.setSize(L,M),p!==null&&p.setSize(L,M),b!==null&&b.setSize(L,M);for(let s=0;s<I.length;s++){const h=I[s];h.setSize&&h.setSize(L,M)}},this.setEffects=function(L){I=L,S=I.length>0&&I[0].isRenderPass===!0;const M=u.width,s=u.height;I.length>0&&p===null&&(p=new Dt(M,s,{type:Gt,depthBuffer:!1,stencilBuffer:!1}),b=new Dt(M,s,{type:Gt,depthBuffer:!1,stencilBuffer:!1}));const h=f===!0&&I.some(q=>q.needsDepthTexture===!0);h!==(u.depthTexture!==null)&&(h===!0&&x===null&&(x=new En(M,s),o===!0&&(x.format=Qt,x.type=fn)),u.dispose(),u.depthTexture=h?x:null,u.resolveDepthBuffer=h,u.storeMultisampledDepthBuffer=h);for(let q=0;q<I.length;q++){const D=I[q];D.setSize&&D.setSize(M,s),h&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(x)}},this.begin=function(L,M){if(c||L.toneMapping===Bt&&I.length===0)return!1;if(E=M,M!==null){const s=M.width,h=M.height;(u.width!==s||u.height!==h)&&this.setSize(s,h)}return S===!1&&L.setRenderTarget(u),l=L.toneMapping,L.toneMapping=Bt,!0},this.hasRenderPass=function(){return S},this.end=function(L,M){L.toneMapping=l,c=!0;let s=u,h=p;for(let q=0;q<I.length;q++){const D=I[q];D.enabled!==!1&&(D.render(L,h,s,M),D.needsSwap!==!1&&(s=h,h=h===p?b:p))}if(R!==L.outputColorSpace||F!==L.toneMapping){R=L.outputColorSpace,F=L.toneMapping,P.defines={},et.getTransfer(R)===Ke&&(P.defines.SRGB_TRANSFER="");const q=Hl[F];q&&(P.defines[q]=""),P.needsUpdate=!0}P.uniforms.tDiffuse.value=s.texture,L.setRenderTarget(E),L.render(_,v),E=null,c=!1},this.isCompositing=function(){return c},this.dispose=function(){u.dispose(),p!==null&&p.dispose(),b!==null&&b.dispose(),O.dispose(),P.dispose()}}const Na=new ws,Fa=new En(1,1),Oa=new ca(1),Ba=new xa,Ga=new Ls,Ha=new Ea,wr=[],Ir=[],Dr=new Float32Array(16),yr=new Float32Array(9),Nr=new Float32Array(4);function un(e,n,t){const i=e[0];if(i<=0||i>0)return e;const f=n*t;let o=wr[f];if(o===void 0&&(o=new Float32Array(f),wr[f]=o),n!==0){i.toArray(o,0);for(let u=1,p=0;u!==n;++u)p+=t,e[u].toArray(o,p)}return o}function at(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ot(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Vn(e,n){let t=Ir[n];t===void 0&&(t=new Int32Array(n),Ir[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function kl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Wl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2fv(this.addr,n),ot(t,n)}}function Xl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(at(t,n))return;e.uniform3fv(this.addr,n),ot(t,n)}}function zl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4fv(this.addr,n),ot(t,n)}}function Kl(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ot(t,n)}else{if(at(t,i))return;Nr.set(i),e.uniformMatrix2fv(this.addr,!1,Nr),ot(t,i)}}function ql(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ot(t,n)}else{if(at(t,i))return;yr.set(i),e.uniformMatrix3fv(this.addr,!1,yr),ot(t,i)}}function Yl(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ot(t,n)}else{if(at(t,i))return;Dr.set(i),e.uniformMatrix4fv(this.addr,!1,Dr),ot(t,i)}}function $l(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Zl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2iv(this.addr,n),ot(t,n)}}function Ql(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(at(t,n))return;e.uniform3iv(this.addr,n),ot(t,n)}}function Jl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4iv(this.addr,n),ot(t,n)}}function jl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function ec(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2uiv(this.addr,n),ot(t,n)}}function tc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(at(t,n))return;e.uniform3uiv(this.addr,n),ot(t,n)}}function nc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4uiv(this.addr,n),ot(t,n)}}function kn(e){return e.version===0&&(e.compareFunction=ua,e.needsUpdate=!0),e}function ic(e,n,t){const i=this.cache,f=t.allocateTextureUnit();i[0]!==f&&(e.uniform1i(this.addr,f),i[0]=f);let o;this.type===e.SAMPLER_2D_SHADOW?o=kn(Fa):o=Na,t.setTexture2D(n||o,f)}function rc(e,n,t){const i=this.cache,f=t.allocateTextureUnit();i[0]!==f&&(e.uniform1i(this.addr,f),i[0]=f),t.setTexture3D(n||Ga,f)}function ac(e,n,t){const i=this.cache,f=t.allocateTextureUnit();i[0]!==f&&(e.uniform1i(this.addr,f),i[0]=f);let o;this.type===e.SAMPLER_CUBE_SHADOW?o=kn(Oa):o=Ha,t.setTextureCube(n||o,f)}function oc(e,n,t){const i=this.cache,f=t.allocateTextureUnit();i[0]!==f&&(e.uniform1i(this.addr,f),i[0]=f),t.setTexture2DArray(n||Ba,f)}function sc(e){switch(e){case 5126:return kl;case 35664:return Wl;case 35665:return Xl;case 35666:return zl;case 35674:return Kl;case 35675:return ql;case 35676:return Yl;case 5124:case 35670:return $l;case 35667:case 35671:return Zl;case 35668:case 35672:return Ql;case 35669:case 35673:return Jl;case 5125:return jl;case 36294:return ec;case 36295:return tc;case 36296:return nc;case 35678:case 36198:case 36298:case 36306:case 35682:return ic;case 35679:case 36299:case 36307:return rc;case 35680:case 36300:case 36308:case 36293:return ac;case 36289:case 36303:case 36311:case 36292:return oc}}function fc(e,n){e.uniform1fv(this.addr,n)}function uc(e,n){const t=un(n,this.size,2);e.uniform2fv(this.addr,t)}function lc(e,n){const t=un(n,this.size,3);e.uniform3fv(this.addr,t)}function cc(e,n){const t=un(n,this.size,4);e.uniform4fv(this.addr,t)}function dc(e,n){const t=un(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function pc(e,n){const t=un(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function hc(e,n){const t=un(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function mc(e,n){e.uniform1iv(this.addr,n)}function _c(e,n){e.uniform2iv(this.addr,n)}function gc(e,n){e.uniform3iv(this.addr,n)}function vc(e,n){e.uniform4iv(this.addr,n)}function Ec(e,n){e.uniform1uiv(this.addr,n)}function Mc(e,n){e.uniform2uiv(this.addr,n)}function Sc(e,n){e.uniform3uiv(this.addr,n)}function xc(e,n){e.uniform4uiv(this.addr,n)}function Tc(e,n,t){const i=this.cache,f=n.length,o=Vn(t,f);at(i,o)||(e.uniform1iv(this.addr,o),ot(i,o));let u;this.type===e.SAMPLER_2D_SHADOW?u=kn(Fa):u=Na;for(let p=0;p!==f;++p)t.setTexture2D(n[p]||u,o[p])}function Ac(e,n,t){const i=this.cache,f=n.length,o=Vn(t,f);at(i,o)||(e.uniform1iv(this.addr,o),ot(i,o));for(let u=0;u!==f;++u)t.setTexture3D(n[u]||Ga,o[u])}function Rc(e,n,t){const i=this.cache,f=n.length,o=Vn(t,f);at(i,o)||(e.uniform1iv(this.addr,o),ot(i,o));let u;this.type===e.SAMPLER_CUBE_SHADOW?u=kn(Oa):u=Ha;for(let p=0;p!==f;++p)t.setTextureCube(n[p]||u,o[p])}function bc(e,n,t){const i=this.cache,f=n.length,o=Vn(t,f);at(i,o)||(e.uniform1iv(this.addr,o),ot(i,o));for(let u=0;u!==f;++u)t.setTexture2DArray(n[u]||Ba,o[u])}function Cc(e){switch(e){case 5126:return fc;case 35664:return uc;case 35665:return lc;case 35666:return cc;case 35674:return dc;case 35675:return pc;case 35676:return hc;case 5124:case 35670:return mc;case 35667:case 35671:return _c;case 35668:case 35672:return gc;case 35669:case 35673:return vc;case 5125:return Ec;case 36294:return Mc;case 36295:return Sc;case 36296:return xc;case 35678:case 36198:case 36298:case 36306:case 35682:return Tc;case 35679:case 36299:case 36307:return Ac;case 35680:case 36300:case 36308:case 36293:return Rc;case 36289:case 36303:case 36311:case 36292:return bc}}class Pc{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=sc(t.type)}}class Uc{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cc(t.type)}}class Lc{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const f=this.seq;for(let o=0,u=f.length;o!==u;++o){const p=f[o];p.setValue(n,t[p.id],i)}}}const ii=/(\w+)(\])?(\[|\.)?/g;function Fr(e,n){e.seq.push(n),e.map[n.id]=n}function wc(e,n,t){const i=e.name,f=i.length;for(ii.lastIndex=0;;){const o=ii.exec(i),u=ii.lastIndex;let p=o[1];const b=o[2]==="]",x=o[3];if(b&&(p=p|0),x===void 0||x==="["&&u+2===f){Fr(t,x===void 0?new Pc(p,e,n):new Uc(p,e,n));break}else{let P=t.map[p];P===void 0&&(P=new Lc(p),Fr(t,P)),t=P}}}class yn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let u=0;u<i;++u){const p=n.getActiveUniform(t,u),b=n.getUniformLocation(t,p.name);wc(p,b,this)}const f=[],o=[];for(const u of this.seq)u.type===n.SAMPLER_2D_SHADOW||u.type===n.SAMPLER_CUBE_SHADOW||u.type===n.SAMPLER_2D_ARRAY_SHADOW?f.push(u):o.push(u);f.length>0&&(this.seq=f.concat(o))}setValue(n,t,i,f){const o=this.map[t];o!==void 0&&o.setValue(n,i,f)}setOptional(n,t,i){const f=t[i];f!==void 0&&this.setValue(n,i,f)}static upload(n,t,i,f){for(let o=0,u=t.length;o!==u;++o){const p=t[o],b=i[p.id];b.needsUpdate!==!1&&p.setValue(n,b.value,f)}}static seqWithValue(n,t){const i=[];for(let f=0,o=n.length;f!==o;++f){const u=n[f];u.id in t&&i.push(u)}return i}}function Or(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Ic=37297;let Dc=0;function yc(e,n){const t=e.split(`
`),i=[],f=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let u=f;u<o;u++){const p=u+1;i.push(`${p===n?">":" "} ${p}: ${t[u]}`)}return i.join(`
`)}const Br=new Oe;function Nc(e){et._getMatrix(Br,et.workingColorSpace,e);const n=`mat3( ${Br.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(e)){case Ta:return[n,"LinearTransferOETF"];case Ke:return[n,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Gr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),o=(e.getShaderInfoLog(n)||"").trim();if(i&&o==="")return"";const u=/ERROR: 0:(\d+)/.exec(o);if(u){const p=parseInt(u[1]);return t.toUpperCase()+`

`+o+`

`+yc(e.getShaderSource(n),p)}else return o}function Fc(e,n){const t=Nc(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Oc={[La]:"Linear",[Ua]:"Reinhard",[Pa]:"Cineon",[Ca]:"ACESFilmic",[ba]:"AgX",[Ra]:"Neutral",[Aa]:"Custom"};function Bc(e,n){const t=Oc[n];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Un=new ke;function Gc(){et.getLuminanceCoefficients(Un);const e=Un.x.toFixed(4),n=Un.y.toFixed(4),t=Un.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hc(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mn).join(`
`)}function Vc(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function kc(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let f=0;f<i;f++){const o=e.getActiveAttrib(n,f),u=o.name;let p=1;o.type===e.FLOAT_MAT2&&(p=2),o.type===e.FLOAT_MAT3&&(p=3),o.type===e.FLOAT_MAT4&&(p=4),t[u]={type:o.type,location:e.getAttribLocation(n,u),locationSize:p}}return t}function mn(e){return e!==""}function Hr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Vr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Wc=/^[ \t]*#include +<([\w\d./]+)>/gm;function hi(e){return e.replace(Wc,Xc)}function Xc(e,n){const t=we[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return hi(t)}const zc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kr(e){return e.replace(zc,Kc)}function Kc(e,n,t,i){let f="";for(let o=parseInt(n);o<parseInt(t);o++)f+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return f}function Wr(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const qc={[In]:"SHADOWMAP_TYPE_PCF",[hn]:"SHADOWMAP_TYPE_VSM"};function Yc(e){return qc[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const $c={[Sn]:"ENVMAP_MODE_REFRACTION"};function Zc(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":$c[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Qc={[Us]:"ENVMAP_BLENDING_MULTIPLY",[Ps]:"ENVMAP_BLENDING_MIX",[Cs]:"ENVMAP_BLENDING_ADD"};function Jc(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Qc[e.combine]||"ENVMAP_BLENDING_NONE"}function jc(e,n,t,i){const f=e.getContext(),o=t.defines;let u=t.vertexShader,p=t.fragmentShader;const b=Yc(t),x=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",O=Zc(t),P=Jc(t),_=Hc(t),v=Vc(o),R=f.createProgram();let F,c,l=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(F=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(mn).join(`
`),F.length>0&&(F+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(mn).join(`
`),c.length>0&&(c+=`
`)):(F=[Wr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+O:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+b:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mn).join(`
`),c=[Wr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.envMap?"#define "+O:"",t.envMap?"#define "+P:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+b:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bt?"#define TONE_MAPPING":"",t.toneMapping!==Bt?we.tonemapping_pars_fragment:"",t.toneMapping!==Bt?Bc("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,Fc("linearToOutputTexel",t.outputColorSpace),Gc(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mn).join(`
`)),u=hi(u),u=Hr(u,t),u=Vr(u,t),p=hi(p),p=Hr(p,t),p=Vr(p,t),u=kr(u),p=kr(p),t.isRawShaderMaterial!==!0&&(l=`#version 300 es
`,F=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+F,c=["#define varying in",t.glslVersion===Rr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const E=l+F+u,I=l+c+p,S=Or(f,f.VERTEX_SHADER,E),L=Or(f,f.FRAGMENT_SHADER,I);f.attachShader(R,S),f.attachShader(R,L),t.index0AttributeName!==void 0?f.bindAttribLocation(R,0,t.index0AttributeName):t.hasPositionAttribute===!0&&f.bindAttribLocation(R,0,"position"),f.linkProgram(R);function M(D){if(e.debug.checkShaderErrors){const N=f.getProgramInfoLog(R)||"",z=f.getShaderInfoLog(S)||"",$=f.getShaderInfoLog(L)||"",A=N.trim(),Q=z.trim(),Y=$.trim();let V=!0,le=!0;if(f.getProgramParameter(R,f.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(f,R,S,L);else{const K=Gr(f,S,"vertex"),j=Gr(f,L,"fragment");Ze("WebGLProgram: Shader Error "+f.getError()+" - VALIDATE_STATUS "+f.getProgramParameter(R,f.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+A+`
`+K+`
`+j)}else A!==""?Ve("WebGLProgram: Program Info Log:",A):(Q===""||Y==="")&&(le=!1);le&&(D.diagnostics={runnable:V,programLog:A,vertexShader:{log:Q,prefix:F},fragmentShader:{log:Y,prefix:c}})}f.deleteShader(S),f.deleteShader(L),s=new yn(f,R),h=kc(f,R)}let s;this.getUniforms=function(){return s===void 0&&M(this),s};let h;this.getAttributes=function(){return h===void 0&&M(this),h};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=f.getProgramParameter(R,Ic)),q},this.destroy=function(){i.releaseStatesOfProgram(this),f.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dc++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=S,this.fragmentShader=L,this}let ed=0;class td{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const f=this._getShaderCacheForMaterial(n);return f.has(t)===!1&&(f.add(t),t.usedTimes++),f.has(i)===!1&&(f.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new nd(n),t.set(n,i)),i}}class nd{constructor(n){this.id=ed++,this.code=n,this.usedTimes=0}}function id(e){return e===sn||e===di||e===pi}function rd(e,n,t,i,f,o){const u=new As,p=new td,b=new Set,x=[],O=new Map,P=i.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(s){return b.add(s),s===0?"uv":`uv${s}`}function R(s,h,q,D,N,z){const $=D.fog,A=N.geometry,Q=s.isMeshStandardMaterial||s.isMeshLambertMaterial||s.isMeshPhongMaterial?D.environment:null,Y=s.isMeshStandardMaterial||s.isMeshLambertMaterial&&!s.envMap||s.isMeshPhongMaterial&&!s.envMap,V=n.get(s.envMap||Q,Y),le=_[s.type];let K=i.precision;s.precision!==null&&(K=i.getMaxPrecision(s.precision),K!==s.precision&&Ve("WebGLProgram.getParameters:",s.precision,"not supported, using",K,"instead."));const j=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ie=j!==void 0?j.length:0;let Ae=0;A.morphAttributes.position!==void 0&&(Ae=1),A.morphAttributes.normal!==void 0&&(Ae=2),A.morphAttributes.color!==void 0&&(Ae=3);let De,W,he,Ee;if(le){const ce=wt[le];De=ce.vertexShader,W=ce.fragmentShader}else{De=s.vertexShader,W=s.fragmentShader;const ce=p.getVertexShaderStage(s),He=p.getFragmentShaderStage(s);p.update(s,ce,He),he=ce.id,Ee=He.id}const Re=e.getRenderTarget(),me=e.state.buffers.depth.getReversed(),Ie=N.isInstancedMesh===!0,_t=N.isBatchedMesh===!0,be=!!s.map,qe=!!s.matcap,We=!!V,ye=We&&V.isPMREMTexture===!0,lt=!!s.aoMap,nt=!!s.lightMap,gt=!!s.bumpMap&&s.wireframe===!1,Je=!!s.normalMap,Ut=!!s.displacementMap,st=!!s.emissiveMap,xt=!!s.metalnessMap,Tt=!!s.roughnessMap,At=s.anisotropy>0,T=s.clearcoat>0,Rt=s.diffuseRoughness>0,Ye=s.dispersion>0,$e=s.retroreflectivity>0,ue=s.iridescence>0,it=s.sheen>0,Te=s.transmission>0,Ce=At&&!!s.anisotropyMap,d=T&&!!s.clearcoatMap,r=T&&!!s.clearcoatNormalMap,U=T&&!!s.clearcoatRoughnessMap,Z=Rt&&!!s.diffuseRoughnessMap,X=ue&&!!s.iridescenceMap,te=ue&&!!s.iridescenceThicknessMap,se=it&&!!s.sheenColorMap,G=it&&!!s.sheenRoughnessMap,H=!!s.specularMap,re=!!s.specularColorMap,m=!!s.specularIntensityMap,k=Te&&!!s.transmissionMap,B=Te&&!!s.thicknessMap,ae=!!s.gradientMap,ee=!!s.alphaMap,ne=s.alphaTest>0,Se=!!s.alphaHash,Le=!!s.extensions;let J=Bt;s.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(J=e.toneMapping);const xe=ye?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ue={shaderID:le,shaderType:s.type,shaderName:s.name,vertexShader:De,fragmentShader:W,defines:s.defines,customVertexShaderID:he,customFragmentShaderID:Ee,isRawShaderMaterial:s.isRawShaderMaterial===!0,glslVersion:s.glslVersion,precision:K,batching:_t,batchingColor:_t&&N._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&N.instanceColor!==null,instancingMorph:Ie&&N.morphTexture!==null,outputColorSpace:Re===null?e.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!s.alphaToCoverage,map:be,matcap:qe,envMap:We,envMapMode:We&&V.mapping,envMapPMREM:ye,envMapMaxLod:ye?xe.length-1:null,envMapSize:ye?xe[0].width:null,aoMap:lt,lightMap:nt,bumpMap:gt,normalMap:Je,displacementMap:Ut,emissiveMap:st,normalMapObjectSpace:Je&&s.normalMapType===hs,normalMapTangentSpace:Je&&s.normalMapType===qi,packedNormalMap:Je&&s.normalMapType===qi&&id(s.normalMap.format),metalnessMap:xt,roughnessMap:Tt,anisotropy:At,anisotropyMap:Ce,clearcoat:T,clearcoatMap:d,clearcoatNormalMap:r,clearcoatRoughnessMap:U,diffuseRoughness:Rt,diffuseRoughnessMap:Z,dispersion:Ye,retroreflection:$e,iridescence:ue,iridescenceMap:X,iridescenceThicknessMap:te,sheen:it,sheenColorMap:se,sheenRoughnessMap:G,specularMap:H,specularColorMap:re,specularIntensityMap:m,transmission:Te,transmissionMap:k,thicknessMap:B,gradientMap:ae,opaque:s.transparent===!1&&s.blending===Dn&&s.alphaToCoverage===!1,alphaMap:ee,alphaTest:ne,alphaHash:Se,combine:s.combine,mapUv:be&&v(s.map.channel),aoMapUv:lt&&v(s.aoMap.channel),lightMapUv:nt&&v(s.lightMap.channel),bumpMapUv:gt&&v(s.bumpMap.channel),normalMapUv:Je&&v(s.normalMap.channel),displacementMapUv:Ut&&v(s.displacementMap.channel),emissiveMapUv:st&&v(s.emissiveMap.channel),metalnessMapUv:xt&&v(s.metalnessMap.channel),roughnessMapUv:Tt&&v(s.roughnessMap.channel),anisotropyMapUv:Ce&&v(s.anisotropyMap.channel),clearcoatMapUv:d&&v(s.clearcoatMap.channel),clearcoatNormalMapUv:r&&v(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&v(s.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&v(s.diffuseRoughnessMap.channel),iridescenceMapUv:X&&v(s.iridescenceMap.channel),iridescenceThicknessMapUv:te&&v(s.iridescenceThicknessMap.channel),sheenColorMapUv:se&&v(s.sheenColorMap.channel),sheenRoughnessMapUv:G&&v(s.sheenRoughnessMap.channel),specularMapUv:H&&v(s.specularMap.channel),specularColorMapUv:re&&v(s.specularColorMap.channel),specularIntensityMapUv:m&&v(s.specularIntensityMap.channel),transmissionMapUv:k&&v(s.transmissionMap.channel),thicknessMapUv:B&&v(s.thicknessMap.channel),alphaMapUv:ee&&v(s.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Je||At),vertexNormals:!!A.attributes.normal,vertexColors:s.vertexColors,vertexAlphas:s.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!A.attributes.uv&&(be||ee),fog:!!$,useFog:s.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:s.wireframe===!1&&(s.flatShading===!0||A.attributes.normal===void 0&&Je===!1&&(s.isMeshLambertMaterial||s.isMeshPhongMaterial||s.isMeshStandardMaterial||s.isMeshPhysicalMaterial)),sizeAttenuation:s.sizeAttenuation===!0,logarithmicDepthBuffer:P,reversedDepthBuffer:me,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ae,numSunLights:h.sun.length,numDirLights:h.directional.length,numPointLights:h.point.length,numSpotLights:h.spot.length,numSpotLightMaps:h.spotLightMap.length,numRectAreaLights:h.rectArea.length,numHemiLights:h.hemi.length,numSunLightShadows:h.sunShadowMap.length,numDirLightShadows:h.directionalShadowMap.length,numPointLightShadows:h.pointShadowMap.length,numSpotLightShadows:h.spotShadowMap.length,numSpotLightShadowsWithMaps:h.numSpotLightShadowsWithMaps,numLightProbes:h.numLightProbes,numLightProbeGrids:z.filter(ce=>ce.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:s.dithering,shadowMapEnabled:e.shadowMap.enabled&&q.length>0,shadowMapType:e.shadowMap.type,toneMapping:J,decodeVideoTexture:be&&s.map.isVideoTexture===!0&&et.getTransfer(s.map.colorSpace)===Ke,decodeVideoTextureEmissive:st&&s.emissiveMap.isVideoTexture===!0&&et.getTransfer(s.emissiveMap.colorSpace)===Ke,premultipliedAlpha:s.premultipliedAlpha,doubleSided:s.side===Ft,flipSided:s.side===St,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionClipCullDistance:Le&&s.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&s.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()};return Ue.vertexUv1s=b.has(1),Ue.vertexUv2s=b.has(2),Ue.vertexUv3s=b.has(3),b.clear(),Ue}function F(s){const h=[];if(s.shaderID?h.push(s.shaderID):(h.push(s.customVertexShaderID),h.push(s.customFragmentShaderID)),s.defines!==void 0)for(const q in s.defines)h.push(q),h.push(s.defines[q]);return s.isRawShaderMaterial===!1&&(c(h,s),l(h,s),h.push(e.outputColorSpace)),h.push(s.customProgramCacheKey),h.join()}function c(s,h){s.push(h.precision),s.push(h.outputColorSpace),s.push(h.envMapMode),s.push(h.envMapPMREM),s.push(h.envMapMaxLod),s.push(h.envMapSize),s.push(h.mapUv),s.push(h.alphaMapUv),s.push(h.lightMapUv),s.push(h.aoMapUv),s.push(h.bumpMapUv),s.push(h.normalMapUv),s.push(h.displacementMapUv),s.push(h.emissiveMapUv),s.push(h.metalnessMapUv),s.push(h.roughnessMapUv),s.push(h.anisotropyMapUv),s.push(h.clearcoatMapUv),s.push(h.clearcoatNormalMapUv),s.push(h.clearcoatRoughnessMapUv),s.push(h.diffuseRoughnessMapUv),s.push(h.iridescenceMapUv),s.push(h.iridescenceThicknessMapUv),s.push(h.sheenColorMapUv),s.push(h.sheenRoughnessMapUv),s.push(h.specularMapUv),s.push(h.specularColorMapUv),s.push(h.specularIntensityMapUv),s.push(h.transmissionMapUv),s.push(h.thicknessMapUv),s.push(h.combine),s.push(h.fogExp2),s.push(h.sizeAttenuation),s.push(h.morphTargetsCount),s.push(h.numSunLights),s.push(h.numDirLights),s.push(h.numPointLights),s.push(h.numSpotLights),s.push(h.numSpotLightMaps),s.push(h.numHemiLights),s.push(h.numRectAreaLights),s.push(h.numSunLightShadows),s.push(h.numDirLightShadows),s.push(h.numPointLightShadows),s.push(h.numSpotLightShadows),s.push(h.numSpotLightShadowsWithMaps),s.push(h.numLightProbes),s.push(h.numLightProbeGrids),s.push(h.shadowMapType),s.push(h.toneMapping),s.push(h.numClippingPlanes),s.push(h.numClipIntersection),s.push(h.depthPacking)}function l(s,h){u.disableAll(),h.instancing&&u.enable(0),h.instancingColor&&u.enable(1),h.instancingMorph&&u.enable(2),h.matcap&&u.enable(3),h.envMap&&u.enable(4),h.normalMapObjectSpace&&u.enable(5),h.normalMapTangentSpace&&u.enable(6),h.clearcoat&&u.enable(7),h.iridescence&&u.enable(8),h.alphaTest&&u.enable(9),h.vertexColors&&u.enable(10),h.vertexAlphas&&u.enable(11),h.vertexUv1s&&u.enable(12),h.vertexUv2s&&u.enable(13),h.vertexUv3s&&u.enable(14),h.vertexTangents&&u.enable(15),h.anisotropy&&u.enable(16),h.alphaHash&&u.enable(17),h.batching&&u.enable(18),h.dispersion&&u.enable(19),h.retroreflection&&u.enable(24),h.diffuseRoughness&&u.enable(25),h.batchingColor&&u.enable(20),h.gradientMap&&u.enable(21),h.packedNormalMap&&u.enable(22),h.vertexNormals&&u.enable(23),s.push(u.mask),u.disableAll(),h.fog&&u.enable(0),h.useFog&&u.enable(1),h.flatShading&&u.enable(2),h.logarithmicDepthBuffer&&u.enable(3),h.reversedDepthBuffer&&u.enable(4),h.skinning&&u.enable(5),h.morphTargets&&u.enable(6),h.morphNormals&&u.enable(7),h.morphColors&&u.enable(8),h.premultipliedAlpha&&u.enable(9),h.shadowMapEnabled&&u.enable(10),h.doubleSided&&u.enable(11),h.flipSided&&u.enable(12),h.useDepthPacking&&u.enable(13),h.dithering&&u.enable(14),h.transmission&&u.enable(15),h.sheen&&u.enable(16),h.opaque&&u.enable(17),h.pointsUvs&&u.enable(18),h.decodeVideoTexture&&u.enable(19),h.decodeVideoTextureEmissive&&u.enable(20),h.alphaToCoverage&&u.enable(21),h.numLightProbeGrids>0&&u.enable(22),h.hasPositionAttribute&&u.enable(23),s.push(u.mask)}function E(s){const h=_[s.type];let q;if(h){const D=wt[h];q=ps.clone(D.uniforms)}else q=s.uniforms;return q}function I(s,h){let q=O.get(h);return q!==void 0?++q.usedTimes:(q=new jc(e,h,s,f),x.push(q),O.set(h,q)),q}function S(s){if(--s.usedTimes===0){const h=x.indexOf(s);x[h]=x[x.length-1],x.pop(),O.delete(s.cacheKey),s.destroy()}}function L(s){p.remove(s)}function M(){p.dispose()}return{getParameters:R,getProgramCacheKey:F,getUniforms:E,acquireProgram:I,releaseProgram:S,releaseShaderCache:L,programs:x,dispose:M}}function ad(){let e=new WeakMap;function n(u){return e.has(u)}function t(u){let p=e.get(u);return p===void 0&&(p={},e.set(u,p)),p}function i(u){e.delete(u)}function f(u,p,b){e.get(u)[p]=b}function o(){e=new WeakMap}return{has:n,get:t,remove:i,update:f,dispose:o}}function od(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Xr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function zr(){const e=[];let n=0;const t=[],i=[],f=[];function o(){n=0,t.length=0,i.length=0,f.length=0}function u(_){let v=0;return _.isInstancedMesh&&(v+=2),_.isSkinnedMesh&&(v+=1),v}function p(_,v,R,F,c,l){let E=e[n];return E===void 0?(E={id:_.id,object:_,geometry:v,material:R,materialVariant:u(_),groupOrder:F,renderOrder:_.renderOrder,z:c,group:l},e[n]=E):(E.id=_.id,E.object=_,E.geometry=v,E.material=R,E.materialVariant=u(_),E.groupOrder=F,E.renderOrder=_.renderOrder,E.z=c,E.group=l),n++,E}function b(_,v,R,F,c,l,E){E.reversedDepth===!0&&(c=-c);const I=p(_,v,R,F,c,l);R.transmission>0?i.push(I):R.transparent===!0?f.push(I):t.push(I)}function x(_,v,R,F,c,l){const E=p(_,v,R,F,c,l);R.transmission>0?i.unshift(E):R.transparent===!0?f.unshift(E):t.unshift(E)}function O(_,v){t.length>1&&t.sort(_||od),i.length>1&&i.sort(v||Xr),f.length>1&&f.sort(v||Xr)}function P(){for(let _=n,v=e.length;_<v;_++){const R=e[_];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:t,transmissive:i,transparent:f,init:o,push:b,unshift:x,finish:P,sort:O}}function sd(){let e=new WeakMap;function n(i,f){const o=e.get(i);let u;return o===void 0?(u=new zr,e.set(i,[u])):f>=o.length?(u=new zr,o.push(u)):u=o[f],u}function t(){e=new WeakMap}return{get:n,dispose:t}}function fd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new ke,color:new Qe};break;case"SpotLight":t={position:new ke,direction:new ke,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ke,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ke,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new ke,halfWidth:new ke,halfHeight:new ke};break}return e[n.id]=t,t}}}function ud(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let ld=0;function cd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function dd(e){const n=new fd,t=ud(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let x=0;x<9;x++)i.probe.push(new ke);const f=new ke,o=new on,u=new on;function p(x){let O=0,P=0,_=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let v=0,R=0,F=0,c=0,l=0,E=0,I=0,S=0,L=0,M=0,s=0,h=0,q=0,D=0;x.sort(cd);for(let z=0,$=x.length;z<$;z++){const A=x[z],Q=A.color,Y=A.intensity,V=A.distance;let le=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===sn?le=A.shadow.map.texture:le=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)O+=Q.r*Y,P+=Q.g*Y,_+=Q.b*Y;else if(A.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(A.sh.coefficients[K],Y);D++}else if(A.isSunLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const j=A.shadow,ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[R]=ie,i.sunShadowMap[R]=le;const Ae=j.getViewportCount();for(let De=0;De<Ae;De++)i.sunShadowMatrix[F+De]=j.getMatrix(De),i.sunShadowCascade[F+De]=j._cascadeData[De];F+=Ae,R++}i.sun[v]=K,v++}else if(A.isDirectionalLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const j=A.shadow,ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,i.directionalShadow[c]=ie,i.directionalShadowMap[c]=le,i.directionalShadowMatrix[c]=A.shadow.matrix,L++}i.directional[c]=K,c++}else if(A.isSpotLight){const K=n.get(A);K.position.setFromMatrixPosition(A.matrixWorld),K.color.copy(Q).multiplyScalar(Y),K.distance=V,K.coneCos=Math.cos(A.angle),K.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),K.decay=A.decay,i.spot[E]=K;const j=A.shadow;if(A.map&&(i.spotLightMap[h]=A.map,h++,j.updateMatrices(A),A.castShadow&&q++),i.spotLightMatrix[E]=j.matrix,A.castShadow){const ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,i.spotShadow[E]=ie,i.spotShadowMap[E]=le,s++}E++}else if(A.isRectAreaLight){const K=n.get(A);K.color.copy(Q).multiplyScalar(Y),K.halfWidth.set(A.width*.5,0,0),K.halfHeight.set(0,A.height*.5,0),i.rectArea[I]=K,I++}else if(A.isPointLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),K.distance=A.distance,K.decay=A.decay,A.castShadow){const j=A.shadow,ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,ie.shadowCameraNear=j.camera.near,ie.shadowCameraFar=j.camera.far,i.pointShadow[l]=ie,i.pointShadowMap[l]=le,i.pointShadowMatrix[l]=A.shadow.matrix,M++}i.point[l]=K,l++}else if(A.isHemisphereLight){const K=n.get(A);K.skyColor.copy(A.color).multiplyScalar(Y),K.groundColor.copy(A.groundColor).multiplyScalar(Y),i.hemi[S]=K,S++}}I>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=O,i.ambient[1]=P,i.ambient[2]=_;const N=i.hash;(N.sunLength!==v||N.directionalLength!==c||N.pointLength!==l||N.spotLength!==E||N.rectAreaLength!==I||N.hemiLength!==S||N.numSunShadows!==R||N.numDirectionalShadows!==L||N.numPointShadows!==M||N.numSpotShadows!==s||N.numSpotMaps!==h||N.numLightProbes!==D)&&(i.sun.length=v,i.directional.length=c,i.spot.length=E,i.rectArea.length=I,i.point.length=l,i.hemi.length=S,i.sunShadow.length=R,i.sunShadowMap.length=R,i.sunShadowMatrix.length=F,i.sunShadowCascade.length=F,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=s,i.spotShadowMap.length=s,i.spotLightMatrix.length=s+h-q,i.spotLightMap.length=h,i.numSpotLightShadowsWithMaps=q,i.numLightProbes=D,N.sunLength=v,N.directionalLength=c,N.pointLength=l,N.spotLength=E,N.rectAreaLength=I,N.hemiLength=S,N.numSunShadows=R,N.numDirectionalShadows=L,N.numPointShadows=M,N.numSpotShadows=s,N.numSpotMaps=h,N.numLightProbes=D,i.version=ld++)}function b(x,O){let P=0,_=0,v=0,R=0,F=0,c=0;const l=O.matrixWorldInverse;for(let E=0,I=x.length;E<I;E++){const S=x[E];if(S.isSunLight){const L=i.sun[P];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(l),P++}else if(S.isDirectionalLight){const L=i.directional[_];L.direction.setFromMatrixPosition(S.matrixWorld),f.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(f),L.direction.transformDirection(l),_++}else if(S.isSpotLight){const L=i.spot[R];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(l),L.direction.setFromMatrixPosition(S.matrixWorld),f.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(f),L.direction.transformDirection(l),R++}else if(S.isRectAreaLight){const L=i.rectArea[F];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(l),u.identity(),o.copy(S.matrixWorld),o.premultiply(l),u.extractRotation(o),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),L.halfWidth.applyMatrix4(u),L.halfHeight.applyMatrix4(u),F++}else if(S.isPointLight){const L=i.point[v];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(l),v++}else if(S.isHemisphereLight){const L=i.hemi[c];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(l),c++}}}return{setup:p,setupView:b,state:i}}function Kr(e){const n=new dd(e),t=[],i=[],f=[];function o(P){O.camera=P,t.length=0,i.length=0,f.length=0}function u(P){P.isLightProbeGrid?f.push(P):t.push(P)}function p(P){i.push(P)}function b(){n.setup(t),f.sort((P,_)=>P.priority-_.priority||P.id-_.id)}function x(P){n.setupView(t,P)}const O={lightsArray:t,shadowsArray:i,lightProbeGridArray:f,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:O,setupLights:b,setupLightsView:x,pushLight:u,pushShadow:p}}function pd(e){let n=new WeakMap;function t(f,o=0){const u=n.get(f);let p;return u===void 0?(p=new Kr(e),n.set(f,[p])):o>=u.length?(p=new Kr(e),u.push(p)):p=u[o],p}function i(){n=new WeakMap}return{get:t,dispose:i}}const hd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,md=`uniform sampler2D shadow_pass;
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
}`,_d=[new ke(1,0,0),new ke(-1,0,0),new ke(0,1,0),new ke(0,-1,0),new ke(0,0,1),new ke(0,0,-1)],gd=[new ke(0,-1,0),new ke(0,-1,0),new ke(0,0,1),new ke(0,0,-1),new ke(0,-1,0),new ke(0,-1,0)],qr=new on,dn=new ke,ri=new ke;function vd(e,n,t){let i=new oa;const f=new Mt,o=new Mt,u=new mt,p=new Ko,b=new qo,x={},O=t.maxTextureSize,P={[vn]:St,[St]:vn,[Ft]:Ft},_=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:hd,fragmentShader:md}),v=_.clone();v.defines.HORIZONTAL_PASS=1;const R=new la;R.setAttribute("position",new Yo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const F=new en(R,_),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=In;let l=this.type;this.render=function(M,s,h){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||M.length===0)return;this.type===$o&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=In);const q=e.getRenderTarget(),D=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),z=e.state;z.setBlending(an),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const $=l!==this.type;$&&s.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(Q=>Q.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,Q=M.length;A<Q;A++){const Y=M[A],V=Y.shadow;if(V===void 0){Ve("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;f.copy(V.mapSize);const le=V.getFrameExtents();f.multiply(le),o.copy(V.mapSize),(f.x>O||f.y>O)&&(f.x>O&&(o.x=Math.floor(O/le.x),f.x=o.x*le.x,V.mapSize.x=o.x),f.y>O&&(o.y=Math.floor(O/le.y),f.y=o.y*le.y,V.mapSize.y=o.y));const K=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=K,V.map===null||$===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===hn){if(Y.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Dt(f.x,f.y,{format:sn,type:Gt,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new En(f.x,f.y,kt),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=Mn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Zt,V.map.depthTexture.magFilter=Zt}else Y.isPointLight?(V.map=new Si(f.x),V.map.depthTexture=new ca(f.x,tn)):(V.map=new Dt(f.x,f.y),V.map.depthTexture=new En(f.x,f.y,tn)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=Mn,this.type===In?(V.map.depthTexture.compareFunction=K?sa:fa,V.map.depthTexture.minFilter=Pt,V.map.depthTexture.magFilter=Pt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Zt,V.map.depthTexture.magFilter=Zt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==f.x||V.map.height!==f.y)&&V.map.setSize(f.x,f.y);const j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,h);const ie=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:h.layers;for(let Ae=0;Ae<j;Ae++){const De=V.getCamera(Ae);if(Y.isPointLight){const W=V.camera,he=V.matrix,Ee=Y.distance||W.far;Ee!==W.far&&(W.far=Ee,W.updateProjectionMatrix()),dn.setFromMatrixPosition(Y.matrixWorld),W.position.copy(dn),ri.copy(W.position),ri.add(_d[Ae]),W.up.copy(gd[Ae]),W.lookAt(ri),W.updateMatrixWorld(),he.makeTranslation(-dn.x,-dn.y,-dn.z),qr.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V._frustum.setFromProjectionMatrix(qr,W.coordinateSystem,W.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,Ae),e.clear();else{Ae===0&&(e.setRenderTarget(V.map),e.clear());const W=V.getViewport(Ae);u.set(o.x*W.x,o.y*W.y,o.x*W.z,o.y*W.w),z.viewport(u)}i=V.getFrustum(Ae),S(s,h,De,Y,ie,this.type)}V.isPointLightShadow!==!0&&this.type===hn&&E(V,h),V.needsUpdate=!1}l=this.type,c.needsUpdate=!1,e.setRenderTarget(q,D,N)};function E(M,s){const h=n.update(F);_.defines.VSM_SAMPLES!==M.blurSamples&&(_.defines.VSM_SAMPLES=M.blurSamples,v.defines.VSM_SAMPLES=M.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),M.mapPass===null?M.mapPass=new Dt(f.x,f.y,{format:sn,type:Gt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),_.uniforms.shadow_pass.value=M.map.depthTexture,_.uniforms.resolution.value.set(M.map.width,M.map.height),_.uniforms.radius.value=M.radius,e.setRenderTarget(M.mapPass),e.clear(),e.renderBufferDirect(s,null,h,_,F,null),v.uniforms.shadow_pass.value=M.mapPass.texture,v.uniforms.resolution.value.set(M.map.width,M.map.height),v.uniforms.radius.value=M.radius,e.setRenderTarget(M.map),e.clear(),e.renderBufferDirect(s,null,h,v,F,null)}function I(M,s,h,q){let D=null;const N=h.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)D=N;else if(D=h.isPointLight===!0?b:p,e.localClippingEnabled&&s.clipShadows===!0&&Array.isArray(s.clippingPlanes)&&s.clippingPlanes.length!==0||s.displacementMap&&s.displacementScale!==0||s.alphaMap&&s.alphaTest>0||s.map&&s.alphaTest>0||s.alphaToCoverage===!0){const z=D.uuid,$=s.uuid;let A=x[z];A===void 0&&(A={},x[z]=A);let Q=A[$];Q===void 0&&(Q=D.clone(),A[$]=Q,s.addEventListener("dispose",L)),D=Q}if(D.visible=s.visible,D.wireframe=s.wireframe,q===hn?D.side=s.shadowSide!==null?s.shadowSide:s.side:D.side=s.shadowSide!==null?s.shadowSide:P[s.side],D.alphaMap=s.alphaMap,D.alphaTest=s.alphaToCoverage===!0?.5:s.alphaTest,D.map=s.map,D.clipShadows=s.clipShadows,D.clippingPlanes=s.clippingPlanes,D.clipIntersection=s.clipIntersection,D.displacementMap=s.displacementMap,D.displacementScale=s.displacementScale,D.displacementBias=s.displacementBias,D.wireframeLinewidth=s.wireframeLinewidth,D.linewidth=s.linewidth,h.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const z=e.properties.get(D);z.light=h}return D}function S(M,s,h,q,D,N){if(M.visible===!1)return;if(M.layers.test(D)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===hn)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(h.matrixWorldInverse,M.matrixWorld);const A=n.update(M),Q=M.material;if(Array.isArray(Q)){const Y=A.groups;for(let V=0,le=Y.length;V<le;V++){const K=Y[V],j=Q[K.materialIndex];if(j&&j.visible){const ie=I(M,j,q,N);M.onBeforeShadow(e,M,s,h,A,ie,K),e.renderBufferDirect(h,null,A,ie,M,K),M.onAfterShadow(e,M,s,h,A,ie,K)}}}else if(Q.visible){const Y=I(M,Q,q,N);M.onBeforeShadow(e,M,s,h,A,Y,null),e.renderBufferDirect(h,null,A,Y,M,null),M.onAfterShadow(e,M,s,h,A,Y,null)}}const $=M.children;for(let A=0,Q=$.length;A<Q;A++)S($[A],s,h,q,D,N)}function L(M){M.target.removeEventListener("dispose",L);for(const h in x){const q=x[h],D=M.target.uuid;D in q&&(q[D].dispose(),delete q[D])}}}function Ed(e,n){function t(){let m=!1;const k=new mt;let B=null;const ae=new mt(0,0,0,0);return{setMask:function(ee){B!==ee&&!m&&(e.colorMask(ee,ee,ee,ee),B=ee)},setLocked:function(ee){m=ee},setClear:function(ee,ne,Se,Le,J){J===!0&&(ee*=Le,ne*=Le,Se*=Le),k.set(ee,ne,Se,Le),ae.equals(k)===!1&&(e.clearColor(ee,ne,Se,Le),ae.copy(k))},reset:function(){m=!1,B=null,ae.set(-1,0,0,0)}}}function i(){let m=!1,k=!1,B=null,ae=null,ee=null;return{setReversed:function(ne){if(k!==ne){const Se=n.get("EXT_clip_control");ne?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),k=ne;const Le=ee;ee=null,this.setClear(Le)}},getReversed:function(){return k},setTest:function(ne){ne?me(e.DEPTH_TEST):Ie(e.DEPTH_TEST)},setMask:function(ne){B!==ne&&!m&&(e.depthMask(ne),B=ne)},setFunc:function(ne){if(k&&(ne=Is[ne]),ae!==ne){switch(ne){case us:e.depthFunc(e.NEVER);break;case fs:e.depthFunc(e.ALWAYS);break;case ss:e.depthFunc(e.LESS);break;case Vi:e.depthFunc(e.LEQUAL);break;case os:e.depthFunc(e.EQUAL);break;case as:e.depthFunc(e.GEQUAL);break;case rs:e.depthFunc(e.GREATER);break;case is:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ae=ne}},setLocked:function(ne){m=ne},setClear:function(ne){ee!==ne&&(ee=ne,k&&(ne=1-ne),e.clearDepth(ne))},reset:function(){m=!1,B=null,ae=null,ee=null,k=!1}}}function f(){let m=!1,k=null,B=null,ae=null,ee=null,ne=null,Se=null,Le=null,J=null;return{setTest:function(xe){m||(xe?me(e.STENCIL_TEST):Ie(e.STENCIL_TEST))},setMask:function(xe){k!==xe&&!m&&(e.stencilMask(xe),k=xe)},setFunc:function(xe,Ue,ce){(B!==xe||ae!==Ue||ee!==ce)&&(e.stencilFunc(xe,Ue,ce),B=xe,ae=Ue,ee=ce)},setOp:function(xe,Ue,ce){(ne!==xe||Se!==Ue||Le!==ce)&&(e.stencilOp(xe,Ue,ce),ne=xe,Se=Ue,Le=ce)},setLocked:function(xe){m=xe},setClear:function(xe){J!==xe&&(e.clearStencil(xe),J=xe)},reset:function(){m=!1,k=null,B=null,ae=null,ee=null,ne=null,Se=null,Le=null,J=null}}}const o=new t,u=new i,p=new f;let b={};const x=new WeakMap;let O={},P={},_={},v=new WeakMap,R=[],F=null,c=!1,l=null,E=null,I=null,S=null,L=null,M=null,s=null,h=new Qe(0,0,0),q=0,D=!1,N=null,z=null,$=null,A=null,Q=null;const Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,le=0;const K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(K)[1]),V=le>=1):K.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),V=le>=2);let j=null,ie={};const Ae=e.getParameter(e.SCISSOR_BOX),De=e.getParameter(e.VIEWPORT),W=new mt().fromArray(Ae),he=new mt().fromArray(De);function Ee(m,k,B,ae){const ee=new Uint8Array(4),ne=e.createTexture();e.bindTexture(m,ne),e.texParameteri(m,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(m,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Se=0;Se<B;Se++)m===e.TEXTURE_3D||m===e.TEXTURE_2D_ARRAY?e.texImage3D(k,0,e.RGBA,1,1,ae,0,e.RGBA,e.UNSIGNED_BYTE,ee):e.texImage2D(k+Se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ee);return ne}const Re={};Re[e.TEXTURE_2D]=Ee(e.TEXTURE_2D,e.TEXTURE_2D,1),Re[e.TEXTURE_CUBE_MAP]=Ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[e.TEXTURE_2D_ARRAY]=Ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Re[e.TEXTURE_3D]=Ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),u.setClear(1),p.setClear(0),me(e.DEPTH_TEST),u.setFunc(Vi),gt(!1),Je(Wi),me(e.CULL_FACE),lt(an);function me(m){O[m]!==!0&&(e.enable(m),O[m]=!0)}function Ie(m){O[m]!==!1&&(e.disable(m),O[m]=!1)}function _t(m,k){return _[m]!==k?(e.bindFramebuffer(m,k),_[m]=k,m===e.DRAW_FRAMEBUFFER&&(_[e.FRAMEBUFFER]=k),m===e.FRAMEBUFFER&&(_[e.DRAW_FRAMEBUFFER]=k),!0):!1}function be(m,k){let B=R,ae=!1;if(m){B=v.get(k),B===void 0&&(B=[],v.set(k,B));const ee=m.textures;if(B.length!==ee.length||B[0]!==e.COLOR_ATTACHMENT0){for(let ne=0,Se=ee.length;ne<Se;ne++)B[ne]=e.COLOR_ATTACHMENT0+ne;B.length=ee.length,ae=!0}}else B[0]!==e.BACK&&(B[0]=e.BACK,ae=!0);ae&&e.drawBuffers(B)}function qe(m){return F!==m?(e.useProgram(m),F=m,!0):!1}const We={[cn]:e.FUNC_ADD,[So]:e.FUNC_SUBTRACT,[Mo]:e.FUNC_REVERSE_SUBTRACT};We[Ds]=e.MIN,We[ys]=e.MAX;const ye={[Fo]:e.ZERO,[No]:e.ONE,[yo]:e.SRC_COLOR,[Do]:e.SRC_ALPHA,[Io]:e.SRC_ALPHA_SATURATE,[wo]:e.DST_COLOR,[Lo]:e.DST_ALPHA,[Uo]:e.ONE_MINUS_SRC_COLOR,[Po]:e.ONE_MINUS_SRC_ALPHA,[Co]:e.ONE_MINUS_DST_COLOR,[bo]:e.ONE_MINUS_DST_ALPHA,[Ro]:e.CONSTANT_COLOR,[Ao]:e.ONE_MINUS_CONSTANT_COLOR,[To]:e.CONSTANT_ALPHA,[xo]:e.ONE_MINUS_CONSTANT_ALPHA};function lt(m,k,B,ae,ee,ne,Se,Le,J,xe){if(m===an){c===!0&&(Ie(e.BLEND),c=!1);return}if(c===!1&&(me(e.BLEND),c=!0),m!==ds){if(m!==l||xe!==D){if((E!==cn||L!==cn)&&(e.blendEquation(e.FUNC_ADD),E=cn,L=cn),xe)switch(m){case Dn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ki:e.blendFunc(e.ONE,e.ONE);break;case zi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Xi:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ze("WebGLState: Invalid blending: ",m);break}else switch(m){case Dn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ki:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case zi:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xi:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",m);break}I=null,S=null,M=null,s=null,h.set(0,0,0),q=0,l=m,D=xe}return}ee=ee||k,ne=ne||B,Se=Se||ae,(k!==E||ee!==L)&&(e.blendEquationSeparate(We[k],We[ee]),E=k,L=ee),(B!==I||ae!==S||ne!==M||Se!==s)&&(e.blendFuncSeparate(ye[B],ye[ae],ye[ne],ye[Se]),I=B,S=ae,M=ne,s=Se),(Le.equals(h)===!1||J!==q)&&(e.blendColor(Le.r,Le.g,Le.b,J),h.copy(Le),q=J),l=m,D=!1}function nt(m,k){m.side===Ft?Ie(e.CULL_FACE):me(e.CULL_FACE);let B=m.side===St;k&&(B=!B),gt(B),m.blending===Dn&&m.transparent===!1?lt(an):lt(m.blending,m.blendEquation,m.blendSrc,m.blendDst,m.blendEquationAlpha,m.blendSrcAlpha,m.blendDstAlpha,m.blendColor,m.blendAlpha,m.premultipliedAlpha),u.setFunc(m.depthFunc),u.setTest(m.depthTest),u.setMask(m.depthWrite),o.setMask(m.colorWrite);const ae=m.stencilWrite;p.setTest(ae),ae&&(p.setMask(m.stencilWriteMask),p.setFunc(m.stencilFunc,m.stencilRef,m.stencilFuncMask),p.setOp(m.stencilFail,m.stencilZFail,m.stencilZPass)),st(m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits),m.alphaToCoverage===!0?me(e.SAMPLE_ALPHA_TO_COVERAGE):Ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function gt(m){N!==m&&(m?e.frontFace(e.CW):e.frontFace(e.CCW),N=m)}function Je(m){m!==ls?(me(e.CULL_FACE),m!==z&&(m===Wi?e.cullFace(e.BACK):m===cs?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ie(e.CULL_FACE),z=m}function Ut(m){m!==$&&(V&&e.lineWidth(m),$=m)}function st(m,k,B){m?(me(e.POLYGON_OFFSET_FILL),(A!==k||Q!==B)&&(A=k,Q=B,u.getReversed()&&(k=-k,B=-B),e.polygonOffset(k,B))):Ie(e.POLYGON_OFFSET_FILL)}function xt(m){m?me(e.SCISSOR_TEST):Ie(e.SCISSOR_TEST)}function Tt(m){m===void 0&&(m=e.TEXTURE0+Y-1),j!==m&&(e.activeTexture(m),j=m)}function At(m,k,B){B===void 0&&(j===null?B=e.TEXTURE0+Y-1:B=j);let ae=ie[B];ae===void 0&&(ae={type:void 0,texture:void 0},ie[B]=ae),(ae.type!==m||ae.texture!==k)&&(j!==B&&(e.activeTexture(B),j=B),e.bindTexture(m,k||Re[m]),ae.type=m,ae.texture=k)}function T(){const m=ie[j];m!==void 0&&m.type!==void 0&&(e.bindTexture(m.type,null),m.type=void 0,m.texture=void 0)}function Rt(){try{e.compressedTexImage2D(...arguments)}catch(m){Ze("WebGLState:",m)}}function Ye(){try{e.compressedTexImage3D(...arguments)}catch(m){Ze("WebGLState:",m)}}function $e(){try{e.texSubImage2D(...arguments)}catch(m){Ze("WebGLState:",m)}}function ue(){try{e.texSubImage3D(...arguments)}catch(m){Ze("WebGLState:",m)}}function it(){try{e.compressedTexSubImage2D(...arguments)}catch(m){Ze("WebGLState:",m)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(m){Ze("WebGLState:",m)}}function Ce(){try{e.texStorage2D(...arguments)}catch(m){Ze("WebGLState:",m)}}function d(){try{e.texStorage3D(...arguments)}catch(m){Ze("WebGLState:",m)}}function r(){try{e.texImage2D(...arguments)}catch(m){Ze("WebGLState:",m)}}function U(){try{e.texImage3D(...arguments)}catch(m){Ze("WebGLState:",m)}}function Z(m){return P[m]!==void 0?P[m]:e.getParameter(m)}function X(m,k){P[m]!==k&&(e.pixelStorei(m,k),P[m]=k)}function te(m){W.equals(m)===!1&&(e.scissor(m.x,m.y,m.z,m.w),W.copy(m))}function se(m){he.equals(m)===!1&&(e.viewport(m.x,m.y,m.z,m.w),he.copy(m))}function G(m,k){let B=x.get(k);B===void 0&&(B=new WeakMap,x.set(k,B));let ae=B.get(m);ae===void 0&&(ae=e.getUniformBlockIndex(k,m.name),e.uniformBlockBinding(k,ae,ae),B.set(m,ae))}function H(m,k,B){const ee=x.get(k).get(m);b[ee]!==B&&(e.bindBufferBase(e.UNIFORM_BUFFER,ee,B),b[ee]=B)}function re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),u.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),O={},P={},j=null,ie={},_={},b={},v=new WeakMap,R=[],F=null,c=!1,l=null,E=null,I=null,S=null,L=null,M=null,s=null,h=new Qe(0,0,0),q=0,D=!1,N=null,z=null,$=null,A=null,Q=null,W.set(0,0,e.canvas.width,e.canvas.height),he.set(0,0,e.canvas.width,e.canvas.height),o.reset(),u.reset(),p.reset()}return{buffers:{color:o,depth:u,stencil:p},enable:me,disable:Ie,bindFramebuffer:_t,drawBuffers:be,useProgram:qe,setBlending:lt,setMaterial:nt,setFlipSided:gt,setCullFace:Je,setLineWidth:Ut,setPolygonOffset:st,setScissorTest:xt,activeTexture:Tt,bindTexture:At,unbindTexture:T,compressedTexImage2D:Rt,compressedTexImage3D:Ye,texImage2D:r,texImage3D:U,pixelStorei:X,getParameter:Z,updateUBOMapping:G,uniformBlockBinding:H,texStorage2D:Ce,texStorage3D:d,texSubImage2D:$e,texSubImage3D:ue,compressedTexSubImage2D:it,compressedTexSubImage3D:Te,scissor:te,viewport:se,reset:re}}function Md(e,n,t,i,f,o,u){const p=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,b=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new Mt,O=new WeakMap,P=new Set;let _;const v=new WeakMap,R=new Set,F=new FinalizationRegistry(d=>R.delete(d));let c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(d,r){return c?new OffscreenCanvas(d,r):bs("canvas")}function E(d,r,U){let Z=1;const X=Ce(d);if((X.width>U||X.height>U)&&(Z=U/Math.max(X.width,X.height)),Z<1)if(typeof HTMLImageElement<"u"&&d instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&d instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&d instanceof ImageBitmap||typeof VideoFrame<"u"&&d instanceof VideoFrame){const te=Math.floor(Z*X.width),se=Math.floor(Z*X.height);_===void 0&&(_=l(te,se));const G=r?l(te,se):_;return G.width=te,G.height=se,G.getContext("2d").drawImage(d,0,0,te,se),Ve("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+te+"x"+se+")."),G}else return"data"in d&&Ve("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),d;return d}function I(d){return d.generateMipmaps}function S(d){e.generateMipmap(d)}function L(d){return d.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:d.isWebGL3DRenderTarget?e.TEXTURE_3D:d.isWebGLArrayRenderTarget||d.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(d,r,U,Z,X,te=!1){if(d!==null){if(e[d]!==void 0)return e[d];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+d+"'")}let se;Z&&(se=n.get("EXT_texture_norm16"),se||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=r;if(r===e.RED&&(U===e.FLOAT&&(G=e.R32F),U===e.HALF_FLOAT&&(G=e.R16F),U===e.UNSIGNED_BYTE&&(G=e.R8),U===e.UNSIGNED_SHORT&&se&&(G=se.R16_EXT),U===e.SHORT&&se&&(G=se.R16_SNORM_EXT)),r===e.RED_INTEGER&&(U===e.UNSIGNED_BYTE&&(G=e.R8UI),U===e.UNSIGNED_SHORT&&(G=e.R16UI),U===e.UNSIGNED_INT&&(G=e.R32UI),U===e.BYTE&&(G=e.R8I),U===e.SHORT&&(G=e.R16I),U===e.INT&&(G=e.R32I)),r===e.RG&&(U===e.FLOAT&&(G=e.RG32F),U===e.HALF_FLOAT&&(G=e.RG16F),U===e.UNSIGNED_BYTE&&(G=e.RG8),U===e.UNSIGNED_SHORT&&se&&(G=se.RG16_EXT),U===e.SHORT&&se&&(G=se.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(U===e.UNSIGNED_BYTE&&(G=e.RG8UI),U===e.UNSIGNED_SHORT&&(G=e.RG16UI),U===e.UNSIGNED_INT&&(G=e.RG32UI),U===e.BYTE&&(G=e.RG8I),U===e.SHORT&&(G=e.RG16I),U===e.INT&&(G=e.RG32I)),r===e.RGB_INTEGER&&(U===e.UNSIGNED_BYTE&&(G=e.RGB8UI),U===e.UNSIGNED_SHORT&&(G=e.RGB16UI),U===e.UNSIGNED_INT&&(G=e.RGB32UI),U===e.BYTE&&(G=e.RGB8I),U===e.SHORT&&(G=e.RGB16I),U===e.INT&&(G=e.RGB32I)),r===e.RGBA_INTEGER&&(U===e.UNSIGNED_BYTE&&(G=e.RGBA8UI),U===e.UNSIGNED_SHORT&&(G=e.RGBA16UI),U===e.UNSIGNED_INT&&(G=e.RGBA32UI),U===e.BYTE&&(G=e.RGBA8I),U===e.SHORT&&(G=e.RGBA16I),U===e.INT&&(G=e.RGBA32I)),r===e.RGB&&(U===e.UNSIGNED_SHORT&&se&&(G=se.RGB16_EXT),U===e.SHORT&&se&&(G=se.RGB16_SNORM_EXT),U===e.UNSIGNED_INT_5_9_9_9_REV&&(G=e.RGB9_E5),U===e.UNSIGNED_INT_10F_11F_11F_REV&&(G=e.R11F_G11F_B10F)),r===e.RGBA){const H=te?Ta:et.getTransfer(X);U===e.FLOAT&&(G=e.RGBA32F),U===e.HALF_FLOAT&&(G=e.RGBA16F),U===e.UNSIGNED_BYTE&&(G=H===Ke?e.SRGB8_ALPHA8:e.RGBA8),U===e.UNSIGNED_SHORT&&se&&(G=se.RGBA16_EXT),U===e.SHORT&&se&&(G=se.RGBA16_SNORM_EXT),U===e.UNSIGNED_SHORT_4_4_4_4&&(G=e.RGBA4),U===e.UNSIGNED_SHORT_5_5_5_1&&(G=e.RGB5_A1)}return(G===e.R16F||G===e.R32F||G===e.RG16F||G===e.RG32F||G===e.RGBA16F||G===e.RGBA32F)&&n.get("EXT_color_buffer_float"),G}function s(d,r){let U;return d?r===null||r===tn||r===fn?U=e.DEPTH24_STENCIL8:r===kt?U=e.DEPTH32F_STENCIL8:r===On&&(U=e.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):r===null||r===tn||r===fn?U=e.DEPTH_COMPONENT24:r===kt?U=e.DEPTH_COMPONENT32F:r===On&&(U=e.DEPTH_COMPONENT16),U}function h(d,r){return I(d)===!0||d.isFramebufferTexture&&d.minFilter!==Zt&&d.minFilter!==Pt?Math.log2(Math.max(r.width,r.height))+1:d.mipmaps.length>0?d.mipmaps.length:d.isCompressedTexture&&Array.isArray(d.image)?r.mipmaps.length:1}function q(d){const r=new WeakRef(d);i.get(d).__ref=r,R.add(r),F.register(d,r,r)}function D(d){const r=i.get(d).__ref;r!==void 0&&(R.delete(r),F.unregister(r))}function N(d){$(d.target)}function z(d){A(d.target)}function $(d){d.removeEventListener("dispose",N),D(d),Y(d),d.isVideoTexture&&O.delete(d),d.isHTMLTexture&&P.delete(d)}function A(d){d.removeEventListener("dispose",z),D(d),le(d)}function Q(){for(const d of R){const r=d.deref();r!==void 0&&(r.isRenderTarget===!0?A(r):$(r))}R.clear(),P.clear()}function Y(d){const r=i.get(d);if(r.__webglInit===void 0)return;const U=d.source,Z=v.get(U);if(Z){const X=Z[r.__cacheKey];X.usedTimes--,X.usedTimes===0&&V(d),Object.keys(Z).length===0&&v.delete(U)}i.remove(d)}function V(d){const r=i.get(d);e.deleteTexture(r.__webglTexture);const U=d.source,Z=v.get(U);delete Z[r.__cacheKey],u.memory.textures--}function le(d){const r=i.get(d);r.__depthDisposeCallback&&r.__depthDisposeCallback();const U=d.depthTexture;if(U&&U.renderTarget===d&&$(U),d.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(r.__webglFramebuffer[X]))for(let te=0;te<r.__webglFramebuffer[X].length;te++)e.deleteFramebuffer(r.__webglFramebuffer[X][te]);else e.deleteFramebuffer(r.__webglFramebuffer[X]);r.__webglDepthbuffer&&e.deleteRenderbuffer(r.__webglDepthbuffer[X])}else{if(Array.isArray(r.__webglFramebuffer))for(let X=0;X<r.__webglFramebuffer.length;X++)e.deleteFramebuffer(r.__webglFramebuffer[X]);else e.deleteFramebuffer(r.__webglFramebuffer);if(r.__webglDepthbuffer&&e.deleteRenderbuffer(r.__webglDepthbuffer),r.__webglMultisampledFramebuffer&&e.deleteFramebuffer(r.__webglMultisampledFramebuffer),r.__webglColorRenderbuffer)for(let X=0;X<r.__webglColorRenderbuffer.length;X++)r.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(r.__webglColorRenderbuffer[X]);r.__webglDepthRenderbuffer&&e.deleteRenderbuffer(r.__webglDepthRenderbuffer)}const Z=d.textures;for(let X=0,te=Z.length;X<te;X++){const se=i.get(Z[X]);se.__webglTexture&&(e.deleteTexture(se.__webglTexture),u.memory.textures--),i.remove(Z[X])}i.remove(d)}let K=0;function j(){K=0}function ie(){return K}function Ae(d){K=d}function De(){const d=K;return d>=f.maxTextures&&Ve("WebGLTextures: Trying to use "+(d+1)+" texture units while this GPU supports only "+f.maxTextures),K+=1,d}function W(d){const r=[];return r.push(d.wrapS),r.push(d.wrapT),r.push(d.wrapR||0),r.push(d.magFilter),r.push(d.minFilter),r.push(d.anisotropy),r.push(d.internalFormat),r.push(d.format),r.push(d.type),r.push(d.generateMipmaps),r.push(d.mipmapsAutoUpdate),r.push(d.premultiplyAlpha),r.push(d.flipY),r.push(d.unpackAlignment),r.push(d.colorSpace),r.join()}function he(d,r){const U=i.get(d);if(d.isVideoTexture&&it(d),d.isRenderTargetTexture===!1&&d.isExternalTexture!==!0&&d.version>0&&U.__version!==d.version){const Z=d.image;if(Z===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(U,d,r);return}}else d.isExternalTexture&&(U.__webglTexture=d.sourceTexture?d.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+r)}function Ee(d,r){const U=i.get(d);if(d.isRenderTargetTexture===!1&&d.version>0&&U.__version!==d.version){nt(U,d,r);return}else d.isExternalTexture&&(U.__webglTexture=d.sourceTexture?d.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+r)}function Re(d,r){const U=i.get(d);if(d.isRenderTargetTexture===!1&&d.version>0&&U.__version!==d.version){nt(U,d,r);return}t.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+r)}function me(d,r){const U=i.get(d);if(d.version>0&&U.__version!==d.version){gt(U,d,r);return}t.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+r)}const Ie={[Bo]:e.REPEAT,[ui]:e.CLAMP_TO_EDGE,[Oo]:e.MIRRORED_REPEAT},_t={[Zt]:e.NEAREST,[Go]:e.NEAREST_MIPMAP_NEAREST,[Cn]:e.NEAREST_MIPMAP_LINEAR,[Pt]:e.LINEAR,[Yn]:e.LINEAR_MIPMAP_NEAREST,[$t]:e.LINEAR_MIPMAP_LINEAR},be={[Xo]:e.NEVER,[ua]:e.ALWAYS,[Wo]:e.LESS,[fa]:e.LEQUAL,[ko]:e.EQUAL,[sa]:e.GEQUAL,[Vo]:e.GREATER,[Ho]:e.NOTEQUAL};function qe(d,r){if(r.type===kt&&n.has("OES_texture_float_linear")===!1&&(r.magFilter===Pt||r.magFilter===Yn||r.magFilter===Cn||r.magFilter===$t||r.minFilter===Pt||r.minFilter===Yn||r.minFilter===Cn||r.minFilter===$t)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(d,e.TEXTURE_WRAP_S,Ie[r.wrapS]),e.texParameteri(d,e.TEXTURE_WRAP_T,Ie[r.wrapT]),(d===e.TEXTURE_3D||d===e.TEXTURE_2D_ARRAY)&&e.texParameteri(d,e.TEXTURE_WRAP_R,Ie[r.wrapR]),e.texParameteri(d,e.TEXTURE_MAG_FILTER,_t[r.magFilter]),e.texParameteri(d,e.TEXTURE_MIN_FILTER,_t[r.minFilter]),r.compareFunction&&(e.texParameteri(d,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(d,e.TEXTURE_COMPARE_FUNC,be[r.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(r.magFilter===Zt||r.minFilter!==Cn&&r.minFilter!==$t||r.type===kt&&n.has("OES_texture_float_linear")===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){const U=n.get("EXT_texture_filter_anisotropic");e.texParameterf(d,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,f.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function We(d,r){let U=!1;d.__webglInit===void 0&&(d.__webglInit=!0,r.addEventListener("dispose",N),q(r));const Z=r.source;let X=v.get(Z);X===void 0&&(X={},v.set(Z,X));const te=W(r);if(te!==d.__cacheKey){X[te]===void 0&&(X[te]={texture:e.createTexture(),usedTimes:0},u.memory.textures++,U=!0),X[te].usedTimes++;const se=X[d.__cacheKey];se!==void 0&&(X[d.__cacheKey].usedTimes--,se.usedTimes===0&&V(r)),d.__cacheKey=te,d.__webglTexture=X[te].texture}return U}function ye(d,r,U){return Math.floor(Math.floor(d/U)/r)}function lt(d,r,U,Z){const te=d.updateRanges;if(te.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,U,Z,r.data);else{te.sort((m,k)=>m.start-k.start);let se=0;for(let m=1;m<te.length;m++){const k=te[se],B=te[m],ae=k.start+k.count,ee=ye(B.start,r.width,4),ne=ye(k.start,r.width,4);B.start<=ae+1&&ee===ne&&ye(B.start+B.count-1,r.width,4)===ee?k.count=Math.max(k.count,B.start+B.count-k.start):(++se,te[se]=B)}te.length=se+1;const G=t.getParameter(e.UNPACK_ROW_LENGTH),H=t.getParameter(e.UNPACK_SKIP_PIXELS),re=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let m=0,k=te.length;m<k;m++){const B=te[m],ae=Math.floor(B.start/4),ee=Math.ceil(B.count/4),ne=ae%r.width,Se=Math.floor(ae/r.width),Le=ee,J=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(e.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(e.TEXTURE_2D,0,ne,Se,Le,J,U,Z,r.data)}d.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,G),t.pixelStorei(e.UNPACK_SKIP_PIXELS,H),t.pixelStorei(e.UNPACK_SKIP_ROWS,re)}}function nt(d,r,U){let Z=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(Z=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(Z=e.TEXTURE_3D);const X=We(d,r),te=r.source;t.bindTexture(Z,d.__webglTexture,e.TEXTURE0+U);const se=i.get(te);if(te.version!==se.__version||X===!0){if(t.activeTexture(e.TEXTURE0+U),(typeof ImageBitmap<"u"&&r.image instanceof ImageBitmap)===!1){const J=et.getPrimaries(et.workingColorSpace),xe=r.colorSpace===rn?null:et.getPrimaries(r.colorSpace),Ue=r.colorSpace===rn||J===xe?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let H=E(r.image,!1,f.maxTextureSize);H=Te(r,H);const re=o.convert(r.format,r.colorSpace),m=o.convert(r.type);let k=M(r.internalFormat,re,m,r.normalized,r.colorSpace,r.isVideoTexture);qe(Z,r);let B;const ae=r.mipmaps,ee=r.isVideoTexture!==!0,ne=se.__version===void 0||X===!0,Se=te.dataReady,Le=h(r,H);if(r.isDepthTexture)k=s(r.format===Qt,r.type),ne&&(ee?t.texStorage2D(e.TEXTURE_2D,1,k,H.width,H.height):t.texImage2D(e.TEXTURE_2D,0,k,H.width,H.height,0,re,m,null));else if(r.isDataTexture)if(ae.length>0){ee&&ne&&t.texStorage2D(e.TEXTURE_2D,Le,k,ae[0].width,ae[0].height);for(let J=0,xe=ae.length;J<xe;J++)B=ae[J],ee?Se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,B.width,B.height,re,m,B.data):t.texImage2D(e.TEXTURE_2D,J,k,B.width,B.height,0,re,m,B.data);r.generateMipmaps=!1}else ee?(ne&&t.texStorage2D(e.TEXTURE_2D,Le,k,H.width,H.height),Se&&lt(r,H,re,m)):t.texImage2D(e.TEXTURE_2D,0,k,H.width,H.height,0,re,m,H.data);else if(r.isCompressedTexture)if(r.isCompressedArrayTexture){ee&&ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Le,k,ae[0].width,ae[0].height,H.depth);for(let J=0,xe=ae.length;J<xe;J++)if(B=ae[J],r.format!==Wt)if(re!==null)if(ee){if(Se)if(r.layerUpdates.size>0){const Ue=Ar(B.width,B.height,r.format,r.type);for(const ce of r.layerUpdates){const He=B.data.subarray(ce*Ue/B.data.BYTES_PER_ELEMENT,(ce+1)*Ue/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,ce,B.width,B.height,1,re,He)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,B.width,B.height,H.depth,re,B.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,k,B.width,B.height,H.depth,0,B.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Se&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,B.width,B.height,H.depth,re,m,B.data):t.texImage3D(e.TEXTURE_2D_ARRAY,J,k,B.width,B.height,H.depth,0,re,m,B.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{ee&&ne&&t.texStorage2D(e.TEXTURE_2D,Le,k,ae[0].width,ae[0].height);for(let J=0,xe=ae.length;J<xe;J++)B=ae[J],r.format!==Wt?re!==null?ee?Se&&t.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,B.width,B.height,re,B.data):t.compressedTexImage2D(e.TEXTURE_2D,J,k,B.width,B.height,0,B.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,B.width,B.height,re,m,B.data):t.texImage2D(e.TEXTURE_2D,J,k,B.width,B.height,0,re,m,B.data)}else if(r.isDataArrayTexture)if(ee){if(ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Le,k,H.width,H.height,H.depth),Se)if(r.layerUpdates.size>0){const J=Ar(H.width,H.height,r.format,r.type);for(const xe of r.layerUpdates){const Ue=H.data.subarray(xe*J/H.data.BYTES_PER_ELEMENT,(xe+1)*J/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,xe,H.width,H.height,1,re,m,Ue)}r.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,re,m,H.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,k,H.width,H.height,H.depth,0,re,m,H.data);else if(r.isData3DTexture)ee?(ne&&t.texStorage3D(e.TEXTURE_3D,Le,k,H.width,H.height,H.depth),Se&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,re,m,H.data)):t.texImage3D(e.TEXTURE_3D,0,k,H.width,H.height,H.depth,0,re,m,H.data);else if(r.isFramebufferTexture){if(ne)if(ee)t.texStorage2D(e.TEXTURE_2D,Le,k,H.width,H.height);else{let J=H.width,xe=H.height;for(let Ue=0;Ue<Le;Ue++)t.texImage2D(e.TEXTURE_2D,Ue,k,J,xe,0,re,m,null),J>>=1,xe>>=1}}else if(r.isHTMLTexture){if("texElementImage2D"in e){const J=e.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),H.parentNode!==J){J.appendChild(H),P.add(r),J.onpaint=xe=>{const Ue=xe.changedElements;for(const ce of P)Ue.includes(ce.image)&&(ce.needsUpdate=!0)},J.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,H);else{const Ue=e.RGBA,ce=e.RGBA,He=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Ue,ce,He,H)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ee&&ne){const J=Ce(ae[0]);t.texStorage2D(e.TEXTURE_2D,Le,k,J.width,J.height)}for(let J=0,xe=ae.length;J<xe;J++)B=ae[J],ee?Se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,re,m,B):t.texImage2D(e.TEXTURE_2D,J,k,re,m,B);r.generateMipmaps=!1}else if(ee){if(ne){const J=Ce(H);t.texStorage2D(e.TEXTURE_2D,Le,k,J.width,J.height)}Se&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,re,m,H)}else t.texImage2D(e.TEXTURE_2D,0,k,re,m,H);I(r)&&r.mipmapsAutoUpdate===!0&&S(Z),se.__version=te.version,r.onUpdate&&r.onUpdate(r)}d.__version=r.version}function gt(d,r,U){if(r.image.length!==6)return;const Z=We(d,r),X=r.source;t.bindTexture(e.TEXTURE_CUBE_MAP,d.__webglTexture,e.TEXTURE0+U);const te=i.get(X);if(X.version!==te.__version||Z===!0){t.activeTexture(e.TEXTURE0+U);const se=et.getPrimaries(et.workingColorSpace),G=r.colorSpace===rn?null:et.getPrimaries(r.colorSpace),H=r.colorSpace===rn||se===G?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);const re=r.isCompressedTexture||r.image[0].isCompressedTexture,m=r.image[0]&&r.image[0].isDataTexture,k=[];for(let ce=0;ce<6;ce++)!re&&!m?k[ce]=E(r.image[ce],!0,f.maxCubemapSize):k[ce]=m?r.image[ce].image:r.image[ce],k[ce]=Te(r,k[ce]);const B=k[0],ae=o.convert(r.format,r.colorSpace),ee=o.convert(r.type);let ne=M(r.internalFormat,ae,ee,r.normalized,r.colorSpace);const Se=r.isVideoTexture!==!0,Le=te.__version===void 0||Z===!0,J=X.dataReady;let xe=h(r,B);qe(e.TEXTURE_CUBE_MAP,r);let Ue;if(r.isDepthTexture){if(ne=s(r.format===Qt,r.type),Le)if(Se)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ne,B.width,B.height);else for(let ce=0;ce<6;ce++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,B.width,B.height,0,ae,ee,null)}else if(re){Se&&Le&&t.texStorage2D(e.TEXTURE_CUBE_MAP,xe,ne,B.width,B.height);for(let ce=0;ce<6;ce++){Ue=k[ce].mipmaps;for(let He=0;He<Ue.length;He++){const ft=Ue[He];r.format!==Wt?ae!==null?Se?J&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,0,0,ft.width,ft.height,ae,ft.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,ne,ft.width,ft.height,0,ft.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,0,0,ft.width,ft.height,ae,ee,ft.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,ne,ft.width,ft.height,0,ae,ee,ft.data)}}}else{if(Ue=r.mipmaps,Se&&Le){Ue.length>0&&xe++;const ce=Ce(k[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,xe,ne,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(m){Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,k[ce].width,k[ce].height,ae,ee,k[ce].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,k[ce].width,k[ce].height,0,ae,ee,k[ce].data);for(let He=0;He<Ue.length;He++){const Ht=Ue[He].image[ce].image;Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,0,0,Ht.width,Ht.height,ae,ee,Ht.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,ne,Ht.width,Ht.height,0,ae,ee,Ht.data)}}else{Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ae,ee,k[ce]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,ae,ee,k[ce]);for(let He=0;He<Ue.length;He++){const ft=Ue[He];Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,0,0,ae,ee,ft.image[ce]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,ne,ae,ee,ft.image[ce])}}}I(r)&&r.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),te.__version=X.version,r.onUpdate&&r.onUpdate(r)}d.__version=r.version}function Je(d,r,U,Z,X,te){const se=o.convert(U.format,U.colorSpace),G=o.convert(U.type),H=M(U.internalFormat,se,G,U.normalized,U.colorSpace),re=i.get(r),m=i.get(U);if(m.__renderTarget=r,!re.__hasExternalTextures){const k=Math.max(1,r.width>>te),B=Math.max(1,r.height>>te);X===e.TEXTURE_3D||X===e.TEXTURE_2D_ARRAY?t.texImage3D(X,te,H,k,B,r.depth,0,se,G,null):t.texImage2D(X,te,H,k,B,0,se,G,null)}t.bindFramebuffer(e.FRAMEBUFFER,d),ue(r)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,X,m.__webglTexture,0,$e(r)):(X===e.TEXTURE_2D||X>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Z,X,m.__webglTexture,te),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ut(d,r,U){if(e.bindRenderbuffer(e.RENDERBUFFER,d),r.depthBuffer){const Z=r.depthTexture,X=Z&&Z.isDepthTexture?Z.type:null,te=s(r.stencilBuffer,X),se=r.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ue(r)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,$e(r),te,r.width,r.height):U?e.renderbufferStorageMultisample(e.RENDERBUFFER,$e(r),te,r.width,r.height):e.renderbufferStorage(e.RENDERBUFFER,te,r.width,r.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,d)}else{const Z=r.textures;for(let X=0;X<Z.length;X++){const te=Z[X],se=o.convert(te.format,te.colorSpace),G=o.convert(te.type),H=M(te.internalFormat,se,G,te.normalized,te.colorSpace);ue(r)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,$e(r),H,r.width,r.height):U?e.renderbufferStorageMultisample(e.RENDERBUFFER,$e(r),H,r.width,r.height):e.renderbufferStorage(e.RENDERBUFFER,H,r.width,r.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function st(d,r,U){const Z=r.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,d),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const X=i.get(r.depthTexture);X.__renderTarget=r;const te=Z?r.depthTexture.image[0]:r.depthTexture.image;(!X.__webglTexture||te.width!==r.width||te.height!==r.height)&&(te.width=r.width,te.height=r.height,r.depthTexture.needsUpdate=!0),Z?me(r.depthTexture,0):he(r.depthTexture,0);const se=X.__webglTexture,G=$e(r),H=Z?e.TEXTURE_CUBE_MAP_POSITIVE_X+U:e.TEXTURE_2D,re=r.depthTexture.format===Qt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===Mn)ue(r)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,H,se,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,re,H,se,0);else if(r.depthTexture.format===Qt)ue(r)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,H,se,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,re,H,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(d){const r=i.get(d),U=d.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==d.depthTexture){const Z=d.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),Z){const X=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,Z.removeEventListener("dispose",X)};Z.addEventListener("dispose",X),r.__depthDisposeCallback=X}r.__boundDepthTexture=Z}if(d.depthTexture&&!r.__autoAllocateDepthBuffer)if(U)for(let Z=0;Z<6;Z++)st(r.__webglFramebuffer[Z],d,Z);else d.texture.mipmaps.length>0?st(r.__webglFramebuffer[0],d,0):st(r.__webglFramebuffer,d,0);else if(U){r.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[Z]),r.__webglDepthbuffer[Z]===void 0)r.__webglDepthbuffer[Z]=e.createRenderbuffer(),Ut(r.__webglDepthbuffer[Z],d,!1);else{const X=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=r.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,te)}}else if(d.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),Ut(r.__webglDepthbuffer,d,!1);else{const X=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,te)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Tt(d,r,U){const Z=i.get(d);r!==void 0&&Je(Z.__webglFramebuffer,d,d.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),U!==void 0&&xt(d)}function At(d){const r=d.texture,U=i.get(d),Z=i.get(r);d.addEventListener("dispose",z),q(d);const X=d.textures,te=d.isWebGLCubeRenderTarget===!0,se=X.length>1;if(se||(Z.__webglTexture===void 0&&(Z.__webglTexture=e.createTexture()),Z.__version=r.version,u.memory.textures++),te){U.__webglFramebuffer=[];for(let G=0;G<6;G++)if(r.mipmaps.length>0){U.__webglFramebuffer[G]=[];for(let H=0;H<r.mipmaps.length;H++)U.__webglFramebuffer[G][H]=e.createFramebuffer()}else U.__webglFramebuffer[G]=e.createFramebuffer()}else{if(r.mipmaps.length>0){U.__webglFramebuffer=[];for(let G=0;G<r.mipmaps.length;G++)U.__webglFramebuffer[G]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(se)for(let G=0,H=X.length;G<H;G++){const re=i.get(X[G]);re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture(),u.memory.textures++)}if(d.samples>0&&ue(d)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let G=0;G<X.length;G++){const H=X[G];U.__webglColorRenderbuffer[G]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[G]);const re=o.convert(H.format,H.colorSpace),m=o.convert(H.type),k=M(H.internalFormat,re,m,H.normalized,H.colorSpace,d.isXRRenderTarget===!0),B=$e(d);e.renderbufferStorageMultisample(e.RENDERBUFFER,B,k,d.width,d.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+G,e.RENDERBUFFER,U.__webglColorRenderbuffer[G])}e.bindRenderbuffer(e.RENDERBUFFER,null),d.depthBuffer&&(U.__webglDepthRenderbuffer=e.createRenderbuffer(),Ut(U.__webglDepthRenderbuffer,d,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(te){t.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),qe(e.TEXTURE_CUBE_MAP,r);for(let G=0;G<6;G++)if(r.mipmaps.length>0)for(let H=0;H<r.mipmaps.length;H++)Je(U.__webglFramebuffer[G][H],d,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,H);else Je(U.__webglFramebuffer[G],d,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);I(r)?S(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),t.unbindTexture()}else if(se){for(let G=0,H=X.length;G<H;G++){const re=X[G],m=i.get(re);let k=e.TEXTURE_2D;(d.isWebGL3DRenderTarget||d.isWebGLArrayRenderTarget)&&(k=d.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(k,m.__webglTexture),qe(k,re),Je(U.__webglFramebuffer,d,re,e.COLOR_ATTACHMENT0+G,k,0),I(re)&&S(k)}t.unbindTexture()}else{let G=e.TEXTURE_2D;if((d.isWebGL3DRenderTarget||d.isWebGLArrayRenderTarget)&&(G=d.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(G,Z.__webglTexture),qe(G,r),r.mipmaps.length>0)for(let H=0;H<r.mipmaps.length;H++)Je(U.__webglFramebuffer[H],d,r,e.COLOR_ATTACHMENT0,G,H);else Je(U.__webglFramebuffer,d,r,e.COLOR_ATTACHMENT0,G,0);I(r)?S(G):r.mipmaps.length>0&&e.texParameteri(G,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),t.unbindTexture()}d.depthBuffer&&xt(d)}function T(d){const r=d.textures;for(let U=0,Z=r.length;U<Z;U++){const X=r[U];if(I(X)&&X.mipmapsAutoUpdate===!0){const te=L(d),se=i.get(X).__webglTexture;t.bindTexture(te,se),S(te),t.unbindTexture()}}}const Rt=[];function Ye(d){if(d.samples>0){if(ue(d)===!1){const r=d.textures,U=d.width,Z=d.height;let X=e.COLOR_BUFFER_BIT;const te=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=i.get(d),G=r.length>1;if(G)for(let re=0;re<r.length;re++)t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),d.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let re=0;re<r.length;re++){if(d.resolveDepthBuffer&&(d.depthBuffer&&(X|=e.DEPTH_BUFFER_BIT),d.stencilBuffer&&d.resolveStencilBuffer&&(X|=e.STENCIL_BUFFER_BIT)),G){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,se.__webglColorRenderbuffer[re]);const m=i.get(r[re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,m,0)}e.blitFramebuffer(0,0,U,Z,0,0,U,Z,X,e.NEAREST),b===!0&&(Rt.length=0,Rt.push(e.COLOR_ATTACHMENT0+re),d.depthBuffer&&d.storeMultisampledDepthBuffer===!1&&Rt.push(te),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),G)for(let re=0;re<r.length;re++){t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,se.__webglColorRenderbuffer[re]);const m=i.get(r[re]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,m,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(d.depthBuffer&&d.storeMultisampledDepthBuffer===!1&&b){const r=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[r])}}}function $e(d){return Math.min(f.maxSamples,d.samples)}function ue(d){const r=i.get(d);return d.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&r.__useRenderToTexture!==!1}function it(d){const r=u.render.frame;O.get(d)!==r&&(O.set(d,r),d.update())}function Te(d,r){const U=d.colorSpace,Z=d.format,X=d.type;return d.isCompressedTexture===!0||d.isVideoTexture===!0||U!==Mi&&U!==rn&&(et.getTransfer(U)===Ke?(Z!==Wt||X!==It)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",U)),r}function Ce(d){return typeof HTMLImageElement<"u"&&d instanceof HTMLImageElement?(x.width=d.naturalWidth||d.width,x.height=d.naturalHeight||d.height):typeof VideoFrame<"u"&&d instanceof VideoFrame?(x.width=d.displayWidth,x.height=d.displayHeight):(x.width=d.width,x.height=d.height),x}this.allocateTextureUnit=De,this.resetTextureUnits=j,this.getTextureUnits=ie,this.setTextureUnits=Ae,this.setTexture2D=he,this.setTexture2DArray=Ee,this.setTexture3D=Re,this.setTextureCube=me,this.rebindTextures=Tt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=ue,this.dispose=Q}function Sd(e,n){function t(i,f=rn){let o;const u=et.getTransfer(f);if(i===It)return e.UNSIGNED_BYTE;if(i===ma)return e.UNSIGNED_SHORT_4_4_4_4;if(i===_a)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ms)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===_s)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===gs)return e.BYTE;if(i===vs)return e.SHORT;if(i===On)return e.UNSIGNED_SHORT;if(i===Sa)return e.INT;if(i===tn)return e.UNSIGNED_INT;if(i===kt)return e.FLOAT;if(i===Gt)return e.HALF_FLOAT;if(i===Es)return e.ALPHA;if(i===Ms)return e.RGB;if(i===Wt)return e.RGBA;if(i===Mn)return e.DEPTH_COMPONENT;if(i===Qt)return e.DEPTH_STENCIL;if(i===Ss)return e.RED;if(i===ha)return e.RED_INTEGER;if(i===sn)return e.RG;if(i===pa)return e.RG_INTEGER;if(i===da)return e.RGBA_INTEGER;if(i===Qn||i===Jn||i===jn||i===ei)if(u===Ke)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Qn)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ei)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Qn)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jn)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jn)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ei)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yi||i===$i||i===Zi||i===Qi)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Yi)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$i)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zi)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qi)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ji||i===ji||i===er||i===tr||i===nr||i===di||i===ir)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Ji||i===ji)return u===Ke?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===er)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===tr)return o.COMPRESSED_R11_EAC;if(i===nr)return o.COMPRESSED_SIGNED_R11_EAC;if(i===di)return o.COMPRESSED_RG11_EAC;if(i===ir)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rr||i===ar||i===or||i===sr||i===fr||i===ur||i===lr||i===cr||i===dr||i===pr||i===hr||i===mr||i===_r||i===gr)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(i===rr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ar)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===or)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ur)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_r)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vr||i===Er||i===Mr)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(i===vr)return u===Ke?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Er)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sr||i===xr||i===pi||i===Tr)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(i===Sr)return o.COMPRESSED_RED_RGTC1_EXT;if(i===xr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pi)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const xd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Td=`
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

}`;class Ad{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Ma(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new zt({vertexShader:xd,fragmentShader:Td,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new en(new ga(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rd extends Jo{constructor(n,t){super();const i=this;let f=null,o=1,u=null,p="local-floor",b=1,x=null,O=null,P=null,_=null,v=null,R=null;const F=typeof XRWebGLBinding<"u",c=new Ad,l={},E=t.getContextAttributes();let I=null,S=null;const L=[],M=[],s=new Mt;let h=null,q=null;const D=new $n;D.viewport=new mt;const N=new $n;N.viewport=new mt;const z=[D,N],$=new jo;let A=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let he=L[W];return he===void 0&&(he=new Zn,L[W]=he),he.getTargetRaySpace()},this.getControllerGrip=function(W){let he=L[W];return he===void 0&&(he=new Zn,L[W]=he),he.getGripSpace()},this.getHand=function(W){let he=L[W];return he===void 0&&(he=new Zn,L[W]=he),he.getHandSpace()};function Y(W){const he=M.indexOf(W.inputSource);if(he===-1)return;const Ee=L[he];Ee!==void 0&&(Ee.update(W.inputSource,W.frame,x||u),Ee.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){f.removeEventListener("select",Y),f.removeEventListener("selectstart",Y),f.removeEventListener("selectend",Y),f.removeEventListener("squeeze",Y),f.removeEventListener("squeezestart",Y),f.removeEventListener("squeezeend",Y),f.removeEventListener("end",V),f.removeEventListener("inputsourceschange",le);for(let W=0;W<L.length;W++){const he=M[W];he!==null&&(M[W]=null,L[W].disconnect(he))}A=null,Q=null,c.reset();for(const W in l)delete l[W];if(n.setRenderTarget(I),v=null,_=null,P=null,f=null,S=null,De.stop(),i.isPresenting=!1,n.setPixelRatio(h),n.setSize(s.width,s.height,!1),q!==null){const W=q.camera;W.fov=q.fov,W.zoom=q.zoom,W.updateProjectionMatrix(),q=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){o=W,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){p=W,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return x||u},this.setReferenceSpace=function(W){x=W},this.getBaseLayer=function(){return _!==null?_:v},this.getBinding=function(){return P===null&&F&&(P=new XRWebGLBinding(f,t)),P},this.getFrame=function(){return R},this.getSession=function(){return f},this.setSession=async function(W){if(f=W,f!==null){if(I=n.getRenderTarget(),f.addEventListener("select",Y),f.addEventListener("selectstart",Y),f.addEventListener("selectend",Y),f.addEventListener("squeeze",Y),f.addEventListener("squeezestart",Y),f.addEventListener("squeezeend",Y),f.addEventListener("end",V),f.addEventListener("inputsourceschange",le),E.xrCompatible!==!0&&await t.makeXRCompatible(),h=n.getPixelRatio(),n.getSize(s),F&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Re=null,me=null;E.depth&&(me=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=E.stencil?Qt:Mn,Re=E.stencil?fn:tn);const Ie={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:o};P=this.getBinding(),_=P.createProjectionLayer(Ie),f.updateRenderState({layers:[_]}),n.setPixelRatio(1),n.setSize(_.textureWidth,_.textureHeight,!1),S=new Dt(_.textureWidth,_.textureHeight,{format:Wt,type:It,depthTexture:new En(_.textureWidth,_.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:E.stencil,colorSpace:n.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const Ee={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:o};v=new XRWebGLLayer(f,t,Ee),f.updateRenderState({baseLayer:v}),n.setPixelRatio(1),n.setSize(v.framebufferWidth,v.framebufferHeight,!1),S=new Dt(v.framebufferWidth,v.framebufferHeight,{format:Wt,type:It,colorSpace:n.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(b),x=null,u=await f.requestReferenceSpace(p),De.setContext(f),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(f!==null)return f.environmentBlendMode},this.getDepthTexture=function(){return c.getDepthTexture()};function le(W){for(let he=0;he<W.removed.length;he++){const Ee=W.removed[he],Re=M.indexOf(Ee);Re>=0&&(M[Re]=null,L[Re].disconnect(Ee))}for(let he=0;he<W.added.length;he++){const Ee=W.added[he];let Re=M.indexOf(Ee);if(Re===-1){for(let Ie=0;Ie<L.length;Ie++)if(Ie>=M.length){M.push(Ee),Re=Ie;break}else if(M[Ie]===null){M[Ie]=Ee,Re=Ie;break}if(Re===-1)break}const me=L[Re];me&&me.connect(Ee)}}function K(W,he){he===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(he.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(f===null)return;let he=W.near,Ee=W.far;c.texture!==null&&(c.depthNear>0&&(he=c.depthNear),c.depthFar>0&&(Ee=c.depthFar)),$.near=N.near=D.near=he,$.far=N.far=D.far=Ee,(A!==$.near||Q!==$.far)&&(f.updateRenderState({depthNear:$.near,depthFar:$.far}),A=$.near,Q=$.far),$.layers.mask=W.layers.mask|6,D.layers.mask=$.layers.mask&-5,N.layers.mask=$.layers.mask&-3;const Re=W.parent,me=$.cameras;K($,Re);for(let Ie=0;Ie<me.length;Ie++)K(me[Ie],Re);$.projectionMatrix.copy(D.projectionMatrix),$.projectionMatrixInverse.copy(D.projectionMatrixInverse),q===null&&W.isPerspectiveCamera&&(q={camera:W,fov:W.fov,zoom:W.zoom}),j(W,$,Re)};function j(W,he,Ee){Ee===null?W.matrix.copy(he.matrixWorld):(W.matrix.copy(Ee.matrixWorld),W.matrix.invert(),W.matrix.multiply(he.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(he.projectionMatrix),W.projectionMatrixInverse.copy(he.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=es*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(_===null&&v===null))return b},this.setFoveation=function(W){b=W,_!==null&&(_.fixedFoveation=W),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=W)},this.hasDepthSensing=function(){return c.texture!==null},this.getDepthSensingMesh=function(){return c.getMesh($)},this.getCameraTexture=function(W){return l[W]};let ie=null;function Ae(W,he){if(O=he.getViewerPose(x||u),R=he,O!==null){const Ee=O.views;v!==null&&(n.setRenderTargetFramebuffer(S,v.framebuffer),n.setRenderTarget(S));let Re=!1;Ee.length!==$.cameras.length&&($.cameras.length=0,Re=!0);for(let be=0;be<Ee.length;be++){const qe=Ee[be];let We=null;if(v!==null)We=v.getViewport(qe);else{const lt=P.getViewSubImage(_,qe);We=lt.viewport,be===0&&(n.setRenderTargetTextures(S,lt.colorTexture,lt.depthStencilTexture),n.setRenderTarget(S))}let ye=z[be];ye===void 0&&(ye=new $n,ye.layers.enable(be),ye.viewport=new mt,z[be]=ye),ye.matrix.fromArray(qe.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(qe.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(We.x,We.y,We.width,We.height),be===0&&($.matrix.copy(ye.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Re===!0&&$.cameras.push(ye)}const me=f.enabledFeatures;if(me&&me.includes("depth-sensing")&&f.depthUsage=="gpu-optimized"&&F){P=i.getBinding();const be=P.getDepthInformation(Ee[0]);be&&be.isValid&&be.texture&&c.init(be,f.renderState)}if(me&&me.includes("camera-access")&&F){n.state.unbindTexture(),P=i.getBinding();for(let be=0;be<Ee.length;be++){const qe=Ee[be].camera;if(qe){let We=l[qe];We||(We=new Ma,l[qe]=We);const ye=P.getCameraImage(qe);We.sourceTexture=ye}}}}for(let Ee=0;Ee<L.length;Ee++){const Re=M[Ee],me=L[Ee];Re!==null&&me!==void 0&&me.update(Re,he,x||u)}ie&&ie(W,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),R=null}const De=new wa;De.setAnimationLoop(Ae),this.setAnimationLoop=function(W){ie=W},this.dispose=function(){}}}const bd=new on,Va=new Oe;Va.set(-1,0,0,0,1,0,0,0,1);function Cd(e,n){function t(c,l){c.matrixAutoUpdate===!0&&c.updateMatrix(),l.value.copy(c.matrix)}function i(c,l){l.color.getRGB(c.fogColor.value,va(e)),l.isFog?(c.fogNear.value=l.near,c.fogFar.value=l.far):l.isFogExp2&&(c.fogDensity.value=l.density)}function f(c,l,E,I,S){l.isNodeMaterial?l.uniformsNeedUpdate=!1:l.isMeshBasicMaterial?o(c,l):l.isMeshLambertMaterial?(o(c,l),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(o(c,l),P(c,l)):l.isMeshPhongMaterial?(o(c,l),O(c,l),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(o(c,l),_(c,l),l.isMeshPhysicalMaterial&&v(c,l,S)):l.isMeshMatcapMaterial?(o(c,l),R(c,l)):l.isMeshDepthMaterial?o(c,l):l.isMeshDistanceMaterial?(o(c,l),F(c,l)):l.isMeshNormalMaterial?o(c,l):l.isLineBasicMaterial?(u(c,l),l.isLineDashedMaterial&&p(c,l)):l.isPointsMaterial?b(c,l,E,I):l.isSpriteMaterial?x(c,l):l.isShadowMaterial?(c.color.value.copy(l.color),c.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function o(c,l){c.opacity.value=l.opacity,l.color&&c.diffuse.value.copy(l.color),l.emissive&&c.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(c.map.value=l.map,t(l.map,c.mapTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.bumpMap&&(c.bumpMap.value=l.bumpMap,t(l.bumpMap,c.bumpMapTransform),c.bumpScale.value=l.bumpScale,l.side===St&&(c.bumpScale.value*=-1)),l.normalMap&&(c.normalMap.value=l.normalMap,t(l.normalMap,c.normalMapTransform),c.normalScale.value.copy(l.normalScale),l.side===St&&c.normalScale.value.negate()),l.displacementMap&&(c.displacementMap.value=l.displacementMap,t(l.displacementMap,c.displacementMapTransform),c.displacementScale.value=l.displacementScale,c.displacementBias.value=l.displacementBias),l.emissiveMap&&(c.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,c.emissiveMapTransform)),l.specularMap&&(c.specularMap.value=l.specularMap,t(l.specularMap,c.specularMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest);const E=n.get(l),I=E.envMap,S=E.envMapRotation;I&&(c.envMap.value=I,c.envMapRotation.value.setFromMatrix4(bd.makeRotationFromEuler(S)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&c.envMapRotation.value.premultiply(Va),c.reflectivity.value=l.reflectivity,c.ior.value=l.ior,c.refractionRatio.value=l.refractionRatio),l.lightMap&&(c.lightMap.value=l.lightMap,c.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,c.lightMapTransform)),l.aoMap&&(c.aoMap.value=l.aoMap,c.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,c.aoMapTransform))}function u(c,l){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,l.map&&(c.map.value=l.map,t(l.map,c.mapTransform))}function p(c,l){c.dashSize.value=l.dashSize,c.totalSize.value=l.dashSize+l.gapSize,c.scale.value=l.scale}function b(c,l,E,I){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,c.size.value=l.size*E,c.scale.value=I*.5,l.map&&(c.map.value=l.map,t(l.map,c.uvTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest)}function x(c,l){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,c.rotation.value=l.rotation,l.map&&(c.map.value=l.map,t(l.map,c.mapTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest)}function O(c,l){c.specular.value.copy(l.specular),c.shininess.value=Math.max(l.shininess,1e-4)}function P(c,l){l.gradientMap&&(c.gradientMap.value=l.gradientMap)}function _(c,l){c.metalness.value=l.metalness,l.metalnessMap&&(c.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,c.metalnessMapTransform)),c.roughness.value=l.roughness,l.roughnessMap&&(c.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,c.roughnessMapTransform)),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)}function v(c,l,E){c.ior.value=l.ior,l.diffuseRoughness>0&&(c.diffuseRoughness.value=l.diffuseRoughness,l.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=l.diffuseRoughnessMap,t(l.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),l.sheen>0&&(c.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),c.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(c.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,c.sheenColorMapTransform)),l.sheenRoughnessMap&&(c.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,c.sheenRoughnessMapTransform))),l.clearcoat>0&&(c.clearcoat.value=l.clearcoat,c.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(c.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,c.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(c.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===St&&c.clearcoatNormalScale.value.negate())),l.dispersion>0&&(c.dispersion.value=l.dispersion),l.retroreflectivity>0&&(c.retroreflectivity.value=l.retroreflectivity),l.iridescence>0&&(c.iridescence.value=l.iridescence,c.iridescenceIOR.value=l.iridescenceIOR,c.iridescenceThicknessMinimum.value=l.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=l.iridescenceThicknessMaximum,l.iridescenceMap&&(c.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,c.iridescenceMapTransform)),l.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),l.transmission>0&&(c.transmission.value=l.transmission,c.transmissionSamplerMap.value=E.texture,c.transmissionSamplerSize.value.set(E.width,E.height),l.transmissionMap&&(c.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,c.transmissionMapTransform)),c.thickness.value=l.thickness,l.thicknessMap&&(c.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=l.attenuationDistance,c.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(c.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(c.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=l.specularIntensity,c.specularColor.value.copy(l.specularColor),l.specularColorMap&&(c.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,c.specularColorMapTransform)),l.specularIntensityMap&&(c.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,c.specularIntensityMapTransform))}function R(c,l){l.matcap&&(c.matcap.value=l.matcap)}function F(c,l){const E=n.get(l).light;c.referencePosition.value.setFromMatrixPosition(E.matrixWorld),c.nearDistance.value=E.shadow.camera.near,c.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:f}}function Pd(e,n,t,i){let f={},o={};function u(E,I){const S=I.program;i.uniformBlockBinding(E,S,f[E.id])}function p(E,I){let S=f[E.id];S===void 0&&(R(E),S=b(E),f[E.id]=S,E.addEventListener("dispose",c));const L=I.program;i.updateUBOMapping(E,L);const M=n.render.frame;o[E.id]!==M&&(x(E),o[E.id]=M)}function b(E){const I=e.createBuffer(),S=E.__size,L=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,I),e.bufferData(e.UNIFORM_BUFFER,S,L),e.bindBuffer(e.UNIFORM_BUFFER,null),I}function x(E){const I=f[E.id],S=E.uniforms,L=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,I);for(let M=0,s=S.length;M<s;M++){const h=S[M];if(Array.isArray(h))for(let q=0,D=h.length;q<D;q++)O(h[q],M,q,L);else O(h,M,0,L)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function O(E,I,S,L){if(_(E,I,S,L)===!0){const M=E.__offset,s=E.value;if(Array.isArray(s)){let h=0;for(let q=0;q<s.length;q++){const D=s[q],N=F(D,!0);P(D,E.__data,h),h+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else P(s,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,M,E.__data)}}function P(E,I,S){typeof E=="number"||typeof E=="boolean"?I[S]=E:E.isMatrix3?(I[S]=E.elements[0],I[S+1]=E.elements[1],I[S+2]=E.elements[2],I[S+3]=0,I[S+4]=E.elements[3],I[S+5]=E.elements[4],I[S+6]=E.elements[5],I[S+7]=0,I[S+8]=E.elements[6],I[S+9]=E.elements[7],I[S+10]=E.elements[8],I[S+11]=0):ArrayBuffer.isView(E)?I.set(E.subarray(0,I.length-S),S):E.toArray(I,S)}function _(E,I,S,L){const M=E.value,s=I+"_"+S;if(Array.isArray(M)){L[s]===void 0&&(L[s]=[]);const h=L[s];let q=!1;for(let D=0;D<M.length;D++)v(M[D],h,D)===!0&&(q=!0);return q}return v(M,L,s)}function v(E,I,S){if(I[S]===void 0)return typeof E=="number"||typeof E=="boolean"?I[S]=E:ArrayBuffer.isView(E)?I[S]=E.slice():I[S]=E.clone(),!0;{const L=I[S];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return I[S]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(L.equals(E)===!1)return L.copy(E),!0}}return!1}function R(E){const I=E.uniforms;let S=0;const L=16;for(let s=0,h=I.length;s<h;s++){const q=Array.isArray(I[s])?I[s]:[I[s]];for(let D=0,N=q.length;D<N;D++){const z=q[D],$=Array.isArray(z.value)?z.value:[z.value],A=Array.isArray(I[s])||Array.isArray(z.value);let Q=S;for(let V=0,le=$.length;V<le;V++){const K=$[V],j=F(K,A),ie=S%L,Ae=ie%j.boundary,De=ie+Ae;S+=Ae,De!==0&&L-De<j.storage&&(S+=L-De),V===0&&(Q=S),S+=j.storage}const Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((S-Q)/Float32Array.BYTES_PER_ELEMENT),z.__offset=Q}}const M=S%L;return M>0&&(S+=L-M),E.__size=S,E.__cache={},this}function F(E,I){const S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=16,S.storage=48):E.isMatrix4?(S.boundary=16,S.storage=64):E.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(S.boundary=16,S.storage=E.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",E),I===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function c(E){const I=E.target;I.removeEventListener("dispose",c),e.deleteBuffer(f[I.id]),delete f[I.id],delete o[I.id]}function l(){for(const E in f)e.deleteBuffer(f[E]);f={},o={}}return{bind:u,update:p,dispose:l}}const Ud=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Lt=null;function Ld(){return Lt===null&&(Lt=new ts(Ud,16,16,sn,Gt),Lt.name="DFG_LUT",Lt.minFilter=Pt,Lt.magFilter=Pt,Lt.wrapS=ui,Lt.wrapT=ui,Lt.generateMipmaps=!1,Lt.needsUpdate=!0),Lt}class wd{constructor(n={}){const{canvas:t=mo(),context:i=null,depth:f=!0,stencil:o=!1,alpha:u=!1,antialias:p=!1,premultipliedAlpha:b=!0,preserveDrawingBuffer:x=!1,powerPreference:O="default",failIfMajorPerformanceCaveat:P=!1,reversedDepthBuffer:_=!1,outputBufferType:v=It}=n;this.isWebGLRenderer=!0;let R;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=i.getContextAttributes().alpha}else R=u;const F=v,c=new Set([da,pa,ha]),l=new Set([It,tn,On,fn,ma,_a]),E=new Uint32Array(4),I=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let L=null,M=null;const s=[],h=[];let q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let N=!1,z=null,$=null,A=null,Q=null;this._outputColorSpace=_o;let Y=0,V=0,le=null,K=-1,j=null;const ie=new mt,Ae=new mt;let De=null;const W=new Qe(0);let he=0,Ee=t.width,Re=t.height,me=1,Ie=null,_t=null;const be=new mt(0,0,Ee,Re),qe=new mt(0,0,Ee,Re);let We=!1;const ye=new oa,lt=new vo;let nt=!1,gt=!1;const Je=new on,Ut=new ke,st=new mt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function At(){return le===null?me:1}let T=i;function Rt(a,g){return t.getContext(a,g)}let Ye,$e,ue,it,Te,Ce,d,r,U,Z,X,te,se,G,H,re,m,k,B,ae,ee,ne,Se;try{const a={alpha:!0,depth:f,stencil:o,antialias:p,premultipliedAlpha:b,preserveDrawingBuffer:x,powerPreference:O,failIfMajorPerformanceCaveat:P};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${go}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ce,!1),T===null){const g="webgl2";if(T=Rt(g,a),T===null)throw Rt(g)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(a){throw t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ze("WebGLRenderer: "+a.message),a}function Le(){Ye=new yl(T),Ye.init(),ee=new Sd(T,Ye),$e=new Tl(T,Ye,n,ee),ue=new Ed(T,Ye),$e.reversedDepthBuffer&&_&&ue.buffers.depth.setReversed(!0),$=T.createFramebuffer(),A=T.createFramebuffer(),Q=T.createFramebuffer(),it=new Ol(T),Te=new ad,Ce=new Md(T,Ye,ue,Te,$e,ee,it),d=new Dl(D),r=new Bs(T),ne=new Sl(T,r),U=new Nl(T,r,it,ne),Z=new Gl(T,U,r,ne,it),k=new Bl(T,$e,Ce),H=new Al(Te),X=new rd(D,d,Ye,$e,ne,H),te=new Cd(D,Te),se=new sd,G=new pd(Ye),m=new Ml(D,d,ue,Z,R,b),re=new vd(D,Z,$e),Se=new Pd(T,it,$e,ue),B=new xl(T,Ye,it),ae=new Fl(T,Ye,it),it.programs=X.programs,D.capabilities=$e,D.extensions=Ye,D.properties=Te,D.renderLists=se,D.shadowMap=re,D.state=ue,D.info=it}F!==It&&(q=new Vl(F,t.width,t.height,p,f,o));const J=new Rd(D,T);this.xr=J,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const a=Ye.get("WEBGL_lose_context");a&&a.loseContext()},this.forceContextRestore=function(){const a=Ye.get("WEBGL_lose_context");a&&a.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(a){a!==void 0&&(me=a,this.setSize(Ee,Re,!1))},this.getSize=function(a){return a.set(Ee,Re)},this.setSize=function(a,g,y=!0){if(J.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=a,Re=g,t.width=Math.floor(a*me),t.height=Math.floor(g*me),y===!0&&(t.style.width=a+"px",t.style.height=g+"px"),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,a,g)},this.getDrawingBufferSize=function(a){return a.set(Ee*me,Re*me).floor()},this.setDrawingBufferSize=function(a,g,y){Ee=a,Re=g,me=y,t.width=Math.floor(a*y),t.height=Math.floor(g*y),this.setViewport(0,0,a,g)},this.setEffects=function(a){if(F===It){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(a){for(let g=0;g<a.length;g++)if(a[g].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(a||[])},this.getCurrentViewport=function(a){return a.copy(ie)},this.getViewport=function(a){return a.copy(be)},this.setViewport=function(a,g,y,C){a.isVector4?be.set(a.x,a.y,a.z,a.w):be.set(a,g,y,C),ue.viewport(ie.copy(be).multiplyScalar(At()).round())},this.getScissor=function(a){return a.copy(qe)},this.setScissor=function(a,g,y,C){a.isVector4?qe.set(a.x,a.y,a.z,a.w):qe.set(a,g,y,C),ue.scissor(Ae.copy(qe).multiplyScalar(At()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(a){ue.setScissorTest(We=a)},this.setOpaqueSort=function(a){Ie=a},this.setTransparentSort=function(a){_t=a},this.getClearColor=function(a){return a.copy(m.getClearColor())},this.setClearColor=function(){m.setClearColor(...arguments)},this.getClearAlpha=function(){return m.getClearAlpha()},this.setClearAlpha=function(){m.setClearAlpha(...arguments)},this.clear=function(a=!0,g=!0,y=!0){let C=0;if(a){let w=!1;if(le!==null){const fe=le.texture.format;w=c.has(fe)}if(w){const fe=le.texture.type,_e=l.has(fe),oe=m.getClearColor(),pe=m.getClearAlpha(),Me=oe.r,Pe=oe.g,Ne=oe.b;_e?(E[0]=Me,E[1]=Pe,E[2]=Ne,E[3]=pe,T.clearBufferuiv(T.COLOR,0,E)):(I[0]=Me,I[1]=Pe,I[2]=Ne,I[3]=pe,T.clearBufferiv(T.COLOR,0,I))}else C|=T.COLOR_BUFFER_BIT}g&&(C|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),y&&(C|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&T.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(a){a.setRenderer(this),z=a},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),m.dispose(),se.dispose(),G.dispose(),Ce.dispose(),Te.dispose(),d.dispose(),Z.dispose(),U.dispose(),ne.dispose(),Se.dispose(),X.dispose(),J.dispose(),J.removeEventListener("sessionstart",Ui),J.removeEventListener("sessionend",Li),Kt.stop()};function xe(a){a.preventDefault(),Gi("WebGLRenderer: Context Lost."),N=!0}function Ue(){Gi("WebGLRenderer: Context Restored."),N=!1;const a=it.autoReset,g=re.enabled,y=re.autoUpdate,C=re.needsUpdate,w=re.type;Le(),it.autoReset=a,re.enabled=g,re.autoUpdate=y,re.needsUpdate=C,re.type=w}function ce(a){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",a.statusMessage)}function He(a){const g=a.target;g.removeEventListener("dispose",He),ft(g)}function ft(a){Ht(a),Te.remove(a)}function Ht(a){const g=Te.get(a).programs;g!==void 0&&(g.forEach(function(y){X.releaseProgram(y)}),a.isShaderMaterial&&X.releaseShaderCache(a))}this.renderBufferDirect=function(a,g,y,C,w,fe){g===null&&(g=xt);const _e=w.isMesh&&w.matrixWorld.determinantAffine()<0,oe=co(a,g,y,C,w);ue.setMaterial(C,_e);let pe=y.index,Me=1;if(C.wireframe===!0){if(pe=U.getWireframeAttribute(y),pe===void 0)return;Me=2}const Pe=y.drawRange,Ne=y.attributes.position;let ge=Pe.start*Me,Fe=(Pe.start+Pe.count)*Me;fe!==null&&(ge=Math.max(ge,fe.start*Me),Fe=Math.min(Fe,(fe.start+fe.count)*Me)),pe!==null?(ge=Math.max(ge,0),Fe=Math.min(Fe,pe.count)):Ne!=null&&(ge=Math.max(ge,0),Fe=Math.min(Fe,Ne.count));const tt=Fe-ge;if(tt<0||tt===1/0)return;ne.setup(w,C,oe,y,pe);let ze,Xe=B;if(pe!==null&&(ze=r.get(pe),Xe=ae,Xe.setIndex(ze)),w.isMesh)C.wireframe===!0?(ue.setLineWidth(C.wireframeLinewidth*At()),Xe.setMode(T.LINES)):Xe.setMode(T.TRIANGLES);else if(w.isLine){let dt=C.linewidth;dt===void 0&&(dt=1),ue.setLineWidth(dt*At()),w.isLineSegments?Xe.setMode(T.LINES):w.isLineLoop?Xe.setMode(T.LINE_LOOP):Xe.setMode(T.LINE_STRIP)}else w.isPoints?Xe.setMode(T.POINTS):w.isSprite&&Xe.setMode(T.TRIANGLES);if(w.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Xe.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{const dt=w._multiDrawStarts,ve=w._multiDrawCounts,ht=w._multiDrawCount,Ge=pe?r.get(pe).bytesPerElement:1,qt=Te.get(C).currentProgram.getUniforms();for(let pt=0;pt<ht;pt++)qt.setValue(T,"_gl_DrawID",pt),Xe.render(dt[pt]/Ge,ve[pt])}else if(w.isInstancedMesh)Xe.renderInstances(ge,tt,w.count);else if(y.isInstancedBufferGeometry){const dt=y._maxInstanceCount!==void 0?y._maxInstanceCount:1/0,ve=Math.min(y.instanceCount,dt);Xe.renderInstances(ge,tt,ve)}else Xe.render(ge,tt)};function Pi(a,g,y,C){z!==null&&a.isNodeMaterial&&z.setObject(C,a),nt===!0&&H.setState(a,y,!1),a.transparent===!0&&a.side===Ft&&a.forceSinglePass===!1?(a.side=St,a.needsUpdate=!0,ln(a,g,C),a.side=vn,a.needsUpdate=!0,ln(a,g,C),a.side=Ft):ln(a,g,C)}this.compile=function(a,g,y=null){y===null&&(y=a),z!==null&&z.renderStart(a,g,y),M=G.get(y),M.init(g),h.push(M),y.traverseVisible(function(w){w.isLight&&w.layers.test(g.layers)&&(M.pushLight(w),w.castShadow&&M.pushShadow(w))}),a!==y&&a.traverseVisible(function(w){w.isLight&&w.layers.test(g.layers)&&(M.pushLight(w),w.castShadow&&M.pushShadow(w))}),M.setupLights(),z!==null&&z.updateLights(M.state.lightsArray),gt=this.localClippingEnabled,nt=H.init(this.clippingPlanes,gt),nt===!0&&H.setGlobalState(this.clippingPlanes,g),z!==null&&re.render(M.state.shadowsArray,y,g);const C=new Set;return a.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;const fe=w.material;if(fe)if(Array.isArray(fe))for(let _e=0;_e<fe.length;_e++){const oe=fe[_e];Pi(oe,y,g,w),C.add(oe)}else Pi(fe,y,g,w),C.add(fe)}),M=h.pop(),z!==null&&z.renderEnd(),C},this.compileAsync=function(a,g,y=null){const C=this.compile(a,g,y);return new Promise(w=>{function fe(){if(C.forEach(function(_e){const pe=Te.get(_e).currentProgram;(pe===void 0||pe.isReady())&&C.delete(_e)}),C.size===0){w(a);return}setTimeout(fe,10)}Ye.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Kn=null;function uo(a){Kn&&Kn(a)}function Ui(){Kt.stop()}function Li(){Kt.start()}const Kt=new wa;Kt.setAnimationLoop(uo),typeof self<"u"&&Kt.setContext(self),this.setAnimationLoop=function(a){Kn=a,J.setAnimationLoop(a),a===null?Kt.stop():Kt.start()},J.addEventListener("sessionstart",Ui),J.addEventListener("sessionend",Li),this.render=function(a,g){if(g!==void 0&&g.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(a,g);const y=J.enabled===!0&&J.isPresenting===!0,C=q!==null&&(le===null||y)&&q.begin(D,le);if(a.matrixWorldAutoUpdate===!0&&a.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(g),g=J.getCamera()),a.isScene===!0&&a.onBeforeRender(D,a,g,le),M=G.get(a,h.length),M.init(g),M.state.textureUnits=Ce.getTextureUnits(),h.push(M),Je.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),g.isArrayCamera?lt.setFromArrayCamera(g):ye.setFromProjectionMatrix(Je,Hi,g.reversedDepth),gt=this.localClippingEnabled,nt=H.init(this.clippingPlanes,gt),L=se.get(a,s.length),L.init(),s.push(L),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){const _e=D.xr.getDepthSensingMesh();_e!==null&&qn(_e,g,-1/0,D.sortObjects)}qn(a,g,0,D.sortObjects),L.finish(),z!==null&&z.updateLights(M.state.lightsArray),D.sortObjects===!0&&L.sort(Ie,_t),Tt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Tt&&m.addToRenderList(L,a),this.info.autoReset===!0&&this.info.reset(),nt===!0&&H.beginShadows();const w=M.state.shadowsArray;if(re.render(w,a,g),nt===!0&&H.endShadows(),(C&&q.hasRenderPass())===!1){const _e=L.opaque,oe=L.transmissive;if(M.setupLights(),g.isArrayCamera){const pe=g.cameras;if(oe.length>0)for(let Me=0,Pe=pe.length;Me<Pe;Me++){const Ne=pe[Me];Ii(_e,oe,a,Ne)}Tt&&m.render(a);for(let Me=0,Pe=pe.length;Me<Pe;Me++){const Ne=pe[Me];wi(L,a,Ne,Ne.viewport)}}else oe.length>0&&Ii(_e,oe,a,g),Tt&&m.render(a),wi(L,a,g)}le!==null&&V===0&&(Ce.updateMultisampleRenderTarget(le),Ce.updateRenderTargetMipmap(le)),C&&q.end(D),a.isScene===!0&&a.onAfterRender(D,a,g),ne.resetDefaultState(),K=-1,j=null,h.pop(),h.length>0?(M=h[h.length-1],Ce.setTextureUnits(M.state.textureUnits),nt===!0&&H.setGlobalState(D.clippingPlanes,M.state.camera)):M=null,s.pop(),s.length>0?L=s[s.length-1]:L=null,z!==null&&z.renderEnd()};function qn(a,g,y,C){if(a.visible===!1)return;if(a.layers.test(g.layers)){if(a.isGroup)y=a.renderOrder;else if(a.isLOD)a.autoUpdate===!0&&a.update(g);else if(a.isLight)M.pushLight(a),a.castShadow&&M.pushShadow(a);else if(a.isSprite){const _e=g.isArrayCamera?lt:ye;if(!a.frustumCulled||a.intersectsFrustum(_e)){C&&st.setFromMatrixPosition(a.matrixWorld).applyMatrix4(Je);const oe=Z.update(a),pe=a.material;pe.visible&&L.push(a,oe,pe,y,st.z,null,g)}}else if(a.isMesh||a.isLine||a.isPoints){const _e=g.isArrayCamera?lt:ye;if(!a.frustumCulled||a.intersectsFrustum(_e)){const oe=Z.update(a),pe=a.material;if(C&&(a.boundingSphere!==void 0?(a.boundingSphere===null&&a.computeBoundingSphere(),st.copy(a.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),st.copy(oe.boundingSphere.center)),st.applyMatrix4(a.matrixWorld).applyMatrix4(Je)),Array.isArray(pe)){const Me=oe.groups;for(let Pe=0,Ne=Me.length;Pe<Ne;Pe++){const ge=Me[Pe],Fe=pe[ge.materialIndex];Fe&&Fe.visible&&L.push(a,oe,Fe,y,st.z,ge,g)}}else pe.visible&&L.push(a,oe,pe,y,st.z,null,g)}}}const fe=a.children;for(let _e=0,oe=fe.length;_e<oe;_e++)qn(fe[_e],g,y,C)}function wi(a,g,y,C){const{opaque:w,transmissive:fe,transparent:_e}=a;M.setupLightsView(y),nt===!0&&H.setGlobalState(D.clippingPlanes,y),C&&ue.viewport(ie.copy(C)),w.length>0&&Rn(w,g,y),fe.length>0&&Rn(fe,g,y),_e.length>0&&Rn(_e,g,y),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Ii(a,g,y,C){if((y.isScene===!0?y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[C.id]===void 0){const ge=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[C.id]=new Dt(1,1,{generateMipmaps:!0,type:ge?Gt:It,minFilter:$t,samples:Math.max(4,$e.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}const fe=M.state.transmissionRenderTarget[C.id],_e=C.viewport||ie;fe.setSize(_e.z*D.transmissionResolutionScale,_e.w*D.transmissionResolutionScale);const oe=D.getRenderTarget(),pe=D.getActiveCubeFace(),Me=D.getActiveMipmapLevel();D.setRenderTarget(fe),D.getClearColor(W),he=D.getClearAlpha(),he<1&&D.setClearColor(16777215,.5),D.clear(),Tt&&m.render(y);const Pe=D.toneMapping;D.toneMapping=Bt;const Ne=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),M.setupLightsView(C),nt===!0&&H.setGlobalState(D.clippingPlanes,C),Rn(a,y,C),Ce.updateMultisampleRenderTarget(fe),Ce.updateRenderTargetMipmap(fe),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Fe=0,tt=g.length;Fe<tt;Fe++){const ze=g[Fe],{object:Xe,geometry:dt,material:ve,group:ht}=ze;if(ve.side===Ft&&Xe.layers.test(C.layers)){const Ge=ve.side;ve.side=St,ve.needsUpdate=!0,Di(Xe,y,C,dt,ve,ht),ve.side=Ge,ve.needsUpdate=!0,ge=!0}}ge===!0&&(Ce.updateMultisampleRenderTarget(fe),Ce.updateRenderTargetMipmap(fe))}D.setRenderTarget(oe,pe,Me),D.setClearColor(W,he),Ne!==void 0&&(C.viewport=Ne),D.toneMapping=Pe}function Rn(a,g,y){const C=g.isScene===!0?g.overrideMaterial:null;for(let w=0,fe=a.length;w<fe;w++){const _e=a[w],{object:oe,geometry:pe,group:Me}=_e;let Pe=_e.material;Pe.allowOverride===!0&&C!==null&&(Pe=C),oe.layers.test(y.layers)&&Di(oe,g,y,pe,Pe,Me)}}function Di(a,g,y,C,w,fe){z!==null&&w.isNodeMaterial&&z.setObject(a,w),a.onBeforeRender(D,g,y,C,w,fe),a.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,a.matrixWorld),a.normalMatrix.getNormalMatrix(a.modelViewMatrix),w.onBeforeRender(D,g,y,C,a,fe),w.transparent===!0&&w.side===Ft&&w.forceSinglePass===!1?(w.side=St,w.needsUpdate=!0,D.renderBufferDirect(y,g,C,w,a,fe),w.side=vn,w.needsUpdate=!0,D.renderBufferDirect(y,g,C,w,a,fe),w.side=Ft):D.renderBufferDirect(y,g,C,w,a,fe),a.onAfterRender(D,g,y,C,w,fe)}function yi(a){let g=0;for(const y of a)y.texture!==null&&g++;return g}function ln(a,g,y){g.isScene!==!0&&(g=xt);const C=Te.get(a),w=M.state.lights,fe=M.state.shadowsArray,_e=w.state.version,oe=X.getParameters(a,w.state,fe,g,y,M.state.lightProbeGridArray),pe=X.getProgramCacheKey(oe);let Me=C.programs;C.environment=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?g.environment:null,C.fog=g.fog;const Pe=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap;C.envMap=d.get(a.envMap||C.environment,Pe),C.envMapRotation=C.environment!==null&&a.envMap===null?g.environmentRotation:a.envMapRotation,Me===void 0&&(a.addEventListener("dispose",He),Me=new Map,C.programs=Me,C.programVariants=new Map);let Ne=Me.get(pe);if(Ne!==void 0){if(C.currentProgram===Ne&&C.lightsStateVersion===_e)return Fi(a,oe),Ne}else oe.uniforms=X.getUniforms(a),z!==null&&a.isNodeMaterial&&z.build(a,y,oe),a.onBeforeCompile(oe,D),Ne=X.acquireProgram(oe,pe),Me.set(pe,Ne),C.uniforms=oe.uniforms;const ge=C.uniforms;return(!a.isShaderMaterial&&!a.isRawShaderMaterial||a.clipping===!0)&&(ge.clippingPlanes=H.uniform),Fi(a,oe),C.needsLights=ho(a),C.lightsStateVersion=_e,C.needsLights&&(ge.ambientLightColor.value=w.state.ambient,ge.lightProbe.value=w.state.probe,ge.sunLights.value=w.state.sun,ge.sunLightShadows.value=w.state.sunShadow,ge.directionalLights.value=w.state.directional,ge.directionalLightShadows.value=w.state.directionalShadow,ge.spotLights.value=w.state.spot,ge.spotLightShadows.value=w.state.spotShadow,ge.rectAreaLights.value=w.state.rectArea,ge.ltc_1.value=w.state.rectAreaLTC1,ge.ltc_2.value=w.state.rectAreaLTC2,ge.pointLights.value=w.state.point,ge.pointLightShadows.value=w.state.pointShadow,ge.hemisphereLights.value=w.state.hemi,ge.sunShadowMatrix.value=w.state.sunShadowMatrix,ge.sunShadowCascade.value=w.state.sunShadowCascade,ge.directionalShadowMatrix.value=w.state.directionalShadowMatrix,ge.spotLightMatrix.value=w.state.spotLightMatrix,ge.spotLightMap.value=w.state.spotLightMap,ge.pointShadowMatrix.value=w.state.pointShadowMatrix),C.numLightProbeGrids=yi(M.state.lightProbeGridArray),C.currentProgram=Ne,C.uniformsList=null,Ne}function lo(a,g,y,C,w){const fe=Te.get(a),_e=fe.currentProgram.id+","+C+","+w;let oe=fe.programVariants.get(_e);return oe===void 0?(oe=ln(a,g,y),fe.programVariants.set(_e,oe)):(fe.currentProgram=oe,fe.uniformsList=null,fe.outputColorSpace=C,fe.toneMapping=w),oe}function Ni(a){if(a.uniformsList===null){const g=a.currentProgram.getUniforms();a.uniformsList=yn.seqWithValue(g.seq,a.uniforms)}return a.uniformsList}function Fi(a,g){const y=Te.get(a);y.outputColorSpace=g.outputColorSpace,y.batching=g.batching,y.batchingColor=g.batchingColor,y.instancing=g.instancing,y.instancingColor=g.instancingColor,y.instancingMorph=g.instancingMorph,y.skinning=g.skinning,y.morphTargets=g.morphTargets,y.morphNormals=g.morphNormals,y.morphColors=g.morphColors,y.morphTargetsCount=g.morphTargetsCount,y.numClippingPlanes=g.numClippingPlanes,y.numIntersection=g.numClipIntersection,y.vertexAlphas=g.vertexAlphas,y.vertexTangents=g.vertexTangents,y.toneMapping=g.toneMapping}function co(a,g,y,C,w){g.isScene!==!0&&(g=xt),Ce.resetTextureUnits();const fe=g.fog,_e=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?g.environment:null,oe=le===null?D.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:et.workingColorSpace,pe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,Me=d.get(C.envMap||_e,pe),Pe=C.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,Ne=!!y.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),ge=!!y.morphAttributes.position,Fe=!!y.morphAttributes.normal,tt=!!y.morphAttributes.color;let ze=Bt;C.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ze=D.toneMapping);const Xe=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,dt=Xe!==void 0?Xe.length:0,ve=Te.get(C),ht=M.state.lights;if(nt===!0&&(gt===!0||a!==j)){const je=a===j&&C.id===K;H.setState(C,a,je)}let Ge=!1,qt=!1;C.version===ve.__version?ve.needsLights&&ve.lightsStateVersion!==ht.state.version||w.isBatchedMesh&&ve.batching===!1||!w.isBatchedMesh&&ve.batching===!0||w.isBatchedMesh&&ve.batchingColor===!0&&w._colorsTexture===null||w.isBatchedMesh&&ve.batchingColor===!1&&w._colorsTexture!==null||w.isInstancedMesh&&ve.instancing===!1||!w.isInstancedMesh&&ve.instancing===!0||w.isSkinnedMesh&&ve.skinning===!1||!w.isSkinnedMesh&&ve.skinning===!0||w.isInstancedMesh&&ve.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&ve.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&ve.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&ve.instancingMorph===!1&&w.morphTexture!==null||ve.envMap!==Me||C.fog===!0&&ve.fog!==fe||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==H.numPlanes||ve.numIntersection!==H.numIntersection)||ve.vertexAlphas!==Pe||ve.vertexTangents!==Ne||ve.morphTargets!==ge||ve.morphNormals!==Fe||ve.morphColors!==tt||ve.morphTargetsCount!==dt||ve.numLightProbeGrids!==yi(M.state.lightProbeGridArray)?Ge=!0:(ve.outputColorSpace!==oe||ve.toneMapping!==ze)&&(qt=!0):(Ge=!0,ve.__version=C.version);let pt=ve.currentProgram;(Ge===!0||qt===!0)&&(pt=qt===!0?lo(C,g,w,oe,ze):ln(C,g,w),z&&C.isNodeMaterial&&z.onUpdateProgram(C,pt,ve));let bn=!1,Vt=!1,Yt=!1;const Be=pt.getUniforms(),ct=ve.uniforms;if(ue.useProgram(pt.program)&&(bn=!0,Vt=!0,Yt=!0),C.id!==K&&(K=C.id,Vt=!0),bn||j!==a){ue.buffers.depth.getReversed()&&a.reversedDepth!==!0&&(a._reversedDepth=!0,a.updateProjectionMatrix()),Be.setValue(T,"projectionMatrix",a.projectionMatrix),Be.setValue(T,"viewMatrix",a.matrixWorldInverse);const ut=Be.map.cameraPosition;ut!==void 0&&ut.setValue(T,Ut.setFromMatrixPosition(a.matrixWorld)),$e.logarithmicDepthBuffer&&Be.setValue(T,"logDepthBufFC",2/(Math.log(a.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&Be.setValue(T,"isOrthographic",a.isOrthographicCamera===!0),j!==a&&(j=a,Vt=!0,Yt=!0)}if(ve.needsLights&&(ht.state.sunShadowMap.length>0&&Be.setValue(T,"sunShadowMap",ht.state.sunShadowMap,Ce),ht.state.directionalShadowMap.length>0&&Be.setValue(T,"directionalShadowMap",ht.state.directionalShadowMap,Ce),ht.state.spotShadowMap.length>0&&Be.setValue(T,"spotShadowMap",ht.state.spotShadowMap,Ce),ht.state.pointShadowMap.length>0&&Be.setValue(T,"pointShadowMap",ht.state.pointShadowMap,Ce)),w.isSkinnedMesh){Be.setOptional(T,w,"bindMatrix"),Be.setOptional(T,w,"bindMatrixInverse");const je=w.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Be.setValue(T,"boneTexture",je.boneTexture,Ce))}w.isBatchedMesh&&(Be.setOptional(T,w,"batchingTexture"),Be.setValue(T,"batchingTexture",w._matricesTexture,Ce),Be.setOptional(T,w,"batchingIdTexture"),Be.setValue(T,"batchingIdTexture",w._indirectTexture,Ce),Be.setOptional(T,w,"batchingColorTexture"),w._colorsTexture!==null&&Be.setValue(T,"batchingColorTexture",w._colorsTexture,Ce));const Ct=y.morphAttributes;if((Ct.position!==void 0||Ct.normal!==void 0||Ct.color!==void 0)&&k.update(w,y,pt),(Vt||ve.receiveShadow!==w.receiveShadow)&&(ve.receiveShadow=w.receiveShadow,Be.setValue(T,"receiveShadow",w.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&g.environment!==null&&(ct.envMapIntensity.value=g.environmentIntensity),ct.dfgLUT!==void 0&&(ct.dfgLUT.value=Ld()),Vt){if(Be.setValue(T,"toneMappingExposure",D.toneMappingExposure),ve.needsLights&&po(ct,Yt),fe&&C.fog===!0&&te.refreshFogUniforms(ct,fe),te.refreshMaterialUniforms(ct,C,me,Re,M.state.transmissionRenderTarget[a.id]),ve.needsLights&&ve.numLightProbeGrids>0){const je=S;let ut=0;for(const Nt of M.state.lightProbeGridArray)Nt.texture!==null&&(je.textures[ut]=Nt.texture,je.min[ut]=Nt.boundingBox.min,je.max[ut]=Nt.boundingBox.max,je.resolution[ut]=Nt.resolution,ut++);for(const Nt in je)je[Nt].length=ut;ct.probesSH.value=je.textures,ct.probesMin.value=je.min,ct.probesMax.value=je.max,ct.probesResolution.value=je.resolution}yn.upload(T,Ni(ve),ct,Ce)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(yn.upload(T,Ni(ve),ct,Ce),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&Be.setValue(T,"center",w.center),Be.setValue(T,"modelViewMatrix",w.modelViewMatrix),Be.setValue(T,"normalMatrix",w.normalMatrix),Be.setValue(T,"modelMatrix",w.matrixWorld),C.uniformsGroups!==void 0){const je=C.uniformsGroups;for(let ut=0,Nt=je.length;ut<Nt;ut++){const Bi=je[ut];Se.update(Bi,pt),Se.bind(Bi,pt)}}return pt}function po(a,g){a.ambientLightColor.needsUpdate=g,a.lightProbe.needsUpdate=g,a.sunLights.needsUpdate=g,a.sunLightShadows.needsUpdate=g,a.directionalLights.needsUpdate=g,a.directionalLightShadows.needsUpdate=g,a.pointLights.needsUpdate=g,a.pointLightShadows.needsUpdate=g,a.spotLights.needsUpdate=g,a.spotLightShadows.needsUpdate=g,a.rectAreaLights.needsUpdate=g,a.hemisphereLights.needsUpdate=g}function ho(a){return a.isMeshLambertMaterial||a.isMeshToonMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isShadowMaterial||a.isShaderMaterial&&a.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(a,g,y){const C=Te.get(a);C.__autoAllocateDepthBuffer=a.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),Te.get(a.texture).__webglTexture=g,Te.get(a.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:y,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(a,g){const y=Te.get(a);y.__webglFramebuffer=g,y.__useDefaultFramebuffer=g===void 0},this.setRenderTarget=function(a,g=0,y=0){le=a,Y=g,V=y;let C=null,w=!1,fe=!1;if(a){const oe=Te.get(a);if(oe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(T.FRAMEBUFFER,oe.__webglFramebuffer),ie.copy(a.viewport),Ae.copy(a.scissor),De=a.scissorTest,ue.viewport(ie),ue.scissor(Ae),ue.setScissorTest(De),K=-1;return}else if(oe.__webglFramebuffer===void 0)Ce.setupRenderTarget(a);else if(oe.__hasExternalTextures)Ce.rebindTextures(a,Te.get(a.texture).__webglTexture,Te.get(a.depthTexture).__webglTexture);else if(a.depthBuffer){const Pe=a.depthTexture;if(oe.__boundDepthTexture!==Pe){if(Pe!==null&&Te.has(Pe)&&(a.width!==Pe.image.width||a.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(a)}}const pe=a.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(fe=!0);const Me=Te.get(a).__webglFramebuffer;a.isWebGLCubeRenderTarget?(Array.isArray(Me[g])?C=Me[g][y]:C=Me[g],w=!0):a.samples>0&&Ce.useMultisampledRTT(a)===!1?C=Te.get(a).__webglMultisampledFramebuffer:Array.isArray(Me)?C=Me[y]:C=Me,ie.copy(a.viewport),Ae.copy(a.scissor),De=a.scissorTest}else ie.copy(be).multiplyScalar(me).floor(),Ae.copy(qe).multiplyScalar(me).floor(),De=We;if(y!==0&&(C=$),ue.bindFramebuffer(T.FRAMEBUFFER,C)&&ue.drawBuffers(a,C),ue.viewport(ie),ue.scissor(Ae),ue.setScissorTest(De),w){const oe=Te.get(a.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+g,oe.__webglTexture,y)}else if(fe){const oe=g;for(let pe=0;pe<a.textures.length;pe++){const Me=Te.get(a.textures[pe]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+pe,Me.__webglTexture,y,oe)}}else if(a!==null&&y!==0){const oe=Te.get(a.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,oe.__webglTexture,y)}K=-1};function Oi(a){const g=Te.get(a);return(g.__readFormat!==a.format||g.__readType!==a.type)&&(g.__readFormat=a.format,g.__readType=a.type,g.__formatReadable=$e.textureFormatReadable(a.format),g.__typeReadable=$e.textureTypeReadable(a.type)),g}this.readRenderTargetPixels=function(a,g,y,C,w,fe,_e,oe=0){if(!(a&&a.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Te.get(a).__webglFramebuffer;if(a.isWebGLCubeRenderTarget&&_e!==void 0&&(pe=pe[_e],Array.isArray(pe)&&(pe=pe[0])),pe){ue.bindFramebuffer(T.FRAMEBUFFER,pe);try{const Me=a.textures[oe],Pe=Me.format,Ne=Me.type;a.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+oe);const ge=Oi(Me);if(ge.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}g>=0&&g<=a.width-C&&y>=0&&y<=a.height-w&&T.readPixels(g,y,C,w,ee.convert(Pe),ee.convert(Ne),fe)}finally{const Me=le!==null?Te.get(le).__webglFramebuffer:null;ue.bindFramebuffer(T.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(a,g,y,C,w,fe,_e,oe=0){if(!(a&&a.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Te.get(a).__webglFramebuffer;if(a.isWebGLCubeRenderTarget&&_e!==void 0&&(pe=pe[_e],Array.isArray(pe)&&(pe=pe[0])),pe)if(g>=0&&g<=a.width-C&&y>=0&&y<=a.height-w){ue.bindFramebuffer(T.FRAMEBUFFER,pe);const Me=a.textures[oe],Pe=Me.format,Ne=Me.type;a.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+oe);const ge=Oi(Me);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Fe=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Fe),T.bufferData(T.PIXEL_PACK_BUFFER,fe.byteLength,T.STREAM_READ),T.readPixels(g,y,C,w,ee.convert(Pe),ee.convert(Ne),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null);const tt=le!==null?Te.get(le).__webglFramebuffer:null;ue.bindFramebuffer(T.FRAMEBUFFER,tt);const ze=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Eo(T,ze,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Fe),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,fe),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(Fe),T.deleteSync(ze),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(a,g=null,y=0){const C=Math.pow(2,-y),w=Math.floor(a.image.width*C),fe=Math.floor(a.image.height*C),_e=g!==null?g.x:0,oe=g!==null?g.y:0;Ce.setTexture2D(a,0),T.copyTexSubImage2D(T.TEXTURE_2D,y,0,0,_e,oe,w,fe),ue.unbindTexture()},this.copyTextureToTexture=function(a,g,y=null,C=null,w=0,fe=0){let _e,oe,pe,Me,Pe,Ne,ge,Fe,tt;const ze=a.isCompressedTexture?a.mipmaps[fe]:a.image;if(y!==null)_e=y.max.x-y.min.x,oe=y.max.y-y.min.y,pe=y.isBox3?y.max.z-y.min.z:1,Me=y.min.x,Pe=y.min.y,Ne=y.isBox3?y.min.z:0;else{const Be=Math.pow(2,-w);_e=Math.floor(ze.width*Be),oe=Math.floor(ze.height*Be),a.isDataArrayTexture?pe=ze.depth:a.isData3DTexture?pe=Math.floor(ze.depth*Be):pe=1,Me=0,Pe=0,Ne=0}C!==null?(ge=C.x,Fe=C.y,tt=C.z):(ge=0,Fe=0,tt=0);const Xe=ee.convert(g.format),dt=ee.convert(g.type);let ve;g.isData3DTexture?(Ce.setTexture3D(g,0),ve=T.TEXTURE_3D):g.isDataArrayTexture||g.isCompressedArrayTexture?(Ce.setTexture2DArray(g,0),ve=T.TEXTURE_2D_ARRAY):(Ce.setTexture2D(g,0),ve=T.TEXTURE_2D),ue.activeTexture(T.TEXTURE0),ue.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,g.flipY),ue.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),ue.pixelStorei(T.UNPACK_ALIGNMENT,g.unpackAlignment);const ht=ue.getParameter(T.UNPACK_ROW_LENGTH),Ge=ue.getParameter(T.UNPACK_IMAGE_HEIGHT),qt=ue.getParameter(T.UNPACK_SKIP_PIXELS),pt=ue.getParameter(T.UNPACK_SKIP_ROWS),bn=ue.getParameter(T.UNPACK_SKIP_IMAGES);ue.pixelStorei(T.UNPACK_ROW_LENGTH,ze.width),ue.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ze.height),ue.pixelStorei(T.UNPACK_SKIP_PIXELS,Me),ue.pixelStorei(T.UNPACK_SKIP_ROWS,Pe),ue.pixelStorei(T.UNPACK_SKIP_IMAGES,Ne);const Vt=a.isDataArrayTexture||a.isData3DTexture,Yt=g.isDataArrayTexture||g.isData3DTexture;if(a.isDepthTexture){const Be=Te.get(a),ct=Te.get(g),Ct=Te.get(Be.__renderTarget),je=Te.get(ct.__renderTarget);ue.bindFramebuffer(T.READ_FRAMEBUFFER,Ct.__webglFramebuffer),ue.bindFramebuffer(T.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let ut=0;ut<pe;ut++)Vt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Te.get(a).__webglTexture,w,Ne+ut),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Te.get(g).__webglTexture,fe,tt+ut)),T.blitFramebuffer(Me,Pe,Me+_e,Pe+oe,ge,Fe,ge+_e,Fe+oe,T.DEPTH_BUFFER_BIT,T.NEAREST);ue.bindFramebuffer(T.READ_FRAMEBUFFER,null),ue.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(w!==0||a.isRenderTargetTexture||Te.has(a)){const Be=Te.get(a),ct=Te.get(g);ue.bindFramebuffer(T.READ_FRAMEBUFFER,A),ue.bindFramebuffer(T.DRAW_FRAMEBUFFER,Q);for(let Ct=0;Ct<pe;Ct++)Vt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Be.__webglTexture,w,Ne+Ct):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Be.__webglTexture,w),Yt?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ct.__webglTexture,fe,tt+Ct):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,ct.__webglTexture,fe),w!==0?T.blitFramebuffer(Me,Pe,Me+_e,Pe+oe,ge,Fe,ge+_e,Fe+oe,T.COLOR_BUFFER_BIT,T.NEAREST):Yt?T.copyTexSubImage3D(ve,fe,ge,Fe,tt+Ct,Me,Pe,_e,oe):T.copyTexSubImage2D(ve,fe,ge,Fe,Me,Pe,_e,oe);ue.bindFramebuffer(T.READ_FRAMEBUFFER,null),ue.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Yt?a.isDataTexture||a.isData3DTexture?T.texSubImage3D(ve,fe,ge,Fe,tt,_e,oe,pe,Xe,dt,ze.data):g.isCompressedArrayTexture?T.compressedTexSubImage3D(ve,fe,ge,Fe,tt,_e,oe,pe,Xe,ze.data):T.texSubImage3D(ve,fe,ge,Fe,tt,_e,oe,pe,Xe,dt,ze):a.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,fe,ge,Fe,_e,oe,Xe,dt,ze.data):a.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,fe,ge,Fe,ze.width,ze.height,Xe,ze.data):T.texSubImage2D(T.TEXTURE_2D,fe,ge,Fe,_e,oe,Xe,dt,ze);ue.pixelStorei(T.UNPACK_ROW_LENGTH,ht),ue.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ge),ue.pixelStorei(T.UNPACK_SKIP_PIXELS,qt),ue.pixelStorei(T.UNPACK_SKIP_ROWS,pt),ue.pixelStorei(T.UNPACK_SKIP_IMAGES,bn),fe===0&&g.generateMipmaps===!0&&g.mipmapsAutoUpdate===!0&&T.generateMipmap(ve),ue.unbindTexture()},this.initRenderTarget=function(a){Te.get(a).__webglFramebuffer===void 0&&Ce.setupRenderTarget(a)},this.initTexture=function(a){a.isCubeTexture?Ce.setTextureCube(a,0):a.isData3DTexture?Ce.setTexture3D(a,0):a.isDataArrayTexture||a.isCompressedArrayTexture?Ce.setTexture2DArray(a,0):Ce.setTexture2D(a,0),ue.unbindTexture()},this.resetState=function(){Y=0,V=0,le=null,ue.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(n),t.unpackColorSpace=et._getUnpackColorSpace()}}var ia,ra;const Id=((ra=(ia=globalThis.matchMedia)==null?void 0:ia.call(globalThis,"(pointer: coarse) and (hover: none)"))==null?void 0:ra.matches)===!0;function ka(e=navigator,n=Id){return Wa||n||e.hardwareConcurrency<=4||e.deviceMemory<=4}function Dd(e){return/SwiftShader|llvmpipe|Microsoft Basic Render|Intel.*(?:UHD|HD Graphics|Iris)|AMD Radeon\(TM\) Graphics/i.test(e)}let Wa=!1;function yd(e){const n=e.getExtension("WEBGL_debug_renderer_info");Wa=!!n&&Dd(e.getParameter(n.UNMASKED_RENDERER_WEBGL))}var aa;const op=((aa=globalThis.navigator)==null?void 0:aa.vendor)==="Apple Computer, Inc.",Et=Math.PI/180,ai=2*Math.PI,Xa=e=>(e%ai+ai)%ai,za=Object.freeze({lat:60.1699,lon:24.9414}),xi=e=>e/864e5-10957.5,Ka=e=>(23.4393-3563e-10*e)*Et;function Nd(e,n=za.lon){return Xa((280.46061837+360.98564736629*xi(e)+n)*Et)}function qa(e,n,t){const i=Math.cos(e)*Math.cos(n),f=Math.sin(e)*Math.cos(n),o=Math.sin(n);return{ascension:Xa(Math.atan2(f*Math.cos(t)-o*Math.sin(t),i)),declination:Math.asin(f*Math.sin(t)+o*Math.cos(t))}}function _n({ascension:e,declination:n},t,{lat:i,lon:f}=za){const o=Nd(t,f)-e,u=i*Et,p=Math.cos(n),b=Math.sin(n);return[-p*Math.sin(o),b*Math.sin(u)+p*Math.cos(u)*Math.cos(o),-(b*Math.cos(u)-p*Math.sin(u)*Math.cos(o))]}function Ya(e){const n=(357.529+.98560028*e)*Et;return(280.459+.98564736*e+1.915*Math.sin(n)+.02*Math.sin(2*n))*Et}function Ti(e,n){const t=xi(e);return _n(qa(Ya(t),0,Ka(t)),e,n)}function Fd(e,n){const t=xi(e),i=(218.316+13.176396*t)*Et,f=(134.963+13.064993*t)*Et,o=(93.272+13.22935*t)*Et,u=(297.85+12.190749*t)*Et,p=(357.529+.98560028*t)*Et,b=i+Et*(6.289*Math.sin(f)+1.274*Math.sin(2*u-f)+.658*Math.sin(2*u)+.214*Math.sin(2*f)-.186*Math.sin(p)-.114*Math.sin(2*o)),x=Et*(5.128*Math.sin(o)+.281*Math.sin(f+o)+.278*Math.sin(f-o)+.173*Math.sin(2*u-o)),[O,P,_]=_n(qa(b,x,Ka(t)),e,n),v=.0166*Math.hypot(O,_),R=Math.cos(Math.asin(P)-v)/Math.max(1e-6,Math.hypot(O,_)),F=Math.acos(Math.cos(b-Ya(t))*Math.cos(x));return{direction:[O*R,Math.sin(Math.asin(P)-v),_*R],illuminated:(1-Math.cos(F))/2}}function Ai([,e]){const n=Math.asin(Math.max(-1,Math.min(1,e)))/Et;return n<-1?n:n+1.02/Math.tan((n+10.3/(n+5.11))*Et)/60}function Od(e,n){const t=Math.PI/2;return[..._n({ascension:0,declination:0},e,n),..._n({ascension:t,declination:0},e,n),..._n({ascension:0,declination:t},e,n)]}function sp(e,n,t,i=864e5){const f=b=>Ai(Ti(b,t))-n,u={};let p=f(e);for(let b=e+6e5;b<=e+i;b+=6e5){const x=f(b);if(p<0!=x<0){let O=b-6e5,P=b;for(;P-O>1e3;){const v=(O+P)/2;f(v)<0==p<0?O=v:P=v}const _=p<0?"rise":"set";u[_]??(u[_]=P)}p=x}return u}const mi=864e5,gn=(e,n,t)=>{const i=Math.min(1,Math.max(0,(t-e)/(n-e)));return i*i*(3-2*i)};function Bd(e){const n=new Date(e).getUTCFullYear(),t=(e-Date.UTC(n,0))/mi,i=t>200?t-(Date.UTC(n+1,0)-Date.UTC(n,0))/mi:t;return gn(-30,28,i)*(1-gn(84,108,i))}function $a(e){const n=(e-Date.UTC(new Date(e).getUTCFullYear(),0))/mi;return[gn(124,148,n)*(1-gn(272,306,n)),n>200?gn(250,282,n):0]}const oi={value:1};let Za=1,_i;function Qa(){const e=oi.value,n=Number.isFinite(_i)?Math.min(1,Math.max(0,_i/5)):0;return oi.value=Za*(1-.7*n),Math.abs(oi.value-e)>.01}function Ja(e){Za=e?Bd(e):1,Qa()}function fp(e){return _i=e,Qa()}const Ln=[{at:-12,away:[.105,.16,.265],glow:[.18,.175,.25],zenith:[.018,.035,.092],sun:[0,0,0],ambient:[.17,.24,.42],photo:0,veil:0},{at:-8.5,away:[.135,.205,.385],glow:[.52,.335,.33],zenith:[.036,.088,.255],sun:[0,0,0],ambient:[.23,.32,.54],photo:0,veil:0},{at:-5.5,away:[.25,.325,.53],glow:[.92,.57,.345],zenith:[.085,.18,.41],sun:[0,0,0],ambient:[.35,.445,.7],photo:0,veil:.04},{at:-3,away:[.37,.395,.585],glow:[.97,.57,.33],zenith:[.125,.235,.475],sun:[0,0,0],ambient:[.47,.545,.78],photo:0,veil:.15},{at:-.8,away:[.49,.46,.61],glow:[.98,.55,.3],zenith:[.18,.27,.49],sun:[.1,.035,.01],ambient:[.58,.63,.82],photo:0,veil:.42},{at:1.5,away:[.62,.58,.69],glow:[1,.66,.37],zenith:[.23,.335,.56],sun:[1.73,.96,.43],ambient:[.66,.71,.87],photo:0,veil:.85},{at:6,away:[.65,.745,.85],glow:[1,.85,.67],zenith:[.2,.41,.69],sun:[1.85,1.32,.78],ambient:[.79,.83,.95],photo:.3,veil:.45},{at:14,away:[.66,.76,.85],glow:[.95,.87,.74],zenith:[.21,.44,.7],sun:[1.35,1.13,.86],ambient:[.92,.94,.99],photo:.6,veil:.15},{at:32,away:[.64,.77,.87],glow:[.86,.88,.87],zenith:[.176,.451,.722],sun:[1,1,1],ambient:[1,1,1],photo:1,veil:0}],Gd=(e,n,t)=>Array.isArray(e)?e.map((i,f)=>i+(n[f]-i)*t):e+(n-e)*t,Ri=(e,n,t)=>{const i=Math.min(1,Math.max(0,(t-e)/(n-e)));return i*i*(3-2*i)};function ja(e){let n=1;for(;n<Ln.length-1&&e>Ln[n].at;)n++;const t=Ln[n-1],i=Ln[n],f=Math.min(1,Math.max(0,(e-t.at)/(i.at-t.at))),o={};for(const u of Object.keys(t))u!=="at"&&(o[u]=Gd(t[u],i[u],f));return o}const bi=e=>Ri(-11,-5.5,e),Ci=e=>1-Ri(-5.5,-.4,e),Hd=e=>1-Ri(-13,-5,e),eo={value:!1},to=[.72,1,.54],Vd=Math.hypot(...to),Wn=Object.freeze(to.map(e=>e/Vd)),Nn=Object.freeze([-.79,.56,.25].map((e,n,t)=>e/Math.hypot(...t))),kd="vec3(.53517,.743294,.401379)",pn=ja(90),bt=e=>({value:new Float32Array(e)}),rt={dayMix:{value:0},lampMix:{value:1},sunRay:bt(Wn),sunSide:bt([.8,.6]),sunLight:bt(pn.sun),skyLight:bt(pn.ambient),skyAway:bt(pn.away),skyGlow:bt(pn.glow),skyZenith:bt(pn.zenith),skyParams:bt([1,0,1,0]),weatherAir:bt([0,0])},xn={moonRay:bt([0,-1,0]),starFrame:bt([1,0,0,0,1,0,0,0,1])},no=bt([1,0]);let Xn=0;const nn={mix:0,lamps:1,elevation:90,ray:[...Wn]},up=()=>Xn,io=()=>{Xn++},Wd=()=>rt.lampMix.value>0,ro=()=>Wd()&&rt.dayMix.value>0;function lp(e,n,t=ro()){for(let i=e;;i=Math.min(n,i+12e4)){const f=Ai(Ti(i));if((Ci(f)>0&&bi(f)>0)!==t)return!0;if(i>=n)return!1}}const cp=()=>rt.skyParams.value[2]===1;let gi,Fn,Yr=0;function dp(e,n,t){Fn=t;const i=rt.weatherAir.value;if(Math.abs(e-i[0])<.004&&e&&e!==1&&n===i[1])return;const f=e!==i[0];i[0]=e,i[1]=n,!(!f||!gi)&&(zn(...gi),Math.abs(e-Yr)>.05&&(Yr=e,Xn++))}function zn(e,n,t,i,f,o){gi=[e,n,t,i,f,o];const u=ja(n),p=rt.weatherAir.value[0];p&&(Fn==null||Fn(u,p),f=Math.min(.99,f),o*=1-p),rt.sunRay.value.set(e);const b=Math.hypot(e[0],e[2])||1;rt.sunSide.value.set([e[0]/b,e[2]/b]),rt.sunLight.value.set(u.sun),rt.skyLight.value.set(u.ambient),rt.skyAway.value.set(u.away),rt.skyGlow.value.set(u.glow),rt.skyZenith.value.set(u.zenith),rt.skyParams.value.set([u.photo,u.veil,f,o]),rt.dayMix.value=t,rt.lampMix.value=i,eo.value=t>.5;const x=e.reduce((O,P,_)=>O+P*nn.ray[_],0);return Math.abs(t-nn.mix)<.012&&Math.abs(n-nn.elevation)<.12&&x>.999995&&t===0==(nn.mix===0)&&i===0==(nn.lamps===0)?!1:(Object.assign(nn,{mix:t,lamps:i,elevation:n,ray:e}),Xn++,!0)}function pp(e,n){return no.value.set(n?$a(n):[1,0]),Ja(n),xn.moonRay.value.set([0,-1,0]),zn([...e?Nn:Wn],90,e?1:0,e?0:1,e?0:1,0)}function hp(e){const[n,t,i]=rt.sunRay.value,f=.7,o=v=>v*180/Math.PI,u=Math.atan2(Nn[2],Nn[0]),p=o(Math.asin(Nn[1])),b=rt.dayMix.value?o(Math.asin(t)):-13,x=rt.dayMix.value?Math.atan2(i,n):u-f,O=e?p:-13,P=e?u:x+f,_=e?Math.atan2(Math.sin(P-x),Math.cos(P-x)):P-x;return xn.moonRay.value.set([0,-1,0]),v=>{const R=b+(O-b)*v,F=R*Math.PI/180,c=x+_*v,l=[Math.cos(F)*Math.cos(c),Math.sin(F),Math.cos(F)*Math.sin(c)];return zn(l,e&&v>=1?90:R,bi(R),Ci(R),0,0)}}function mp(e){no.value.set($a(e)),Ja(e);const n=Ti(e),t=Ai(n);xn.moonRay.value.set(Fd(e).direction),xn.starFrame.value.set(Od(e));const i=n.reduce((o,u,p)=>o+u*Wn[p],0),f=Math.min(.99,Math.max(0,(i-.95)/.05));return zn(n,t,bi(t),Ci(t),f,Hd(t))}const jt={value:0};let Ot,$r;const _p=()=>$r??($r=Os(()=>import("./snow-cover-BKa3-b-v.js"),__vite__mapDeps([0,1,2,3])).then(e=>{Ot=e,io()}).catch(e=>{throw $r=void 0,e})),Xd=()=>jt.value>0&&!!Ot;let Tn=0,Zr=0,si=0;const gp=e=>Number.isFinite(e)&&e>0?Math.min(1,.25+.75*e/12):0;function vp(e,n=!1){Tn=e,n&&ao(e)}const Ep=()=>Tn!==jt.value;function ao(e){jt.value=e,(Math.abs(e-si)>.03||e!==si&&e===Tn)&&(si=e,io())}function Mp(e,n,t,i){Ot&&n&&Ot.furnish(n,t.position,jt.value,i);const f=Math.min(100,Math.max(0,e-Zr))/1e3;Zr=e;const o=Tn-jt.value;if(!o)return;const u=f/(o>0?8:3);ao(Math.abs(o)<=u?Tn:jt.value+Math.sign(o)*u)}const fi=12,zd=5,wn=4,Qr=2048,Jr=512,Kd={cityShade:{value:null},cityGlow:{value:null},cityFrame:{value:new mt(0,0,0,0)}},qd=`
uniform sampler2D cityShade,cityGlow;
uniform vec4 cityFrame;
float cityEdge(vec2 uv){
vec2 e=abs(uv-.5);
return cityFrame.w*(1.-smoothstep(.42,.495,max(e.x,e.y)));
}

float citySun(vec3 p,vec3 n,float outside){
vec2 uv=(p.xz+n.xz*1.2-cityFrame.xy)/${Qr}.;
float inside=cityEdge(uv);
if(inside<=0.)return outside;
return mix(outside,smoothstep(-1.3,-.1,p.y+n.y-textureLod(cityShade,uv,0.).r),inside);
}
vec4 cityLevel(vec2 uv,float level){
vec2 at=vec2(mod(level,${wn}.),floor(level/${wn}.));
return textureLod(cityGlow,(at+uv)/vec2(${wn}.,${fi/wn}.),0.);
}


vec4 cityLight(vec3 p,vec3 n){
vec2 uv=(p.xz+n.xz*2.6-cityFrame.xy)/${Qr}.;
float inside=cityEdge(uv);

vec4 far=vec4(.10,.095,.085,mix(.80,.97,max(0.,n.y)));
if(inside<=0.)return cityFrame.w>0.?far:vec4(0.,0.,0.,1.);
uv=clamp(uv,vec2(${1/Jr}),vec2(${1-1/Jr}));

float up=smoothstep(.3,.8,n.y);
float level=clamp((p.y-cityFrame.z)/${zd}.+up*.9,0.,${fi-1}.);
float low=min(floor(level),${fi-2}.);
vec4 near=mix(cityLevel(uv,low),cityLevel(uv,low+1.),level-low);
float open=min(1.05,near.a/mix(.52,.96,max(0.,n.y)));

return mix(far,vec4(near.rgb*mix(1.,.3,up),open),inside);
}
`,Yd=e=>{var n;return(n=globalThis.location)==null?void 0:n.search.includes("no-"+e)},$d={value:1},Zd={daylight:eo,...rt,...xn,...Kd,snowCover:jt,detailScale:$d},Qd=`
uniform float dayMix,lampMix;
uniform vec3 sunRay,sunLight,skyLight,skyAway,skyGlow,skyZenith,moonRay;
uniform vec4 skyParams;
uniform vec2 sunSide,weatherAir;
uniform mat3 starFrame;

float sunHit=.3,sunUsed=.3;

float selfLit=0.;
#define sunVector (daylight?sunRay:${kd})



vec3 shown(vec3 c){
 ${Yd("tone")?"return c;":""}
if(daylight){


c*=max(.66,1.116-.045*dot(skyLight,vec3(.333))/max(.01,dot(c,vec3(.3,.59,.11))));
float peak=max(c.r,max(c.g,c.b)),over=max(peak-.7,0.),top=peak-over+over/(1.+over*2.5);
return mix(c*(top/peak),vec3(top),.22*smoothstep(.1,1.2,over));
}
c=max(vec3(.008),c*vec3(1.065,1.072,1.14)-vec3(.013,.011,.008));


c.g+=.62*min(max(0.,.5*(c.r+c.b)-c.g),.096*(c.r+c.g+c.b));
vec3 over=max(c-.78,0.);
return c-over+over/(1.+over*4.4);
}


vec2 sunThrow(){
vec2 d=-sunRay.xz/max(.04,sunRay.y);
return d*min(1.,1.3/length(d));
}
`,Jd={vertex:`uniform vec4 cityFrame;
vec3 facingOf(vec3 eye){return vec3(0.);}
float citySun(vec3 p,vec3 n,float outside){return outside;}
vec4 cityLight(vec3 p,vec3 n){return vec4(0.,0.,0.,1.);}
`,fragment:`vec3 facingOf(vec3 eye){
vec3 n=cross(dFdx(eye),dFdy(eye));
return n*(dot(n,eye)<0.?-1.:1.)/max(1e-9,length(n));
}
${qd}
uniform float detailScale;
#define dFdx(x) (detailScale*dFdx(x))
#define dFdy(x) (detailScale*dFdy(x))
#define fwidth(x) (detailScale*fwidth(x))
`},jd="sunHit=sunUsed=.3;selfLit=0.;",jr=/\bvoid\s+main\s*\(\s*(?:void)?\s*\)/g,vi=/\b(?:daylight|sunVector|dayMix|lampMix|sunRay|skyLight|sunLight|skyParams|sunSide|starFrame|moonRay|sunThrow)\b/;function ep(e){const n=[],t=e.replace(/\/\/[^\n]*/g,"");for(const[,i,f]of t.matchAll(new RegExp("(?<=^|[;}\\n])\\s*varying\\s+(float|vec[234])\\s+([^;]+);","g")))for(const o of f.split(","))n.push({type:i,name:o.trim()});return n}function tp(e,n,t=!1,i=""){if(!vi.test(e))return e;const f=e.replace(/uniform\s+bool\s+daylight\s*;|const\s+bool\s+daylight\s*=\s*true\s*;/g,"").replace(/uniform\s+bool\s+daylight\s*,/g,"uniform bool "),o=Qd+Jd[n]+i;if(!t)return"uniform bool daylight;"+o+f;const u=e.match(jr);if((u==null?void 0:u.length)!==1)throw Error("Expected one shader entry point");const p=n==="fragment"?[{type:"vec4",name:"gl_FragColor"}]:ep(e),b=p.map(({type:P},_)=>`${P} sum${_}=${P}(0.);`).join(""),x=n==="fragment"?`if(daylight)sum0=gl_FragColor;else{
vec4 lamps=gl_FragColor;

float power=mix(lampMix,sqrt(lampMix),smoothstep(.45,.85,max(lamps.r,lamps.g)));
float gain=dot(power*lamps.rgb-sum0.rgb,vec3(.3,.6,.1));
vec3 dusk=mix(max(sum0.rgb,power*lamps.rgb),lamps.rgb,power*smoothstep(-.04,.10,gain));
sum0=mix(lamps,vec4(dusk,sum0.a),dayMix);
}`:p.map(({name:P},_)=>`sum${_}+=share*${P};`).join(""),O=p.map(({name:P},_)=>`${P}=sum${_};`).join("");return`bool daylight;${o}${f.replace(jr,"void litMain()")}
void main(){
 ${b}
for(int rig=0;rig<2;rig++){
float share=rig==0?dayMix:${n==="fragment"?"lampMix":"1.-dayMix"};
if(share<=0.)continue;
daylight=rig==0;
  ${jd}
litMain();
  ${x}
}
 ${O}
}`}const ea=new Map;function ta(e,n,t,i){const f=n+t+!!i+e;let o=ea.get(f);return o===void 0&&ea.set(f,o=tp(e,n,t,i)),o}let yt=!1,Xt=!1;const oo=e=>/\bSNOW\b/.test(e.fragmentShader)||/\bSNOW\b/.test(e.vertexShader),np=`#define SNOW
uniform float snowCover;
`;function ip(e){const n=Xt&&oo(e),t=ta(e.vertexShader,"vertex",yt),i=ta(e.fragmentShader,"fragment",yt,n&&Ot&&/\bsnow[A-Z]/.test(e.fragmentShader)?Ot.snowLibrary:"");if(t===e.vertexShader&&i===e.fragmentShader)return;const f=n?np:"";e.vertexShader=f+t,e.fragmentShader=f+i,Object.assign(e.uniforms,Zd,n&&(Ot==null?void 0:Ot.snowUniforms))}const Jt=new Map,so=({target:e})=>{e.removeEventListener("dispose",so),Jt.delete(e)},na=new WeakSet;function rp(){let e=Jt.has(this);return!e&&!na.has(this)&&(e=vi.test(this.fragmentShader)||vi.test(this.vertexShader),e||na.add(this)),e&&!Jt.has(this)&&(Jt.set(this,oo(this)),this.addEventListener("dispose",so)),this.onBeforeCompile.toString()+(e&&yt?"dusk":"")+(Xt&&Jt.get(this)?"snow":"")}function Sp(){const e=ro(),n=Xd();if(!(yt===e&&Xt===n)){for(const[t,i]of Jt)(yt!==e||i)&&(t.needsUpdate=!0);yt=e,Xt=n}}const xp=()=>({dusk:yt,snow:Xt});function Tp(e,n){const t={dusk:yt,snow:Xt};({dusk:yt,snow:Xt}=e);try{n()}finally{({dusk:yt,snow:Xt}=t)}}const Ap=Jt;zt.prototype.onBeforeCompile=ip;zt.prototype.customProgramCacheKey=rp;const fo=!ka(),Hn=new wd({canvas:document.getElementById("city"),antialias:!1,depth:!fo,powerPreference:"default"});Hn.sceneSamples=fo?Math.min(4,Hn.capabilities.maxSamples):0;yd(Hn.getContext());ka()&&(Hn.outputColorSpace=Mi);export{oi as A,$d as B,op as C,ip as D,ro as E,pp as F,mp as G,hp as H,Hn as I,_p as J,Id as K,Ep as L,Mp as M,Sp as N,xp as O,vp as P,lp as Q,wt as S,de as U,Si as W,Os as _,Tp as a,Wd as b,up as c,eo as d,ka as e,no as f,sp as g,Ai as h,Ti as i,ja as j,bi as k,Ap as l,Fd as m,jt as n,dp as o,fp as p,gp as q,io as r,rt as s,Qr as t,wn as u,fi as v,zd as w,Kd as x,cp as y,Yd as z};
