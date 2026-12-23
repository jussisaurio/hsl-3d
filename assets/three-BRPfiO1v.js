import{U as It,c as Ka,N as Ot,S as qa,C as Qe,M as an,R as Ya,e as Ze,w as Ve,V as Et,l as Ri,F as $a,a as kr,W as bi,b as Dt,d as et,L as $t,H as Bt,D as Ft,B as St,f as gn,g as ke,p as Za,h as Ci,i as Qa,j as Ja,A as cn,O as ja,k as es,m as ts,n as ns,o as is,q as rs,r as as,s as ss,t as os,u as fs,v as us,x as ls,y as cs,z as ds,Z as ps,E as hs,G as ei,I as _s,J as Vn,K as Ct,P as bn,Q as ms,T as Zt,X as gs,Y as Ms,_ as Wr,$ as Es,a0 as Xr,a1 as vs,a2 as zr,a3 as Ss,a4 as Oe,a5 as xs,a6 as Ts,a7 as As,a8 as zt,a9 as vt,aa as Kr,ab as Rs,ac as jt,ad as Ln,ae as bs,af as rn,ag as hn,ah as sn,ai as Mn,aj as Vt,ak as En,al as qr,am as en,an as Pi,ao as Cs,ap as Ps,aq as Qt,ar as on,as as Ke,at as Us,au as kn,av as Ls,aw as Wn,ax as kt,ay as ws,az as Is,aA as Ds,aB as nn,aC as Yr,aD as $r,aE as Zr,aF as Dn,aG as Qr,aH as Jr,aI as Ns,aJ as ys,aK as Fs,aL as Os,aM as Bs,aN as Gs,aO as Hs,aP as Vs,aQ as Ui,aR as ks,aS as wn,aT as Ws,aU as Li,aV as wi,aW as Ii,aX as Xs,aY as Di,aZ as zs,a_ as oi,a$ as ti,b0 as jr,b1 as ea,b2 as ta,b3 as ni,b4 as na,b5 as Ks,b6 as qs,b7 as Ys,b8 as $s,b9 as ia,ba as Zs,bb as Qs,bc as Js,bd as Xn,be as zn,bf as Kn,bg as qn,bh as Ni,bi as yi,bj as Fi,bk as Oi,bl as Bi,bm as Gi,bn as Hi,bo as Vi,bp as ki,bq as ii,br as Wi,bs as Xi,bt as zi,bu as Ki,bv as qi,bw as Yi,bx as $i,by as Zi,bz as Qi,bA as Ji,bB as ji,bC as er,bD as tr,bE as nr,bF as ir,bG as rr,bH as ar,bI as sr,bJ as or,bK as fr,bL as ri,bM as ur,bN as ra,bO as lr,bP as aa,bQ as js,bR as eo,bS as cr,bT as gt,bU as to,bV as sa,bW as oa,bX as fa,bY as ua,bZ as la,b_ as ca,b$ as da,c0 as Yn,c1 as $n,c2 as fi,c3 as Nn,c4 as vn,c5 as no,c6 as io,c7 as ro,c8 as ao,c9 as so,ca as oo,cb as fo,cc as uo,cd as lo,ce as co}from"./core-C0Ud3q4D.js";var Gr,Hr;const po=((Hr=(Gr=globalThis.matchMedia)==null?void 0:Gr.call(globalThis,"(pointer: coarse) and (hover: none)"))==null?void 0:Hr.matches)===!0;function pa(e=navigator,n=po){return ha||n||e.hardwareConcurrency<=4||e.deviceMemory<=4}function ho(e){return/SwiftShader|llvmpipe|Microsoft Basic Render|Intel.*(?:UHD|HD Graphics|Iris)|AMD Radeon\(TM\) Graphics/i.test(e)}let ha=!1;function _o(e){const n=e.getExtension("WEBGL_debug_renderer_info");ha=!!n&&ho(e.getParameter(n.UNMASKED_RENDERER_WEBGL))}var Vr;const Ld=((Vr=globalThis.navigator)==null?void 0:Vr.vendor)==="Apple Computer, Inc.";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _a(){let e=null,n=!1,t=null,i=null;function f(o,l){i=e.requestAnimationFrame(f),t(o,l)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(f),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function mo(e){const n=new WeakMap;function t(h,P){const T=h.array,B=h.usage,D=T.byteLength,E=e.createBuffer();e.bindBuffer(P,E),e.bufferData(P,T,B),h.onUploadCallback();let M;if(T instanceof Float32Array)M=e.FLOAT;else if(typeof Float16Array<"u"&&T instanceof Float16Array)M=e.HALF_FLOAT;else if(T instanceof Uint16Array)h.isFloat16BufferAttribute?M=e.HALF_FLOAT:M=e.UNSIGNED_SHORT;else if(T instanceof Int16Array)M=e.SHORT;else if(T instanceof Uint32Array)M=e.UNSIGNED_INT;else if(T instanceof Int32Array)M=e.INT;else if(T instanceof Int8Array)M=e.BYTE;else if(T instanceof Uint8Array)M=e.UNSIGNED_BYTE;else if(T instanceof Uint8ClampedArray)M=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+T);return{buffer:E,type:M,bytesPerElement:T.BYTES_PER_ELEMENT,version:h.version,size:D}}function i(h,P,T){const B=P.array,D=P.updateRanges;if(e.bindBuffer(T,h),D.length===0)e.bufferSubData(T,0,B);else{D.sort((M,R)=>M.start-R.start);let E=0;for(let M=1;M<D.length;M++){const R=D[E],F=D[M];F.start<=R.start+R.count+1?R.count=Math.max(R.count,F.start+F.count-R.start):(++E,D[E]=F)}D.length=E+1;for(let M=0,R=D.length;M<R;M++){const F=D[M];e.bufferSubData(T,F.start*B.BYTES_PER_ELEMENT,B,F.start,F.count)}P.clearUpdateRanges()}P.onUploadCallback()}function f(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);const P=n.get(h);P&&(e.deleteBuffer(P.buffer),n.delete(h))}function l(h,P){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const B=n.get(h);(!B||B.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const T=n.get(h);if(T===void 0)n.set(h,t(h,P));else if(T.version<h.version){if(T.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(T.buffer,h,P),T.version=h.version}}return{get:f,remove:o,update:l}}var go=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mo=`#ifdef USE_ALPHAHASH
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
#endif`,Eo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,So=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,To=`#ifdef USE_AOMAP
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
#endif`,Ao=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ro=`#ifdef USE_BATCHING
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
#endif`,bo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Co=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Po=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uo="#error Unbundled Three material",Lo="#error Unbundled Three material",wo="#error Unbundled Three material",Io=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Do=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,No=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Oo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Go=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ho=`#define PI 3.141592653589793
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
} // validated`,Vo=`vec3 transformedNormal = objectNormal;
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
#endif`,ko=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wo=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xo="#error Unbundled Three material",zo="#error Unbundled Three material",Ko="gl_FragColor = linearToOutputTexel( gl_FragColor );",qo=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yo=`#ifdef USE_ENVMAP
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
#endif`,$o=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zo=`#ifdef USE_ENVMAP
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
#endif`,Qo=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jo=`#ifdef USE_ENVMAP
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
#endif`,jo=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rf="#error Unbundled Three material",af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sf="#error Unbundled Three material",of="#error Unbundled Three material",ff="#error Unbundled Three material",uf="#error Unbundled Three material",lf="#error Unbundled Three material",cf="#error Unbundled Three material",df="#error Unbundled Three material",pf="#error Unbundled Three material",hf="#error Unbundled Three material",_f="#error Unbundled Three material",mf="#error Unbundled Three material",gf="#error Unbundled Three material",Mf="#error Unbundled Three material",Ef="#error Unbundled Three material",vf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cf=`#if defined( USE_POINTS_UV )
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
#endif`,Pf="#error Unbundled Three material",Uf="#error Unbundled Three material",Lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wf=`#if defined( USE_MORPHCOLORS )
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
#endif`,If=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`#ifdef USE_MORPHTARGETS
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
#endif`,Nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf="#error Unbundled Three material",Ff="#error Unbundled Three material",Of="#error Unbundled Three material",Bf="#error Unbundled Three material",Gf="#error Unbundled Three material",Hf="#error Unbundled Three material",Vf="#error Unbundled Three material",kf="#error Unbundled Three material",Wf="#error Unbundled Three material",Xf="#error Unbundled Three material",zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$f=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qf="#error Unbundled Three material",Jf="#error Unbundled Three material",jf="#error Unbundled Three material",eu="#error Unbundled Three material",tu="#error Unbundled Three material",nu="#error Unbundled Three material",iu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ru=`#ifdef USE_SKINNING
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
#endif`,au=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,su=`#ifdef USE_SKINNING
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
#endif`,ou=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cu="#error Unbundled Three material",du="#error Unbundled Three material",pu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mu=`uniform sampler2D t2D;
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
}`,Eu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vu=`uniform float backgroundBlurriness;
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
}`,Su=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tu=`#include <common>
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
}`,Au=`#if DEPTH_PACKING == 3200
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
}`,Ru=`#define DISTANCE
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
}`,bu=`#define DISTANCE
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
}`,Cu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uu=`uniform float scale;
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
}`,Lu=`uniform vec3 diffuse;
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
}`,wu=`#include <common>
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
}`,Iu=`uniform vec3 diffuse;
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
}`,Du="#error Unbundled Three material",Nu="#error Unbundled Three material",yu="#error Unbundled Three material",Fu="#error Unbundled Three material",Ou="#error Unbundled Three material",Bu="#error Unbundled Three material",Gu="#error Unbundled Three material",Hu="#error Unbundled Three material",Vu="#error Unbundled Three material",ku="#error Unbundled Three material",Wu="#error Unbundled Three material",Xu="#error Unbundled Three material",zu=`uniform float size;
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
}`,Ku=`uniform vec3 diffuse;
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
}`,qu="#error Unbundled Three material",Yu="#error Unbundled Three material",$u=`uniform float rotation;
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
}`,Zu=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:go,alphahash_pars_fragment:Mo,alphamap_fragment:Eo,alphamap_pars_fragment:vo,alphatest_fragment:So,alphatest_pars_fragment:xo,aomap_fragment:To,aomap_pars_fragment:Ao,batching_pars_vertex:Ro,batching_vertex:bo,begin_vertex:Co,beginnormal_vertex:Po,bsdfs:Uo,iridescence_fragment:Lo,bumpmap_pars_fragment:wo,clipping_planes_fragment:Io,clipping_planes_pars_fragment:Do,clipping_planes_pars_vertex:No,clipping_planes_vertex:yo,color_fragment:Fo,color_pars_fragment:Oo,color_pars_vertex:Bo,color_vertex:Go,common:Ho,defaultnormal_vertex:Vo,displacementmap_pars_vertex:ko,displacementmap_vertex:Wo,emissivemap_fragment:Xo,emissivemap_pars_fragment:zo,colorspace_fragment:Ko,colorspace_pars_fragment:qo,envmap_fragment:Yo,envmap_common_pars_fragment:$o,envmap_pars_fragment:Zo,envmap_pars_vertex:Qo,envmap_physical_pars_fragment:uf,envmap_vertex:Jo,fog_vertex:jo,fog_pars_vertex:ef,fog_fragment:tf,fog_pars_fragment:nf,gradientmap_pars_fragment:rf,lightmap_pars_fragment:af,lights_lambert_fragment:sf,lights_lambert_pars_fragment:of,lights_pars_begin:ff,lights_toon_fragment:lf,lights_toon_pars_fragment:cf,lights_phong_fragment:df,lights_phong_pars_fragment:pf,lights_physical_fragment:hf,lights_physical_pars_fragment:_f,lights_fragment_begin:mf,lights_fragment_maps:gf,lights_fragment_end:Mf,lightprobes_pars_fragment:Ef,logdepthbuf_fragment:vf,logdepthbuf_pars_fragment:Sf,logdepthbuf_pars_vertex:xf,logdepthbuf_vertex:Tf,map_fragment:Af,map_pars_fragment:Rf,map_particle_fragment:bf,map_particle_pars_fragment:Cf,metalnessmap_fragment:Pf,metalnessmap_pars_fragment:Uf,morphinstance_vertex:Lf,morphcolor_vertex:wf,morphnormal_vertex:If,morphtarget_pars_vertex:Df,morphtarget_vertex:Nf,normal_fragment_begin:yf,normal_fragment_maps:Ff,normal_pars_fragment:Of,normal_pars_vertex:Bf,normal_vertex:Gf,normalmap_pars_fragment:Hf,clearcoat_normal_fragment_begin:Vf,clearcoat_normal_fragment_maps:kf,clearcoat_pars_fragment:Wf,iridescence_pars_fragment:Xf,opaque_fragment:zf,packing:Kf,premultiplied_alpha_fragment:qf,project_vertex:Yf,dithering_fragment:$f,dithering_pars_fragment:Zf,roughnessmap_fragment:Qf,roughnessmap_pars_fragment:Jf,shadowmap_pars_fragment:jf,shadowmap_pars_vertex:eu,shadowmap_vertex:tu,shadowmask_pars_fragment:nu,skinbase_vertex:iu,skinning_pars_vertex:ru,skinning_vertex:au,skinnormal_vertex:su,specularmap_fragment:ou,specularmap_pars_fragment:fu,tonemapping_fragment:uu,tonemapping_pars_fragment:lu,transmission_fragment:cu,transmission_pars_fragment:du,uv_pars_fragment:pu,uv_pars_vertex:hu,uv_vertex:_u,worldpos_vertex:mu,background_vert:gu,background_frag:Mu,backgroundCube_vert:Eu,backgroundCube_frag:vu,cube_vert:Su,cube_frag:xu,depth_vert:Tu,depth_frag:Au,distance_vert:Ru,distance_frag:bu,equirect_vert:Cu,equirect_frag:Pu,linedashed_vert:Uu,linedashed_frag:Lu,meshbasic_vert:wu,meshbasic_frag:Iu,meshlambert_vert:Du,meshlambert_frag:Nu,meshmatcap_vert:yu,meshmatcap_frag:Fu,meshnormal_vert:Ou,meshnormal_frag:Bu,meshphong_vert:Gu,meshphong_frag:Hu,meshphysical_vert:Vu,meshphysical_frag:ku,meshtoon_vert:Wu,meshtoon_frag:Xu,points_vert:zu,points_frag:Ku,shadow_vert:qu,shadow_frag:Yu,sprite_vert:$u,sprite_frag:Zu},de={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},wt={basic:{uniforms:gt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:gt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:gt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:gt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:gt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Qe(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:gt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:gt([de.points,de.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:gt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:gt([de.common,de.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:gt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:gt([de.sprite,de.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:gt([de.common,de.displacementmap,{referencePosition:{value:new ke},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:gt([de.lights,de.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};wt.physical={uniforms:gt([wt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};const Cn={r:0,b:0,g:0},Qu=new an,ma=new Oe;ma.set(-1,0,0,0,1,0,0,0,1);function Ju(e,n,t,i,f,o){const l=new Qe(0);let h=f===!0?0:1,P,T,B=null,D=0,E=null;function M(g){let w=g.isScene===!0?g.background:null;if(w&&w.isTexture){const v=g.backgroundBlurriness>0;w=n.get(w,v)}return w}function R(g){let w=!1;const v=M(g);v===null?c(l,h):v&&v.isColor&&(c(v,1),w=!0);const C=e.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(e.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function F(g,w){const v=M(w);v&&v.isCubeTexture?(T===void 0&&(T=new jt(new oi(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:ti(wt.backgroundCube.uniforms),vertexShader:wt.backgroundCube.vertexShader,fragmentShader:wt.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),T.geometry.deleteAttribute("normal"),T.geometry.deleteAttribute("uv"),T.onBeforeRender=function(C,S,s){this.matrixWorld.copyPosition(s.matrixWorld)},Object.defineProperty(T.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(T)),T.material.uniforms.envMap.value=v,T.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,T.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,T.material.uniforms.backgroundRotation.value.setFromMatrix4(Qu.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&T.material.uniforms.backgroundRotation.value.premultiply(ma),T.material.toneMapped=et.getTransfer(v.colorSpace)!==Ke,(B!==v||D!==v.version||E!==e.toneMapping)&&(T.material.needsUpdate=!0,B=v,D=v.version,E=e.toneMapping),T.layers.enableAll(),g.unshift(T,T.geometry,T.material,0,0,null)):v&&v.isTexture&&(P===void 0&&(P=new jt(new jr(2,2),new zt({name:"BackgroundMaterial",uniforms:ti(wt.background.uniforms),vertexShader:wt.background.vertexShader,fragmentShader:wt.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),P.geometry.deleteAttribute("normal"),Object.defineProperty(P.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(P)),P.material.uniforms.t2D.value=v,P.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,P.material.toneMapped=et.getTransfer(v.colorSpace)!==Ke,v.matrixAutoUpdate===!0&&v.updateMatrix(),P.material.uniforms.uvTransform.value.copy(v.matrix),(B!==v||D!==v.version||E!==e.toneMapping)&&(P.material.needsUpdate=!0,B=v,D=v.version,E=e.toneMapping),P.layers.enableAll(),g.unshift(P,P.geometry,P.material,0,0,null))}function c(g,w){g.getRGB(Cn,ea(e)),t.buffers.color.setClear(Cn.r,Cn.g,Cn.b,w,o)}function u(){T!==void 0&&(T.geometry.dispose(),T.material.dispose(),T=void 0),P!==void 0&&(P.geometry.dispose(),P.material.dispose(),P=void 0)}return{getClearColor:function(){return l},setClearColor:function(g,w=1){l.set(g),h=w,c(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(g){h=g,c(l,h)},render:R,addToRenderList:F,dispose:u}}function ju(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},f=E(null);let o=f,l=!1;function h(y,z,$,A,Q){let Y=!1;const V=D(y,A,$,z);o!==V&&(o=V,T(o.object)),Y=M(y,A,$,Q),Y&&R(y,A,$,Q),Q!==null&&n.update(Q,e.ELEMENT_ARRAY_BUFFER),(Y||l)&&(l=!1,v(y,z,$,A),Q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Q).buffer))}function P(){return e.createVertexArray()}function T(y){return e.bindVertexArray(y)}function B(y){return e.deleteVertexArray(y)}function D(y,z,$,A){const Q=A.wireframe===!0;let Y=i[z.id];Y===void 0&&(Y={},i[z.id]=Y);const V=y.isInstancedMesh===!0?y.id:0;let le=Y[V];le===void 0&&(le={},Y[V]=le);let K=le[$.id];K===void 0&&(K={},le[$.id]=K);let j=K[Q];return j===void 0&&(j=E(P()),K[Q]=j),j}function E(y){const z=[],$=[],A=[];for(let Q=0;Q<t;Q++)z[Q]=0,$[Q]=0,A[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:$,attributeDivisors:A,object:y,attributes:{},index:null}}function M(y,z,$,A){const Q=o.attributes,Y=z.attributes;let V=0;const le=$.getAttributes();for(const K in le)if(le[K].location>=0){const ie=Q[K];let Ae=Y[K];if(Ae===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(Ae=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(Ae=y.instanceColor)),ie===void 0||ie.attribute!==Ae||Ae&&ie.data!==Ae.data)return!0;V++}return o.attributesNum!==V||o.index!==A}function R(y,z,$,A){const Q={},Y=z.attributes;let V=0;const le=$.getAttributes();for(const K in le)if(le[K].location>=0){let ie=Y[K];ie===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor));const Ae={};Ae.attribute=ie,ie&&ie.data&&(Ae.data=ie.data),Q[K]=Ae,V++}o.attributes=Q,o.attributesNum=V,o.index=A}function F(){const y=o.newAttributes;for(let z=0,$=y.length;z<$;z++)y[z]=0}function c(y){u(y,0)}function u(y,z){const $=o.newAttributes,A=o.enabledAttributes,Q=o.attributeDivisors;$[y]=1,A[y]===0&&(e.enableVertexAttribArray(y),A[y]=1),Q[y]!==z&&(e.vertexAttribDivisor(y,z),Q[y]=z)}function g(){const y=o.newAttributes,z=o.enabledAttributes;for(let $=0,A=z.length;$<A;$++)z[$]!==y[$]&&(e.disableVertexAttribArray($),z[$]=0)}function w(y,z,$,A,Q,Y,V){V===!0?e.vertexAttribIPointer(y,z,$,Q,Y):e.vertexAttribPointer(y,z,$,A,Q,Y)}function v(y,z,$,A){F();const Q=A.attributes,Y=$.getAttributes(),V=z.defaultAttributeValues;for(const le in Y){const K=Y[le];if(K.location>=0){let j=Q[le];if(j===void 0&&(le==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),le==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),j!==void 0){const ie=j.normalized,Ae=j.itemSize,De=n.get(j);if(De===void 0)continue;const W=De.buffer,he=De.type,Ee=De.bytesPerElement,Re=he===e.INT||he===e.UNSIGNED_INT||j.gpuType===ia;if(j.isInterleavedBufferAttribute){const _e=j.data,Ie=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,_t=j.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let be=0;be<K.locationSize;be++)u(K.location+be,_e.meshPerAttribute);y.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let be=0;be<K.locationSize;be++)c(K.location+be);e.bindBuffer(e.ARRAY_BUFFER,W);for(let be=0;be<K.locationSize;be++)w(K.location+be,Ae/K.locationSize,he,ie,Ie*Ee,(_t+Ae/K.locationSize*be)*Ee,Re)}else{if(j.isInstancedBufferAttribute){for(let _e=0;_e<K.locationSize;_e++)u(K.location+_e,j.meshPerAttribute);y.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _e=0;_e<K.locationSize;_e++)c(K.location+_e);e.bindBuffer(e.ARRAY_BUFFER,W);for(let _e=0;_e<K.locationSize;_e++)w(K.location+_e,Ae/K.locationSize,he,ie,Ae*Ee,Ae/K.locationSize*_e*Ee,Re)}}else if(V!==void 0){const ie=V[le];if(ie!==void 0)switch(ie.length){case 2:e.vertexAttrib2fv(K.location,ie);break;case 3:e.vertexAttrib3fv(K.location,ie);break;case 4:e.vertexAttrib4fv(K.location,ie);break;default:e.vertexAttrib1fv(K.location,ie)}}}}g()}function C(){q();for(const y in i){const z=i[y];for(const $ in z){const A=z[$];for(const Q in A){const Y=A[Q];for(const V in Y)B(Y[V].object),delete Y[V];delete A[Q]}}delete i[y]}}function S(y){if(i[y.id]===void 0)return;const z=i[y.id];for(const $ in z){const A=z[$];for(const Q in A){const Y=A[Q];for(const V in Y)B(Y[V].object),delete Y[V];delete A[Q]}}delete i[y.id]}function s(y){for(const z in i){const $=i[z];for(const A in $){const Q=$[A];if(Q[y.id]===void 0)continue;const Y=Q[y.id];for(const V in Y)B(Y[V].object),delete Y[V];delete Q[y.id]}}}function p(y){for(const z in i){const $=i[z],A=y.isInstancedMesh===!0?y.id:0,Q=$[A];if(Q!==void 0){for(const Y in Q){const V=Q[Y];for(const le in V)B(V[le].object),delete V[le];delete Q[Y]}delete $[A],Object.keys($).length===0&&delete i[z]}}}function q(){I(),l=!0,o!==f&&(o=f,T(o.object))}function I(){f.geometry=null,f.program=null,f.wireframe=!1}return{setup:h,reset:q,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfObject:p,releaseStatesOfProgram:s,initAttributes:F,enableAttribute:c,disableUnusedAttributes:g}}function el(e,n,t){let i;function f(P){i=P}function o(P,T){e.drawArrays(i,P,T),t.update(T,i,1)}function l(P,T,B){B!==0&&(e.drawArraysInstanced(i,P,T,B),t.update(T,i,B))}function h(P,T,B){if(B===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,P,0,T,0,B);let E=0;for(let M=0;M<B;M++)E+=T[M];t.update(E,i,1)}this.setMode=f,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function tl(e,n,t,i){let f;function o(){if(f!==void 0)return f;if(n.has("EXT_texture_filter_anisotropic")===!0){const s=n.get("EXT_texture_filter_anisotropic");f=e.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else f=0;return f}function l(s){return!(s!==kt&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(s){const p=s===Bt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(s!==It&&s!==Vt&&!p&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function P(s){if(s==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";s="mediump"}return s==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let T=t.precision!==void 0?t.precision:"highp";const B=P(T);B!==T&&(Ve("WebGLRenderer:",T,"not supported, using",B,"instead."),T=B);const D=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),E=t.logarithmicDepthBuffer===!0&&D===!1;t.reversedDepthBuffer===!0&&D===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&D===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),F=e.getParameter(e.MAX_TEXTURE_SIZE),c=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:P,textureFormatReadable:l,textureTypeReadable:h,precision:T,logarithmicDepthBuffer:E,reversedDepthBuffer:D,maxTextures:M,maxVertexTextures:R,maxTextureSize:F,maxCubemapSize:c,maxAttributes:u,maxVertexUniforms:g,maxVaryings:w,maxFragmentUniforms:v,maxSamples:C,samples:S}}function nl(e){const n=this;let t=null,i=0,f=!1,o=!1;const l=new xs,h=new Oe,P={value:null,needsUpdate:!1};this.uniform=P,this.numPlanes=0,this.numIntersection=0,this.init=function(D,E){const M=D.length!==0||E||i!==0||f;return f=E,i=D.length,M},this.beginShadows=function(){o=!0,B(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(D,E){t=B(D,E,0)},this.setState=function(D,E,M){const R=D.clippingPlanes,F=D.clipIntersection,c=D.clipShadows,u=e.get(D);if(!f||R===null||R.length===0||o&&!c)o?B(null):T();else{const g=o?0:i,w=g*4;let v=u.clippingState||null;P.value=v,v=B(R,E,w,M);for(let C=0;C!==w;++C)v[C]=t[C];u.clippingState=v,this.numIntersection=F?this.numPlanes:0,this.numPlanes+=g}};function T(){P.value!==t&&(P.value=t,P.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function B(D,E,M,R){const F=D!==null?D.length:0;let c=null;if(F!==0){if(c=P.value,R!==!0||c===null){const u=M+F*4,g=E.matrixWorldInverse;h.getNormalMatrix(g),(c===null||c.length<u)&&(c=new Float32Array(u));for(let w=0,v=M;w!==F;++w,v+=4)l.copy(D[w]).applyMatrix4(g,h),l.normal.toArray(c,v),c[v+3]=l.constant}P.value=c,P.needsUpdate=!0}return n.numPlanes=F,n.numIntersection=0,c}}class ui extends Dt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},f=[i,i,i,i,i,i];this.texture=new ta(f),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},f=new oi(5,5,5),o=new zt({name:"CubemapFromEquirect",uniforms:ti(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:St,blending:rn});o.uniforms.tEquirect.value=t;const l=new jt(f,o),h=t.minFilter;return t.minFilter===$t&&(t.minFilter=Ct),new ni(1,10,this).update(n,l),t.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(n,t=!0,i=!0,f=!0){const o=n.getRenderTarget();for(let l=0;l<6;l++)n.setRenderTarget(this,l),n.clear(t,i,f);n.setRenderTarget(o)}}const dr=256,il=3,rl=20,ga=256,Ma=16,al=3,sl=new ke,ol=new Qe;class yn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ni(1,10,null),this._boxMesh=new jt(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,f=100,o={}){const{size:l=256,position:h=sl}=o,P=this._renderer;this._setSize(l);const T=this._allocateTarget(),B=this._getSourceTarget(!0);t>0&&(B.texture.mipmapsAutoUpdate=!1);const D=P.autoClear,E=P.autoClearColor,M=P.autoClearDepth,R=P.autoClearStencil,F=n.background;P.autoClear=!0,P.autoClearColor=!0,P.autoClearDepth=!0,P.autoClearStencil=!0,F===null&&(n.background=P.getClearColor(ol));const c=new ni(i,f,B);return c.position.copy(h),c.update(P,n),P.autoClear=D,P.autoClearColor=E,P.autoClearDepth=M,P.autoClearStencil=R,n.background=F,t>0&&(B.texture.mipmapsAutoUpdate=!0,this._blur(T,t)),this._applyPMREM(T),T}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_r(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(dr,no(n))}_fromTexture(n,t){n.mapping===Nn||n.mapping===vn?this._setSize(n.image.length===0?dr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=pr(n,!1,!1),i=Math.log2(n)-il;for(let f=0;f<=i;f++)t.texture.mipmaps.push({width:n>>f,height:n>>f});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pr(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const f=this._boxMesh,o=this._cubeCamera;f.material=i,o.renderTarget=n,o.activeMipmapLevel=t;const l=n.width>>t;n.viewport.set(0,0,l,l),o.update(this._renderer,f),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===Nn||n.mapping===vn?(this._cubemapMaterial===null&&(this._cubemapMaterial=_r()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hr()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=fl(),this._integrationMaterial=ul());const t=this._cubeSize,i=n.texture.mipmaps.length-1,f=this._ggxMaterial.uniforms;f.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Ma);for(let l=0;l<=i;l++){const h=yn.lodToRoughness(l,i);if(l>i-al)o.roughness.value=h,this._renderCube(n,l,this._integrationMaterial);else{const P=h>0?Math.log2(t)+.5*Math.log2(6/(ga*Math.pow(h,4)))+.5:0;f.roughness.value=h,f.lodBias.value=P,this._renderCube(n,l,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=ll());const i=this._blurMaterial,f=i.uniforms,o=this._sourceTarget;f.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,f.envMap.value=o.texture,this._renderCube(n,0,i),f.envMap.value=n.texture,this._renderCube(o,0,i)}}function pr(e,n,t){return new ui(e,{minFilter:$t,generateMipmaps:n,type:Bt,colorSpace:fi,depthBuffer:t})}function Tn(e,n,t){return new zt({name:e,uniforms:n,vertexShader:we.cube_vert,fragmentShader:t,side:St,blending:rn,depthTest:!1,depthWrite:!1})}function fl(){return Tn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ga}u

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
	`)}function ul(){return Tn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ma}},`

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
	`)}function ll(){return Tn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rl}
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
	`)}function hr(){return Tn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _r(){return Tn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cl(e){let n=new WeakMap,t=new WeakMap,i=null;function f(E,M=!1){return E==null?null:M?l(E):o(E)}function o(E){if(E&&E.isTexture){const M=E.mapping;if(M===Yn||M===$n)if(n.has(E)){const R=n.get(E).texture;return h(R,E.mapping)}else{const R=E.image;if(R&&R.height>0){const F=new ui(R.height);return F.fromEquirectangularTexture(e,E),n.set(E,F),E.addEventListener("dispose",T),h(F.texture,E.mapping)}else return null}}return E}function l(E){if(E&&E.isTexture&&E.isPMREMTexture!==!0){const M=E.mapping,R=M===Yn||M===$n,F=M===Nn||M===vn;if(R||F){let c=t.get(E);const u=c!==void 0?c.texture.pmremVersion:0;if(E.isRenderTargetTexture&&E.pmremVersion!==u)return i===null&&(i=new yn(e)),c=R?i.fromEquirectangular(E,c):i.fromCubemap(E,c),c.texture.pmremVersion=E.pmremVersion,t.set(E,c),c.texture;if(c!==void 0)return c.texture;{const g=E.image;return R&&g&&g.height>0||F&&g&&P(g)?(i===null&&(i=new yn(e)),c=R?i.fromEquirectangular(E):i.fromCubemap(E),c.texture.pmremVersion=E.pmremVersion,t.set(E,c),E.addEventListener("dispose",B),c.texture):null}}}return E}function h(E,M){return M===Yn?E.mapping=Nn:M===$n&&(E.mapping=vn),E}function P(E){let M=0;const R=6;for(let F=0;F<R;F++)E[F]!==void 0&&M++;return M===R}function T(E){const M=E.target;M.removeEventListener("dispose",T);const R=n.get(M);R!==void 0&&(n.delete(M),R.dispose())}function B(E){const M=E.target;M.removeEventListener("dispose",B);const R=t.get(M);R!==void 0&&(t.delete(M),R.dispose())}function D(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:f,dispose:D}}function dl(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const f=e.getExtension(i);return n[i]=f,f}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const f=t(i);return f===null&&Ds("WebGLRenderer: "+i+" extension not supported."),f}}}function pl(e,n,t,i){const f={},o=new WeakMap,l=new FinalizationRegistry(R=>delete f[R]);function h(R){P(R.target)}function P(R){R.index!==null&&n.remove(R.index);for(const c in R.attributes)n.remove(R.attributes[c]);R.removeEventListener("dispose",h),delete f[R.id],l.unregister(R);const F=o.get(R);F&&(n.remove(F),o.delete(R)),i.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,t.memory.geometries--}function T(R,F){return f[F.id]!==void 0||(F.addEventListener("dispose",h),f[F.id]=new WeakRef(F),l.register(F,F.id,F),t.memory.geometries++),F}function B(R){const F=R.attributes;for(const c in F)n.update(F[c],e.ARRAY_BUFFER)}function D(R){const F=R.index,c=R.attributes.position;let u=0;if(c===void 0)return;const g=F!==null?F.array.length:c.array.length/3-1,w=c.count>=65535?js:eo,v=new w(Math.ceil(g/3)*6,1),C=v.array;if(F!==null){const s=F.array;u=F.version;for(let p=0,q=0;p<g;p+=3){const I=s[p+0],y=s[p+1],z=s[p+2];C[q++]=I,C[q++]=y,C[q++]=y,C[q++]=z,C[q++]=z,C[q++]=I}}else{u=c.version;for(let s=0,p=0;s<g;s+=3){const q=s+0,I=s+1,y=s+2;C[p++]=q,C[p++]=I,C[p++]=I,C[p++]=y,C[p++]=y,C[p++]=q}}v.version=u;const S=o.get(R);S&&n.remove(S),o.set(R,v)}function E(R){const F=o.get(R);if(F){const c=R.index;c!==null&&F.version<c.version&&D(R)}else D(R);return o.get(R)}function M(){for(const R in f){const F=f[R].deref();F!==void 0&&P(F)}}return{get:T,update:B,getWireframeAttribute:E,dispose:M}}function hl(e,n,t){let i;function f(D){i=D}let o,l;function h(D){o=D.type,l=D.bytesPerElement}function P(D,E){e.drawElements(i,E,o,D*l),t.update(E,i,1)}function T(D,E,M){M!==0&&(e.drawElementsInstanced(i,E,o,D*l,M),t.update(E,i,M))}function B(D,E,M){if(M===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,E,0,o,D,0,M);let F=0;for(let c=0;c<M;c++)F+=E[c];t.update(F,i,1)}this.setMode=f,this.setIndex=h,this.render=P,this.renderInstances=T,this.renderMultiDraw=B}function _l(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,l,h){switch(t.calls++,l){case e.TRIANGLES:t.triangles+=h*(o/3);break;case e.LINES:t.lines+=h*(o/2);break;case e.LINE_STRIP:t.lines+=h*(o-1);break;case e.LINE_LOOP:t.lines+=h*o;break;case e.POINTS:t.points+=h*o;break;default:Ze("WebGLInfo: Unknown draw mode:",l);break}}function f(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:f,update:i}}function ml(e,n,t){const i=new WeakMap,f=new Et;function o(l,h,P){const T=l.morphTargetInfluences,B=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,D=B!==void 0?B.length:0;let E=i.get(h);if(E===void 0||E.count!==D){let q=function(){s.dispose(),i.delete(h),h.removeEventListener("dispose",q)};E!==void 0&&E.texture.dispose();const M=h.morphAttributes.position!==void 0,R=h.morphAttributes.normal!==void 0,F=h.morphAttributes.color!==void 0,c=h.morphAttributes.position||[],u=h.morphAttributes.normal||[],g=h.morphAttributes.color||[];let w=0;M===!0&&(w=1),R===!0&&(w=2),F===!0&&(w=3);let v=h.attributes.position.count*w,C=1;v>n.maxTextureSize&&(C=Math.ceil(v/n.maxTextureSize),v=n.maxTextureSize);const S=new Float32Array(v*C*4*D),s=new ra(S,v,C,D);s.type=Vt,s.needsUpdate=!0;const p=w*4;for(let I=0;I<D;I++){const y=c[I],z=u[I],$=g[I],A=v*C*4*I;for(let Q=0;Q<y.count;Q++){const Y=Q*p;M===!0&&(f.fromBufferAttribute(y,Q),S[A+Y+0]=f.x,S[A+Y+1]=f.y,S[A+Y+2]=f.z,S[A+Y+3]=0),R===!0&&(f.fromBufferAttribute(z,Q),S[A+Y+4]=f.x,S[A+Y+5]=f.y,S[A+Y+6]=f.z,S[A+Y+7]=0),F===!0&&(f.fromBufferAttribute($,Q),S[A+Y+8]=f.x,S[A+Y+9]=f.y,S[A+Y+10]=f.z,S[A+Y+11]=$.itemSize===4?f.w:1)}}E={count:D,texture:s,size:new vt(v,C)},i.set(h,E),h.addEventListener("dispose",q)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)P.getUniforms().setValue(e,"morphTexture",l.morphTexture,t);else{let M=0;for(let F=0;F<T.length;F++)M+=T[F];const R=h.morphTargetsRelative?1:1-M;P.getUniforms().setValue(e,"morphTargetBaseInfluence",R),P.getUniforms().setValue(e,"morphTargetInfluences",T)}P.getUniforms().setValue(e,"morphTargetsTexture",E.texture,t),P.getUniforms().setValue(e,"morphTargetsTextureSize",E.size)}return{update:o}}function gl(e,n,t,i,f){let o=new WeakMap;function l(T){const B=f.render.frame,D=T.geometry,E=n.get(T,D);if(o.get(E)!==B&&(n.update(E),o.set(E,B)),T.isInstancedMesh&&(T.hasEventListener("dispose",P)===!1&&T.addEventListener("dispose",P),o.get(T)!==B&&(t.update(T.instanceMatrix,e.ARRAY_BUFFER),T.instanceColor!==null&&t.update(T.instanceColor,e.ARRAY_BUFFER),o.set(T,B))),T.isSkinnedMesh){const M=T.skeleton;o.get(M)!==B&&(M.update(),o.set(M,B))}return E}function h(){o=new WeakMap}function P(T){const B=T.target;B.removeEventListener("dispose",P),i.releaseStatesOfObject(B),t.remove(B.instanceMatrix),B.instanceColor!==null&&t.remove(B.instanceColor)}return{update:l,dispose:h}}const Ml={[da]:"LINEAR_TONE_MAPPING",[ca]:"REINHARD_TONE_MAPPING",[la]:"CINEON_TONE_MAPPING",[ua]:"ACES_FILMIC_TONE_MAPPING",[fa]:"AGX_TONE_MAPPING",[oa]:"NEUTRAL_TONE_MAPPING",[sa]:"CUSTOM_TONE_MAPPING"};function El(e,n,t,i,f,o){const l=new Dt(n,t,{type:e,depthBuffer:f,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,P=null,T=null;const B=new Kr;B.setAttribute("position",new Pi([-1,3,0,-1,-1,0,3,-1,0],3)),B.setAttribute("uv",new Pi([0,2,0,0,2,0],2));const D=new Cs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),E=new jt(B,D),M=new Ps(-1,1,1,-1,0,1);let R=null,F=null,c=!1,u,g=null,w=[],v=!1;this.setSize=function(C,S){l.setSize(C,S),h!==null&&h.setSize(C,S),P!==null&&P.setSize(C,S);for(let s=0;s<w.length;s++){const p=w[s];p.setSize&&p.setSize(C,S)}},this.setEffects=function(C){w=C,v=w.length>0&&w[0].isRenderPass===!0;const S=l.width,s=l.height;w.length>0&&h===null&&(h=new Dt(S,s,{type:Bt,depthBuffer:!1,stencilBuffer:!1}),P=new Dt(S,s,{type:Bt,depthBuffer:!1,stencilBuffer:!1}));const p=f===!0&&w.some(q=>q.needsDepthTexture===!0);p!==(l.depthTexture!==null)&&(p===!0&&T===null&&(T=new Mn(S,s),o===!0&&(T.format=Qt,T.type=on)),l.dispose(),l.depthTexture=p?T:null,l.resolveDepthBuffer=p,l.storeMultisampledDepthBuffer=p);for(let q=0;q<w.length;q++){const I=w[q];I.setSize&&I.setSize(S,s),p&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(T)}},this.begin=function(C,S){if(c||C.toneMapping===Ot&&w.length===0)return!1;if(g=S,S!==null){const s=S.width,p=S.height;(l.width!==s||l.height!==p)&&this.setSize(s,p)}return v===!1&&C.setRenderTarget(l),u=C.toneMapping,C.toneMapping=Ot,!0},this.hasRenderPass=function(){return v},this.end=function(C,S){C.toneMapping=u,c=!0;let s=l,p=h;for(let q=0;q<w.length;q++){const I=w[q];I.enabled!==!1&&(I.render(C,p,s,S),I.needsSwap!==!1&&(s=p,p=p===h?P:h))}if(R!==C.outputColorSpace||F!==C.toneMapping){R=C.outputColorSpace,F=C.toneMapping,D.defines={},et.getTransfer(R)===Ke&&(D.defines.SRGB_TRANSFER="");const q=Ml[F];q&&(D.defines[q]=""),D.needsUpdate=!0}D.uniforms.tDiffuse.value=s.texture,C.setRenderTarget(g),C.render(E,M),g=null,c=!1},this.isCompositing=function(){return c},this.dispose=function(){l.dispose(),h!==null&&h.dispose(),P!==null&&P.dispose(),B.dispose(),D.dispose()}}const Ea=new fo,va=new Mn(1,1),Sa=new qr(1),xa=new ra,Ta=new oo,Aa=new ta,mr=[],gr=[],Mr=new Float32Array(16),Er=new Float32Array(9),vr=new Float32Array(4);function un(e,n,t){const i=e[0];if(i<=0||i>0)return e;const f=n*t;let o=mr[f];if(o===void 0&&(o=new Float32Array(f),mr[f]=o),n!==0){i.toArray(o,0);for(let l=1,h=0;l!==n;++l)h+=t,e[l].toArray(o,h)}return o}function rt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function at(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function On(e,n){let t=gr[n];t===void 0&&(t=new Int32Array(n),gr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function vl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Sl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2fv(this.addr,n),at(t,n)}}function xl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(rt(t,n))return;e.uniform3fv(this.addr,n),at(t,n)}}function Tl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4fv(this.addr,n),at(t,n)}}function Al(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),at(t,n)}else{if(rt(t,i))return;vr.set(i),e.uniformMatrix2fv(this.addr,!1,vr),at(t,i)}}function Rl(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),at(t,n)}else{if(rt(t,i))return;Er.set(i),e.uniformMatrix3fv(this.addr,!1,Er),at(t,i)}}function bl(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),at(t,n)}else{if(rt(t,i))return;Mr.set(i),e.uniformMatrix4fv(this.addr,!1,Mr),at(t,i)}}function Cl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Pl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2iv(this.addr,n),at(t,n)}}function Ul(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(rt(t,n))return;e.uniform3iv(this.addr,n),at(t,n)}}function Ll(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4iv(this.addr,n),at(t,n)}}function wl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Il(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2uiv(this.addr,n),at(t,n)}}function Dl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(rt(t,n))return;e.uniform3uiv(this.addr,n),at(t,n)}}function Nl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4uiv(this.addr,n),at(t,n)}}function Bn(e){return e.version===0&&(e.compareFunction=zr,e.needsUpdate=!0),e}function yl(e,n,t){const i=this.cache,f=t.allocateTextureUnit();i[0]!==f&&(e.uniform1i(this.addr,f),i[0]=f);let o;this.type===e.SAMPLER_2D_SHADOW?o=Bn(va):o=Ea,t.setTexture2D(n||o,f)}function Fl(e,n,t){const i=this.cache,f=t.allocateTextureUnit();i[0]!==f&&(e.uniform1i(this.addr,f),i[0]=f),t.setTexture3D(n||Ta,f)}function Ol(e,n,t){const i=this.cache,f=t.allocateTextureUnit();i[0]!==f&&(e.uniform1i(this.addr,f),i[0]=f);let o;this.type===e.SAMPLER_CUBE_SHADOW?o=Bn(Sa):o=Aa,t.setTextureCube(n||o,f)}function Bl(e,n,t){const i=this.cache,f=t.allocateTextureUnit();i[0]!==f&&(e.uniform1i(this.addr,f),i[0]=f),t.setTexture2DArray(n||xa,f)}function Gl(e){switch(e){case 5126:return vl;case 35664:return Sl;case 35665:return xl;case 35666:return Tl;case 35674:return Al;case 35675:return Rl;case 35676:return bl;case 5124:case 35670:return Cl;case 35667:case 35671:return Pl;case 35668:case 35672:return Ul;case 35669:case 35673:return Ll;case 5125:return wl;case 36294:return Il;case 36295:return Dl;case 36296:return Nl;case 35678:case 36198:case 36298:case 36306:case 35682:return yl;case 35679:case 36299:case 36307:return Fl;case 35680:case 36300:case 36308:case 36293:return Ol;case 36289:case 36303:case 36311:case 36292:return Bl}}function Hl(e,n){e.uniform1fv(this.addr,n)}function Vl(e,n){const t=un(n,this.size,2);e.uniform2fv(this.addr,t)}function kl(e,n){const t=un(n,this.size,3);e.uniform3fv(this.addr,t)}function Wl(e,n){const t=un(n,this.size,4);e.uniform4fv(this.addr,t)}function Xl(e,n){const t=un(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function zl(e,n){const t=un(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Kl(e,n){const t=un(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function ql(e,n){e.uniform1iv(this.addr,n)}function Yl(e,n){e.uniform2iv(this.addr,n)}function $l(e,n){e.uniform3iv(this.addr,n)}function Zl(e,n){e.uniform4iv(this.addr,n)}function Ql(e,n){e.uniform1uiv(this.addr,n)}function Jl(e,n){e.uniform2uiv(this.addr,n)}function jl(e,n){e.uniform3uiv(this.addr,n)}function ec(e,n){e.uniform4uiv(this.addr,n)}function tc(e,n,t){const i=this.cache,f=n.length,o=On(t,f);rt(i,o)||(e.uniform1iv(this.addr,o),at(i,o));let l;this.type===e.SAMPLER_2D_SHADOW?l=Bn(va):l=Ea;for(let h=0;h!==f;++h)t.setTexture2D(n[h]||l,o[h])}function nc(e,n,t){const i=this.cache,f=n.length,o=On(t,f);rt(i,o)||(e.uniform1iv(this.addr,o),at(i,o));for(let l=0;l!==f;++l)t.setTexture3D(n[l]||Ta,o[l])}function ic(e,n,t){const i=this.cache,f=n.length,o=On(t,f);rt(i,o)||(e.uniform1iv(this.addr,o),at(i,o));let l;this.type===e.SAMPLER_CUBE_SHADOW?l=Bn(Sa):l=Aa;for(let h=0;h!==f;++h)t.setTextureCube(n[h]||l,o[h])}function rc(e,n,t){const i=this.cache,f=n.length,o=On(t,f);rt(i,o)||(e.uniform1iv(this.addr,o),at(i,o));for(let l=0;l!==f;++l)t.setTexture2DArray(n[l]||xa,o[l])}function ac(e){switch(e){case 5126:return Hl;case 35664:return Vl;case 35665:return kl;case 35666:return Wl;case 35674:return Xl;case 35675:return zl;case 35676:return Kl;case 5124:case 35670:return ql;case 35667:case 35671:return Yl;case 35668:case 35672:return $l;case 35669:case 35673:return Zl;case 5125:return Ql;case 36294:return Jl;case 36295:return jl;case 36296:return ec;case 35678:case 36198:case 36298:case 36306:case 35682:return tc;case 35679:case 36299:case 36307:return nc;case 35680:case 36300:case 36308:case 36293:return ic;case 36289:case 36303:case 36311:case 36292:return rc}}class sc{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gl(t.type)}}class oc{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ac(t.type)}}class fc{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const f=this.seq;for(let o=0,l=f.length;o!==l;++o){const h=f[o];h.setValue(n,t[h.id],i)}}}const Zn=/(\w+)(\])?(\[|\.)?/g;function Sr(e,n){e.seq.push(n),e.map[n.id]=n}function uc(e,n,t){const i=e.name,f=i.length;for(Zn.lastIndex=0;;){const o=Zn.exec(i),l=Zn.lastIndex;let h=o[1];const P=o[2]==="]",T=o[3];if(P&&(h=h|0),T===void 0||T==="["&&l+2===f){Sr(t,T===void 0?new sc(h,e,n):new oc(h,e,n));break}else{let D=t.map[h];D===void 0&&(D=new fc(h),Sr(t,D)),t=D}}}class In{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let l=0;l<i;++l){const h=n.getActiveUniform(t,l),P=n.getUniformLocation(t,h.name);uc(h,P,this)}const f=[],o=[];for(const l of this.seq)l.type===n.SAMPLER_2D_SHADOW||l.type===n.SAMPLER_CUBE_SHADOW||l.type===n.SAMPLER_2D_ARRAY_SHADOW?f.push(l):o.push(l);f.length>0&&(this.seq=f.concat(o))}setValue(n,t,i,f){const o=this.map[t];o!==void 0&&o.setValue(n,i,f)}setOptional(n,t,i){const f=t[i];f!==void 0&&this.setValue(n,i,f)}static upload(n,t,i,f){for(let o=0,l=t.length;o!==l;++o){const h=t[o],P=i[h.id];P.needsUpdate!==!1&&h.setValue(n,P.value,f)}}static seqWithValue(n,t){const i=[];for(let f=0,o=n.length;f!==o;++f){const l=n[f];l.id in t&&i.push(l)}return i}}function xr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const lc=37297;let cc=0;function dc(e,n){const t=e.split(`
`),i=[],f=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let l=f;l<o;l++){const h=l+1;i.push(`${h===n?">":" "} ${h}: ${t[l]}`)}return i.join(`
`)}const Tr=new Oe;function pc(e){et._getMatrix(Tr,et.workingColorSpace,e);const n=`mat3( ${Tr.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(e)){case aa:return[n,"LinearTransferOETF"];case Ke:return[n,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Ar(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),o=(e.getShaderInfoLog(n)||"").trim();if(i&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const h=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+dc(e.getShaderSource(n),h)}else return o}function hc(e,n){const t=pc(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const _c={[da]:"Linear",[ca]:"Reinhard",[la]:"Cineon",[ua]:"ACESFilmic",[fa]:"AgX",[oa]:"Neutral",[sa]:"Custom"};function mc(e,n){const t=_c[n];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Pn=new ke;function gc(){et.getLuminanceCoefficients(Pn);const e=Pn.x.toFixed(4),n=Pn.y.toFixed(4),t=Pn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mc(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_n).join(`
`)}function Ec(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function vc(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let f=0;f<i;f++){const o=e.getActiveAttrib(n,f),l=o.name;let h=1;o.type===e.FLOAT_MAT2&&(h=2),o.type===e.FLOAT_MAT3&&(h=3),o.type===e.FLOAT_MAT4&&(h=4),t[l]={type:o.type,location:e.getAttribLocation(n,l),locationSize:h}}return t}function _n(e){return e!==""}function Rr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function br(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Sc=/^[ \t]*#include +<([\w\d./]+)>/gm;function ai(e){return e.replace(Sc,xc)}function xc(e,n){const t=we[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return ai(t)}const Tc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cr(e){return e.replace(Tc,Ac)}function Ac(e,n,t,i){let f="";for(let o=parseInt(n);o<parseInt(t);o++)f+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return f}function Pr(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const Rc={[Ln]:"SHADOWMAP_TYPE_PCF",[hn]:"SHADOWMAP_TYPE_VSM"};function bc(e){return Rc[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Cc={[vn]:"ENVMAP_MODE_REFRACTION"};function Pc(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Cc[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Uc={[so]:"ENVMAP_BLENDING_MULTIPLY",[ao]:"ENVMAP_BLENDING_MIX",[ro]:"ENVMAP_BLENDING_ADD"};function Lc(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Uc[e.combine]||"ENVMAP_BLENDING_NONE"}function wc(e,n,t,i){const f=e.getContext(),o=t.defines;let l=t.vertexShader,h=t.fragmentShader;const P=bc(t),T=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",B=Pc(t),D=Lc(t),E=Mc(t),M=Ec(o),R=f.createProgram();let F,c,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(F=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(_n).join(`
`),F.length>0&&(F+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(_n).join(`
`),c.length>0&&(c+=`
`)):(F=[Pr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+B:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+P:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_n).join(`
`),c=[Pr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+T:"",t.envMap?"#define "+B:"",t.envMap?"#define "+D:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+P:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ot?"#define TONE_MAPPING":"",t.toneMapping!==Ot?we.tonemapping_pars_fragment:"",t.toneMapping!==Ot?mc("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,hc("linearToOutputTexel",t.outputColorSpace),gc(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_n).join(`
`)),l=ai(l),l=Rr(l,t),l=br(l,t),h=ai(h),h=Rr(h,t),h=br(h,t),l=Cr(l),h=Cr(h),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,F=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+F,c=["#define varying in",t.glslVersion===cr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const g=u+F+l,w=u+c+h,v=xr(f,f.VERTEX_SHADER,g),C=xr(f,f.FRAGMENT_SHADER,w);f.attachShader(R,v),f.attachShader(R,C),t.index0AttributeName!==void 0?f.bindAttribLocation(R,0,t.index0AttributeName):t.hasPositionAttribute===!0&&f.bindAttribLocation(R,0,"position"),f.linkProgram(R);function S(I){if(e.debug.checkShaderErrors){const y=f.getProgramInfoLog(R)||"",z=f.getShaderInfoLog(v)||"",$=f.getShaderInfoLog(C)||"",A=y.trim(),Q=z.trim(),Y=$.trim();let V=!0,le=!0;if(f.getProgramParameter(R,f.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(f,R,v,C);else{const K=Ar(f,v,"vertex"),j=Ar(f,C,"fragment");Ze("WebGLProgram: Shader Error "+f.getError()+" - VALIDATE_STATUS "+f.getProgramParameter(R,f.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+A+`
`+K+`
`+j)}else A!==""?Ve("WebGLProgram: Program Info Log:",A):(Q===""||Y==="")&&(le=!1);le&&(I.diagnostics={runnable:V,programLog:A,vertexShader:{log:Q,prefix:F},fragmentShader:{log:Y,prefix:c}})}f.deleteShader(v),f.deleteShader(C),s=new In(f,R),p=vc(f,R)}let s;this.getUniforms=function(){return s===void 0&&S(this),s};let p;this.getAttributes=function(){return p===void 0&&S(this),p};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=f.getProgramParameter(R,lc)),q},this.destroy=function(){i.releaseStatesOfProgram(this),f.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cc++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=v,this.fragmentShader=C,this}let Ic=0;class Dc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const f=this._getShaderCacheForMaterial(n);return f.has(t)===!1&&(f.add(t),t.usedTimes++),f.has(i)===!1&&(f.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Nc(n),t.set(n,i)),i}}class Nc{constructor(n){this.id=Ic++,this.code=n,this.usedTimes=0}}function yc(e){return e===sn||e===ii||e===ri}function Fc(e,n,t,i,f,o){const l=new to,h=new Dc,P=new Set,T=[],B=new Map,D=i.logarithmicDepthBuffer,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(s){return P.add(s),s===0?"uv":`uv${s}`}function R(s,p,q,I,y,z){const $=I.fog,A=y.geometry,Q=s.isMeshStandardMaterial||s.isMeshLambertMaterial||s.isMeshPhongMaterial?I.environment:null,Y=s.isMeshStandardMaterial||s.isMeshLambertMaterial&&!s.envMap||s.isMeshPhongMaterial&&!s.envMap,V=n.get(s.envMap||Q,Y),le=E[s.type];let K=i.precision;s.precision!==null&&(K=i.getMaxPrecision(s.precision),K!==s.precision&&Ve("WebGLProgram.getParameters:",s.precision,"not supported, using",K,"instead."));const j=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ie=j!==void 0?j.length:0;let Ae=0;A.morphAttributes.position!==void 0&&(Ae=1),A.morphAttributes.normal!==void 0&&(Ae=2),A.morphAttributes.color!==void 0&&(Ae=3);let De,W,he,Ee;if(le){const ce=wt[le];De=ce.vertexShader,W=ce.fragmentShader}else{De=s.vertexShader,W=s.fragmentShader;const ce=h.getVertexShaderStage(s),He=h.getFragmentShaderStage(s);h.update(s,ce,He),he=ce.id,Ee=He.id}const Re=e.getRenderTarget(),_e=e.state.buffers.depth.getReversed(),Ie=y.isInstancedMesh===!0,_t=y.isBatchedMesh===!0,be=!!s.map,qe=!!s.matcap,We=!!V,Ne=We&&V.isPMREMTexture===!0,ut=!!s.aoMap,nt=!!s.lightMap,mt=!!s.bumpMap&&s.wireframe===!1,Je=!!s.normalMap,Pt=!!s.displacementMap,st=!!s.emissiveMap,xt=!!s.metalnessMap,Tt=!!s.roughnessMap,At=s.anisotropy>0,x=s.clearcoat>0,Rt=s.diffuseRoughness>0,Ye=s.dispersion>0,$e=s.retroreflectivity>0,ue=s.iridescence>0,it=s.sheen>0,Te=s.transmission>0,Ce=At&&!!s.anisotropyMap,d=x&&!!s.clearcoatMap,r=x&&!!s.clearcoatNormalMap,U=x&&!!s.clearcoatRoughnessMap,Z=Rt&&!!s.diffuseRoughnessMap,X=ue&&!!s.iridescenceMap,te=ue&&!!s.iridescenceThicknessMap,oe=it&&!!s.sheenColorMap,G=it&&!!s.sheenRoughnessMap,H=!!s.specularMap,re=!!s.specularColorMap,_=!!s.specularIntensityMap,k=Te&&!!s.transmissionMap,O=Te&&!!s.thicknessMap,ae=!!s.gradientMap,ee=!!s.alphaMap,ne=s.alphaTest>0,Se=!!s.alphaHash,Le=!!s.extensions;let J=Ot;s.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(J=e.toneMapping);const xe=Ne?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ue={shaderID:le,shaderType:s.type,shaderName:s.name,vertexShader:De,fragmentShader:W,defines:s.defines,customVertexShaderID:he,customFragmentShaderID:Ee,isRawShaderMaterial:s.isRawShaderMaterial===!0,glslVersion:s.glslVersion,precision:K,batching:_t,batchingColor:_t&&y._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&y.instanceColor!==null,instancingMorph:Ie&&y.morphTexture!==null,outputColorSpace:Re===null?e.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!s.alphaToCoverage,map:be,matcap:qe,envMap:We,envMapMode:We&&V.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?xe.length-1:null,envMapSize:Ne?xe[0].width:null,aoMap:ut,lightMap:nt,bumpMap:mt,normalMap:Je,displacementMap:Pt,emissiveMap:st,normalMapObjectSpace:Je&&s.normalMapType===zs,normalMapTangentSpace:Je&&s.normalMapType===Di,packedNormalMap:Je&&s.normalMapType===Di&&yc(s.normalMap.format),metalnessMap:xt,roughnessMap:Tt,anisotropy:At,anisotropyMap:Ce,clearcoat:x,clearcoatMap:d,clearcoatNormalMap:r,clearcoatRoughnessMap:U,diffuseRoughness:Rt,diffuseRoughnessMap:Z,dispersion:Ye,retroreflection:$e,iridescence:ue,iridescenceMap:X,iridescenceThicknessMap:te,sheen:it,sheenColorMap:oe,sheenRoughnessMap:G,specularMap:H,specularColorMap:re,specularIntensityMap:_,transmission:Te,transmissionMap:k,thicknessMap:O,gradientMap:ae,opaque:s.transparent===!1&&s.blending===wn&&s.alphaToCoverage===!1,alphaMap:ee,alphaTest:ne,alphaHash:Se,combine:s.combine,mapUv:be&&M(s.map.channel),aoMapUv:ut&&M(s.aoMap.channel),lightMapUv:nt&&M(s.lightMap.channel),bumpMapUv:mt&&M(s.bumpMap.channel),normalMapUv:Je&&M(s.normalMap.channel),displacementMapUv:Pt&&M(s.displacementMap.channel),emissiveMapUv:st&&M(s.emissiveMap.channel),metalnessMapUv:xt&&M(s.metalnessMap.channel),roughnessMapUv:Tt&&M(s.roughnessMap.channel),anisotropyMapUv:Ce&&M(s.anisotropyMap.channel),clearcoatMapUv:d&&M(s.clearcoatMap.channel),clearcoatNormalMapUv:r&&M(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&M(s.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&M(s.diffuseRoughnessMap.channel),iridescenceMapUv:X&&M(s.iridescenceMap.channel),iridescenceThicknessMapUv:te&&M(s.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&M(s.sheenColorMap.channel),sheenRoughnessMapUv:G&&M(s.sheenRoughnessMap.channel),specularMapUv:H&&M(s.specularMap.channel),specularColorMapUv:re&&M(s.specularColorMap.channel),specularIntensityMapUv:_&&M(s.specularIntensityMap.channel),transmissionMapUv:k&&M(s.transmissionMap.channel),thicknessMapUv:O&&M(s.thicknessMap.channel),alphaMapUv:ee&&M(s.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Je||At),vertexNormals:!!A.attributes.normal,vertexColors:s.vertexColors,vertexAlphas:s.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!A.attributes.uv&&(be||ee),fog:!!$,useFog:s.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:s.wireframe===!1&&(s.flatShading===!0||A.attributes.normal===void 0&&Je===!1&&(s.isMeshLambertMaterial||s.isMeshPhongMaterial||s.isMeshStandardMaterial||s.isMeshPhysicalMaterial)),sizeAttenuation:s.sizeAttenuation===!0,logarithmicDepthBuffer:D,reversedDepthBuffer:_e,skinning:y.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ae,numSunLights:p.sun.length,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numSunLightShadows:p.sunShadowMap.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numLightProbeGrids:z.filter(ce=>ce.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:s.dithering,shadowMapEnabled:e.shadowMap.enabled&&q.length>0,shadowMapType:e.shadowMap.type,toneMapping:J,decodeVideoTexture:be&&s.map.isVideoTexture===!0&&et.getTransfer(s.map.colorSpace)===Ke,decodeVideoTextureEmissive:st&&s.emissiveMap.isVideoTexture===!0&&et.getTransfer(s.emissiveMap.colorSpace)===Ke,premultipliedAlpha:s.premultipliedAlpha,doubleSided:s.side===Ft,flipSided:s.side===St,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionClipCullDistance:Le&&s.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&s.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()};return Ue.vertexUv1s=P.has(1),Ue.vertexUv2s=P.has(2),Ue.vertexUv3s=P.has(3),P.clear(),Ue}function F(s){const p=[];if(s.shaderID?p.push(s.shaderID):(p.push(s.customVertexShaderID),p.push(s.customFragmentShaderID)),s.defines!==void 0)for(const q in s.defines)p.push(q),p.push(s.defines[q]);return s.isRawShaderMaterial===!1&&(c(p,s),u(p,s),p.push(e.outputColorSpace)),p.push(s.customProgramCacheKey),p.join()}function c(s,p){s.push(p.precision),s.push(p.outputColorSpace),s.push(p.envMapMode),s.push(p.envMapPMREM),s.push(p.envMapMaxLod),s.push(p.envMapSize),s.push(p.mapUv),s.push(p.alphaMapUv),s.push(p.lightMapUv),s.push(p.aoMapUv),s.push(p.bumpMapUv),s.push(p.normalMapUv),s.push(p.displacementMapUv),s.push(p.emissiveMapUv),s.push(p.metalnessMapUv),s.push(p.roughnessMapUv),s.push(p.anisotropyMapUv),s.push(p.clearcoatMapUv),s.push(p.clearcoatNormalMapUv),s.push(p.clearcoatRoughnessMapUv),s.push(p.diffuseRoughnessMapUv),s.push(p.iridescenceMapUv),s.push(p.iridescenceThicknessMapUv),s.push(p.sheenColorMapUv),s.push(p.sheenRoughnessMapUv),s.push(p.specularMapUv),s.push(p.specularColorMapUv),s.push(p.specularIntensityMapUv),s.push(p.transmissionMapUv),s.push(p.thicknessMapUv),s.push(p.combine),s.push(p.fogExp2),s.push(p.sizeAttenuation),s.push(p.morphTargetsCount),s.push(p.numSunLights),s.push(p.numDirLights),s.push(p.numPointLights),s.push(p.numSpotLights),s.push(p.numSpotLightMaps),s.push(p.numHemiLights),s.push(p.numRectAreaLights),s.push(p.numSunLightShadows),s.push(p.numDirLightShadows),s.push(p.numPointLightShadows),s.push(p.numSpotLightShadows),s.push(p.numSpotLightShadowsWithMaps),s.push(p.numLightProbes),s.push(p.numLightProbeGrids),s.push(p.shadowMapType),s.push(p.toneMapping),s.push(p.numClippingPlanes),s.push(p.numClipIntersection),s.push(p.depthPacking)}function u(s,p){l.disableAll(),p.instancing&&l.enable(0),p.instancingColor&&l.enable(1),p.instancingMorph&&l.enable(2),p.matcap&&l.enable(3),p.envMap&&l.enable(4),p.normalMapObjectSpace&&l.enable(5),p.normalMapTangentSpace&&l.enable(6),p.clearcoat&&l.enable(7),p.iridescence&&l.enable(8),p.alphaTest&&l.enable(9),p.vertexColors&&l.enable(10),p.vertexAlphas&&l.enable(11),p.vertexUv1s&&l.enable(12),p.vertexUv2s&&l.enable(13),p.vertexUv3s&&l.enable(14),p.vertexTangents&&l.enable(15),p.anisotropy&&l.enable(16),p.alphaHash&&l.enable(17),p.batching&&l.enable(18),p.dispersion&&l.enable(19),p.retroreflection&&l.enable(24),p.diffuseRoughness&&l.enable(25),p.batchingColor&&l.enable(20),p.gradientMap&&l.enable(21),p.packedNormalMap&&l.enable(22),p.vertexNormals&&l.enable(23),s.push(l.mask),l.disableAll(),p.fog&&l.enable(0),p.useFog&&l.enable(1),p.flatShading&&l.enable(2),p.logarithmicDepthBuffer&&l.enable(3),p.reversedDepthBuffer&&l.enable(4),p.skinning&&l.enable(5),p.morphTargets&&l.enable(6),p.morphNormals&&l.enable(7),p.morphColors&&l.enable(8),p.premultipliedAlpha&&l.enable(9),p.shadowMapEnabled&&l.enable(10),p.doubleSided&&l.enable(11),p.flipSided&&l.enable(12),p.useDepthPacking&&l.enable(13),p.dithering&&l.enable(14),p.transmission&&l.enable(15),p.sheen&&l.enable(16),p.opaque&&l.enable(17),p.pointsUvs&&l.enable(18),p.decodeVideoTexture&&l.enable(19),p.decodeVideoTextureEmissive&&l.enable(20),p.alphaToCoverage&&l.enable(21),p.numLightProbeGrids>0&&l.enable(22),p.hasPositionAttribute&&l.enable(23),s.push(l.mask)}function g(s){const p=E[s.type];let q;if(p){const I=wt[p];q=Xs.clone(I.uniforms)}else q=s.uniforms;return q}function w(s,p){let q=B.get(p);return q!==void 0?++q.usedTimes:(q=new wc(e,p,s,f),T.push(q),B.set(p,q)),q}function v(s){if(--s.usedTimes===0){const p=T.indexOf(s);T[p]=T[T.length-1],T.pop(),B.delete(s.cacheKey),s.destroy()}}function C(s){h.remove(s)}function S(){h.dispose()}return{getParameters:R,getProgramCacheKey:F,getUniforms:g,acquireProgram:w,releaseProgram:v,releaseShaderCache:C,programs:T,dispose:S}}function Oc(){let e=new WeakMap;function n(l){return e.has(l)}function t(l){let h=e.get(l);return h===void 0&&(h={},e.set(l,h)),h}function i(l){e.delete(l)}function f(l,h,P){e.get(l)[h]=P}function o(){e=new WeakMap}return{has:n,get:t,remove:i,update:f,dispose:o}}function Bc(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Ur(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Lr(){const e=[];let n=0;const t=[],i=[],f=[];function o(){n=0,t.length=0,i.length=0,f.length=0}function l(E){let M=0;return E.isInstancedMesh&&(M+=2),E.isSkinnedMesh&&(M+=1),M}function h(E,M,R,F,c,u){let g=e[n];return g===void 0?(g={id:E.id,object:E,geometry:M,material:R,materialVariant:l(E),groupOrder:F,renderOrder:E.renderOrder,z:c,group:u},e[n]=g):(g.id=E.id,g.object=E,g.geometry=M,g.material=R,g.materialVariant=l(E),g.groupOrder=F,g.renderOrder=E.renderOrder,g.z=c,g.group=u),n++,g}function P(E,M,R,F,c,u,g){g.reversedDepth===!0&&(c=-c);const w=h(E,M,R,F,c,u);R.transmission>0?i.push(w):R.transparent===!0?f.push(w):t.push(w)}function T(E,M,R,F,c,u){const g=h(E,M,R,F,c,u);R.transmission>0?i.unshift(g):R.transparent===!0?f.unshift(g):t.unshift(g)}function B(E,M){t.length>1&&t.sort(E||Bc),i.length>1&&i.sort(M||Ur),f.length>1&&f.sort(M||Ur)}function D(){for(let E=n,M=e.length;E<M;E++){const R=e[E];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:t,transmissive:i,transparent:f,init:o,push:P,unshift:T,finish:D,sort:B}}function Gc(){let e=new WeakMap;function n(i,f){const o=e.get(i);let l;return o===void 0?(l=new Lr,e.set(i,[l])):f>=o.length?(l=new Lr,o.push(l)):l=o[f],l}function t(){e=new WeakMap}return{get:n,dispose:t}}function Hc(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new ke,color:new Qe};break;case"SpotLight":t={position:new ke,direction:new ke,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ke,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ke,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new ke,halfWidth:new ke,halfHeight:new ke};break}return e[n.id]=t,t}}}function Vc(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let kc=0;function Wc(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Xc(e){const n=new Hc,t=Vc(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let T=0;T<9;T++)i.probe.push(new ke);const f=new ke,o=new an,l=new an;function h(T){let B=0,D=0,E=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let M=0,R=0,F=0,c=0,u=0,g=0,w=0,v=0,C=0,S=0,s=0,p=0,q=0,I=0;T.sort(Wc);for(let z=0,$=T.length;z<$;z++){const A=T[z],Q=A.color,Y=A.intensity,V=A.distance;let le=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===sn?le=A.shadow.map.texture:le=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)B+=Q.r*Y,D+=Q.g*Y,E+=Q.b*Y;else if(A.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(A.sh.coefficients[K],Y);I++}else if(A.isSunLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const j=A.shadow,ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[R]=ie,i.sunShadowMap[R]=le;const Ae=j.getViewportCount();for(let De=0;De<Ae;De++)i.sunShadowMatrix[F+De]=j.getMatrix(De),i.sunShadowCascade[F+De]=j._cascadeData[De];F+=Ae,R++}i.sun[M]=K,M++}else if(A.isDirectionalLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const j=A.shadow,ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,i.directionalShadow[c]=ie,i.directionalShadowMap[c]=le,i.directionalShadowMatrix[c]=A.shadow.matrix,C++}i.directional[c]=K,c++}else if(A.isSpotLight){const K=n.get(A);K.position.setFromMatrixPosition(A.matrixWorld),K.color.copy(Q).multiplyScalar(Y),K.distance=V,K.coneCos=Math.cos(A.angle),K.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),K.decay=A.decay,i.spot[g]=K;const j=A.shadow;if(A.map&&(i.spotLightMap[p]=A.map,p++,j.updateMatrices(A),A.castShadow&&q++),i.spotLightMatrix[g]=j.matrix,A.castShadow){const ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,i.spotShadow[g]=ie,i.spotShadowMap[g]=le,s++}g++}else if(A.isRectAreaLight){const K=n.get(A);K.color.copy(Q).multiplyScalar(Y),K.halfWidth.set(A.width*.5,0,0),K.halfHeight.set(0,A.height*.5,0),i.rectArea[w]=K,w++}else if(A.isPointLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),K.distance=A.distance,K.decay=A.decay,A.castShadow){const j=A.shadow,ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,ie.shadowCameraNear=j.camera.near,ie.shadowCameraFar=j.camera.far,i.pointShadow[u]=ie,i.pointShadowMap[u]=le,i.pointShadowMatrix[u]=A.shadow.matrix,S++}i.point[u]=K,u++}else if(A.isHemisphereLight){const K=n.get(A);K.skyColor.copy(A.color).multiplyScalar(Y),K.groundColor.copy(A.groundColor).multiplyScalar(Y),i.hemi[v]=K,v++}}w>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=B,i.ambient[1]=D,i.ambient[2]=E;const y=i.hash;(y.sunLength!==M||y.directionalLength!==c||y.pointLength!==u||y.spotLength!==g||y.rectAreaLength!==w||y.hemiLength!==v||y.numSunShadows!==R||y.numDirectionalShadows!==C||y.numPointShadows!==S||y.numSpotShadows!==s||y.numSpotMaps!==p||y.numLightProbes!==I)&&(i.sun.length=M,i.directional.length=c,i.spot.length=g,i.rectArea.length=w,i.point.length=u,i.hemi.length=v,i.sunShadow.length=R,i.sunShadowMap.length=R,i.sunShadowMatrix.length=F,i.sunShadowCascade.length=F,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=s,i.spotShadowMap.length=s,i.spotLightMatrix.length=s+p-q,i.spotLightMap.length=p,i.numSpotLightShadowsWithMaps=q,i.numLightProbes=I,y.sunLength=M,y.directionalLength=c,y.pointLength=u,y.spotLength=g,y.rectAreaLength=w,y.hemiLength=v,y.numSunShadows=R,y.numDirectionalShadows=C,y.numPointShadows=S,y.numSpotShadows=s,y.numSpotMaps=p,y.numLightProbes=I,i.version=kc++)}function P(T,B){let D=0,E=0,M=0,R=0,F=0,c=0;const u=B.matrixWorldInverse;for(let g=0,w=T.length;g<w;g++){const v=T[g];if(v.isSunLight){const C=i.sun[D];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(u),D++}else if(v.isDirectionalLight){const C=i.directional[E];C.direction.setFromMatrixPosition(v.matrixWorld),f.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(f),C.direction.transformDirection(u),E++}else if(v.isSpotLight){const C=i.spot[R];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(u),C.direction.setFromMatrixPosition(v.matrixWorld),f.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(f),C.direction.transformDirection(u),R++}else if(v.isRectAreaLight){const C=i.rectArea[F];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(u),l.identity(),o.copy(v.matrixWorld),o.premultiply(u),l.extractRotation(o),C.halfWidth.set(v.width*.5,0,0),C.halfHeight.set(0,v.height*.5,0),C.halfWidth.applyMatrix4(l),C.halfHeight.applyMatrix4(l),F++}else if(v.isPointLight){const C=i.point[M];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(u),M++}else if(v.isHemisphereLight){const C=i.hemi[c];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(u),c++}}}return{setup:h,setupView:P,state:i}}function wr(e){const n=new Xc(e),t=[],i=[],f=[];function o(D){B.camera=D,t.length=0,i.length=0,f.length=0}function l(D){D.isLightProbeGrid?f.push(D):t.push(D)}function h(D){i.push(D)}function P(){n.setup(t),f.sort((D,E)=>D.priority-E.priority||D.id-E.id)}function T(D){n.setupView(t,D)}const B={lightsArray:t,shadowsArray:i,lightProbeGridArray:f,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:B,setupLights:P,setupLightsView:T,pushLight:l,pushShadow:h}}function zc(e){let n=new WeakMap;function t(f,o=0){const l=n.get(f);let h;return l===void 0?(h=new wr(e),n.set(f,[h])):o>=l.length?(h=new wr(e),l.push(h)):h=l[o],h}function i(){n=new WeakMap}return{get:t,dispose:i}}const Kc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qc=`uniform sampler2D shadow_pass;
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
}`,Yc=[new ke(1,0,0),new ke(-1,0,0),new ke(0,1,0),new ke(0,-1,0),new ke(0,0,1),new ke(0,0,-1)],$c=[new ke(0,-1,0),new ke(0,-1,0),new ke(0,0,1),new ke(0,0,-1),new ke(0,-1,0),new ke(0,-1,0)],Ir=new an,dn=new ke,Qn=new ke;function Zc(e,n,t){let i=new kr;const f=new vt,o=new vt,l=new Et,h=new Ts,P=new As,T={},B=t.maxTextureSize,D={[gn]:St,[St]:gn,[Ft]:Ft},E=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Kc,fragmentShader:qc}),M=E.clone();M.defines.HORIZONTAL_PASS=1;const R=new Kr;R.setAttribute("position",new Rs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const F=new jt(R,E),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ln;let u=this.type;this.render=function(S,s,p){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||S.length===0)return;this.type===bs&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ln);const q=e.getRenderTarget(),I=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),z=e.state;z.setBlending(rn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const $=u!==this.type;$&&s.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(Q=>Q.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,Q=S.length;A<Q;A++){const Y=S[A],V=Y.shadow;if(V===void 0){Ve("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;f.copy(V.mapSize);const le=V.getFrameExtents();f.multiply(le),o.copy(V.mapSize),(f.x>B||f.y>B)&&(f.x>B&&(o.x=Math.floor(B/le.x),f.x=o.x*le.x,V.mapSize.x=o.x),f.y>B&&(o.y=Math.floor(B/le.y),f.y=o.y*le.y,V.mapSize.y=o.y));const K=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=K,V.map===null||$===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===hn){if(Y.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Dt(f.x,f.y,{format:sn,type:Bt,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new Mn(f.x,f.y,Vt),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=En,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Zt,V.map.depthTexture.magFilter=Zt}else Y.isPointLight?(V.map=new ui(f.x),V.map.depthTexture=new qr(f.x,en)):(V.map=new Dt(f.x,f.y),V.map.depthTexture=new Mn(f.x,f.y,en)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=En,this.type===Ln?(V.map.depthTexture.compareFunction=K?Wr:Xr,V.map.depthTexture.minFilter=Ct,V.map.depthTexture.magFilter=Ct):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Zt,V.map.depthTexture.magFilter=Zt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==f.x||V.map.height!==f.y)&&V.map.setSize(f.x,f.y);const j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,p);const ie=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:p.layers;for(let Ae=0;Ae<j;Ae++){const De=V.getCamera(Ae);if(Y.isPointLight){const W=V.camera,he=V.matrix,Ee=Y.distance||W.far;Ee!==W.far&&(W.far=Ee,W.updateProjectionMatrix()),dn.setFromMatrixPosition(Y.matrixWorld),W.position.copy(dn),Qn.copy(W.position),Qn.add(Yc[Ae]),W.up.copy($c[Ae]),W.lookAt(Qn),W.updateMatrixWorld(),he.makeTranslation(-dn.x,-dn.y,-dn.z),Ir.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Ir,W.coordinateSystem,W.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,Ae),e.clear();else{Ae===0&&(e.setRenderTarget(V.map),e.clear());const W=V.getViewport(Ae);l.set(o.x*W.x,o.y*W.y,o.x*W.z,o.y*W.w),z.viewport(l)}i=V.getFrustum(Ae),v(s,p,De,Y,ie,this.type)}V.isPointLightShadow!==!0&&this.type===hn&&g(V,p),V.needsUpdate=!1}u=this.type,c.needsUpdate=!1,e.setRenderTarget(q,I,y)};function g(S,s){const p=n.update(F);E.defines.VSM_SAMPLES!==S.blurSamples&&(E.defines.VSM_SAMPLES=S.blurSamples,M.defines.VSM_SAMPLES=S.blurSamples,E.needsUpdate=!0,M.needsUpdate=!0),S.mapPass===null?S.mapPass=new Dt(f.x,f.y,{format:sn,type:Bt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),E.uniforms.shadow_pass.value=S.map.depthTexture,E.uniforms.resolution.value.set(S.map.width,S.map.height),E.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(s,null,p,E,F,null),M.uniforms.shadow_pass.value=S.mapPass.texture,M.uniforms.resolution.value.set(S.map.width,S.map.height),M.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(s,null,p,M,F,null)}function w(S,s,p,q){let I=null;const y=p.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(y!==void 0)I=y;else if(I=p.isPointLight===!0?P:h,e.localClippingEnabled&&s.clipShadows===!0&&Array.isArray(s.clippingPlanes)&&s.clippingPlanes.length!==0||s.displacementMap&&s.displacementScale!==0||s.alphaMap&&s.alphaTest>0||s.map&&s.alphaTest>0||s.alphaToCoverage===!0){const z=I.uuid,$=s.uuid;let A=T[z];A===void 0&&(A={},T[z]=A);let Q=A[$];Q===void 0&&(Q=I.clone(),A[$]=Q,s.addEventListener("dispose",C)),I=Q}if(I.visible=s.visible,I.wireframe=s.wireframe,q===hn?I.side=s.shadowSide!==null?s.shadowSide:s.side:I.side=s.shadowSide!==null?s.shadowSide:D[s.side],I.alphaMap=s.alphaMap,I.alphaTest=s.alphaToCoverage===!0?.5:s.alphaTest,I.map=s.map,I.clipShadows=s.clipShadows,I.clippingPlanes=s.clippingPlanes,I.clipIntersection=s.clipIntersection,I.displacementMap=s.displacementMap,I.displacementScale=s.displacementScale,I.displacementBias=s.displacementBias,I.wireframeLinewidth=s.wireframeLinewidth,I.linewidth=s.linewidth,p.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const z=e.properties.get(I);z.light=p}return I}function v(S,s,p,q,I,y){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===hn)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,S.matrixWorld);const A=n.update(S),Q=S.material;if(Array.isArray(Q)){const Y=A.groups;for(let V=0,le=Y.length;V<le;V++){const K=Y[V],j=Q[K.materialIndex];if(j&&j.visible){const ie=w(S,j,q,y);S.onBeforeShadow(e,S,s,p,A,ie,K),e.renderBufferDirect(p,null,A,ie,S,K),S.onAfterShadow(e,S,s,p,A,ie,K)}}}else if(Q.visible){const Y=w(S,Q,q,y);S.onBeforeShadow(e,S,s,p,A,Y,null),e.renderBufferDirect(p,null,A,Y,S,null),S.onAfterShadow(e,S,s,p,A,Y,null)}}const $=S.children;for(let A=0,Q=$.length;A<Q;A++)v($[A],s,p,q,I,y)}function C(S){S.target.removeEventListener("dispose",C);for(const p in T){const q=T[p],I=S.target.uuid;I in q&&(q[I].dispose(),delete q[I])}}}function Qc(e,n){function t(){let _=!1;const k=new Et;let O=null;const ae=new Et(0,0,0,0);return{setMask:function(ee){O!==ee&&!_&&(e.colorMask(ee,ee,ee,ee),O=ee)},setLocked:function(ee){_=ee},setClear:function(ee,ne,Se,Le,J){J===!0&&(ee*=Le,ne*=Le,Se*=Le),k.set(ee,ne,Se,Le),ae.equals(k)===!1&&(e.clearColor(ee,ne,Se,Le),ae.copy(k))},reset:function(){_=!1,O=null,ae.set(-1,0,0,0)}}}function i(){let _=!1,k=!1,O=null,ae=null,ee=null;return{setReversed:function(ne){if(k!==ne){const Se=n.get("EXT_clip_control");ne?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),k=ne;const Le=ee;ee=null,this.setClear(Le)}},getReversed:function(){return k},setTest:function(ne){ne?_e(e.DEPTH_TEST):Ie(e.DEPTH_TEST)},setMask:function(ne){O!==ne&&!_&&(e.depthMask(ne),O=ne)},setFunc:function(ne){if(k&&(ne=uo[ne]),ae!==ne){switch(ne){case Hs:e.depthFunc(e.NEVER);break;case Gs:e.depthFunc(e.ALWAYS);break;case Bs:e.depthFunc(e.LESS);break;case Ci:e.depthFunc(e.LEQUAL);break;case Os:e.depthFunc(e.EQUAL);break;case Fs:e.depthFunc(e.GEQUAL);break;case ys:e.depthFunc(e.GREATER);break;case Ns:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ae=ne}},setLocked:function(ne){_=ne},setClear:function(ne){ee!==ne&&(ee=ne,k&&(ne=1-ne),e.clearDepth(ne))},reset:function(){_=!1,O=null,ae=null,ee=null,k=!1}}}function f(){let _=!1,k=null,O=null,ae=null,ee=null,ne=null,Se=null,Le=null,J=null;return{setTest:function(xe){_||(xe?_e(e.STENCIL_TEST):Ie(e.STENCIL_TEST))},setMask:function(xe){k!==xe&&!_&&(e.stencilMask(xe),k=xe)},setFunc:function(xe,Ue,ce){(O!==xe||ae!==Ue||ee!==ce)&&(e.stencilFunc(xe,Ue,ce),O=xe,ae=Ue,ee=ce)},setOp:function(xe,Ue,ce){(ne!==xe||Se!==Ue||Le!==ce)&&(e.stencilOp(xe,Ue,ce),ne=xe,Se=Ue,Le=ce)},setLocked:function(xe){_=xe},setClear:function(xe){J!==xe&&(e.clearStencil(xe),J=xe)},reset:function(){_=!1,k=null,O=null,ae=null,ee=null,ne=null,Se=null,Le=null,J=null}}}const o=new t,l=new i,h=new f;let P={};const T=new WeakMap;let B={},D={},E={},M=new WeakMap,R=[],F=null,c=!1,u=null,g=null,w=null,v=null,C=null,S=null,s=null,p=new Qe(0,0,0),q=0,I=!1,y=null,z=null,$=null,A=null,Q=null;const Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,le=0;const K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(K)[1]),V=le>=1):K.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),V=le>=2);let j=null,ie={};const Ae=e.getParameter(e.SCISSOR_BOX),De=e.getParameter(e.VIEWPORT),W=new Et().fromArray(Ae),he=new Et().fromArray(De);function Ee(_,k,O,ae){const ee=new Uint8Array(4),ne=e.createTexture();e.bindTexture(_,ne),e.texParameteri(_,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(_,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Se=0;Se<O;Se++)_===e.TEXTURE_3D||_===e.TEXTURE_2D_ARRAY?e.texImage3D(k,0,e.RGBA,1,1,ae,0,e.RGBA,e.UNSIGNED_BYTE,ee):e.texImage2D(k+Se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ee);return ne}const Re={};Re[e.TEXTURE_2D]=Ee(e.TEXTURE_2D,e.TEXTURE_2D,1),Re[e.TEXTURE_CUBE_MAP]=Ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[e.TEXTURE_2D_ARRAY]=Ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Re[e.TEXTURE_3D]=Ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),_e(e.DEPTH_TEST),l.setFunc(Ci),mt(!1),Je(Ui),_e(e.CULL_FACE),ut(rn);function _e(_){B[_]!==!0&&(e.enable(_),B[_]=!0)}function Ie(_){B[_]!==!1&&(e.disable(_),B[_]=!1)}function _t(_,k){return E[_]!==k?(e.bindFramebuffer(_,k),E[_]=k,_===e.DRAW_FRAMEBUFFER&&(E[e.FRAMEBUFFER]=k),_===e.FRAMEBUFFER&&(E[e.DRAW_FRAMEBUFFER]=k),!0):!1}function be(_,k){let O=R,ae=!1;if(_){O=M.get(k),O===void 0&&(O=[],M.set(k,O));const ee=_.textures;if(O.length!==ee.length||O[0]!==e.COLOR_ATTACHMENT0){for(let ne=0,Se=ee.length;ne<Se;ne++)O[ne]=e.COLOR_ATTACHMENT0+ne;O.length=ee.length,ae=!0}}else O[0]!==e.BACK&&(O[0]=e.BACK,ae=!0);ae&&e.drawBuffers(O)}function qe(_){return F!==_?(e.useProgram(_),F=_,!0):!1}const We={[cn]:e.FUNC_ADD,[Ja]:e.FUNC_SUBTRACT,[Qa]:e.FUNC_REVERSE_SUBTRACT};We[lo]=e.MIN,We[co]=e.MAX;const Ne={[ps]:e.ZERO,[ds]:e.ONE,[cs]:e.SRC_COLOR,[ls]:e.SRC_ALPHA,[us]:e.SRC_ALPHA_SATURATE,[fs]:e.DST_COLOR,[os]:e.DST_ALPHA,[ss]:e.ONE_MINUS_SRC_COLOR,[as]:e.ONE_MINUS_SRC_ALPHA,[rs]:e.ONE_MINUS_DST_COLOR,[is]:e.ONE_MINUS_DST_ALPHA,[ns]:e.CONSTANT_COLOR,[ts]:e.ONE_MINUS_CONSTANT_COLOR,[es]:e.CONSTANT_ALPHA,[ja]:e.ONE_MINUS_CONSTANT_ALPHA};function ut(_,k,O,ae,ee,ne,Se,Le,J,xe){if(_===rn){c===!0&&(Ie(e.BLEND),c=!1);return}if(c===!1&&(_e(e.BLEND),c=!0),_!==Ws){if(_!==u||xe!==I){if((g!==cn||C!==cn)&&(e.blendEquation(e.FUNC_ADD),g=cn,C=cn),xe)switch(_){case wn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ii:e.blendFunc(e.ONE,e.ONE);break;case wi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Li:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ze("WebGLState: Invalid blending: ",_);break}else switch(_){case wn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ii:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case wi:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Li:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",_);break}w=null,v=null,S=null,s=null,p.set(0,0,0),q=0,u=_,I=xe}return}ee=ee||k,ne=ne||O,Se=Se||ae,(k!==g||ee!==C)&&(e.blendEquationSeparate(We[k],We[ee]),g=k,C=ee),(O!==w||ae!==v||ne!==S||Se!==s)&&(e.blendFuncSeparate(Ne[O],Ne[ae],Ne[ne],Ne[Se]),w=O,v=ae,S=ne,s=Se),(Le.equals(p)===!1||J!==q)&&(e.blendColor(Le.r,Le.g,Le.b,J),p.copy(Le),q=J),u=_,I=!1}function nt(_,k){_.side===Ft?Ie(e.CULL_FACE):_e(e.CULL_FACE);let O=_.side===St;k&&(O=!O),mt(O),_.blending===wn&&_.transparent===!1?ut(rn):ut(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),l.setFunc(_.depthFunc),l.setTest(_.depthTest),l.setMask(_.depthWrite),o.setMask(_.colorWrite);const ae=_.stencilWrite;h.setTest(ae),ae&&(h.setMask(_.stencilWriteMask),h.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),h.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),st(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?_e(e.SAMPLE_ALPHA_TO_COVERAGE):Ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function mt(_){y!==_&&(_?e.frontFace(e.CW):e.frontFace(e.CCW),y=_)}function Je(_){_!==Vs?(_e(e.CULL_FACE),_!==z&&(_===Ui?e.cullFace(e.BACK):_===ks?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ie(e.CULL_FACE),z=_}function Pt(_){_!==$&&(V&&e.lineWidth(_),$=_)}function st(_,k,O){_?(_e(e.POLYGON_OFFSET_FILL),(A!==k||Q!==O)&&(A=k,Q=O,l.getReversed()&&(k=-k,O=-O),e.polygonOffset(k,O))):Ie(e.POLYGON_OFFSET_FILL)}function xt(_){_?_e(e.SCISSOR_TEST):Ie(e.SCISSOR_TEST)}function Tt(_){_===void 0&&(_=e.TEXTURE0+Y-1),j!==_&&(e.activeTexture(_),j=_)}function At(_,k,O){O===void 0&&(j===null?O=e.TEXTURE0+Y-1:O=j);let ae=ie[O];ae===void 0&&(ae={type:void 0,texture:void 0},ie[O]=ae),(ae.type!==_||ae.texture!==k)&&(j!==O&&(e.activeTexture(O),j=O),e.bindTexture(_,k||Re[_]),ae.type=_,ae.texture=k)}function x(){const _=ie[j];_!==void 0&&_.type!==void 0&&(e.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function Rt(){try{e.compressedTexImage2D(...arguments)}catch(_){Ze("WebGLState:",_)}}function Ye(){try{e.compressedTexImage3D(...arguments)}catch(_){Ze("WebGLState:",_)}}function $e(){try{e.texSubImage2D(...arguments)}catch(_){Ze("WebGLState:",_)}}function ue(){try{e.texSubImage3D(...arguments)}catch(_){Ze("WebGLState:",_)}}function it(){try{e.compressedTexSubImage2D(...arguments)}catch(_){Ze("WebGLState:",_)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(_){Ze("WebGLState:",_)}}function Ce(){try{e.texStorage2D(...arguments)}catch(_){Ze("WebGLState:",_)}}function d(){try{e.texStorage3D(...arguments)}catch(_){Ze("WebGLState:",_)}}function r(){try{e.texImage2D(...arguments)}catch(_){Ze("WebGLState:",_)}}function U(){try{e.texImage3D(...arguments)}catch(_){Ze("WebGLState:",_)}}function Z(_){return D[_]!==void 0?D[_]:e.getParameter(_)}function X(_,k){D[_]!==k&&(e.pixelStorei(_,k),D[_]=k)}function te(_){W.equals(_)===!1&&(e.scissor(_.x,_.y,_.z,_.w),W.copy(_))}function oe(_){he.equals(_)===!1&&(e.viewport(_.x,_.y,_.z,_.w),he.copy(_))}function G(_,k){let O=T.get(k);O===void 0&&(O=new WeakMap,T.set(k,O));let ae=O.get(_);ae===void 0&&(ae=e.getUniformBlockIndex(k,_.name),e.uniformBlockBinding(k,ae,ae),O.set(_,ae))}function H(_,k,O){const ee=T.get(k).get(_);P[ee]!==O&&(e.bindBufferBase(e.UNIFORM_BUFFER,ee,O),P[ee]=O)}function re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),l.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),B={},D={},j=null,ie={},E={},P={},M=new WeakMap,R=[],F=null,c=!1,u=null,g=null,w=null,v=null,C=null,S=null,s=null,p=new Qe(0,0,0),q=0,I=!1,y=null,z=null,$=null,A=null,Q=null,W.set(0,0,e.canvas.width,e.canvas.height),he.set(0,0,e.canvas.width,e.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:_e,disable:Ie,bindFramebuffer:_t,drawBuffers:be,useProgram:qe,setBlending:ut,setMaterial:nt,setFlipSided:mt,setCullFace:Je,setLineWidth:Pt,setPolygonOffset:st,setScissorTest:xt,activeTexture:Tt,bindTexture:At,unbindTexture:x,compressedTexImage2D:Rt,compressedTexImage3D:Ye,texImage2D:r,texImage3D:U,pixelStorei:X,getParameter:Z,updateUBOMapping:G,uniformBlockBinding:H,texStorage2D:Ce,texStorage3D:d,texSubImage2D:$e,texSubImage3D:ue,compressedTexSubImage2D:it,compressedTexSubImage3D:Te,scissor:te,viewport:oe,reset:re}}function Jc(e,n,t,i,f,o,l){const h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,P=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),T=new vt,B=new WeakMap,D=new Set;let E;const M=new WeakMap,R=new Set,F=new FinalizationRegistry(d=>R.delete(d));let c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(d,r){return c?new OffscreenCanvas(d,r):io("canvas")}function g(d,r,U){let Z=1;const X=Ce(d);if((X.width>U||X.height>U)&&(Z=U/Math.max(X.width,X.height)),Z<1)if(typeof HTMLImageElement<"u"&&d instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&d instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&d instanceof ImageBitmap||typeof VideoFrame<"u"&&d instanceof VideoFrame){const te=Math.floor(Z*X.width),oe=Math.floor(Z*X.height);E===void 0&&(E=u(te,oe));const G=r?u(te,oe):E;return G.width=te,G.height=oe,G.getContext("2d").drawImage(d,0,0,te,oe),Ve("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+te+"x"+oe+")."),G}else return"data"in d&&Ve("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),d;return d}function w(d){return d.generateMipmaps}function v(d){e.generateMipmap(d)}function C(d){return d.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:d.isWebGL3DRenderTarget?e.TEXTURE_3D:d.isWebGLArrayRenderTarget||d.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(d,r,U,Z,X,te=!1){if(d!==null){if(e[d]!==void 0)return e[d];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+d+"'")}let oe;Z&&(oe=n.get("EXT_texture_norm16"),oe||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=r;if(r===e.RED&&(U===e.FLOAT&&(G=e.R32F),U===e.HALF_FLOAT&&(G=e.R16F),U===e.UNSIGNED_BYTE&&(G=e.R8),U===e.UNSIGNED_SHORT&&oe&&(G=oe.R16_EXT),U===e.SHORT&&oe&&(G=oe.R16_SNORM_EXT)),r===e.RED_INTEGER&&(U===e.UNSIGNED_BYTE&&(G=e.R8UI),U===e.UNSIGNED_SHORT&&(G=e.R16UI),U===e.UNSIGNED_INT&&(G=e.R32UI),U===e.BYTE&&(G=e.R8I),U===e.SHORT&&(G=e.R16I),U===e.INT&&(G=e.R32I)),r===e.RG&&(U===e.FLOAT&&(G=e.RG32F),U===e.HALF_FLOAT&&(G=e.RG16F),U===e.UNSIGNED_BYTE&&(G=e.RG8),U===e.UNSIGNED_SHORT&&oe&&(G=oe.RG16_EXT),U===e.SHORT&&oe&&(G=oe.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(U===e.UNSIGNED_BYTE&&(G=e.RG8UI),U===e.UNSIGNED_SHORT&&(G=e.RG16UI),U===e.UNSIGNED_INT&&(G=e.RG32UI),U===e.BYTE&&(G=e.RG8I),U===e.SHORT&&(G=e.RG16I),U===e.INT&&(G=e.RG32I)),r===e.RGB_INTEGER&&(U===e.UNSIGNED_BYTE&&(G=e.RGB8UI),U===e.UNSIGNED_SHORT&&(G=e.RGB16UI),U===e.UNSIGNED_INT&&(G=e.RGB32UI),U===e.BYTE&&(G=e.RGB8I),U===e.SHORT&&(G=e.RGB16I),U===e.INT&&(G=e.RGB32I)),r===e.RGBA_INTEGER&&(U===e.UNSIGNED_BYTE&&(G=e.RGBA8UI),U===e.UNSIGNED_SHORT&&(G=e.RGBA16UI),U===e.UNSIGNED_INT&&(G=e.RGBA32UI),U===e.BYTE&&(G=e.RGBA8I),U===e.SHORT&&(G=e.RGBA16I),U===e.INT&&(G=e.RGBA32I)),r===e.RGB&&(U===e.UNSIGNED_SHORT&&oe&&(G=oe.RGB16_EXT),U===e.SHORT&&oe&&(G=oe.RGB16_SNORM_EXT),U===e.UNSIGNED_INT_5_9_9_9_REV&&(G=e.RGB9_E5),U===e.UNSIGNED_INT_10F_11F_11F_REV&&(G=e.R11F_G11F_B10F)),r===e.RGBA){const H=te?aa:et.getTransfer(X);U===e.FLOAT&&(G=e.RGBA32F),U===e.HALF_FLOAT&&(G=e.RGBA16F),U===e.UNSIGNED_BYTE&&(G=H===Ke?e.SRGB8_ALPHA8:e.RGBA8),U===e.UNSIGNED_SHORT&&oe&&(G=oe.RGBA16_EXT),U===e.SHORT&&oe&&(G=oe.RGBA16_SNORM_EXT),U===e.UNSIGNED_SHORT_4_4_4_4&&(G=e.RGBA4),U===e.UNSIGNED_SHORT_5_5_5_1&&(G=e.RGB5_A1)}return(G===e.R16F||G===e.R32F||G===e.RG16F||G===e.RG32F||G===e.RGBA16F||G===e.RGBA32F)&&n.get("EXT_color_buffer_float"),G}function s(d,r){let U;return d?r===null||r===en||r===on?U=e.DEPTH24_STENCIL8:r===Vt?U=e.DEPTH32F_STENCIL8:r===Dn&&(U=e.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):r===null||r===en||r===on?U=e.DEPTH_COMPONENT24:r===Vt?U=e.DEPTH_COMPONENT32F:r===Dn&&(U=e.DEPTH_COMPONENT16),U}function p(d,r){return w(d)===!0||d.isFramebufferTexture&&d.minFilter!==Zt&&d.minFilter!==Ct?Math.log2(Math.max(r.width,r.height))+1:d.mipmaps.length>0?d.mipmaps.length:d.isCompressedTexture&&Array.isArray(d.image)?r.mipmaps.length:1}function q(d){const r=new WeakRef(d);i.get(d).__ref=r,R.add(r),F.register(d,r,r)}function I(d){const r=i.get(d).__ref;r!==void 0&&(R.delete(r),F.unregister(r))}function y(d){$(d.target)}function z(d){A(d.target)}function $(d){d.removeEventListener("dispose",y),I(d),Y(d),d.isVideoTexture&&B.delete(d),d.isHTMLTexture&&D.delete(d)}function A(d){d.removeEventListener("dispose",z),I(d),le(d)}function Q(){for(const d of R){const r=d.deref();r!==void 0&&(r.isRenderTarget===!0?A(r):$(r))}R.clear(),D.clear()}function Y(d){const r=i.get(d);if(r.__webglInit===void 0)return;const U=d.source,Z=M.get(U);if(Z){const X=Z[r.__cacheKey];X.usedTimes--,X.usedTimes===0&&V(d),Object.keys(Z).length===0&&M.delete(U)}i.remove(d)}function V(d){const r=i.get(d);e.deleteTexture(r.__webglTexture);const U=d.source,Z=M.get(U);delete Z[r.__cacheKey],l.memory.textures--}function le(d){const r=i.get(d);r.__depthDisposeCallback&&r.__depthDisposeCallback();const U=d.depthTexture;if(U&&U.renderTarget===d&&$(U),d.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(r.__webglFramebuffer[X]))for(let te=0;te<r.__webglFramebuffer[X].length;te++)e.deleteFramebuffer(r.__webglFramebuffer[X][te]);else e.deleteFramebuffer(r.__webglFramebuffer[X]);r.__webglDepthbuffer&&e.deleteRenderbuffer(r.__webglDepthbuffer[X])}else{if(Array.isArray(r.__webglFramebuffer))for(let X=0;X<r.__webglFramebuffer.length;X++)e.deleteFramebuffer(r.__webglFramebuffer[X]);else e.deleteFramebuffer(r.__webglFramebuffer);if(r.__webglDepthbuffer&&e.deleteRenderbuffer(r.__webglDepthbuffer),r.__webglMultisampledFramebuffer&&e.deleteFramebuffer(r.__webglMultisampledFramebuffer),r.__webglColorRenderbuffer)for(let X=0;X<r.__webglColorRenderbuffer.length;X++)r.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(r.__webglColorRenderbuffer[X]);r.__webglDepthRenderbuffer&&e.deleteRenderbuffer(r.__webglDepthRenderbuffer)}const Z=d.textures;for(let X=0,te=Z.length;X<te;X++){const oe=i.get(Z[X]);oe.__webglTexture&&(e.deleteTexture(oe.__webglTexture),l.memory.textures--),i.remove(Z[X])}i.remove(d)}let K=0;function j(){K=0}function ie(){return K}function Ae(d){K=d}function De(){const d=K;return d>=f.maxTextures&&Ve("WebGLTextures: Trying to use "+(d+1)+" texture units while this GPU supports only "+f.maxTextures),K+=1,d}function W(d){const r=[];return r.push(d.wrapS),r.push(d.wrapT),r.push(d.wrapR||0),r.push(d.magFilter),r.push(d.minFilter),r.push(d.anisotropy),r.push(d.internalFormat),r.push(d.format),r.push(d.type),r.push(d.generateMipmaps),r.push(d.mipmapsAutoUpdate),r.push(d.premultiplyAlpha),r.push(d.flipY),r.push(d.unpackAlignment),r.push(d.colorSpace),r.join()}function he(d,r){const U=i.get(d);if(d.isVideoTexture&&it(d),d.isRenderTargetTexture===!1&&d.isExternalTexture!==!0&&d.version>0&&U.__version!==d.version){const Z=d.image;if(Z===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(U,d,r);return}}else d.isExternalTexture&&(U.__webglTexture=d.sourceTexture?d.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+r)}function Ee(d,r){const U=i.get(d);if(d.isRenderTargetTexture===!1&&d.version>0&&U.__version!==d.version){nt(U,d,r);return}else d.isExternalTexture&&(U.__webglTexture=d.sourceTexture?d.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+r)}function Re(d,r){const U=i.get(d);if(d.isRenderTargetTexture===!1&&d.version>0&&U.__version!==d.version){nt(U,d,r);return}t.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+r)}function _e(d,r){const U=i.get(d);if(d.version>0&&U.__version!==d.version){mt(U,d,r);return}t.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+r)}const Ie={[_s]:e.REPEAT,[ei]:e.CLAMP_TO_EDGE,[hs]:e.MIRRORED_REPEAT},_t={[Zt]:e.NEAREST,[ms]:e.NEAREST_MIPMAP_NEAREST,[bn]:e.NEAREST_MIPMAP_LINEAR,[Ct]:e.LINEAR,[Vn]:e.LINEAR_MIPMAP_NEAREST,[$t]:e.LINEAR_MIPMAP_LINEAR},be={[Ss]:e.NEVER,[zr]:e.ALWAYS,[vs]:e.LESS,[Xr]:e.LEQUAL,[Es]:e.EQUAL,[Wr]:e.GEQUAL,[Ms]:e.GREATER,[gs]:e.NOTEQUAL};function qe(d,r){if(r.type===Vt&&n.has("OES_texture_float_linear")===!1&&(r.magFilter===Ct||r.magFilter===Vn||r.magFilter===bn||r.magFilter===$t||r.minFilter===Ct||r.minFilter===Vn||r.minFilter===bn||r.minFilter===$t)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(d,e.TEXTURE_WRAP_S,Ie[r.wrapS]),e.texParameteri(d,e.TEXTURE_WRAP_T,Ie[r.wrapT]),(d===e.TEXTURE_3D||d===e.TEXTURE_2D_ARRAY)&&e.texParameteri(d,e.TEXTURE_WRAP_R,Ie[r.wrapR]),e.texParameteri(d,e.TEXTURE_MAG_FILTER,_t[r.magFilter]),e.texParameteri(d,e.TEXTURE_MIN_FILTER,_t[r.minFilter]),r.compareFunction&&(e.texParameteri(d,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(d,e.TEXTURE_COMPARE_FUNC,be[r.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(r.magFilter===Zt||r.minFilter!==bn&&r.minFilter!==$t||r.type===Vt&&n.has("OES_texture_float_linear")===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){const U=n.get("EXT_texture_filter_anisotropic");e.texParameterf(d,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,f.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function We(d,r){let U=!1;d.__webglInit===void 0&&(d.__webglInit=!0,r.addEventListener("dispose",y),q(r));const Z=r.source;let X=M.get(Z);X===void 0&&(X={},M.set(Z,X));const te=W(r);if(te!==d.__cacheKey){X[te]===void 0&&(X[te]={texture:e.createTexture(),usedTimes:0},l.memory.textures++,U=!0),X[te].usedTimes++;const oe=X[d.__cacheKey];oe!==void 0&&(X[d.__cacheKey].usedTimes--,oe.usedTimes===0&&V(r)),d.__cacheKey=te,d.__webglTexture=X[te].texture}return U}function Ne(d,r,U){return Math.floor(Math.floor(d/U)/r)}function ut(d,r,U,Z){const te=d.updateRanges;if(te.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,U,Z,r.data);else{te.sort((_,k)=>_.start-k.start);let oe=0;for(let _=1;_<te.length;_++){const k=te[oe],O=te[_],ae=k.start+k.count,ee=Ne(O.start,r.width,4),ne=Ne(k.start,r.width,4);O.start<=ae+1&&ee===ne&&Ne(O.start+O.count-1,r.width,4)===ee?k.count=Math.max(k.count,O.start+O.count-k.start):(++oe,te[oe]=O)}te.length=oe+1;const G=t.getParameter(e.UNPACK_ROW_LENGTH),H=t.getParameter(e.UNPACK_SKIP_PIXELS),re=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let _=0,k=te.length;_<k;_++){const O=te[_],ae=Math.floor(O.start/4),ee=Math.ceil(O.count/4),ne=ae%r.width,Se=Math.floor(ae/r.width),Le=ee,J=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(e.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(e.TEXTURE_2D,0,ne,Se,Le,J,U,Z,r.data)}d.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,G),t.pixelStorei(e.UNPACK_SKIP_PIXELS,H),t.pixelStorei(e.UNPACK_SKIP_ROWS,re)}}function nt(d,r,U){let Z=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(Z=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(Z=e.TEXTURE_3D);const X=We(d,r),te=r.source;t.bindTexture(Z,d.__webglTexture,e.TEXTURE0+U);const oe=i.get(te);if(te.version!==oe.__version||X===!0){if(t.activeTexture(e.TEXTURE0+U),(typeof ImageBitmap<"u"&&r.image instanceof ImageBitmap)===!1){const J=et.getPrimaries(et.workingColorSpace),xe=r.colorSpace===nn?null:et.getPrimaries(r.colorSpace),Ue=r.colorSpace===nn||J===xe?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let H=g(r.image,!1,f.maxTextureSize);H=Te(r,H);const re=o.convert(r.format,r.colorSpace),_=o.convert(r.type);let k=S(r.internalFormat,re,_,r.normalized,r.colorSpace,r.isVideoTexture);qe(Z,r);let O;const ae=r.mipmaps,ee=r.isVideoTexture!==!0,ne=oe.__version===void 0||X===!0,Se=te.dataReady,Le=p(r,H);if(r.isDepthTexture)k=s(r.format===Qt,r.type),ne&&(ee?t.texStorage2D(e.TEXTURE_2D,1,k,H.width,H.height):t.texImage2D(e.TEXTURE_2D,0,k,H.width,H.height,0,re,_,null));else if(r.isDataTexture)if(ae.length>0){ee&&ne&&t.texStorage2D(e.TEXTURE_2D,Le,k,ae[0].width,ae[0].height);for(let J=0,xe=ae.length;J<xe;J++)O=ae[J],ee?Se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,O.width,O.height,re,_,O.data):t.texImage2D(e.TEXTURE_2D,J,k,O.width,O.height,0,re,_,O.data);r.generateMipmaps=!1}else ee?(ne&&t.texStorage2D(e.TEXTURE_2D,Le,k,H.width,H.height),Se&&ut(r,H,re,_)):t.texImage2D(e.TEXTURE_2D,0,k,H.width,H.height,0,re,_,H.data);else if(r.isCompressedTexture)if(r.isCompressedArrayTexture){ee&&ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Le,k,ae[0].width,ae[0].height,H.depth);for(let J=0,xe=ae.length;J<xe;J++)if(O=ae[J],r.format!==kt)if(re!==null)if(ee){if(Se)if(r.layerUpdates.size>0){const Ue=lr(O.width,O.height,r.format,r.type);for(const ce of r.layerUpdates){const He=O.data.subarray(ce*Ue/O.data.BYTES_PER_ELEMENT,(ce+1)*Ue/O.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,ce,O.width,O.height,1,re,He)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,O.width,O.height,H.depth,re,O.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,k,O.width,O.height,H.depth,0,O.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Se&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,O.width,O.height,H.depth,re,_,O.data):t.texImage3D(e.TEXTURE_2D_ARRAY,J,k,O.width,O.height,H.depth,0,re,_,O.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{ee&&ne&&t.texStorage2D(e.TEXTURE_2D,Le,k,ae[0].width,ae[0].height);for(let J=0,xe=ae.length;J<xe;J++)O=ae[J],r.format!==kt?re!==null?ee?Se&&t.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,O.width,O.height,re,O.data):t.compressedTexImage2D(e.TEXTURE_2D,J,k,O.width,O.height,0,O.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,O.width,O.height,re,_,O.data):t.texImage2D(e.TEXTURE_2D,J,k,O.width,O.height,0,re,_,O.data)}else if(r.isDataArrayTexture)if(ee){if(ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Le,k,H.width,H.height,H.depth),Se)if(r.layerUpdates.size>0){const J=lr(H.width,H.height,r.format,r.type);for(const xe of r.layerUpdates){const Ue=H.data.subarray(xe*J/H.data.BYTES_PER_ELEMENT,(xe+1)*J/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,xe,H.width,H.height,1,re,_,Ue)}r.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,re,_,H.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,k,H.width,H.height,H.depth,0,re,_,H.data);else if(r.isData3DTexture)ee?(ne&&t.texStorage3D(e.TEXTURE_3D,Le,k,H.width,H.height,H.depth),Se&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,re,_,H.data)):t.texImage3D(e.TEXTURE_3D,0,k,H.width,H.height,H.depth,0,re,_,H.data);else if(r.isFramebufferTexture){if(ne)if(ee)t.texStorage2D(e.TEXTURE_2D,Le,k,H.width,H.height);else{let J=H.width,xe=H.height;for(let Ue=0;Ue<Le;Ue++)t.texImage2D(e.TEXTURE_2D,Ue,k,J,xe,0,re,_,null),J>>=1,xe>>=1}}else if(r.isHTMLTexture){if("texElementImage2D"in e){const J=e.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),H.parentNode!==J){J.appendChild(H),D.add(r),J.onpaint=xe=>{const Ue=xe.changedElements;for(const ce of D)Ue.includes(ce.image)&&(ce.needsUpdate=!0)},J.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,H);else{const Ue=e.RGBA,ce=e.RGBA,He=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Ue,ce,He,H)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ee&&ne){const J=Ce(ae[0]);t.texStorage2D(e.TEXTURE_2D,Le,k,J.width,J.height)}for(let J=0,xe=ae.length;J<xe;J++)O=ae[J],ee?Se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,re,_,O):t.texImage2D(e.TEXTURE_2D,J,k,re,_,O);r.generateMipmaps=!1}else if(ee){if(ne){const J=Ce(H);t.texStorage2D(e.TEXTURE_2D,Le,k,J.width,J.height)}Se&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,re,_,H)}else t.texImage2D(e.TEXTURE_2D,0,k,re,_,H);w(r)&&r.mipmapsAutoUpdate===!0&&v(Z),oe.__version=te.version,r.onUpdate&&r.onUpdate(r)}d.__version=r.version}function mt(d,r,U){if(r.image.length!==6)return;const Z=We(d,r),X=r.source;t.bindTexture(e.TEXTURE_CUBE_MAP,d.__webglTexture,e.TEXTURE0+U);const te=i.get(X);if(X.version!==te.__version||Z===!0){t.activeTexture(e.TEXTURE0+U);const oe=et.getPrimaries(et.workingColorSpace),G=r.colorSpace===nn?null:et.getPrimaries(r.colorSpace),H=r.colorSpace===nn||oe===G?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);const re=r.isCompressedTexture||r.image[0].isCompressedTexture,_=r.image[0]&&r.image[0].isDataTexture,k=[];for(let ce=0;ce<6;ce++)!re&&!_?k[ce]=g(r.image[ce],!0,f.maxCubemapSize):k[ce]=_?r.image[ce].image:r.image[ce],k[ce]=Te(r,k[ce]);const O=k[0],ae=o.convert(r.format,r.colorSpace),ee=o.convert(r.type);let ne=S(r.internalFormat,ae,ee,r.normalized,r.colorSpace);const Se=r.isVideoTexture!==!0,Le=te.__version===void 0||Z===!0,J=X.dataReady;let xe=p(r,O);qe(e.TEXTURE_CUBE_MAP,r);let Ue;if(r.isDepthTexture){if(ne=s(r.format===Qt,r.type),Le)if(Se)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ne,O.width,O.height);else for(let ce=0;ce<6;ce++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,O.width,O.height,0,ae,ee,null)}else if(re){Se&&Le&&t.texStorage2D(e.TEXTURE_CUBE_MAP,xe,ne,O.width,O.height);for(let ce=0;ce<6;ce++){Ue=k[ce].mipmaps;for(let He=0;He<Ue.length;He++){const ot=Ue[He];r.format!==kt?ae!==null?Se?J&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,0,0,ot.width,ot.height,ae,ot.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,ne,ot.width,ot.height,0,ot.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,0,0,ot.width,ot.height,ae,ee,ot.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,ne,ot.width,ot.height,0,ae,ee,ot.data)}}}else{if(Ue=r.mipmaps,Se&&Le){Ue.length>0&&xe++;const ce=Ce(k[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,xe,ne,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(_){Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,k[ce].width,k[ce].height,ae,ee,k[ce].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,k[ce].width,k[ce].height,0,ae,ee,k[ce].data);for(let He=0;He<Ue.length;He++){const Gt=Ue[He].image[ce].image;Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,0,0,Gt.width,Gt.height,ae,ee,Gt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,ne,Gt.width,Gt.height,0,ae,ee,Gt.data)}}else{Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ae,ee,k[ce]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,ae,ee,k[ce]);for(let He=0;He<Ue.length;He++){const ot=Ue[He];Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,0,0,ae,ee,ot.image[ce]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,ne,ae,ee,ot.image[ce])}}}w(r)&&r.mipmapsAutoUpdate===!0&&v(e.TEXTURE_CUBE_MAP),te.__version=X.version,r.onUpdate&&r.onUpdate(r)}d.__version=r.version}function Je(d,r,U,Z,X,te){const oe=o.convert(U.format,U.colorSpace),G=o.convert(U.type),H=S(U.internalFormat,oe,G,U.normalized,U.colorSpace),re=i.get(r),_=i.get(U);if(_.__renderTarget=r,!re.__hasExternalTextures){const k=Math.max(1,r.width>>te),O=Math.max(1,r.height>>te);X===e.TEXTURE_3D||X===e.TEXTURE_2D_ARRAY?t.texImage3D(X,te,H,k,O,r.depth,0,oe,G,null):t.texImage2D(X,te,H,k,O,0,oe,G,null)}t.bindFramebuffer(e.FRAMEBUFFER,d),ue(r)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,X,_.__webglTexture,0,$e(r)):(X===e.TEXTURE_2D||X>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Z,X,_.__webglTexture,te),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Pt(d,r,U){if(e.bindRenderbuffer(e.RENDERBUFFER,d),r.depthBuffer){const Z=r.depthTexture,X=Z&&Z.isDepthTexture?Z.type:null,te=s(r.stencilBuffer,X),oe=r.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ue(r)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,$e(r),te,r.width,r.height):U?e.renderbufferStorageMultisample(e.RENDERBUFFER,$e(r),te,r.width,r.height):e.renderbufferStorage(e.RENDERBUFFER,te,r.width,r.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,d)}else{const Z=r.textures;for(let X=0;X<Z.length;X++){const te=Z[X],oe=o.convert(te.format,te.colorSpace),G=o.convert(te.type),H=S(te.internalFormat,oe,G,te.normalized,te.colorSpace);ue(r)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,$e(r),H,r.width,r.height):U?e.renderbufferStorageMultisample(e.RENDERBUFFER,$e(r),H,r.width,r.height):e.renderbufferStorage(e.RENDERBUFFER,H,r.width,r.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function st(d,r,U){const Z=r.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,d),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const X=i.get(r.depthTexture);X.__renderTarget=r;const te=Z?r.depthTexture.image[0]:r.depthTexture.image;(!X.__webglTexture||te.width!==r.width||te.height!==r.height)&&(te.width=r.width,te.height=r.height,r.depthTexture.needsUpdate=!0),Z?_e(r.depthTexture,0):he(r.depthTexture,0);const oe=X.__webglTexture,G=$e(r),H=Z?e.TEXTURE_CUBE_MAP_POSITIVE_X+U:e.TEXTURE_2D,re=r.depthTexture.format===Qt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===En)ue(r)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,H,oe,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,re,H,oe,0);else if(r.depthTexture.format===Qt)ue(r)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,H,oe,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,re,H,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(d){const r=i.get(d),U=d.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==d.depthTexture){const Z=d.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),Z){const X=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,Z.removeEventListener("dispose",X)};Z.addEventListener("dispose",X),r.__depthDisposeCallback=X}r.__boundDepthTexture=Z}if(d.depthTexture&&!r.__autoAllocateDepthBuffer)if(U)for(let Z=0;Z<6;Z++)st(r.__webglFramebuffer[Z],d,Z);else d.texture.mipmaps.length>0?st(r.__webglFramebuffer[0],d,0):st(r.__webglFramebuffer,d,0);else if(U){r.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[Z]),r.__webglDepthbuffer[Z]===void 0)r.__webglDepthbuffer[Z]=e.createRenderbuffer(),Pt(r.__webglDepthbuffer[Z],d,!1);else{const X=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=r.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,te)}}else if(d.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),Pt(r.__webglDepthbuffer,d,!1);else{const X=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,te)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Tt(d,r,U){const Z=i.get(d);r!==void 0&&Je(Z.__webglFramebuffer,d,d.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),U!==void 0&&xt(d)}function At(d){const r=d.texture,U=i.get(d),Z=i.get(r);d.addEventListener("dispose",z),q(d);const X=d.textures,te=d.isWebGLCubeRenderTarget===!0,oe=X.length>1;if(oe||(Z.__webglTexture===void 0&&(Z.__webglTexture=e.createTexture()),Z.__version=r.version,l.memory.textures++),te){U.__webglFramebuffer=[];for(let G=0;G<6;G++)if(r.mipmaps.length>0){U.__webglFramebuffer[G]=[];for(let H=0;H<r.mipmaps.length;H++)U.__webglFramebuffer[G][H]=e.createFramebuffer()}else U.__webglFramebuffer[G]=e.createFramebuffer()}else{if(r.mipmaps.length>0){U.__webglFramebuffer=[];for(let G=0;G<r.mipmaps.length;G++)U.__webglFramebuffer[G]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(oe)for(let G=0,H=X.length;G<H;G++){const re=i.get(X[G]);re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture(),l.memory.textures++)}if(d.samples>0&&ue(d)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let G=0;G<X.length;G++){const H=X[G];U.__webglColorRenderbuffer[G]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[G]);const re=o.convert(H.format,H.colorSpace),_=o.convert(H.type),k=S(H.internalFormat,re,_,H.normalized,H.colorSpace,d.isXRRenderTarget===!0),O=$e(d);e.renderbufferStorageMultisample(e.RENDERBUFFER,O,k,d.width,d.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+G,e.RENDERBUFFER,U.__webglColorRenderbuffer[G])}e.bindRenderbuffer(e.RENDERBUFFER,null),d.depthBuffer&&(U.__webglDepthRenderbuffer=e.createRenderbuffer(),Pt(U.__webglDepthRenderbuffer,d,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(te){t.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),qe(e.TEXTURE_CUBE_MAP,r);for(let G=0;G<6;G++)if(r.mipmaps.length>0)for(let H=0;H<r.mipmaps.length;H++)Je(U.__webglFramebuffer[G][H],d,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,H);else Je(U.__webglFramebuffer[G],d,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);w(r)?v(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let G=0,H=X.length;G<H;G++){const re=X[G],_=i.get(re);let k=e.TEXTURE_2D;(d.isWebGL3DRenderTarget||d.isWebGLArrayRenderTarget)&&(k=d.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(k,_.__webglTexture),qe(k,re),Je(U.__webglFramebuffer,d,re,e.COLOR_ATTACHMENT0+G,k,0),w(re)&&v(k)}t.unbindTexture()}else{let G=e.TEXTURE_2D;if((d.isWebGL3DRenderTarget||d.isWebGLArrayRenderTarget)&&(G=d.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(G,Z.__webglTexture),qe(G,r),r.mipmaps.length>0)for(let H=0;H<r.mipmaps.length;H++)Je(U.__webglFramebuffer[H],d,r,e.COLOR_ATTACHMENT0,G,H);else Je(U.__webglFramebuffer,d,r,e.COLOR_ATTACHMENT0,G,0);w(r)?v(G):r.mipmaps.length>0&&e.texParameteri(G,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),t.unbindTexture()}d.depthBuffer&&xt(d)}function x(d){const r=d.textures;for(let U=0,Z=r.length;U<Z;U++){const X=r[U];if(w(X)&&X.mipmapsAutoUpdate===!0){const te=C(d),oe=i.get(X).__webglTexture;t.bindTexture(te,oe),v(te),t.unbindTexture()}}}const Rt=[];function Ye(d){if(d.samples>0){if(ue(d)===!1){const r=d.textures,U=d.width,Z=d.height;let X=e.COLOR_BUFFER_BIT;const te=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=i.get(d),G=r.length>1;if(G)for(let re=0;re<r.length;re++)t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),d.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let re=0;re<r.length;re++){if(d.resolveDepthBuffer&&(d.depthBuffer&&(X|=e.DEPTH_BUFFER_BIT),d.stencilBuffer&&d.resolveStencilBuffer&&(X|=e.STENCIL_BUFFER_BIT)),G){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);const _=i.get(r[re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,_,0)}e.blitFramebuffer(0,0,U,Z,0,0,U,Z,X,e.NEAREST),P===!0&&(Rt.length=0,Rt.push(e.COLOR_ATTACHMENT0+re),d.depthBuffer&&d.storeMultisampledDepthBuffer===!1&&Rt.push(te),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),G)for(let re=0;re<r.length;re++){t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);const _=i.get(r[re]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,_,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(d.depthBuffer&&d.storeMultisampledDepthBuffer===!1&&P){const r=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[r])}}}function $e(d){return Math.min(f.maxSamples,d.samples)}function ue(d){const r=i.get(d);return d.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&r.__useRenderToTexture!==!1}function it(d){const r=l.render.frame;B.get(d)!==r&&(B.set(d,r),d.update())}function Te(d,r){const U=d.colorSpace,Z=d.format,X=d.type;return d.isCompressedTexture===!0||d.isVideoTexture===!0||U!==fi&&U!==nn&&(et.getTransfer(U)===Ke?(Z!==kt||X!==It)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",U)),r}function Ce(d){return typeof HTMLImageElement<"u"&&d instanceof HTMLImageElement?(T.width=d.naturalWidth||d.width,T.height=d.naturalHeight||d.height):typeof VideoFrame<"u"&&d instanceof VideoFrame?(T.width=d.displayWidth,T.height=d.displayHeight):(T.width=d.width,T.height=d.height),T}this.allocateTextureUnit=De,this.resetTextureUnits=j,this.getTextureUnits=ie,this.setTextureUnits=Ae,this.setTexture2D=he,this.setTexture2DArray=Ee,this.setTexture3D=Re,this.setTextureCube=_e,this.rebindTextures=Tt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=x,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=ue,this.dispose=Q}function jc(e,n){function t(i,f=nn){let o;const l=et.getTransfer(f);if(i===It)return e.UNSIGNED_BYTE;if(i===Qr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Jr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ks)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===qs)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ys)return e.BYTE;if(i===$s)return e.SHORT;if(i===Dn)return e.UNSIGNED_SHORT;if(i===ia)return e.INT;if(i===en)return e.UNSIGNED_INT;if(i===Vt)return e.FLOAT;if(i===Bt)return e.HALF_FLOAT;if(i===Zs)return e.ALPHA;if(i===Qs)return e.RGB;if(i===kt)return e.RGBA;if(i===En)return e.DEPTH_COMPONENT;if(i===Qt)return e.DEPTH_STENCIL;if(i===Js)return e.RED;if(i===Zr)return e.RED_INTEGER;if(i===sn)return e.RG;if(i===$r)return e.RG_INTEGER;if(i===Yr)return e.RGBA_INTEGER;if(i===Xn||i===zn||i===Kn||i===qn)if(l===Ke)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Xn)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Xn)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zn)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kn)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qn)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ni||i===yi||i===Fi||i===Oi)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Ni)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yi)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fi)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oi)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bi||i===Gi||i===Hi||i===Vi||i===ki||i===ii||i===Wi)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Bi||i===Gi)return l===Ke?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Hi)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vi)return o.COMPRESSED_R11_EAC;if(i===ki)return o.COMPRESSED_SIGNED_R11_EAC;if(i===ii)return o.COMPRESSED_RG11_EAC;if(i===Wi)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xi||i===zi||i===Ki||i===qi||i===Yi||i===$i||i===Zi||i===Qi||i===Ji||i===ji||i===er||i===tr||i===nr||i===ir)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Xi)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zi)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ki)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qi)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yi)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$i)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zi)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qi)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ji)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ji)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===er)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tr)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nr)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ir)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rr||i===ar||i===sr)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(i===rr)return l===Ke?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ar)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===or||i===fr||i===ri||i===ur)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(i===or)return o.COMPRESSED_RED_RGTC1_EXT;if(i===fr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ri)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ur)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===on?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const ed=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,td=`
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

}`;class nd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new na(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new zt({vertexShader:ed,fragmentShader:td,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jt(new jr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class id extends Us{constructor(n,t){super();const i=this;let f=null,o=1,l=null,h="local-floor",P=1,T=null,B=null,D=null,E=null,M=null,R=null;const F=typeof XRWebGLBinding<"u",c=new nd,u={},g=t.getContextAttributes();let w=null,v=null;const C=[],S=[],s=new vt;let p=null,q=null;const I=new kn;I.viewport=new Et;const y=new kn;y.viewport=new Et;const z=[I,y],$=new Ls;let A=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let he=C[W];return he===void 0&&(he=new Wn,C[W]=he),he.getTargetRaySpace()},this.getControllerGrip=function(W){let he=C[W];return he===void 0&&(he=new Wn,C[W]=he),he.getGripSpace()},this.getHand=function(W){let he=C[W];return he===void 0&&(he=new Wn,C[W]=he),he.getHandSpace()};function Y(W){const he=S.indexOf(W.inputSource);if(he===-1)return;const Ee=C[he];Ee!==void 0&&(Ee.update(W.inputSource,W.frame,T||l),Ee.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){f.removeEventListener("select",Y),f.removeEventListener("selectstart",Y),f.removeEventListener("selectend",Y),f.removeEventListener("squeeze",Y),f.removeEventListener("squeezestart",Y),f.removeEventListener("squeezeend",Y),f.removeEventListener("end",V),f.removeEventListener("inputsourceschange",le);for(let W=0;W<C.length;W++){const he=S[W];he!==null&&(S[W]=null,C[W].disconnect(he))}A=null,Q=null,c.reset();for(const W in u)delete u[W];if(n.setRenderTarget(w),M=null,E=null,D=null,f=null,v=null,De.stop(),i.isPresenting=!1,n.setPixelRatio(p),n.setSize(s.width,s.height,!1),q!==null){const W=q.camera;W.fov=q.fov,W.zoom=q.zoom,W.updateProjectionMatrix(),q=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){o=W,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){h=W,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return T||l},this.setReferenceSpace=function(W){T=W},this.getBaseLayer=function(){return E!==null?E:M},this.getBinding=function(){return D===null&&F&&(D=new XRWebGLBinding(f,t)),D},this.getFrame=function(){return R},this.getSession=function(){return f},this.setSession=async function(W){if(f=W,f!==null){if(w=n.getRenderTarget(),f.addEventListener("select",Y),f.addEventListener("selectstart",Y),f.addEventListener("selectend",Y),f.addEventListener("squeeze",Y),f.addEventListener("squeezestart",Y),f.addEventListener("squeezeend",Y),f.addEventListener("end",V),f.addEventListener("inputsourceschange",le),g.xrCompatible!==!0&&await t.makeXRCompatible(),p=n.getPixelRatio(),n.getSize(s),F&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Re=null,_e=null;g.depth&&(_e=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=g.stencil?Qt:En,Re=g.stencil?on:en);const Ie={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:o};D=this.getBinding(),E=D.createProjectionLayer(Ie),f.updateRenderState({layers:[E]}),n.setPixelRatio(1),n.setSize(E.textureWidth,E.textureHeight,!1),v=new Dt(E.textureWidth,E.textureHeight,{format:kt,type:It,depthTexture:new Mn(E.textureWidth,E.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:g.stencil,colorSpace:n.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}else{const Ee={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};M=new XRWebGLLayer(f,t,Ee),f.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),v=new Dt(M.framebufferWidth,M.framebufferHeight,{format:kt,type:It,colorSpace:n.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(P),T=null,l=await f.requestReferenceSpace(h),De.setContext(f),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(f!==null)return f.environmentBlendMode},this.getDepthTexture=function(){return c.getDepthTexture()};function le(W){for(let he=0;he<W.removed.length;he++){const Ee=W.removed[he],Re=S.indexOf(Ee);Re>=0&&(S[Re]=null,C[Re].disconnect(Ee))}for(let he=0;he<W.added.length;he++){const Ee=W.added[he];let Re=S.indexOf(Ee);if(Re===-1){for(let Ie=0;Ie<C.length;Ie++)if(Ie>=S.length){S.push(Ee),Re=Ie;break}else if(S[Ie]===null){S[Ie]=Ee,Re=Ie;break}if(Re===-1)break}const _e=C[Re];_e&&_e.connect(Ee)}}function K(W,he){he===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(he.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(f===null)return;let he=W.near,Ee=W.far;c.texture!==null&&(c.depthNear>0&&(he=c.depthNear),c.depthFar>0&&(Ee=c.depthFar)),$.near=y.near=I.near=he,$.far=y.far=I.far=Ee,(A!==$.near||Q!==$.far)&&(f.updateRenderState({depthNear:$.near,depthFar:$.far}),A=$.near,Q=$.far),$.layers.mask=W.layers.mask|6,I.layers.mask=$.layers.mask&-5,y.layers.mask=$.layers.mask&-3;const Re=W.parent,_e=$.cameras;K($,Re);for(let Ie=0;Ie<_e.length;Ie++)K(_e[Ie],Re);$.projectionMatrix.copy(I.projectionMatrix),$.projectionMatrixInverse.copy(I.projectionMatrixInverse),q===null&&W.isPerspectiveCamera&&(q={camera:W,fov:W.fov,zoom:W.zoom}),j(W,$,Re)};function j(W,he,Ee){Ee===null?W.matrix.copy(he.matrixWorld):(W.matrix.copy(Ee.matrixWorld),W.matrix.invert(),W.matrix.multiply(he.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(he.projectionMatrix),W.projectionMatrixInverse.copy(he.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ws*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(E===null&&M===null))return P},this.setFoveation=function(W){P=W,E!==null&&(E.fixedFoveation=W),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=W)},this.hasDepthSensing=function(){return c.texture!==null},this.getDepthSensingMesh=function(){return c.getMesh($)},this.getCameraTexture=function(W){return u[W]};let ie=null;function Ae(W,he){if(B=he.getViewerPose(T||l),R=he,B!==null){const Ee=B.views;M!==null&&(n.setRenderTargetFramebuffer(v,M.framebuffer),n.setRenderTarget(v));let Re=!1;Ee.length!==$.cameras.length&&($.cameras.length=0,Re=!0);for(let be=0;be<Ee.length;be++){const qe=Ee[be];let We=null;if(M!==null)We=M.getViewport(qe);else{const ut=D.getViewSubImage(E,qe);We=ut.viewport,be===0&&(n.setRenderTargetTextures(v,ut.colorTexture,ut.depthStencilTexture),n.setRenderTarget(v))}let Ne=z[be];Ne===void 0&&(Ne=new kn,Ne.layers.enable(be),Ne.viewport=new Et,z[be]=Ne),Ne.matrix.fromArray(qe.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(qe.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(We.x,We.y,We.width,We.height),be===0&&($.matrix.copy(Ne.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Re===!0&&$.cameras.push(Ne)}const _e=f.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&f.depthUsage=="gpu-optimized"&&F){D=i.getBinding();const be=D.getDepthInformation(Ee[0]);be&&be.isValid&&be.texture&&c.init(be,f.renderState)}if(_e&&_e.includes("camera-access")&&F){n.state.unbindTexture(),D=i.getBinding();for(let be=0;be<Ee.length;be++){const qe=Ee[be].camera;if(qe){let We=u[qe];We||(We=new na,u[qe]=We);const Ne=D.getCameraImage(qe);We.sourceTexture=Ne}}}}for(let Ee=0;Ee<C.length;Ee++){const Re=S[Ee],_e=C[Ee];Re!==null&&_e!==void 0&&_e.update(Re,he,T||l)}ie&&ie(W,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),R=null}const De=new _a;De.setAnimationLoop(Ae),this.setAnimationLoop=function(W){ie=W},this.dispose=function(){}}}const rd=new an,Ra=new Oe;Ra.set(-1,0,0,0,1,0,0,0,1);function ad(e,n){function t(c,u){c.matrixAutoUpdate===!0&&c.updateMatrix(),u.value.copy(c.matrix)}function i(c,u){u.color.getRGB(c.fogColor.value,ea(e)),u.isFog?(c.fogNear.value=u.near,c.fogFar.value=u.far):u.isFogExp2&&(c.fogDensity.value=u.density)}function f(c,u,g,w,v){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?o(c,u):u.isMeshLambertMaterial?(o(c,u),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(o(c,u),D(c,u)):u.isMeshPhongMaterial?(o(c,u),B(c,u),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(o(c,u),E(c,u),u.isMeshPhysicalMaterial&&M(c,u,v)):u.isMeshMatcapMaterial?(o(c,u),R(c,u)):u.isMeshDepthMaterial?o(c,u):u.isMeshDistanceMaterial?(o(c,u),F(c,u)):u.isMeshNormalMaterial?o(c,u):u.isLineBasicMaterial?(l(c,u),u.isLineDashedMaterial&&h(c,u)):u.isPointsMaterial?P(c,u,g,w):u.isSpriteMaterial?T(c,u):u.isShadowMaterial?(c.color.value.copy(u.color),c.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function o(c,u){c.opacity.value=u.opacity,u.color&&c.diffuse.value.copy(u.color),u.emissive&&c.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(c.map.value=u.map,t(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.bumpMap&&(c.bumpMap.value=u.bumpMap,t(u.bumpMap,c.bumpMapTransform),c.bumpScale.value=u.bumpScale,u.side===St&&(c.bumpScale.value*=-1)),u.normalMap&&(c.normalMap.value=u.normalMap,t(u.normalMap,c.normalMapTransform),c.normalScale.value.copy(u.normalScale),u.side===St&&c.normalScale.value.negate()),u.displacementMap&&(c.displacementMap.value=u.displacementMap,t(u.displacementMap,c.displacementMapTransform),c.displacementScale.value=u.displacementScale,c.displacementBias.value=u.displacementBias),u.emissiveMap&&(c.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,c.emissiveMapTransform)),u.specularMap&&(c.specularMap.value=u.specularMap,t(u.specularMap,c.specularMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest);const g=n.get(u),w=g.envMap,v=g.envMapRotation;w&&(c.envMap.value=w,c.envMapRotation.value.setFromMatrix4(rd.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&c.envMapRotation.value.premultiply(Ra),c.reflectivity.value=u.reflectivity,c.ior.value=u.ior,c.refractionRatio.value=u.refractionRatio),u.lightMap&&(c.lightMap.value=u.lightMap,c.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,c.lightMapTransform)),u.aoMap&&(c.aoMap.value=u.aoMap,c.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,c.aoMapTransform))}function l(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform))}function h(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale}function P(c,u,g,w){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*g,c.scale.value=w*.5,u.map&&(c.map.value=u.map,t(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)}function T(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)}function B(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)}function D(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)}function E(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)}function M(c,u,g){c.ior.value=u.ior,u.diffuseRoughness>0&&(c.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===St&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.retroreflectivity>0&&(c.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=g.texture,c.transmissionSamplerSize.value.set(g.width,g.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,c.specularIntensityMapTransform))}function R(c,u){u.matcap&&(c.matcap.value=u.matcap)}function F(c,u){const g=n.get(u).light;c.referencePosition.value.setFromMatrixPosition(g.matrixWorld),c.nearDistance.value=g.shadow.camera.near,c.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:f}}function sd(e,n,t,i){let f={},o={};function l(g,w){const v=w.program;i.uniformBlockBinding(g,v,f[g.id])}function h(g,w){let v=f[g.id];v===void 0&&(R(g),v=P(g),f[g.id]=v,g.addEventListener("dispose",c));const C=w.program;i.updateUBOMapping(g,C);const S=n.render.frame;o[g.id]!==S&&(T(g),o[g.id]=S)}function P(g){const w=e.createBuffer(),v=g.__size,C=g.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,v,C),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function T(g){const w=f[g.id],v=g.uniforms,C=g.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let S=0,s=v.length;S<s;S++){const p=v[S];if(Array.isArray(p))for(let q=0,I=p.length;q<I;q++)B(p[q],S,q,C);else B(p,S,0,C)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function B(g,w,v,C){if(E(g,w,v,C)===!0){const S=g.__offset,s=g.value;if(Array.isArray(s)){let p=0;for(let q=0;q<s.length;q++){const I=s[q],y=F(I,!0);D(I,g.__data,p),p+=y.storage/Float32Array.BYTES_PER_ELEMENT}}else D(s,g.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,S,g.__data)}}function D(g,w,v){typeof g=="number"||typeof g=="boolean"?w[v]=g:g.isMatrix3?(w[v]=g.elements[0],w[v+1]=g.elements[1],w[v+2]=g.elements[2],w[v+3]=0,w[v+4]=g.elements[3],w[v+5]=g.elements[4],w[v+6]=g.elements[5],w[v+7]=0,w[v+8]=g.elements[6],w[v+9]=g.elements[7],w[v+10]=g.elements[8],w[v+11]=0):ArrayBuffer.isView(g)?w.set(g.subarray(0,w.length-v),v):g.toArray(w,v)}function E(g,w,v,C){const S=g.value,s=w+"_"+v;if(Array.isArray(S)){C[s]===void 0&&(C[s]=[]);const p=C[s];let q=!1;for(let I=0;I<S.length;I++)M(S[I],p,I)===!0&&(q=!0);return q}return M(S,C,s)}function M(g,w,v){if(w[v]===void 0)return typeof g=="number"||typeof g=="boolean"?w[v]=g:ArrayBuffer.isView(g)?w[v]=g.slice():w[v]=g.clone(),!0;{const C=w[v];if(typeof g=="number"||typeof g=="boolean"){if(C!==g)return w[v]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(C.equals(g)===!1)return C.copy(g),!0}}return!1}function R(g){const w=g.uniforms;let v=0;const C=16;for(let s=0,p=w.length;s<p;s++){const q=Array.isArray(w[s])?w[s]:[w[s]];for(let I=0,y=q.length;I<y;I++){const z=q[I],$=Array.isArray(z.value)?z.value:[z.value],A=Array.isArray(w[s])||Array.isArray(z.value);let Q=v;for(let V=0,le=$.length;V<le;V++){const K=$[V],j=F(K,A),ie=v%C,Ae=ie%j.boundary,De=ie+Ae;v+=Ae,De!==0&&C-De<j.storage&&(v+=C-De),V===0&&(Q=v),v+=j.storage}const Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((v-Q)/Float32Array.BYTES_PER_ELEMENT),z.__offset=Q}}const S=v%C;return S>0&&(v+=C-S),g.__size=v,g.__cache={},this}function F(g,w){const v={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(v.boundary=4,v.storage=4):g.isVector2?(v.boundary=8,v.storage=8):g.isVector3||g.isColor?(v.boundary=16,v.storage=12):g.isVector4?(v.boundary=16,v.storage=16):g.isMatrix3?(v.boundary=16,v.storage=48):g.isMatrix4?(v.boundary=16,v.storage=64):g.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(v.boundary=16,v.storage=g.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",g),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function c(g){const w=g.target;w.removeEventListener("dispose",c),e.deleteBuffer(f[w.id]),delete f[w.id],delete o[w.id]}function u(){for(const g in f)e.deleteBuffer(f[g]);f={},o={}}return{bind:l,update:h,dispose:u}}const od=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ut=null;function fd(){return Ut===null&&(Ut=new Is(od,16,16,sn,Bt),Ut.name="DFG_LUT",Ut.minFilter=Ct,Ut.magFilter=Ct,Ut.wrapS=ei,Ut.wrapT=ei,Ut.generateMipmaps=!1,Ut.needsUpdate=!0),Ut}class ud{constructor(n={}){const{canvas:t=Ka(),context:i=null,depth:f=!0,stencil:o=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:P=!0,preserveDrawingBuffer:T=!1,powerPreference:B="default",failIfMajorPerformanceCaveat:D=!1,reversedDepthBuffer:E=!1,outputBufferType:M=It}=n;this.isWebGLRenderer=!0;let R;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=i.getContextAttributes().alpha}else R=l;const F=M,c=new Set([Yr,$r,Zr]),u=new Set([It,en,Dn,on,Qr,Jr]),g=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]};let C=null,S=null;const s=[],p=[];let q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ot,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let y=!1,z=null,$=null,A=null,Q=null;this._outputColorSpace=qa;let Y=0,V=0,le=null,K=-1,j=null;const ie=new Et,Ae=new Et;let De=null;const W=new Qe(0);let he=0,Ee=t.width,Re=t.height,_e=1,Ie=null,_t=null;const be=new Et(0,0,Ee,Re),qe=new Et(0,0,Ee,Re);let We=!1;const Ne=new kr,ut=new $a;let nt=!1,mt=!1;const Je=new an,Pt=new ke,st=new Et,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function At(){return le===null?_e:1}let x=i;function Rt(a,m){return t.getContext(a,m)}let Ye,$e,ue,it,Te,Ce,d,r,U,Z,X,te,oe,G,H,re,_,k,O,ae,ee,ne,Se;try{const a={alpha:!0,depth:f,stencil:o,antialias:h,premultipliedAlpha:P,preserveDrawingBuffer:T,powerPreference:B,failIfMajorPerformanceCaveat:D};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ya}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ce,!1),x===null){const m="webgl2";if(x=Rt(m,a),x===null)throw Rt(m)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(a){throw t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ze("WebGLRenderer: "+a.message),a}function Le(){Ye=new dl(x),Ye.init(),ee=new jc(x,Ye),$e=new tl(x,Ye,n,ee),ue=new Qc(x,Ye),$e.reversedDepthBuffer&&E&&ue.buffers.depth.setReversed(!0),$=x.createFramebuffer(),A=x.createFramebuffer(),Q=x.createFramebuffer(),it=new _l(x),Te=new Oc,Ce=new Jc(x,Ye,ue,Te,$e,ee,it),d=new cl(I),r=new mo(x),ne=new ju(x,r),U=new pl(x,r,it,ne),Z=new gl(x,U,r,ne,it),k=new ml(x,$e,Ce),H=new nl(Te),X=new Fc(I,d,Ye,$e,ne,H),te=new ad(I,Te),oe=new Gc,G=new zc(Ye),_=new Ju(I,d,ue,Z,R,P),re=new Zc(I,Z,$e),Se=new sd(x,it,$e,ue),O=new el(x,Ye,it),ae=new hl(x,Ye,it),it.programs=X.programs,I.capabilities=$e,I.extensions=Ye,I.properties=Te,I.renderLists=oe,I.shadowMap=re,I.state=ue,I.info=it}F!==It&&(q=new El(F,t.width,t.height,h,f,o));const J=new id(I,x);this.xr=J,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){const a=Ye.get("WEBGL_lose_context");a&&a.loseContext()},this.forceContextRestore=function(){const a=Ye.get("WEBGL_lose_context");a&&a.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(a){a!==void 0&&(_e=a,this.setSize(Ee,Re,!1))},this.getSize=function(a){return a.set(Ee,Re)},this.setSize=function(a,m,N=!0){if(J.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=a,Re=m,t.width=Math.floor(a*_e),t.height=Math.floor(m*_e),N===!0&&(t.style.width=a+"px",t.style.height=m+"px"),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,a,m)},this.getDrawingBufferSize=function(a){return a.set(Ee*_e,Re*_e).floor()},this.setDrawingBufferSize=function(a,m,N){Ee=a,Re=m,_e=N,t.width=Math.floor(a*N),t.height=Math.floor(m*N),this.setViewport(0,0,a,m)},this.setEffects=function(a){if(F===It){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(a){for(let m=0;m<a.length;m++)if(a[m].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(a||[])},this.getCurrentViewport=function(a){return a.copy(ie)},this.getViewport=function(a){return a.copy(be)},this.setViewport=function(a,m,N,b){a.isVector4?be.set(a.x,a.y,a.z,a.w):be.set(a,m,N,b),ue.viewport(ie.copy(be).multiplyScalar(At()).round())},this.getScissor=function(a){return a.copy(qe)},this.setScissor=function(a,m,N,b){a.isVector4?qe.set(a.x,a.y,a.z,a.w):qe.set(a,m,N,b),ue.scissor(Ae.copy(qe).multiplyScalar(At()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(a){ue.setScissorTest(We=a)},this.setOpaqueSort=function(a){Ie=a},this.setTransparentSort=function(a){_t=a},this.getClearColor=function(a){return a.copy(_.getClearColor())},this.setClearColor=function(){_.setClearColor(...arguments)},this.getClearAlpha=function(){return _.getClearAlpha()},this.setClearAlpha=function(){_.setClearAlpha(...arguments)},this.clear=function(a=!0,m=!0,N=!0){let b=0;if(a){let L=!1;if(le!==null){const fe=le.texture.format;L=c.has(fe)}if(L){const fe=le.texture.type,me=u.has(fe),se=_.getClearColor(),pe=_.getClearAlpha(),ve=se.r,Pe=se.g,ye=se.b;me?(g[0]=ve,g[1]=Pe,g[2]=ye,g[3]=pe,x.clearBufferuiv(x.COLOR,0,g)):(w[0]=ve,w[1]=Pe,w[2]=ye,w[3]=pe,x.clearBufferiv(x.COLOR,0,w))}else b|=x.COLOR_BUFFER_BIT}m&&(b|=x.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),N&&(b|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b!==0&&x.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(a){a.setRenderer(this),z=a},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),_.dispose(),oe.dispose(),G.dispose(),Ce.dispose(),Te.dispose(),d.dispose(),Z.dispose(),U.dispose(),ne.dispose(),Se.dispose(),X.dispose(),J.dispose(),J.removeEventListener("sessionstart",_i),J.removeEventListener("sessionend",mi),Kt.stop()};function xe(a){a.preventDefault(),Ri("WebGLRenderer: Context Lost."),y=!0}function Ue(){Ri("WebGLRenderer: Context Restored."),y=!1;const a=it.autoReset,m=re.enabled,N=re.autoUpdate,b=re.needsUpdate,L=re.type;Le(),it.autoReset=a,re.enabled=m,re.autoUpdate=N,re.needsUpdate=b,re.type=L}function ce(a){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",a.statusMessage)}function He(a){const m=a.target;m.removeEventListener("dispose",He),ot(m)}function ot(a){Gt(a),Te.remove(a)}function Gt(a){const m=Te.get(a).programs;m!==void 0&&(m.forEach(function(N){X.releaseProgram(N)}),a.isShaderMaterial&&X.releaseShaderCache(a))}this.renderBufferDirect=function(a,m,N,b,L,fe){m===null&&(m=xt);const me=L.isMesh&&L.matrixWorld.determinantAffine()<0,se=Wa(a,m,N,b,L);ue.setMaterial(b,me);let pe=N.index,ve=1;if(b.wireframe===!0){if(pe=U.getWireframeAttribute(N),pe===void 0)return;ve=2}const Pe=N.drawRange,ye=N.attributes.position;let ge=Pe.start*ve,Fe=(Pe.start+Pe.count)*ve;fe!==null&&(ge=Math.max(ge,fe.start*ve),Fe=Math.min(Fe,(fe.start+fe.count)*ve)),pe!==null?(ge=Math.max(ge,0),Fe=Math.min(Fe,pe.count)):ye!=null&&(ge=Math.max(ge,0),Fe=Math.min(Fe,ye.count));const tt=Fe-ge;if(tt<0||tt===1/0)return;ne.setup(L,b,se,N,pe);let ze,Xe=O;if(pe!==null&&(ze=r.get(pe),Xe=ae,Xe.setIndex(ze)),L.isMesh)b.wireframe===!0?(ue.setLineWidth(b.wireframeLinewidth*At()),Xe.setMode(x.LINES)):Xe.setMode(x.TRIANGLES);else if(L.isLine){let dt=b.linewidth;dt===void 0&&(dt=1),ue.setLineWidth(dt*At()),L.isLineSegments?Xe.setMode(x.LINES):L.isLineLoop?Xe.setMode(x.LINE_LOOP):Xe.setMode(x.LINE_STRIP)}else L.isPoints?Xe.setMode(x.POINTS):L.isSprite&&Xe.setMode(x.TRIANGLES);if(L.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Xe.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{const dt=L._multiDrawStarts,Me=L._multiDrawCounts,ht=L._multiDrawCount,Ge=pe?r.get(pe).bytesPerElement:1,qt=Te.get(b).currentProgram.getUniforms();for(let pt=0;pt<ht;pt++)qt.setValue(x,"_gl_DrawID",pt),Xe.render(dt[pt]/Ge,Me[pt])}else if(L.isInstancedMesh)Xe.renderInstances(ge,tt,L.count);else if(N.isInstancedBufferGeometry){const dt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Me=Math.min(N.instanceCount,dt);Xe.renderInstances(ge,tt,Me)}else Xe.render(ge,tt)};function hi(a,m,N,b){z!==null&&a.isNodeMaterial&&z.setObject(b,a),nt===!0&&H.setState(a,N,!1),a.transparent===!0&&a.side===Ft&&a.forceSinglePass===!1?(a.side=St,a.needsUpdate=!0,ln(a,m,b),a.side=gn,a.needsUpdate=!0,ln(a,m,b),a.side=Ft):ln(a,m,b)}this.compile=function(a,m,N=null){N===null&&(N=a),z!==null&&z.renderStart(a,m,N),S=G.get(N),S.init(m),p.push(S),N.traverseVisible(function(L){L.isLight&&L.layers.test(m.layers)&&(S.pushLight(L),L.castShadow&&S.pushShadow(L))}),a!==N&&a.traverseVisible(function(L){L.isLight&&L.layers.test(m.layers)&&(S.pushLight(L),L.castShadow&&S.pushShadow(L))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),mt=this.localClippingEnabled,nt=H.init(this.clippingPlanes,mt),nt===!0&&H.setGlobalState(this.clippingPlanes,m),z!==null&&re.render(S.state.shadowsArray,N,m);const b=new Set;return a.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;const fe=L.material;if(fe)if(Array.isArray(fe))for(let me=0;me<fe.length;me++){const se=fe[me];hi(se,N,m,L),b.add(se)}else hi(fe,N,m,L),b.add(fe)}),S=p.pop(),z!==null&&z.renderEnd(),b},this.compileAsync=function(a,m,N=null){const b=this.compile(a,m,N);return new Promise(L=>{function fe(){if(b.forEach(function(me){const pe=Te.get(me).currentProgram;(pe===void 0||pe.isReady())&&b.delete(me)}),b.size===0){L(a);return}setTimeout(fe,10)}Ye.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Gn=null;function Va(a){Gn&&Gn(a)}function _i(){Kt.stop()}function mi(){Kt.start()}const Kt=new _a;Kt.setAnimationLoop(Va),typeof self<"u"&&Kt.setContext(self),this.setAnimationLoop=function(a){Gn=a,J.setAnimationLoop(a),a===null?Kt.stop():Kt.start()},J.addEventListener("sessionstart",_i),J.addEventListener("sessionend",mi),this.render=function(a,m){if(m!==void 0&&m.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;z!==null&&z.renderStart(a,m);const N=J.enabled===!0&&J.isPresenting===!0,b=q!==null&&(le===null||N)&&q.begin(I,le);if(a.matrixWorldAutoUpdate===!0&&a.updateMatrixWorld(),m.parent===null&&m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(m),m=J.getCamera()),a.isScene===!0&&a.onBeforeRender(I,a,m,le),S=G.get(a,p.length),S.init(m),S.state.textureUnits=Ce.getTextureUnits(),p.push(S),Je.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),m.isArrayCamera?ut.setFromArrayCamera(m):Ne.setFromProjectionMatrix(Je,bi,m.reversedDepth),mt=this.localClippingEnabled,nt=H.init(this.clippingPlanes,mt),C=oe.get(a,s.length),C.init(),s.push(C),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){const me=I.xr.getDepthSensingMesh();me!==null&&Hn(me,m,-1/0,I.sortObjects)}Hn(a,m,0,I.sortObjects),C.finish(),z!==null&&z.updateLights(S.state.lightsArray),I.sortObjects===!0&&C.sort(Ie,_t),Tt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Tt&&_.addToRenderList(C,a),this.info.autoReset===!0&&this.info.reset(),nt===!0&&H.beginShadows();const L=S.state.shadowsArray;if(re.render(L,a,m),nt===!0&&H.endShadows(),(b&&q.hasRenderPass())===!1){const me=C.opaque,se=C.transmissive;if(S.setupLights(),m.isArrayCamera){const pe=m.cameras;if(se.length>0)for(let ve=0,Pe=pe.length;ve<Pe;ve++){const ye=pe[ve];Mi(me,se,a,ye)}Tt&&_.render(a);for(let ve=0,Pe=pe.length;ve<Pe;ve++){const ye=pe[ve];gi(C,a,ye,ye.viewport)}}else se.length>0&&Mi(me,se,a,m),Tt&&_.render(a),gi(C,a,m)}le!==null&&V===0&&(Ce.updateMultisampleRenderTarget(le),Ce.updateRenderTargetMipmap(le)),b&&q.end(I),a.isScene===!0&&a.onAfterRender(I,a,m),ne.resetDefaultState(),K=-1,j=null,p.pop(),p.length>0?(S=p[p.length-1],Ce.setTextureUnits(S.state.textureUnits),nt===!0&&H.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,s.pop(),s.length>0?C=s[s.length-1]:C=null,z!==null&&z.renderEnd()};function Hn(a,m,N,b){if(a.visible===!1)return;if(a.layers.test(m.layers)){if(a.isGroup)N=a.renderOrder;else if(a.isLOD)a.autoUpdate===!0&&a.update(m);else if(a.isLight)S.pushLight(a),a.castShadow&&S.pushShadow(a);else if(a.isSprite){const me=m.isArrayCamera?ut:Ne;if(!a.frustumCulled||a.intersectsFrustum(me)){b&&st.setFromMatrixPosition(a.matrixWorld).applyMatrix4(Je);const se=Z.update(a),pe=a.material;pe.visible&&C.push(a,se,pe,N,st.z,null,m)}}else if(a.isMesh||a.isLine||a.isPoints){const me=m.isArrayCamera?ut:Ne;if(!a.frustumCulled||a.intersectsFrustum(me)){const se=Z.update(a),pe=a.material;if(b&&(a.boundingSphere!==void 0?(a.boundingSphere===null&&a.computeBoundingSphere(),st.copy(a.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),st.copy(se.boundingSphere.center)),st.applyMatrix4(a.matrixWorld).applyMatrix4(Je)),Array.isArray(pe)){const ve=se.groups;for(let Pe=0,ye=ve.length;Pe<ye;Pe++){const ge=ve[Pe],Fe=pe[ge.materialIndex];Fe&&Fe.visible&&C.push(a,se,Fe,N,st.z,ge,m)}}else pe.visible&&C.push(a,se,pe,N,st.z,null,m)}}}const fe=a.children;for(let me=0,se=fe.length;me<se;me++)Hn(fe[me],m,N,b)}function gi(a,m,N,b){const{opaque:L,transmissive:fe,transparent:me}=a;S.setupLightsView(N),nt===!0&&H.setGlobalState(I.clippingPlanes,N),b&&ue.viewport(ie.copy(b)),L.length>0&&An(L,m,N),fe.length>0&&An(fe,m,N),me.length>0&&An(me,m,N),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Mi(a,m,N,b){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[b.id]===void 0){const ge=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[b.id]=new Dt(1,1,{generateMipmaps:!0,type:ge?Bt:It,minFilter:$t,samples:Math.max(4,$e.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}const fe=S.state.transmissionRenderTarget[b.id],me=b.viewport||ie;fe.setSize(me.z*I.transmissionResolutionScale,me.w*I.transmissionResolutionScale);const se=I.getRenderTarget(),pe=I.getActiveCubeFace(),ve=I.getActiveMipmapLevel();I.setRenderTarget(fe),I.getClearColor(W),he=I.getClearAlpha(),he<1&&I.setClearColor(16777215,.5),I.clear(),Tt&&_.render(N);const Pe=I.toneMapping;I.toneMapping=Ot;const ye=b.viewport;if(b.viewport!==void 0&&(b.viewport=void 0),S.setupLightsView(b),nt===!0&&H.setGlobalState(I.clippingPlanes,b),An(a,N,b),Ce.updateMultisampleRenderTarget(fe),Ce.updateRenderTargetMipmap(fe),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Fe=0,tt=m.length;Fe<tt;Fe++){const ze=m[Fe],{object:Xe,geometry:dt,material:Me,group:ht}=ze;if(Me.side===Ft&&Xe.layers.test(b.layers)){const Ge=Me.side;Me.side=St,Me.needsUpdate=!0,Ei(Xe,N,b,dt,Me,ht),Me.side=Ge,Me.needsUpdate=!0,ge=!0}}ge===!0&&(Ce.updateMultisampleRenderTarget(fe),Ce.updateRenderTargetMipmap(fe))}I.setRenderTarget(se,pe,ve),I.setClearColor(W,he),ye!==void 0&&(b.viewport=ye),I.toneMapping=Pe}function An(a,m,N){const b=m.isScene===!0?m.overrideMaterial:null;for(let L=0,fe=a.length;L<fe;L++){const me=a[L],{object:se,geometry:pe,group:ve}=me;let Pe=me.material;Pe.allowOverride===!0&&b!==null&&(Pe=b),se.layers.test(N.layers)&&Ei(se,m,N,pe,Pe,ve)}}function Ei(a,m,N,b,L,fe){z!==null&&L.isNodeMaterial&&z.setObject(a,L),a.onBeforeRender(I,m,N,b,L,fe),a.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,a.matrixWorld),a.normalMatrix.getNormalMatrix(a.modelViewMatrix),L.onBeforeRender(I,m,N,b,a,fe),L.transparent===!0&&L.side===Ft&&L.forceSinglePass===!1?(L.side=St,L.needsUpdate=!0,I.renderBufferDirect(N,m,b,L,a,fe),L.side=gn,L.needsUpdate=!0,I.renderBufferDirect(N,m,b,L,a,fe),L.side=Ft):I.renderBufferDirect(N,m,b,L,a,fe),a.onAfterRender(I,m,N,b,L,fe)}function vi(a){let m=0;for(const N of a)N.texture!==null&&m++;return m}function ln(a,m,N){m.isScene!==!0&&(m=xt);const b=Te.get(a),L=S.state.lights,fe=S.state.shadowsArray,me=L.state.version,se=X.getParameters(a,L.state,fe,m,N,S.state.lightProbeGridArray),pe=X.getProgramCacheKey(se);let ve=b.programs;b.environment=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?m.environment:null,b.fog=m.fog;const Pe=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap;b.envMap=d.get(a.envMap||b.environment,Pe),b.envMapRotation=b.environment!==null&&a.envMap===null?m.environmentRotation:a.envMapRotation,ve===void 0&&(a.addEventListener("dispose",He),ve=new Map,b.programs=ve,b.programVariants=new Map);let ye=ve.get(pe);if(ye!==void 0){if(b.currentProgram===ye&&b.lightsStateVersion===me)return xi(a,se),ye}else se.uniforms=X.getUniforms(a),z!==null&&a.isNodeMaterial&&z.build(a,N,se),a.onBeforeCompile(se,I),ye=X.acquireProgram(se,pe),ve.set(pe,ye),b.uniforms=se.uniforms;const ge=b.uniforms;return(!a.isShaderMaterial&&!a.isRawShaderMaterial||a.clipping===!0)&&(ge.clippingPlanes=H.uniform),xi(a,se),b.needsLights=za(a),b.lightsStateVersion=me,b.needsLights&&(ge.ambientLightColor.value=L.state.ambient,ge.lightProbe.value=L.state.probe,ge.sunLights.value=L.state.sun,ge.sunLightShadows.value=L.state.sunShadow,ge.directionalLights.value=L.state.directional,ge.directionalLightShadows.value=L.state.directionalShadow,ge.spotLights.value=L.state.spot,ge.spotLightShadows.value=L.state.spotShadow,ge.rectAreaLights.value=L.state.rectArea,ge.ltc_1.value=L.state.rectAreaLTC1,ge.ltc_2.value=L.state.rectAreaLTC2,ge.pointLights.value=L.state.point,ge.pointLightShadows.value=L.state.pointShadow,ge.hemisphereLights.value=L.state.hemi,ge.sunShadowMatrix.value=L.state.sunShadowMatrix,ge.sunShadowCascade.value=L.state.sunShadowCascade,ge.directionalShadowMatrix.value=L.state.directionalShadowMatrix,ge.spotLightMatrix.value=L.state.spotLightMatrix,ge.spotLightMap.value=L.state.spotLightMap,ge.pointShadowMatrix.value=L.state.pointShadowMatrix),b.numLightProbeGrids=vi(S.state.lightProbeGridArray),b.currentProgram=ye,b.uniformsList=null,ye}function ka(a,m,N,b,L){const fe=Te.get(a),me=fe.currentProgram.id+","+b+","+L;let se=fe.programVariants.get(me);return se===void 0?(se=ln(a,m,N),fe.programVariants.set(me,se)):(fe.currentProgram=se,fe.uniformsList=null,fe.outputColorSpace=b,fe.toneMapping=L),se}function Si(a){if(a.uniformsList===null){const m=a.currentProgram.getUniforms();a.uniformsList=In.seqWithValue(m.seq,a.uniforms)}return a.uniformsList}function xi(a,m){const N=Te.get(a);N.outputColorSpace=m.outputColorSpace,N.batching=m.batching,N.batchingColor=m.batchingColor,N.instancing=m.instancing,N.instancingColor=m.instancingColor,N.instancingMorph=m.instancingMorph,N.skinning=m.skinning,N.morphTargets=m.morphTargets,N.morphNormals=m.morphNormals,N.morphColors=m.morphColors,N.morphTargetsCount=m.morphTargetsCount,N.numClippingPlanes=m.numClippingPlanes,N.numIntersection=m.numClipIntersection,N.vertexAlphas=m.vertexAlphas,N.vertexTangents=m.vertexTangents,N.toneMapping=m.toneMapping}function Wa(a,m,N,b,L){m.isScene!==!0&&(m=xt),Ce.resetTextureUnits();const fe=m.fog,me=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?m.environment:null,se=le===null?I.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:et.workingColorSpace,pe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,ve=d.get(b.envMap||me,pe),Pe=b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,ye=!!N.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),ge=!!N.morphAttributes.position,Fe=!!N.morphAttributes.normal,tt=!!N.morphAttributes.color;let ze=Ot;b.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ze=I.toneMapping);const Xe=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,dt=Xe!==void 0?Xe.length:0,Me=Te.get(b),ht=S.state.lights;if(nt===!0&&(mt===!0||a!==j)){const je=a===j&&b.id===K;H.setState(b,a,je)}let Ge=!1,qt=!1;b.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==ht.state.version||L.isBatchedMesh&&Me.batching===!1||!L.isBatchedMesh&&Me.batching===!0||L.isBatchedMesh&&Me.batchingColor===!0&&L._colorsTexture===null||L.isBatchedMesh&&Me.batchingColor===!1&&L._colorsTexture!==null||L.isInstancedMesh&&Me.instancing===!1||!L.isInstancedMesh&&Me.instancing===!0||L.isSkinnedMesh&&Me.skinning===!1||!L.isSkinnedMesh&&Me.skinning===!0||L.isInstancedMesh&&Me.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Me.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Me.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Me.instancingMorph===!1&&L.morphTexture!==null||Me.envMap!==ve||b.fog===!0&&Me.fog!==fe||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==H.numPlanes||Me.numIntersection!==H.numIntersection)||Me.vertexAlphas!==Pe||Me.vertexTangents!==ye||Me.morphTargets!==ge||Me.morphNormals!==Fe||Me.morphColors!==tt||Me.morphTargetsCount!==dt||Me.numLightProbeGrids!==vi(S.state.lightProbeGridArray)?Ge=!0:(Me.outputColorSpace!==se||Me.toneMapping!==ze)&&(qt=!0):(Ge=!0,Me.__version=b.version);let pt=Me.currentProgram;(Ge===!0||qt===!0)&&(pt=qt===!0?ka(b,m,L,se,ze):ln(b,m,L),z&&b.isNodeMaterial&&z.onUpdateProgram(b,pt,Me));let Rn=!1,Ht=!1,Yt=!1;const Be=pt.getUniforms(),lt=Me.uniforms;if(ue.useProgram(pt.program)&&(Rn=!0,Ht=!0,Yt=!0),b.id!==K&&(K=b.id,Ht=!0),Rn||j!==a){ue.buffers.depth.getReversed()&&a.reversedDepth!==!0&&(a._reversedDepth=!0,a.updateProjectionMatrix()),Be.setValue(x,"projectionMatrix",a.projectionMatrix),Be.setValue(x,"viewMatrix",a.matrixWorldInverse);const ft=Be.map.cameraPosition;ft!==void 0&&ft.setValue(x,Pt.setFromMatrixPosition(a.matrixWorld)),$e.logarithmicDepthBuffer&&Be.setValue(x,"logDepthBufFC",2/(Math.log(a.far+1)/Math.LN2)),(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)&&Be.setValue(x,"isOrthographic",a.isOrthographicCamera===!0),j!==a&&(j=a,Ht=!0,Yt=!0)}if(Me.needsLights&&(ht.state.sunShadowMap.length>0&&Be.setValue(x,"sunShadowMap",ht.state.sunShadowMap,Ce),ht.state.directionalShadowMap.length>0&&Be.setValue(x,"directionalShadowMap",ht.state.directionalShadowMap,Ce),ht.state.spotShadowMap.length>0&&Be.setValue(x,"spotShadowMap",ht.state.spotShadowMap,Ce),ht.state.pointShadowMap.length>0&&Be.setValue(x,"pointShadowMap",ht.state.pointShadowMap,Ce)),L.isSkinnedMesh){Be.setOptional(x,L,"bindMatrix"),Be.setOptional(x,L,"bindMatrixInverse");const je=L.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Be.setValue(x,"boneTexture",je.boneTexture,Ce))}L.isBatchedMesh&&(Be.setOptional(x,L,"batchingTexture"),Be.setValue(x,"batchingTexture",L._matricesTexture,Ce),Be.setOptional(x,L,"batchingIdTexture"),Be.setValue(x,"batchingIdTexture",L._indirectTexture,Ce),Be.setOptional(x,L,"batchingColorTexture"),L._colorsTexture!==null&&Be.setValue(x,"batchingColorTexture",L._colorsTexture,Ce));const bt=N.morphAttributes;if((bt.position!==void 0||bt.normal!==void 0||bt.color!==void 0)&&k.update(L,N,pt),(Ht||Me.receiveShadow!==L.receiveShadow)&&(Me.receiveShadow=L.receiveShadow,Be.setValue(x,"receiveShadow",L.receiveShadow)),(b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial)&&b.envMap===null&&m.environment!==null&&(lt.envMapIntensity.value=m.environmentIntensity),lt.dfgLUT!==void 0&&(lt.dfgLUT.value=fd()),Ht){if(Be.setValue(x,"toneMappingExposure",I.toneMappingExposure),Me.needsLights&&Xa(lt,Yt),fe&&b.fog===!0&&te.refreshFogUniforms(lt,fe),te.refreshMaterialUniforms(lt,b,_e,Re,S.state.transmissionRenderTarget[a.id]),Me.needsLights&&Me.numLightProbeGrids>0){const je=v;let ft=0;for(const yt of S.state.lightProbeGridArray)yt.texture!==null&&(je.textures[ft]=yt.texture,je.min[ft]=yt.boundingBox.min,je.max[ft]=yt.boundingBox.max,je.resolution[ft]=yt.resolution,ft++);for(const yt in je)je[yt].length=ft;lt.probesSH.value=je.textures,lt.probesMin.value=je.min,lt.probesMax.value=je.max,lt.probesResolution.value=je.resolution}In.upload(x,Si(Me),lt,Ce)}if(b.isShaderMaterial&&b.uniformsNeedUpdate===!0&&(In.upload(x,Si(Me),lt,Ce),b.uniformsNeedUpdate=!1),b.isSpriteMaterial&&Be.setValue(x,"center",L.center),Be.setValue(x,"modelViewMatrix",L.modelViewMatrix),Be.setValue(x,"normalMatrix",L.normalMatrix),Be.setValue(x,"modelMatrix",L.matrixWorld),b.uniformsGroups!==void 0){const je=b.uniformsGroups;for(let ft=0,yt=je.length;ft<yt;ft++){const Ai=je[ft];Se.update(Ai,pt),Se.bind(Ai,pt)}}return pt}function Xa(a,m){a.ambientLightColor.needsUpdate=m,a.lightProbe.needsUpdate=m,a.sunLights.needsUpdate=m,a.sunLightShadows.needsUpdate=m,a.directionalLights.needsUpdate=m,a.directionalLightShadows.needsUpdate=m,a.pointLights.needsUpdate=m,a.pointLightShadows.needsUpdate=m,a.spotLights.needsUpdate=m,a.spotLightShadows.needsUpdate=m,a.rectAreaLights.needsUpdate=m,a.hemisphereLights.needsUpdate=m}function za(a){return a.isMeshLambertMaterial||a.isMeshToonMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isShadowMaterial||a.isShaderMaterial&&a.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(a,m,N){const b=Te.get(a);b.__autoAllocateDepthBuffer=a.resolveDepthBuffer===!1,b.__autoAllocateDepthBuffer===!1&&(b.__useRenderToTexture=!1),Te.get(a.texture).__webglTexture=m,Te.get(a.depthTexture).__webglTexture=b.__autoAllocateDepthBuffer?void 0:N,b.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(a,m){const N=Te.get(a);N.__webglFramebuffer=m,N.__useDefaultFramebuffer=m===void 0},this.setRenderTarget=function(a,m=0,N=0){le=a,Y=m,V=N;let b=null,L=!1,fe=!1;if(a){const se=Te.get(a);if(se.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(x.FRAMEBUFFER,se.__webglFramebuffer),ie.copy(a.viewport),Ae.copy(a.scissor),De=a.scissorTest,ue.viewport(ie),ue.scissor(Ae),ue.setScissorTest(De),K=-1;return}else if(se.__webglFramebuffer===void 0)Ce.setupRenderTarget(a);else if(se.__hasExternalTextures)Ce.rebindTextures(a,Te.get(a.texture).__webglTexture,Te.get(a.depthTexture).__webglTexture);else if(a.depthBuffer){const Pe=a.depthTexture;if(se.__boundDepthTexture!==Pe){if(Pe!==null&&Te.has(Pe)&&(a.width!==Pe.image.width||a.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(a)}}const pe=a.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(fe=!0);const ve=Te.get(a).__webglFramebuffer;a.isWebGLCubeRenderTarget?(Array.isArray(ve[m])?b=ve[m][N]:b=ve[m],L=!0):a.samples>0&&Ce.useMultisampledRTT(a)===!1?b=Te.get(a).__webglMultisampledFramebuffer:Array.isArray(ve)?b=ve[N]:b=ve,ie.copy(a.viewport),Ae.copy(a.scissor),De=a.scissorTest}else ie.copy(be).multiplyScalar(_e).floor(),Ae.copy(qe).multiplyScalar(_e).floor(),De=We;if(N!==0&&(b=$),ue.bindFramebuffer(x.FRAMEBUFFER,b)&&ue.drawBuffers(a,b),ue.viewport(ie),ue.scissor(Ae),ue.setScissorTest(De),L){const se=Te.get(a.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+m,se.__webglTexture,N)}else if(fe){const se=m;for(let pe=0;pe<a.textures.length;pe++){const ve=Te.get(a.textures[pe]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+pe,ve.__webglTexture,N,se)}}else if(a!==null&&N!==0){const se=Te.get(a.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,se.__webglTexture,N)}K=-1};function Ti(a){const m=Te.get(a);return(m.__readFormat!==a.format||m.__readType!==a.type)&&(m.__readFormat=a.format,m.__readType=a.type,m.__formatReadable=$e.textureFormatReadable(a.format),m.__typeReadable=$e.textureTypeReadable(a.type)),m}this.readRenderTargetPixels=function(a,m,N,b,L,fe,me,se=0){if(!(a&&a.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Te.get(a).__webglFramebuffer;if(a.isWebGLCubeRenderTarget&&me!==void 0&&(pe=pe[me],Array.isArray(pe)&&(pe=pe[0])),pe){ue.bindFramebuffer(x.FRAMEBUFFER,pe);try{const ve=a.textures[se],Pe=ve.format,ye=ve.type;a.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+se);const ge=Ti(ve);if(ge.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}m>=0&&m<=a.width-b&&N>=0&&N<=a.height-L&&x.readPixels(m,N,b,L,ee.convert(Pe),ee.convert(ye),fe)}finally{const ve=le!==null?Te.get(le).__webglFramebuffer:null;ue.bindFramebuffer(x.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(a,m,N,b,L,fe,me,se=0){if(!(a&&a.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Te.get(a).__webglFramebuffer;if(a.isWebGLCubeRenderTarget&&me!==void 0&&(pe=pe[me],Array.isArray(pe)&&(pe=pe[0])),pe)if(m>=0&&m<=a.width-b&&N>=0&&N<=a.height-L){ue.bindFramebuffer(x.FRAMEBUFFER,pe);const ve=a.textures[se],Pe=ve.format,ye=ve.type;a.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+se);const ge=Ti(ve);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Fe=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,Fe),x.bufferData(x.PIXEL_PACK_BUFFER,fe.byteLength,x.STREAM_READ),x.readPixels(m,N,b,L,ee.convert(Pe),ee.convert(ye),0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null);const tt=le!==null?Te.get(le).__webglFramebuffer:null;ue.bindFramebuffer(x.FRAMEBUFFER,tt);const ze=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await Za(x,ze,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,Fe),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,fe),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),x.deleteBuffer(Fe),x.deleteSync(ze),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(a,m=null,N=0){const b=Math.pow(2,-N),L=Math.floor(a.image.width*b),fe=Math.floor(a.image.height*b),me=m!==null?m.x:0,se=m!==null?m.y:0;Ce.setTexture2D(a,0),x.copyTexSubImage2D(x.TEXTURE_2D,N,0,0,me,se,L,fe),ue.unbindTexture()},this.copyTextureToTexture=function(a,m,N=null,b=null,L=0,fe=0){let me,se,pe,ve,Pe,ye,ge,Fe,tt;const ze=a.isCompressedTexture?a.mipmaps[fe]:a.image;if(N!==null)me=N.max.x-N.min.x,se=N.max.y-N.min.y,pe=N.isBox3?N.max.z-N.min.z:1,ve=N.min.x,Pe=N.min.y,ye=N.isBox3?N.min.z:0;else{const Be=Math.pow(2,-L);me=Math.floor(ze.width*Be),se=Math.floor(ze.height*Be),a.isDataArrayTexture?pe=ze.depth:a.isData3DTexture?pe=Math.floor(ze.depth*Be):pe=1,ve=0,Pe=0,ye=0}b!==null?(ge=b.x,Fe=b.y,tt=b.z):(ge=0,Fe=0,tt=0);const Xe=ee.convert(m.format),dt=ee.convert(m.type);let Me;m.isData3DTexture?(Ce.setTexture3D(m,0),Me=x.TEXTURE_3D):m.isDataArrayTexture||m.isCompressedArrayTexture?(Ce.setTexture2DArray(m,0),Me=x.TEXTURE_2D_ARRAY):(Ce.setTexture2D(m,0),Me=x.TEXTURE_2D),ue.activeTexture(x.TEXTURE0),ue.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,m.flipY),ue.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),ue.pixelStorei(x.UNPACK_ALIGNMENT,m.unpackAlignment);const ht=ue.getParameter(x.UNPACK_ROW_LENGTH),Ge=ue.getParameter(x.UNPACK_IMAGE_HEIGHT),qt=ue.getParameter(x.UNPACK_SKIP_PIXELS),pt=ue.getParameter(x.UNPACK_SKIP_ROWS),Rn=ue.getParameter(x.UNPACK_SKIP_IMAGES);ue.pixelStorei(x.UNPACK_ROW_LENGTH,ze.width),ue.pixelStorei(x.UNPACK_IMAGE_HEIGHT,ze.height),ue.pixelStorei(x.UNPACK_SKIP_PIXELS,ve),ue.pixelStorei(x.UNPACK_SKIP_ROWS,Pe),ue.pixelStorei(x.UNPACK_SKIP_IMAGES,ye);const Ht=a.isDataArrayTexture||a.isData3DTexture,Yt=m.isDataArrayTexture||m.isData3DTexture;if(a.isDepthTexture){const Be=Te.get(a),lt=Te.get(m),bt=Te.get(Be.__renderTarget),je=Te.get(lt.__renderTarget);ue.bindFramebuffer(x.READ_FRAMEBUFFER,bt.__webglFramebuffer),ue.bindFramebuffer(x.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let ft=0;ft<pe;ft++)Ht&&(x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Te.get(a).__webglTexture,L,ye+ft),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Te.get(m).__webglTexture,fe,tt+ft)),x.blitFramebuffer(ve,Pe,ve+me,Pe+se,ge,Fe,ge+me,Fe+se,x.DEPTH_BUFFER_BIT,x.NEAREST);ue.bindFramebuffer(x.READ_FRAMEBUFFER,null),ue.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(L!==0||a.isRenderTargetTexture||Te.has(a)){const Be=Te.get(a),lt=Te.get(m);ue.bindFramebuffer(x.READ_FRAMEBUFFER,A),ue.bindFramebuffer(x.DRAW_FRAMEBUFFER,Q);for(let bt=0;bt<pe;bt++)Ht?x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Be.__webglTexture,L,ye+bt):x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,Be.__webglTexture,L),Yt?x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,lt.__webglTexture,fe,tt+bt):x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,lt.__webglTexture,fe),L!==0?x.blitFramebuffer(ve,Pe,ve+me,Pe+se,ge,Fe,ge+me,Fe+se,x.COLOR_BUFFER_BIT,x.NEAREST):Yt?x.copyTexSubImage3D(Me,fe,ge,Fe,tt+bt,ve,Pe,me,se):x.copyTexSubImage2D(Me,fe,ge,Fe,ve,Pe,me,se);ue.bindFramebuffer(x.READ_FRAMEBUFFER,null),ue.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else Yt?a.isDataTexture||a.isData3DTexture?x.texSubImage3D(Me,fe,ge,Fe,tt,me,se,pe,Xe,dt,ze.data):m.isCompressedArrayTexture?x.compressedTexSubImage3D(Me,fe,ge,Fe,tt,me,se,pe,Xe,ze.data):x.texSubImage3D(Me,fe,ge,Fe,tt,me,se,pe,Xe,dt,ze):a.isDataTexture?x.texSubImage2D(x.TEXTURE_2D,fe,ge,Fe,me,se,Xe,dt,ze.data):a.isCompressedTexture?x.compressedTexSubImage2D(x.TEXTURE_2D,fe,ge,Fe,ze.width,ze.height,Xe,ze.data):x.texSubImage2D(x.TEXTURE_2D,fe,ge,Fe,me,se,Xe,dt,ze);ue.pixelStorei(x.UNPACK_ROW_LENGTH,ht),ue.pixelStorei(x.UNPACK_IMAGE_HEIGHT,Ge),ue.pixelStorei(x.UNPACK_SKIP_PIXELS,qt),ue.pixelStorei(x.UNPACK_SKIP_ROWS,pt),ue.pixelStorei(x.UNPACK_SKIP_IMAGES,Rn),fe===0&&m.generateMipmaps===!0&&m.mipmapsAutoUpdate===!0&&x.generateMipmap(Me),ue.unbindTexture()},this.initRenderTarget=function(a){Te.get(a).__webglFramebuffer===void 0&&Ce.setupRenderTarget(a)},this.initTexture=function(a){a.isCubeTexture?Ce.setTextureCube(a,0):a.isData3DTexture?Ce.setTexture3D(a,0):a.isDataArrayTexture||a.isCompressedArrayTexture?Ce.setTexture2DArray(a,0):Ce.setTexture2D(a,0),ue.unbindTexture()},this.resetState=function(){Y=0,V=0,le=null,ue.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(n),t.unpackColorSpace=et._getUnpackColorSpace()}}const Mt=Math.PI/180,Jn=2*Math.PI,ba=e=>(e%Jn+Jn)%Jn,Ca=Object.freeze({lat:60.1699,lon:24.9414}),li=e=>e/864e5-10957.5,Pa=e=>(23.4393-3563e-10*e)*Mt;function ld(e,n=Ca.lon){return ba((280.46061837+360.98564736629*li(e)+n)*Mt)}function Ua(e,n,t){const i=Math.cos(e)*Math.cos(n),f=Math.sin(e)*Math.cos(n),o=Math.sin(n);return{ascension:ba(Math.atan2(f*Math.cos(t)-o*Math.sin(t),i)),declination:Math.asin(f*Math.sin(t)+o*Math.cos(t))}}function mn({ascension:e,declination:n},t,{lat:i,lon:f}=Ca){const o=ld(t,f)-e,l=i*Mt,h=Math.cos(n),P=Math.sin(n);return[-h*Math.sin(o),P*Math.sin(l)+h*Math.cos(l)*Math.cos(o),-(P*Math.cos(l)-h*Math.sin(l)*Math.cos(o))]}function La(e){const n=(357.529+.98560028*e)*Mt;return(280.459+.98564736*e+1.915*Math.sin(n)+.02*Math.sin(2*n))*Mt}function wa(e,n){const t=li(e);return mn(Ua(La(t),0,Pa(t)),e,n)}function cd(e,n){const t=li(e),i=(218.316+13.176396*t)*Mt,f=(134.963+13.064993*t)*Mt,o=(93.272+13.22935*t)*Mt,l=(297.85+12.190749*t)*Mt,h=(357.529+.98560028*t)*Mt,P=i+Mt*(6.289*Math.sin(f)+1.274*Math.sin(2*l-f)+.658*Math.sin(2*l)+.214*Math.sin(2*f)-.186*Math.sin(h)-.114*Math.sin(2*o)),T=Mt*(5.128*Math.sin(o)+.281*Math.sin(f+o)+.278*Math.sin(f-o)+.173*Math.sin(2*l-o)),[B,D,E]=mn(Ua(P,T,Pa(t)),e,n),M=.0166*Math.hypot(B,E),R=Math.cos(Math.asin(D)-M)/Math.max(1e-6,Math.hypot(B,E)),F=Math.acos(Math.cos(P-La(t))*Math.cos(T));return{direction:[B*R,Math.sin(Math.asin(D)-M),E*R],illuminated:(1-Math.cos(F))/2}}function Ia([,e]){const n=Math.asin(Math.max(-1,Math.min(1,e)))/Mt;return n<-1?n:n+1.02/Math.tan((n+10.3/(n+5.11))*Mt)/60}function dd(e,n){const t=Math.PI/2;return[...mn({ascension:0,declination:0},e,n),...mn({ascension:t,declination:0},e,n),...mn({ascension:0,declination:t},e,n)]}function wd(e,n,t,i=864e5){const f=P=>Ia(wa(P,t))-n,l={};let h=f(e);for(let P=e+6e5;P<=e+i;P+=6e5){const T=f(P);if(h<0!=T<0){let B=P-6e5,D=P;for(;D-B>1e3;){const M=(B+D)/2;f(M)<0==h<0?B=M:D=M}const E=h<0?"rise":"set";l[E]??(l[E]=D)}h=T}return l}const Un=[{at:-12,away:[.122,.196,.321],glow:[.335,.232,.262],zenith:[.018,.035,.092],sun:[0,0,0],ambient:[.17,.24,.42],photo:0,veil:0},{at:-7,away:[.17,.225,.375],glow:[.5,.31,.32],zenith:[.05,.105,.27],sun:[0,0,0],ambient:[.27,.36,.6],photo:0,veil:.05},{at:-3.5,away:[.33,.37,.56],glow:[.82,.47,.35],zenith:[.12,.21,.45],sun:[0,0,0],ambient:[.45,.53,.77],photo:0,veil:.2},{at:-.8,away:[.49,.46,.61],glow:[.98,.55,.3],zenith:[.18,.27,.49],sun:[.1,.035,.01],ambient:[.58,.63,.82],photo:0,veil:.5},{at:1.5,away:[.62,.58,.69],glow:[1,.66,.37],zenith:[.23,.335,.56],sun:[1.75,.86,.34],ambient:[.66,.71,.87],photo:0,veil:.85},{at:6,away:[.68,.71,.79],glow:[1,.79,.53],zenith:[.24,.41,.65],sun:[1.85,1.32,.78],ambient:[.79,.83,.95],photo:.05,veil:.7},{at:14,away:[.66,.76,.85],glow:[1,.86,.65],zenith:[.21,.44,.7],sun:[1.35,1.13,.86],ambient:[.92,.94,.99],photo:.45,veil:.2},{at:32,away:[.64,.77,.87],glow:[.99,.88,.716],zenith:[.176,.451,.722],sun:[1,1,1],ambient:[1,1,1],photo:1,veil:0}],pd=(e,n,t)=>Array.isArray(e)?e.map((i,f)=>i+(n[f]-i)*t):e+(n-e)*t,ci=(e,n,t)=>{const i=Math.min(1,Math.max(0,(t-e)/(n-e)));return i*i*(3-2*i)};function Da(e){let n=1;for(;n<Un.length-1&&e>Un[n].at;)n++;const t=Un[n-1],i=Un[n],f=Math.min(1,Math.max(0,(e-t.at)/(i.at-t.at))),o={};for(const l of Object.keys(t))l!=="at"&&(o[l]=pd(t[l],i[l],f));return o}const Na=e=>ci(-10,-4.5,e),ya=e=>1-ci(-4.2,-.6,e),hd=e=>1-ci(-13,-5,e),Fa={value:!1},Oa=[.72,1,.54],_d=Math.hypot(...Oa),Wt=Object.freeze(Oa.map(e=>e/_d)),md="vec3(.53517,.743294,.401379)",pn=Da(90),Lt=e=>({value:new Float32Array(e)}),ct={dayMix:{value:0},lampMix:{value:1},sunRay:Lt(Wt),sunSide:Lt([.8,.6]),sunLight:Lt(pn.sun),skyLight:Lt(pn.ambient),skyAway:Lt(pn.away),skyGlow:Lt(pn.glow),skyZenith:Lt(pn.zenith),skyParams:Lt([1,0,1,0])},Sn={moonRay:Lt([0,-1,0]),starFrame:Lt([1,0,0,0,1,0,0,0,1])};let di=0;const tn={mix:0,lamps:1,elevation:90,ray:[...Wt]},Id=()=>di,gd=()=>{di++},Md=()=>ct.lampMix.value>0,Ed=()=>Md()&&ct.dayMix.value>0,Dd=()=>ct.skyParams.value[2]===1;function pi(e,n,t,i,f,o){const l=Da(n);ct.sunRay.value.set(e);const h=Math.hypot(e[0],e[2])||1;ct.sunSide.value.set([e[0]/h,e[2]/h]),ct.sunLight.value.set(l.sun),ct.skyLight.value.set(l.ambient),ct.skyAway.value.set(l.away),ct.skyGlow.value.set(l.glow),ct.skyZenith.value.set(l.zenith),ct.skyParams.value.set([l.photo,l.veil,f,o]),ct.dayMix.value=t,ct.lampMix.value=i,Fa.value=t>.5;const P=e.reduce((T,B,D)=>T+B*tn.ray[D],0);return Math.abs(t-tn.mix)<.012&&Math.abs(n-tn.elevation)<.12&&P>.999995&&t===0==(tn.mix===0)&&i===0==(tn.lamps===0)?!1:(Object.assign(tn,{mix:t,lamps:i,elevation:n,ray:e}),di++,!0)}function Nd(e){return Sn.moonRay.value.set([0,-1,0]),pi([...Wt],90,e?1:0,e?0:1,1,0)}function yd(e){const[n,t,i]=ct.sunRay.value,f=.7,o=M=>M*180/Math.PI,l=Math.atan2(Wt[2],Wt[0]),h=o(Math.asin(Wt[1])),P=ct.dayMix.value?o(Math.asin(t)):-13,T=ct.dayMix.value?Math.atan2(i,n):l-f,B=e?h:-13,D=e?l:T+f,E=e?Math.atan2(Math.sin(D-T),Math.cos(D-T)):D-T;return Sn.moonRay.value.set([0,-1,0]),M=>{const R=P+(B-P)*M,F=R*Math.PI/180,c=T+E*M,u=[Math.cos(F)*Math.cos(c),Math.sin(F),Math.cos(F)*Math.sin(c)],g=u.reduce((w,v,C)=>w+v*Wt[C],0);return pi(u,R,Na(R),ya(R),Math.min(.99,Math.max(0,(g-.95)/.05)),0)}}function Fd(e){const n=wa(e),t=Ia(n);Sn.moonRay.value.set(cd(e).direction),Sn.starFrame.value.set(dd(e));const i=n.reduce((o,l,h)=>o+l*Wt[h],0),f=Math.min(.99,Math.max(0,(i-.95)/.05));return pi(n,t,Na(t),ya(t),f,hd(t))}const fn={value:0},vd=()=>fn.value>0;let xn=0,Dr=0,jn=0;const Od=e=>Number.isFinite(e)&&e>0?Math.min(1,.25+.75*e/12):0;function Bd(e,n=!1){xn=e,n&&Ba(e)}const Gd=()=>xn!==fn.value;function Ba(e){fn.value=e,(Math.abs(e-jn)>.03||e!==jn&&e===xn)&&(jn=e,gd())}function Hd(e){const n=Math.min(100,Math.max(0,e-Dr))/1e3;Dr=e;const t=xn-fn.value;if(!t)return;const i=n/(t>0?8:3);Ba(Math.abs(t)<=i?xn:fn.value+Math.sign(t)*i)}const Vd=`
#ifdef SNOW
// Patches join up as the cover grows. \`at\` is in metres.
float snowPatch(vec2 at){
 float drift=.5+.25*sin(dot(at,vec2(.41,.23))+1.3*sin(at.y*.17))+.25*sin(dot(at,vec2(-.19,.37))+1.7*sin(at.x*.11));
 return smoothstep(0.,.35,snowCover*1.35-drift);
}
// Colour under the current rig. At night snow returns the lamp light that
// already reached the surface below it.
vec3 snowTone(vec3 below,float sun){
 return daylight?mix(vec3(.60,.69,.82),vec3(.93,.92,.90),sun)
   :vec3(.125,.165,.255)+below*vec3(1.30,1.16,1.02);
}
vec3 snowOn(vec3 c,vec3 n,float sun,vec2 at){
 float lie=smoothstep(.45,.80,n.y);
 if(lie<=0.)return c;
 return mix(c,snowTone(c,clamp(sun,0.,1.)),lie*snowPatch(at)*.94);
}
#endif
`,Sd={daylight:Fa,...ct,...Sn,snowCover:fn},Nr=`
uniform float dayMix,lampMix;
uniform vec3 sunRay,sunLight,skyLight,skyAway,skyGlow,skyZenith,moonRay;
uniform vec4 skyParams;
uniform vec2 sunSide;
uniform mat3 starFrame;

float sunHit=.3,sunUsed=.3;

float selfLit=0.;
#define sunVector (daylight?sunRay:${md})


vec2 sunThrow(){
vec2 d=-sunRay.xz/max(.04,sunRay.y);
return d*min(1.,1.3/length(d));
}
`,xd="sunHit=sunUsed=.3;selfLit=0.;",yr=/\bvoid\s+main\s*\(\s*(?:void)?\s*\)/g,si=/\b(?:daylight|sunVector|dayMix|lampMix|sunRay|skyLight|sunLight|skyParams|sunSide|starFrame|moonRay|sunThrow)\b/;function Td(e){const n=[],t=e.replace(/\/\/[^\n]*/g,"");for(const[,i,f]of t.matchAll(new RegExp("(?<=^|[;}\\n])\\s*varying\\s+(float|vec[234])\\s+([^;]+);","g")))for(const o of f.split(","))n.push({type:i,name:o.trim()});return n}function Ad(e,n,t=!1){if(!si.test(e))return e;const i=e.replace(/uniform\s+bool\s+daylight\s*;|const\s+bool\s+daylight\s*=\s*true\s*;/g,"").replace(/uniform\s+bool\s+daylight\s*,/g,"uniform bool ");if(!t)return"uniform bool daylight;"+Nr+i;const f=e.match(yr);if((f==null?void 0:f.length)!==1)throw Error("Expected one shader entry point");const o=n==="fragment"?[{type:"vec4",name:"gl_FragColor"}]:Td(e),l=o.map(({type:T},B)=>`${T} sum${B}=${T}(0.);`).join(""),h=n==="fragment"?`if(daylight)sum0=gl_FragColor;else{
vec4 lamps=gl_FragColor;

float gain=dot(lampMix*lamps.rgb-sum0.rgb,vec3(.3,.6,.1));
vec3 dusk=mix(max(sum0.rgb,lampMix*lamps.rgb),lamps.rgb,lampMix*smoothstep(-.04,.10,gain));
sum0=mix(lamps,vec4(dusk,sum0.a),dayMix);
}`:o.map(({name:T},B)=>`sum${B}+=share*${T};`).join(""),P=o.map(({name:T},B)=>`${T}=sum${B};`).join("");return`bool daylight;${Nr}${i.replace(yr,"void litMain()")}
void main(){
 ${l}
for(int rig=0;rig<2;rig++){
float share=rig==0?dayMix:${n==="fragment"?"lampMix":"1.-dayMix"};
if(share<=0.)continue;
daylight=rig==0;
  ${xd}
litMain();
  ${h}
}
 ${P}
}`}const Fr=new Map;function Or(e,n,t){const i=n+t+e;let f=Fr.get(i);return f===void 0&&Fr.set(i,f=Ad(e,n,t)),f}let Nt=!1,Xt=!1;const Ga=e=>/\bSNOW\b/.test(e.fragmentShader)||/\bSNOW\b/.test(e.vertexShader),Rd=`#define SNOW
uniform float snowCover;
`;function bd(e){const n=Or(e.vertexShader,"vertex",Nt),t=Or(e.fragmentShader,"fragment",Nt);if(n===e.vertexShader&&t===e.fragmentShader)return;const i=Xt&&Ga(e)?Rd:"";e.vertexShader=i+n,e.fragmentShader=i+t,Object.assign(e.uniforms,Sd)}const Jt=new Map,Ha=({target:e})=>{e.removeEventListener("dispose",Ha),Jt.delete(e)},Br=new WeakSet;function Cd(){let e=Jt.has(this);return!e&&!Br.has(this)&&(e=si.test(this.fragmentShader)||si.test(this.vertexShader),e||Br.add(this)),e&&!Jt.has(this)&&(Jt.set(this,Ga(this)),this.addEventListener("dispose",Ha)),this.onBeforeCompile.toString()+(e&&Nt?"dusk":"")+(Xt&&Jt.get(this)?"snow":"")}function kd(){const e=Ed(),n=vd();if(!(Nt===e&&Xt===n)){for(const[t,i]of Jt)(Nt!==e||i)&&(t.needsUpdate=!0);Nt=e,Xt=n}}const Wd=()=>({dusk:Nt,snow:Xt});function Xd(e,n){const t={dusk:Nt,snow:Xt};({dusk:Nt,snow:Xt}=e);try{n()}finally{({dusk:Nt,snow:Xt}=t)}}const zd=Jt;zt.prototype.onBeforeCompile=bd;zt.prototype.customProgramCacheKey=Cd;const Pd=!pa(),Fn=new ud({canvas:document.getElementById("city"),antialias:!1,powerPreference:"default"});Fn.sceneSamples=Pd?Math.min(4,Fn.capabilities.maxSamples):0;_o(Fn.getContext());pa()&&(Fn.outputColorSpace=fi);export{Hd as A,kd as B,Wd as C,wt as S,de as U,ui as W,Xd as a,Id as b,wd as c,Fa as d,Ia as e,wa as f,Da as g,Na as h,Od as i,pa as j,Dd as k,zd as l,cd as m,Vd as n,Md as o,bd as p,Ed as q,Nd as r,ct as s,Ld as t,Fd as u,yd as v,Fn as w,Bd as x,po as y,Gd as z};
