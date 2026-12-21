import{U as Ut,c as ra,N as Dt,S as aa,C as Qe,M as $t,R as oa,e as Ze,w as Ve,V as Et,l as ri,F as sa,a as _r,W as ai,b as Lt,d as et,L as Wt,H as Nt,D as wt,B as Mt,f as on,g as We,p as fa,h as oi,i as ua,j as la,A as tn,O as ca,k as da,m as pa,n as ha,o as _a,q as ma,r as Ea,s as ga,t as Ma,u as va,v as Sa,x as xa,y as Ta,z as Aa,Z as Ra,E as ba,G as Bn,I as Ca,J as Cn,K as Rt,P as pn,Q as Pa,T as kt,X as Ua,Y as La,_ as mr,$ as Ia,a0 as Er,a1 as wa,a2 as gr,a3 as Da,a4 as Oe,a5 as Na,a6 as Fa,a7 as ya,a8 as Zt,a9 as gt,aa as Mr,ab as Oa,ac as zt,ad as mn,ae as Ba,af as Yt,ag as rn,ah as Qt,ai as sn,aj as Ot,ak as fn,al as vr,am as Kt,an as si,ao as Ga,ap as Ha,aq as Xt,ar as Jt,as as Ke,at as Va,au as Pn,av as Wa,aw as Un,ax as Bt,ay as ka,az as Xa,aA as za,aB as qt,aC as Sr,aD as xr,aE as Tr,aF as Mn,aG as Ar,aH as Rr,aI as Ka,aJ as qa,aK as Ya,aL as $a,aM as Za,aN as Qa,aO as Ja,aP as ja,aQ as fi,aR as eo,aS as En,aT as to,aU as ui,aV as li,aW as ci,aX as no,aY as di,aZ as io,a_ as Xn,a$ as Gn,b0 as br,b1 as Cr,b2 as Pr,b3 as Hn,b4 as Ur,b5 as ro,b6 as ao,b7 as oo,b8 as so,b9 as Lr,ba as fo,bb as uo,bc as lo,bd as Ln,be as In,bf as wn,bg as Dn,bh as pi,bi as hi,bj as _i,bk as mi,bl as Ei,bm as gi,bn as Mi,bo as vi,bp as Si,bq as Vn,br as xi,bs as Ti,bt as Ai,bu as Ri,bv as bi,bw as Ci,bx as Pi,by as Ui,bz as Li,bA as Ii,bB as wi,bC as Di,bD as Ni,bE as Fi,bF as yi,bG as Oi,bH as Bi,bI as Gi,bJ as Hi,bK as Vi,bL as Wn,bM as Wi,bN as Ir,bO as ki,bP as wr,bQ as co,bR as po,bS as Xi,bT as mt,bU as ho,bV as Dr,bW as Nr,bX as Fr,bY as yr,bZ as Or,b_ as Br,b$ as Gr,c0 as Nn,c1 as Fn,c2 as zn,c3 as vn,c4 as un,c5 as _o,c6 as mo,c7 as Eo,c8 as go,c9 as Mo,ca as vo,cb as So,cc as xo,cd as To,ce as Ao}from"./core-CVm3kkks.js";var dr,pr;const Ro=((pr=(dr=globalThis.matchMedia)==null?void 0:dr.call(globalThis,"(pointer: coarse) and (hover: none)"))==null?void 0:pr.matches)===!0;function Hr(e=navigator,n=Ro){return Vr||n||e.hardwareConcurrency<=4||e.deviceMemory<=4}function bo(e){return/SwiftShader|llvmpipe|Microsoft Basic Render|Intel.*(?:UHD|HD Graphics|Iris)|AMD Radeon\(TM\) Graphics/i.test(e)}let Vr=!1;function Co(e){const n=e.getExtension("WEBGL_debug_renderer_info");Vr=!!n&&bo(e.getParameter(n.UNMASKED_RENDERER_WEBGL))}var hr;const Ac=((hr=globalThis.navigator)==null?void 0:hr.vendor)==="Apple Computer, Inc.";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Wr(){let e=null,n=!1,t=null,i=null;function u(s,d){i=e.requestAnimationFrame(u),t(s,d)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(u),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(s){t=s},setContext:function(s){e=s}}}function Po(e){const n=new WeakMap;function t(_,D){const R=_.array,X=_.usage,F=R.byteLength,S=e.createBuffer();e.bindBuffer(D,S),e.bufferData(D,R,X),_.onUploadCallback();let v;if(R instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&R instanceof Float16Array)v=e.HALF_FLOAT;else if(R instanceof Uint16Array)_.isFloat16BufferAttribute?v=e.HALF_FLOAT:v=e.UNSIGNED_SHORT;else if(R instanceof Int16Array)v=e.SHORT;else if(R instanceof Uint32Array)v=e.UNSIGNED_INT;else if(R instanceof Int32Array)v=e.INT;else if(R instanceof Int8Array)v=e.BYTE;else if(R instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(R instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+R);return{buffer:S,type:v,bytesPerElement:R.BYTES_PER_ELEMENT,version:_.version,size:F}}function i(_,D,R){const X=D.array,F=D.updateRanges;if(e.bindBuffer(R,_),F.length===0)e.bufferSubData(R,0,X);else{F.sort((v,U)=>v.start-U.start);let S=0;for(let v=1;v<F.length;v++){const U=F[S],O=F[v];O.start<=U.start+U.count+1?U.count=Math.max(U.count,O.start+O.count-U.start):(++S,F[S]=O)}F.length=S+1;for(let v=0,U=F.length;v<U;v++){const O=F[v];e.bufferSubData(R,O.start*X.BYTES_PER_ELEMENT,X,O.start,O.count)}D.clearUpdateRanges()}D.onUploadCallback()}function u(_){return _.isInterleavedBufferAttribute&&(_=_.data),n.get(_)}function s(_){_.isInterleavedBufferAttribute&&(_=_.data);const D=n.get(_);D&&(e.deleteBuffer(D.buffer),n.delete(_))}function d(_,D){if(_.isInterleavedBufferAttribute&&(_=_.data),_.isGLBufferAttribute){const X=n.get(_);(!X||X.version<_.version)&&n.set(_,{buffer:_.buffer,type:_.type,bytesPerElement:_.elementSize,version:_.version});return}const R=n.get(_);if(R===void 0)n.set(_,t(_,D));else if(R.version<_.version){if(R.size!==_.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(R.buffer,_,D),R.version=_.version}}return{get:u,remove:s,update:d}}var Uo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lo=`#ifdef USE_ALPHAHASH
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
#endif`,Io=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Do=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,No=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fo=`#ifdef USE_AOMAP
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
#endif`,yo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Oo=`#ifdef USE_BATCHING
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
#endif`,Bo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Go=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ho=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vo="#error Unbundled Three material",Wo="#error Unbundled Three material",ko="#error Unbundled Three material",Xo=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ko=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$o=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jo=`#define PI 3.141592653589793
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
} // validated`,jo=`vec3 transformedNormal = objectNormal;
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
#endif`,es=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ts=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ns="#error Unbundled Three material",is="#error Unbundled Three material",rs="gl_FragColor = linearToOutputTexel( gl_FragColor );",as=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,os=`#ifdef USE_ENVMAP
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
#endif`,ss=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fs=`#ifdef USE_ENVMAP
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
#endif`,us=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ls=`#ifdef USE_ENVMAP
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
#endif`,cs=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ds=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ps=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hs=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_s="#error Unbundled Three material",ms=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Es="#error Unbundled Three material",gs="#error Unbundled Three material",Ms="#error Unbundled Three material",vs="#error Unbundled Three material",Ss="#error Unbundled Three material",xs="#error Unbundled Three material",Ts="#error Unbundled Three material",As="#error Unbundled Three material",Rs="#error Unbundled Three material",bs="#error Unbundled Three material",Cs="#error Unbundled Three material",Ps="#error Unbundled Three material",Us="#error Unbundled Three material",Ls="#error Unbundled Three material",Is=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ws=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ds=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ns=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fs=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ys=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Os=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bs=`#if defined( USE_POINTS_UV )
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
#endif`,Gs="#error Unbundled Three material",Hs="#error Unbundled Three material",Vs=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ws=`#if defined( USE_MORPHCOLORS )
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
#endif`,ks=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xs=`#ifdef USE_MORPHTARGETS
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
#endif`,zs=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ks="#error Unbundled Three material",qs="#error Unbundled Three material",Ys="#error Unbundled Three material",$s="#error Unbundled Three material",Zs="#error Unbundled Three material",Qs="#error Unbundled Three material",Js="#error Unbundled Three material",js="#error Unbundled Three material",ef="#error Unbundled Three material",tf="#error Unbundled Three material",nf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,af=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ff=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uf="#error Unbundled Three material",lf="#error Unbundled Three material",cf="#error Unbundled Three material",df="#error Unbundled Three material",pf="#error Unbundled Three material",hf="#error Unbundled Three material",_f=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mf=`#ifdef USE_SKINNING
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
#endif`,Ef=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gf=`#ifdef USE_SKINNING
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
#endif`,Mf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tf="#error Unbundled Three material",Af="#error Unbundled Three material",Rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Uf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lf=`uniform sampler2D t2D;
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
}`,If=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wf=`uniform float backgroundBlurriness;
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
}`,Df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ff=`#include <common>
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
}`,yf=`#if DEPTH_PACKING == 3200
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
}`,Of=`#define DISTANCE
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
}`,Bf=`#define DISTANCE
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
}`,Gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vf=`uniform float scale;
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
}`,Wf=`uniform vec3 diffuse;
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
}`,kf=`#include <common>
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
}`,Xf=`uniform vec3 diffuse;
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
}`,zf="#error Unbundled Three material",Kf="#error Unbundled Three material",qf="#error Unbundled Three material",Yf="#error Unbundled Three material",$f="#error Unbundled Three material",Zf="#error Unbundled Three material",Qf="#error Unbundled Three material",Jf="#error Unbundled Three material",jf="#error Unbundled Three material",eu="#error Unbundled Three material",tu="#error Unbundled Three material",nu="#error Unbundled Three material",iu=`uniform float size;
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
}`,ru=`uniform vec3 diffuse;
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
}`,au="#error Unbundled Three material",ou="#error Unbundled Three material",su=`uniform float rotation;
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
}`,fu=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:Uo,alphahash_pars_fragment:Lo,alphamap_fragment:Io,alphamap_pars_fragment:wo,alphatest_fragment:Do,alphatest_pars_fragment:No,aomap_fragment:Fo,aomap_pars_fragment:yo,batching_pars_vertex:Oo,batching_vertex:Bo,begin_vertex:Go,beginnormal_vertex:Ho,bsdfs:Vo,iridescence_fragment:Wo,bumpmap_pars_fragment:ko,clipping_planes_fragment:Xo,clipping_planes_pars_fragment:zo,clipping_planes_pars_vertex:Ko,clipping_planes_vertex:qo,color_fragment:Yo,color_pars_fragment:$o,color_pars_vertex:Zo,color_vertex:Qo,common:Jo,defaultnormal_vertex:jo,displacementmap_pars_vertex:es,displacementmap_vertex:ts,emissivemap_fragment:ns,emissivemap_pars_fragment:is,colorspace_fragment:rs,colorspace_pars_fragment:as,envmap_fragment:os,envmap_common_pars_fragment:ss,envmap_pars_fragment:fs,envmap_pars_vertex:us,envmap_physical_pars_fragment:vs,envmap_vertex:ls,fog_vertex:cs,fog_pars_vertex:ds,fog_fragment:ps,fog_pars_fragment:hs,gradientmap_pars_fragment:_s,lightmap_pars_fragment:ms,lights_lambert_fragment:Es,lights_lambert_pars_fragment:gs,lights_pars_begin:Ms,lights_toon_fragment:Ss,lights_toon_pars_fragment:xs,lights_phong_fragment:Ts,lights_phong_pars_fragment:As,lights_physical_fragment:Rs,lights_physical_pars_fragment:bs,lights_fragment_begin:Cs,lights_fragment_maps:Ps,lights_fragment_end:Us,lightprobes_pars_fragment:Ls,logdepthbuf_fragment:Is,logdepthbuf_pars_fragment:ws,logdepthbuf_pars_vertex:Ds,logdepthbuf_vertex:Ns,map_fragment:Fs,map_pars_fragment:ys,map_particle_fragment:Os,map_particle_pars_fragment:Bs,metalnessmap_fragment:Gs,metalnessmap_pars_fragment:Hs,morphinstance_vertex:Vs,morphcolor_vertex:Ws,morphnormal_vertex:ks,morphtarget_pars_vertex:Xs,morphtarget_vertex:zs,normal_fragment_begin:Ks,normal_fragment_maps:qs,normal_pars_fragment:Ys,normal_pars_vertex:$s,normal_vertex:Zs,normalmap_pars_fragment:Qs,clearcoat_normal_fragment_begin:Js,clearcoat_normal_fragment_maps:js,clearcoat_pars_fragment:ef,iridescence_pars_fragment:tf,opaque_fragment:nf,packing:rf,premultiplied_alpha_fragment:af,project_vertex:of,dithering_fragment:sf,dithering_pars_fragment:ff,roughnessmap_fragment:uf,roughnessmap_pars_fragment:lf,shadowmap_pars_fragment:cf,shadowmap_pars_vertex:df,shadowmap_vertex:pf,shadowmask_pars_fragment:hf,skinbase_vertex:_f,skinning_pars_vertex:mf,skinning_vertex:Ef,skinnormal_vertex:gf,specularmap_fragment:Mf,specularmap_pars_fragment:vf,tonemapping_fragment:Sf,tonemapping_pars_fragment:xf,transmission_fragment:Tf,transmission_pars_fragment:Af,uv_pars_fragment:Rf,uv_pars_vertex:bf,uv_vertex:Cf,worldpos_vertex:Pf,background_vert:Uf,background_frag:Lf,backgroundCube_vert:If,backgroundCube_frag:wf,cube_vert:Df,cube_frag:Nf,depth_vert:Ff,depth_frag:yf,distance_vert:Of,distance_frag:Bf,equirect_vert:Gf,equirect_frag:Hf,linedashed_vert:Vf,linedashed_frag:Wf,meshbasic_vert:kf,meshbasic_frag:Xf,meshlambert_vert:zf,meshlambert_frag:Kf,meshmatcap_vert:qf,meshmatcap_frag:Yf,meshnormal_vert:$f,meshnormal_frag:Zf,meshphong_vert:Qf,meshphong_frag:Jf,meshphysical_vert:jf,meshphysical_frag:eu,meshtoon_vert:tu,meshtoon_frag:nu,points_vert:iu,points_frag:ru,shadow_vert:au,shadow_frag:ou,sprite_vert:su,sprite_frag:fu},de={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Pt={basic:{uniforms:mt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:mt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:mt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:mt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:mt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:mt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:mt([de.points,de.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:mt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:mt([de.common,de.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:mt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:mt([de.sprite,de.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:mt([de.common,de.displacementmap,{referencePosition:{value:new We},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:mt([de.lights,de.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Pt.physical={uniforms:mt([Pt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const hn={r:0,b:0,g:0},uu=new $t,kr=new Oe;kr.set(-1,0,0,0,1,0,0,0,1);function lu(e,n,t,i,u,s){const d=new Qe(0);let _=u===!0?0:1,D,R,X=null,F=0,S=null;function v(E){let L=E.isScene===!0?E.background:null;if(L&&L.isTexture){const M=E.backgroundBlurriness>0;L=n.get(L,M)}return L}function U(E){let L=!1;const M=v(E);M===null?l(d,_):M&&M.isColor&&(l(M,1),L=!0);const C=e.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(e.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function O(E,L){const M=v(L);M&&M.isCubeTexture?(R===void 0&&(R=new zt(new Xn(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Gn(Pt.backgroundCube.uniforms),vertexShader:Pt.backgroundCube.vertexShader,fragmentShader:Pt.backgroundCube.fragmentShader,side:Mt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),R.geometry.deleteAttribute("normal"),R.geometry.deleteAttribute("uv"),R.onBeforeRender=function(C,g,o){this.matrixWorld.copyPosition(o.matrixWorld)},Object.defineProperty(R.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(R)),R.material.uniforms.envMap.value=M,R.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,R.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,R.material.uniforms.backgroundRotation.value.setFromMatrix4(uu.makeRotationFromEuler(L.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&R.material.uniforms.backgroundRotation.value.premultiply(kr),R.material.toneMapped=et.getTransfer(M.colorSpace)!==Ke,(X!==M||F!==M.version||S!==e.toneMapping)&&(R.material.needsUpdate=!0,X=M,F=M.version,S=e.toneMapping),R.layers.enableAll(),E.unshift(R,R.geometry,R.material,0,0,null)):M&&M.isTexture&&(D===void 0&&(D=new zt(new br(2,2),new Zt({name:"BackgroundMaterial",uniforms:Gn(Pt.background.uniforms),vertexShader:Pt.background.vertexShader,fragmentShader:Pt.background.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),D.geometry.deleteAttribute("normal"),Object.defineProperty(D.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(D)),D.material.uniforms.t2D.value=M,D.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,D.material.toneMapped=et.getTransfer(M.colorSpace)!==Ke,M.matrixAutoUpdate===!0&&M.updateMatrix(),D.material.uniforms.uvTransform.value.copy(M.matrix),(X!==M||F!==M.version||S!==e.toneMapping)&&(D.material.needsUpdate=!0,X=M,F=M.version,S=e.toneMapping),D.layers.enableAll(),E.unshift(D,D.geometry,D.material,0,0,null))}function l(E,L){E.getRGB(hn,Cr(e)),t.buffers.color.setClear(hn.r,hn.g,hn.b,L,s)}function f(){R!==void 0&&(R.geometry.dispose(),R.material.dispose(),R=void 0),D!==void 0&&(D.geometry.dispose(),D.material.dispose(),D=void 0)}return{getClearColor:function(){return d},setClearColor:function(E,L=1){d.set(E),_=L,l(d,_)},getClearAlpha:function(){return _},setClearAlpha:function(E){_=E,l(d,_)},render:U,addToRenderList:O,dispose:f}}function cu(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},u=S(null);let s=u,d=!1;function _(N,z,$,T,Q){let Y=!1;const H=F(N,T,$,z);s!==H&&(s=H,R(s.object)),Y=v(N,T,$,Q),Y&&U(N,T,$,Q),Q!==null&&n.update(Q,e.ELEMENT_ARRAY_BUFFER),(Y||d)&&(d=!1,M(N,z,$,T),Q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Q).buffer))}function D(){return e.createVertexArray()}function R(N){return e.bindVertexArray(N)}function X(N){return e.deleteVertexArray(N)}function F(N,z,$,T){const Q=T.wireframe===!0;let Y=i[z.id];Y===void 0&&(Y={},i[z.id]=Y);const H=N.isInstancedMesh===!0?N.id:0;let le=Y[H];le===void 0&&(le={},Y[H]=le);let K=le[$.id];K===void 0&&(K={},le[$.id]=K);let j=K[Q];return j===void 0&&(j=S(D()),K[Q]=j),j}function S(N){const z=[],$=[],T=[];for(let Q=0;Q<t;Q++)z[Q]=0,$[Q]=0,T[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:$,attributeDivisors:T,object:N,attributes:{},index:null}}function v(N,z,$,T){const Q=s.attributes,Y=z.attributes;let H=0;const le=$.getAttributes();for(const K in le)if(le[K].location>=0){const ie=Q[K];let Ae=Y[K];if(Ae===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(Ae=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(Ae=N.instanceColor)),ie===void 0||ie.attribute!==Ae||Ae&&ie.data!==Ae.data)return!0;H++}return s.attributesNum!==H||s.index!==T}function U(N,z,$,T){const Q={},Y=z.attributes;let H=0;const le=$.getAttributes();for(const K in le)if(le[K].location>=0){let ie=Y[K];ie===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor));const Ae={};Ae.attribute=ie,ie&&ie.data&&(Ae.data=ie.data),Q[K]=Ae,H++}s.attributes=Q,s.attributesNum=H,s.index=T}function O(){const N=s.newAttributes;for(let z=0,$=N.length;z<$;z++)N[z]=0}function l(N){f(N,0)}function f(N,z){const $=s.newAttributes,T=s.enabledAttributes,Q=s.attributeDivisors;$[N]=1,T[N]===0&&(e.enableVertexAttribArray(N),T[N]=1),Q[N]!==z&&(e.vertexAttribDivisor(N,z),Q[N]=z)}function E(){const N=s.newAttributes,z=s.enabledAttributes;for(let $=0,T=z.length;$<T;$++)z[$]!==N[$]&&(e.disableVertexAttribArray($),z[$]=0)}function L(N,z,$,T,Q,Y,H){H===!0?e.vertexAttribIPointer(N,z,$,Q,Y):e.vertexAttribPointer(N,z,$,T,Q,Y)}function M(N,z,$,T){O();const Q=T.attributes,Y=$.getAttributes(),H=z.defaultAttributeValues;for(const le in Y){const K=Y[le];if(K.location>=0){let j=Q[le];if(j===void 0&&(le==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),le==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){const ie=j.normalized,Ae=j.itemSize,De=n.get(j);if(De===void 0)continue;const W=De.buffer,he=De.type,Me=De.bytesPerElement,Re=he===e.INT||he===e.UNSIGNED_INT||j.gpuType===Lr;if(j.isInterleavedBufferAttribute){const _e=j.data,we=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,ht=j.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let be=0;be<K.locationSize;be++)f(K.location+be,_e.meshPerAttribute);N.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let be=0;be<K.locationSize;be++)l(K.location+be);e.bindBuffer(e.ARRAY_BUFFER,W);for(let be=0;be<K.locationSize;be++)L(K.location+be,Ae/K.locationSize,he,ie,we*Me,(ht+Ae/K.locationSize*be)*Me,Re)}else{if(j.isInstancedBufferAttribute){for(let _e=0;_e<K.locationSize;_e++)f(K.location+_e,j.meshPerAttribute);N.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _e=0;_e<K.locationSize;_e++)l(K.location+_e);e.bindBuffer(e.ARRAY_BUFFER,W);for(let _e=0;_e<K.locationSize;_e++)L(K.location+_e,Ae/K.locationSize,he,ie,Ae*Me,Ae/K.locationSize*_e*Me,Re)}}else if(H!==void 0){const ie=H[le];if(ie!==void 0)switch(ie.length){case 2:e.vertexAttrib2fv(K.location,ie);break;case 3:e.vertexAttrib3fv(K.location,ie);break;case 4:e.vertexAttrib4fv(K.location,ie);break;default:e.vertexAttrib1fv(K.location,ie)}}}}E()}function C(){q();for(const N in i){const z=i[N];for(const $ in z){const T=z[$];for(const Q in T){const Y=T[Q];for(const H in Y)X(Y[H].object),delete Y[H];delete T[Q]}}delete i[N]}}function g(N){if(i[N.id]===void 0)return;const z=i[N.id];for(const $ in z){const T=z[$];for(const Q in T){const Y=T[Q];for(const H in Y)X(Y[H].object),delete Y[H];delete T[Q]}}delete i[N.id]}function o(N){for(const z in i){const $=i[z];for(const T in $){const Q=$[T];if(Q[N.id]===void 0)continue;const Y=Q[N.id];for(const H in Y)X(Y[H].object),delete Y[H];delete Q[N.id]}}}function p(N){for(const z in i){const $=i[z],T=N.isInstancedMesh===!0?N.id:0,Q=$[T];if(Q!==void 0){for(const Y in Q){const H=Q[Y];for(const le in H)X(H[le].object),delete H[le];delete Q[Y]}delete $[T],Object.keys($).length===0&&delete i[z]}}}function q(){I(),d=!0,s!==u&&(s=u,R(s.object))}function I(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:_,reset:q,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:g,releaseStatesOfObject:p,releaseStatesOfProgram:o,initAttributes:O,enableAttribute:l,disableUnusedAttributes:E}}function du(e,n,t){let i;function u(D){i=D}function s(D,R){e.drawArrays(i,D,R),t.update(R,i,1)}function d(D,R,X){X!==0&&(e.drawArraysInstanced(i,D,R,X),t.update(R,i,X))}function _(D,R,X){if(X===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,D,0,R,0,X);let S=0;for(let v=0;v<X;v++)S+=R[v];t.update(S,i,1)}this.setMode=u,this.render=s,this.renderInstances=d,this.renderMultiDraw=_}function pu(e,n,t,i){let u;function s(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const o=n.get("EXT_texture_filter_anisotropic");u=e.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(o){return!(o!==Bt&&i.convert(o)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function _(o){const p=o===Nt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(o!==Ut&&o!==Ot&&!p&&i.convert(o)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function D(o){if(o==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";o="mediump"}return o==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let R=t.precision!==void 0?t.precision:"highp";const X=D(R);X!==R&&(Ve("WebGLRenderer:",R,"not supported, using",X,"instead."),R=X);const F=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),S=t.logarithmicDepthBuffer===!0&&F===!1;t.reversedDepthBuffer===!0&&F===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&F===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const v=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),U=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),O=e.getParameter(e.MAX_TEXTURE_SIZE),l=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),L=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=e.getParameter(e.MAX_SAMPLES),g=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:D,textureFormatReadable:d,textureTypeReadable:_,precision:R,logarithmicDepthBuffer:S,reversedDepthBuffer:F,maxTextures:v,maxVertexTextures:U,maxTextureSize:O,maxCubemapSize:l,maxAttributes:f,maxVertexUniforms:E,maxVaryings:L,maxFragmentUniforms:M,maxSamples:C,samples:g}}function hu(e){const n=this;let t=null,i=0,u=!1,s=!1;const d=new Na,_=new Oe,D={value:null,needsUpdate:!1};this.uniform=D,this.numPlanes=0,this.numIntersection=0,this.init=function(F,S){const v=F.length!==0||S||i!==0||u;return u=S,i=F.length,v},this.beginShadows=function(){s=!0,X(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(F,S){t=X(F,S,0)},this.setState=function(F,S,v){const U=F.clippingPlanes,O=F.clipIntersection,l=F.clipShadows,f=e.get(F);if(!u||U===null||U.length===0||s&&!l)s?X(null):R();else{const E=s?0:i,L=E*4;let M=f.clippingState||null;D.value=M,M=X(U,S,L,v);for(let C=0;C!==L;++C)M[C]=t[C];f.clippingState=M,this.numIntersection=O?this.numPlanes:0,this.numPlanes+=E}};function R(){D.value!==t&&(D.value=t,D.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function X(F,S,v,U){const O=F!==null?F.length:0;let l=null;if(O!==0){if(l=D.value,U!==!0||l===null){const f=v+O*4,E=S.matrixWorldInverse;_.getNormalMatrix(E),(l===null||l.length<f)&&(l=new Float32Array(f));for(let L=0,M=v;L!==O;++L,M+=4)d.copy(F[L]).applyMatrix4(E,_),d.normal.toArray(l,M),l[M+3]=d.constant}D.value=l,D.needsUpdate=!0}return n.numPlanes=O,n.numIntersection=0,l}}class Kn extends Lt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},u=[i,i,i,i,i,i];this.texture=new Pr(u),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Xn(5,5,5),s=new Zt({name:"CubemapFromEquirect",uniforms:Gn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mt,blending:Yt});s.uniforms.tEquirect.value=t;const d=new zt(u,s),_=t.minFilter;return t.minFilter===Wt&&(t.minFilter=Rt),new Hn(1,10,this).update(n,d),t.minFilter=_,d.geometry.dispose(),d.material.dispose(),this}clear(n,t=!0,i=!0,u=!0){const s=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(t,i,u);n.setRenderTarget(s)}}const zi=256,_u=3,mu=20,Xr=256,zr=16,Eu=3,gu=new We,Mu=new Qe;class Sn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hn(1,10,null),this._boxMesh=new zt(new Xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,u=100,s={}){const{size:d=256,position:_=gu}=s,D=this._renderer;this._setSize(d);const R=this._allocateTarget(),X=this._getSourceTarget(!0);t>0&&(X.texture.mipmapsAutoUpdate=!1);const F=D.autoClear,S=D.autoClearColor,v=D.autoClearDepth,U=D.autoClearStencil,O=n.background;D.autoClear=!0,D.autoClearColor=!0,D.autoClearDepth=!0,D.autoClearStencil=!0,O===null&&(n.background=D.getClearColor(Mu));const l=new Hn(i,u,X);return l.position.copy(_),l.update(D,n),D.autoClear=F,D.autoClearColor=S,D.autoClearDepth=v,D.autoClearStencil=U,n.background=O,t>0&&(X.texture.mipmapsAutoUpdate=!0,this._blur(R,t)),this._applyPMREM(R),R}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yi(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qi(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(zi,_o(n))}_fromTexture(n,t){n.mapping===vn||n.mapping===un?this._setSize(n.image.length===0?zi:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Ki(n,!1,!1),i=Math.log2(n)-_u;for(let u=0;u<=i;u++)t.texture.mipmaps.push({width:n>>u,height:n>>u});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ki(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const u=this._boxMesh,s=this._cubeCamera;u.material=i,s.renderTarget=n,s.activeMipmapLevel=t;const d=n.width>>t;n.viewport.set(0,0,d,d),s.update(this._renderer,u),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===vn||n.mapping===un?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yi()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qi()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=vu(),this._integrationMaterial=Su());const t=this._cubeSize,i=n.texture.mipmaps.length-1,u=this._ggxMaterial.uniforms;u.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/zr);for(let d=0;d<=i;d++){const _=Sn.lodToRoughness(d,i);if(d>i-Eu)s.roughness.value=_,this._renderCube(n,d,this._integrationMaterial);else{const D=_>0?Math.log2(t)+.5*Math.log2(6/(Xr*Math.pow(_,4)))+.5:0;u.roughness.value=_,u.lodBias.value=D,this._renderCube(n,d,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=xu());const i=this._blurMaterial,u=i.uniforms,s=this._sourceTarget;u.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,u.envMap.value=s.texture,this._renderCube(n,0,i),u.envMap.value=n.texture,this._renderCube(s,0,i)}}function Ki(e,n,t){return new Kn(e,{minFilter:Wt,generateMipmaps:n,type:Nt,colorSpace:zn,depthBuffer:t})}function ln(e,n,t){return new Zt({name:e,uniforms:n,vertexShader:Ie.cube_vert,fragmentShader:t,side:Mt,blending:Yt,depthTest:!1,depthWrite:!1})}function vu(){return ln("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xr}u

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
	`)}function Su(){return ln("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zr}},`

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
	`)}function xu(){return ln("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mu}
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
	`)}function qi(){return ln("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yi(){return ln("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Tu(e){let n=new WeakMap,t=new WeakMap,i=null;function u(S,v=!1){return S==null?null:v?d(S):s(S)}function s(S){if(S&&S.isTexture){const v=S.mapping;if(v===Nn||v===Fn)if(n.has(S)){const U=n.get(S).texture;return _(U,S.mapping)}else{const U=S.image;if(U&&U.height>0){const O=new Kn(U.height);return O.fromEquirectangularTexture(e,S),n.set(S,O),S.addEventListener("dispose",R),_(O.texture,S.mapping)}else return null}}return S}function d(S){if(S&&S.isTexture&&S.isPMREMTexture!==!0){const v=S.mapping,U=v===Nn||v===Fn,O=v===vn||v===un;if(U||O){let l=t.get(S);const f=l!==void 0?l.texture.pmremVersion:0;if(S.isRenderTargetTexture&&S.pmremVersion!==f)return i===null&&(i=new Sn(e)),l=U?i.fromEquirectangular(S,l):i.fromCubemap(S,l),l.texture.pmremVersion=S.pmremVersion,t.set(S,l),l.texture;if(l!==void 0)return l.texture;{const E=S.image;return U&&E&&E.height>0||O&&E&&D(E)?(i===null&&(i=new Sn(e)),l=U?i.fromEquirectangular(S):i.fromCubemap(S),l.texture.pmremVersion=S.pmremVersion,t.set(S,l),S.addEventListener("dispose",X),l.texture):null}}}return S}function _(S,v){return v===Nn?S.mapping=vn:v===Fn&&(S.mapping=un),S}function D(S){let v=0;const U=6;for(let O=0;O<U;O++)S[O]!==void 0&&v++;return v===U}function R(S){const v=S.target;v.removeEventListener("dispose",R);const U=n.get(v);U!==void 0&&(n.delete(v),U.dispose())}function X(S){const v=S.target;v.removeEventListener("dispose",X);const U=t.get(v);U!==void 0&&(t.delete(v),U.dispose())}function F(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:u,dispose:F}}function Au(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const u=e.getExtension(i);return n[i]=u,u}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const u=t(i);return u===null&&za("WebGLRenderer: "+i+" extension not supported."),u}}}function Ru(e,n,t,i){const u={},s=new WeakMap,d=new FinalizationRegistry(U=>delete u[U]);function _(U){D(U.target)}function D(U){U.index!==null&&n.remove(U.index);for(const l in U.attributes)n.remove(U.attributes[l]);U.removeEventListener("dispose",_),delete u[U.id],d.unregister(U);const O=s.get(U);O&&(n.remove(O),s.delete(U)),i.releaseStatesOfGeometry(U),U.isInstancedBufferGeometry===!0&&delete U._maxInstanceCount,t.memory.geometries--}function R(U,O){return u[O.id]!==void 0||(O.addEventListener("dispose",_),u[O.id]=new WeakRef(O),d.register(O,O.id,O),t.memory.geometries++),O}function X(U){const O=U.attributes;for(const l in O)n.update(O[l],e.ARRAY_BUFFER)}function F(U){const O=U.index,l=U.attributes.position;let f=0;if(l===void 0)return;const E=O!==null?O.array.length:l.array.length/3-1,L=l.count>=65535?co:po,M=new L(Math.ceil(E/3)*6,1),C=M.array;if(O!==null){const o=O.array;f=O.version;for(let p=0,q=0;p<E;p+=3){const I=o[p+0],N=o[p+1],z=o[p+2];C[q++]=I,C[q++]=N,C[q++]=N,C[q++]=z,C[q++]=z,C[q++]=I}}else{f=l.version;for(let o=0,p=0;o<E;o+=3){const q=o+0,I=o+1,N=o+2;C[p++]=q,C[p++]=I,C[p++]=I,C[p++]=N,C[p++]=N,C[p++]=q}}M.version=f;const g=s.get(U);g&&n.remove(g),s.set(U,M)}function S(U){const O=s.get(U);if(O){const l=U.index;l!==null&&O.version<l.version&&F(U)}else F(U);return s.get(U)}function v(){for(const U in u){const O=u[U].deref();O!==void 0&&D(O)}}return{get:R,update:X,getWireframeAttribute:S,dispose:v}}function bu(e,n,t){let i;function u(F){i=F}let s,d;function _(F){s=F.type,d=F.bytesPerElement}function D(F,S){e.drawElements(i,S,s,F*d),t.update(S,i,1)}function R(F,S,v){v!==0&&(e.drawElementsInstanced(i,S,s,F*d,v),t.update(S,i,v))}function X(F,S,v){if(v===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,S,0,s,F,0,v);let O=0;for(let l=0;l<v;l++)O+=S[l];t.update(O,i,1)}this.setMode=u,this.setIndex=_,this.render=D,this.renderInstances=R,this.renderMultiDraw=X}function Cu(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,d,_){switch(t.calls++,d){case e.TRIANGLES:t.triangles+=_*(s/3);break;case e.LINES:t.lines+=_*(s/2);break;case e.LINE_STRIP:t.lines+=_*(s-1);break;case e.LINE_LOOP:t.lines+=_*s;break;case e.POINTS:t.points+=_*s;break;default:Ze("WebGLInfo: Unknown draw mode:",d);break}}function u(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:u,update:i}}function Pu(e,n,t){const i=new WeakMap,u=new Et;function s(d,_,D){const R=d.morphTargetInfluences,X=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,F=X!==void 0?X.length:0;let S=i.get(_);if(S===void 0||S.count!==F){let q=function(){o.dispose(),i.delete(_),_.removeEventListener("dispose",q)};S!==void 0&&S.texture.dispose();const v=_.morphAttributes.position!==void 0,U=_.morphAttributes.normal!==void 0,O=_.morphAttributes.color!==void 0,l=_.morphAttributes.position||[],f=_.morphAttributes.normal||[],E=_.morphAttributes.color||[];let L=0;v===!0&&(L=1),U===!0&&(L=2),O===!0&&(L=3);let M=_.attributes.position.count*L,C=1;M>n.maxTextureSize&&(C=Math.ceil(M/n.maxTextureSize),M=n.maxTextureSize);const g=new Float32Array(M*C*4*F),o=new Ir(g,M,C,F);o.type=Ot,o.needsUpdate=!0;const p=L*4;for(let I=0;I<F;I++){const N=l[I],z=f[I],$=E[I],T=M*C*4*I;for(let Q=0;Q<N.count;Q++){const Y=Q*p;v===!0&&(u.fromBufferAttribute(N,Q),g[T+Y+0]=u.x,g[T+Y+1]=u.y,g[T+Y+2]=u.z,g[T+Y+3]=0),U===!0&&(u.fromBufferAttribute(z,Q),g[T+Y+4]=u.x,g[T+Y+5]=u.y,g[T+Y+6]=u.z,g[T+Y+7]=0),O===!0&&(u.fromBufferAttribute($,Q),g[T+Y+8]=u.x,g[T+Y+9]=u.y,g[T+Y+10]=u.z,g[T+Y+11]=$.itemSize===4?u.w:1)}}S={count:F,texture:o,size:new gt(M,C)},i.set(_,S),_.addEventListener("dispose",q)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)D.getUniforms().setValue(e,"morphTexture",d.morphTexture,t);else{let v=0;for(let O=0;O<R.length;O++)v+=R[O];const U=_.morphTargetsRelative?1:1-v;D.getUniforms().setValue(e,"morphTargetBaseInfluence",U),D.getUniforms().setValue(e,"morphTargetInfluences",R)}D.getUniforms().setValue(e,"morphTargetsTexture",S.texture,t),D.getUniforms().setValue(e,"morphTargetsTextureSize",S.size)}return{update:s}}function Uu(e,n,t,i,u){let s=new WeakMap;function d(R){const X=u.render.frame,F=R.geometry,S=n.get(R,F);if(s.get(S)!==X&&(n.update(S),s.set(S,X)),R.isInstancedMesh&&(R.hasEventListener("dispose",D)===!1&&R.addEventListener("dispose",D),s.get(R)!==X&&(t.update(R.instanceMatrix,e.ARRAY_BUFFER),R.instanceColor!==null&&t.update(R.instanceColor,e.ARRAY_BUFFER),s.set(R,X))),R.isSkinnedMesh){const v=R.skeleton;s.get(v)!==X&&(v.update(),s.set(v,X))}return S}function _(){s=new WeakMap}function D(R){const X=R.target;X.removeEventListener("dispose",D),i.releaseStatesOfObject(X),t.remove(X.instanceMatrix),X.instanceColor!==null&&t.remove(X.instanceColor)}return{update:d,dispose:_}}const Lu={[Gr]:"LINEAR_TONE_MAPPING",[Br]:"REINHARD_TONE_MAPPING",[Or]:"CINEON_TONE_MAPPING",[yr]:"ACES_FILMIC_TONE_MAPPING",[Fr]:"AGX_TONE_MAPPING",[Nr]:"NEUTRAL_TONE_MAPPING",[Dr]:"CUSTOM_TONE_MAPPING"};function Iu(e,n,t,i,u,s){const d=new Lt(n,t,{type:e,depthBuffer:u,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let _=null,D=null,R=null;const X=new Mr;X.setAttribute("position",new si([-1,3,0,-1,-1,0,3,-1,0],3)),X.setAttribute("uv",new si([0,2,0,0,2,0],2));const F=new Ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),S=new zt(X,F),v=new Ha(-1,1,1,-1,0,1);let U=null,O=null,l=!1,f,E=null,L=[],M=!1;this.setSize=function(C,g){d.setSize(C,g),_!==null&&_.setSize(C,g),D!==null&&D.setSize(C,g);for(let o=0;o<L.length;o++){const p=L[o];p.setSize&&p.setSize(C,g)}},this.setEffects=function(C){L=C,M=L.length>0&&L[0].isRenderPass===!0;const g=d.width,o=d.height;L.length>0&&_===null&&(_=new Lt(g,o,{type:Nt,depthBuffer:!1,stencilBuffer:!1}),D=new Lt(g,o,{type:Nt,depthBuffer:!1,stencilBuffer:!1}));const p=u===!0&&L.some(q=>q.needsDepthTexture===!0);p!==(d.depthTexture!==null)&&(p===!0&&R===null&&(R=new sn(g,o),s===!0&&(R.format=Xt,R.type=Jt)),d.dispose(),d.depthTexture=p?R:null,d.resolveDepthBuffer=p,d.storeMultisampledDepthBuffer=p);for(let q=0;q<L.length;q++){const I=L[q];I.setSize&&I.setSize(g,o),p&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(R)}},this.begin=function(C,g){if(l||C.toneMapping===Dt&&L.length===0)return!1;if(E=g,g!==null){const o=g.width,p=g.height;(d.width!==o||d.height!==p)&&this.setSize(o,p)}return M===!1&&C.setRenderTarget(d),f=C.toneMapping,C.toneMapping=Dt,!0},this.hasRenderPass=function(){return M},this.end=function(C,g){C.toneMapping=f,l=!0;let o=d,p=_;for(let q=0;q<L.length;q++){const I=L[q];I.enabled!==!1&&(I.render(C,p,o,g),I.needsSwap!==!1&&(o=p,p=p===_?D:_))}if(U!==C.outputColorSpace||O!==C.toneMapping){U=C.outputColorSpace,O=C.toneMapping,F.defines={},et.getTransfer(U)===Ke&&(F.defines.SRGB_TRANSFER="");const q=Lu[O];q&&(F.defines[q]=""),F.needsUpdate=!0}F.uniforms.tDiffuse.value=o.texture,C.setRenderTarget(E),C.render(S,v),E=null,l=!1},this.isCompositing=function(){return l},this.dispose=function(){d.dispose(),_!==null&&_.dispose(),D!==null&&D.dispose(),X.dispose(),F.dispose()}}const Kr=new So,qr=new sn(1,1),Yr=new vr(1),$r=new Ir,Zr=new vo,Qr=new Pr,$i=[],Zi=[],Qi=new Float32Array(16),Ji=new Float32Array(9),ji=new Float32Array(4);function jt(e,n,t){const i=e[0];if(i<=0||i>0)return e;const u=n*t;let s=$i[u];if(s===void 0&&(s=new Float32Array(u),$i[u]=s),n!==0){i.toArray(s,0);for(let d=1,_=0;d!==n;++d)_+=t,e[d].toArray(s,_)}return s}function rt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function at(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Tn(e,n){let t=Zi[n];t===void 0&&(t=new Int32Array(n),Zi[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function wu(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Du(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2fv(this.addr,n),at(t,n)}}function Nu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(rt(t,n))return;e.uniform3fv(this.addr,n),at(t,n)}}function Fu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4fv(this.addr,n),at(t,n)}}function yu(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),at(t,n)}else{if(rt(t,i))return;ji.set(i),e.uniformMatrix2fv(this.addr,!1,ji),at(t,i)}}function Ou(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),at(t,n)}else{if(rt(t,i))return;Ji.set(i),e.uniformMatrix3fv(this.addr,!1,Ji),at(t,i)}}function Bu(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),at(t,n)}else{if(rt(t,i))return;Qi.set(i),e.uniformMatrix4fv(this.addr,!1,Qi),at(t,i)}}function Gu(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Hu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2iv(this.addr,n),at(t,n)}}function Vu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(rt(t,n))return;e.uniform3iv(this.addr,n),at(t,n)}}function Wu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4iv(this.addr,n),at(t,n)}}function ku(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Xu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2uiv(this.addr,n),at(t,n)}}function zu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(rt(t,n))return;e.uniform3uiv(this.addr,n),at(t,n)}}function Ku(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4uiv(this.addr,n),at(t,n)}}function An(e){return e.version===0&&(e.compareFunction=gr,e.needsUpdate=!0),e}function qu(e,n,t){const i=this.cache,u=t.allocateTextureUnit();i[0]!==u&&(e.uniform1i(this.addr,u),i[0]=u);let s;this.type===e.SAMPLER_2D_SHADOW?s=An(qr):s=Kr,t.setTexture2D(n||s,u)}function Yu(e,n,t){const i=this.cache,u=t.allocateTextureUnit();i[0]!==u&&(e.uniform1i(this.addr,u),i[0]=u),t.setTexture3D(n||Zr,u)}function $u(e,n,t){const i=this.cache,u=t.allocateTextureUnit();i[0]!==u&&(e.uniform1i(this.addr,u),i[0]=u);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=An(Yr):s=Qr,t.setTextureCube(n||s,u)}function Zu(e,n,t){const i=this.cache,u=t.allocateTextureUnit();i[0]!==u&&(e.uniform1i(this.addr,u),i[0]=u),t.setTexture2DArray(n||$r,u)}function Qu(e){switch(e){case 5126:return wu;case 35664:return Du;case 35665:return Nu;case 35666:return Fu;case 35674:return yu;case 35675:return Ou;case 35676:return Bu;case 5124:case 35670:return Gu;case 35667:case 35671:return Hu;case 35668:case 35672:return Vu;case 35669:case 35673:return Wu;case 5125:return ku;case 36294:return Xu;case 36295:return zu;case 36296:return Ku;case 35678:case 36198:case 36298:case 36306:case 35682:return qu;case 35679:case 36299:case 36307:return Yu;case 35680:case 36300:case 36308:case 36293:return $u;case 36289:case 36303:case 36311:case 36292:return Zu}}function Ju(e,n){e.uniform1fv(this.addr,n)}function ju(e,n){const t=jt(n,this.size,2);e.uniform2fv(this.addr,t)}function el(e,n){const t=jt(n,this.size,3);e.uniform3fv(this.addr,t)}function tl(e,n){const t=jt(n,this.size,4);e.uniform4fv(this.addr,t)}function nl(e,n){const t=jt(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function il(e,n){const t=jt(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function rl(e,n){const t=jt(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function al(e,n){e.uniform1iv(this.addr,n)}function ol(e,n){e.uniform2iv(this.addr,n)}function sl(e,n){e.uniform3iv(this.addr,n)}function fl(e,n){e.uniform4iv(this.addr,n)}function ul(e,n){e.uniform1uiv(this.addr,n)}function ll(e,n){e.uniform2uiv(this.addr,n)}function cl(e,n){e.uniform3uiv(this.addr,n)}function dl(e,n){e.uniform4uiv(this.addr,n)}function pl(e,n,t){const i=this.cache,u=n.length,s=Tn(t,u);rt(i,s)||(e.uniform1iv(this.addr,s),at(i,s));let d;this.type===e.SAMPLER_2D_SHADOW?d=An(qr):d=Kr;for(let _=0;_!==u;++_)t.setTexture2D(n[_]||d,s[_])}function hl(e,n,t){const i=this.cache,u=n.length,s=Tn(t,u);rt(i,s)||(e.uniform1iv(this.addr,s),at(i,s));for(let d=0;d!==u;++d)t.setTexture3D(n[d]||Zr,s[d])}function _l(e,n,t){const i=this.cache,u=n.length,s=Tn(t,u);rt(i,s)||(e.uniform1iv(this.addr,s),at(i,s));let d;this.type===e.SAMPLER_CUBE_SHADOW?d=An(Yr):d=Qr;for(let _=0;_!==u;++_)t.setTextureCube(n[_]||d,s[_])}function ml(e,n,t){const i=this.cache,u=n.length,s=Tn(t,u);rt(i,s)||(e.uniform1iv(this.addr,s),at(i,s));for(let d=0;d!==u;++d)t.setTexture2DArray(n[d]||$r,s[d])}function El(e){switch(e){case 5126:return Ju;case 35664:return ju;case 35665:return el;case 35666:return tl;case 35674:return nl;case 35675:return il;case 35676:return rl;case 5124:case 35670:return al;case 35667:case 35671:return ol;case 35668:case 35672:return sl;case 35669:case 35673:return fl;case 5125:return ul;case 36294:return ll;case 36295:return cl;case 36296:return dl;case 35678:case 36198:case 36298:case 36306:case 35682:return pl;case 35679:case 36299:case 36307:return hl;case 35680:case 36300:case 36308:case 36293:return _l;case 36289:case 36303:case 36311:case 36292:return ml}}class gl{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Qu(t.type)}}class Ml{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=El(t.type)}}class vl{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const u=this.seq;for(let s=0,d=u.length;s!==d;++s){const _=u[s];_.setValue(n,t[_.id],i)}}}const yn=/(\w+)(\])?(\[|\.)?/g;function er(e,n){e.seq.push(n),e.map[n.id]=n}function Sl(e,n,t){const i=e.name,u=i.length;for(yn.lastIndex=0;;){const s=yn.exec(i),d=yn.lastIndex;let _=s[1];const D=s[2]==="]",R=s[3];if(D&&(_=_|0),R===void 0||R==="["&&d+2===u){er(t,R===void 0?new gl(_,e,n):new Ml(_,e,n));break}else{let F=t.map[_];F===void 0&&(F=new vl(_),er(t,F)),t=F}}}class gn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let d=0;d<i;++d){const _=n.getActiveUniform(t,d),D=n.getUniformLocation(t,_.name);Sl(_,D,this)}const u=[],s=[];for(const d of this.seq)d.type===n.SAMPLER_2D_SHADOW||d.type===n.SAMPLER_CUBE_SHADOW||d.type===n.SAMPLER_2D_ARRAY_SHADOW?u.push(d):s.push(d);u.length>0&&(this.seq=u.concat(s))}setValue(n,t,i,u){const s=this.map[t];s!==void 0&&s.setValue(n,i,u)}setOptional(n,t,i){const u=t[i];u!==void 0&&this.setValue(n,i,u)}static upload(n,t,i,u){for(let s=0,d=t.length;s!==d;++s){const _=t[s],D=i[_.id];D.needsUpdate!==!1&&_.setValue(n,D.value,u)}}static seqWithValue(n,t){const i=[];for(let u=0,s=n.length;u!==s;++u){const d=n[u];d.id in t&&i.push(d)}return i}}function tr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const xl=37297;let Tl=0;function Al(e,n){const t=e.split(`
`),i=[],u=Math.max(n-6,0),s=Math.min(n+6,t.length);for(let d=u;d<s;d++){const _=d+1;i.push(`${_===n?">":" "} ${_}: ${t[d]}`)}return i.join(`
`)}const nr=new Oe;function Rl(e){et._getMatrix(nr,et.workingColorSpace,e);const n=`mat3( ${nr.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(e)){case wr:return[n,"LinearTransferOETF"];case Ke:return[n,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function ir(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),s=(e.getShaderInfoLog(n)||"").trim();if(i&&s==="")return"";const d=/ERROR: 0:(\d+)/.exec(s);if(d){const _=parseInt(d[1]);return t.toUpperCase()+`

`+s+`

`+Al(e.getShaderSource(n),_)}else return s}function bl(e,n){const t=Rl(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Cl={[Gr]:"Linear",[Br]:"Reinhard",[Or]:"Cineon",[yr]:"ACESFilmic",[Fr]:"AgX",[Nr]:"Neutral",[Dr]:"Custom"};function Pl(e,n){const t=Cl[n];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _n=new We;function Ul(){et.getLuminanceCoefficients(_n);const e=_n.x.toFixed(4),n=_n.y.toFixed(4),t=_n.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ll(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(an).join(`
`)}function Il(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function wl(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let u=0;u<i;u++){const s=e.getActiveAttrib(n,u),d=s.name;let _=1;s.type===e.FLOAT_MAT2&&(_=2),s.type===e.FLOAT_MAT3&&(_=3),s.type===e.FLOAT_MAT4&&(_=4),t[d]={type:s.type,location:e.getAttribLocation(n,d),locationSize:_}}return t}function an(e){return e!==""}function rr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function ar(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Dl=/^[ \t]*#include +<([\w\d./]+)>/gm;function kn(e){return e.replace(Dl,Nl)}function Nl(e,n){const t=Ie[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return kn(t)}const Fl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function or(e){return e.replace(Fl,yl)}function yl(e,n,t,i){let u="";for(let s=parseInt(n);s<parseInt(t);s++)u+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return u}function sr(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const Ol={[mn]:"SHADOWMAP_TYPE_PCF",[rn]:"SHADOWMAP_TYPE_VSM"};function Bl(e){return Ol[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Gl={[un]:"ENVMAP_MODE_REFRACTION"};function Hl(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Gl[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Vl={[Mo]:"ENVMAP_BLENDING_MULTIPLY",[go]:"ENVMAP_BLENDING_MIX",[Eo]:"ENVMAP_BLENDING_ADD"};function Wl(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Vl[e.combine]||"ENVMAP_BLENDING_NONE"}function kl(e,n,t,i){const u=e.getContext(),s=t.defines;let d=t.vertexShader,_=t.fragmentShader;const D=Bl(t),R=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",X=Hl(t),F=Wl(t),S=Ll(t),v=Il(s),U=u.createProgram();let O,l,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(O=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(an).join(`
`),O.length>0&&(O+=`
`),l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(an).join(`
`),l.length>0&&(l+=`
`)):(O=[sr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+X:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+D:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(an).join(`
`),l=[sr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+R:"",t.envMap?"#define "+X:"",t.envMap?"#define "+F:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+D:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dt?"#define TONE_MAPPING":"",t.toneMapping!==Dt?Ie.tonemapping_pars_fragment:"",t.toneMapping!==Dt?Pl("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,bl("linearToOutputTexel",t.outputColorSpace),Ul(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(an).join(`
`)),d=kn(d),d=rr(d,t),d=ar(d,t),_=kn(_),_=rr(_,t),_=ar(_,t),d=or(d),_=or(_),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,O=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+O,l=["#define varying in",t.glslVersion===Xi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);const E=f+O+d,L=f+l+_,M=tr(u,u.VERTEX_SHADER,E),C=tr(u,u.FRAGMENT_SHADER,L);u.attachShader(U,M),u.attachShader(U,C),t.index0AttributeName!==void 0?u.bindAttribLocation(U,0,t.index0AttributeName):t.hasPositionAttribute===!0&&u.bindAttribLocation(U,0,"position"),u.linkProgram(U);function g(I){if(e.debug.checkShaderErrors){const N=u.getProgramInfoLog(U)||"",z=u.getShaderInfoLog(M)||"",$=u.getShaderInfoLog(C)||"",T=N.trim(),Q=z.trim(),Y=$.trim();let H=!0,le=!0;if(u.getProgramParameter(U,u.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(u,U,M,C);else{const K=ir(u,M,"vertex"),j=ir(u,C,"fragment");Ze("WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(U,u.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+T+`
`+K+`
`+j)}else T!==""?Ve("WebGLProgram: Program Info Log:",T):(Q===""||Y==="")&&(le=!1);le&&(I.diagnostics={runnable:H,programLog:T,vertexShader:{log:Q,prefix:O},fragmentShader:{log:Y,prefix:l}})}u.deleteShader(M),u.deleteShader(C),o=new gn(u,U),p=wl(u,U)}let o;this.getUniforms=function(){return o===void 0&&g(this),o};let p;this.getAttributes=function(){return p===void 0&&g(this),p};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=u.getProgramParameter(U,xl)),q},this.destroy=function(){i.releaseStatesOfProgram(this),u.deleteProgram(U),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tl++,this.cacheKey=n,this.usedTimes=1,this.program=U,this.vertexShader=M,this.fragmentShader=C,this}let Xl=0;class zl{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const u=this._getShaderCacheForMaterial(n);return u.has(t)===!1&&(u.add(t),t.usedTimes++),u.has(i)===!1&&(u.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Kl(n),t.set(n,i)),i}}class Kl{constructor(n){this.id=Xl++,this.code=n,this.usedTimes=0}}function ql(e){return e===Qt||e===Vn||e===Wn}function Yl(e,n,t,i,u,s){const d=new ho,_=new zl,D=new Set,R=[],X=new Map,F=i.logarithmicDepthBuffer,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(o){return D.add(o),o===0?"uv":`uv${o}`}function U(o,p,q,I,N,z){const $=I.fog,T=N.geometry,Q=o.isMeshStandardMaterial||o.isMeshLambertMaterial||o.isMeshPhongMaterial?I.environment:null,Y=o.isMeshStandardMaterial||o.isMeshLambertMaterial&&!o.envMap||o.isMeshPhongMaterial&&!o.envMap,H=n.get(o.envMap||Q,Y),le=S[o.type];let K=i.precision;o.precision!==null&&(K=i.getMaxPrecision(o.precision),K!==o.precision&&Ve("WebGLProgram.getParameters:",o.precision,"not supported, using",K,"instead."));const j=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,ie=j!==void 0?j.length:0;let Ae=0;T.morphAttributes.position!==void 0&&(Ae=1),T.morphAttributes.normal!==void 0&&(Ae=2),T.morphAttributes.color!==void 0&&(Ae=3);let De,W,he,Me;if(le){const ce=Pt[le];De=ce.vertexShader,W=ce.fragmentShader}else{De=o.vertexShader,W=o.fragmentShader;const ce=_.getVertexShaderStage(o),He=_.getFragmentShaderStage(o);_.update(o,ce,He),he=ce.id,Me=He.id}const Re=e.getRenderTarget(),_e=e.state.buffers.depth.getReversed(),we=N.isInstancedMesh===!0,ht=N.isBatchedMesh===!0,be=!!o.map,qe=!!o.matcap,ke=!!H,Ne=ke&&H.isPMREMTexture===!0,ut=!!o.aoMap,nt=!!o.lightMap,_t=!!o.bumpMap&&o.wireframe===!1,Je=!!o.normalMap,bt=!!o.displacementMap,ot=!!o.emissiveMap,vt=!!o.metalnessMap,St=!!o.roughnessMap,xt=o.anisotropy>0,x=o.clearcoat>0,Tt=o.diffuseRoughness>0,Ye=o.dispersion>0,$e=o.retroreflectivity>0,ue=o.iridescence>0,it=o.sheen>0,Te=o.transmission>0,Ce=xt&&!!o.anisotropyMap,c=x&&!!o.clearcoatMap,r=x&&!!o.clearcoatNormalMap,b=x&&!!o.clearcoatRoughnessMap,Z=Tt&&!!o.diffuseRoughnessMap,k=ue&&!!o.iridescenceMap,te=ue&&!!o.iridescenceThicknessMap,se=it&&!!o.sheenColorMap,B=it&&!!o.sheenRoughnessMap,G=!!o.specularMap,re=!!o.specularColorMap,h=!!o.specularIntensityMap,V=Te&&!!o.transmissionMap,y=Te&&!!o.thicknessMap,ae=!!o.gradientMap,ee=!!o.alphaMap,ne=o.alphaTest>0,Se=!!o.alphaHash,Le=!!o.extensions;let J=Dt;o.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(J=e.toneMapping);const xe=Ne?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ue={shaderID:le,shaderType:o.type,shaderName:o.name,vertexShader:De,fragmentShader:W,defines:o.defines,customVertexShaderID:he,customFragmentShaderID:Me,isRawShaderMaterial:o.isRawShaderMaterial===!0,glslVersion:o.glslVersion,precision:K,batching:ht,batchingColor:ht&&N._colorsTexture!==null,instancing:we,instancingColor:we&&N.instanceColor!==null,instancingMorph:we&&N.morphTexture!==null,outputColorSpace:Re===null?e.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!o.alphaToCoverage,map:be,matcap:qe,envMap:ke,envMapMode:ke&&H.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?xe.length-1:null,envMapSize:Ne?xe[0].width:null,aoMap:ut,lightMap:nt,bumpMap:_t,normalMap:Je,displacementMap:bt,emissiveMap:ot,normalMapObjectSpace:Je&&o.normalMapType===io,normalMapTangentSpace:Je&&o.normalMapType===di,packedNormalMap:Je&&o.normalMapType===di&&ql(o.normalMap.format),metalnessMap:vt,roughnessMap:St,anisotropy:xt,anisotropyMap:Ce,clearcoat:x,clearcoatMap:c,clearcoatNormalMap:r,clearcoatRoughnessMap:b,diffuseRoughness:Tt,diffuseRoughnessMap:Z,dispersion:Ye,retroreflection:$e,iridescence:ue,iridescenceMap:k,iridescenceThicknessMap:te,sheen:it,sheenColorMap:se,sheenRoughnessMap:B,specularMap:G,specularColorMap:re,specularIntensityMap:h,transmission:Te,transmissionMap:V,thicknessMap:y,gradientMap:ae,opaque:o.transparent===!1&&o.blending===En&&o.alphaToCoverage===!1,alphaMap:ee,alphaTest:ne,alphaHash:Se,combine:o.combine,mapUv:be&&v(o.map.channel),aoMapUv:ut&&v(o.aoMap.channel),lightMapUv:nt&&v(o.lightMap.channel),bumpMapUv:_t&&v(o.bumpMap.channel),normalMapUv:Je&&v(o.normalMap.channel),displacementMapUv:bt&&v(o.displacementMap.channel),emissiveMapUv:ot&&v(o.emissiveMap.channel),metalnessMapUv:vt&&v(o.metalnessMap.channel),roughnessMapUv:St&&v(o.roughnessMap.channel),anisotropyMapUv:Ce&&v(o.anisotropyMap.channel),clearcoatMapUv:c&&v(o.clearcoatMap.channel),clearcoatNormalMapUv:r&&v(o.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:b&&v(o.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&v(o.diffuseRoughnessMap.channel),iridescenceMapUv:k&&v(o.iridescenceMap.channel),iridescenceThicknessMapUv:te&&v(o.iridescenceThicknessMap.channel),sheenColorMapUv:se&&v(o.sheenColorMap.channel),sheenRoughnessMapUv:B&&v(o.sheenRoughnessMap.channel),specularMapUv:G&&v(o.specularMap.channel),specularColorMapUv:re&&v(o.specularColorMap.channel),specularIntensityMapUv:h&&v(o.specularIntensityMap.channel),transmissionMapUv:V&&v(o.transmissionMap.channel),thicknessMapUv:y&&v(o.thicknessMap.channel),alphaMapUv:ee&&v(o.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Je||xt),vertexNormals:!!T.attributes.normal,vertexColors:o.vertexColors,vertexAlphas:o.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!T.attributes.uv&&(be||ee),fog:!!$,useFog:o.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:o.wireframe===!1&&(o.flatShading===!0||T.attributes.normal===void 0&&Je===!1&&(o.isMeshLambertMaterial||o.isMeshPhongMaterial||o.isMeshStandardMaterial||o.isMeshPhysicalMaterial)),sizeAttenuation:o.sizeAttenuation===!0,logarithmicDepthBuffer:F,reversedDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ae,numSunLights:p.sun.length,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numSunLightShadows:p.sunShadowMap.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numLightProbeGrids:z.filter(ce=>ce.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:o.dithering,shadowMapEnabled:e.shadowMap.enabled&&q.length>0,shadowMapType:e.shadowMap.type,toneMapping:J,decodeVideoTexture:be&&o.map.isVideoTexture===!0&&et.getTransfer(o.map.colorSpace)===Ke,decodeVideoTextureEmissive:ot&&o.emissiveMap.isVideoTexture===!0&&et.getTransfer(o.emissiveMap.colorSpace)===Ke,premultipliedAlpha:o.premultipliedAlpha,doubleSided:o.side===wt,flipSided:o.side===Mt,useDepthPacking:o.depthPacking>=0,depthPacking:o.depthPacking||0,index0AttributeName:o.index0AttributeName,extensionClipCullDistance:Le&&o.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&o.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:o.customProgramCacheKey()};return Ue.vertexUv1s=D.has(1),Ue.vertexUv2s=D.has(2),Ue.vertexUv3s=D.has(3),D.clear(),Ue}function O(o){const p=[];if(o.shaderID?p.push(o.shaderID):(p.push(o.customVertexShaderID),p.push(o.customFragmentShaderID)),o.defines!==void 0)for(const q in o.defines)p.push(q),p.push(o.defines[q]);return o.isRawShaderMaterial===!1&&(l(p,o),f(p,o),p.push(e.outputColorSpace)),p.push(o.customProgramCacheKey),p.join()}function l(o,p){o.push(p.precision),o.push(p.outputColorSpace),o.push(p.envMapMode),o.push(p.envMapPMREM),o.push(p.envMapMaxLod),o.push(p.envMapSize),o.push(p.mapUv),o.push(p.alphaMapUv),o.push(p.lightMapUv),o.push(p.aoMapUv),o.push(p.bumpMapUv),o.push(p.normalMapUv),o.push(p.displacementMapUv),o.push(p.emissiveMapUv),o.push(p.metalnessMapUv),o.push(p.roughnessMapUv),o.push(p.anisotropyMapUv),o.push(p.clearcoatMapUv),o.push(p.clearcoatNormalMapUv),o.push(p.clearcoatRoughnessMapUv),o.push(p.diffuseRoughnessMapUv),o.push(p.iridescenceMapUv),o.push(p.iridescenceThicknessMapUv),o.push(p.sheenColorMapUv),o.push(p.sheenRoughnessMapUv),o.push(p.specularMapUv),o.push(p.specularColorMapUv),o.push(p.specularIntensityMapUv),o.push(p.transmissionMapUv),o.push(p.thicknessMapUv),o.push(p.combine),o.push(p.fogExp2),o.push(p.sizeAttenuation),o.push(p.morphTargetsCount),o.push(p.numSunLights),o.push(p.numDirLights),o.push(p.numPointLights),o.push(p.numSpotLights),o.push(p.numSpotLightMaps),o.push(p.numHemiLights),o.push(p.numRectAreaLights),o.push(p.numSunLightShadows),o.push(p.numDirLightShadows),o.push(p.numPointLightShadows),o.push(p.numSpotLightShadows),o.push(p.numSpotLightShadowsWithMaps),o.push(p.numLightProbes),o.push(p.numLightProbeGrids),o.push(p.shadowMapType),o.push(p.toneMapping),o.push(p.numClippingPlanes),o.push(p.numClipIntersection),o.push(p.depthPacking)}function f(o,p){d.disableAll(),p.instancing&&d.enable(0),p.instancingColor&&d.enable(1),p.instancingMorph&&d.enable(2),p.matcap&&d.enable(3),p.envMap&&d.enable(4),p.normalMapObjectSpace&&d.enable(5),p.normalMapTangentSpace&&d.enable(6),p.clearcoat&&d.enable(7),p.iridescence&&d.enable(8),p.alphaTest&&d.enable(9),p.vertexColors&&d.enable(10),p.vertexAlphas&&d.enable(11),p.vertexUv1s&&d.enable(12),p.vertexUv2s&&d.enable(13),p.vertexUv3s&&d.enable(14),p.vertexTangents&&d.enable(15),p.anisotropy&&d.enable(16),p.alphaHash&&d.enable(17),p.batching&&d.enable(18),p.dispersion&&d.enable(19),p.retroreflection&&d.enable(24),p.diffuseRoughness&&d.enable(25),p.batchingColor&&d.enable(20),p.gradientMap&&d.enable(21),p.packedNormalMap&&d.enable(22),p.vertexNormals&&d.enable(23),o.push(d.mask),d.disableAll(),p.fog&&d.enable(0),p.useFog&&d.enable(1),p.flatShading&&d.enable(2),p.logarithmicDepthBuffer&&d.enable(3),p.reversedDepthBuffer&&d.enable(4),p.skinning&&d.enable(5),p.morphTargets&&d.enable(6),p.morphNormals&&d.enable(7),p.morphColors&&d.enable(8),p.premultipliedAlpha&&d.enable(9),p.shadowMapEnabled&&d.enable(10),p.doubleSided&&d.enable(11),p.flipSided&&d.enable(12),p.useDepthPacking&&d.enable(13),p.dithering&&d.enable(14),p.transmission&&d.enable(15),p.sheen&&d.enable(16),p.opaque&&d.enable(17),p.pointsUvs&&d.enable(18),p.decodeVideoTexture&&d.enable(19),p.decodeVideoTextureEmissive&&d.enable(20),p.alphaToCoverage&&d.enable(21),p.numLightProbeGrids>0&&d.enable(22),p.hasPositionAttribute&&d.enable(23),o.push(d.mask)}function E(o){const p=S[o.type];let q;if(p){const I=Pt[p];q=no.clone(I.uniforms)}else q=o.uniforms;return q}function L(o,p){let q=X.get(p);return q!==void 0?++q.usedTimes:(q=new kl(e,p,o,u),R.push(q),X.set(p,q)),q}function M(o){if(--o.usedTimes===0){const p=R.indexOf(o);R[p]=R[R.length-1],R.pop(),X.delete(o.cacheKey),o.destroy()}}function C(o){_.remove(o)}function g(){_.dispose()}return{getParameters:U,getProgramCacheKey:O,getUniforms:E,acquireProgram:L,releaseProgram:M,releaseShaderCache:C,programs:R,dispose:g}}function $l(){let e=new WeakMap;function n(d){return e.has(d)}function t(d){let _=e.get(d);return _===void 0&&(_={},e.set(d,_)),_}function i(d){e.delete(d)}function u(d,_,D){e.get(d)[_]=D}function s(){e=new WeakMap}return{has:n,get:t,remove:i,update:u,dispose:s}}function Zl(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function fr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function ur(){const e=[];let n=0;const t=[],i=[],u=[];function s(){n=0,t.length=0,i.length=0,u.length=0}function d(S){let v=0;return S.isInstancedMesh&&(v+=2),S.isSkinnedMesh&&(v+=1),v}function _(S,v,U,O,l,f){let E=e[n];return E===void 0?(E={id:S.id,object:S,geometry:v,material:U,materialVariant:d(S),groupOrder:O,renderOrder:S.renderOrder,z:l,group:f},e[n]=E):(E.id=S.id,E.object=S,E.geometry=v,E.material=U,E.materialVariant=d(S),E.groupOrder=O,E.renderOrder=S.renderOrder,E.z=l,E.group=f),n++,E}function D(S,v,U,O,l,f,E){E.reversedDepth===!0&&(l=-l);const L=_(S,v,U,O,l,f);U.transmission>0?i.push(L):U.transparent===!0?u.push(L):t.push(L)}function R(S,v,U,O,l,f){const E=_(S,v,U,O,l,f);U.transmission>0?i.unshift(E):U.transparent===!0?u.unshift(E):t.unshift(E)}function X(S,v){t.length>1&&t.sort(S||Zl),i.length>1&&i.sort(v||fr),u.length>1&&u.sort(v||fr)}function F(){for(let S=n,v=e.length;S<v;S++){const U=e[S];if(U.id===null)break;U.id=null,U.object=null,U.geometry=null,U.material=null,U.group=null}}return{opaque:t,transmissive:i,transparent:u,init:s,push:D,unshift:R,finish:F,sort:X}}function Ql(){let e=new WeakMap;function n(i,u){const s=e.get(i);let d;return s===void 0?(d=new ur,e.set(i,[d])):u>=s.length?(d=new ur,s.push(d)):d=s[u],d}function t(){e=new WeakMap}return{get:n,dispose:t}}function Jl(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new We,color:new Qe};break;case"SpotLight":t={position:new We,direction:new We,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new We,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new We,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new We,halfWidth:new We,halfHeight:new We};break}return e[n.id]=t,t}}}function jl(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let ec=0;function tc(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function nc(e){const n=new Jl,t=jl(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let R=0;R<9;R++)i.probe.push(new We);const u=new We,s=new $t,d=new $t;function _(R){let X=0,F=0,S=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let v=0,U=0,O=0,l=0,f=0,E=0,L=0,M=0,C=0,g=0,o=0,p=0,q=0,I=0;R.sort(tc);for(let z=0,$=R.length;z<$;z++){const T=R[z],Q=T.color,Y=T.intensity,H=T.distance;let le=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Qt?le=T.shadow.map.texture:le=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)X+=Q.r*Y,F+=Q.g*Y,S+=Q.b*Y;else if(T.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(T.sh.coefficients[K],Y);I++}else if(T.isSunLight){const K=n.get(T);if(K.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const j=T.shadow,ie=t.get(T);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[U]=ie,i.sunShadowMap[U]=le;const Ae=j.getViewportCount();for(let De=0;De<Ae;De++)i.sunShadowMatrix[O+De]=j.getMatrix(De),i.sunShadowCascade[O+De]=j._cascadeData[De];O+=Ae,U++}i.sun[v]=K,v++}else if(T.isDirectionalLight){const K=n.get(T);if(K.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const j=T.shadow,ie=t.get(T);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,i.directionalShadow[l]=ie,i.directionalShadowMap[l]=le,i.directionalShadowMatrix[l]=T.shadow.matrix,C++}i.directional[l]=K,l++}else if(T.isSpotLight){const K=n.get(T);K.position.setFromMatrixPosition(T.matrixWorld),K.color.copy(Q).multiplyScalar(Y),K.distance=H,K.coneCos=Math.cos(T.angle),K.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),K.decay=T.decay,i.spot[E]=K;const j=T.shadow;if(T.map&&(i.spotLightMap[p]=T.map,p++,j.updateMatrices(T),T.castShadow&&q++),i.spotLightMatrix[E]=j.matrix,T.castShadow){const ie=t.get(T);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,i.spotShadow[E]=ie,i.spotShadowMap[E]=le,o++}E++}else if(T.isRectAreaLight){const K=n.get(T);K.color.copy(Q).multiplyScalar(Y),K.halfWidth.set(T.width*.5,0,0),K.halfHeight.set(0,T.height*.5,0),i.rectArea[L]=K,L++}else if(T.isPointLight){const K=n.get(T);if(K.color.copy(T.color).multiplyScalar(T.intensity),K.distance=T.distance,K.decay=T.decay,T.castShadow){const j=T.shadow,ie=t.get(T);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,ie.shadowCameraNear=j.camera.near,ie.shadowCameraFar=j.camera.far,i.pointShadow[f]=ie,i.pointShadowMap[f]=le,i.pointShadowMatrix[f]=T.shadow.matrix,g++}i.point[f]=K,f++}else if(T.isHemisphereLight){const K=n.get(T);K.skyColor.copy(T.color).multiplyScalar(Y),K.groundColor.copy(T.groundColor).multiplyScalar(Y),i.hemi[M]=K,M++}}L>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=X,i.ambient[1]=F,i.ambient[2]=S;const N=i.hash;(N.sunLength!==v||N.directionalLength!==l||N.pointLength!==f||N.spotLength!==E||N.rectAreaLength!==L||N.hemiLength!==M||N.numSunShadows!==U||N.numDirectionalShadows!==C||N.numPointShadows!==g||N.numSpotShadows!==o||N.numSpotMaps!==p||N.numLightProbes!==I)&&(i.sun.length=v,i.directional.length=l,i.spot.length=E,i.rectArea.length=L,i.point.length=f,i.hemi.length=M,i.sunShadow.length=U,i.sunShadowMap.length=U,i.sunShadowMatrix.length=O,i.sunShadowCascade.length=O,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=g,i.pointShadowMap.length=g,i.pointShadowMatrix.length=g,i.spotShadow.length=o,i.spotShadowMap.length=o,i.spotLightMatrix.length=o+p-q,i.spotLightMap.length=p,i.numSpotLightShadowsWithMaps=q,i.numLightProbes=I,N.sunLength=v,N.directionalLength=l,N.pointLength=f,N.spotLength=E,N.rectAreaLength=L,N.hemiLength=M,N.numSunShadows=U,N.numDirectionalShadows=C,N.numPointShadows=g,N.numSpotShadows=o,N.numSpotMaps=p,N.numLightProbes=I,i.version=ec++)}function D(R,X){let F=0,S=0,v=0,U=0,O=0,l=0;const f=X.matrixWorldInverse;for(let E=0,L=R.length;E<L;E++){const M=R[E];if(M.isSunLight){const C=i.sun[F];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(f),F++}else if(M.isDirectionalLight){const C=i.directional[S];C.direction.setFromMatrixPosition(M.matrixWorld),u.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(u),C.direction.transformDirection(f),S++}else if(M.isSpotLight){const C=i.spot[U];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(M.matrixWorld),u.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(u),C.direction.transformDirection(f),U++}else if(M.isRectAreaLight){const C=i.rectArea[O];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),d.identity(),s.copy(M.matrixWorld),s.premultiply(f),d.extractRotation(s),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(d),C.halfHeight.applyMatrix4(d),O++}else if(M.isPointLight){const C=i.point[v];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),v++}else if(M.isHemisphereLight){const C=i.hemi[l];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(f),l++}}}return{setup:_,setupView:D,state:i}}function lr(e){const n=new nc(e),t=[],i=[],u=[];function s(F){X.camera=F,t.length=0,i.length=0,u.length=0}function d(F){F.isLightProbeGrid?u.push(F):t.push(F)}function _(F){i.push(F)}function D(){n.setup(t),u.sort((F,S)=>F.priority-S.priority||F.id-S.id)}function R(F){n.setupView(t,F)}const X={lightsArray:t,shadowsArray:i,lightProbeGridArray:u,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:X,setupLights:D,setupLightsView:R,pushLight:d,pushShadow:_}}function ic(e){let n=new WeakMap;function t(u,s=0){const d=n.get(u);let _;return d===void 0?(_=new lr(e),n.set(u,[_])):s>=d.length?(_=new lr(e),d.push(_)):_=d[s],_}function i(){n=new WeakMap}return{get:t,dispose:i}}const rc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ac=`uniform sampler2D shadow_pass;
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
}`,oc=[new We(1,0,0),new We(-1,0,0),new We(0,1,0),new We(0,-1,0),new We(0,0,1),new We(0,0,-1)],sc=[new We(0,-1,0),new We(0,-1,0),new We(0,0,1),new We(0,0,-1),new We(0,-1,0),new We(0,-1,0)],cr=new $t,nn=new We,On=new We;function fc(e,n,t){let i=new _r;const u=new gt,s=new gt,d=new Et,_=new Fa,D=new ya,R={},X=t.maxTextureSize,F={[on]:Mt,[Mt]:on,[wt]:wt},S=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:rc,fragmentShader:ac}),v=S.clone();v.defines.HORIZONTAL_PASS=1;const U=new Mr;U.setAttribute("position",new Oa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const O=new zt(U,S),l=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mn;let f=this.type;this.render=function(g,o,p){if(l.enabled===!1||l.autoUpdate===!1&&l.needsUpdate===!1||g.length===0)return;this.type===Ba&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mn);const q=e.getRenderTarget(),I=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),z=e.state;z.setBlending(Yt),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const $=f!==this.type;$&&o.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(Q=>Q.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,Q=g.length;T<Q;T++){const Y=g[T],H=Y.shadow;if(H===void 0){Ve("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;u.copy(H.mapSize);const le=H.getFrameExtents();u.multiply(le),s.copy(H.mapSize),(u.x>X||u.y>X)&&(u.x>X&&(s.x=Math.floor(X/le.x),u.x=s.x*le.x,H.mapSize.x=s.x),u.y>X&&(s.y=Math.floor(X/le.y),u.y=s.y*le.y,H.mapSize.y=s.y));const K=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=K,H.map===null||$===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===rn){if(Y.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Lt(u.x,u.y,{format:Qt,type:Nt,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new sn(u.x,u.y,Ot),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=fn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=kt,H.map.depthTexture.magFilter=kt}else Y.isPointLight?(H.map=new Kn(u.x),H.map.depthTexture=new vr(u.x,Kt)):(H.map=new Lt(u.x,u.y),H.map.depthTexture=new sn(u.x,u.y,Kt)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=fn,this.type===mn?(H.map.depthTexture.compareFunction=K?mr:Er,H.map.depthTexture.minFilter=Rt,H.map.depthTexture.magFilter=Rt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=kt,H.map.depthTexture.magFilter=kt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==u.x||H.map.height!==u.y)&&H.map.setSize(u.x,u.y);const j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,p);const ie=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:p.layers;for(let Ae=0;Ae<j;Ae++){const De=H.getCamera(Ae);if(Y.isPointLight){const W=H.camera,he=H.matrix,Me=Y.distance||W.far;Me!==W.far&&(W.far=Me,W.updateProjectionMatrix()),nn.setFromMatrixPosition(Y.matrixWorld),W.position.copy(nn),On.copy(W.position),On.add(oc[Ae]),W.up.copy(sc[Ae]),W.lookAt(On),W.updateMatrixWorld(),he.makeTranslation(-nn.x,-nn.y,-nn.z),cr.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),H._frustum.setFromProjectionMatrix(cr,W.coordinateSystem,W.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,Ae),e.clear();else{Ae===0&&(e.setRenderTarget(H.map),e.clear());const W=H.getViewport(Ae);d.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),z.viewport(d)}i=H.getFrustum(Ae),M(o,p,De,Y,ie,this.type)}H.isPointLightShadow!==!0&&this.type===rn&&E(H,p),H.needsUpdate=!1}f=this.type,l.needsUpdate=!1,e.setRenderTarget(q,I,N)};function E(g,o){const p=n.update(O);S.defines.VSM_SAMPLES!==g.blurSamples&&(S.defines.VSM_SAMPLES=g.blurSamples,v.defines.VSM_SAMPLES=g.blurSamples,S.needsUpdate=!0,v.needsUpdate=!0),g.mapPass===null?g.mapPass=new Lt(u.x,u.y,{format:Qt,type:Nt}):(g.mapPass.width!==g.map.width||g.mapPass.height!==g.map.height)&&g.mapPass.setSize(g.map.width,g.map.height),S.uniforms.shadow_pass.value=g.map.depthTexture,S.uniforms.resolution.value.set(g.map.width,g.map.height),S.uniforms.radius.value=g.radius,e.setRenderTarget(g.mapPass),e.clear(),e.renderBufferDirect(o,null,p,S,O,null),v.uniforms.shadow_pass.value=g.mapPass.texture,v.uniforms.resolution.value.set(g.map.width,g.map.height),v.uniforms.radius.value=g.radius,e.setRenderTarget(g.map),e.clear(),e.renderBufferDirect(o,null,p,v,O,null)}function L(g,o,p,q){let I=null;const N=p.isPointLight===!0?g.customDistanceMaterial:g.customDepthMaterial;if(N!==void 0)I=N;else if(I=p.isPointLight===!0?D:_,e.localClippingEnabled&&o.clipShadows===!0&&Array.isArray(o.clippingPlanes)&&o.clippingPlanes.length!==0||o.displacementMap&&o.displacementScale!==0||o.alphaMap&&o.alphaTest>0||o.map&&o.alphaTest>0||o.alphaToCoverage===!0){const z=I.uuid,$=o.uuid;let T=R[z];T===void 0&&(T={},R[z]=T);let Q=T[$];Q===void 0&&(Q=I.clone(),T[$]=Q,o.addEventListener("dispose",C)),I=Q}if(I.visible=o.visible,I.wireframe=o.wireframe,q===rn?I.side=o.shadowSide!==null?o.shadowSide:o.side:I.side=o.shadowSide!==null?o.shadowSide:F[o.side],I.alphaMap=o.alphaMap,I.alphaTest=o.alphaToCoverage===!0?.5:o.alphaTest,I.map=o.map,I.clipShadows=o.clipShadows,I.clippingPlanes=o.clippingPlanes,I.clipIntersection=o.clipIntersection,I.displacementMap=o.displacementMap,I.displacementScale=o.displacementScale,I.displacementBias=o.displacementBias,I.wireframeLinewidth=o.wireframeLinewidth,I.linewidth=o.linewidth,p.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const z=e.properties.get(I);z.light=p}return I}function M(g,o,p,q,I,N){if(g.visible===!1)return;if(g.layers.test(I)&&(g.isMesh||g.isLine||g.isPoints)&&(g.castShadow||g.receiveShadow&&N===rn)&&(!g.frustumCulled||g.intersectsFrustum(i))){g.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,g.matrixWorld);const T=n.update(g),Q=g.material;if(Array.isArray(Q)){const Y=T.groups;for(let H=0,le=Y.length;H<le;H++){const K=Y[H],j=Q[K.materialIndex];if(j&&j.visible){const ie=L(g,j,q,N);g.onBeforeShadow(e,g,o,p,T,ie,K),e.renderBufferDirect(p,null,T,ie,g,K),g.onAfterShadow(e,g,o,p,T,ie,K)}}}else if(Q.visible){const Y=L(g,Q,q,N);g.onBeforeShadow(e,g,o,p,T,Y,null),e.renderBufferDirect(p,null,T,Y,g,null),g.onAfterShadow(e,g,o,p,T,Y,null)}}const $=g.children;for(let T=0,Q=$.length;T<Q;T++)M($[T],o,p,q,I,N)}function C(g){g.target.removeEventListener("dispose",C);for(const p in R){const q=R[p],I=g.target.uuid;I in q&&(q[I].dispose(),delete q[I])}}}function uc(e,n){function t(){let h=!1;const V=new Et;let y=null;const ae=new Et(0,0,0,0);return{setMask:function(ee){y!==ee&&!h&&(e.colorMask(ee,ee,ee,ee),y=ee)},setLocked:function(ee){h=ee},setClear:function(ee,ne,Se,Le,J){J===!0&&(ee*=Le,ne*=Le,Se*=Le),V.set(ee,ne,Se,Le),ae.equals(V)===!1&&(e.clearColor(ee,ne,Se,Le),ae.copy(V))},reset:function(){h=!1,y=null,ae.set(-1,0,0,0)}}}function i(){let h=!1,V=!1,y=null,ae=null,ee=null;return{setReversed:function(ne){if(V!==ne){const Se=n.get("EXT_clip_control");ne?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),V=ne;const Le=ee;ee=null,this.setClear(Le)}},getReversed:function(){return V},setTest:function(ne){ne?_e(e.DEPTH_TEST):we(e.DEPTH_TEST)},setMask:function(ne){y!==ne&&!h&&(e.depthMask(ne),y=ne)},setFunc:function(ne){if(V&&(ne=xo[ne]),ae!==ne){switch(ne){case Ja:e.depthFunc(e.NEVER);break;case Qa:e.depthFunc(e.ALWAYS);break;case Za:e.depthFunc(e.LESS);break;case oi:e.depthFunc(e.LEQUAL);break;case $a:e.depthFunc(e.EQUAL);break;case Ya:e.depthFunc(e.GEQUAL);break;case qa:e.depthFunc(e.GREATER);break;case Ka:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ae=ne}},setLocked:function(ne){h=ne},setClear:function(ne){ee!==ne&&(ee=ne,V&&(ne=1-ne),e.clearDepth(ne))},reset:function(){h=!1,y=null,ae=null,ee=null,V=!1}}}function u(){let h=!1,V=null,y=null,ae=null,ee=null,ne=null,Se=null,Le=null,J=null;return{setTest:function(xe){h||(xe?_e(e.STENCIL_TEST):we(e.STENCIL_TEST))},setMask:function(xe){V!==xe&&!h&&(e.stencilMask(xe),V=xe)},setFunc:function(xe,Ue,ce){(y!==xe||ae!==Ue||ee!==ce)&&(e.stencilFunc(xe,Ue,ce),y=xe,ae=Ue,ee=ce)},setOp:function(xe,Ue,ce){(ne!==xe||Se!==Ue||Le!==ce)&&(e.stencilOp(xe,Ue,ce),ne=xe,Se=Ue,Le=ce)},setLocked:function(xe){h=xe},setClear:function(xe){J!==xe&&(e.clearStencil(xe),J=xe)},reset:function(){h=!1,V=null,y=null,ae=null,ee=null,ne=null,Se=null,Le=null,J=null}}}const s=new t,d=new i,_=new u;let D={};const R=new WeakMap;let X={},F={},S={},v=new WeakMap,U=[],O=null,l=!1,f=null,E=null,L=null,M=null,C=null,g=null,o=null,p=new Qe(0,0,0),q=0,I=!1,N=null,z=null,$=null,T=null,Q=null;const Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,le=0;const K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(K)[1]),H=le>=1):K.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),H=le>=2);let j=null,ie={};const Ae=e.getParameter(e.SCISSOR_BOX),De=e.getParameter(e.VIEWPORT),W=new Et().fromArray(Ae),he=new Et().fromArray(De);function Me(h,V,y,ae){const ee=new Uint8Array(4),ne=e.createTexture();e.bindTexture(h,ne),e.texParameteri(h,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(h,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Se=0;Se<y;Se++)h===e.TEXTURE_3D||h===e.TEXTURE_2D_ARRAY?e.texImage3D(V,0,e.RGBA,1,1,ae,0,e.RGBA,e.UNSIGNED_BYTE,ee):e.texImage2D(V+Se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ee);return ne}const Re={};Re[e.TEXTURE_2D]=Me(e.TEXTURE_2D,e.TEXTURE_2D,1),Re[e.TEXTURE_CUBE_MAP]=Me(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[e.TEXTURE_2D_ARRAY]=Me(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Re[e.TEXTURE_3D]=Me(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),d.setClear(1),_.setClear(0),_e(e.DEPTH_TEST),d.setFunc(oi),_t(!1),Je(fi),_e(e.CULL_FACE),ut(Yt);function _e(h){X[h]!==!0&&(e.enable(h),X[h]=!0)}function we(h){X[h]!==!1&&(e.disable(h),X[h]=!1)}function ht(h,V){return S[h]!==V?(e.bindFramebuffer(h,V),S[h]=V,h===e.DRAW_FRAMEBUFFER&&(S[e.FRAMEBUFFER]=V),h===e.FRAMEBUFFER&&(S[e.DRAW_FRAMEBUFFER]=V),!0):!1}function be(h,V){let y=U,ae=!1;if(h){y=v.get(V),y===void 0&&(y=[],v.set(V,y));const ee=h.textures;if(y.length!==ee.length||y[0]!==e.COLOR_ATTACHMENT0){for(let ne=0,Se=ee.length;ne<Se;ne++)y[ne]=e.COLOR_ATTACHMENT0+ne;y.length=ee.length,ae=!0}}else y[0]!==e.BACK&&(y[0]=e.BACK,ae=!0);ae&&e.drawBuffers(y)}function qe(h){return O!==h?(e.useProgram(h),O=h,!0):!1}const ke={[tn]:e.FUNC_ADD,[la]:e.FUNC_SUBTRACT,[ua]:e.FUNC_REVERSE_SUBTRACT};ke[To]=e.MIN,ke[Ao]=e.MAX;const Ne={[Ra]:e.ZERO,[Aa]:e.ONE,[Ta]:e.SRC_COLOR,[xa]:e.SRC_ALPHA,[Sa]:e.SRC_ALPHA_SATURATE,[va]:e.DST_COLOR,[Ma]:e.DST_ALPHA,[ga]:e.ONE_MINUS_SRC_COLOR,[Ea]:e.ONE_MINUS_SRC_ALPHA,[ma]:e.ONE_MINUS_DST_COLOR,[_a]:e.ONE_MINUS_DST_ALPHA,[ha]:e.CONSTANT_COLOR,[pa]:e.ONE_MINUS_CONSTANT_COLOR,[da]:e.CONSTANT_ALPHA,[ca]:e.ONE_MINUS_CONSTANT_ALPHA};function ut(h,V,y,ae,ee,ne,Se,Le,J,xe){if(h===Yt){l===!0&&(we(e.BLEND),l=!1);return}if(l===!1&&(_e(e.BLEND),l=!0),h!==to){if(h!==f||xe!==I){if((E!==tn||C!==tn)&&(e.blendEquation(e.FUNC_ADD),E=tn,C=tn),xe)switch(h){case En:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ci:e.blendFunc(e.ONE,e.ONE);break;case li:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ui:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ze("WebGLState: Invalid blending: ",h);break}else switch(h){case En:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ci:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case li:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ui:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",h);break}L=null,M=null,g=null,o=null,p.set(0,0,0),q=0,f=h,I=xe}return}ee=ee||V,ne=ne||y,Se=Se||ae,(V!==E||ee!==C)&&(e.blendEquationSeparate(ke[V],ke[ee]),E=V,C=ee),(y!==L||ae!==M||ne!==g||Se!==o)&&(e.blendFuncSeparate(Ne[y],Ne[ae],Ne[ne],Ne[Se]),L=y,M=ae,g=ne,o=Se),(Le.equals(p)===!1||J!==q)&&(e.blendColor(Le.r,Le.g,Le.b,J),p.copy(Le),q=J),f=h,I=!1}function nt(h,V){h.side===wt?we(e.CULL_FACE):_e(e.CULL_FACE);let y=h.side===Mt;V&&(y=!y),_t(y),h.blending===En&&h.transparent===!1?ut(Yt):ut(h.blending,h.blendEquation,h.blendSrc,h.blendDst,h.blendEquationAlpha,h.blendSrcAlpha,h.blendDstAlpha,h.blendColor,h.blendAlpha,h.premultipliedAlpha),d.setFunc(h.depthFunc),d.setTest(h.depthTest),d.setMask(h.depthWrite),s.setMask(h.colorWrite);const ae=h.stencilWrite;_.setTest(ae),ae&&(_.setMask(h.stencilWriteMask),_.setFunc(h.stencilFunc,h.stencilRef,h.stencilFuncMask),_.setOp(h.stencilFail,h.stencilZFail,h.stencilZPass)),ot(h.polygonOffset,h.polygonOffsetFactor,h.polygonOffsetUnits),h.alphaToCoverage===!0?_e(e.SAMPLE_ALPHA_TO_COVERAGE):we(e.SAMPLE_ALPHA_TO_COVERAGE)}function _t(h){N!==h&&(h?e.frontFace(e.CW):e.frontFace(e.CCW),N=h)}function Je(h){h!==ja?(_e(e.CULL_FACE),h!==z&&(h===fi?e.cullFace(e.BACK):h===eo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):we(e.CULL_FACE),z=h}function bt(h){h!==$&&(H&&e.lineWidth(h),$=h)}function ot(h,V,y){h?(_e(e.POLYGON_OFFSET_FILL),(T!==V||Q!==y)&&(T=V,Q=y,d.getReversed()&&(V=-V,y=-y),e.polygonOffset(V,y))):we(e.POLYGON_OFFSET_FILL)}function vt(h){h?_e(e.SCISSOR_TEST):we(e.SCISSOR_TEST)}function St(h){h===void 0&&(h=e.TEXTURE0+Y-1),j!==h&&(e.activeTexture(h),j=h)}function xt(h,V,y){y===void 0&&(j===null?y=e.TEXTURE0+Y-1:y=j);let ae=ie[y];ae===void 0&&(ae={type:void 0,texture:void 0},ie[y]=ae),(ae.type!==h||ae.texture!==V)&&(j!==y&&(e.activeTexture(y),j=y),e.bindTexture(h,V||Re[h]),ae.type=h,ae.texture=V)}function x(){const h=ie[j];h!==void 0&&h.type!==void 0&&(e.bindTexture(h.type,null),h.type=void 0,h.texture=void 0)}function Tt(){try{e.compressedTexImage2D(...arguments)}catch(h){Ze("WebGLState:",h)}}function Ye(){try{e.compressedTexImage3D(...arguments)}catch(h){Ze("WebGLState:",h)}}function $e(){try{e.texSubImage2D(...arguments)}catch(h){Ze("WebGLState:",h)}}function ue(){try{e.texSubImage3D(...arguments)}catch(h){Ze("WebGLState:",h)}}function it(){try{e.compressedTexSubImage2D(...arguments)}catch(h){Ze("WebGLState:",h)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(h){Ze("WebGLState:",h)}}function Ce(){try{e.texStorage2D(...arguments)}catch(h){Ze("WebGLState:",h)}}function c(){try{e.texStorage3D(...arguments)}catch(h){Ze("WebGLState:",h)}}function r(){try{e.texImage2D(...arguments)}catch(h){Ze("WebGLState:",h)}}function b(){try{e.texImage3D(...arguments)}catch(h){Ze("WebGLState:",h)}}function Z(h){return F[h]!==void 0?F[h]:e.getParameter(h)}function k(h,V){F[h]!==V&&(e.pixelStorei(h,V),F[h]=V)}function te(h){W.equals(h)===!1&&(e.scissor(h.x,h.y,h.z,h.w),W.copy(h))}function se(h){he.equals(h)===!1&&(e.viewport(h.x,h.y,h.z,h.w),he.copy(h))}function B(h,V){let y=R.get(V);y===void 0&&(y=new WeakMap,R.set(V,y));let ae=y.get(h);ae===void 0&&(ae=e.getUniformBlockIndex(V,h.name),e.uniformBlockBinding(V,ae,ae),y.set(h,ae))}function G(h,V,y){const ee=R.get(V).get(h);D[ee]!==y&&(e.bindBufferBase(e.UNIFORM_BUFFER,ee,y),D[ee]=y)}function re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),X={},F={},j=null,ie={},S={},D={},v=new WeakMap,U=[],O=null,l=!1,f=null,E=null,L=null,M=null,C=null,g=null,o=null,p=new Qe(0,0,0),q=0,I=!1,N=null,z=null,$=null,T=null,Q=null,W.set(0,0,e.canvas.width,e.canvas.height),he.set(0,0,e.canvas.width,e.canvas.height),s.reset(),d.reset(),_.reset()}return{buffers:{color:s,depth:d,stencil:_},enable:_e,disable:we,bindFramebuffer:ht,drawBuffers:be,useProgram:qe,setBlending:ut,setMaterial:nt,setFlipSided:_t,setCullFace:Je,setLineWidth:bt,setPolygonOffset:ot,setScissorTest:vt,activeTexture:St,bindTexture:xt,unbindTexture:x,compressedTexImage2D:Tt,compressedTexImage3D:Ye,texImage2D:r,texImage3D:b,pixelStorei:k,getParameter:Z,updateUBOMapping:B,uniformBlockBinding:G,texStorage2D:Ce,texStorage3D:c,texSubImage2D:$e,texSubImage3D:ue,compressedTexSubImage2D:it,compressedTexSubImage3D:Te,scissor:te,viewport:se,reset:re}}function lc(e,n,t,i,u,s,d){const _=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,D=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),R=new gt,X=new WeakMap,F=new Set;let S;const v=new WeakMap,U=new Set,O=new FinalizationRegistry(c=>U.delete(c));let l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(c,r){return l?new OffscreenCanvas(c,r):mo("canvas")}function E(c,r,b){let Z=1;const k=Ce(c);if((k.width>b||k.height>b)&&(Z=b/Math.max(k.width,k.height)),Z<1)if(typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&c instanceof ImageBitmap||typeof VideoFrame<"u"&&c instanceof VideoFrame){const te=Math.floor(Z*k.width),se=Math.floor(Z*k.height);S===void 0&&(S=f(te,se));const B=r?f(te,se):S;return B.width=te,B.height=se,B.getContext("2d").drawImage(c,0,0,te,se),Ve("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+te+"x"+se+")."),B}else return"data"in c&&Ve("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),c;return c}function L(c){return c.generateMipmaps}function M(c){e.generateMipmap(c)}function C(c){return c.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:c.isWebGL3DRenderTarget?e.TEXTURE_3D:c.isWebGLArrayRenderTarget||c.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function g(c,r,b,Z,k,te=!1){if(c!==null){if(e[c]!==void 0)return e[c];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+c+"'")}let se;Z&&(se=n.get("EXT_texture_norm16"),se||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let B=r;if(r===e.RED&&(b===e.FLOAT&&(B=e.R32F),b===e.HALF_FLOAT&&(B=e.R16F),b===e.UNSIGNED_BYTE&&(B=e.R8),b===e.UNSIGNED_SHORT&&se&&(B=se.R16_EXT),b===e.SHORT&&se&&(B=se.R16_SNORM_EXT)),r===e.RED_INTEGER&&(b===e.UNSIGNED_BYTE&&(B=e.R8UI),b===e.UNSIGNED_SHORT&&(B=e.R16UI),b===e.UNSIGNED_INT&&(B=e.R32UI),b===e.BYTE&&(B=e.R8I),b===e.SHORT&&(B=e.R16I),b===e.INT&&(B=e.R32I)),r===e.RG&&(b===e.FLOAT&&(B=e.RG32F),b===e.HALF_FLOAT&&(B=e.RG16F),b===e.UNSIGNED_BYTE&&(B=e.RG8),b===e.UNSIGNED_SHORT&&se&&(B=se.RG16_EXT),b===e.SHORT&&se&&(B=se.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(b===e.UNSIGNED_BYTE&&(B=e.RG8UI),b===e.UNSIGNED_SHORT&&(B=e.RG16UI),b===e.UNSIGNED_INT&&(B=e.RG32UI),b===e.BYTE&&(B=e.RG8I),b===e.SHORT&&(B=e.RG16I),b===e.INT&&(B=e.RG32I)),r===e.RGB_INTEGER&&(b===e.UNSIGNED_BYTE&&(B=e.RGB8UI),b===e.UNSIGNED_SHORT&&(B=e.RGB16UI),b===e.UNSIGNED_INT&&(B=e.RGB32UI),b===e.BYTE&&(B=e.RGB8I),b===e.SHORT&&(B=e.RGB16I),b===e.INT&&(B=e.RGB32I)),r===e.RGBA_INTEGER&&(b===e.UNSIGNED_BYTE&&(B=e.RGBA8UI),b===e.UNSIGNED_SHORT&&(B=e.RGBA16UI),b===e.UNSIGNED_INT&&(B=e.RGBA32UI),b===e.BYTE&&(B=e.RGBA8I),b===e.SHORT&&(B=e.RGBA16I),b===e.INT&&(B=e.RGBA32I)),r===e.RGB&&(b===e.UNSIGNED_SHORT&&se&&(B=se.RGB16_EXT),b===e.SHORT&&se&&(B=se.RGB16_SNORM_EXT),b===e.UNSIGNED_INT_5_9_9_9_REV&&(B=e.RGB9_E5),b===e.UNSIGNED_INT_10F_11F_11F_REV&&(B=e.R11F_G11F_B10F)),r===e.RGBA){const G=te?wr:et.getTransfer(k);b===e.FLOAT&&(B=e.RGBA32F),b===e.HALF_FLOAT&&(B=e.RGBA16F),b===e.UNSIGNED_BYTE&&(B=G===Ke?e.SRGB8_ALPHA8:e.RGBA8),b===e.UNSIGNED_SHORT&&se&&(B=se.RGBA16_EXT),b===e.SHORT&&se&&(B=se.RGBA16_SNORM_EXT),b===e.UNSIGNED_SHORT_4_4_4_4&&(B=e.RGBA4),b===e.UNSIGNED_SHORT_5_5_5_1&&(B=e.RGB5_A1)}return(B===e.R16F||B===e.R32F||B===e.RG16F||B===e.RG32F||B===e.RGBA16F||B===e.RGBA32F)&&n.get("EXT_color_buffer_float"),B}function o(c,r){let b;return c?r===null||r===Kt||r===Jt?b=e.DEPTH24_STENCIL8:r===Ot?b=e.DEPTH32F_STENCIL8:r===Mn&&(b=e.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):r===null||r===Kt||r===Jt?b=e.DEPTH_COMPONENT24:r===Ot?b=e.DEPTH_COMPONENT32F:r===Mn&&(b=e.DEPTH_COMPONENT16),b}function p(c,r){return L(c)===!0||c.isFramebufferTexture&&c.minFilter!==kt&&c.minFilter!==Rt?Math.log2(Math.max(r.width,r.height))+1:c.mipmaps.length>0?c.mipmaps.length:c.isCompressedTexture&&Array.isArray(c.image)?r.mipmaps.length:1}function q(c){const r=new WeakRef(c);i.get(c).__ref=r,U.add(r),O.register(c,r,r)}function I(c){const r=i.get(c).__ref;r!==void 0&&(U.delete(r),O.unregister(r))}function N(c){$(c.target)}function z(c){T(c.target)}function $(c){c.removeEventListener("dispose",N),I(c),Y(c),c.isVideoTexture&&X.delete(c),c.isHTMLTexture&&F.delete(c)}function T(c){c.removeEventListener("dispose",z),I(c),le(c)}function Q(){for(const c of U){const r=c.deref();r!==void 0&&(r.isRenderTarget===!0?T(r):$(r))}U.clear(),F.clear()}function Y(c){const r=i.get(c);if(r.__webglInit===void 0)return;const b=c.source,Z=v.get(b);if(Z){const k=Z[r.__cacheKey];k.usedTimes--,k.usedTimes===0&&H(c),Object.keys(Z).length===0&&v.delete(b)}i.remove(c)}function H(c){const r=i.get(c);e.deleteTexture(r.__webglTexture);const b=c.source,Z=v.get(b);delete Z[r.__cacheKey],d.memory.textures--}function le(c){const r=i.get(c);r.__depthDisposeCallback&&r.__depthDisposeCallback();const b=c.depthTexture;if(b&&b.renderTarget===c&&$(b),c.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(r.__webglFramebuffer[k]))for(let te=0;te<r.__webglFramebuffer[k].length;te++)e.deleteFramebuffer(r.__webglFramebuffer[k][te]);else e.deleteFramebuffer(r.__webglFramebuffer[k]);r.__webglDepthbuffer&&e.deleteRenderbuffer(r.__webglDepthbuffer[k])}else{if(Array.isArray(r.__webglFramebuffer))for(let k=0;k<r.__webglFramebuffer.length;k++)e.deleteFramebuffer(r.__webglFramebuffer[k]);else e.deleteFramebuffer(r.__webglFramebuffer);if(r.__webglDepthbuffer&&e.deleteRenderbuffer(r.__webglDepthbuffer),r.__webglMultisampledFramebuffer&&e.deleteFramebuffer(r.__webglMultisampledFramebuffer),r.__webglColorRenderbuffer)for(let k=0;k<r.__webglColorRenderbuffer.length;k++)r.__webglColorRenderbuffer[k]&&e.deleteRenderbuffer(r.__webglColorRenderbuffer[k]);r.__webglDepthRenderbuffer&&e.deleteRenderbuffer(r.__webglDepthRenderbuffer)}const Z=c.textures;for(let k=0,te=Z.length;k<te;k++){const se=i.get(Z[k]);se.__webglTexture&&(e.deleteTexture(se.__webglTexture),d.memory.textures--),i.remove(Z[k])}i.remove(c)}let K=0;function j(){K=0}function ie(){return K}function Ae(c){K=c}function De(){const c=K;return c>=u.maxTextures&&Ve("WebGLTextures: Trying to use "+(c+1)+" texture units while this GPU supports only "+u.maxTextures),K+=1,c}function W(c){const r=[];return r.push(c.wrapS),r.push(c.wrapT),r.push(c.wrapR||0),r.push(c.magFilter),r.push(c.minFilter),r.push(c.anisotropy),r.push(c.internalFormat),r.push(c.format),r.push(c.type),r.push(c.generateMipmaps),r.push(c.mipmapsAutoUpdate),r.push(c.premultiplyAlpha),r.push(c.flipY),r.push(c.unpackAlignment),r.push(c.colorSpace),r.join()}function he(c,r){const b=i.get(c);if(c.isVideoTexture&&it(c),c.isRenderTargetTexture===!1&&c.isExternalTexture!==!0&&c.version>0&&b.__version!==c.version){const Z=c.image;if(Z===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(b,c,r);return}}else c.isExternalTexture&&(b.__webglTexture=c.sourceTexture?c.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,b.__webglTexture,e.TEXTURE0+r)}function Me(c,r){const b=i.get(c);if(c.isRenderTargetTexture===!1&&c.version>0&&b.__version!==c.version){nt(b,c,r);return}else c.isExternalTexture&&(b.__webglTexture=c.sourceTexture?c.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,b.__webglTexture,e.TEXTURE0+r)}function Re(c,r){const b=i.get(c);if(c.isRenderTargetTexture===!1&&c.version>0&&b.__version!==c.version){nt(b,c,r);return}t.bindTexture(e.TEXTURE_3D,b.__webglTexture,e.TEXTURE0+r)}function _e(c,r){const b=i.get(c);if(c.version>0&&b.__version!==c.version){_t(b,c,r);return}t.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+r)}const we={[Ca]:e.REPEAT,[Bn]:e.CLAMP_TO_EDGE,[ba]:e.MIRRORED_REPEAT},ht={[kt]:e.NEAREST,[Pa]:e.NEAREST_MIPMAP_NEAREST,[pn]:e.NEAREST_MIPMAP_LINEAR,[Rt]:e.LINEAR,[Cn]:e.LINEAR_MIPMAP_NEAREST,[Wt]:e.LINEAR_MIPMAP_LINEAR},be={[Da]:e.NEVER,[gr]:e.ALWAYS,[wa]:e.LESS,[Er]:e.LEQUAL,[Ia]:e.EQUAL,[mr]:e.GEQUAL,[La]:e.GREATER,[Ua]:e.NOTEQUAL};function qe(c,r){if(r.type===Ot&&n.has("OES_texture_float_linear")===!1&&(r.magFilter===Rt||r.magFilter===Cn||r.magFilter===pn||r.magFilter===Wt||r.minFilter===Rt||r.minFilter===Cn||r.minFilter===pn||r.minFilter===Wt)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(c,e.TEXTURE_WRAP_S,we[r.wrapS]),e.texParameteri(c,e.TEXTURE_WRAP_T,we[r.wrapT]),(c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY)&&e.texParameteri(c,e.TEXTURE_WRAP_R,we[r.wrapR]),e.texParameteri(c,e.TEXTURE_MAG_FILTER,ht[r.magFilter]),e.texParameteri(c,e.TEXTURE_MIN_FILTER,ht[r.minFilter]),r.compareFunction&&(e.texParameteri(c,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(c,e.TEXTURE_COMPARE_FUNC,be[r.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(r.magFilter===kt||r.minFilter!==pn&&r.minFilter!==Wt||r.type===Ot&&n.has("OES_texture_float_linear")===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){const b=n.get("EXT_texture_filter_anisotropic");e.texParameterf(c,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,u.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function ke(c,r){let b=!1;c.__webglInit===void 0&&(c.__webglInit=!0,r.addEventListener("dispose",N),q(r));const Z=r.source;let k=v.get(Z);k===void 0&&(k={},v.set(Z,k));const te=W(r);if(te!==c.__cacheKey){k[te]===void 0&&(k[te]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,b=!0),k[te].usedTimes++;const se=k[c.__cacheKey];se!==void 0&&(k[c.__cacheKey].usedTimes--,se.usedTimes===0&&H(r)),c.__cacheKey=te,c.__webglTexture=k[te].texture}return b}function Ne(c,r,b){return Math.floor(Math.floor(c/b)/r)}function ut(c,r,b,Z){const te=c.updateRanges;if(te.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,b,Z,r.data);else{te.sort((h,V)=>h.start-V.start);let se=0;for(let h=1;h<te.length;h++){const V=te[se],y=te[h],ae=V.start+V.count,ee=Ne(y.start,r.width,4),ne=Ne(V.start,r.width,4);y.start<=ae+1&&ee===ne&&Ne(y.start+y.count-1,r.width,4)===ee?V.count=Math.max(V.count,y.start+y.count-V.start):(++se,te[se]=y)}te.length=se+1;const B=t.getParameter(e.UNPACK_ROW_LENGTH),G=t.getParameter(e.UNPACK_SKIP_PIXELS),re=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let h=0,V=te.length;h<V;h++){const y=te[h],ae=Math.floor(y.start/4),ee=Math.ceil(y.count/4),ne=ae%r.width,Se=Math.floor(ae/r.width),Le=ee,J=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(e.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(e.TEXTURE_2D,0,ne,Se,Le,J,b,Z,r.data)}c.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,B),t.pixelStorei(e.UNPACK_SKIP_PIXELS,G),t.pixelStorei(e.UNPACK_SKIP_ROWS,re)}}function nt(c,r,b){let Z=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(Z=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(Z=e.TEXTURE_3D);const k=ke(c,r),te=r.source;t.bindTexture(Z,c.__webglTexture,e.TEXTURE0+b);const se=i.get(te);if(te.version!==se.__version||k===!0){if(t.activeTexture(e.TEXTURE0+b),(typeof ImageBitmap<"u"&&r.image instanceof ImageBitmap)===!1){const J=et.getPrimaries(et.workingColorSpace),xe=r.colorSpace===qt?null:et.getPrimaries(r.colorSpace),Ue=r.colorSpace===qt||J===xe?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let G=E(r.image,!1,u.maxTextureSize);G=Te(r,G);const re=s.convert(r.format,r.colorSpace),h=s.convert(r.type);let V=g(r.internalFormat,re,h,r.normalized,r.colorSpace,r.isVideoTexture);qe(Z,r);let y;const ae=r.mipmaps,ee=r.isVideoTexture!==!0,ne=se.__version===void 0||k===!0,Se=te.dataReady,Le=p(r,G);if(r.isDepthTexture)V=o(r.format===Xt,r.type),ne&&(ee?t.texStorage2D(e.TEXTURE_2D,1,V,G.width,G.height):t.texImage2D(e.TEXTURE_2D,0,V,G.width,G.height,0,re,h,null));else if(r.isDataTexture)if(ae.length>0){ee&&ne&&t.texStorage2D(e.TEXTURE_2D,Le,V,ae[0].width,ae[0].height);for(let J=0,xe=ae.length;J<xe;J++)y=ae[J],ee?Se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,y.width,y.height,re,h,y.data):t.texImage2D(e.TEXTURE_2D,J,V,y.width,y.height,0,re,h,y.data);r.generateMipmaps=!1}else ee?(ne&&t.texStorage2D(e.TEXTURE_2D,Le,V,G.width,G.height),Se&&ut(r,G,re,h)):t.texImage2D(e.TEXTURE_2D,0,V,G.width,G.height,0,re,h,G.data);else if(r.isCompressedTexture)if(r.isCompressedArrayTexture){ee&&ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Le,V,ae[0].width,ae[0].height,G.depth);for(let J=0,xe=ae.length;J<xe;J++)if(y=ae[J],r.format!==Bt)if(re!==null)if(ee){if(Se)if(r.layerUpdates.size>0){const Ue=ki(y.width,y.height,r.format,r.type);for(const ce of r.layerUpdates){const He=y.data.subarray(ce*Ue/y.data.BYTES_PER_ELEMENT,(ce+1)*Ue/y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,ce,y.width,y.height,1,re,He)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,y.width,y.height,G.depth,re,y.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,V,y.width,y.height,G.depth,0,y.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Se&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,y.width,y.height,G.depth,re,h,y.data):t.texImage3D(e.TEXTURE_2D_ARRAY,J,V,y.width,y.height,G.depth,0,re,h,y.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{ee&&ne&&t.texStorage2D(e.TEXTURE_2D,Le,V,ae[0].width,ae[0].height);for(let J=0,xe=ae.length;J<xe;J++)y=ae[J],r.format!==Bt?re!==null?ee?Se&&t.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,y.width,y.height,re,y.data):t.compressedTexImage2D(e.TEXTURE_2D,J,V,y.width,y.height,0,y.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,y.width,y.height,re,h,y.data):t.texImage2D(e.TEXTURE_2D,J,V,y.width,y.height,0,re,h,y.data)}else if(r.isDataArrayTexture)if(ee){if(ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Le,V,G.width,G.height,G.depth),Se)if(r.layerUpdates.size>0){const J=ki(G.width,G.height,r.format,r.type);for(const xe of r.layerUpdates){const Ue=G.data.subarray(xe*J/G.data.BYTES_PER_ELEMENT,(xe+1)*J/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,xe,G.width,G.height,1,re,h,Ue)}r.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,re,h,G.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,V,G.width,G.height,G.depth,0,re,h,G.data);else if(r.isData3DTexture)ee?(ne&&t.texStorage3D(e.TEXTURE_3D,Le,V,G.width,G.height,G.depth),Se&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,re,h,G.data)):t.texImage3D(e.TEXTURE_3D,0,V,G.width,G.height,G.depth,0,re,h,G.data);else if(r.isFramebufferTexture){if(ne)if(ee)t.texStorage2D(e.TEXTURE_2D,Le,V,G.width,G.height);else{let J=G.width,xe=G.height;for(let Ue=0;Ue<Le;Ue++)t.texImage2D(e.TEXTURE_2D,Ue,V,J,xe,0,re,h,null),J>>=1,xe>>=1}}else if(r.isHTMLTexture){if("texElementImage2D"in e){const J=e.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),G.parentNode!==J){J.appendChild(G),F.add(r),J.onpaint=xe=>{const Ue=xe.changedElements;for(const ce of F)Ue.includes(ce.image)&&(ce.needsUpdate=!0)},J.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,G);else{const Ue=e.RGBA,ce=e.RGBA,He=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Ue,ce,He,G)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ee&&ne){const J=Ce(ae[0]);t.texStorage2D(e.TEXTURE_2D,Le,V,J.width,J.height)}for(let J=0,xe=ae.length;J<xe;J++)y=ae[J],ee?Se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,re,h,y):t.texImage2D(e.TEXTURE_2D,J,V,re,h,y);r.generateMipmaps=!1}else if(ee){if(ne){const J=Ce(G);t.texStorage2D(e.TEXTURE_2D,Le,V,J.width,J.height)}Se&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,re,h,G)}else t.texImage2D(e.TEXTURE_2D,0,V,re,h,G);L(r)&&r.mipmapsAutoUpdate===!0&&M(Z),se.__version=te.version,r.onUpdate&&r.onUpdate(r)}c.__version=r.version}function _t(c,r,b){if(r.image.length!==6)return;const Z=ke(c,r),k=r.source;t.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture,e.TEXTURE0+b);const te=i.get(k);if(k.version!==te.__version||Z===!0){t.activeTexture(e.TEXTURE0+b);const se=et.getPrimaries(et.workingColorSpace),B=r.colorSpace===qt?null:et.getPrimaries(r.colorSpace),G=r.colorSpace===qt||se===B?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);const re=r.isCompressedTexture||r.image[0].isCompressedTexture,h=r.image[0]&&r.image[0].isDataTexture,V=[];for(let ce=0;ce<6;ce++)!re&&!h?V[ce]=E(r.image[ce],!0,u.maxCubemapSize):V[ce]=h?r.image[ce].image:r.image[ce],V[ce]=Te(r,V[ce]);const y=V[0],ae=s.convert(r.format,r.colorSpace),ee=s.convert(r.type);let ne=g(r.internalFormat,ae,ee,r.normalized,r.colorSpace);const Se=r.isVideoTexture!==!0,Le=te.__version===void 0||Z===!0,J=k.dataReady;let xe=p(r,y);qe(e.TEXTURE_CUBE_MAP,r);let Ue;if(r.isDepthTexture){if(ne=o(r.format===Xt,r.type),Le)if(Se)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ne,y.width,y.height);else for(let ce=0;ce<6;ce++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,y.width,y.height,0,ae,ee,null)}else if(re){Se&&Le&&t.texStorage2D(e.TEXTURE_CUBE_MAP,xe,ne,y.width,y.height);for(let ce=0;ce<6;ce++){Ue=V[ce].mipmaps;for(let He=0;He<Ue.length;He++){const st=Ue[He];r.format!==Bt?ae!==null?Se?J&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,0,0,st.width,st.height,ae,st.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,ne,st.width,st.height,0,st.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,0,0,st.width,st.height,ae,ee,st.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,ne,st.width,st.height,0,ae,ee,st.data)}}}else{if(Ue=r.mipmaps,Se&&Le){Ue.length>0&&xe++;const ce=Ce(V[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,xe,ne,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(h){Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,V[ce].width,V[ce].height,ae,ee,V[ce].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,V[ce].width,V[ce].height,0,ae,ee,V[ce].data);for(let He=0;He<Ue.length;He++){const Ft=Ue[He].image[ce].image;Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,0,0,Ft.width,Ft.height,ae,ee,Ft.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,ne,Ft.width,Ft.height,0,ae,ee,Ft.data)}}else{Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ae,ee,V[ce]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,ae,ee,V[ce]);for(let He=0;He<Ue.length;He++){const st=Ue[He];Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,0,0,ae,ee,st.image[ce]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,ne,ae,ee,st.image[ce])}}}L(r)&&r.mipmapsAutoUpdate===!0&&M(e.TEXTURE_CUBE_MAP),te.__version=k.version,r.onUpdate&&r.onUpdate(r)}c.__version=r.version}function Je(c,r,b,Z,k,te){const se=s.convert(b.format,b.colorSpace),B=s.convert(b.type),G=g(b.internalFormat,se,B,b.normalized,b.colorSpace),re=i.get(r),h=i.get(b);if(h.__renderTarget=r,!re.__hasExternalTextures){const V=Math.max(1,r.width>>te),y=Math.max(1,r.height>>te);k===e.TEXTURE_3D||k===e.TEXTURE_2D_ARRAY?t.texImage3D(k,te,G,V,y,r.depth,0,se,B,null):t.texImage2D(k,te,G,V,y,0,se,B,null)}t.bindFramebuffer(e.FRAMEBUFFER,c),ue(r)?_.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,k,h.__webglTexture,0,$e(r)):(k===e.TEXTURE_2D||k>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Z,k,h.__webglTexture,te),t.bindFramebuffer(e.FRAMEBUFFER,null)}function bt(c,r,b){if(e.bindRenderbuffer(e.RENDERBUFFER,c),r.depthBuffer){const Z=r.depthTexture,k=Z&&Z.isDepthTexture?Z.type:null,te=o(r.stencilBuffer,k),se=r.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ue(r)?_.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,$e(r),te,r.width,r.height):b?e.renderbufferStorageMultisample(e.RENDERBUFFER,$e(r),te,r.width,r.height):e.renderbufferStorage(e.RENDERBUFFER,te,r.width,r.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,c)}else{const Z=r.textures;for(let k=0;k<Z.length;k++){const te=Z[k],se=s.convert(te.format,te.colorSpace),B=s.convert(te.type),G=g(te.internalFormat,se,B,te.normalized,te.colorSpace);ue(r)?_.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,$e(r),G,r.width,r.height):b?e.renderbufferStorageMultisample(e.RENDERBUFFER,$e(r),G,r.width,r.height):e.renderbufferStorage(e.RENDERBUFFER,G,r.width,r.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ot(c,r,b){const Z=r.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,c),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const k=i.get(r.depthTexture);k.__renderTarget=r;const te=Z?r.depthTexture.image[0]:r.depthTexture.image;(!k.__webglTexture||te.width!==r.width||te.height!==r.height)&&(te.width=r.width,te.height=r.height,r.depthTexture.needsUpdate=!0),Z?_e(r.depthTexture,0):he(r.depthTexture,0);const se=k.__webglTexture,B=$e(r),G=Z?e.TEXTURE_CUBE_MAP_POSITIVE_X+b:e.TEXTURE_2D,re=r.depthTexture.format===Xt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===fn)ue(r)?_.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,G,se,0,B):e.framebufferTexture2D(e.FRAMEBUFFER,re,G,se,0);else if(r.depthTexture.format===Xt)ue(r)?_.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,G,se,0,B):e.framebufferTexture2D(e.FRAMEBUFFER,re,G,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(c){const r=i.get(c),b=c.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==c.depthTexture){const Z=c.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),Z){const k=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,Z.removeEventListener("dispose",k)};Z.addEventListener("dispose",k),r.__depthDisposeCallback=k}r.__boundDepthTexture=Z}if(c.depthTexture&&!r.__autoAllocateDepthBuffer)if(b)for(let Z=0;Z<6;Z++)ot(r.__webglFramebuffer[Z],c,Z);else c.texture.mipmaps.length>0?ot(r.__webglFramebuffer[0],c,0):ot(r.__webglFramebuffer,c,0);else if(b){r.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[Z]),r.__webglDepthbuffer[Z]===void 0)r.__webglDepthbuffer[Z]=e.createRenderbuffer(),bt(r.__webglDepthbuffer[Z],c,!1);else{const k=c.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=r.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,k,e.RENDERBUFFER,te)}}else if(c.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),bt(r.__webglDepthbuffer,c,!1);else{const k=c.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,k,e.RENDERBUFFER,te)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function St(c,r,b){const Z=i.get(c);r!==void 0&&Je(Z.__webglFramebuffer,c,c.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),b!==void 0&&vt(c)}function xt(c){const r=c.texture,b=i.get(c),Z=i.get(r);c.addEventListener("dispose",z),q(c);const k=c.textures,te=c.isWebGLCubeRenderTarget===!0,se=k.length>1;if(se||(Z.__webglTexture===void 0&&(Z.__webglTexture=e.createTexture()),Z.__version=r.version,d.memory.textures++),te){b.__webglFramebuffer=[];for(let B=0;B<6;B++)if(r.mipmaps.length>0){b.__webglFramebuffer[B]=[];for(let G=0;G<r.mipmaps.length;G++)b.__webglFramebuffer[B][G]=e.createFramebuffer()}else b.__webglFramebuffer[B]=e.createFramebuffer()}else{if(r.mipmaps.length>0){b.__webglFramebuffer=[];for(let B=0;B<r.mipmaps.length;B++)b.__webglFramebuffer[B]=e.createFramebuffer()}else b.__webglFramebuffer=e.createFramebuffer();if(se)for(let B=0,G=k.length;B<G;B++){const re=i.get(k[B]);re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture(),d.memory.textures++)}if(c.samples>0&&ue(c)===!1){b.__webglMultisampledFramebuffer=e.createFramebuffer(),b.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let B=0;B<k.length;B++){const G=k[B];b.__webglColorRenderbuffer[B]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,b.__webglColorRenderbuffer[B]);const re=s.convert(G.format,G.colorSpace),h=s.convert(G.type),V=g(G.internalFormat,re,h,G.normalized,G.colorSpace,c.isXRRenderTarget===!0),y=$e(c);e.renderbufferStorageMultisample(e.RENDERBUFFER,y,V,c.width,c.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+B,e.RENDERBUFFER,b.__webglColorRenderbuffer[B])}e.bindRenderbuffer(e.RENDERBUFFER,null),c.depthBuffer&&(b.__webglDepthRenderbuffer=e.createRenderbuffer(),bt(b.__webglDepthRenderbuffer,c,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(te){t.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),qe(e.TEXTURE_CUBE_MAP,r);for(let B=0;B<6;B++)if(r.mipmaps.length>0)for(let G=0;G<r.mipmaps.length;G++)Je(b.__webglFramebuffer[B][G],c,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+B,G);else Je(b.__webglFramebuffer[B],c,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);L(r)?M(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),t.unbindTexture()}else if(se){for(let B=0,G=k.length;B<G;B++){const re=k[B],h=i.get(re);let V=e.TEXTURE_2D;(c.isWebGL3DRenderTarget||c.isWebGLArrayRenderTarget)&&(V=c.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(V,h.__webglTexture),qe(V,re),Je(b.__webglFramebuffer,c,re,e.COLOR_ATTACHMENT0+B,V,0),L(re)&&M(V)}t.unbindTexture()}else{let B=e.TEXTURE_2D;if((c.isWebGL3DRenderTarget||c.isWebGLArrayRenderTarget)&&(B=c.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(B,Z.__webglTexture),qe(B,r),r.mipmaps.length>0)for(let G=0;G<r.mipmaps.length;G++)Je(b.__webglFramebuffer[G],c,r,e.COLOR_ATTACHMENT0,B,G);else Je(b.__webglFramebuffer,c,r,e.COLOR_ATTACHMENT0,B,0);L(r)?M(B):r.mipmaps.length>0&&e.texParameteri(B,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),t.unbindTexture()}c.depthBuffer&&vt(c)}function x(c){const r=c.textures;for(let b=0,Z=r.length;b<Z;b++){const k=r[b];if(L(k)&&k.mipmapsAutoUpdate===!0){const te=C(c),se=i.get(k).__webglTexture;t.bindTexture(te,se),M(te),t.unbindTexture()}}}const Tt=[];function Ye(c){if(c.samples>0){if(ue(c)===!1){const r=c.textures,b=c.width,Z=c.height;let k=e.COLOR_BUFFER_BIT;const te=c.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=i.get(c),B=r.length>1;if(B)for(let re=0;re<r.length;re++)t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),c.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let re=0;re<r.length;re++){if(c.resolveDepthBuffer&&(c.depthBuffer&&(k|=e.DEPTH_BUFFER_BIT),c.stencilBuffer&&c.resolveStencilBuffer&&(k|=e.STENCIL_BUFFER_BIT)),B){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,se.__webglColorRenderbuffer[re]);const h=i.get(r[re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,h,0)}e.blitFramebuffer(0,0,b,Z,0,0,b,Z,k,e.NEAREST),D===!0&&(Tt.length=0,Tt.push(e.COLOR_ATTACHMENT0+re),c.depthBuffer&&c.storeMultisampledDepthBuffer===!1&&Tt.push(te),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),B)for(let re=0;re<r.length;re++){t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,se.__webglColorRenderbuffer[re]);const h=i.get(r[re]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,h,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(c.depthBuffer&&c.storeMultisampledDepthBuffer===!1&&D){const r=c.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[r])}}}function $e(c){return Math.min(u.maxSamples,c.samples)}function ue(c){const r=i.get(c);return c.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&r.__useRenderToTexture!==!1}function it(c){const r=d.render.frame;X.get(c)!==r&&(X.set(c,r),c.update())}function Te(c,r){const b=c.colorSpace,Z=c.format,k=c.type;return c.isCompressedTexture===!0||c.isVideoTexture===!0||b!==zn&&b!==qt&&(et.getTransfer(b)===Ke?(Z!==Bt||k!==Ut)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",b)),r}function Ce(c){return typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement?(R.width=c.naturalWidth||c.width,R.height=c.naturalHeight||c.height):typeof VideoFrame<"u"&&c instanceof VideoFrame?(R.width=c.displayWidth,R.height=c.displayHeight):(R.width=c.width,R.height=c.height),R}this.allocateTextureUnit=De,this.resetTextureUnits=j,this.getTextureUnits=ie,this.setTextureUnits=Ae,this.setTexture2D=he,this.setTexture2DArray=Me,this.setTexture3D=Re,this.setTextureCube=_e,this.rebindTextures=St,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=x,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=ue,this.dispose=Q}function cc(e,n){function t(i,u=qt){let s;const d=et.getTransfer(u);if(i===Ut)return e.UNSIGNED_BYTE;if(i===Ar)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Rr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ro)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ao)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===oo)return e.BYTE;if(i===so)return e.SHORT;if(i===Mn)return e.UNSIGNED_SHORT;if(i===Lr)return e.INT;if(i===Kt)return e.UNSIGNED_INT;if(i===Ot)return e.FLOAT;if(i===Nt)return e.HALF_FLOAT;if(i===fo)return e.ALPHA;if(i===uo)return e.RGB;if(i===Bt)return e.RGBA;if(i===fn)return e.DEPTH_COMPONENT;if(i===Xt)return e.DEPTH_STENCIL;if(i===lo)return e.RED;if(i===Tr)return e.RED_INTEGER;if(i===Qt)return e.RG;if(i===xr)return e.RG_INTEGER;if(i===Sr)return e.RGBA_INTEGER;if(i===Ln||i===In||i===wn||i===Dn)if(d===Ke)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ln)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===In)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ln)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===In)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wn)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dn)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pi||i===hi||i===_i||i===mi)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===pi)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hi)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_i)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mi)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ei||i===gi||i===Mi||i===vi||i===Si||i===Vn||i===xi)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ei||i===gi)return d===Ke?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Mi)return d===Ke?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===vi)return s.COMPRESSED_R11_EAC;if(i===Si)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Vn)return s.COMPRESSED_RG11_EAC;if(i===xi)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ti||i===Ai||i===Ri||i===bi||i===Ci||i===Pi||i===Ui||i===Li||i===Ii||i===wi||i===Di||i===Ni||i===Fi||i===yi)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ti)return d===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ai)return d===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ri)return d===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bi)return d===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ci)return d===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pi)return d===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ui)return d===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Li)return d===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ii)return d===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wi)return d===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Di)return d===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ni)return d===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fi)return d===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yi)return d===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oi||i===Bi||i===Gi)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(i===Oi)return d===Ke?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bi)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gi)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hi||i===Vi||i===Wn||i===Wi)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(i===Hi)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Vi)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wn)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wi)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jt?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const dc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pc=`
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

}`;class hc{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Ur(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Zt({vertexShader:dc,fragmentShader:pc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new br(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _c extends Va{constructor(n,t){super();const i=this;let u=null,s=1,d=null,_="local-floor",D=1,R=null,X=null,F=null,S=null,v=null,U=null;const O=typeof XRWebGLBinding<"u",l=new hc,f={},E=t.getContextAttributes();let L=null,M=null;const C=[],g=[],o=new gt;let p=null,q=null;const I=new Pn;I.viewport=new Et;const N=new Pn;N.viewport=new Et;const z=[I,N],$=new Wa;let T=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let he=C[W];return he===void 0&&(he=new Un,C[W]=he),he.getTargetRaySpace()},this.getControllerGrip=function(W){let he=C[W];return he===void 0&&(he=new Un,C[W]=he),he.getGripSpace()},this.getHand=function(W){let he=C[W];return he===void 0&&(he=new Un,C[W]=he),he.getHandSpace()};function Y(W){const he=g.indexOf(W.inputSource);if(he===-1)return;const Me=C[he];Me!==void 0&&(Me.update(W.inputSource,W.frame,R||d),Me.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){u.removeEventListener("select",Y),u.removeEventListener("selectstart",Y),u.removeEventListener("selectend",Y),u.removeEventListener("squeeze",Y),u.removeEventListener("squeezestart",Y),u.removeEventListener("squeezeend",Y),u.removeEventListener("end",H),u.removeEventListener("inputsourceschange",le);for(let W=0;W<C.length;W++){const he=g[W];he!==null&&(g[W]=null,C[W].disconnect(he))}T=null,Q=null,l.reset();for(const W in f)delete f[W];if(n.setRenderTarget(L),v=null,S=null,F=null,u=null,M=null,De.stop(),i.isPresenting=!1,n.setPixelRatio(p),n.setSize(o.width,o.height,!1),q!==null){const W=q.camera;W.fov=q.fov,W.zoom=q.zoom,W.updateProjectionMatrix(),q=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){_=W,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return R||d},this.setReferenceSpace=function(W){R=W},this.getBaseLayer=function(){return S!==null?S:v},this.getBinding=function(){return F===null&&O&&(F=new XRWebGLBinding(u,t)),F},this.getFrame=function(){return U},this.getSession=function(){return u},this.setSession=async function(W){if(u=W,u!==null){if(L=n.getRenderTarget(),u.addEventListener("select",Y),u.addEventListener("selectstart",Y),u.addEventListener("selectend",Y),u.addEventListener("squeeze",Y),u.addEventListener("squeezestart",Y),u.addEventListener("squeezeend",Y),u.addEventListener("end",H),u.addEventListener("inputsourceschange",le),E.xrCompatible!==!0&&await t.makeXRCompatible(),p=n.getPixelRatio(),n.getSize(o),O&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Re=null,_e=null;E.depth&&(_e=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=E.stencil?Xt:fn,Re=E.stencil?Jt:Kt);const we={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};F=this.getBinding(),S=F.createProjectionLayer(we),u.updateRenderState({layers:[S]}),n.setPixelRatio(1),n.setSize(S.textureWidth,S.textureHeight,!1),M=new Lt(S.textureWidth,S.textureHeight,{format:Bt,type:Ut,depthTexture:new sn(S.textureWidth,S.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:E.stencil,colorSpace:n.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}else{const Me={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};v=new XRWebGLLayer(u,t,Me),u.updateRenderState({baseLayer:v}),n.setPixelRatio(1),n.setSize(v.framebufferWidth,v.framebufferHeight,!1),M=new Lt(v.framebufferWidth,v.framebufferHeight,{format:Bt,type:Ut,colorSpace:n.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(D),R=null,d=await u.requestReferenceSpace(_),De.setContext(u),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return l.getDepthTexture()};function le(W){for(let he=0;he<W.removed.length;he++){const Me=W.removed[he],Re=g.indexOf(Me);Re>=0&&(g[Re]=null,C[Re].disconnect(Me))}for(let he=0;he<W.added.length;he++){const Me=W.added[he];let Re=g.indexOf(Me);if(Re===-1){for(let we=0;we<C.length;we++)if(we>=g.length){g.push(Me),Re=we;break}else if(g[we]===null){g[we]=Me,Re=we;break}if(Re===-1)break}const _e=C[Re];_e&&_e.connect(Me)}}function K(W,he){he===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(he.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(u===null)return;let he=W.near,Me=W.far;l.texture!==null&&(l.depthNear>0&&(he=l.depthNear),l.depthFar>0&&(Me=l.depthFar)),$.near=N.near=I.near=he,$.far=N.far=I.far=Me,(T!==$.near||Q!==$.far)&&(u.updateRenderState({depthNear:$.near,depthFar:$.far}),T=$.near,Q=$.far),$.layers.mask=W.layers.mask|6,I.layers.mask=$.layers.mask&-5,N.layers.mask=$.layers.mask&-3;const Re=W.parent,_e=$.cameras;K($,Re);for(let we=0;we<_e.length;we++)K(_e[we],Re);$.projectionMatrix.copy(I.projectionMatrix),$.projectionMatrixInverse.copy(I.projectionMatrixInverse),q===null&&W.isPerspectiveCamera&&(q={camera:W,fov:W.fov,zoom:W.zoom}),j(W,$,Re)};function j(W,he,Me){Me===null?W.matrix.copy(he.matrixWorld):(W.matrix.copy(Me.matrixWorld),W.matrix.invert(),W.matrix.multiply(he.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(he.projectionMatrix),W.projectionMatrixInverse.copy(he.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ka*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(S===null&&v===null))return D},this.setFoveation=function(W){D=W,S!==null&&(S.fixedFoveation=W),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=W)},this.hasDepthSensing=function(){return l.texture!==null},this.getDepthSensingMesh=function(){return l.getMesh($)},this.getCameraTexture=function(W){return f[W]};let ie=null;function Ae(W,he){if(X=he.getViewerPose(R||d),U=he,X!==null){const Me=X.views;v!==null&&(n.setRenderTargetFramebuffer(M,v.framebuffer),n.setRenderTarget(M));let Re=!1;Me.length!==$.cameras.length&&($.cameras.length=0,Re=!0);for(let be=0;be<Me.length;be++){const qe=Me[be];let ke=null;if(v!==null)ke=v.getViewport(qe);else{const ut=F.getViewSubImage(S,qe);ke=ut.viewport,be===0&&(n.setRenderTargetTextures(M,ut.colorTexture,ut.depthStencilTexture),n.setRenderTarget(M))}let Ne=z[be];Ne===void 0&&(Ne=new Pn,Ne.layers.enable(be),Ne.viewport=new Et,z[be]=Ne),Ne.matrix.fromArray(qe.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(qe.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(ke.x,ke.y,ke.width,ke.height),be===0&&($.matrix.copy(Ne.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Re===!0&&$.cameras.push(Ne)}const _e=u.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&O){F=i.getBinding();const be=F.getDepthInformation(Me[0]);be&&be.isValid&&be.texture&&l.init(be,u.renderState)}if(_e&&_e.includes("camera-access")&&O){n.state.unbindTexture(),F=i.getBinding();for(let be=0;be<Me.length;be++){const qe=Me[be].camera;if(qe){let ke=f[qe];ke||(ke=new Ur,f[qe]=ke);const Ne=F.getCameraImage(qe);ke.sourceTexture=Ne}}}}for(let Me=0;Me<C.length;Me++){const Re=g[Me],_e=C[Me];Re!==null&&_e!==void 0&&_e.update(Re,he,R||d)}ie&&ie(W,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),U=null}const De=new Wr;De.setAnimationLoop(Ae),this.setAnimationLoop=function(W){ie=W},this.dispose=function(){}}}const mc=new $t,Jr=new Oe;Jr.set(-1,0,0,0,1,0,0,0,1);function Ec(e,n){function t(l,f){l.matrixAutoUpdate===!0&&l.updateMatrix(),f.value.copy(l.matrix)}function i(l,f){f.color.getRGB(l.fogColor.value,Cr(e)),f.isFog?(l.fogNear.value=f.near,l.fogFar.value=f.far):f.isFogExp2&&(l.fogDensity.value=f.density)}function u(l,f,E,L,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(l,f):f.isMeshLambertMaterial?(s(l,f),f.envMap&&(l.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(l,f),F(l,f)):f.isMeshPhongMaterial?(s(l,f),X(l,f),f.envMap&&(l.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(l,f),S(l,f),f.isMeshPhysicalMaterial&&v(l,f,M)):f.isMeshMatcapMaterial?(s(l,f),U(l,f)):f.isMeshDepthMaterial?s(l,f):f.isMeshDistanceMaterial?(s(l,f),O(l,f)):f.isMeshNormalMaterial?s(l,f):f.isLineBasicMaterial?(d(l,f),f.isLineDashedMaterial&&_(l,f)):f.isPointsMaterial?D(l,f,E,L):f.isSpriteMaterial?R(l,f):f.isShadowMaterial?(l.color.value.copy(f.color),l.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(l,f){l.opacity.value=f.opacity,f.color&&l.diffuse.value.copy(f.color),f.emissive&&l.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(l.map.value=f.map,t(f.map,l.mapTransform)),f.alphaMap&&(l.alphaMap.value=f.alphaMap,t(f.alphaMap,l.alphaMapTransform)),f.bumpMap&&(l.bumpMap.value=f.bumpMap,t(f.bumpMap,l.bumpMapTransform),l.bumpScale.value=f.bumpScale,f.side===Mt&&(l.bumpScale.value*=-1)),f.normalMap&&(l.normalMap.value=f.normalMap,t(f.normalMap,l.normalMapTransform),l.normalScale.value.copy(f.normalScale),f.side===Mt&&l.normalScale.value.negate()),f.displacementMap&&(l.displacementMap.value=f.displacementMap,t(f.displacementMap,l.displacementMapTransform),l.displacementScale.value=f.displacementScale,l.displacementBias.value=f.displacementBias),f.emissiveMap&&(l.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,l.emissiveMapTransform)),f.specularMap&&(l.specularMap.value=f.specularMap,t(f.specularMap,l.specularMapTransform)),f.alphaTest>0&&(l.alphaTest.value=f.alphaTest);const E=n.get(f),L=E.envMap,M=E.envMapRotation;L&&(l.envMap.value=L,l.envMapRotation.value.setFromMatrix4(mc.makeRotationFromEuler(M)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&l.envMapRotation.value.premultiply(Jr),l.reflectivity.value=f.reflectivity,l.ior.value=f.ior,l.refractionRatio.value=f.refractionRatio),f.lightMap&&(l.lightMap.value=f.lightMap,l.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,l.lightMapTransform)),f.aoMap&&(l.aoMap.value=f.aoMap,l.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,l.aoMapTransform))}function d(l,f){l.diffuse.value.copy(f.color),l.opacity.value=f.opacity,f.map&&(l.map.value=f.map,t(f.map,l.mapTransform))}function _(l,f){l.dashSize.value=f.dashSize,l.totalSize.value=f.dashSize+f.gapSize,l.scale.value=f.scale}function D(l,f,E,L){l.diffuse.value.copy(f.color),l.opacity.value=f.opacity,l.size.value=f.size*E,l.scale.value=L*.5,f.map&&(l.map.value=f.map,t(f.map,l.uvTransform)),f.alphaMap&&(l.alphaMap.value=f.alphaMap,t(f.alphaMap,l.alphaMapTransform)),f.alphaTest>0&&(l.alphaTest.value=f.alphaTest)}function R(l,f){l.diffuse.value.copy(f.color),l.opacity.value=f.opacity,l.rotation.value=f.rotation,f.map&&(l.map.value=f.map,t(f.map,l.mapTransform)),f.alphaMap&&(l.alphaMap.value=f.alphaMap,t(f.alphaMap,l.alphaMapTransform)),f.alphaTest>0&&(l.alphaTest.value=f.alphaTest)}function X(l,f){l.specular.value.copy(f.specular),l.shininess.value=Math.max(f.shininess,1e-4)}function F(l,f){f.gradientMap&&(l.gradientMap.value=f.gradientMap)}function S(l,f){l.metalness.value=f.metalness,f.metalnessMap&&(l.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,l.metalnessMapTransform)),l.roughness.value=f.roughness,f.roughnessMap&&(l.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,l.roughnessMapTransform)),f.envMap&&(l.envMapIntensity.value=f.envMapIntensity)}function v(l,f,E){l.ior.value=f.ior,f.diffuseRoughness>0&&(l.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(l.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,l.diffuseRoughnessMapTransform))),f.sheen>0&&(l.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),l.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(l.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,l.sheenColorMapTransform)),f.sheenRoughnessMap&&(l.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,l.sheenRoughnessMapTransform))),f.clearcoat>0&&(l.clearcoat.value=f.clearcoat,l.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(l.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,l.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(l.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Mt&&l.clearcoatNormalScale.value.negate())),f.dispersion>0&&(l.dispersion.value=f.dispersion),f.retroreflectivity>0&&(l.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(l.iridescence.value=f.iridescence,l.iridescenceIOR.value=f.iridescenceIOR,l.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,l.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(l.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,l.iridescenceMapTransform)),f.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),f.transmission>0&&(l.transmission.value=f.transmission,l.transmissionSamplerMap.value=E.texture,l.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(l.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,l.transmissionMapTransform)),l.thickness.value=f.thickness,f.thicknessMap&&(l.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=f.attenuationDistance,l.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(l.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(l.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=f.specularIntensity,l.specularColor.value.copy(f.specularColor),f.specularColorMap&&(l.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,l.specularColorMapTransform)),f.specularIntensityMap&&(l.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,l.specularIntensityMapTransform))}function U(l,f){f.matcap&&(l.matcap.value=f.matcap)}function O(l,f){const E=n.get(f).light;l.referencePosition.value.setFromMatrixPosition(E.matrixWorld),l.nearDistance.value=E.shadow.camera.near,l.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:u}}function gc(e,n,t,i){let u={},s={};function d(E,L){const M=L.program;i.uniformBlockBinding(E,M,u[E.id])}function _(E,L){let M=u[E.id];M===void 0&&(U(E),M=D(E),u[E.id]=M,E.addEventListener("dispose",l));const C=L.program;i.updateUBOMapping(E,C);const g=n.render.frame;s[E.id]!==g&&(R(E),s[E.id]=g)}function D(E){const L=e.createBuffer(),M=E.__size,C=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,L),e.bufferData(e.UNIFORM_BUFFER,M,C),e.bindBuffer(e.UNIFORM_BUFFER,null),L}function R(E){const L=u[E.id],M=E.uniforms,C=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,L);for(let g=0,o=M.length;g<o;g++){const p=M[g];if(Array.isArray(p))for(let q=0,I=p.length;q<I;q++)X(p[q],g,q,C);else X(p,g,0,C)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function X(E,L,M,C){if(S(E,L,M,C)===!0){const g=E.__offset,o=E.value;if(Array.isArray(o)){let p=0;for(let q=0;q<o.length;q++){const I=o[q],N=O(I,!0);F(I,E.__data,p),p+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else F(o,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,g,E.__data)}}function F(E,L,M){typeof E=="number"||typeof E=="boolean"?L[M]=E:E.isMatrix3?(L[M]=E.elements[0],L[M+1]=E.elements[1],L[M+2]=E.elements[2],L[M+3]=0,L[M+4]=E.elements[3],L[M+5]=E.elements[4],L[M+6]=E.elements[5],L[M+7]=0,L[M+8]=E.elements[6],L[M+9]=E.elements[7],L[M+10]=E.elements[8],L[M+11]=0):ArrayBuffer.isView(E)?L.set(E.subarray(0,L.length-M),M):E.toArray(L,M)}function S(E,L,M,C){const g=E.value,o=L+"_"+M;if(Array.isArray(g)){C[o]===void 0&&(C[o]=[]);const p=C[o];let q=!1;for(let I=0;I<g.length;I++)v(g[I],p,I)===!0&&(q=!0);return q}return v(g,C,o)}function v(E,L,M){if(L[M]===void 0)return typeof E=="number"||typeof E=="boolean"?L[M]=E:ArrayBuffer.isView(E)?L[M]=E.slice():L[M]=E.clone(),!0;{const C=L[M];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return L[M]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(C.equals(E)===!1)return C.copy(E),!0}}return!1}function U(E){const L=E.uniforms;let M=0;const C=16;for(let o=0,p=L.length;o<p;o++){const q=Array.isArray(L[o])?L[o]:[L[o]];for(let I=0,N=q.length;I<N;I++){const z=q[I],$=Array.isArray(z.value)?z.value:[z.value],T=Array.isArray(L[o])||Array.isArray(z.value);let Q=M;for(let H=0,le=$.length;H<le;H++){const K=$[H],j=O(K,T),ie=M%C,Ae=ie%j.boundary,De=ie+Ae;M+=Ae,De!==0&&C-De<j.storage&&(M+=C-De),H===0&&(Q=M),M+=j.storage}const Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((M-Q)/Float32Array.BYTES_PER_ELEMENT),z.__offset=Q}}const g=M%C;return g>0&&(M+=C-g),E.__size=M,E.__cache={},this}function O(E,L){const M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=16,M.storage=48):E.isMatrix4?(M.boundary=16,M.storage=64):E.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(M.boundary=16,M.storage=E.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",E),L===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function l(E){const L=E.target;L.removeEventListener("dispose",l),e.deleteBuffer(u[L.id]),delete u[L.id],delete s[L.id]}function f(){for(const E in u)e.deleteBuffer(u[E]);u={},s={}}return{bind:d,update:_,dispose:f}}const Mc=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ct=null;function vc(){return Ct===null&&(Ct=new Xa(Mc,16,16,Qt,Nt),Ct.name="DFG_LUT",Ct.minFilter=Rt,Ct.magFilter=Rt,Ct.wrapS=Bn,Ct.wrapT=Bn,Ct.generateMipmaps=!1,Ct.needsUpdate=!0),Ct}class Sc{constructor(n={}){const{canvas:t=ra(),context:i=null,depth:u=!0,stencil:s=!1,alpha:d=!1,antialias:_=!1,premultipliedAlpha:D=!0,preserveDrawingBuffer:R=!1,powerPreference:X="default",failIfMajorPerformanceCaveat:F=!1,reversedDepthBuffer:S=!1,outputBufferType:v=Ut}=n;this.isWebGLRenderer=!0;let U;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");U=i.getContextAttributes().alpha}else U=d;const O=v,l=new Set([Sr,xr,Tr]),f=new Set([Ut,Kt,Mn,Jt,Ar,Rr]),E=new Uint32Array(4),L=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let C=null,g=null;const o=[],p=[];let q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let N=!1,z=null,$=null,T=null,Q=null;this._outputColorSpace=aa;let Y=0,H=0,le=null,K=-1,j=null;const ie=new Et,Ae=new Et;let De=null;const W=new Qe(0);let he=0,Me=t.width,Re=t.height,_e=1,we=null,ht=null;const be=new Et(0,0,Me,Re),qe=new Et(0,0,Me,Re);let ke=!1;const Ne=new _r,ut=new sa;let nt=!1,_t=!1;const Je=new $t,bt=new We,ot=new Et,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function xt(){return le===null?_e:1}let x=i;function Tt(a,m){return t.getContext(a,m)}let Ye,$e,ue,it,Te,Ce,c,r,b,Z,k,te,se,B,G,re,h,V,y,ae,ee,ne,Se;try{const a={alpha:!0,depth:u,stencil:s,antialias:_,premultipliedAlpha:D,preserveDrawingBuffer:R,powerPreference:X,failIfMajorPerformanceCaveat:F};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oa}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ce,!1),x===null){const m="webgl2";if(x=Tt(m,a),x===null)throw Tt(m)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(a){throw t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ze("WebGLRenderer: "+a.message),a}function Le(){Ye=new Au(x),Ye.init(),ee=new cc(x,Ye),$e=new pu(x,Ye,n,ee),ue=new uc(x,Ye),$e.reversedDepthBuffer&&S&&ue.buffers.depth.setReversed(!0),$=x.createFramebuffer(),T=x.createFramebuffer(),Q=x.createFramebuffer(),it=new Cu(x),Te=new $l,Ce=new lc(x,Ye,ue,Te,$e,ee,it),c=new Tu(I),r=new Po(x),ne=new cu(x,r),b=new Ru(x,r,it,ne),Z=new Uu(x,b,r,ne,it),V=new Pu(x,$e,Ce),G=new hu(Te),k=new Yl(I,c,Ye,$e,ne,G),te=new Ec(I,Te),se=new Ql,B=new ic(Ye),h=new lu(I,c,ue,Z,U,D),re=new fc(I,Z,$e),Se=new gc(x,it,$e,ue),y=new du(x,Ye,it),ae=new bu(x,Ye,it),it.programs=k.programs,I.capabilities=$e,I.extensions=Ye,I.properties=Te,I.renderLists=se,I.shadowMap=re,I.state=ue,I.info=it}O!==Ut&&(q=new Iu(O,t.width,t.height,_,u,s));const J=new _c(I,x);this.xr=J,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){const a=Ye.get("WEBGL_lose_context");a&&a.loseContext()},this.forceContextRestore=function(){const a=Ye.get("WEBGL_lose_context");a&&a.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(a){a!==void 0&&(_e=a,this.setSize(Me,Re,!1))},this.getSize=function(a){return a.set(Me,Re)},this.setSize=function(a,m,w=!0){if(J.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=a,Re=m,t.width=Math.floor(a*_e),t.height=Math.floor(m*_e),w===!0&&(t.style.width=a+"px",t.style.height=m+"px"),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,a,m)},this.getDrawingBufferSize=function(a){return a.set(Me*_e,Re*_e).floor()},this.setDrawingBufferSize=function(a,m,w){Me=a,Re=m,_e=w,t.width=Math.floor(a*w),t.height=Math.floor(m*w),this.setViewport(0,0,a,m)},this.setEffects=function(a){if(O===Ut){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(a){for(let m=0;m<a.length;m++)if(a[m].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(a||[])},this.getCurrentViewport=function(a){return a.copy(ie)},this.getViewport=function(a){return a.copy(be)},this.setViewport=function(a,m,w,A){a.isVector4?be.set(a.x,a.y,a.z,a.w):be.set(a,m,w,A),ue.viewport(ie.copy(be).multiplyScalar(xt()).round())},this.getScissor=function(a){return a.copy(qe)},this.setScissor=function(a,m,w,A){a.isVector4?qe.set(a.x,a.y,a.z,a.w):qe.set(a,m,w,A),ue.scissor(Ae.copy(qe).multiplyScalar(xt()).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(a){ue.setScissorTest(ke=a)},this.setOpaqueSort=function(a){we=a},this.setTransparentSort=function(a){ht=a},this.getClearColor=function(a){return a.copy(h.getClearColor())},this.setClearColor=function(){h.setClearColor(...arguments)},this.getClearAlpha=function(){return h.getClearAlpha()},this.setClearAlpha=function(){h.setClearAlpha(...arguments)},this.clear=function(a=!0,m=!0,w=!0){let A=0;if(a){let P=!1;if(le!==null){const fe=le.texture.format;P=l.has(fe)}if(P){const fe=le.texture.type,me=f.has(fe),oe=h.getClearColor(),pe=h.getClearAlpha(),ve=oe.r,Pe=oe.g,Fe=oe.b;me?(E[0]=ve,E[1]=Pe,E[2]=Fe,E[3]=pe,x.clearBufferuiv(x.COLOR,0,E)):(L[0]=ve,L[1]=Pe,L[2]=Fe,L[3]=pe,x.clearBufferiv(x.COLOR,0,L))}else A|=x.COLOR_BUFFER_BIT}m&&(A|=x.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),w&&(A|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A!==0&&x.clear(A)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(a){a.setRenderer(this),z=a},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),h.dispose(),se.dispose(),B.dispose(),Ce.dispose(),Te.dispose(),c.dispose(),Z.dispose(),b.dispose(),ne.dispose(),Se.dispose(),k.dispose(),J.dispose(),J.removeEventListener("sessionstart",Yn),J.removeEventListener("sessionend",$n),Gt.stop()};function xe(a){a.preventDefault(),ri("WebGLRenderer: Context Lost."),N=!0}function Ue(){ri("WebGLRenderer: Context Restored."),N=!1;const a=it.autoReset,m=re.enabled,w=re.autoUpdate,A=re.needsUpdate,P=re.type;Le(),it.autoReset=a,re.enabled=m,re.autoUpdate=w,re.needsUpdate=A,re.type=P}function ce(a){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",a.statusMessage)}function He(a){const m=a.target;m.removeEventListener("dispose",He),st(m)}function st(a){Ft(a),Te.remove(a)}function Ft(a){const m=Te.get(a).programs;m!==void 0&&(m.forEach(function(w){k.releaseProgram(w)}),a.isShaderMaterial&&k.releaseShaderCache(a))}this.renderBufferDirect=function(a,m,w,A,P,fe){m===null&&(m=vt);const me=P.isMesh&&P.matrixWorld.determinantAffine()<0,oe=ta(a,m,w,A,P);ue.setMaterial(A,me);let pe=w.index,ve=1;if(A.wireframe===!0){if(pe=b.getWireframeAttribute(w),pe===void 0)return;ve=2}const Pe=w.drawRange,Fe=w.attributes.position;let Ee=Pe.start*ve,ye=(Pe.start+Pe.count)*ve;fe!==null&&(Ee=Math.max(Ee,fe.start*ve),ye=Math.min(ye,(fe.start+fe.count)*ve)),pe!==null?(Ee=Math.max(Ee,0),ye=Math.min(ye,pe.count)):Fe!=null&&(Ee=Math.max(Ee,0),ye=Math.min(ye,Fe.count));const tt=ye-Ee;if(tt<0||tt===1/0)return;ne.setup(P,A,oe,w,pe);let ze,Xe=y;if(pe!==null&&(ze=r.get(pe),Xe=ae,Xe.setIndex(ze)),P.isMesh)A.wireframe===!0?(ue.setLineWidth(A.wireframeLinewidth*xt()),Xe.setMode(x.LINES)):Xe.setMode(x.TRIANGLES);else if(P.isLine){let ct=A.linewidth;ct===void 0&&(ct=1),ue.setLineWidth(ct*xt()),P.isLineSegments?Xe.setMode(x.LINES):P.isLineLoop?Xe.setMode(x.LINE_LOOP):Xe.setMode(x.LINE_STRIP)}else P.isPoints?Xe.setMode(x.POINTS):P.isSprite&&Xe.setMode(x.TRIANGLES);if(P.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Xe.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{const ct=P._multiDrawStarts,ge=P._multiDrawCounts,pt=P._multiDrawCount,Ge=pe?r.get(pe).bytesPerElement:1,Ht=Te.get(A).currentProgram.getUniforms();for(let dt=0;dt<pt;dt++)Ht.setValue(x,"_gl_DrawID",dt),Xe.render(ct[dt]/Ge,ge[dt])}else if(P.isInstancedMesh)Xe.renderInstances(Ee,tt,P.count);else if(w.isInstancedBufferGeometry){const ct=w._maxInstanceCount!==void 0?w._maxInstanceCount:1/0,ge=Math.min(w.instanceCount,ct);Xe.renderInstances(Ee,tt,ge)}else Xe.render(Ee,tt)};function qn(a,m,w,A){z!==null&&a.isNodeMaterial&&z.setObject(A,a),nt===!0&&G.setState(a,w,!1),a.transparent===!0&&a.side===wt&&a.forceSinglePass===!1?(a.side=Mt,a.needsUpdate=!0,en(a,m,A),a.side=on,a.needsUpdate=!0,en(a,m,A),a.side=wt):en(a,m,A)}this.compile=function(a,m,w=null){w===null&&(w=a),z!==null&&z.renderStart(a,m,w),g=B.get(w),g.init(m),p.push(g),w.traverseVisible(function(P){P.isLight&&P.layers.test(m.layers)&&(g.pushLight(P),P.castShadow&&g.pushShadow(P))}),a!==w&&a.traverseVisible(function(P){P.isLight&&P.layers.test(m.layers)&&(g.pushLight(P),P.castShadow&&g.pushShadow(P))}),g.setupLights(),z!==null&&z.updateLights(g.state.lightsArray),_t=this.localClippingEnabled,nt=G.init(this.clippingPlanes,_t),nt===!0&&G.setGlobalState(this.clippingPlanes,m),z!==null&&re.render(g.state.shadowsArray,w,m);const A=new Set;return a.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;const fe=P.material;if(fe)if(Array.isArray(fe))for(let me=0;me<fe.length;me++){const oe=fe[me];qn(oe,w,m,P),A.add(oe)}else qn(fe,w,m,P),A.add(fe)}),g=p.pop(),z!==null&&z.renderEnd(),A},this.compileAsync=function(a,m,w=null){const A=this.compile(a,m,w);return new Promise(P=>{function fe(){if(A.forEach(function(me){const pe=Te.get(me).currentProgram;(pe===void 0||pe.isReady())&&A.delete(me)}),A.size===0){P(a);return}setTimeout(fe,10)}Ye.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Rn=null;function jr(a){Rn&&Rn(a)}function Yn(){Gt.stop()}function $n(){Gt.start()}const Gt=new Wr;Gt.setAnimationLoop(jr),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(a){Rn=a,J.setAnimationLoop(a),a===null?Gt.stop():Gt.start()},J.addEventListener("sessionstart",Yn),J.addEventListener("sessionend",$n),this.render=function(a,m){if(m!==void 0&&m.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(a,m);const w=J.enabled===!0&&J.isPresenting===!0,A=q!==null&&(le===null||w)&&q.begin(I,le);if(a.matrixWorldAutoUpdate===!0&&a.updateMatrixWorld(),m.parent===null&&m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(m),m=J.getCamera()),a.isScene===!0&&a.onBeforeRender(I,a,m,le),g=B.get(a,p.length),g.init(m),g.state.textureUnits=Ce.getTextureUnits(),p.push(g),Je.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),m.isArrayCamera?ut.setFromArrayCamera(m):Ne.setFromProjectionMatrix(Je,ai,m.reversedDepth),_t=this.localClippingEnabled,nt=G.init(this.clippingPlanes,_t),C=se.get(a,o.length),C.init(),o.push(C),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){const me=I.xr.getDepthSensingMesh();me!==null&&bn(me,m,-1/0,I.sortObjects)}bn(a,m,0,I.sortObjects),C.finish(),z!==null&&z.updateLights(g.state.lightsArray),I.sortObjects===!0&&C.sort(we,ht),St=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,St&&h.addToRenderList(C,a),this.info.autoReset===!0&&this.info.reset(),nt===!0&&G.beginShadows();const P=g.state.shadowsArray;if(re.render(P,a,m),nt===!0&&G.endShadows(),(A&&q.hasRenderPass())===!1){const me=C.opaque,oe=C.transmissive;if(g.setupLights(),m.isArrayCamera){const pe=m.cameras;if(oe.length>0)for(let ve=0,Pe=pe.length;ve<Pe;ve++){const Fe=pe[ve];Qn(me,oe,a,Fe)}St&&h.render(a);for(let ve=0,Pe=pe.length;ve<Pe;ve++){const Fe=pe[ve];Zn(C,a,Fe,Fe.viewport)}}else oe.length>0&&Qn(me,oe,a,m),St&&h.render(a),Zn(C,a,m)}le!==null&&H===0&&(Ce.updateMultisampleRenderTarget(le),Ce.updateRenderTargetMipmap(le)),A&&q.end(I),a.isScene===!0&&a.onAfterRender(I,a,m),ne.resetDefaultState(),K=-1,j=null,p.pop(),p.length>0?(g=p[p.length-1],Ce.setTextureUnits(g.state.textureUnits),nt===!0&&G.setGlobalState(I.clippingPlanes,g.state.camera)):g=null,o.pop(),o.length>0?C=o[o.length-1]:C=null,z!==null&&z.renderEnd()};function bn(a,m,w,A){if(a.visible===!1)return;if(a.layers.test(m.layers)){if(a.isGroup)w=a.renderOrder;else if(a.isLOD)a.autoUpdate===!0&&a.update(m);else if(a.isLight)g.pushLight(a),a.castShadow&&g.pushShadow(a);else if(a.isSprite){const me=m.isArrayCamera?ut:Ne;if(!a.frustumCulled||a.intersectsFrustum(me)){A&&ot.setFromMatrixPosition(a.matrixWorld).applyMatrix4(Je);const oe=Z.update(a),pe=a.material;pe.visible&&C.push(a,oe,pe,w,ot.z,null,m)}}else if(a.isMesh||a.isLine||a.isPoints){const me=m.isArrayCamera?ut:Ne;if(!a.frustumCulled||a.intersectsFrustum(me)){const oe=Z.update(a),pe=a.material;if(A&&(a.boundingSphere!==void 0?(a.boundingSphere===null&&a.computeBoundingSphere(),ot.copy(a.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),ot.copy(oe.boundingSphere.center)),ot.applyMatrix4(a.matrixWorld).applyMatrix4(Je)),Array.isArray(pe)){const ve=oe.groups;for(let Pe=0,Fe=ve.length;Pe<Fe;Pe++){const Ee=ve[Pe],ye=pe[Ee.materialIndex];ye&&ye.visible&&C.push(a,oe,ye,w,ot.z,Ee,m)}}else pe.visible&&C.push(a,oe,pe,w,ot.z,null,m)}}}const fe=a.children;for(let me=0,oe=fe.length;me<oe;me++)bn(fe[me],m,w,A)}function Zn(a,m,w,A){const{opaque:P,transmissive:fe,transparent:me}=a;g.setupLightsView(w),nt===!0&&G.setGlobalState(I.clippingPlanes,w),A&&ue.viewport(ie.copy(A)),P.length>0&&cn(P,m,w),fe.length>0&&cn(fe,m,w),me.length>0&&cn(me,m,w),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Qn(a,m,w,A){if((w.isScene===!0?w.overrideMaterial:null)!==null)return;if(g.state.transmissionRenderTarget[A.id]===void 0){const Ee=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");g.state.transmissionRenderTarget[A.id]=new Lt(1,1,{generateMipmaps:!0,type:Ee?Nt:Ut,minFilter:Wt,samples:Math.max(4,$e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}const fe=g.state.transmissionRenderTarget[A.id],me=A.viewport||ie;fe.setSize(me.z*I.transmissionResolutionScale,me.w*I.transmissionResolutionScale);const oe=I.getRenderTarget(),pe=I.getActiveCubeFace(),ve=I.getActiveMipmapLevel();I.setRenderTarget(fe),I.getClearColor(W),he=I.getClearAlpha(),he<1&&I.setClearColor(16777215,.5),I.clear(),St&&h.render(w);const Pe=I.toneMapping;I.toneMapping=Dt;const Fe=A.viewport;if(A.viewport!==void 0&&(A.viewport=void 0),g.setupLightsView(A),nt===!0&&G.setGlobalState(I.clippingPlanes,A),cn(a,w,A),Ce.updateMultisampleRenderTarget(fe),Ce.updateRenderTargetMipmap(fe),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let ye=0,tt=m.length;ye<tt;ye++){const ze=m[ye],{object:Xe,geometry:ct,material:ge,group:pt}=ze;if(ge.side===wt&&Xe.layers.test(A.layers)){const Ge=ge.side;ge.side=Mt,ge.needsUpdate=!0,Jn(Xe,w,A,ct,ge,pt),ge.side=Ge,ge.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ce.updateMultisampleRenderTarget(fe),Ce.updateRenderTargetMipmap(fe))}I.setRenderTarget(oe,pe,ve),I.setClearColor(W,he),Fe!==void 0&&(A.viewport=Fe),I.toneMapping=Pe}function cn(a,m,w){const A=m.isScene===!0?m.overrideMaterial:null;for(let P=0,fe=a.length;P<fe;P++){const me=a[P],{object:oe,geometry:pe,group:ve}=me;let Pe=me.material;Pe.allowOverride===!0&&A!==null&&(Pe=A),oe.layers.test(w.layers)&&Jn(oe,m,w,pe,Pe,ve)}}function Jn(a,m,w,A,P,fe){z!==null&&P.isNodeMaterial&&z.setObject(a,P),a.onBeforeRender(I,m,w,A,P,fe),a.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,a.matrixWorld),a.normalMatrix.getNormalMatrix(a.modelViewMatrix),P.onBeforeRender(I,m,w,A,a,fe),P.transparent===!0&&P.side===wt&&P.forceSinglePass===!1?(P.side=Mt,P.needsUpdate=!0,I.renderBufferDirect(w,m,A,P,a,fe),P.side=on,P.needsUpdate=!0,I.renderBufferDirect(w,m,A,P,a,fe),P.side=wt):I.renderBufferDirect(w,m,A,P,a,fe),a.onAfterRender(I,m,w,A,P,fe)}function jn(a){let m=0;for(const w of a)w.texture!==null&&m++;return m}function en(a,m,w){m.isScene!==!0&&(m=vt);const A=Te.get(a),P=g.state.lights,fe=g.state.shadowsArray,me=P.state.version,oe=k.getParameters(a,P.state,fe,m,w,g.state.lightProbeGridArray),pe=k.getProgramCacheKey(oe);let ve=A.programs;A.environment=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?m.environment:null,A.fog=m.fog;const Pe=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap;A.envMap=c.get(a.envMap||A.environment,Pe),A.envMapRotation=A.environment!==null&&a.envMap===null?m.environmentRotation:a.envMapRotation,ve===void 0&&(a.addEventListener("dispose",He),ve=new Map,A.programs=ve,A.programVariants=new Map);let Fe=ve.get(pe);if(Fe!==void 0){if(A.currentProgram===Fe&&A.lightsStateVersion===me)return ti(a,oe),Fe}else oe.uniforms=k.getUniforms(a),z!==null&&a.isNodeMaterial&&z.build(a,w,oe),a.onBeforeCompile(oe,I),Fe=k.acquireProgram(oe,pe),ve.set(pe,Fe),A.uniforms=oe.uniforms;const Ee=A.uniforms;return(!a.isShaderMaterial&&!a.isRawShaderMaterial||a.clipping===!0)&&(Ee.clippingPlanes=G.uniform),ti(a,oe),A.needsLights=ia(a),A.lightsStateVersion=me,A.needsLights&&(Ee.ambientLightColor.value=P.state.ambient,Ee.lightProbe.value=P.state.probe,Ee.sunLights.value=P.state.sun,Ee.sunLightShadows.value=P.state.sunShadow,Ee.directionalLights.value=P.state.directional,Ee.directionalLightShadows.value=P.state.directionalShadow,Ee.spotLights.value=P.state.spot,Ee.spotLightShadows.value=P.state.spotShadow,Ee.rectAreaLights.value=P.state.rectArea,Ee.ltc_1.value=P.state.rectAreaLTC1,Ee.ltc_2.value=P.state.rectAreaLTC2,Ee.pointLights.value=P.state.point,Ee.pointLightShadows.value=P.state.pointShadow,Ee.hemisphereLights.value=P.state.hemi,Ee.sunShadowMatrix.value=P.state.sunShadowMatrix,Ee.sunShadowCascade.value=P.state.sunShadowCascade,Ee.directionalShadowMatrix.value=P.state.directionalShadowMatrix,Ee.spotLightMatrix.value=P.state.spotLightMatrix,Ee.spotLightMap.value=P.state.spotLightMap,Ee.pointShadowMatrix.value=P.state.pointShadowMatrix),A.numLightProbeGrids=jn(g.state.lightProbeGridArray),A.currentProgram=Fe,A.uniformsList=null,Fe}function ea(a,m,w,A,P){const fe=Te.get(a),me=fe.currentProgram.id+","+A+","+P;let oe=fe.programVariants.get(me);return oe===void 0?(oe=en(a,m,w),fe.programVariants.set(me,oe)):(fe.currentProgram=oe,fe.uniformsList=null,fe.outputColorSpace=A,fe.toneMapping=P),oe}function ei(a){if(a.uniformsList===null){const m=a.currentProgram.getUniforms();a.uniformsList=gn.seqWithValue(m.seq,a.uniforms)}return a.uniformsList}function ti(a,m){const w=Te.get(a);w.outputColorSpace=m.outputColorSpace,w.batching=m.batching,w.batchingColor=m.batchingColor,w.instancing=m.instancing,w.instancingColor=m.instancingColor,w.instancingMorph=m.instancingMorph,w.skinning=m.skinning,w.morphTargets=m.morphTargets,w.morphNormals=m.morphNormals,w.morphColors=m.morphColors,w.morphTargetsCount=m.morphTargetsCount,w.numClippingPlanes=m.numClippingPlanes,w.numIntersection=m.numClipIntersection,w.vertexAlphas=m.vertexAlphas,w.vertexTangents=m.vertexTangents,w.toneMapping=m.toneMapping}function ta(a,m,w,A,P){m.isScene!==!0&&(m=vt),Ce.resetTextureUnits();const fe=m.fog,me=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?m.environment:null,oe=le===null?I.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:et.workingColorSpace,pe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,ve=c.get(A.envMap||me,pe),Pe=A.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,Fe=!!w.attributes.tangent&&(!!A.normalMap||A.anisotropy>0),Ee=!!w.morphAttributes.position,ye=!!w.morphAttributes.normal,tt=!!w.morphAttributes.color;let ze=Dt;A.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ze=I.toneMapping);const Xe=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,ct=Xe!==void 0?Xe.length:0,ge=Te.get(A),pt=g.state.lights;if(nt===!0&&(_t===!0||a!==j)){const je=a===j&&A.id===K;G.setState(A,a,je)}let Ge=!1,Ht=!1;A.version===ge.__version?ge.needsLights&&ge.lightsStateVersion!==pt.state.version||P.isBatchedMesh&&ge.batching===!1||!P.isBatchedMesh&&ge.batching===!0||P.isBatchedMesh&&ge.batchingColor===!0&&P._colorsTexture===null||P.isBatchedMesh&&ge.batchingColor===!1&&P._colorsTexture!==null||P.isInstancedMesh&&ge.instancing===!1||!P.isInstancedMesh&&ge.instancing===!0||P.isSkinnedMesh&&ge.skinning===!1||!P.isSkinnedMesh&&ge.skinning===!0||P.isInstancedMesh&&ge.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&ge.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&ge.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&ge.instancingMorph===!1&&P.morphTexture!==null||ge.envMap!==ve||A.fog===!0&&ge.fog!==fe||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==G.numPlanes||ge.numIntersection!==G.numIntersection)||ge.vertexAlphas!==Pe||ge.vertexTangents!==Fe||ge.morphTargets!==Ee||ge.morphNormals!==ye||ge.morphColors!==tt||ge.morphTargetsCount!==ct||ge.numLightProbeGrids!==jn(g.state.lightProbeGridArray)?Ge=!0:(ge.outputColorSpace!==oe||ge.toneMapping!==ze)&&(Ht=!0):(Ge=!0,ge.__version=A.version);let dt=ge.currentProgram;(Ge===!0||Ht===!0)&&(dt=Ht===!0?ea(A,m,P,oe,ze):en(A,m,P),z&&A.isNodeMaterial&&z.onUpdateProgram(A,dt,ge));let dn=!1,yt=!1,Vt=!1;const Be=dt.getUniforms(),lt=ge.uniforms;if(ue.useProgram(dt.program)&&(dn=!0,yt=!0,Vt=!0),A.id!==K&&(K=A.id,yt=!0),dn||j!==a){ue.buffers.depth.getReversed()&&a.reversedDepth!==!0&&(a._reversedDepth=!0,a.updateProjectionMatrix()),Be.setValue(x,"projectionMatrix",a.projectionMatrix),Be.setValue(x,"viewMatrix",a.matrixWorldInverse);const ft=Be.map.cameraPosition;ft!==void 0&&ft.setValue(x,bt.setFromMatrixPosition(a.matrixWorld)),$e.logarithmicDepthBuffer&&Be.setValue(x,"logDepthBufFC",2/(Math.log(a.far+1)/Math.LN2)),(A.isMeshPhongMaterial||A.isMeshToonMaterial||A.isMeshLambertMaterial||A.isMeshBasicMaterial||A.isMeshStandardMaterial||A.isShaderMaterial)&&Be.setValue(x,"isOrthographic",a.isOrthographicCamera===!0),j!==a&&(j=a,yt=!0,Vt=!0)}if(ge.needsLights&&(pt.state.sunShadowMap.length>0&&Be.setValue(x,"sunShadowMap",pt.state.sunShadowMap,Ce),pt.state.directionalShadowMap.length>0&&Be.setValue(x,"directionalShadowMap",pt.state.directionalShadowMap,Ce),pt.state.spotShadowMap.length>0&&Be.setValue(x,"spotShadowMap",pt.state.spotShadowMap,Ce),pt.state.pointShadowMap.length>0&&Be.setValue(x,"pointShadowMap",pt.state.pointShadowMap,Ce)),P.isSkinnedMesh){Be.setOptional(x,P,"bindMatrix"),Be.setOptional(x,P,"bindMatrixInverse");const je=P.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Be.setValue(x,"boneTexture",je.boneTexture,Ce))}P.isBatchedMesh&&(Be.setOptional(x,P,"batchingTexture"),Be.setValue(x,"batchingTexture",P._matricesTexture,Ce),Be.setOptional(x,P,"batchingIdTexture"),Be.setValue(x,"batchingIdTexture",P._indirectTexture,Ce),Be.setOptional(x,P,"batchingColorTexture"),P._colorsTexture!==null&&Be.setValue(x,"batchingColorTexture",P._colorsTexture,Ce));const At=w.morphAttributes;if((At.position!==void 0||At.normal!==void 0||At.color!==void 0)&&V.update(P,w,dt),(yt||ge.receiveShadow!==P.receiveShadow)&&(ge.receiveShadow=P.receiveShadow,Be.setValue(x,"receiveShadow",P.receiveShadow)),(A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial)&&A.envMap===null&&m.environment!==null&&(lt.envMapIntensity.value=m.environmentIntensity),lt.dfgLUT!==void 0&&(lt.dfgLUT.value=vc()),yt){if(Be.setValue(x,"toneMappingExposure",I.toneMappingExposure),ge.needsLights&&na(lt,Vt),fe&&A.fog===!0&&te.refreshFogUniforms(lt,fe),te.refreshMaterialUniforms(lt,A,_e,Re,g.state.transmissionRenderTarget[a.id]),ge.needsLights&&ge.numLightProbeGrids>0){const je=M;let ft=0;for(const It of g.state.lightProbeGridArray)It.texture!==null&&(je.textures[ft]=It.texture,je.min[ft]=It.boundingBox.min,je.max[ft]=It.boundingBox.max,je.resolution[ft]=It.resolution,ft++);for(const It in je)je[It].length=ft;lt.probesSH.value=je.textures,lt.probesMin.value=je.min,lt.probesMax.value=je.max,lt.probesResolution.value=je.resolution}gn.upload(x,ei(ge),lt,Ce)}if(A.isShaderMaterial&&A.uniformsNeedUpdate===!0&&(gn.upload(x,ei(ge),lt,Ce),A.uniformsNeedUpdate=!1),A.isSpriteMaterial&&Be.setValue(x,"center",P.center),Be.setValue(x,"modelViewMatrix",P.modelViewMatrix),Be.setValue(x,"normalMatrix",P.normalMatrix),Be.setValue(x,"modelMatrix",P.matrixWorld),A.uniformsGroups!==void 0){const je=A.uniformsGroups;for(let ft=0,It=je.length;ft<It;ft++){const ii=je[ft];Se.update(ii,dt),Se.bind(ii,dt)}}return dt}function na(a,m){a.ambientLightColor.needsUpdate=m,a.lightProbe.needsUpdate=m,a.sunLights.needsUpdate=m,a.sunLightShadows.needsUpdate=m,a.directionalLights.needsUpdate=m,a.directionalLightShadows.needsUpdate=m,a.pointLights.needsUpdate=m,a.pointLightShadows.needsUpdate=m,a.spotLights.needsUpdate=m,a.spotLightShadows.needsUpdate=m,a.rectAreaLights.needsUpdate=m,a.hemisphereLights.needsUpdate=m}function ia(a){return a.isMeshLambertMaterial||a.isMeshToonMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isShadowMaterial||a.isShaderMaterial&&a.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(a,m,w){const A=Te.get(a);A.__autoAllocateDepthBuffer=a.resolveDepthBuffer===!1,A.__autoAllocateDepthBuffer===!1&&(A.__useRenderToTexture=!1),Te.get(a.texture).__webglTexture=m,Te.get(a.depthTexture).__webglTexture=A.__autoAllocateDepthBuffer?void 0:w,A.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(a,m){const w=Te.get(a);w.__webglFramebuffer=m,w.__useDefaultFramebuffer=m===void 0},this.setRenderTarget=function(a,m=0,w=0){le=a,Y=m,H=w;let A=null,P=!1,fe=!1;if(a){const oe=Te.get(a);if(oe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(x.FRAMEBUFFER,oe.__webglFramebuffer),ie.copy(a.viewport),Ae.copy(a.scissor),De=a.scissorTest,ue.viewport(ie),ue.scissor(Ae),ue.setScissorTest(De),K=-1;return}else if(oe.__webglFramebuffer===void 0)Ce.setupRenderTarget(a);else if(oe.__hasExternalTextures)Ce.rebindTextures(a,Te.get(a.texture).__webglTexture,Te.get(a.depthTexture).__webglTexture);else if(a.depthBuffer){const Pe=a.depthTexture;if(oe.__boundDepthTexture!==Pe){if(Pe!==null&&Te.has(Pe)&&(a.width!==Pe.image.width||a.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(a)}}const pe=a.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(fe=!0);const ve=Te.get(a).__webglFramebuffer;a.isWebGLCubeRenderTarget?(Array.isArray(ve[m])?A=ve[m][w]:A=ve[m],P=!0):a.samples>0&&Ce.useMultisampledRTT(a)===!1?A=Te.get(a).__webglMultisampledFramebuffer:Array.isArray(ve)?A=ve[w]:A=ve,ie.copy(a.viewport),Ae.copy(a.scissor),De=a.scissorTest}else ie.copy(be).multiplyScalar(_e).floor(),Ae.copy(qe).multiplyScalar(_e).floor(),De=ke;if(w!==0&&(A=$),ue.bindFramebuffer(x.FRAMEBUFFER,A)&&ue.drawBuffers(a,A),ue.viewport(ie),ue.scissor(Ae),ue.setScissorTest(De),P){const oe=Te.get(a.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+m,oe.__webglTexture,w)}else if(fe){const oe=m;for(let pe=0;pe<a.textures.length;pe++){const ve=Te.get(a.textures[pe]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+pe,ve.__webglTexture,w,oe)}}else if(a!==null&&w!==0){const oe=Te.get(a.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,oe.__webglTexture,w)}K=-1};function ni(a){const m=Te.get(a);return(m.__readFormat!==a.format||m.__readType!==a.type)&&(m.__readFormat=a.format,m.__readType=a.type,m.__formatReadable=$e.textureFormatReadable(a.format),m.__typeReadable=$e.textureTypeReadable(a.type)),m}this.readRenderTargetPixels=function(a,m,w,A,P,fe,me,oe=0){if(!(a&&a.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Te.get(a).__webglFramebuffer;if(a.isWebGLCubeRenderTarget&&me!==void 0&&(pe=pe[me],Array.isArray(pe)&&(pe=pe[0])),pe){ue.bindFramebuffer(x.FRAMEBUFFER,pe);try{const ve=a.textures[oe],Pe=ve.format,Fe=ve.type;a.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+oe);const Ee=ni(ve);if(Ee.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}m>=0&&m<=a.width-A&&w>=0&&w<=a.height-P&&x.readPixels(m,w,A,P,ee.convert(Pe),ee.convert(Fe),fe)}finally{const ve=le!==null?Te.get(le).__webglFramebuffer:null;ue.bindFramebuffer(x.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(a,m,w,A,P,fe,me,oe=0){if(!(a&&a.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Te.get(a).__webglFramebuffer;if(a.isWebGLCubeRenderTarget&&me!==void 0&&(pe=pe[me],Array.isArray(pe)&&(pe=pe[0])),pe)if(m>=0&&m<=a.width-A&&w>=0&&w<=a.height-P){ue.bindFramebuffer(x.FRAMEBUFFER,pe);const ve=a.textures[oe],Pe=ve.format,Fe=ve.type;a.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+oe);const Ee=ni(ve);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ye=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,ye),x.bufferData(x.PIXEL_PACK_BUFFER,fe.byteLength,x.STREAM_READ),x.readPixels(m,w,A,P,ee.convert(Pe),ee.convert(Fe),0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null);const tt=le!==null?Te.get(le).__webglFramebuffer:null;ue.bindFramebuffer(x.FRAMEBUFFER,tt);const ze=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await fa(x,ze,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,ye),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,fe),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),x.deleteBuffer(ye),x.deleteSync(ze),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(a,m=null,w=0){const A=Math.pow(2,-w),P=Math.floor(a.image.width*A),fe=Math.floor(a.image.height*A),me=m!==null?m.x:0,oe=m!==null?m.y:0;Ce.setTexture2D(a,0),x.copyTexSubImage2D(x.TEXTURE_2D,w,0,0,me,oe,P,fe),ue.unbindTexture()},this.copyTextureToTexture=function(a,m,w=null,A=null,P=0,fe=0){let me,oe,pe,ve,Pe,Fe,Ee,ye,tt;const ze=a.isCompressedTexture?a.mipmaps[fe]:a.image;if(w!==null)me=w.max.x-w.min.x,oe=w.max.y-w.min.y,pe=w.isBox3?w.max.z-w.min.z:1,ve=w.min.x,Pe=w.min.y,Fe=w.isBox3?w.min.z:0;else{const Be=Math.pow(2,-P);me=Math.floor(ze.width*Be),oe=Math.floor(ze.height*Be),a.isDataArrayTexture?pe=ze.depth:a.isData3DTexture?pe=Math.floor(ze.depth*Be):pe=1,ve=0,Pe=0,Fe=0}A!==null?(Ee=A.x,ye=A.y,tt=A.z):(Ee=0,ye=0,tt=0);const Xe=ee.convert(m.format),ct=ee.convert(m.type);let ge;m.isData3DTexture?(Ce.setTexture3D(m,0),ge=x.TEXTURE_3D):m.isDataArrayTexture||m.isCompressedArrayTexture?(Ce.setTexture2DArray(m,0),ge=x.TEXTURE_2D_ARRAY):(Ce.setTexture2D(m,0),ge=x.TEXTURE_2D),ue.activeTexture(x.TEXTURE0),ue.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,m.flipY),ue.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),ue.pixelStorei(x.UNPACK_ALIGNMENT,m.unpackAlignment);const pt=ue.getParameter(x.UNPACK_ROW_LENGTH),Ge=ue.getParameter(x.UNPACK_IMAGE_HEIGHT),Ht=ue.getParameter(x.UNPACK_SKIP_PIXELS),dt=ue.getParameter(x.UNPACK_SKIP_ROWS),dn=ue.getParameter(x.UNPACK_SKIP_IMAGES);ue.pixelStorei(x.UNPACK_ROW_LENGTH,ze.width),ue.pixelStorei(x.UNPACK_IMAGE_HEIGHT,ze.height),ue.pixelStorei(x.UNPACK_SKIP_PIXELS,ve),ue.pixelStorei(x.UNPACK_SKIP_ROWS,Pe),ue.pixelStorei(x.UNPACK_SKIP_IMAGES,Fe);const yt=a.isDataArrayTexture||a.isData3DTexture,Vt=m.isDataArrayTexture||m.isData3DTexture;if(a.isDepthTexture){const Be=Te.get(a),lt=Te.get(m),At=Te.get(Be.__renderTarget),je=Te.get(lt.__renderTarget);ue.bindFramebuffer(x.READ_FRAMEBUFFER,At.__webglFramebuffer),ue.bindFramebuffer(x.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let ft=0;ft<pe;ft++)yt&&(x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Te.get(a).__webglTexture,P,Fe+ft),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Te.get(m).__webglTexture,fe,tt+ft)),x.blitFramebuffer(ve,Pe,ve+me,Pe+oe,Ee,ye,Ee+me,ye+oe,x.DEPTH_BUFFER_BIT,x.NEAREST);ue.bindFramebuffer(x.READ_FRAMEBUFFER,null),ue.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(P!==0||a.isRenderTargetTexture||Te.has(a)){const Be=Te.get(a),lt=Te.get(m);ue.bindFramebuffer(x.READ_FRAMEBUFFER,T),ue.bindFramebuffer(x.DRAW_FRAMEBUFFER,Q);for(let At=0;At<pe;At++)yt?x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Be.__webglTexture,P,Fe+At):x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,Be.__webglTexture,P),Vt?x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,lt.__webglTexture,fe,tt+At):x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,lt.__webglTexture,fe),P!==0?x.blitFramebuffer(ve,Pe,ve+me,Pe+oe,Ee,ye,Ee+me,ye+oe,x.COLOR_BUFFER_BIT,x.NEAREST):Vt?x.copyTexSubImage3D(ge,fe,Ee,ye,tt+At,ve,Pe,me,oe):x.copyTexSubImage2D(ge,fe,Ee,ye,ve,Pe,me,oe);ue.bindFramebuffer(x.READ_FRAMEBUFFER,null),ue.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else Vt?a.isDataTexture||a.isData3DTexture?x.texSubImage3D(ge,fe,Ee,ye,tt,me,oe,pe,Xe,ct,ze.data):m.isCompressedArrayTexture?x.compressedTexSubImage3D(ge,fe,Ee,ye,tt,me,oe,pe,Xe,ze.data):x.texSubImage3D(ge,fe,Ee,ye,tt,me,oe,pe,Xe,ct,ze):a.isDataTexture?x.texSubImage2D(x.TEXTURE_2D,fe,Ee,ye,me,oe,Xe,ct,ze.data):a.isCompressedTexture?x.compressedTexSubImage2D(x.TEXTURE_2D,fe,Ee,ye,ze.width,ze.height,Xe,ze.data):x.texSubImage2D(x.TEXTURE_2D,fe,Ee,ye,me,oe,Xe,ct,ze);ue.pixelStorei(x.UNPACK_ROW_LENGTH,pt),ue.pixelStorei(x.UNPACK_IMAGE_HEIGHT,Ge),ue.pixelStorei(x.UNPACK_SKIP_PIXELS,Ht),ue.pixelStorei(x.UNPACK_SKIP_ROWS,dt),ue.pixelStorei(x.UNPACK_SKIP_IMAGES,dn),fe===0&&m.generateMipmaps===!0&&m.mipmapsAutoUpdate===!0&&x.generateMipmap(ge),ue.unbindTexture()},this.initRenderTarget=function(a){Te.get(a).__webglFramebuffer===void 0&&Ce.setupRenderTarget(a)},this.initTexture=function(a){a.isCubeTexture?Ce.setTextureCube(a,0):a.isData3DTexture?Ce.setTexture3D(a,0):a.isDataArrayTexture||a.isCompressedArrayTexture?Ce.setTexture2DArray(a,0):Ce.setTexture2D(a,0),ue.unbindTexture()},this.resetState=function(){Y=0,H=0,le=null,ue.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(n),t.unpackColorSpace=et._getUnpackColorSpace()}}const xc=!Hr(),xn=new Sc({canvas:document.getElementById("city"),antialias:!1,powerPreference:"default"});xn.sceneSamples=xc?Math.min(4,xn.capabilities.maxSamples):0;Co(xn.getContext());Hr()&&(xn.outputColorSpace=zn);export{Pt as S,de as U,Kn as W,Ro as a,Hr as c,xn as r,Ac as t};
