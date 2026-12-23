const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/snow-cover-BHuqMZRl.js","assets/kauppatori-daCmSSEK.js","assets/core-bq6CZGIr.js","assets/street-strips-xeaxPStP.js"])))=>i.map(i=>d[i]);
import{U as It,c as uo,N as Bt,S as lo,C as Qe,M as sn,R as co,e as Ze,w as Ve,V as Mt,l as Fi,F as po,a as ta,W as Oi,b as Dt,d as et,L as Zt,H as Gt,D as Ft,B as St,f as Mn,g as ke,p as ho,h as Bi,i as mo,j as _o,A as dn,O as go,k as Eo,m as Mo,n as vo,o as So,q as xo,r as To,s as Ao,t as Ro,u as bo,v as Co,x as Po,y as Uo,z as Lo,Z as wo,E as Io,G as oi,I as Do,J as Kn,K as Pt,P as Pn,Q as No,T as Qt,X as yo,Y as Fo,_ as na,$ as Oo,a0 as ia,a1 as Bo,a2 as ra,a3 as Go,a4 as Oe,a5 as Ho,a6 as Vo,a7 as ko,a8 as Kt,a9 as vt,aa,ab as Wo,ac as tn,ad as In,ae as Xo,af as on,ag as mn,ah as fn,ai as vn,aj as kt,ak as Sn,al as oa,am as nn,an as Gi,ao as zo,ap as Ko,aq as Jt,ar as un,as as Ke,at as qo,au as qn,av as Yo,aw as Yn,ax as Wt,ay as $o,az as Zo,aA as Qo,aB as an,aC as sa,aD as fa,aE as ua,aF as Fn,aG as la,aH as ca,aI as Jo,aJ as jo,aK as es,aL as ts,aM as ns,aN as is,aO as rs,aP as as,aQ as Hi,aR as os,aS as Dn,aT as ss,aU as Vi,aV as ki,aW as Wi,aX as fs,aY as Xi,aZ as us,a_ as _i,a$ as si,b0 as da,b1 as pa,b2 as ha,b3 as fi,b4 as ma,b5 as ls,b6 as cs,b7 as ds,b8 as ps,b9 as _a,ba as hs,bb as ms,bc as _s,bd as $n,be as Zn,bf as Qn,bg as Jn,bh as zi,bi as Ki,bj as qi,bk as Yi,bl as $i,bm as Zi,bn as Qi,bo as Ji,bp as ji,bq as ui,br as er,bs as tr,bt as nr,bu as ir,bv as rr,bw as ar,bx as or,by as sr,bz as fr,bA as ur,bB as lr,bC as cr,bD as dr,bE as pr,bF as hr,bG as mr,bH as _r,bI as gr,bJ as Er,bK as Mr,bL as li,bM as vr,bN as ga,bO as Sr,bP as Ea,bQ as gs,bR as Es,bS as xr,bT as gt,bU as Ms,bV as Ma,bW as va,bX as Sa,bY as xa,bZ as Ta,b_ as Aa,b$ as Ra,c0 as jn,c1 as ei,c2 as gi,c3 as On,c4 as xn,c5 as vs,c6 as Ss,c7 as xs,c8 as Ts,c9 as As,ca as Rs,cb as bs,cc as Cs,cd as Ps,ce as Us}from"./core-bq6CZGIr.js";const Ls="modulepreload",ws=function(e){return"/hsl-3d/"+e},Tr={},Is=function(n,t,i){let f=Promise.resolve();if(t&&t.length>0){let u=function(x){return Promise.all(x.map(O=>Promise.resolve(O).then(U=>({status:"fulfilled",value:U}),U=>({status:"rejected",reason:U}))))};document.getElementsByTagName("link");const p=document.querySelector("meta[property=csp-nonce]"),b=(p==null?void 0:p.nonce)||(p==null?void 0:p.getAttribute("nonce"));f=u(t.map(x=>{if(x=ws(x),x in Tr)return;Tr[x]=!0;const O=x.endsWith(".css"),U=O?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${x}"]${U}`))return;const _=document.createElement("link");if(_.rel=O?"stylesheet":Ls,O||(_.as="script"),_.crossOrigin="",_.href=x,b&&_.setAttribute("nonce",b),document.head.appendChild(_),O)return new Promise((M,R)=>{_.addEventListener("load",M),_.addEventListener("error",()=>R(new Error(`Unable to preload CSS for ${x}`)))})}))}function o(u){const p=new Event("vite:preloadError",{cancelable:!0});if(p.payload=u,window.dispatchEvent(p),!p.defaultPrevented)throw u}return f.then(u=>{for(const p of u||[])p.status==="rejected"&&o(p.reason);return n().catch(o)})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ba(){let e=null,n=!1,t=null,i=null;function f(o,u){i=e.requestAnimationFrame(f),t(o,u)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(f),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function Ds(e){const n=new WeakMap;function t(p,b){const x=p.array,O=p.usage,U=x.byteLength,_=e.createBuffer();e.bindBuffer(b,_),e.bufferData(b,x,O),p.onUploadCallback();let M;if(x instanceof Float32Array)M=e.FLOAT;else if(typeof Float16Array<"u"&&x instanceof Float16Array)M=e.HALF_FLOAT;else if(x instanceof Uint16Array)p.isFloat16BufferAttribute?M=e.HALF_FLOAT:M=e.UNSIGNED_SHORT;else if(x instanceof Int16Array)M=e.SHORT;else if(x instanceof Uint32Array)M=e.UNSIGNED_INT;else if(x instanceof Int32Array)M=e.INT;else if(x instanceof Int8Array)M=e.BYTE;else if(x instanceof Uint8Array)M=e.UNSIGNED_BYTE;else if(x instanceof Uint8ClampedArray)M=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:_,type:M,bytesPerElement:x.BYTES_PER_ELEMENT,version:p.version,size:U}}function i(p,b,x){const O=b.array,U=b.updateRanges;if(e.bindBuffer(x,p),U.length===0)e.bufferSubData(x,0,O);else{U.sort((M,R)=>M.start-R.start);let _=0;for(let M=1;M<U.length;M++){const R=U[_],F=U[M];F.start<=R.start+R.count+1?R.count=Math.max(R.count,F.start+F.count-R.start):(++_,U[_]=F)}U.length=_+1;for(let M=0,R=U.length;M<R;M++){const F=U[M];e.bufferSubData(x,F.start*O.BYTES_PER_ELEMENT,O,F.start,F.count)}b.clearUpdateRanges()}b.onUploadCallback()}function f(p){return p.isInterleavedBufferAttribute&&(p=p.data),n.get(p)}function o(p){p.isInterleavedBufferAttribute&&(p=p.data);const b=n.get(p);b&&(e.deleteBuffer(b.buffer),n.delete(p))}function u(p,b){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const O=n.get(p);(!O||O.version<p.version)&&n.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const x=n.get(p);if(x===void 0)n.set(p,t(p,b));else if(x.version<p.version){if(x.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(x.buffer,p,b),x.version=p.version}}return{get:f,remove:o,update:u}}var Ns=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ys=`#ifdef USE_ALPHAHASH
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
#endif`,Fs=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Os=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hs=`#ifdef USE_AOMAP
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
#endif`,Vs=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ks=`#ifdef USE_BATCHING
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
#endif`,Ws=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xs=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zs=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ks="#error Unbundled Three material",qs="#error Unbundled Three material",Ys="#error Unbundled Three material",$s=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Js=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,js=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rf=`#define PI 3.141592653589793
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
} // validated`,af=`vec3 transformedNormal = objectNormal;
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
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ff="#error Unbundled Three material",uf="#error Unbundled Three material",lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,df=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sf="#error Unbundled Three material",xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tf="#error Unbundled Three material",Af="#error Unbundled Three material",Rf="#error Unbundled Three material",bf="#error Unbundled Three material",Cf="#error Unbundled Three material",Pf="#error Unbundled Three material",Uf="#error Unbundled Three material",Lf="#error Unbundled Three material",wf="#error Unbundled Three material",If="#error Unbundled Three material",Df="#error Unbundled Three material",Nf="#error Unbundled Three material",yf="#error Unbundled Three material",Ff="#error Unbundled Three material",Of=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xf=`#if defined( USE_POINTS_UV )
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
#endif`,zf="#error Unbundled Three material",Kf="#error Unbundled Three material",qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yf=`#if defined( USE_MORPHCOLORS )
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
#endif`,$f=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zf=`#ifdef USE_MORPHTARGETS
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
#endif`,Qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf="#error Unbundled Three material",jf="#error Unbundled Three material",eu="#error Unbundled Three material",tu="#error Unbundled Three material",nu="#error Unbundled Three material",iu="#error Unbundled Three material",ru="#error Unbundled Three material",au="#error Unbundled Three material",ou="#error Unbundled Three material",su="#error Unbundled Three material",fu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,du=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hu="#error Unbundled Three material",mu="#error Unbundled Three material",_u="#error Unbundled Three material",gu="#error Unbundled Three material",Eu="#error Unbundled Three material",Mu="#error Unbundled Three material",vu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Su=`#ifdef USE_SKINNING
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
#endif`,xu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tu=`#ifdef USE_SKINNING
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
#endif`,Au=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ru=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pu="#error Unbundled Three material",Uu="#error Unbundled Three material",Lu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Du=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Nu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yu=`uniform sampler2D t2D;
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
}`,Fu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ou=`uniform float backgroundBlurriness;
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
}`,Bu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hu=`#include <common>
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
}`,Vu=`#if DEPTH_PACKING == 3200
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
}`,ku=`#define DISTANCE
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
}`,Wu=`#define DISTANCE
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
}`,Xu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ku=`uniform float scale;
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
}`,qu=`uniform vec3 diffuse;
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
}`,Yu=`#include <common>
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
}`,$u=`uniform vec3 diffuse;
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
}`,Zu="#error Unbundled Three material",Qu="#error Unbundled Three material",Ju="#error Unbundled Three material",ju="#error Unbundled Three material",el="#error Unbundled Three material",tl="#error Unbundled Three material",nl="#error Unbundled Three material",il="#error Unbundled Three material",rl="#error Unbundled Three material",al="#error Unbundled Three material",ol="#error Unbundled Three material",sl="#error Unbundled Three material",fl=`uniform float size;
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
}`,ul=`uniform vec3 diffuse;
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
}`,ll="#error Unbundled Three material",cl="#error Unbundled Three material",dl=`uniform float rotation;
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
}`,pl=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:Ns,alphahash_pars_fragment:ys,alphamap_fragment:Fs,alphamap_pars_fragment:Os,alphatest_fragment:Bs,alphatest_pars_fragment:Gs,aomap_fragment:Hs,aomap_pars_fragment:Vs,batching_pars_vertex:ks,batching_vertex:Ws,begin_vertex:Xs,beginnormal_vertex:zs,bsdfs:Ks,iridescence_fragment:qs,bumpmap_pars_fragment:Ys,clipping_planes_fragment:$s,clipping_planes_pars_fragment:Zs,clipping_planes_pars_vertex:Qs,clipping_planes_vertex:Js,color_fragment:js,color_pars_fragment:ef,color_pars_vertex:tf,color_vertex:nf,common:rf,defaultnormal_vertex:af,displacementmap_pars_vertex:of,displacementmap_vertex:sf,emissivemap_fragment:ff,emissivemap_pars_fragment:uf,colorspace_fragment:lf,colorspace_pars_fragment:cf,envmap_fragment:df,envmap_common_pars_fragment:pf,envmap_pars_fragment:hf,envmap_pars_vertex:mf,envmap_physical_pars_fragment:bf,envmap_vertex:_f,fog_vertex:gf,fog_pars_vertex:Ef,fog_fragment:Mf,fog_pars_fragment:vf,gradientmap_pars_fragment:Sf,lightmap_pars_fragment:xf,lights_lambert_fragment:Tf,lights_lambert_pars_fragment:Af,lights_pars_begin:Rf,lights_toon_fragment:Cf,lights_toon_pars_fragment:Pf,lights_phong_fragment:Uf,lights_phong_pars_fragment:Lf,lights_physical_fragment:wf,lights_physical_pars_fragment:If,lights_fragment_begin:Df,lights_fragment_maps:Nf,lights_fragment_end:yf,lightprobes_pars_fragment:Ff,logdepthbuf_fragment:Of,logdepthbuf_pars_fragment:Bf,logdepthbuf_pars_vertex:Gf,logdepthbuf_vertex:Hf,map_fragment:Vf,map_pars_fragment:kf,map_particle_fragment:Wf,map_particle_pars_fragment:Xf,metalnessmap_fragment:zf,metalnessmap_pars_fragment:Kf,morphinstance_vertex:qf,morphcolor_vertex:Yf,morphnormal_vertex:$f,morphtarget_pars_vertex:Zf,morphtarget_vertex:Qf,normal_fragment_begin:Jf,normal_fragment_maps:jf,normal_pars_fragment:eu,normal_pars_vertex:tu,normal_vertex:nu,normalmap_pars_fragment:iu,clearcoat_normal_fragment_begin:ru,clearcoat_normal_fragment_maps:au,clearcoat_pars_fragment:ou,iridescence_pars_fragment:su,opaque_fragment:fu,packing:uu,premultiplied_alpha_fragment:lu,project_vertex:cu,dithering_fragment:du,dithering_pars_fragment:pu,roughnessmap_fragment:hu,roughnessmap_pars_fragment:mu,shadowmap_pars_fragment:_u,shadowmap_pars_vertex:gu,shadowmap_vertex:Eu,shadowmask_pars_fragment:Mu,skinbase_vertex:vu,skinning_pars_vertex:Su,skinning_vertex:xu,skinnormal_vertex:Tu,specularmap_fragment:Au,specularmap_pars_fragment:Ru,tonemapping_fragment:bu,tonemapping_pars_fragment:Cu,transmission_fragment:Pu,transmission_pars_fragment:Uu,uv_pars_fragment:Lu,uv_pars_vertex:wu,uv_vertex:Iu,worldpos_vertex:Du,background_vert:Nu,background_frag:yu,backgroundCube_vert:Fu,backgroundCube_frag:Ou,cube_vert:Bu,cube_frag:Gu,depth_vert:Hu,depth_frag:Vu,distance_vert:ku,distance_frag:Wu,equirect_vert:Xu,equirect_frag:zu,linedashed_vert:Ku,linedashed_frag:qu,meshbasic_vert:Yu,meshbasic_frag:$u,meshlambert_vert:Zu,meshlambert_frag:Qu,meshmatcap_vert:Ju,meshmatcap_frag:ju,meshnormal_vert:el,meshnormal_frag:tl,meshphong_vert:nl,meshphong_frag:il,meshphysical_vert:rl,meshphysical_frag:al,meshtoon_vert:ol,meshtoon_frag:sl,points_vert:fl,points_frag:ul,shadow_vert:ll,shadow_frag:cl,sprite_vert:dl,sprite_frag:pl},de={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},wt={basic:{uniforms:gt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:gt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:gt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:gt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:gt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Qe(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:gt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:gt([de.points,de.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:gt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:gt([de.common,de.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:gt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:gt([de.sprite,de.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:gt([de.common,de.displacementmap,{referencePosition:{value:new ke},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:gt([de.lights,de.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};wt.physical={uniforms:gt([wt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};const Un={r:0,b:0,g:0},hl=new sn,Ca=new Oe;Ca.set(-1,0,0,0,1,0,0,0,1);function ml(e,n,t,i,f,o){const u=new Qe(0);let p=f===!0?0:1,b,x,O=null,U=0,_=null;function M(E){let I=E.isScene===!0?E.background:null;if(I&&I.isTexture){const v=E.backgroundBlurriness>0;I=n.get(I,v)}return I}function R(E){let I=!1;const v=M(E);v===null?c(u,p):v&&v.isColor&&(c(v,1),I=!0);const P=e.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(e.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function F(E,I){const v=M(I);v&&v.isCubeTexture?(x===void 0&&(x=new tn(new _i(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:si(wt.backgroundCube.uniforms),vertexShader:wt.backgroundCube.vertexShader,fragmentShader:wt.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(P,S,s){this.matrixWorld.copyPosition(s.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(x)),x.material.uniforms.envMap.value=v,x.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(hl.makeRotationFromEuler(I.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&x.material.uniforms.backgroundRotation.value.premultiply(Ca),x.material.toneMapped=et.getTransfer(v.colorSpace)!==Ke,(O!==v||U!==v.version||_!==e.toneMapping)&&(x.material.needsUpdate=!0,O=v,U=v.version,_=e.toneMapping),x.layers.enableAll(),E.unshift(x,x.geometry,x.material,0,0,null)):v&&v.isTexture&&(b===void 0&&(b=new tn(new da(2,2),new Kt({name:"BackgroundMaterial",uniforms:si(wt.background.uniforms),vertexShader:wt.background.vertexShader,fragmentShader:wt.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),b.geometry.deleteAttribute("normal"),Object.defineProperty(b.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(b)),b.material.uniforms.t2D.value=v,b.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,b.material.toneMapped=et.getTransfer(v.colorSpace)!==Ke,v.matrixAutoUpdate===!0&&v.updateMatrix(),b.material.uniforms.uvTransform.value.copy(v.matrix),(O!==v||U!==v.version||_!==e.toneMapping)&&(b.material.needsUpdate=!0,O=v,U=v.version,_=e.toneMapping),b.layers.enableAll(),E.unshift(b,b.geometry,b.material,0,0,null))}function c(E,I){E.getRGB(Un,pa(e)),t.buffers.color.setClear(Un.r,Un.g,Un.b,I,o)}function l(){x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0),b!==void 0&&(b.geometry.dispose(),b.material.dispose(),b=void 0)}return{getClearColor:function(){return u},setClearColor:function(E,I=1){u.set(E),p=I,c(u,p)},getClearAlpha:function(){return p},setClearAlpha:function(E){p=E,c(u,p)},render:R,addToRenderList:F,dispose:l}}function _l(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},f=_(null);let o=f,u=!1;function p(y,z,$,A,Q){let Y=!1;const V=U(y,A,$,z);o!==V&&(o=V,x(o.object)),Y=M(y,A,$,Q),Y&&R(y,A,$,Q),Q!==null&&n.update(Q,e.ELEMENT_ARRAY_BUFFER),(Y||u)&&(u=!1,v(y,z,$,A),Q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Q).buffer))}function b(){return e.createVertexArray()}function x(y){return e.bindVertexArray(y)}function O(y){return e.deleteVertexArray(y)}function U(y,z,$,A){const Q=A.wireframe===!0;let Y=i[z.id];Y===void 0&&(Y={},i[z.id]=Y);const V=y.isInstancedMesh===!0?y.id:0;let le=Y[V];le===void 0&&(le={},Y[V]=le);let K=le[$.id];K===void 0&&(K={},le[$.id]=K);let j=K[Q];return j===void 0&&(j=_(b()),K[Q]=j),j}function _(y){const z=[],$=[],A=[];for(let Q=0;Q<t;Q++)z[Q]=0,$[Q]=0,A[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:$,attributeDivisors:A,object:y,attributes:{},index:null}}function M(y,z,$,A){const Q=o.attributes,Y=z.attributes;let V=0;const le=$.getAttributes();for(const K in le)if(le[K].location>=0){const ie=Q[K];let Ae=Y[K];if(Ae===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(Ae=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(Ae=y.instanceColor)),ie===void 0||ie.attribute!==Ae||Ae&&ie.data!==Ae.data)return!0;V++}return o.attributesNum!==V||o.index!==A}function R(y,z,$,A){const Q={},Y=z.attributes;let V=0;const le=$.getAttributes();for(const K in le)if(le[K].location>=0){let ie=Y[K];ie===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor));const Ae={};Ae.attribute=ie,ie&&ie.data&&(Ae.data=ie.data),Q[K]=Ae,V++}o.attributes=Q,o.attributesNum=V,o.index=A}function F(){const y=o.newAttributes;for(let z=0,$=y.length;z<$;z++)y[z]=0}function c(y){l(y,0)}function l(y,z){const $=o.newAttributes,A=o.enabledAttributes,Q=o.attributeDivisors;$[y]=1,A[y]===0&&(e.enableVertexAttribArray(y),A[y]=1),Q[y]!==z&&(e.vertexAttribDivisor(y,z),Q[y]=z)}function E(){const y=o.newAttributes,z=o.enabledAttributes;for(let $=0,A=z.length;$<A;$++)z[$]!==y[$]&&(e.disableVertexAttribArray($),z[$]=0)}function I(y,z,$,A,Q,Y,V){V===!0?e.vertexAttribIPointer(y,z,$,Q,Y):e.vertexAttribPointer(y,z,$,A,Q,Y)}function v(y,z,$,A){F();const Q=A.attributes,Y=$.getAttributes(),V=z.defaultAttributeValues;for(const le in Y){const K=Y[le];if(K.location>=0){let j=Q[le];if(j===void 0&&(le==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),le==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),j!==void 0){const ie=j.normalized,Ae=j.itemSize,De=n.get(j);if(De===void 0)continue;const W=De.buffer,he=De.type,Me=De.bytesPerElement,Re=he===e.INT||he===e.UNSIGNED_INT||j.gpuType===_a;if(j.isInterleavedBufferAttribute){const me=j.data,Ie=me.isInterleavedBuffer===!0?me.stride:me.itemSize,mt=j.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let be=0;be<K.locationSize;be++)l(K.location+be,me.meshPerAttribute);y.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let be=0;be<K.locationSize;be++)c(K.location+be);e.bindBuffer(e.ARRAY_BUFFER,W);for(let be=0;be<K.locationSize;be++)I(K.location+be,Ae/K.locationSize,he,ie,Ie*Me,(mt+Ae/K.locationSize*be)*Me,Re)}else{if(j.isInstancedBufferAttribute){for(let me=0;me<K.locationSize;me++)l(K.location+me,j.meshPerAttribute);y.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let me=0;me<K.locationSize;me++)c(K.location+me);e.bindBuffer(e.ARRAY_BUFFER,W);for(let me=0;me<K.locationSize;me++)I(K.location+me,Ae/K.locationSize,he,ie,Ae*Me,Ae/K.locationSize*me*Me,Re)}}else if(V!==void 0){const ie=V[le];if(ie!==void 0)switch(ie.length){case 2:e.vertexAttrib2fv(K.location,ie);break;case 3:e.vertexAttrib3fv(K.location,ie);break;case 4:e.vertexAttrib4fv(K.location,ie);break;default:e.vertexAttrib1fv(K.location,ie)}}}}E()}function P(){q();for(const y in i){const z=i[y];for(const $ in z){const A=z[$];for(const Q in A){const Y=A[Q];for(const V in Y)O(Y[V].object),delete Y[V];delete A[Q]}}delete i[y]}}function S(y){if(i[y.id]===void 0)return;const z=i[y.id];for(const $ in z){const A=z[$];for(const Q in A){const Y=A[Q];for(const V in Y)O(Y[V].object),delete Y[V];delete A[Q]}}delete i[y.id]}function s(y){for(const z in i){const $=i[z];for(const A in $){const Q=$[A];if(Q[y.id]===void 0)continue;const Y=Q[y.id];for(const V in Y)O(Y[V].object),delete Y[V];delete Q[y.id]}}}function h(y){for(const z in i){const $=i[z],A=y.isInstancedMesh===!0?y.id:0,Q=$[A];if(Q!==void 0){for(const Y in Q){const V=Q[Y];for(const le in V)O(V[le].object),delete V[le];delete Q[Y]}delete $[A],Object.keys($).length===0&&delete i[z]}}}function q(){D(),u=!0,o!==f&&(o=f,x(o.object))}function D(){f.geometry=null,f.program=null,f.wireframe=!1}return{setup:p,reset:q,resetDefaultState:D,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfObject:h,releaseStatesOfProgram:s,initAttributes:F,enableAttribute:c,disableUnusedAttributes:E}}function gl(e,n,t){let i;function f(b){i=b}function o(b,x){e.drawArrays(i,b,x),t.update(x,i,1)}function u(b,x,O){O!==0&&(e.drawArraysInstanced(i,b,x,O),t.update(x,i,O))}function p(b,x,O){if(O===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,b,0,x,0,O);let _=0;for(let M=0;M<O;M++)_+=x[M];t.update(_,i,1)}this.setMode=f,this.render=o,this.renderInstances=u,this.renderMultiDraw=p}function El(e,n,t,i){let f;function o(){if(f!==void 0)return f;if(n.has("EXT_texture_filter_anisotropic")===!0){const s=n.get("EXT_texture_filter_anisotropic");f=e.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else f=0;return f}function u(s){return!(s!==Wt&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(s){const h=s===Gt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(s!==It&&s!==kt&&!h&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function b(s){if(s==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";s="mediump"}return s==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let x=t.precision!==void 0?t.precision:"highp";const O=b(x);O!==x&&(Ve("WebGLRenderer:",x,"not supported, using",O,"instead."),x=O);const U=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&U===!1;t.reversedDepthBuffer===!0&&U===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&U===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),F=e.getParameter(e.MAX_TEXTURE_SIZE),c=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),l=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),I=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:b,textureFormatReadable:u,textureTypeReadable:p,precision:x,logarithmicDepthBuffer:_,reversedDepthBuffer:U,maxTextures:M,maxVertexTextures:R,maxTextureSize:F,maxCubemapSize:c,maxAttributes:l,maxVertexUniforms:E,maxVaryings:I,maxFragmentUniforms:v,maxSamples:P,samples:S}}function Ml(e){const n=this;let t=null,i=0,f=!1,o=!1;const u=new Ho,p=new Oe,b={value:null,needsUpdate:!1};this.uniform=b,this.numPlanes=0,this.numIntersection=0,this.init=function(U,_){const M=U.length!==0||_||i!==0||f;return f=_,i=U.length,M},this.beginShadows=function(){o=!0,O(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(U,_){t=O(U,_,0)},this.setState=function(U,_,M){const R=U.clippingPlanes,F=U.clipIntersection,c=U.clipShadows,l=e.get(U);if(!f||R===null||R.length===0||o&&!c)o?O(null):x();else{const E=o?0:i,I=E*4;let v=l.clippingState||null;b.value=v,v=O(R,_,I,M);for(let P=0;P!==I;++P)v[P]=t[P];l.clippingState=v,this.numIntersection=F?this.numPlanes:0,this.numPlanes+=E}};function x(){b.value!==t&&(b.value=t,b.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function O(U,_,M,R){const F=U!==null?U.length:0;let c=null;if(F!==0){if(c=b.value,R!==!0||c===null){const l=M+F*4,E=_.matrixWorldInverse;p.getNormalMatrix(E),(c===null||c.length<l)&&(c=new Float32Array(l));for(let I=0,v=M;I!==F;++I,v+=4)u.copy(U[I]).applyMatrix4(E,p),u.normal.toArray(c,v),c[v+3]=u.constant}b.value=c,b.needsUpdate=!0}return n.numPlanes=F,n.numIntersection=0,c}}class Ei extends Dt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},f=[i,i,i,i,i,i];this.texture=new ha(f),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},f=new _i(5,5,5),o=new Kt({name:"CubemapFromEquirect",uniforms:si(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:St,blending:on});o.uniforms.tEquirect.value=t;const u=new tn(f,o),p=t.minFilter;return t.minFilter===Zt&&(t.minFilter=Pt),new fi(1,10,this).update(n,u),t.minFilter=p,u.geometry.dispose(),u.material.dispose(),this}clear(n,t=!0,i=!0,f=!0){const o=n.getRenderTarget();for(let u=0;u<6;u++)n.setRenderTarget(this,u),n.clear(t,i,f);n.setRenderTarget(o)}}const Ar=256,vl=3,Sl=20,Pa=256,Ua=16,xl=3,Tl=new ke,Al=new Qe;class Bn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fi(1,10,null),this._boxMesh=new tn(new _i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,f=100,o={}){const{size:u=256,position:p=Tl}=o,b=this._renderer;this._setSize(u);const x=this._allocateTarget(),O=this._getSourceTarget(!0);t>0&&(O.texture.mipmapsAutoUpdate=!1);const U=b.autoClear,_=b.autoClearColor,M=b.autoClearDepth,R=b.autoClearStencil,F=n.background;b.autoClear=!0,b.autoClearColor=!0,b.autoClearDepth=!0,b.autoClearStencil=!0,F===null&&(n.background=b.getClearColor(Al));const c=new fi(i,f,O);return c.position.copy(p),c.update(b,n),b.autoClear=U,b.autoClearColor=_,b.autoClearDepth=M,b.autoClearStencil=R,n.background=F,t>0&&(O.texture.mipmapsAutoUpdate=!0,this._blur(x,t)),this._applyPMREM(x),x}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=br(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Ar,vs(n))}_fromTexture(n,t){n.mapping===On||n.mapping===xn?this._setSize(n.image.length===0?Ar:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Rr(n,!1,!1),i=Math.log2(n)-vl;for(let f=0;f<=i;f++)t.texture.mipmaps.push({width:n>>f,height:n>>f});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rr(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const f=this._boxMesh,o=this._cubeCamera;f.material=i,o.renderTarget=n,o.activeMipmapLevel=t;const u=n.width>>t;n.viewport.set(0,0,u,u),o.update(this._renderer,f),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===On||n.mapping===xn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cr()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=br()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Rl(),this._integrationMaterial=bl());const t=this._cubeSize,i=n.texture.mipmaps.length-1,f=this._ggxMaterial.uniforms;f.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Ua);for(let u=0;u<=i;u++){const p=Bn.lodToRoughness(u,i);if(u>i-xl)o.roughness.value=p,this._renderCube(n,u,this._integrationMaterial);else{const b=p>0?Math.log2(t)+.5*Math.log2(6/(Pa*Math.pow(p,4)))+.5:0;f.roughness.value=p,f.lodBias.value=b,this._renderCube(n,u,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Cl());const i=this._blurMaterial,f=i.uniforms,o=this._sourceTarget;f.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,f.envMap.value=o.texture,this._renderCube(n,0,i),f.envMap.value=n.texture,this._renderCube(o,0,i)}}function Rr(e,n,t){return new Ei(e,{minFilter:Zt,generateMipmaps:n,type:Gt,colorSpace:gi,depthBuffer:t})}function Rn(e,n,t){return new Kt({name:e,uniforms:n,vertexShader:we.cube_vert,fragmentShader:t,side:St,blending:on,depthTest:!1,depthWrite:!1})}function Rl(){return Rn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pa}u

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
	`)}function bl(){return Rn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ua}},`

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
	`)}function Cl(){return Rn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sl}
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
	`)}function br(){return Rn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cr(){return Rn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Pl(e){let n=new WeakMap,t=new WeakMap,i=null;function f(_,M=!1){return _==null?null:M?u(_):o(_)}function o(_){if(_&&_.isTexture){const M=_.mapping;if(M===jn||M===ei)if(n.has(_)){const R=n.get(_).texture;return p(R,_.mapping)}else{const R=_.image;if(R&&R.height>0){const F=new Ei(R.height);return F.fromEquirectangularTexture(e,_),n.set(_,F),_.addEventListener("dispose",x),p(F.texture,_.mapping)}else return null}}return _}function u(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const M=_.mapping,R=M===jn||M===ei,F=M===On||M===xn;if(R||F){let c=t.get(_);const l=c!==void 0?c.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==l)return i===null&&(i=new Bn(e)),c=R?i.fromEquirectangular(_,c):i.fromCubemap(_,c),c.texture.pmremVersion=_.pmremVersion,t.set(_,c),c.texture;if(c!==void 0)return c.texture;{const E=_.image;return R&&E&&E.height>0||F&&E&&b(E)?(i===null&&(i=new Bn(e)),c=R?i.fromEquirectangular(_):i.fromCubemap(_),c.texture.pmremVersion=_.pmremVersion,t.set(_,c),_.addEventListener("dispose",O),c.texture):null}}}return _}function p(_,M){return M===jn?_.mapping=On:M===ei&&(_.mapping=xn),_}function b(_){let M=0;const R=6;for(let F=0;F<R;F++)_[F]!==void 0&&M++;return M===R}function x(_){const M=_.target;M.removeEventListener("dispose",x);const R=n.get(M);R!==void 0&&(n.delete(M),R.dispose())}function O(_){const M=_.target;M.removeEventListener("dispose",O);const R=t.get(M);R!==void 0&&(t.delete(M),R.dispose())}function U(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:f,dispose:U}}function Ul(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const f=e.getExtension(i);return n[i]=f,f}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const f=t(i);return f===null&&Qo("WebGLRenderer: "+i+" extension not supported."),f}}}function Ll(e,n,t,i){const f={},o=new WeakMap,u=new FinalizationRegistry(R=>delete f[R]);function p(R){b(R.target)}function b(R){R.index!==null&&n.remove(R.index);for(const c in R.attributes)n.remove(R.attributes[c]);R.removeEventListener("dispose",p),delete f[R.id],u.unregister(R);const F=o.get(R);F&&(n.remove(F),o.delete(R)),i.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,t.memory.geometries--}function x(R,F){return f[F.id]!==void 0||(F.addEventListener("dispose",p),f[F.id]=new WeakRef(F),u.register(F,F.id,F),t.memory.geometries++),F}function O(R){const F=R.attributes;for(const c in F)n.update(F[c],e.ARRAY_BUFFER)}function U(R){const F=R.index,c=R.attributes.position;let l=0;if(c===void 0)return;const E=F!==null?F.array.length:c.array.length/3-1,I=c.count>=65535?gs:Es,v=new I(Math.ceil(E/3)*6,1),P=v.array;if(F!==null){const s=F.array;l=F.version;for(let h=0,q=0;h<E;h+=3){const D=s[h+0],y=s[h+1],z=s[h+2];P[q++]=D,P[q++]=y,P[q++]=y,P[q++]=z,P[q++]=z,P[q++]=D}}else{l=c.version;for(let s=0,h=0;s<E;s+=3){const q=s+0,D=s+1,y=s+2;P[h++]=q,P[h++]=D,P[h++]=D,P[h++]=y,P[h++]=y,P[h++]=q}}v.version=l;const S=o.get(R);S&&n.remove(S),o.set(R,v)}function _(R){const F=o.get(R);if(F){const c=R.index;c!==null&&F.version<c.version&&U(R)}else U(R);return o.get(R)}function M(){for(const R in f){const F=f[R].deref();F!==void 0&&b(F)}}return{get:x,update:O,getWireframeAttribute:_,dispose:M}}function wl(e,n,t){let i;function f(U){i=U}let o,u;function p(U){o=U.type,u=U.bytesPerElement}function b(U,_){e.drawElements(i,_,o,U*u),t.update(_,i,1)}function x(U,_,M){M!==0&&(e.drawElementsInstanced(i,_,o,U*u,M),t.update(_,i,M))}function O(U,_,M){if(M===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,o,U,0,M);let F=0;for(let c=0;c<M;c++)F+=_[c];t.update(F,i,1)}this.setMode=f,this.setIndex=p,this.render=b,this.renderInstances=x,this.renderMultiDraw=O}function Il(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,u,p){switch(t.calls++,u){case e.TRIANGLES:t.triangles+=p*(o/3);break;case e.LINES:t.lines+=p*(o/2);break;case e.LINE_STRIP:t.lines+=p*(o-1);break;case e.LINE_LOOP:t.lines+=p*o;break;case e.POINTS:t.points+=p*o;break;default:Ze("WebGLInfo: Unknown draw mode:",u);break}}function f(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:f,update:i}}function Dl(e,n,t){const i=new WeakMap,f=new Mt;function o(u,p,b){const x=u.morphTargetInfluences,O=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,U=O!==void 0?O.length:0;let _=i.get(p);if(_===void 0||_.count!==U){let q=function(){s.dispose(),i.delete(p),p.removeEventListener("dispose",q)};_!==void 0&&_.texture.dispose();const M=p.morphAttributes.position!==void 0,R=p.morphAttributes.normal!==void 0,F=p.morphAttributes.color!==void 0,c=p.morphAttributes.position||[],l=p.morphAttributes.normal||[],E=p.morphAttributes.color||[];let I=0;M===!0&&(I=1),R===!0&&(I=2),F===!0&&(I=3);let v=p.attributes.position.count*I,P=1;v>n.maxTextureSize&&(P=Math.ceil(v/n.maxTextureSize),v=n.maxTextureSize);const S=new Float32Array(v*P*4*U),s=new ga(S,v,P,U);s.type=kt,s.needsUpdate=!0;const h=I*4;for(let D=0;D<U;D++){const y=c[D],z=l[D],$=E[D],A=v*P*4*D;for(let Q=0;Q<y.count;Q++){const Y=Q*h;M===!0&&(f.fromBufferAttribute(y,Q),S[A+Y+0]=f.x,S[A+Y+1]=f.y,S[A+Y+2]=f.z,S[A+Y+3]=0),R===!0&&(f.fromBufferAttribute(z,Q),S[A+Y+4]=f.x,S[A+Y+5]=f.y,S[A+Y+6]=f.z,S[A+Y+7]=0),F===!0&&(f.fromBufferAttribute($,Q),S[A+Y+8]=f.x,S[A+Y+9]=f.y,S[A+Y+10]=f.z,S[A+Y+11]=$.itemSize===4?f.w:1)}}_={count:U,texture:s,size:new vt(v,P)},i.set(p,_),p.addEventListener("dispose",q)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)b.getUniforms().setValue(e,"morphTexture",u.morphTexture,t);else{let M=0;for(let F=0;F<x.length;F++)M+=x[F];const R=p.morphTargetsRelative?1:1-M;b.getUniforms().setValue(e,"morphTargetBaseInfluence",R),b.getUniforms().setValue(e,"morphTargetInfluences",x)}b.getUniforms().setValue(e,"morphTargetsTexture",_.texture,t),b.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}return{update:o}}function Nl(e,n,t,i,f){let o=new WeakMap;function u(x){const O=f.render.frame,U=x.geometry,_=n.get(x,U);if(o.get(_)!==O&&(n.update(_),o.set(_,O)),x.isInstancedMesh&&(x.hasEventListener("dispose",b)===!1&&x.addEventListener("dispose",b),o.get(x)!==O&&(t.update(x.instanceMatrix,e.ARRAY_BUFFER),x.instanceColor!==null&&t.update(x.instanceColor,e.ARRAY_BUFFER),o.set(x,O))),x.isSkinnedMesh){const M=x.skeleton;o.get(M)!==O&&(M.update(),o.set(M,O))}return _}function p(){o=new WeakMap}function b(x){const O=x.target;O.removeEventListener("dispose",b),i.releaseStatesOfObject(O),t.remove(O.instanceMatrix),O.instanceColor!==null&&t.remove(O.instanceColor)}return{update:u,dispose:p}}const yl={[Ra]:"LINEAR_TONE_MAPPING",[Aa]:"REINHARD_TONE_MAPPING",[Ta]:"CINEON_TONE_MAPPING",[xa]:"ACES_FILMIC_TONE_MAPPING",[Sa]:"AGX_TONE_MAPPING",[va]:"NEUTRAL_TONE_MAPPING",[Ma]:"CUSTOM_TONE_MAPPING"};function Fl(e,n,t,i,f,o){const u=new Dt(n,t,{type:e,depthBuffer:f,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let p=null,b=null,x=null;const O=new aa;O.setAttribute("position",new Gi([-1,3,0,-1,-1,0,3,-1,0],3)),O.setAttribute("uv",new Gi([0,2,0,0,2,0],2));const U=new zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new tn(O,U),M=new Ko(-1,1,1,-1,0,1);let R=null,F=null,c=!1,l,E=null,I=[],v=!1;this.setSize=function(P,S){u.setSize(P,S),p!==null&&p.setSize(P,S),b!==null&&b.setSize(P,S);for(let s=0;s<I.length;s++){const h=I[s];h.setSize&&h.setSize(P,S)}},this.setEffects=function(P){I=P,v=I.length>0&&I[0].isRenderPass===!0;const S=u.width,s=u.height;I.length>0&&p===null&&(p=new Dt(S,s,{type:Gt,depthBuffer:!1,stencilBuffer:!1}),b=new Dt(S,s,{type:Gt,depthBuffer:!1,stencilBuffer:!1}));const h=f===!0&&I.some(q=>q.needsDepthTexture===!0);h!==(u.depthTexture!==null)&&(h===!0&&x===null&&(x=new vn(S,s),o===!0&&(x.format=Jt,x.type=un)),u.dispose(),u.depthTexture=h?x:null,u.resolveDepthBuffer=h,u.storeMultisampledDepthBuffer=h);for(let q=0;q<I.length;q++){const D=I[q];D.setSize&&D.setSize(S,s),h&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(x)}},this.begin=function(P,S){if(c||P.toneMapping===Bt&&I.length===0)return!1;if(E=S,S!==null){const s=S.width,h=S.height;(u.width!==s||u.height!==h)&&this.setSize(s,h)}return v===!1&&P.setRenderTarget(u),l=P.toneMapping,P.toneMapping=Bt,!0},this.hasRenderPass=function(){return v},this.end=function(P,S){P.toneMapping=l,c=!0;let s=u,h=p;for(let q=0;q<I.length;q++){const D=I[q];D.enabled!==!1&&(D.render(P,h,s,S),D.needsSwap!==!1&&(s=h,h=h===p?b:p))}if(R!==P.outputColorSpace||F!==P.toneMapping){R=P.outputColorSpace,F=P.toneMapping,U.defines={},et.getTransfer(R)===Ke&&(U.defines.SRGB_TRANSFER="");const q=yl[F];q&&(U.defines[q]=""),U.needsUpdate=!0}U.uniforms.tDiffuse.value=s.texture,P.setRenderTarget(E),P.render(_,M),E=null,c=!1},this.isCompositing=function(){return c},this.dispose=function(){u.dispose(),p!==null&&p.dispose(),b!==null&&b.dispose(),O.dispose(),U.dispose()}}const La=new bs,wa=new vn(1,1),Ia=new oa(1),Da=new ga,Na=new Rs,ya=new ha,Pr=[],Ur=[],Lr=new Float32Array(16),wr=new Float32Array(9),Ir=new Float32Array(4);function ln(e,n,t){const i=e[0];if(i<=0||i>0)return e;const f=n*t;let o=Pr[f];if(o===void 0&&(o=new Float32Array(f),Pr[f]=o),n!==0){i.toArray(o,0);for(let u=1,p=0;u!==n;++u)p+=t,e[u].toArray(o,p)}return o}function at(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ot(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Hn(e,n){let t=Ur[n];t===void 0&&(t=new Int32Array(n),Ur[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Ol(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Bl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2fv(this.addr,n),ot(t,n)}}function Gl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(at(t,n))return;e.uniform3fv(this.addr,n),ot(t,n)}}function Hl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4fv(this.addr,n),ot(t,n)}}function Vl(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ot(t,n)}else{if(at(t,i))return;Ir.set(i),e.uniformMatrix2fv(this.addr,!1,Ir),ot(t,i)}}function kl(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ot(t,n)}else{if(at(t,i))return;wr.set(i),e.uniformMatrix3fv(this.addr,!1,wr),ot(t,i)}}function Wl(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(at(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ot(t,n)}else{if(at(t,i))return;Lr.set(i),e.uniformMatrix4fv(this.addr,!1,Lr),ot(t,i)}}function Xl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function zl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2iv(this.addr,n),ot(t,n)}}function Kl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(at(t,n))return;e.uniform3iv(this.addr,n),ot(t,n)}}function ql(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4iv(this.addr,n),ot(t,n)}}function Yl(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function $l(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(at(t,n))return;e.uniform2uiv(this.addr,n),ot(t,n)}}function Zl(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(at(t,n))return;e.uniform3uiv(this.addr,n),ot(t,n)}}function Ql(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(at(t,n))return;e.uniform4uiv(this.addr,n),ot(t,n)}}function Vn(e){return e.version===0&&(e.compareFunction=ra,e.needsUpdate=!0),e}function Jl(e,n,t){const i=this.cache,f=t.allocateTextureUnit();i[0]!==f&&(e.uniform1i(this.addr,f),i[0]=f);let o;this.type===e.SAMPLER_2D_SHADOW?o=Vn(wa):o=La,t.setTexture2D(n||o,f)}function jl(e,n,t){const i=this.cache,f=t.allocateTextureUnit();i[0]!==f&&(e.uniform1i(this.addr,f),i[0]=f),t.setTexture3D(n||Na,f)}function ec(e,n,t){const i=this.cache,f=t.allocateTextureUnit();i[0]!==f&&(e.uniform1i(this.addr,f),i[0]=f);let o;this.type===e.SAMPLER_CUBE_SHADOW?o=Vn(Ia):o=ya,t.setTextureCube(n||o,f)}function tc(e,n,t){const i=this.cache,f=t.allocateTextureUnit();i[0]!==f&&(e.uniform1i(this.addr,f),i[0]=f),t.setTexture2DArray(n||Da,f)}function nc(e){switch(e){case 5126:return Ol;case 35664:return Bl;case 35665:return Gl;case 35666:return Hl;case 35674:return Vl;case 35675:return kl;case 35676:return Wl;case 5124:case 35670:return Xl;case 35667:case 35671:return zl;case 35668:case 35672:return Kl;case 35669:case 35673:return ql;case 5125:return Yl;case 36294:return $l;case 36295:return Zl;case 36296:return Ql;case 35678:case 36198:case 36298:case 36306:case 35682:return Jl;case 35679:case 36299:case 36307:return jl;case 35680:case 36300:case 36308:case 36293:return ec;case 36289:case 36303:case 36311:case 36292:return tc}}function ic(e,n){e.uniform1fv(this.addr,n)}function rc(e,n){const t=ln(n,this.size,2);e.uniform2fv(this.addr,t)}function ac(e,n){const t=ln(n,this.size,3);e.uniform3fv(this.addr,t)}function oc(e,n){const t=ln(n,this.size,4);e.uniform4fv(this.addr,t)}function sc(e,n){const t=ln(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function fc(e,n){const t=ln(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function uc(e,n){const t=ln(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function lc(e,n){e.uniform1iv(this.addr,n)}function cc(e,n){e.uniform2iv(this.addr,n)}function dc(e,n){e.uniform3iv(this.addr,n)}function pc(e,n){e.uniform4iv(this.addr,n)}function hc(e,n){e.uniform1uiv(this.addr,n)}function mc(e,n){e.uniform2uiv(this.addr,n)}function _c(e,n){e.uniform3uiv(this.addr,n)}function gc(e,n){e.uniform4uiv(this.addr,n)}function Ec(e,n,t){const i=this.cache,f=n.length,o=Hn(t,f);at(i,o)||(e.uniform1iv(this.addr,o),ot(i,o));let u;this.type===e.SAMPLER_2D_SHADOW?u=Vn(wa):u=La;for(let p=0;p!==f;++p)t.setTexture2D(n[p]||u,o[p])}function Mc(e,n,t){const i=this.cache,f=n.length,o=Hn(t,f);at(i,o)||(e.uniform1iv(this.addr,o),ot(i,o));for(let u=0;u!==f;++u)t.setTexture3D(n[u]||Na,o[u])}function vc(e,n,t){const i=this.cache,f=n.length,o=Hn(t,f);at(i,o)||(e.uniform1iv(this.addr,o),ot(i,o));let u;this.type===e.SAMPLER_CUBE_SHADOW?u=Vn(Ia):u=ya;for(let p=0;p!==f;++p)t.setTextureCube(n[p]||u,o[p])}function Sc(e,n,t){const i=this.cache,f=n.length,o=Hn(t,f);at(i,o)||(e.uniform1iv(this.addr,o),ot(i,o));for(let u=0;u!==f;++u)t.setTexture2DArray(n[u]||Da,o[u])}function xc(e){switch(e){case 5126:return ic;case 35664:return rc;case 35665:return ac;case 35666:return oc;case 35674:return sc;case 35675:return fc;case 35676:return uc;case 5124:case 35670:return lc;case 35667:case 35671:return cc;case 35668:case 35672:return dc;case 35669:case 35673:return pc;case 5125:return hc;case 36294:return mc;case 36295:return _c;case 36296:return gc;case 35678:case 36198:case 36298:case 36306:case 35682:return Ec;case 35679:case 36299:case 36307:return Mc;case 35680:case 36300:case 36308:case 36293:return vc;case 36289:case 36303:case 36311:case 36292:return Sc}}class Tc{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=nc(t.type)}}class Ac{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xc(t.type)}}class Rc{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const f=this.seq;for(let o=0,u=f.length;o!==u;++o){const p=f[o];p.setValue(n,t[p.id],i)}}}const ti=/(\w+)(\])?(\[|\.)?/g;function Dr(e,n){e.seq.push(n),e.map[n.id]=n}function bc(e,n,t){const i=e.name,f=i.length;for(ti.lastIndex=0;;){const o=ti.exec(i),u=ti.lastIndex;let p=o[1];const b=o[2]==="]",x=o[3];if(b&&(p=p|0),x===void 0||x==="["&&u+2===f){Dr(t,x===void 0?new Tc(p,e,n):new Ac(p,e,n));break}else{let U=t.map[p];U===void 0&&(U=new Rc(p),Dr(t,U)),t=U}}}class Nn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let u=0;u<i;++u){const p=n.getActiveUniform(t,u),b=n.getUniformLocation(t,p.name);bc(p,b,this)}const f=[],o=[];for(const u of this.seq)u.type===n.SAMPLER_2D_SHADOW||u.type===n.SAMPLER_CUBE_SHADOW||u.type===n.SAMPLER_2D_ARRAY_SHADOW?f.push(u):o.push(u);f.length>0&&(this.seq=f.concat(o))}setValue(n,t,i,f){const o=this.map[t];o!==void 0&&o.setValue(n,i,f)}setOptional(n,t,i){const f=t[i];f!==void 0&&this.setValue(n,i,f)}static upload(n,t,i,f){for(let o=0,u=t.length;o!==u;++o){const p=t[o],b=i[p.id];b.needsUpdate!==!1&&p.setValue(n,b.value,f)}}static seqWithValue(n,t){const i=[];for(let f=0,o=n.length;f!==o;++f){const u=n[f];u.id in t&&i.push(u)}return i}}function Nr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Cc=37297;let Pc=0;function Uc(e,n){const t=e.split(`
`),i=[],f=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let u=f;u<o;u++){const p=u+1;i.push(`${p===n?">":" "} ${p}: ${t[u]}`)}return i.join(`
`)}const yr=new Oe;function Lc(e){et._getMatrix(yr,et.workingColorSpace,e);const n=`mat3( ${yr.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(e)){case Ea:return[n,"LinearTransferOETF"];case Ke:return[n,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Fr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),o=(e.getShaderInfoLog(n)||"").trim();if(i&&o==="")return"";const u=/ERROR: 0:(\d+)/.exec(o);if(u){const p=parseInt(u[1]);return t.toUpperCase()+`

`+o+`

`+Uc(e.getShaderSource(n),p)}else return o}function wc(e,n){const t=Lc(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Ic={[Ra]:"Linear",[Aa]:"Reinhard",[Ta]:"Cineon",[xa]:"ACESFilmic",[Sa]:"AgX",[va]:"Neutral",[Ma]:"Custom"};function Dc(e,n){const t=Ic[n];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ln=new ke;function Nc(){et.getLuminanceCoefficients(Ln);const e=Ln.x.toFixed(4),n=Ln.y.toFixed(4),t=Ln.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yc(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_n).join(`
`)}function Fc(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Oc(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let f=0;f<i;f++){const o=e.getActiveAttrib(n,f),u=o.name;let p=1;o.type===e.FLOAT_MAT2&&(p=2),o.type===e.FLOAT_MAT3&&(p=3),o.type===e.FLOAT_MAT4&&(p=4),t[u]={type:o.type,location:e.getAttribLocation(n,u),locationSize:p}}return t}function _n(e){return e!==""}function Or(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Br(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Bc=/^[ \t]*#include +<([\w\d./]+)>/gm;function ci(e){return e.replace(Bc,Gc)}function Gc(e,n){const t=we[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return ci(t)}const Hc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gr(e){return e.replace(Hc,Vc)}function Vc(e,n,t,i){let f="";for(let o=parseInt(n);o<parseInt(t);o++)f+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return f}function Hr(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const kc={[In]:"SHADOWMAP_TYPE_PCF",[mn]:"SHADOWMAP_TYPE_VSM"};function Wc(e){return kc[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Xc={[xn]:"ENVMAP_MODE_REFRACTION"};function zc(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Xc[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Kc={[As]:"ENVMAP_BLENDING_MULTIPLY",[Ts]:"ENVMAP_BLENDING_MIX",[xs]:"ENVMAP_BLENDING_ADD"};function qc(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Kc[e.combine]||"ENVMAP_BLENDING_NONE"}function Yc(e,n,t,i){const f=e.getContext(),o=t.defines;let u=t.vertexShader,p=t.fragmentShader;const b=Wc(t),x=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",O=zc(t),U=qc(t),_=yc(t),M=Fc(o),R=f.createProgram();let F,c,l=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(F=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(_n).join(`
`),F.length>0&&(F+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(_n).join(`
`),c.length>0&&(c+=`
`)):(F=[Hr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+O:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+b:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_n).join(`
`),c=[Hr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.envMap?"#define "+O:"",t.envMap?"#define "+U:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+b:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bt?"#define TONE_MAPPING":"",t.toneMapping!==Bt?we.tonemapping_pars_fragment:"",t.toneMapping!==Bt?Dc("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,wc("linearToOutputTexel",t.outputColorSpace),Nc(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_n).join(`
`)),u=ci(u),u=Or(u,t),u=Br(u,t),p=ci(p),p=Or(p,t),p=Br(p,t),u=Gr(u),p=Gr(p),t.isRawShaderMaterial!==!0&&(l=`#version 300 es
`,F=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+F,c=["#define varying in",t.glslVersion===xr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const E=l+F+u,I=l+c+p,v=Nr(f,f.VERTEX_SHADER,E),P=Nr(f,f.FRAGMENT_SHADER,I);f.attachShader(R,v),f.attachShader(R,P),t.index0AttributeName!==void 0?f.bindAttribLocation(R,0,t.index0AttributeName):t.hasPositionAttribute===!0&&f.bindAttribLocation(R,0,"position"),f.linkProgram(R);function S(D){if(e.debug.checkShaderErrors){const y=f.getProgramInfoLog(R)||"",z=f.getShaderInfoLog(v)||"",$=f.getShaderInfoLog(P)||"",A=y.trim(),Q=z.trim(),Y=$.trim();let V=!0,le=!0;if(f.getProgramParameter(R,f.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(f,R,v,P);else{const K=Fr(f,v,"vertex"),j=Fr(f,P,"fragment");Ze("WebGLProgram: Shader Error "+f.getError()+" - VALIDATE_STATUS "+f.getProgramParameter(R,f.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+A+`
`+K+`
`+j)}else A!==""?Ve("WebGLProgram: Program Info Log:",A):(Q===""||Y==="")&&(le=!1);le&&(D.diagnostics={runnable:V,programLog:A,vertexShader:{log:Q,prefix:F},fragmentShader:{log:Y,prefix:c}})}f.deleteShader(v),f.deleteShader(P),s=new Nn(f,R),h=Oc(f,R)}let s;this.getUniforms=function(){return s===void 0&&S(this),s};let h;this.getAttributes=function(){return h===void 0&&S(this),h};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=f.getProgramParameter(R,Cc)),q},this.destroy=function(){i.releaseStatesOfProgram(this),f.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pc++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=v,this.fragmentShader=P,this}let $c=0;class Zc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const f=this._getShaderCacheForMaterial(n);return f.has(t)===!1&&(f.add(t),t.usedTimes++),f.has(i)===!1&&(f.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Qc(n),t.set(n,i)),i}}class Qc{constructor(n){this.id=$c++,this.code=n,this.usedTimes=0}}function Jc(e){return e===fn||e===ui||e===li}function jc(e,n,t,i,f,o){const u=new Ms,p=new Zc,b=new Set,x=[],O=new Map,U=i.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(s){return b.add(s),s===0?"uv":`uv${s}`}function R(s,h,q,D,y,z){const $=D.fog,A=y.geometry,Q=s.isMeshStandardMaterial||s.isMeshLambertMaterial||s.isMeshPhongMaterial?D.environment:null,Y=s.isMeshStandardMaterial||s.isMeshLambertMaterial&&!s.envMap||s.isMeshPhongMaterial&&!s.envMap,V=n.get(s.envMap||Q,Y),le=_[s.type];let K=i.precision;s.precision!==null&&(K=i.getMaxPrecision(s.precision),K!==s.precision&&Ve("WebGLProgram.getParameters:",s.precision,"not supported, using",K,"instead."));const j=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ie=j!==void 0?j.length:0;let Ae=0;A.morphAttributes.position!==void 0&&(Ae=1),A.morphAttributes.normal!==void 0&&(Ae=2),A.morphAttributes.color!==void 0&&(Ae=3);let De,W,he,Me;if(le){const ce=wt[le];De=ce.vertexShader,W=ce.fragmentShader}else{De=s.vertexShader,W=s.fragmentShader;const ce=p.getVertexShaderStage(s),He=p.getFragmentShaderStage(s);p.update(s,ce,He),he=ce.id,Me=He.id}const Re=e.getRenderTarget(),me=e.state.buffers.depth.getReversed(),Ie=y.isInstancedMesh===!0,mt=y.isBatchedMesh===!0,be=!!s.map,qe=!!s.matcap,We=!!V,Ne=We&&V.isPMREMTexture===!0,lt=!!s.aoMap,nt=!!s.lightMap,_t=!!s.bumpMap&&s.wireframe===!1,Je=!!s.normalMap,Ut=!!s.displacementMap,st=!!s.emissiveMap,xt=!!s.metalnessMap,Tt=!!s.roughnessMap,At=s.anisotropy>0,T=s.clearcoat>0,Rt=s.diffuseRoughness>0,Ye=s.dispersion>0,$e=s.retroreflectivity>0,ue=s.iridescence>0,it=s.sheen>0,Te=s.transmission>0,Ce=At&&!!s.anisotropyMap,d=T&&!!s.clearcoatMap,r=T&&!!s.clearcoatNormalMap,L=T&&!!s.clearcoatRoughnessMap,Z=Rt&&!!s.diffuseRoughnessMap,X=ue&&!!s.iridescenceMap,te=ue&&!!s.iridescenceThicknessMap,se=it&&!!s.sheenColorMap,G=it&&!!s.sheenRoughnessMap,H=!!s.specularMap,re=!!s.specularColorMap,m=!!s.specularIntensityMap,k=Te&&!!s.transmissionMap,B=Te&&!!s.thicknessMap,ae=!!s.gradientMap,ee=!!s.alphaMap,ne=s.alphaTest>0,Se=!!s.alphaHash,Le=!!s.extensions;let J=Bt;s.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(J=e.toneMapping);const xe=Ne?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ue={shaderID:le,shaderType:s.type,shaderName:s.name,vertexShader:De,fragmentShader:W,defines:s.defines,customVertexShaderID:he,customFragmentShaderID:Me,isRawShaderMaterial:s.isRawShaderMaterial===!0,glslVersion:s.glslVersion,precision:K,batching:mt,batchingColor:mt&&y._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&y.instanceColor!==null,instancingMorph:Ie&&y.morphTexture!==null,outputColorSpace:Re===null?e.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!s.alphaToCoverage,map:be,matcap:qe,envMap:We,envMapMode:We&&V.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?xe.length-1:null,envMapSize:Ne?xe[0].width:null,aoMap:lt,lightMap:nt,bumpMap:_t,normalMap:Je,displacementMap:Ut,emissiveMap:st,normalMapObjectSpace:Je&&s.normalMapType===us,normalMapTangentSpace:Je&&s.normalMapType===Xi,packedNormalMap:Je&&s.normalMapType===Xi&&Jc(s.normalMap.format),metalnessMap:xt,roughnessMap:Tt,anisotropy:At,anisotropyMap:Ce,clearcoat:T,clearcoatMap:d,clearcoatNormalMap:r,clearcoatRoughnessMap:L,diffuseRoughness:Rt,diffuseRoughnessMap:Z,dispersion:Ye,retroreflection:$e,iridescence:ue,iridescenceMap:X,iridescenceThicknessMap:te,sheen:it,sheenColorMap:se,sheenRoughnessMap:G,specularMap:H,specularColorMap:re,specularIntensityMap:m,transmission:Te,transmissionMap:k,thicknessMap:B,gradientMap:ae,opaque:s.transparent===!1&&s.blending===Dn&&s.alphaToCoverage===!1,alphaMap:ee,alphaTest:ne,alphaHash:Se,combine:s.combine,mapUv:be&&M(s.map.channel),aoMapUv:lt&&M(s.aoMap.channel),lightMapUv:nt&&M(s.lightMap.channel),bumpMapUv:_t&&M(s.bumpMap.channel),normalMapUv:Je&&M(s.normalMap.channel),displacementMapUv:Ut&&M(s.displacementMap.channel),emissiveMapUv:st&&M(s.emissiveMap.channel),metalnessMapUv:xt&&M(s.metalnessMap.channel),roughnessMapUv:Tt&&M(s.roughnessMap.channel),anisotropyMapUv:Ce&&M(s.anisotropyMap.channel),clearcoatMapUv:d&&M(s.clearcoatMap.channel),clearcoatNormalMapUv:r&&M(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&M(s.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&M(s.diffuseRoughnessMap.channel),iridescenceMapUv:X&&M(s.iridescenceMap.channel),iridescenceThicknessMapUv:te&&M(s.iridescenceThicknessMap.channel),sheenColorMapUv:se&&M(s.sheenColorMap.channel),sheenRoughnessMapUv:G&&M(s.sheenRoughnessMap.channel),specularMapUv:H&&M(s.specularMap.channel),specularColorMapUv:re&&M(s.specularColorMap.channel),specularIntensityMapUv:m&&M(s.specularIntensityMap.channel),transmissionMapUv:k&&M(s.transmissionMap.channel),thicknessMapUv:B&&M(s.thicknessMap.channel),alphaMapUv:ee&&M(s.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Je||At),vertexNormals:!!A.attributes.normal,vertexColors:s.vertexColors,vertexAlphas:s.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!A.attributes.uv&&(be||ee),fog:!!$,useFog:s.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:s.wireframe===!1&&(s.flatShading===!0||A.attributes.normal===void 0&&Je===!1&&(s.isMeshLambertMaterial||s.isMeshPhongMaterial||s.isMeshStandardMaterial||s.isMeshPhysicalMaterial)),sizeAttenuation:s.sizeAttenuation===!0,logarithmicDepthBuffer:U,reversedDepthBuffer:me,skinning:y.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ae,numSunLights:h.sun.length,numDirLights:h.directional.length,numPointLights:h.point.length,numSpotLights:h.spot.length,numSpotLightMaps:h.spotLightMap.length,numRectAreaLights:h.rectArea.length,numHemiLights:h.hemi.length,numSunLightShadows:h.sunShadowMap.length,numDirLightShadows:h.directionalShadowMap.length,numPointLightShadows:h.pointShadowMap.length,numSpotLightShadows:h.spotShadowMap.length,numSpotLightShadowsWithMaps:h.numSpotLightShadowsWithMaps,numLightProbes:h.numLightProbes,numLightProbeGrids:z.filter(ce=>ce.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:s.dithering,shadowMapEnabled:e.shadowMap.enabled&&q.length>0,shadowMapType:e.shadowMap.type,toneMapping:J,decodeVideoTexture:be&&s.map.isVideoTexture===!0&&et.getTransfer(s.map.colorSpace)===Ke,decodeVideoTextureEmissive:st&&s.emissiveMap.isVideoTexture===!0&&et.getTransfer(s.emissiveMap.colorSpace)===Ke,premultipliedAlpha:s.premultipliedAlpha,doubleSided:s.side===Ft,flipSided:s.side===St,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionClipCullDistance:Le&&s.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&s.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()};return Ue.vertexUv1s=b.has(1),Ue.vertexUv2s=b.has(2),Ue.vertexUv3s=b.has(3),b.clear(),Ue}function F(s){const h=[];if(s.shaderID?h.push(s.shaderID):(h.push(s.customVertexShaderID),h.push(s.customFragmentShaderID)),s.defines!==void 0)for(const q in s.defines)h.push(q),h.push(s.defines[q]);return s.isRawShaderMaterial===!1&&(c(h,s),l(h,s),h.push(e.outputColorSpace)),h.push(s.customProgramCacheKey),h.join()}function c(s,h){s.push(h.precision),s.push(h.outputColorSpace),s.push(h.envMapMode),s.push(h.envMapPMREM),s.push(h.envMapMaxLod),s.push(h.envMapSize),s.push(h.mapUv),s.push(h.alphaMapUv),s.push(h.lightMapUv),s.push(h.aoMapUv),s.push(h.bumpMapUv),s.push(h.normalMapUv),s.push(h.displacementMapUv),s.push(h.emissiveMapUv),s.push(h.metalnessMapUv),s.push(h.roughnessMapUv),s.push(h.anisotropyMapUv),s.push(h.clearcoatMapUv),s.push(h.clearcoatNormalMapUv),s.push(h.clearcoatRoughnessMapUv),s.push(h.diffuseRoughnessMapUv),s.push(h.iridescenceMapUv),s.push(h.iridescenceThicknessMapUv),s.push(h.sheenColorMapUv),s.push(h.sheenRoughnessMapUv),s.push(h.specularMapUv),s.push(h.specularColorMapUv),s.push(h.specularIntensityMapUv),s.push(h.transmissionMapUv),s.push(h.thicknessMapUv),s.push(h.combine),s.push(h.fogExp2),s.push(h.sizeAttenuation),s.push(h.morphTargetsCount),s.push(h.numSunLights),s.push(h.numDirLights),s.push(h.numPointLights),s.push(h.numSpotLights),s.push(h.numSpotLightMaps),s.push(h.numHemiLights),s.push(h.numRectAreaLights),s.push(h.numSunLightShadows),s.push(h.numDirLightShadows),s.push(h.numPointLightShadows),s.push(h.numSpotLightShadows),s.push(h.numSpotLightShadowsWithMaps),s.push(h.numLightProbes),s.push(h.numLightProbeGrids),s.push(h.shadowMapType),s.push(h.toneMapping),s.push(h.numClippingPlanes),s.push(h.numClipIntersection),s.push(h.depthPacking)}function l(s,h){u.disableAll(),h.instancing&&u.enable(0),h.instancingColor&&u.enable(1),h.instancingMorph&&u.enable(2),h.matcap&&u.enable(3),h.envMap&&u.enable(4),h.normalMapObjectSpace&&u.enable(5),h.normalMapTangentSpace&&u.enable(6),h.clearcoat&&u.enable(7),h.iridescence&&u.enable(8),h.alphaTest&&u.enable(9),h.vertexColors&&u.enable(10),h.vertexAlphas&&u.enable(11),h.vertexUv1s&&u.enable(12),h.vertexUv2s&&u.enable(13),h.vertexUv3s&&u.enable(14),h.vertexTangents&&u.enable(15),h.anisotropy&&u.enable(16),h.alphaHash&&u.enable(17),h.batching&&u.enable(18),h.dispersion&&u.enable(19),h.retroreflection&&u.enable(24),h.diffuseRoughness&&u.enable(25),h.batchingColor&&u.enable(20),h.gradientMap&&u.enable(21),h.packedNormalMap&&u.enable(22),h.vertexNormals&&u.enable(23),s.push(u.mask),u.disableAll(),h.fog&&u.enable(0),h.useFog&&u.enable(1),h.flatShading&&u.enable(2),h.logarithmicDepthBuffer&&u.enable(3),h.reversedDepthBuffer&&u.enable(4),h.skinning&&u.enable(5),h.morphTargets&&u.enable(6),h.morphNormals&&u.enable(7),h.morphColors&&u.enable(8),h.premultipliedAlpha&&u.enable(9),h.shadowMapEnabled&&u.enable(10),h.doubleSided&&u.enable(11),h.flipSided&&u.enable(12),h.useDepthPacking&&u.enable(13),h.dithering&&u.enable(14),h.transmission&&u.enable(15),h.sheen&&u.enable(16),h.opaque&&u.enable(17),h.pointsUvs&&u.enable(18),h.decodeVideoTexture&&u.enable(19),h.decodeVideoTextureEmissive&&u.enable(20),h.alphaToCoverage&&u.enable(21),h.numLightProbeGrids>0&&u.enable(22),h.hasPositionAttribute&&u.enable(23),s.push(u.mask)}function E(s){const h=_[s.type];let q;if(h){const D=wt[h];q=fs.clone(D.uniforms)}else q=s.uniforms;return q}function I(s,h){let q=O.get(h);return q!==void 0?++q.usedTimes:(q=new Yc(e,h,s,f),x.push(q),O.set(h,q)),q}function v(s){if(--s.usedTimes===0){const h=x.indexOf(s);x[h]=x[x.length-1],x.pop(),O.delete(s.cacheKey),s.destroy()}}function P(s){p.remove(s)}function S(){p.dispose()}return{getParameters:R,getProgramCacheKey:F,getUniforms:E,acquireProgram:I,releaseProgram:v,releaseShaderCache:P,programs:x,dispose:S}}function ed(){let e=new WeakMap;function n(u){return e.has(u)}function t(u){let p=e.get(u);return p===void 0&&(p={},e.set(u,p)),p}function i(u){e.delete(u)}function f(u,p,b){e.get(u)[p]=b}function o(){e=new WeakMap}return{has:n,get:t,remove:i,update:f,dispose:o}}function td(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Vr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function kr(){const e=[];let n=0;const t=[],i=[],f=[];function o(){n=0,t.length=0,i.length=0,f.length=0}function u(_){let M=0;return _.isInstancedMesh&&(M+=2),_.isSkinnedMesh&&(M+=1),M}function p(_,M,R,F,c,l){let E=e[n];return E===void 0?(E={id:_.id,object:_,geometry:M,material:R,materialVariant:u(_),groupOrder:F,renderOrder:_.renderOrder,z:c,group:l},e[n]=E):(E.id=_.id,E.object=_,E.geometry=M,E.material=R,E.materialVariant=u(_),E.groupOrder=F,E.renderOrder=_.renderOrder,E.z=c,E.group=l),n++,E}function b(_,M,R,F,c,l,E){E.reversedDepth===!0&&(c=-c);const I=p(_,M,R,F,c,l);R.transmission>0?i.push(I):R.transparent===!0?f.push(I):t.push(I)}function x(_,M,R,F,c,l){const E=p(_,M,R,F,c,l);R.transmission>0?i.unshift(E):R.transparent===!0?f.unshift(E):t.unshift(E)}function O(_,M){t.length>1&&t.sort(_||td),i.length>1&&i.sort(M||Vr),f.length>1&&f.sort(M||Vr)}function U(){for(let _=n,M=e.length;_<M;_++){const R=e[_];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:t,transmissive:i,transparent:f,init:o,push:b,unshift:x,finish:U,sort:O}}function nd(){let e=new WeakMap;function n(i,f){const o=e.get(i);let u;return o===void 0?(u=new kr,e.set(i,[u])):f>=o.length?(u=new kr,o.push(u)):u=o[f],u}function t(){e=new WeakMap}return{get:n,dispose:t}}function id(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new ke,color:new Qe};break;case"SpotLight":t={position:new ke,direction:new ke,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ke,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ke,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new ke,halfWidth:new ke,halfHeight:new ke};break}return e[n.id]=t,t}}}function rd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let ad=0;function od(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function sd(e){const n=new id,t=rd(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let x=0;x<9;x++)i.probe.push(new ke);const f=new ke,o=new sn,u=new sn;function p(x){let O=0,U=0,_=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let M=0,R=0,F=0,c=0,l=0,E=0,I=0,v=0,P=0,S=0,s=0,h=0,q=0,D=0;x.sort(od);for(let z=0,$=x.length;z<$;z++){const A=x[z],Q=A.color,Y=A.intensity,V=A.distance;let le=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===fn?le=A.shadow.map.texture:le=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)O+=Q.r*Y,U+=Q.g*Y,_+=Q.b*Y;else if(A.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(A.sh.coefficients[K],Y);D++}else if(A.isSunLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const j=A.shadow,ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[R]=ie,i.sunShadowMap[R]=le;const Ae=j.getViewportCount();for(let De=0;De<Ae;De++)i.sunShadowMatrix[F+De]=j.getMatrix(De),i.sunShadowCascade[F+De]=j._cascadeData[De];F+=Ae,R++}i.sun[M]=K,M++}else if(A.isDirectionalLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const j=A.shadow,ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,i.directionalShadow[c]=ie,i.directionalShadowMap[c]=le,i.directionalShadowMatrix[c]=A.shadow.matrix,P++}i.directional[c]=K,c++}else if(A.isSpotLight){const K=n.get(A);K.position.setFromMatrixPosition(A.matrixWorld),K.color.copy(Q).multiplyScalar(Y),K.distance=V,K.coneCos=Math.cos(A.angle),K.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),K.decay=A.decay,i.spot[E]=K;const j=A.shadow;if(A.map&&(i.spotLightMap[h]=A.map,h++,j.updateMatrices(A),A.castShadow&&q++),i.spotLightMatrix[E]=j.matrix,A.castShadow){const ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,i.spotShadow[E]=ie,i.spotShadowMap[E]=le,s++}E++}else if(A.isRectAreaLight){const K=n.get(A);K.color.copy(Q).multiplyScalar(Y),K.halfWidth.set(A.width*.5,0,0),K.halfHeight.set(0,A.height*.5,0),i.rectArea[I]=K,I++}else if(A.isPointLight){const K=n.get(A);if(K.color.copy(A.color).multiplyScalar(A.intensity),K.distance=A.distance,K.decay=A.decay,A.castShadow){const j=A.shadow,ie=t.get(A);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,ie.shadowCameraNear=j.camera.near,ie.shadowCameraFar=j.camera.far,i.pointShadow[l]=ie,i.pointShadowMap[l]=le,i.pointShadowMatrix[l]=A.shadow.matrix,S++}i.point[l]=K,l++}else if(A.isHemisphereLight){const K=n.get(A);K.skyColor.copy(A.color).multiplyScalar(Y),K.groundColor.copy(A.groundColor).multiplyScalar(Y),i.hemi[v]=K,v++}}I>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=O,i.ambient[1]=U,i.ambient[2]=_;const y=i.hash;(y.sunLength!==M||y.directionalLength!==c||y.pointLength!==l||y.spotLength!==E||y.rectAreaLength!==I||y.hemiLength!==v||y.numSunShadows!==R||y.numDirectionalShadows!==P||y.numPointShadows!==S||y.numSpotShadows!==s||y.numSpotMaps!==h||y.numLightProbes!==D)&&(i.sun.length=M,i.directional.length=c,i.spot.length=E,i.rectArea.length=I,i.point.length=l,i.hemi.length=v,i.sunShadow.length=R,i.sunShadowMap.length=R,i.sunShadowMatrix.length=F,i.sunShadowCascade.length=F,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=s,i.spotShadowMap.length=s,i.spotLightMatrix.length=s+h-q,i.spotLightMap.length=h,i.numSpotLightShadowsWithMaps=q,i.numLightProbes=D,y.sunLength=M,y.directionalLength=c,y.pointLength=l,y.spotLength=E,y.rectAreaLength=I,y.hemiLength=v,y.numSunShadows=R,y.numDirectionalShadows=P,y.numPointShadows=S,y.numSpotShadows=s,y.numSpotMaps=h,y.numLightProbes=D,i.version=ad++)}function b(x,O){let U=0,_=0,M=0,R=0,F=0,c=0;const l=O.matrixWorldInverse;for(let E=0,I=x.length;E<I;E++){const v=x[E];if(v.isSunLight){const P=i.sun[U];P.direction.setFromMatrixPosition(v.matrixWorld),P.direction.transformDirection(l),U++}else if(v.isDirectionalLight){const P=i.directional[_];P.direction.setFromMatrixPosition(v.matrixWorld),f.setFromMatrixPosition(v.target.matrixWorld),P.direction.sub(f),P.direction.transformDirection(l),_++}else if(v.isSpotLight){const P=i.spot[R];P.position.setFromMatrixPosition(v.matrixWorld),P.position.applyMatrix4(l),P.direction.setFromMatrixPosition(v.matrixWorld),f.setFromMatrixPosition(v.target.matrixWorld),P.direction.sub(f),P.direction.transformDirection(l),R++}else if(v.isRectAreaLight){const P=i.rectArea[F];P.position.setFromMatrixPosition(v.matrixWorld),P.position.applyMatrix4(l),u.identity(),o.copy(v.matrixWorld),o.premultiply(l),u.extractRotation(o),P.halfWidth.set(v.width*.5,0,0),P.halfHeight.set(0,v.height*.5,0),P.halfWidth.applyMatrix4(u),P.halfHeight.applyMatrix4(u),F++}else if(v.isPointLight){const P=i.point[M];P.position.setFromMatrixPosition(v.matrixWorld),P.position.applyMatrix4(l),M++}else if(v.isHemisphereLight){const P=i.hemi[c];P.direction.setFromMatrixPosition(v.matrixWorld),P.direction.transformDirection(l),c++}}}return{setup:p,setupView:b,state:i}}function Wr(e){const n=new sd(e),t=[],i=[],f=[];function o(U){O.camera=U,t.length=0,i.length=0,f.length=0}function u(U){U.isLightProbeGrid?f.push(U):t.push(U)}function p(U){i.push(U)}function b(){n.setup(t),f.sort((U,_)=>U.priority-_.priority||U.id-_.id)}function x(U){n.setupView(t,U)}const O={lightsArray:t,shadowsArray:i,lightProbeGridArray:f,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:O,setupLights:b,setupLightsView:x,pushLight:u,pushShadow:p}}function fd(e){let n=new WeakMap;function t(f,o=0){const u=n.get(f);let p;return u===void 0?(p=new Wr(e),n.set(f,[p])):o>=u.length?(p=new Wr(e),u.push(p)):p=u[o],p}function i(){n=new WeakMap}return{get:t,dispose:i}}const ud=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ld=`uniform sampler2D shadow_pass;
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
}`,cd=[new ke(1,0,0),new ke(-1,0,0),new ke(0,1,0),new ke(0,-1,0),new ke(0,0,1),new ke(0,0,-1)],dd=[new ke(0,-1,0),new ke(0,-1,0),new ke(0,0,1),new ke(0,0,-1),new ke(0,-1,0),new ke(0,-1,0)],Xr=new sn,pn=new ke,ni=new ke;function pd(e,n,t){let i=new ta;const f=new vt,o=new vt,u=new Mt,p=new Vo,b=new ko,x={},O=t.maxTextureSize,U={[Mn]:St,[St]:Mn,[Ft]:Ft},_=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:ud,fragmentShader:ld}),M=_.clone();M.defines.HORIZONTAL_PASS=1;const R=new aa;R.setAttribute("position",new Wo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const F=new tn(R,_),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=In;let l=this.type;this.render=function(S,s,h){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||S.length===0)return;this.type===Xo&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=In);const q=e.getRenderTarget(),D=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),z=e.state;z.setBlending(on),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const $=l!==this.type;$&&s.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(Q=>Q.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,Q=S.length;A<Q;A++){const Y=S[A],V=Y.shadow;if(V===void 0){Ve("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;f.copy(V.mapSize);const le=V.getFrameExtents();f.multiply(le),o.copy(V.mapSize),(f.x>O||f.y>O)&&(f.x>O&&(o.x=Math.floor(O/le.x),f.x=o.x*le.x,V.mapSize.x=o.x),f.y>O&&(o.y=Math.floor(O/le.y),f.y=o.y*le.y,V.mapSize.y=o.y));const K=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=K,V.map===null||$===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===mn){if(Y.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Dt(f.x,f.y,{format:fn,type:Gt,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new vn(f.x,f.y,kt),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=Sn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Qt,V.map.depthTexture.magFilter=Qt}else Y.isPointLight?(V.map=new Ei(f.x),V.map.depthTexture=new oa(f.x,nn)):(V.map=new Dt(f.x,f.y),V.map.depthTexture=new vn(f.x,f.y,nn)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=Sn,this.type===In?(V.map.depthTexture.compareFunction=K?na:ia,V.map.depthTexture.minFilter=Pt,V.map.depthTexture.magFilter=Pt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Qt,V.map.depthTexture.magFilter=Qt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==f.x||V.map.height!==f.y)&&V.map.setSize(f.x,f.y);const j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,h);const ie=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:h.layers;for(let Ae=0;Ae<j;Ae++){const De=V.getCamera(Ae);if(Y.isPointLight){const W=V.camera,he=V.matrix,Me=Y.distance||W.far;Me!==W.far&&(W.far=Me,W.updateProjectionMatrix()),pn.setFromMatrixPosition(Y.matrixWorld),W.position.copy(pn),ni.copy(W.position),ni.add(cd[Ae]),W.up.copy(dd[Ae]),W.lookAt(ni),W.updateMatrixWorld(),he.makeTranslation(-pn.x,-pn.y,-pn.z),Xr.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Xr,W.coordinateSystem,W.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,Ae),e.clear();else{Ae===0&&(e.setRenderTarget(V.map),e.clear());const W=V.getViewport(Ae);u.set(o.x*W.x,o.y*W.y,o.x*W.z,o.y*W.w),z.viewport(u)}i=V.getFrustum(Ae),v(s,h,De,Y,ie,this.type)}V.isPointLightShadow!==!0&&this.type===mn&&E(V,h),V.needsUpdate=!1}l=this.type,c.needsUpdate=!1,e.setRenderTarget(q,D,y)};function E(S,s){const h=n.update(F);_.defines.VSM_SAMPLES!==S.blurSamples&&(_.defines.VSM_SAMPLES=S.blurSamples,M.defines.VSM_SAMPLES=S.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),S.mapPass===null?S.mapPass=new Dt(f.x,f.y,{format:fn,type:Gt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),_.uniforms.shadow_pass.value=S.map.depthTexture,_.uniforms.resolution.value.set(S.map.width,S.map.height),_.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(s,null,h,_,F,null),M.uniforms.shadow_pass.value=S.mapPass.texture,M.uniforms.resolution.value.set(S.map.width,S.map.height),M.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(s,null,h,M,F,null)}function I(S,s,h,q){let D=null;const y=h.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(y!==void 0)D=y;else if(D=h.isPointLight===!0?b:p,e.localClippingEnabled&&s.clipShadows===!0&&Array.isArray(s.clippingPlanes)&&s.clippingPlanes.length!==0||s.displacementMap&&s.displacementScale!==0||s.alphaMap&&s.alphaTest>0||s.map&&s.alphaTest>0||s.alphaToCoverage===!0){const z=D.uuid,$=s.uuid;let A=x[z];A===void 0&&(A={},x[z]=A);let Q=A[$];Q===void 0&&(Q=D.clone(),A[$]=Q,s.addEventListener("dispose",P)),D=Q}if(D.visible=s.visible,D.wireframe=s.wireframe,q===mn?D.side=s.shadowSide!==null?s.shadowSide:s.side:D.side=s.shadowSide!==null?s.shadowSide:U[s.side],D.alphaMap=s.alphaMap,D.alphaTest=s.alphaToCoverage===!0?.5:s.alphaTest,D.map=s.map,D.clipShadows=s.clipShadows,D.clippingPlanes=s.clippingPlanes,D.clipIntersection=s.clipIntersection,D.displacementMap=s.displacementMap,D.displacementScale=s.displacementScale,D.displacementBias=s.displacementBias,D.wireframeLinewidth=s.wireframeLinewidth,D.linewidth=s.linewidth,h.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const z=e.properties.get(D);z.light=h}return D}function v(S,s,h,q,D,y){if(S.visible===!1)return;if(S.layers.test(D)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===mn)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(h.matrixWorldInverse,S.matrixWorld);const A=n.update(S),Q=S.material;if(Array.isArray(Q)){const Y=A.groups;for(let V=0,le=Y.length;V<le;V++){const K=Y[V],j=Q[K.materialIndex];if(j&&j.visible){const ie=I(S,j,q,y);S.onBeforeShadow(e,S,s,h,A,ie,K),e.renderBufferDirect(h,null,A,ie,S,K),S.onAfterShadow(e,S,s,h,A,ie,K)}}}else if(Q.visible){const Y=I(S,Q,q,y);S.onBeforeShadow(e,S,s,h,A,Y,null),e.renderBufferDirect(h,null,A,Y,S,null),S.onAfterShadow(e,S,s,h,A,Y,null)}}const $=S.children;for(let A=0,Q=$.length;A<Q;A++)v($[A],s,h,q,D,y)}function P(S){S.target.removeEventListener("dispose",P);for(const h in x){const q=x[h],D=S.target.uuid;D in q&&(q[D].dispose(),delete q[D])}}}function hd(e,n){function t(){let m=!1;const k=new Mt;let B=null;const ae=new Mt(0,0,0,0);return{setMask:function(ee){B!==ee&&!m&&(e.colorMask(ee,ee,ee,ee),B=ee)},setLocked:function(ee){m=ee},setClear:function(ee,ne,Se,Le,J){J===!0&&(ee*=Le,ne*=Le,Se*=Le),k.set(ee,ne,Se,Le),ae.equals(k)===!1&&(e.clearColor(ee,ne,Se,Le),ae.copy(k))},reset:function(){m=!1,B=null,ae.set(-1,0,0,0)}}}function i(){let m=!1,k=!1,B=null,ae=null,ee=null;return{setReversed:function(ne){if(k!==ne){const Se=n.get("EXT_clip_control");ne?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),k=ne;const Le=ee;ee=null,this.setClear(Le)}},getReversed:function(){return k},setTest:function(ne){ne?me(e.DEPTH_TEST):Ie(e.DEPTH_TEST)},setMask:function(ne){B!==ne&&!m&&(e.depthMask(ne),B=ne)},setFunc:function(ne){if(k&&(ne=Cs[ne]),ae!==ne){switch(ne){case rs:e.depthFunc(e.NEVER);break;case is:e.depthFunc(e.ALWAYS);break;case ns:e.depthFunc(e.LESS);break;case Bi:e.depthFunc(e.LEQUAL);break;case ts:e.depthFunc(e.EQUAL);break;case es:e.depthFunc(e.GEQUAL);break;case jo:e.depthFunc(e.GREATER);break;case Jo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ae=ne}},setLocked:function(ne){m=ne},setClear:function(ne){ee!==ne&&(ee=ne,k&&(ne=1-ne),e.clearDepth(ne))},reset:function(){m=!1,B=null,ae=null,ee=null,k=!1}}}function f(){let m=!1,k=null,B=null,ae=null,ee=null,ne=null,Se=null,Le=null,J=null;return{setTest:function(xe){m||(xe?me(e.STENCIL_TEST):Ie(e.STENCIL_TEST))},setMask:function(xe){k!==xe&&!m&&(e.stencilMask(xe),k=xe)},setFunc:function(xe,Ue,ce){(B!==xe||ae!==Ue||ee!==ce)&&(e.stencilFunc(xe,Ue,ce),B=xe,ae=Ue,ee=ce)},setOp:function(xe,Ue,ce){(ne!==xe||Se!==Ue||Le!==ce)&&(e.stencilOp(xe,Ue,ce),ne=xe,Se=Ue,Le=ce)},setLocked:function(xe){m=xe},setClear:function(xe){J!==xe&&(e.clearStencil(xe),J=xe)},reset:function(){m=!1,k=null,B=null,ae=null,ee=null,ne=null,Se=null,Le=null,J=null}}}const o=new t,u=new i,p=new f;let b={};const x=new WeakMap;let O={},U={},_={},M=new WeakMap,R=[],F=null,c=!1,l=null,E=null,I=null,v=null,P=null,S=null,s=null,h=new Qe(0,0,0),q=0,D=!1,y=null,z=null,$=null,A=null,Q=null;const Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,le=0;const K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(K)[1]),V=le>=1):K.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),V=le>=2);let j=null,ie={};const Ae=e.getParameter(e.SCISSOR_BOX),De=e.getParameter(e.VIEWPORT),W=new Mt().fromArray(Ae),he=new Mt().fromArray(De);function Me(m,k,B,ae){const ee=new Uint8Array(4),ne=e.createTexture();e.bindTexture(m,ne),e.texParameteri(m,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(m,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Se=0;Se<B;Se++)m===e.TEXTURE_3D||m===e.TEXTURE_2D_ARRAY?e.texImage3D(k,0,e.RGBA,1,1,ae,0,e.RGBA,e.UNSIGNED_BYTE,ee):e.texImage2D(k+Se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ee);return ne}const Re={};Re[e.TEXTURE_2D]=Me(e.TEXTURE_2D,e.TEXTURE_2D,1),Re[e.TEXTURE_CUBE_MAP]=Me(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[e.TEXTURE_2D_ARRAY]=Me(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Re[e.TEXTURE_3D]=Me(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),u.setClear(1),p.setClear(0),me(e.DEPTH_TEST),u.setFunc(Bi),_t(!1),Je(Hi),me(e.CULL_FACE),lt(on);function me(m){O[m]!==!0&&(e.enable(m),O[m]=!0)}function Ie(m){O[m]!==!1&&(e.disable(m),O[m]=!1)}function mt(m,k){return _[m]!==k?(e.bindFramebuffer(m,k),_[m]=k,m===e.DRAW_FRAMEBUFFER&&(_[e.FRAMEBUFFER]=k),m===e.FRAMEBUFFER&&(_[e.DRAW_FRAMEBUFFER]=k),!0):!1}function be(m,k){let B=R,ae=!1;if(m){B=M.get(k),B===void 0&&(B=[],M.set(k,B));const ee=m.textures;if(B.length!==ee.length||B[0]!==e.COLOR_ATTACHMENT0){for(let ne=0,Se=ee.length;ne<Se;ne++)B[ne]=e.COLOR_ATTACHMENT0+ne;B.length=ee.length,ae=!0}}else B[0]!==e.BACK&&(B[0]=e.BACK,ae=!0);ae&&e.drawBuffers(B)}function qe(m){return F!==m?(e.useProgram(m),F=m,!0):!1}const We={[dn]:e.FUNC_ADD,[_o]:e.FUNC_SUBTRACT,[mo]:e.FUNC_REVERSE_SUBTRACT};We[Ps]=e.MIN,We[Us]=e.MAX;const Ne={[wo]:e.ZERO,[Lo]:e.ONE,[Uo]:e.SRC_COLOR,[Po]:e.SRC_ALPHA,[Co]:e.SRC_ALPHA_SATURATE,[bo]:e.DST_COLOR,[Ro]:e.DST_ALPHA,[Ao]:e.ONE_MINUS_SRC_COLOR,[To]:e.ONE_MINUS_SRC_ALPHA,[xo]:e.ONE_MINUS_DST_COLOR,[So]:e.ONE_MINUS_DST_ALPHA,[vo]:e.CONSTANT_COLOR,[Mo]:e.ONE_MINUS_CONSTANT_COLOR,[Eo]:e.CONSTANT_ALPHA,[go]:e.ONE_MINUS_CONSTANT_ALPHA};function lt(m,k,B,ae,ee,ne,Se,Le,J,xe){if(m===on){c===!0&&(Ie(e.BLEND),c=!1);return}if(c===!1&&(me(e.BLEND),c=!0),m!==ss){if(m!==l||xe!==D){if((E!==dn||P!==dn)&&(e.blendEquation(e.FUNC_ADD),E=dn,P=dn),xe)switch(m){case Dn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wi:e.blendFunc(e.ONE,e.ONE);break;case ki:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Vi:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ze("WebGLState: Invalid blending: ",m);break}else switch(m){case Dn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ki:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vi:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",m);break}I=null,v=null,S=null,s=null,h.set(0,0,0),q=0,l=m,D=xe}return}ee=ee||k,ne=ne||B,Se=Se||ae,(k!==E||ee!==P)&&(e.blendEquationSeparate(We[k],We[ee]),E=k,P=ee),(B!==I||ae!==v||ne!==S||Se!==s)&&(e.blendFuncSeparate(Ne[B],Ne[ae],Ne[ne],Ne[Se]),I=B,v=ae,S=ne,s=Se),(Le.equals(h)===!1||J!==q)&&(e.blendColor(Le.r,Le.g,Le.b,J),h.copy(Le),q=J),l=m,D=!1}function nt(m,k){m.side===Ft?Ie(e.CULL_FACE):me(e.CULL_FACE);let B=m.side===St;k&&(B=!B),_t(B),m.blending===Dn&&m.transparent===!1?lt(on):lt(m.blending,m.blendEquation,m.blendSrc,m.blendDst,m.blendEquationAlpha,m.blendSrcAlpha,m.blendDstAlpha,m.blendColor,m.blendAlpha,m.premultipliedAlpha),u.setFunc(m.depthFunc),u.setTest(m.depthTest),u.setMask(m.depthWrite),o.setMask(m.colorWrite);const ae=m.stencilWrite;p.setTest(ae),ae&&(p.setMask(m.stencilWriteMask),p.setFunc(m.stencilFunc,m.stencilRef,m.stencilFuncMask),p.setOp(m.stencilFail,m.stencilZFail,m.stencilZPass)),st(m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits),m.alphaToCoverage===!0?me(e.SAMPLE_ALPHA_TO_COVERAGE):Ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function _t(m){y!==m&&(m?e.frontFace(e.CW):e.frontFace(e.CCW),y=m)}function Je(m){m!==as?(me(e.CULL_FACE),m!==z&&(m===Hi?e.cullFace(e.BACK):m===os?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ie(e.CULL_FACE),z=m}function Ut(m){m!==$&&(V&&e.lineWidth(m),$=m)}function st(m,k,B){m?(me(e.POLYGON_OFFSET_FILL),(A!==k||Q!==B)&&(A=k,Q=B,u.getReversed()&&(k=-k,B=-B),e.polygonOffset(k,B))):Ie(e.POLYGON_OFFSET_FILL)}function xt(m){m?me(e.SCISSOR_TEST):Ie(e.SCISSOR_TEST)}function Tt(m){m===void 0&&(m=e.TEXTURE0+Y-1),j!==m&&(e.activeTexture(m),j=m)}function At(m,k,B){B===void 0&&(j===null?B=e.TEXTURE0+Y-1:B=j);let ae=ie[B];ae===void 0&&(ae={type:void 0,texture:void 0},ie[B]=ae),(ae.type!==m||ae.texture!==k)&&(j!==B&&(e.activeTexture(B),j=B),e.bindTexture(m,k||Re[m]),ae.type=m,ae.texture=k)}function T(){const m=ie[j];m!==void 0&&m.type!==void 0&&(e.bindTexture(m.type,null),m.type=void 0,m.texture=void 0)}function Rt(){try{e.compressedTexImage2D(...arguments)}catch(m){Ze("WebGLState:",m)}}function Ye(){try{e.compressedTexImage3D(...arguments)}catch(m){Ze("WebGLState:",m)}}function $e(){try{e.texSubImage2D(...arguments)}catch(m){Ze("WebGLState:",m)}}function ue(){try{e.texSubImage3D(...arguments)}catch(m){Ze("WebGLState:",m)}}function it(){try{e.compressedTexSubImage2D(...arguments)}catch(m){Ze("WebGLState:",m)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(m){Ze("WebGLState:",m)}}function Ce(){try{e.texStorage2D(...arguments)}catch(m){Ze("WebGLState:",m)}}function d(){try{e.texStorage3D(...arguments)}catch(m){Ze("WebGLState:",m)}}function r(){try{e.texImage2D(...arguments)}catch(m){Ze("WebGLState:",m)}}function L(){try{e.texImage3D(...arguments)}catch(m){Ze("WebGLState:",m)}}function Z(m){return U[m]!==void 0?U[m]:e.getParameter(m)}function X(m,k){U[m]!==k&&(e.pixelStorei(m,k),U[m]=k)}function te(m){W.equals(m)===!1&&(e.scissor(m.x,m.y,m.z,m.w),W.copy(m))}function se(m){he.equals(m)===!1&&(e.viewport(m.x,m.y,m.z,m.w),he.copy(m))}function G(m,k){let B=x.get(k);B===void 0&&(B=new WeakMap,x.set(k,B));let ae=B.get(m);ae===void 0&&(ae=e.getUniformBlockIndex(k,m.name),e.uniformBlockBinding(k,ae,ae),B.set(m,ae))}function H(m,k,B){const ee=x.get(k).get(m);b[ee]!==B&&(e.bindBufferBase(e.UNIFORM_BUFFER,ee,B),b[ee]=B)}function re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),u.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),O={},U={},j=null,ie={},_={},b={},M=new WeakMap,R=[],F=null,c=!1,l=null,E=null,I=null,v=null,P=null,S=null,s=null,h=new Qe(0,0,0),q=0,D=!1,y=null,z=null,$=null,A=null,Q=null,W.set(0,0,e.canvas.width,e.canvas.height),he.set(0,0,e.canvas.width,e.canvas.height),o.reset(),u.reset(),p.reset()}return{buffers:{color:o,depth:u,stencil:p},enable:me,disable:Ie,bindFramebuffer:mt,drawBuffers:be,useProgram:qe,setBlending:lt,setMaterial:nt,setFlipSided:_t,setCullFace:Je,setLineWidth:Ut,setPolygonOffset:st,setScissorTest:xt,activeTexture:Tt,bindTexture:At,unbindTexture:T,compressedTexImage2D:Rt,compressedTexImage3D:Ye,texImage2D:r,texImage3D:L,pixelStorei:X,getParameter:Z,updateUBOMapping:G,uniformBlockBinding:H,texStorage2D:Ce,texStorage3D:d,texSubImage2D:$e,texSubImage3D:ue,compressedTexSubImage2D:it,compressedTexSubImage3D:Te,scissor:te,viewport:se,reset:re}}function md(e,n,t,i,f,o,u){const p=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,b=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new vt,O=new WeakMap,U=new Set;let _;const M=new WeakMap,R=new Set,F=new FinalizationRegistry(d=>R.delete(d));let c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(d,r){return c?new OffscreenCanvas(d,r):Ss("canvas")}function E(d,r,L){let Z=1;const X=Ce(d);if((X.width>L||X.height>L)&&(Z=L/Math.max(X.width,X.height)),Z<1)if(typeof HTMLImageElement<"u"&&d instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&d instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&d instanceof ImageBitmap||typeof VideoFrame<"u"&&d instanceof VideoFrame){const te=Math.floor(Z*X.width),se=Math.floor(Z*X.height);_===void 0&&(_=l(te,se));const G=r?l(te,se):_;return G.width=te,G.height=se,G.getContext("2d").drawImage(d,0,0,te,se),Ve("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+te+"x"+se+")."),G}else return"data"in d&&Ve("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),d;return d}function I(d){return d.generateMipmaps}function v(d){e.generateMipmap(d)}function P(d){return d.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:d.isWebGL3DRenderTarget?e.TEXTURE_3D:d.isWebGLArrayRenderTarget||d.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(d,r,L,Z,X,te=!1){if(d!==null){if(e[d]!==void 0)return e[d];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+d+"'")}let se;Z&&(se=n.get("EXT_texture_norm16"),se||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=r;if(r===e.RED&&(L===e.FLOAT&&(G=e.R32F),L===e.HALF_FLOAT&&(G=e.R16F),L===e.UNSIGNED_BYTE&&(G=e.R8),L===e.UNSIGNED_SHORT&&se&&(G=se.R16_EXT),L===e.SHORT&&se&&(G=se.R16_SNORM_EXT)),r===e.RED_INTEGER&&(L===e.UNSIGNED_BYTE&&(G=e.R8UI),L===e.UNSIGNED_SHORT&&(G=e.R16UI),L===e.UNSIGNED_INT&&(G=e.R32UI),L===e.BYTE&&(G=e.R8I),L===e.SHORT&&(G=e.R16I),L===e.INT&&(G=e.R32I)),r===e.RG&&(L===e.FLOAT&&(G=e.RG32F),L===e.HALF_FLOAT&&(G=e.RG16F),L===e.UNSIGNED_BYTE&&(G=e.RG8),L===e.UNSIGNED_SHORT&&se&&(G=se.RG16_EXT),L===e.SHORT&&se&&(G=se.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(L===e.UNSIGNED_BYTE&&(G=e.RG8UI),L===e.UNSIGNED_SHORT&&(G=e.RG16UI),L===e.UNSIGNED_INT&&(G=e.RG32UI),L===e.BYTE&&(G=e.RG8I),L===e.SHORT&&(G=e.RG16I),L===e.INT&&(G=e.RG32I)),r===e.RGB_INTEGER&&(L===e.UNSIGNED_BYTE&&(G=e.RGB8UI),L===e.UNSIGNED_SHORT&&(G=e.RGB16UI),L===e.UNSIGNED_INT&&(G=e.RGB32UI),L===e.BYTE&&(G=e.RGB8I),L===e.SHORT&&(G=e.RGB16I),L===e.INT&&(G=e.RGB32I)),r===e.RGBA_INTEGER&&(L===e.UNSIGNED_BYTE&&(G=e.RGBA8UI),L===e.UNSIGNED_SHORT&&(G=e.RGBA16UI),L===e.UNSIGNED_INT&&(G=e.RGBA32UI),L===e.BYTE&&(G=e.RGBA8I),L===e.SHORT&&(G=e.RGBA16I),L===e.INT&&(G=e.RGBA32I)),r===e.RGB&&(L===e.UNSIGNED_SHORT&&se&&(G=se.RGB16_EXT),L===e.SHORT&&se&&(G=se.RGB16_SNORM_EXT),L===e.UNSIGNED_INT_5_9_9_9_REV&&(G=e.RGB9_E5),L===e.UNSIGNED_INT_10F_11F_11F_REV&&(G=e.R11F_G11F_B10F)),r===e.RGBA){const H=te?Ea:et.getTransfer(X);L===e.FLOAT&&(G=e.RGBA32F),L===e.HALF_FLOAT&&(G=e.RGBA16F),L===e.UNSIGNED_BYTE&&(G=H===Ke?e.SRGB8_ALPHA8:e.RGBA8),L===e.UNSIGNED_SHORT&&se&&(G=se.RGBA16_EXT),L===e.SHORT&&se&&(G=se.RGBA16_SNORM_EXT),L===e.UNSIGNED_SHORT_4_4_4_4&&(G=e.RGBA4),L===e.UNSIGNED_SHORT_5_5_5_1&&(G=e.RGB5_A1)}return(G===e.R16F||G===e.R32F||G===e.RG16F||G===e.RG32F||G===e.RGBA16F||G===e.RGBA32F)&&n.get("EXT_color_buffer_float"),G}function s(d,r){let L;return d?r===null||r===nn||r===un?L=e.DEPTH24_STENCIL8:r===kt?L=e.DEPTH32F_STENCIL8:r===Fn&&(L=e.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):r===null||r===nn||r===un?L=e.DEPTH_COMPONENT24:r===kt?L=e.DEPTH_COMPONENT32F:r===Fn&&(L=e.DEPTH_COMPONENT16),L}function h(d,r){return I(d)===!0||d.isFramebufferTexture&&d.minFilter!==Qt&&d.minFilter!==Pt?Math.log2(Math.max(r.width,r.height))+1:d.mipmaps.length>0?d.mipmaps.length:d.isCompressedTexture&&Array.isArray(d.image)?r.mipmaps.length:1}function q(d){const r=new WeakRef(d);i.get(d).__ref=r,R.add(r),F.register(d,r,r)}function D(d){const r=i.get(d).__ref;r!==void 0&&(R.delete(r),F.unregister(r))}function y(d){$(d.target)}function z(d){A(d.target)}function $(d){d.removeEventListener("dispose",y),D(d),Y(d),d.isVideoTexture&&O.delete(d),d.isHTMLTexture&&U.delete(d)}function A(d){d.removeEventListener("dispose",z),D(d),le(d)}function Q(){for(const d of R){const r=d.deref();r!==void 0&&(r.isRenderTarget===!0?A(r):$(r))}R.clear(),U.clear()}function Y(d){const r=i.get(d);if(r.__webglInit===void 0)return;const L=d.source,Z=M.get(L);if(Z){const X=Z[r.__cacheKey];X.usedTimes--,X.usedTimes===0&&V(d),Object.keys(Z).length===0&&M.delete(L)}i.remove(d)}function V(d){const r=i.get(d);e.deleteTexture(r.__webglTexture);const L=d.source,Z=M.get(L);delete Z[r.__cacheKey],u.memory.textures--}function le(d){const r=i.get(d);r.__depthDisposeCallback&&r.__depthDisposeCallback();const L=d.depthTexture;if(L&&L.renderTarget===d&&$(L),d.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(r.__webglFramebuffer[X]))for(let te=0;te<r.__webglFramebuffer[X].length;te++)e.deleteFramebuffer(r.__webglFramebuffer[X][te]);else e.deleteFramebuffer(r.__webglFramebuffer[X]);r.__webglDepthbuffer&&e.deleteRenderbuffer(r.__webglDepthbuffer[X])}else{if(Array.isArray(r.__webglFramebuffer))for(let X=0;X<r.__webglFramebuffer.length;X++)e.deleteFramebuffer(r.__webglFramebuffer[X]);else e.deleteFramebuffer(r.__webglFramebuffer);if(r.__webglDepthbuffer&&e.deleteRenderbuffer(r.__webglDepthbuffer),r.__webglMultisampledFramebuffer&&e.deleteFramebuffer(r.__webglMultisampledFramebuffer),r.__webglColorRenderbuffer)for(let X=0;X<r.__webglColorRenderbuffer.length;X++)r.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(r.__webglColorRenderbuffer[X]);r.__webglDepthRenderbuffer&&e.deleteRenderbuffer(r.__webglDepthRenderbuffer)}const Z=d.textures;for(let X=0,te=Z.length;X<te;X++){const se=i.get(Z[X]);se.__webglTexture&&(e.deleteTexture(se.__webglTexture),u.memory.textures--),i.remove(Z[X])}i.remove(d)}let K=0;function j(){K=0}function ie(){return K}function Ae(d){K=d}function De(){const d=K;return d>=f.maxTextures&&Ve("WebGLTextures: Trying to use "+(d+1)+" texture units while this GPU supports only "+f.maxTextures),K+=1,d}function W(d){const r=[];return r.push(d.wrapS),r.push(d.wrapT),r.push(d.wrapR||0),r.push(d.magFilter),r.push(d.minFilter),r.push(d.anisotropy),r.push(d.internalFormat),r.push(d.format),r.push(d.type),r.push(d.generateMipmaps),r.push(d.mipmapsAutoUpdate),r.push(d.premultiplyAlpha),r.push(d.flipY),r.push(d.unpackAlignment),r.push(d.colorSpace),r.join()}function he(d,r){const L=i.get(d);if(d.isVideoTexture&&it(d),d.isRenderTargetTexture===!1&&d.isExternalTexture!==!0&&d.version>0&&L.__version!==d.version){const Z=d.image;if(Z===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(L,d,r);return}}else d.isExternalTexture&&(L.__webglTexture=d.sourceTexture?d.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,L.__webglTexture,e.TEXTURE0+r)}function Me(d,r){const L=i.get(d);if(d.isRenderTargetTexture===!1&&d.version>0&&L.__version!==d.version){nt(L,d,r);return}else d.isExternalTexture&&(L.__webglTexture=d.sourceTexture?d.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,L.__webglTexture,e.TEXTURE0+r)}function Re(d,r){const L=i.get(d);if(d.isRenderTargetTexture===!1&&d.version>0&&L.__version!==d.version){nt(L,d,r);return}t.bindTexture(e.TEXTURE_3D,L.__webglTexture,e.TEXTURE0+r)}function me(d,r){const L=i.get(d);if(d.version>0&&L.__version!==d.version){_t(L,d,r);return}t.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+r)}const Ie={[Do]:e.REPEAT,[oi]:e.CLAMP_TO_EDGE,[Io]:e.MIRRORED_REPEAT},mt={[Qt]:e.NEAREST,[No]:e.NEAREST_MIPMAP_NEAREST,[Pn]:e.NEAREST_MIPMAP_LINEAR,[Pt]:e.LINEAR,[Kn]:e.LINEAR_MIPMAP_NEAREST,[Zt]:e.LINEAR_MIPMAP_LINEAR},be={[Go]:e.NEVER,[ra]:e.ALWAYS,[Bo]:e.LESS,[ia]:e.LEQUAL,[Oo]:e.EQUAL,[na]:e.GEQUAL,[Fo]:e.GREATER,[yo]:e.NOTEQUAL};function qe(d,r){if(r.type===kt&&n.has("OES_texture_float_linear")===!1&&(r.magFilter===Pt||r.magFilter===Kn||r.magFilter===Pn||r.magFilter===Zt||r.minFilter===Pt||r.minFilter===Kn||r.minFilter===Pn||r.minFilter===Zt)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(d,e.TEXTURE_WRAP_S,Ie[r.wrapS]),e.texParameteri(d,e.TEXTURE_WRAP_T,Ie[r.wrapT]),(d===e.TEXTURE_3D||d===e.TEXTURE_2D_ARRAY)&&e.texParameteri(d,e.TEXTURE_WRAP_R,Ie[r.wrapR]),e.texParameteri(d,e.TEXTURE_MAG_FILTER,mt[r.magFilter]),e.texParameteri(d,e.TEXTURE_MIN_FILTER,mt[r.minFilter]),r.compareFunction&&(e.texParameteri(d,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(d,e.TEXTURE_COMPARE_FUNC,be[r.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(r.magFilter===Qt||r.minFilter!==Pn&&r.minFilter!==Zt||r.type===kt&&n.has("OES_texture_float_linear")===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){const L=n.get("EXT_texture_filter_anisotropic");e.texParameterf(d,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,f.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function We(d,r){let L=!1;d.__webglInit===void 0&&(d.__webglInit=!0,r.addEventListener("dispose",y),q(r));const Z=r.source;let X=M.get(Z);X===void 0&&(X={},M.set(Z,X));const te=W(r);if(te!==d.__cacheKey){X[te]===void 0&&(X[te]={texture:e.createTexture(),usedTimes:0},u.memory.textures++,L=!0),X[te].usedTimes++;const se=X[d.__cacheKey];se!==void 0&&(X[d.__cacheKey].usedTimes--,se.usedTimes===0&&V(r)),d.__cacheKey=te,d.__webglTexture=X[te].texture}return L}function Ne(d,r,L){return Math.floor(Math.floor(d/L)/r)}function lt(d,r,L,Z){const te=d.updateRanges;if(te.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,L,Z,r.data);else{te.sort((m,k)=>m.start-k.start);let se=0;for(let m=1;m<te.length;m++){const k=te[se],B=te[m],ae=k.start+k.count,ee=Ne(B.start,r.width,4),ne=Ne(k.start,r.width,4);B.start<=ae+1&&ee===ne&&Ne(B.start+B.count-1,r.width,4)===ee?k.count=Math.max(k.count,B.start+B.count-k.start):(++se,te[se]=B)}te.length=se+1;const G=t.getParameter(e.UNPACK_ROW_LENGTH),H=t.getParameter(e.UNPACK_SKIP_PIXELS),re=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let m=0,k=te.length;m<k;m++){const B=te[m],ae=Math.floor(B.start/4),ee=Math.ceil(B.count/4),ne=ae%r.width,Se=Math.floor(ae/r.width),Le=ee,J=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(e.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(e.TEXTURE_2D,0,ne,Se,Le,J,L,Z,r.data)}d.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,G),t.pixelStorei(e.UNPACK_SKIP_PIXELS,H),t.pixelStorei(e.UNPACK_SKIP_ROWS,re)}}function nt(d,r,L){let Z=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(Z=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(Z=e.TEXTURE_3D);const X=We(d,r),te=r.source;t.bindTexture(Z,d.__webglTexture,e.TEXTURE0+L);const se=i.get(te);if(te.version!==se.__version||X===!0){if(t.activeTexture(e.TEXTURE0+L),(typeof ImageBitmap<"u"&&r.image instanceof ImageBitmap)===!1){const J=et.getPrimaries(et.workingColorSpace),xe=r.colorSpace===an?null:et.getPrimaries(r.colorSpace),Ue=r.colorSpace===an||J===xe?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let H=E(r.image,!1,f.maxTextureSize);H=Te(r,H);const re=o.convert(r.format,r.colorSpace),m=o.convert(r.type);let k=S(r.internalFormat,re,m,r.normalized,r.colorSpace,r.isVideoTexture);qe(Z,r);let B;const ae=r.mipmaps,ee=r.isVideoTexture!==!0,ne=se.__version===void 0||X===!0,Se=te.dataReady,Le=h(r,H);if(r.isDepthTexture)k=s(r.format===Jt,r.type),ne&&(ee?t.texStorage2D(e.TEXTURE_2D,1,k,H.width,H.height):t.texImage2D(e.TEXTURE_2D,0,k,H.width,H.height,0,re,m,null));else if(r.isDataTexture)if(ae.length>0){ee&&ne&&t.texStorage2D(e.TEXTURE_2D,Le,k,ae[0].width,ae[0].height);for(let J=0,xe=ae.length;J<xe;J++)B=ae[J],ee?Se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,B.width,B.height,re,m,B.data):t.texImage2D(e.TEXTURE_2D,J,k,B.width,B.height,0,re,m,B.data);r.generateMipmaps=!1}else ee?(ne&&t.texStorage2D(e.TEXTURE_2D,Le,k,H.width,H.height),Se&&lt(r,H,re,m)):t.texImage2D(e.TEXTURE_2D,0,k,H.width,H.height,0,re,m,H.data);else if(r.isCompressedTexture)if(r.isCompressedArrayTexture){ee&&ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Le,k,ae[0].width,ae[0].height,H.depth);for(let J=0,xe=ae.length;J<xe;J++)if(B=ae[J],r.format!==Wt)if(re!==null)if(ee){if(Se)if(r.layerUpdates.size>0){const Ue=Sr(B.width,B.height,r.format,r.type);for(const ce of r.layerUpdates){const He=B.data.subarray(ce*Ue/B.data.BYTES_PER_ELEMENT,(ce+1)*Ue/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,ce,B.width,B.height,1,re,He)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,B.width,B.height,H.depth,re,B.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,k,B.width,B.height,H.depth,0,B.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Se&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,B.width,B.height,H.depth,re,m,B.data):t.texImage3D(e.TEXTURE_2D_ARRAY,J,k,B.width,B.height,H.depth,0,re,m,B.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{ee&&ne&&t.texStorage2D(e.TEXTURE_2D,Le,k,ae[0].width,ae[0].height);for(let J=0,xe=ae.length;J<xe;J++)B=ae[J],r.format!==Wt?re!==null?ee?Se&&t.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,B.width,B.height,re,B.data):t.compressedTexImage2D(e.TEXTURE_2D,J,k,B.width,B.height,0,B.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,B.width,B.height,re,m,B.data):t.texImage2D(e.TEXTURE_2D,J,k,B.width,B.height,0,re,m,B.data)}else if(r.isDataArrayTexture)if(ee){if(ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Le,k,H.width,H.height,H.depth),Se)if(r.layerUpdates.size>0){const J=Sr(H.width,H.height,r.format,r.type);for(const xe of r.layerUpdates){const Ue=H.data.subarray(xe*J/H.data.BYTES_PER_ELEMENT,(xe+1)*J/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,xe,H.width,H.height,1,re,m,Ue)}r.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,re,m,H.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,k,H.width,H.height,H.depth,0,re,m,H.data);else if(r.isData3DTexture)ee?(ne&&t.texStorage3D(e.TEXTURE_3D,Le,k,H.width,H.height,H.depth),Se&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,re,m,H.data)):t.texImage3D(e.TEXTURE_3D,0,k,H.width,H.height,H.depth,0,re,m,H.data);else if(r.isFramebufferTexture){if(ne)if(ee)t.texStorage2D(e.TEXTURE_2D,Le,k,H.width,H.height);else{let J=H.width,xe=H.height;for(let Ue=0;Ue<Le;Ue++)t.texImage2D(e.TEXTURE_2D,Ue,k,J,xe,0,re,m,null),J>>=1,xe>>=1}}else if(r.isHTMLTexture){if("texElementImage2D"in e){const J=e.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),H.parentNode!==J){J.appendChild(H),U.add(r),J.onpaint=xe=>{const Ue=xe.changedElements;for(const ce of U)Ue.includes(ce.image)&&(ce.needsUpdate=!0)},J.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,H);else{const Ue=e.RGBA,ce=e.RGBA,He=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Ue,ce,He,H)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ee&&ne){const J=Ce(ae[0]);t.texStorage2D(e.TEXTURE_2D,Le,k,J.width,J.height)}for(let J=0,xe=ae.length;J<xe;J++)B=ae[J],ee?Se&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,re,m,B):t.texImage2D(e.TEXTURE_2D,J,k,re,m,B);r.generateMipmaps=!1}else if(ee){if(ne){const J=Ce(H);t.texStorage2D(e.TEXTURE_2D,Le,k,J.width,J.height)}Se&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,re,m,H)}else t.texImage2D(e.TEXTURE_2D,0,k,re,m,H);I(r)&&r.mipmapsAutoUpdate===!0&&v(Z),se.__version=te.version,r.onUpdate&&r.onUpdate(r)}d.__version=r.version}function _t(d,r,L){if(r.image.length!==6)return;const Z=We(d,r),X=r.source;t.bindTexture(e.TEXTURE_CUBE_MAP,d.__webglTexture,e.TEXTURE0+L);const te=i.get(X);if(X.version!==te.__version||Z===!0){t.activeTexture(e.TEXTURE0+L);const se=et.getPrimaries(et.workingColorSpace),G=r.colorSpace===an?null:et.getPrimaries(r.colorSpace),H=r.colorSpace===an||se===G?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);const re=r.isCompressedTexture||r.image[0].isCompressedTexture,m=r.image[0]&&r.image[0].isDataTexture,k=[];for(let ce=0;ce<6;ce++)!re&&!m?k[ce]=E(r.image[ce],!0,f.maxCubemapSize):k[ce]=m?r.image[ce].image:r.image[ce],k[ce]=Te(r,k[ce]);const B=k[0],ae=o.convert(r.format,r.colorSpace),ee=o.convert(r.type);let ne=S(r.internalFormat,ae,ee,r.normalized,r.colorSpace);const Se=r.isVideoTexture!==!0,Le=te.__version===void 0||Z===!0,J=X.dataReady;let xe=h(r,B);qe(e.TEXTURE_CUBE_MAP,r);let Ue;if(r.isDepthTexture){if(ne=s(r.format===Jt,r.type),Le)if(Se)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ne,B.width,B.height);else for(let ce=0;ce<6;ce++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,B.width,B.height,0,ae,ee,null)}else if(re){Se&&Le&&t.texStorage2D(e.TEXTURE_CUBE_MAP,xe,ne,B.width,B.height);for(let ce=0;ce<6;ce++){Ue=k[ce].mipmaps;for(let He=0;He<Ue.length;He++){const ft=Ue[He];r.format!==Wt?ae!==null?Se?J&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,0,0,ft.width,ft.height,ae,ft.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,ne,ft.width,ft.height,0,ft.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,0,0,ft.width,ft.height,ae,ee,ft.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,ne,ft.width,ft.height,0,ae,ee,ft.data)}}}else{if(Ue=r.mipmaps,Se&&Le){Ue.length>0&&xe++;const ce=Ce(k[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,xe,ne,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(m){Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,k[ce].width,k[ce].height,ae,ee,k[ce].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,k[ce].width,k[ce].height,0,ae,ee,k[ce].data);for(let He=0;He<Ue.length;He++){const Ht=Ue[He].image[ce].image;Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,0,0,Ht.width,Ht.height,ae,ee,Ht.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,ne,Ht.width,Ht.height,0,ae,ee,Ht.data)}}else{Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ae,ee,k[ce]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ne,ae,ee,k[ce]);for(let He=0;He<Ue.length;He++){const ft=Ue[He];Se?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,0,0,ae,ee,ft.image[ce]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,ne,ae,ee,ft.image[ce])}}}I(r)&&r.mipmapsAutoUpdate===!0&&v(e.TEXTURE_CUBE_MAP),te.__version=X.version,r.onUpdate&&r.onUpdate(r)}d.__version=r.version}function Je(d,r,L,Z,X,te){const se=o.convert(L.format,L.colorSpace),G=o.convert(L.type),H=S(L.internalFormat,se,G,L.normalized,L.colorSpace),re=i.get(r),m=i.get(L);if(m.__renderTarget=r,!re.__hasExternalTextures){const k=Math.max(1,r.width>>te),B=Math.max(1,r.height>>te);X===e.TEXTURE_3D||X===e.TEXTURE_2D_ARRAY?t.texImage3D(X,te,H,k,B,r.depth,0,se,G,null):t.texImage2D(X,te,H,k,B,0,se,G,null)}t.bindFramebuffer(e.FRAMEBUFFER,d),ue(r)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,X,m.__webglTexture,0,$e(r)):(X===e.TEXTURE_2D||X>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Z,X,m.__webglTexture,te),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ut(d,r,L){if(e.bindRenderbuffer(e.RENDERBUFFER,d),r.depthBuffer){const Z=r.depthTexture,X=Z&&Z.isDepthTexture?Z.type:null,te=s(r.stencilBuffer,X),se=r.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ue(r)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,$e(r),te,r.width,r.height):L?e.renderbufferStorageMultisample(e.RENDERBUFFER,$e(r),te,r.width,r.height):e.renderbufferStorage(e.RENDERBUFFER,te,r.width,r.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,d)}else{const Z=r.textures;for(let X=0;X<Z.length;X++){const te=Z[X],se=o.convert(te.format,te.colorSpace),G=o.convert(te.type),H=S(te.internalFormat,se,G,te.normalized,te.colorSpace);ue(r)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,$e(r),H,r.width,r.height):L?e.renderbufferStorageMultisample(e.RENDERBUFFER,$e(r),H,r.width,r.height):e.renderbufferStorage(e.RENDERBUFFER,H,r.width,r.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function st(d,r,L){const Z=r.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,d),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const X=i.get(r.depthTexture);X.__renderTarget=r;const te=Z?r.depthTexture.image[0]:r.depthTexture.image;(!X.__webglTexture||te.width!==r.width||te.height!==r.height)&&(te.width=r.width,te.height=r.height,r.depthTexture.needsUpdate=!0),Z?me(r.depthTexture,0):he(r.depthTexture,0);const se=X.__webglTexture,G=$e(r),H=Z?e.TEXTURE_CUBE_MAP_POSITIVE_X+L:e.TEXTURE_2D,re=r.depthTexture.format===Jt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===Sn)ue(r)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,H,se,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,re,H,se,0);else if(r.depthTexture.format===Jt)ue(r)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,H,se,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,re,H,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(d){const r=i.get(d),L=d.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==d.depthTexture){const Z=d.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),Z){const X=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,Z.removeEventListener("dispose",X)};Z.addEventListener("dispose",X),r.__depthDisposeCallback=X}r.__boundDepthTexture=Z}if(d.depthTexture&&!r.__autoAllocateDepthBuffer)if(L)for(let Z=0;Z<6;Z++)st(r.__webglFramebuffer[Z],d,Z);else d.texture.mipmaps.length>0?st(r.__webglFramebuffer[0],d,0):st(r.__webglFramebuffer,d,0);else if(L){r.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[Z]),r.__webglDepthbuffer[Z]===void 0)r.__webglDepthbuffer[Z]=e.createRenderbuffer(),Ut(r.__webglDepthbuffer[Z],d,!1);else{const X=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=r.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,te)}}else if(d.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),Ut(r.__webglDepthbuffer,d,!1);else{const X=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,te),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,te)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Tt(d,r,L){const Z=i.get(d);r!==void 0&&Je(Z.__webglFramebuffer,d,d.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),L!==void 0&&xt(d)}function At(d){const r=d.texture,L=i.get(d),Z=i.get(r);d.addEventListener("dispose",z),q(d);const X=d.textures,te=d.isWebGLCubeRenderTarget===!0,se=X.length>1;if(se||(Z.__webglTexture===void 0&&(Z.__webglTexture=e.createTexture()),Z.__version=r.version,u.memory.textures++),te){L.__webglFramebuffer=[];for(let G=0;G<6;G++)if(r.mipmaps.length>0){L.__webglFramebuffer[G]=[];for(let H=0;H<r.mipmaps.length;H++)L.__webglFramebuffer[G][H]=e.createFramebuffer()}else L.__webglFramebuffer[G]=e.createFramebuffer()}else{if(r.mipmaps.length>0){L.__webglFramebuffer=[];for(let G=0;G<r.mipmaps.length;G++)L.__webglFramebuffer[G]=e.createFramebuffer()}else L.__webglFramebuffer=e.createFramebuffer();if(se)for(let G=0,H=X.length;G<H;G++){const re=i.get(X[G]);re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture(),u.memory.textures++)}if(d.samples>0&&ue(d)===!1){L.__webglMultisampledFramebuffer=e.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let G=0;G<X.length;G++){const H=X[G];L.__webglColorRenderbuffer[G]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,L.__webglColorRenderbuffer[G]);const re=o.convert(H.format,H.colorSpace),m=o.convert(H.type),k=S(H.internalFormat,re,m,H.normalized,H.colorSpace,d.isXRRenderTarget===!0),B=$e(d);e.renderbufferStorageMultisample(e.RENDERBUFFER,B,k,d.width,d.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+G,e.RENDERBUFFER,L.__webglColorRenderbuffer[G])}e.bindRenderbuffer(e.RENDERBUFFER,null),d.depthBuffer&&(L.__webglDepthRenderbuffer=e.createRenderbuffer(),Ut(L.__webglDepthRenderbuffer,d,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(te){t.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),qe(e.TEXTURE_CUBE_MAP,r);for(let G=0;G<6;G++)if(r.mipmaps.length>0)for(let H=0;H<r.mipmaps.length;H++)Je(L.__webglFramebuffer[G][H],d,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,H);else Je(L.__webglFramebuffer[G],d,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);I(r)?v(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),t.unbindTexture()}else if(se){for(let G=0,H=X.length;G<H;G++){const re=X[G],m=i.get(re);let k=e.TEXTURE_2D;(d.isWebGL3DRenderTarget||d.isWebGLArrayRenderTarget)&&(k=d.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(k,m.__webglTexture),qe(k,re),Je(L.__webglFramebuffer,d,re,e.COLOR_ATTACHMENT0+G,k,0),I(re)&&v(k)}t.unbindTexture()}else{let G=e.TEXTURE_2D;if((d.isWebGL3DRenderTarget||d.isWebGLArrayRenderTarget)&&(G=d.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(G,Z.__webglTexture),qe(G,r),r.mipmaps.length>0)for(let H=0;H<r.mipmaps.length;H++)Je(L.__webglFramebuffer[H],d,r,e.COLOR_ATTACHMENT0,G,H);else Je(L.__webglFramebuffer,d,r,e.COLOR_ATTACHMENT0,G,0);I(r)?v(G):r.mipmaps.length>0&&e.texParameteri(G,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),t.unbindTexture()}d.depthBuffer&&xt(d)}function T(d){const r=d.textures;for(let L=0,Z=r.length;L<Z;L++){const X=r[L];if(I(X)&&X.mipmapsAutoUpdate===!0){const te=P(d),se=i.get(X).__webglTexture;t.bindTexture(te,se),v(te),t.unbindTexture()}}}const Rt=[];function Ye(d){if(d.samples>0){if(ue(d)===!1){const r=d.textures,L=d.width,Z=d.height;let X=e.COLOR_BUFFER_BIT;const te=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=i.get(d),G=r.length>1;if(G)for(let re=0;re<r.length;re++)t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),d.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let re=0;re<r.length;re++){if(d.resolveDepthBuffer&&(d.depthBuffer&&(X|=e.DEPTH_BUFFER_BIT),d.stencilBuffer&&d.resolveStencilBuffer&&(X|=e.STENCIL_BUFFER_BIT)),G){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,se.__webglColorRenderbuffer[re]);const m=i.get(r[re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,m,0)}e.blitFramebuffer(0,0,L,Z,0,0,L,Z,X,e.NEAREST),b===!0&&(Rt.length=0,Rt.push(e.COLOR_ATTACHMENT0+re),d.depthBuffer&&d.storeMultisampledDepthBuffer===!1&&Rt.push(te),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),G)for(let re=0;re<r.length;re++){t.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,se.__webglColorRenderbuffer[re]);const m=i.get(r[re]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,m,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(d.depthBuffer&&d.storeMultisampledDepthBuffer===!1&&b){const r=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[r])}}}function $e(d){return Math.min(f.maxSamples,d.samples)}function ue(d){const r=i.get(d);return d.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&r.__useRenderToTexture!==!1}function it(d){const r=u.render.frame;O.get(d)!==r&&(O.set(d,r),d.update())}function Te(d,r){const L=d.colorSpace,Z=d.format,X=d.type;return d.isCompressedTexture===!0||d.isVideoTexture===!0||L!==gi&&L!==an&&(et.getTransfer(L)===Ke?(Z!==Wt||X!==It)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",L)),r}function Ce(d){return typeof HTMLImageElement<"u"&&d instanceof HTMLImageElement?(x.width=d.naturalWidth||d.width,x.height=d.naturalHeight||d.height):typeof VideoFrame<"u"&&d instanceof VideoFrame?(x.width=d.displayWidth,x.height=d.displayHeight):(x.width=d.width,x.height=d.height),x}this.allocateTextureUnit=De,this.resetTextureUnits=j,this.getTextureUnits=ie,this.setTextureUnits=Ae,this.setTexture2D=he,this.setTexture2DArray=Me,this.setTexture3D=Re,this.setTextureCube=me,this.rebindTextures=Tt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=ue,this.dispose=Q}function _d(e,n){function t(i,f=an){let o;const u=et.getTransfer(f);if(i===It)return e.UNSIGNED_BYTE;if(i===la)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ca)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ls)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===cs)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ds)return e.BYTE;if(i===ps)return e.SHORT;if(i===Fn)return e.UNSIGNED_SHORT;if(i===_a)return e.INT;if(i===nn)return e.UNSIGNED_INT;if(i===kt)return e.FLOAT;if(i===Gt)return e.HALF_FLOAT;if(i===hs)return e.ALPHA;if(i===ms)return e.RGB;if(i===Wt)return e.RGBA;if(i===Sn)return e.DEPTH_COMPONENT;if(i===Jt)return e.DEPTH_STENCIL;if(i===_s)return e.RED;if(i===ua)return e.RED_INTEGER;if(i===fn)return e.RG;if(i===fa)return e.RG_INTEGER;if(i===sa)return e.RGBA_INTEGER;if(i===$n||i===Zn||i===Qn||i===Jn)if(u===Ke)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===$n)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===$n)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zn)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qn)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jn)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zi||i===Ki||i===qi||i===Yi)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===zi)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ki)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qi)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yi)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$i||i===Zi||i===Qi||i===Ji||i===ji||i===ui||i===er)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(i===$i||i===Zi)return u===Ke?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Qi)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ji)return o.COMPRESSED_R11_EAC;if(i===ji)return o.COMPRESSED_SIGNED_R11_EAC;if(i===ui)return o.COMPRESSED_RG11_EAC;if(i===er)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===tr||i===nr||i===ir||i===rr||i===ar||i===or||i===sr||i===fr||i===ur||i===lr||i===cr||i===dr||i===pr||i===hr)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(i===tr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ir)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ar)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===or)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ur)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hr)return u===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mr||i===_r||i===gr)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(i===mr)return u===Ke?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_r)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Er||i===Mr||i===li||i===vr)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(i===Er)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Mr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===li)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===un?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const gd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ed=`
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

}`;class Md{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new ma(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Kt({vertexShader:gd,fragmentShader:Ed,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new da(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vd extends qo{constructor(n,t){super();const i=this;let f=null,o=1,u=null,p="local-floor",b=1,x=null,O=null,U=null,_=null,M=null,R=null;const F=typeof XRWebGLBinding<"u",c=new Md,l={},E=t.getContextAttributes();let I=null,v=null;const P=[],S=[],s=new vt;let h=null,q=null;const D=new qn;D.viewport=new Mt;const y=new qn;y.viewport=new Mt;const z=[D,y],$=new Yo;let A=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let he=P[W];return he===void 0&&(he=new Yn,P[W]=he),he.getTargetRaySpace()},this.getControllerGrip=function(W){let he=P[W];return he===void 0&&(he=new Yn,P[W]=he),he.getGripSpace()},this.getHand=function(W){let he=P[W];return he===void 0&&(he=new Yn,P[W]=he),he.getHandSpace()};function Y(W){const he=S.indexOf(W.inputSource);if(he===-1)return;const Me=P[he];Me!==void 0&&(Me.update(W.inputSource,W.frame,x||u),Me.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){f.removeEventListener("select",Y),f.removeEventListener("selectstart",Y),f.removeEventListener("selectend",Y),f.removeEventListener("squeeze",Y),f.removeEventListener("squeezestart",Y),f.removeEventListener("squeezeend",Y),f.removeEventListener("end",V),f.removeEventListener("inputsourceschange",le);for(let W=0;W<P.length;W++){const he=S[W];he!==null&&(S[W]=null,P[W].disconnect(he))}A=null,Q=null,c.reset();for(const W in l)delete l[W];if(n.setRenderTarget(I),M=null,_=null,U=null,f=null,v=null,De.stop(),i.isPresenting=!1,n.setPixelRatio(h),n.setSize(s.width,s.height,!1),q!==null){const W=q.camera;W.fov=q.fov,W.zoom=q.zoom,W.updateProjectionMatrix(),q=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){o=W,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){p=W,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return x||u},this.setReferenceSpace=function(W){x=W},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return U===null&&F&&(U=new XRWebGLBinding(f,t)),U},this.getFrame=function(){return R},this.getSession=function(){return f},this.setSession=async function(W){if(f=W,f!==null){if(I=n.getRenderTarget(),f.addEventListener("select",Y),f.addEventListener("selectstart",Y),f.addEventListener("selectend",Y),f.addEventListener("squeeze",Y),f.addEventListener("squeezestart",Y),f.addEventListener("squeezeend",Y),f.addEventListener("end",V),f.addEventListener("inputsourceschange",le),E.xrCompatible!==!0&&await t.makeXRCompatible(),h=n.getPixelRatio(),n.getSize(s),F&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Re=null,me=null;E.depth&&(me=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=E.stencil?Jt:Sn,Re=E.stencil?un:nn);const Ie={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:o};U=this.getBinding(),_=U.createProjectionLayer(Ie),f.updateRenderState({layers:[_]}),n.setPixelRatio(1),n.setSize(_.textureWidth,_.textureHeight,!1),v=new Dt(_.textureWidth,_.textureHeight,{format:Wt,type:It,depthTexture:new vn(_.textureWidth,_.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:E.stencil,colorSpace:n.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const Me={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:o};M=new XRWebGLLayer(f,t,Me),f.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),v=new Dt(M.framebufferWidth,M.framebufferHeight,{format:Wt,type:It,colorSpace:n.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(b),x=null,u=await f.requestReferenceSpace(p),De.setContext(f),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(f!==null)return f.environmentBlendMode},this.getDepthTexture=function(){return c.getDepthTexture()};function le(W){for(let he=0;he<W.removed.length;he++){const Me=W.removed[he],Re=S.indexOf(Me);Re>=0&&(S[Re]=null,P[Re].disconnect(Me))}for(let he=0;he<W.added.length;he++){const Me=W.added[he];let Re=S.indexOf(Me);if(Re===-1){for(let Ie=0;Ie<P.length;Ie++)if(Ie>=S.length){S.push(Me),Re=Ie;break}else if(S[Ie]===null){S[Ie]=Me,Re=Ie;break}if(Re===-1)break}const me=P[Re];me&&me.connect(Me)}}function K(W,he){he===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(he.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(f===null)return;let he=W.near,Me=W.far;c.texture!==null&&(c.depthNear>0&&(he=c.depthNear),c.depthFar>0&&(Me=c.depthFar)),$.near=y.near=D.near=he,$.far=y.far=D.far=Me,(A!==$.near||Q!==$.far)&&(f.updateRenderState({depthNear:$.near,depthFar:$.far}),A=$.near,Q=$.far),$.layers.mask=W.layers.mask|6,D.layers.mask=$.layers.mask&-5,y.layers.mask=$.layers.mask&-3;const Re=W.parent,me=$.cameras;K($,Re);for(let Ie=0;Ie<me.length;Ie++)K(me[Ie],Re);$.projectionMatrix.copy(D.projectionMatrix),$.projectionMatrixInverse.copy(D.projectionMatrixInverse),q===null&&W.isPerspectiveCamera&&(q={camera:W,fov:W.fov,zoom:W.zoom}),j(W,$,Re)};function j(W,he,Me){Me===null?W.matrix.copy(he.matrixWorld):(W.matrix.copy(Me.matrixWorld),W.matrix.invert(),W.matrix.multiply(he.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(he.projectionMatrix),W.projectionMatrixInverse.copy(he.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=$o*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(_===null&&M===null))return b},this.setFoveation=function(W){b=W,_!==null&&(_.fixedFoveation=W),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=W)},this.hasDepthSensing=function(){return c.texture!==null},this.getDepthSensingMesh=function(){return c.getMesh($)},this.getCameraTexture=function(W){return l[W]};let ie=null;function Ae(W,he){if(O=he.getViewerPose(x||u),R=he,O!==null){const Me=O.views;M!==null&&(n.setRenderTargetFramebuffer(v,M.framebuffer),n.setRenderTarget(v));let Re=!1;Me.length!==$.cameras.length&&($.cameras.length=0,Re=!0);for(let be=0;be<Me.length;be++){const qe=Me[be];let We=null;if(M!==null)We=M.getViewport(qe);else{const lt=U.getViewSubImage(_,qe);We=lt.viewport,be===0&&(n.setRenderTargetTextures(v,lt.colorTexture,lt.depthStencilTexture),n.setRenderTarget(v))}let Ne=z[be];Ne===void 0&&(Ne=new qn,Ne.layers.enable(be),Ne.viewport=new Mt,z[be]=Ne),Ne.matrix.fromArray(qe.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(qe.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(We.x,We.y,We.width,We.height),be===0&&($.matrix.copy(Ne.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Re===!0&&$.cameras.push(Ne)}const me=f.enabledFeatures;if(me&&me.includes("depth-sensing")&&f.depthUsage=="gpu-optimized"&&F){U=i.getBinding();const be=U.getDepthInformation(Me[0]);be&&be.isValid&&be.texture&&c.init(be,f.renderState)}if(me&&me.includes("camera-access")&&F){n.state.unbindTexture(),U=i.getBinding();for(let be=0;be<Me.length;be++){const qe=Me[be].camera;if(qe){let We=l[qe];We||(We=new ma,l[qe]=We);const Ne=U.getCameraImage(qe);We.sourceTexture=Ne}}}}for(let Me=0;Me<P.length;Me++){const Re=S[Me],me=P[Me];Re!==null&&me!==void 0&&me.update(Re,he,x||u)}ie&&ie(W,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),R=null}const De=new ba;De.setAnimationLoop(Ae),this.setAnimationLoop=function(W){ie=W},this.dispose=function(){}}}const Sd=new sn,Fa=new Oe;Fa.set(-1,0,0,0,1,0,0,0,1);function xd(e,n){function t(c,l){c.matrixAutoUpdate===!0&&c.updateMatrix(),l.value.copy(c.matrix)}function i(c,l){l.color.getRGB(c.fogColor.value,pa(e)),l.isFog?(c.fogNear.value=l.near,c.fogFar.value=l.far):l.isFogExp2&&(c.fogDensity.value=l.density)}function f(c,l,E,I,v){l.isNodeMaterial?l.uniformsNeedUpdate=!1:l.isMeshBasicMaterial?o(c,l):l.isMeshLambertMaterial?(o(c,l),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(o(c,l),U(c,l)):l.isMeshPhongMaterial?(o(c,l),O(c,l),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(o(c,l),_(c,l),l.isMeshPhysicalMaterial&&M(c,l,v)):l.isMeshMatcapMaterial?(o(c,l),R(c,l)):l.isMeshDepthMaterial?o(c,l):l.isMeshDistanceMaterial?(o(c,l),F(c,l)):l.isMeshNormalMaterial?o(c,l):l.isLineBasicMaterial?(u(c,l),l.isLineDashedMaterial&&p(c,l)):l.isPointsMaterial?b(c,l,E,I):l.isSpriteMaterial?x(c,l):l.isShadowMaterial?(c.color.value.copy(l.color),c.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function o(c,l){c.opacity.value=l.opacity,l.color&&c.diffuse.value.copy(l.color),l.emissive&&c.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(c.map.value=l.map,t(l.map,c.mapTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.bumpMap&&(c.bumpMap.value=l.bumpMap,t(l.bumpMap,c.bumpMapTransform),c.bumpScale.value=l.bumpScale,l.side===St&&(c.bumpScale.value*=-1)),l.normalMap&&(c.normalMap.value=l.normalMap,t(l.normalMap,c.normalMapTransform),c.normalScale.value.copy(l.normalScale),l.side===St&&c.normalScale.value.negate()),l.displacementMap&&(c.displacementMap.value=l.displacementMap,t(l.displacementMap,c.displacementMapTransform),c.displacementScale.value=l.displacementScale,c.displacementBias.value=l.displacementBias),l.emissiveMap&&(c.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,c.emissiveMapTransform)),l.specularMap&&(c.specularMap.value=l.specularMap,t(l.specularMap,c.specularMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest);const E=n.get(l),I=E.envMap,v=E.envMapRotation;I&&(c.envMap.value=I,c.envMapRotation.value.setFromMatrix4(Sd.makeRotationFromEuler(v)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&c.envMapRotation.value.premultiply(Fa),c.reflectivity.value=l.reflectivity,c.ior.value=l.ior,c.refractionRatio.value=l.refractionRatio),l.lightMap&&(c.lightMap.value=l.lightMap,c.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,c.lightMapTransform)),l.aoMap&&(c.aoMap.value=l.aoMap,c.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,c.aoMapTransform))}function u(c,l){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,l.map&&(c.map.value=l.map,t(l.map,c.mapTransform))}function p(c,l){c.dashSize.value=l.dashSize,c.totalSize.value=l.dashSize+l.gapSize,c.scale.value=l.scale}function b(c,l,E,I){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,c.size.value=l.size*E,c.scale.value=I*.5,l.map&&(c.map.value=l.map,t(l.map,c.uvTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest)}function x(c,l){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,c.rotation.value=l.rotation,l.map&&(c.map.value=l.map,t(l.map,c.mapTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest)}function O(c,l){c.specular.value.copy(l.specular),c.shininess.value=Math.max(l.shininess,1e-4)}function U(c,l){l.gradientMap&&(c.gradientMap.value=l.gradientMap)}function _(c,l){c.metalness.value=l.metalness,l.metalnessMap&&(c.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,c.metalnessMapTransform)),c.roughness.value=l.roughness,l.roughnessMap&&(c.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,c.roughnessMapTransform)),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)}function M(c,l,E){c.ior.value=l.ior,l.diffuseRoughness>0&&(c.diffuseRoughness.value=l.diffuseRoughness,l.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=l.diffuseRoughnessMap,t(l.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),l.sheen>0&&(c.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),c.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(c.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,c.sheenColorMapTransform)),l.sheenRoughnessMap&&(c.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,c.sheenRoughnessMapTransform))),l.clearcoat>0&&(c.clearcoat.value=l.clearcoat,c.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(c.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,c.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(c.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===St&&c.clearcoatNormalScale.value.negate())),l.dispersion>0&&(c.dispersion.value=l.dispersion),l.retroreflectivity>0&&(c.retroreflectivity.value=l.retroreflectivity),l.iridescence>0&&(c.iridescence.value=l.iridescence,c.iridescenceIOR.value=l.iridescenceIOR,c.iridescenceThicknessMinimum.value=l.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=l.iridescenceThicknessMaximum,l.iridescenceMap&&(c.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,c.iridescenceMapTransform)),l.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),l.transmission>0&&(c.transmission.value=l.transmission,c.transmissionSamplerMap.value=E.texture,c.transmissionSamplerSize.value.set(E.width,E.height),l.transmissionMap&&(c.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,c.transmissionMapTransform)),c.thickness.value=l.thickness,l.thicknessMap&&(c.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=l.attenuationDistance,c.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(c.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(c.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=l.specularIntensity,c.specularColor.value.copy(l.specularColor),l.specularColorMap&&(c.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,c.specularColorMapTransform)),l.specularIntensityMap&&(c.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,c.specularIntensityMapTransform))}function R(c,l){l.matcap&&(c.matcap.value=l.matcap)}function F(c,l){const E=n.get(l).light;c.referencePosition.value.setFromMatrixPosition(E.matrixWorld),c.nearDistance.value=E.shadow.camera.near,c.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:f}}function Td(e,n,t,i){let f={},o={};function u(E,I){const v=I.program;i.uniformBlockBinding(E,v,f[E.id])}function p(E,I){let v=f[E.id];v===void 0&&(R(E),v=b(E),f[E.id]=v,E.addEventListener("dispose",c));const P=I.program;i.updateUBOMapping(E,P);const S=n.render.frame;o[E.id]!==S&&(x(E),o[E.id]=S)}function b(E){const I=e.createBuffer(),v=E.__size,P=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,I),e.bufferData(e.UNIFORM_BUFFER,v,P),e.bindBuffer(e.UNIFORM_BUFFER,null),I}function x(E){const I=f[E.id],v=E.uniforms,P=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,I);for(let S=0,s=v.length;S<s;S++){const h=v[S];if(Array.isArray(h))for(let q=0,D=h.length;q<D;q++)O(h[q],S,q,P);else O(h,S,0,P)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function O(E,I,v,P){if(_(E,I,v,P)===!0){const S=E.__offset,s=E.value;if(Array.isArray(s)){let h=0;for(let q=0;q<s.length;q++){const D=s[q],y=F(D,!0);U(D,E.__data,h),h+=y.storage/Float32Array.BYTES_PER_ELEMENT}}else U(s,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,S,E.__data)}}function U(E,I,v){typeof E=="number"||typeof E=="boolean"?I[v]=E:E.isMatrix3?(I[v]=E.elements[0],I[v+1]=E.elements[1],I[v+2]=E.elements[2],I[v+3]=0,I[v+4]=E.elements[3],I[v+5]=E.elements[4],I[v+6]=E.elements[5],I[v+7]=0,I[v+8]=E.elements[6],I[v+9]=E.elements[7],I[v+10]=E.elements[8],I[v+11]=0):ArrayBuffer.isView(E)?I.set(E.subarray(0,I.length-v),v):E.toArray(I,v)}function _(E,I,v,P){const S=E.value,s=I+"_"+v;if(Array.isArray(S)){P[s]===void 0&&(P[s]=[]);const h=P[s];let q=!1;for(let D=0;D<S.length;D++)M(S[D],h,D)===!0&&(q=!0);return q}return M(S,P,s)}function M(E,I,v){if(I[v]===void 0)return typeof E=="number"||typeof E=="boolean"?I[v]=E:ArrayBuffer.isView(E)?I[v]=E.slice():I[v]=E.clone(),!0;{const P=I[v];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return I[v]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(P.equals(E)===!1)return P.copy(E),!0}}return!1}function R(E){const I=E.uniforms;let v=0;const P=16;for(let s=0,h=I.length;s<h;s++){const q=Array.isArray(I[s])?I[s]:[I[s]];for(let D=0,y=q.length;D<y;D++){const z=q[D],$=Array.isArray(z.value)?z.value:[z.value],A=Array.isArray(I[s])||Array.isArray(z.value);let Q=v;for(let V=0,le=$.length;V<le;V++){const K=$[V],j=F(K,A),ie=v%P,Ae=ie%j.boundary,De=ie+Ae;v+=Ae,De!==0&&P-De<j.storage&&(v+=P-De),V===0&&(Q=v),v+=j.storage}const Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((v-Q)/Float32Array.BYTES_PER_ELEMENT),z.__offset=Q}}const S=v%P;return S>0&&(v+=P-S),E.__size=v,E.__cache={},this}function F(E,I){const v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=16,v.storage=48):E.isMatrix4?(v.boundary=16,v.storage=64):E.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(v.boundary=16,v.storage=E.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",E),I===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function c(E){const I=E.target;I.removeEventListener("dispose",c),e.deleteBuffer(f[I.id]),delete f[I.id],delete o[I.id]}function l(){for(const E in f)e.deleteBuffer(f[E]);f={},o={}}return{bind:u,update:p,dispose:l}}const Ad=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Lt=null;function Rd(){return Lt===null&&(Lt=new Zo(Ad,16,16,fn,Gt),Lt.name="DFG_LUT",Lt.minFilter=Pt,Lt.magFilter=Pt,Lt.wrapS=oi,Lt.wrapT=oi,Lt.generateMipmaps=!1,Lt.needsUpdate=!0),Lt}class bd{constructor(n={}){const{canvas:t=uo(),context:i=null,depth:f=!0,stencil:o=!1,alpha:u=!1,antialias:p=!1,premultipliedAlpha:b=!0,preserveDrawingBuffer:x=!1,powerPreference:O="default",failIfMajorPerformanceCaveat:U=!1,reversedDepthBuffer:_=!1,outputBufferType:M=It}=n;this.isWebGLRenderer=!0;let R;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=i.getContextAttributes().alpha}else R=u;const F=M,c=new Set([sa,fa,ua]),l=new Set([It,nn,Fn,un,la,ca]),E=new Uint32Array(4),I=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]};let P=null,S=null;const s=[],h=[];let q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let y=!1,z=null,$=null,A=null,Q=null;this._outputColorSpace=lo;let Y=0,V=0,le=null,K=-1,j=null;const ie=new Mt,Ae=new Mt;let De=null;const W=new Qe(0);let he=0,Me=t.width,Re=t.height,me=1,Ie=null,mt=null;const be=new Mt(0,0,Me,Re),qe=new Mt(0,0,Me,Re);let We=!1;const Ne=new ta,lt=new po;let nt=!1,_t=!1;const Je=new sn,Ut=new ke,st=new Mt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function At(){return le===null?me:1}let T=i;function Rt(a,g){return t.getContext(a,g)}let Ye,$e,ue,it,Te,Ce,d,r,L,Z,X,te,se,G,H,re,m,k,B,ae,ee,ne,Se;try{const a={alpha:!0,depth:f,stencil:o,antialias:p,premultipliedAlpha:b,preserveDrawingBuffer:x,powerPreference:O,failIfMajorPerformanceCaveat:U};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${co}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ce,!1),T===null){const g="webgl2";if(T=Rt(g,a),T===null)throw Rt(g)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(a){throw t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ze("WebGLRenderer: "+a.message),a}function Le(){Ye=new Ul(T),Ye.init(),ee=new _d(T,Ye),$e=new El(T,Ye,n,ee),ue=new hd(T,Ye),$e.reversedDepthBuffer&&_&&ue.buffers.depth.setReversed(!0),$=T.createFramebuffer(),A=T.createFramebuffer(),Q=T.createFramebuffer(),it=new Il(T),Te=new ed,Ce=new md(T,Ye,ue,Te,$e,ee,it),d=new Pl(D),r=new Ds(T),ne=new _l(T,r),L=new Ll(T,r,it,ne),Z=new Nl(T,L,r,ne,it),k=new Dl(T,$e,Ce),H=new Ml(Te),X=new jc(D,d,Ye,$e,ne,H),te=new xd(D,Te),se=new nd,G=new fd(Ye),m=new ml(D,d,ue,Z,R,b),re=new pd(D,Z,$e),Se=new Td(T,it,$e,ue),B=new gl(T,Ye,it),ae=new wl(T,Ye,it),it.programs=X.programs,D.capabilities=$e,D.extensions=Ye,D.properties=Te,D.renderLists=se,D.shadowMap=re,D.state=ue,D.info=it}F!==It&&(q=new Fl(F,t.width,t.height,p,f,o));const J=new vd(D,T);this.xr=J,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const a=Ye.get("WEBGL_lose_context");a&&a.loseContext()},this.forceContextRestore=function(){const a=Ye.get("WEBGL_lose_context");a&&a.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(a){a!==void 0&&(me=a,this.setSize(Me,Re,!1))},this.getSize=function(a){return a.set(Me,Re)},this.setSize=function(a,g,N=!0){if(J.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=a,Re=g,t.width=Math.floor(a*me),t.height=Math.floor(g*me),N===!0&&(t.style.width=a+"px",t.style.height=g+"px"),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,a,g)},this.getDrawingBufferSize=function(a){return a.set(Me*me,Re*me).floor()},this.setDrawingBufferSize=function(a,g,N){Me=a,Re=g,me=N,t.width=Math.floor(a*N),t.height=Math.floor(g*N),this.setViewport(0,0,a,g)},this.setEffects=function(a){if(F===It){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(a){for(let g=0;g<a.length;g++)if(a[g].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(a||[])},this.getCurrentViewport=function(a){return a.copy(ie)},this.getViewport=function(a){return a.copy(be)},this.setViewport=function(a,g,N,C){a.isVector4?be.set(a.x,a.y,a.z,a.w):be.set(a,g,N,C),ue.viewport(ie.copy(be).multiplyScalar(At()).round())},this.getScissor=function(a){return a.copy(qe)},this.setScissor=function(a,g,N,C){a.isVector4?qe.set(a.x,a.y,a.z,a.w):qe.set(a,g,N,C),ue.scissor(Ae.copy(qe).multiplyScalar(At()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(a){ue.setScissorTest(We=a)},this.setOpaqueSort=function(a){Ie=a},this.setTransparentSort=function(a){mt=a},this.getClearColor=function(a){return a.copy(m.getClearColor())},this.setClearColor=function(){m.setClearColor(...arguments)},this.getClearAlpha=function(){return m.getClearAlpha()},this.setClearAlpha=function(){m.setClearAlpha(...arguments)},this.clear=function(a=!0,g=!0,N=!0){let C=0;if(a){let w=!1;if(le!==null){const fe=le.texture.format;w=c.has(fe)}if(w){const fe=le.texture.type,_e=l.has(fe),oe=m.getClearColor(),pe=m.getClearAlpha(),ve=oe.r,Pe=oe.g,ye=oe.b;_e?(E[0]=ve,E[1]=Pe,E[2]=ye,E[3]=pe,T.clearBufferuiv(T.COLOR,0,E)):(I[0]=ve,I[1]=Pe,I[2]=ye,I[3]=pe,T.clearBufferiv(T.COLOR,0,I))}else C|=T.COLOR_BUFFER_BIT}g&&(C|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),N&&(C|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&T.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(a){a.setRenderer(this),z=a},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),m.dispose(),se.dispose(),G.dispose(),Ce.dispose(),Te.dispose(),d.dispose(),Z.dispose(),L.dispose(),ne.dispose(),Se.dispose(),X.dispose(),J.dispose(),J.removeEventListener("sessionstart",bi),J.removeEventListener("sessionend",Ci),qt.stop()};function xe(a){a.preventDefault(),Fi("WebGLRenderer: Context Lost."),y=!0}function Ue(){Fi("WebGLRenderer: Context Restored."),y=!1;const a=it.autoReset,g=re.enabled,N=re.autoUpdate,C=re.needsUpdate,w=re.type;Le(),it.autoReset=a,re.enabled=g,re.autoUpdate=N,re.needsUpdate=C,re.type=w}function ce(a){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",a.statusMessage)}function He(a){const g=a.target;g.removeEventListener("dispose",He),ft(g)}function ft(a){Ht(a),Te.remove(a)}function Ht(a){const g=Te.get(a).programs;g!==void 0&&(g.forEach(function(N){X.releaseProgram(N)}),a.isShaderMaterial&&X.releaseShaderCache(a))}this.renderBufferDirect=function(a,g,N,C,w,fe){g===null&&(g=xt);const _e=w.isMesh&&w.matrixWorld.determinantAffine()<0,oe=oo(a,g,N,C,w);ue.setMaterial(C,_e);let pe=N.index,ve=1;if(C.wireframe===!0){if(pe=L.getWireframeAttribute(N),pe===void 0)return;ve=2}const Pe=N.drawRange,ye=N.attributes.position;let ge=Pe.start*ve,Fe=(Pe.start+Pe.count)*ve;fe!==null&&(ge=Math.max(ge,fe.start*ve),Fe=Math.min(Fe,(fe.start+fe.count)*ve)),pe!==null?(ge=Math.max(ge,0),Fe=Math.min(Fe,pe.count)):ye!=null&&(ge=Math.max(ge,0),Fe=Math.min(Fe,ye.count));const tt=Fe-ge;if(tt<0||tt===1/0)return;ne.setup(w,C,oe,N,pe);let ze,Xe=B;if(pe!==null&&(ze=r.get(pe),Xe=ae,Xe.setIndex(ze)),w.isMesh)C.wireframe===!0?(ue.setLineWidth(C.wireframeLinewidth*At()),Xe.setMode(T.LINES)):Xe.setMode(T.TRIANGLES);else if(w.isLine){let dt=C.linewidth;dt===void 0&&(dt=1),ue.setLineWidth(dt*At()),w.isLineSegments?Xe.setMode(T.LINES):w.isLineLoop?Xe.setMode(T.LINE_LOOP):Xe.setMode(T.LINE_STRIP)}else w.isPoints?Xe.setMode(T.POINTS):w.isSprite&&Xe.setMode(T.TRIANGLES);if(w.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Xe.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{const dt=w._multiDrawStarts,Ee=w._multiDrawCounts,ht=w._multiDrawCount,Ge=pe?r.get(pe).bytesPerElement:1,Yt=Te.get(C).currentProgram.getUniforms();for(let pt=0;pt<ht;pt++)Yt.setValue(T,"_gl_DrawID",pt),Xe.render(dt[pt]/Ge,Ee[pt])}else if(w.isInstancedMesh)Xe.renderInstances(ge,tt,w.count);else if(N.isInstancedBufferGeometry){const dt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Ee=Math.min(N.instanceCount,dt);Xe.renderInstances(ge,tt,Ee)}else Xe.render(ge,tt)};function Ri(a,g,N,C){z!==null&&a.isNodeMaterial&&z.setObject(C,a),nt===!0&&H.setState(a,N,!1),a.transparent===!0&&a.side===Ft&&a.forceSinglePass===!1?(a.side=St,a.needsUpdate=!0,cn(a,g,C),a.side=Mn,a.needsUpdate=!0,cn(a,g,C),a.side=Ft):cn(a,g,C)}this.compile=function(a,g,N=null){N===null&&(N=a),z!==null&&z.renderStart(a,g,N),S=G.get(N),S.init(g),h.push(S),N.traverseVisible(function(w){w.isLight&&w.layers.test(g.layers)&&(S.pushLight(w),w.castShadow&&S.pushShadow(w))}),a!==N&&a.traverseVisible(function(w){w.isLight&&w.layers.test(g.layers)&&(S.pushLight(w),w.castShadow&&S.pushShadow(w))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),_t=this.localClippingEnabled,nt=H.init(this.clippingPlanes,_t),nt===!0&&H.setGlobalState(this.clippingPlanes,g),z!==null&&re.render(S.state.shadowsArray,N,g);const C=new Set;return a.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;const fe=w.material;if(fe)if(Array.isArray(fe))for(let _e=0;_e<fe.length;_e++){const oe=fe[_e];Ri(oe,N,g,w),C.add(oe)}else Ri(fe,N,g,w),C.add(fe)}),S=h.pop(),z!==null&&z.renderEnd(),C},this.compileAsync=function(a,g,N=null){const C=this.compile(a,g,N);return new Promise(w=>{function fe(){if(C.forEach(function(_e){const pe=Te.get(_e).currentProgram;(pe===void 0||pe.isReady())&&C.delete(_e)}),C.size===0){w(a);return}setTimeout(fe,10)}Ye.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Xn=null;function ro(a){Xn&&Xn(a)}function bi(){qt.stop()}function Ci(){qt.start()}const qt=new ba;qt.setAnimationLoop(ro),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(a){Xn=a,J.setAnimationLoop(a),a===null?qt.stop():qt.start()},J.addEventListener("sessionstart",bi),J.addEventListener("sessionend",Ci),this.render=function(a,g){if(g!==void 0&&g.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;z!==null&&z.renderStart(a,g);const N=J.enabled===!0&&J.isPresenting===!0,C=q!==null&&(le===null||N)&&q.begin(D,le);if(a.matrixWorldAutoUpdate===!0&&a.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(g),g=J.getCamera()),a.isScene===!0&&a.onBeforeRender(D,a,g,le),S=G.get(a,h.length),S.init(g),S.state.textureUnits=Ce.getTextureUnits(),h.push(S),Je.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),g.isArrayCamera?lt.setFromArrayCamera(g):Ne.setFromProjectionMatrix(Je,Oi,g.reversedDepth),_t=this.localClippingEnabled,nt=H.init(this.clippingPlanes,_t),P=se.get(a,s.length),P.init(),s.push(P),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){const _e=D.xr.getDepthSensingMesh();_e!==null&&zn(_e,g,-1/0,D.sortObjects)}zn(a,g,0,D.sortObjects),P.finish(),z!==null&&z.updateLights(S.state.lightsArray),D.sortObjects===!0&&P.sort(Ie,mt),Tt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Tt&&m.addToRenderList(P,a),this.info.autoReset===!0&&this.info.reset(),nt===!0&&H.beginShadows();const w=S.state.shadowsArray;if(re.render(w,a,g),nt===!0&&H.endShadows(),(C&&q.hasRenderPass())===!1){const _e=P.opaque,oe=P.transmissive;if(S.setupLights(),g.isArrayCamera){const pe=g.cameras;if(oe.length>0)for(let ve=0,Pe=pe.length;ve<Pe;ve++){const ye=pe[ve];Ui(_e,oe,a,ye)}Tt&&m.render(a);for(let ve=0,Pe=pe.length;ve<Pe;ve++){const ye=pe[ve];Pi(P,a,ye,ye.viewport)}}else oe.length>0&&Ui(_e,oe,a,g),Tt&&m.render(a),Pi(P,a,g)}le!==null&&V===0&&(Ce.updateMultisampleRenderTarget(le),Ce.updateRenderTargetMipmap(le)),C&&q.end(D),a.isScene===!0&&a.onAfterRender(D,a,g),ne.resetDefaultState(),K=-1,j=null,h.pop(),h.length>0?(S=h[h.length-1],Ce.setTextureUnits(S.state.textureUnits),nt===!0&&H.setGlobalState(D.clippingPlanes,S.state.camera)):S=null,s.pop(),s.length>0?P=s[s.length-1]:P=null,z!==null&&z.renderEnd()};function zn(a,g,N,C){if(a.visible===!1)return;if(a.layers.test(g.layers)){if(a.isGroup)N=a.renderOrder;else if(a.isLOD)a.autoUpdate===!0&&a.update(g);else if(a.isLight)S.pushLight(a),a.castShadow&&S.pushShadow(a);else if(a.isSprite){const _e=g.isArrayCamera?lt:Ne;if(!a.frustumCulled||a.intersectsFrustum(_e)){C&&st.setFromMatrixPosition(a.matrixWorld).applyMatrix4(Je);const oe=Z.update(a),pe=a.material;pe.visible&&P.push(a,oe,pe,N,st.z,null,g)}}else if(a.isMesh||a.isLine||a.isPoints){const _e=g.isArrayCamera?lt:Ne;if(!a.frustumCulled||a.intersectsFrustum(_e)){const oe=Z.update(a),pe=a.material;if(C&&(a.boundingSphere!==void 0?(a.boundingSphere===null&&a.computeBoundingSphere(),st.copy(a.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),st.copy(oe.boundingSphere.center)),st.applyMatrix4(a.matrixWorld).applyMatrix4(Je)),Array.isArray(pe)){const ve=oe.groups;for(let Pe=0,ye=ve.length;Pe<ye;Pe++){const ge=ve[Pe],Fe=pe[ge.materialIndex];Fe&&Fe.visible&&P.push(a,oe,Fe,N,st.z,ge,g)}}else pe.visible&&P.push(a,oe,pe,N,st.z,null,g)}}}const fe=a.children;for(let _e=0,oe=fe.length;_e<oe;_e++)zn(fe[_e],g,N,C)}function Pi(a,g,N,C){const{opaque:w,transmissive:fe,transparent:_e}=a;S.setupLightsView(N),nt===!0&&H.setGlobalState(D.clippingPlanes,N),C&&ue.viewport(ie.copy(C)),w.length>0&&bn(w,g,N),fe.length>0&&bn(fe,g,N),_e.length>0&&bn(_e,g,N),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Ui(a,g,N,C){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[C.id]===void 0){const ge=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[C.id]=new Dt(1,1,{generateMipmaps:!0,type:ge?Gt:It,minFilter:Zt,samples:Math.max(4,$e.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}const fe=S.state.transmissionRenderTarget[C.id],_e=C.viewport||ie;fe.setSize(_e.z*D.transmissionResolutionScale,_e.w*D.transmissionResolutionScale);const oe=D.getRenderTarget(),pe=D.getActiveCubeFace(),ve=D.getActiveMipmapLevel();D.setRenderTarget(fe),D.getClearColor(W),he=D.getClearAlpha(),he<1&&D.setClearColor(16777215,.5),D.clear(),Tt&&m.render(N);const Pe=D.toneMapping;D.toneMapping=Bt;const ye=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),S.setupLightsView(C),nt===!0&&H.setGlobalState(D.clippingPlanes,C),bn(a,N,C),Ce.updateMultisampleRenderTarget(fe),Ce.updateRenderTargetMipmap(fe),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Fe=0,tt=g.length;Fe<tt;Fe++){const ze=g[Fe],{object:Xe,geometry:dt,material:Ee,group:ht}=ze;if(Ee.side===Ft&&Xe.layers.test(C.layers)){const Ge=Ee.side;Ee.side=St,Ee.needsUpdate=!0,Li(Xe,N,C,dt,Ee,ht),Ee.side=Ge,Ee.needsUpdate=!0,ge=!0}}ge===!0&&(Ce.updateMultisampleRenderTarget(fe),Ce.updateRenderTargetMipmap(fe))}D.setRenderTarget(oe,pe,ve),D.setClearColor(W,he),ye!==void 0&&(C.viewport=ye),D.toneMapping=Pe}function bn(a,g,N){const C=g.isScene===!0?g.overrideMaterial:null;for(let w=0,fe=a.length;w<fe;w++){const _e=a[w],{object:oe,geometry:pe,group:ve}=_e;let Pe=_e.material;Pe.allowOverride===!0&&C!==null&&(Pe=C),oe.layers.test(N.layers)&&Li(oe,g,N,pe,Pe,ve)}}function Li(a,g,N,C,w,fe){z!==null&&w.isNodeMaterial&&z.setObject(a,w),a.onBeforeRender(D,g,N,C,w,fe),a.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,a.matrixWorld),a.normalMatrix.getNormalMatrix(a.modelViewMatrix),w.onBeforeRender(D,g,N,C,a,fe),w.transparent===!0&&w.side===Ft&&w.forceSinglePass===!1?(w.side=St,w.needsUpdate=!0,D.renderBufferDirect(N,g,C,w,a,fe),w.side=Mn,w.needsUpdate=!0,D.renderBufferDirect(N,g,C,w,a,fe),w.side=Ft):D.renderBufferDirect(N,g,C,w,a,fe),a.onAfterRender(D,g,N,C,w,fe)}function wi(a){let g=0;for(const N of a)N.texture!==null&&g++;return g}function cn(a,g,N){g.isScene!==!0&&(g=xt);const C=Te.get(a),w=S.state.lights,fe=S.state.shadowsArray,_e=w.state.version,oe=X.getParameters(a,w.state,fe,g,N,S.state.lightProbeGridArray),pe=X.getProgramCacheKey(oe);let ve=C.programs;C.environment=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?g.environment:null,C.fog=g.fog;const Pe=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap;C.envMap=d.get(a.envMap||C.environment,Pe),C.envMapRotation=C.environment!==null&&a.envMap===null?g.environmentRotation:a.envMapRotation,ve===void 0&&(a.addEventListener("dispose",He),ve=new Map,C.programs=ve,C.programVariants=new Map);let ye=ve.get(pe);if(ye!==void 0){if(C.currentProgram===ye&&C.lightsStateVersion===_e)return Di(a,oe),ye}else oe.uniforms=X.getUniforms(a),z!==null&&a.isNodeMaterial&&z.build(a,N,oe),a.onBeforeCompile(oe,D),ye=X.acquireProgram(oe,pe),ve.set(pe,ye),C.uniforms=oe.uniforms;const ge=C.uniforms;return(!a.isShaderMaterial&&!a.isRawShaderMaterial||a.clipping===!0)&&(ge.clippingPlanes=H.uniform),Di(a,oe),C.needsLights=fo(a),C.lightsStateVersion=_e,C.needsLights&&(ge.ambientLightColor.value=w.state.ambient,ge.lightProbe.value=w.state.probe,ge.sunLights.value=w.state.sun,ge.sunLightShadows.value=w.state.sunShadow,ge.directionalLights.value=w.state.directional,ge.directionalLightShadows.value=w.state.directionalShadow,ge.spotLights.value=w.state.spot,ge.spotLightShadows.value=w.state.spotShadow,ge.rectAreaLights.value=w.state.rectArea,ge.ltc_1.value=w.state.rectAreaLTC1,ge.ltc_2.value=w.state.rectAreaLTC2,ge.pointLights.value=w.state.point,ge.pointLightShadows.value=w.state.pointShadow,ge.hemisphereLights.value=w.state.hemi,ge.sunShadowMatrix.value=w.state.sunShadowMatrix,ge.sunShadowCascade.value=w.state.sunShadowCascade,ge.directionalShadowMatrix.value=w.state.directionalShadowMatrix,ge.spotLightMatrix.value=w.state.spotLightMatrix,ge.spotLightMap.value=w.state.spotLightMap,ge.pointShadowMatrix.value=w.state.pointShadowMatrix),C.numLightProbeGrids=wi(S.state.lightProbeGridArray),C.currentProgram=ye,C.uniformsList=null,ye}function ao(a,g,N,C,w){const fe=Te.get(a),_e=fe.currentProgram.id+","+C+","+w;let oe=fe.programVariants.get(_e);return oe===void 0?(oe=cn(a,g,N),fe.programVariants.set(_e,oe)):(fe.currentProgram=oe,fe.uniformsList=null,fe.outputColorSpace=C,fe.toneMapping=w),oe}function Ii(a){if(a.uniformsList===null){const g=a.currentProgram.getUniforms();a.uniformsList=Nn.seqWithValue(g.seq,a.uniforms)}return a.uniformsList}function Di(a,g){const N=Te.get(a);N.outputColorSpace=g.outputColorSpace,N.batching=g.batching,N.batchingColor=g.batchingColor,N.instancing=g.instancing,N.instancingColor=g.instancingColor,N.instancingMorph=g.instancingMorph,N.skinning=g.skinning,N.morphTargets=g.morphTargets,N.morphNormals=g.morphNormals,N.morphColors=g.morphColors,N.morphTargetsCount=g.morphTargetsCount,N.numClippingPlanes=g.numClippingPlanes,N.numIntersection=g.numClipIntersection,N.vertexAlphas=g.vertexAlphas,N.vertexTangents=g.vertexTangents,N.toneMapping=g.toneMapping}function oo(a,g,N,C,w){g.isScene!==!0&&(g=xt),Ce.resetTextureUnits();const fe=g.fog,_e=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?g.environment:null,oe=le===null?D.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:et.workingColorSpace,pe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,ve=d.get(C.envMap||_e,pe),Pe=C.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,ye=!!N.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),ge=!!N.morphAttributes.position,Fe=!!N.morphAttributes.normal,tt=!!N.morphAttributes.color;let ze=Bt;C.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ze=D.toneMapping);const Xe=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,dt=Xe!==void 0?Xe.length:0,Ee=Te.get(C),ht=S.state.lights;if(nt===!0&&(_t===!0||a!==j)){const je=a===j&&C.id===K;H.setState(C,a,je)}let Ge=!1,Yt=!1;C.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==ht.state.version||w.isBatchedMesh&&Ee.batching===!1||!w.isBatchedMesh&&Ee.batching===!0||w.isBatchedMesh&&Ee.batchingColor===!0&&w._colorsTexture===null||w.isBatchedMesh&&Ee.batchingColor===!1&&w._colorsTexture!==null||w.isInstancedMesh&&Ee.instancing===!1||!w.isInstancedMesh&&Ee.instancing===!0||w.isSkinnedMesh&&Ee.skinning===!1||!w.isSkinnedMesh&&Ee.skinning===!0||w.isInstancedMesh&&Ee.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&Ee.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&Ee.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&Ee.instancingMorph===!1&&w.morphTexture!==null||Ee.envMap!==ve||C.fog===!0&&Ee.fog!==fe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==H.numPlanes||Ee.numIntersection!==H.numIntersection)||Ee.vertexAlphas!==Pe||Ee.vertexTangents!==ye||Ee.morphTargets!==ge||Ee.morphNormals!==Fe||Ee.morphColors!==tt||Ee.morphTargetsCount!==dt||Ee.numLightProbeGrids!==wi(S.state.lightProbeGridArray)?Ge=!0:(Ee.outputColorSpace!==oe||Ee.toneMapping!==ze)&&(Yt=!0):(Ge=!0,Ee.__version=C.version);let pt=Ee.currentProgram;(Ge===!0||Yt===!0)&&(pt=Yt===!0?ao(C,g,w,oe,ze):cn(C,g,w),z&&C.isNodeMaterial&&z.onUpdateProgram(C,pt,Ee));let Cn=!1,Vt=!1,$t=!1;const Be=pt.getUniforms(),ct=Ee.uniforms;if(ue.useProgram(pt.program)&&(Cn=!0,Vt=!0,$t=!0),C.id!==K&&(K=C.id,Vt=!0),Cn||j!==a){ue.buffers.depth.getReversed()&&a.reversedDepth!==!0&&(a._reversedDepth=!0,a.updateProjectionMatrix()),Be.setValue(T,"projectionMatrix",a.projectionMatrix),Be.setValue(T,"viewMatrix",a.matrixWorldInverse);const ut=Be.map.cameraPosition;ut!==void 0&&ut.setValue(T,Ut.setFromMatrixPosition(a.matrixWorld)),$e.logarithmicDepthBuffer&&Be.setValue(T,"logDepthBufFC",2/(Math.log(a.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&Be.setValue(T,"isOrthographic",a.isOrthographicCamera===!0),j!==a&&(j=a,Vt=!0,$t=!0)}if(Ee.needsLights&&(ht.state.sunShadowMap.length>0&&Be.setValue(T,"sunShadowMap",ht.state.sunShadowMap,Ce),ht.state.directionalShadowMap.length>0&&Be.setValue(T,"directionalShadowMap",ht.state.directionalShadowMap,Ce),ht.state.spotShadowMap.length>0&&Be.setValue(T,"spotShadowMap",ht.state.spotShadowMap,Ce),ht.state.pointShadowMap.length>0&&Be.setValue(T,"pointShadowMap",ht.state.pointShadowMap,Ce)),w.isSkinnedMesh){Be.setOptional(T,w,"bindMatrix"),Be.setOptional(T,w,"bindMatrixInverse");const je=w.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Be.setValue(T,"boneTexture",je.boneTexture,Ce))}w.isBatchedMesh&&(Be.setOptional(T,w,"batchingTexture"),Be.setValue(T,"batchingTexture",w._matricesTexture,Ce),Be.setOptional(T,w,"batchingIdTexture"),Be.setValue(T,"batchingIdTexture",w._indirectTexture,Ce),Be.setOptional(T,w,"batchingColorTexture"),w._colorsTexture!==null&&Be.setValue(T,"batchingColorTexture",w._colorsTexture,Ce));const Ct=N.morphAttributes;if((Ct.position!==void 0||Ct.normal!==void 0||Ct.color!==void 0)&&k.update(w,N,pt),(Vt||Ee.receiveShadow!==w.receiveShadow)&&(Ee.receiveShadow=w.receiveShadow,Be.setValue(T,"receiveShadow",w.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&g.environment!==null&&(ct.envMapIntensity.value=g.environmentIntensity),ct.dfgLUT!==void 0&&(ct.dfgLUT.value=Rd()),Vt){if(Be.setValue(T,"toneMappingExposure",D.toneMappingExposure),Ee.needsLights&&so(ct,$t),fe&&C.fog===!0&&te.refreshFogUniforms(ct,fe),te.refreshMaterialUniforms(ct,C,me,Re,S.state.transmissionRenderTarget[a.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const je=v;let ut=0;for(const yt of S.state.lightProbeGridArray)yt.texture!==null&&(je.textures[ut]=yt.texture,je.min[ut]=yt.boundingBox.min,je.max[ut]=yt.boundingBox.max,je.resolution[ut]=yt.resolution,ut++);for(const yt in je)je[yt].length=ut;ct.probesSH.value=je.textures,ct.probesMin.value=je.min,ct.probesMax.value=je.max,ct.probesResolution.value=je.resolution}Nn.upload(T,Ii(Ee),ct,Ce)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(Nn.upload(T,Ii(Ee),ct,Ce),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&Be.setValue(T,"center",w.center),Be.setValue(T,"modelViewMatrix",w.modelViewMatrix),Be.setValue(T,"normalMatrix",w.normalMatrix),Be.setValue(T,"modelMatrix",w.matrixWorld),C.uniformsGroups!==void 0){const je=C.uniformsGroups;for(let ut=0,yt=je.length;ut<yt;ut++){const yi=je[ut];Se.update(yi,pt),Se.bind(yi,pt)}}return pt}function so(a,g){a.ambientLightColor.needsUpdate=g,a.lightProbe.needsUpdate=g,a.sunLights.needsUpdate=g,a.sunLightShadows.needsUpdate=g,a.directionalLights.needsUpdate=g,a.directionalLightShadows.needsUpdate=g,a.pointLights.needsUpdate=g,a.pointLightShadows.needsUpdate=g,a.spotLights.needsUpdate=g,a.spotLightShadows.needsUpdate=g,a.rectAreaLights.needsUpdate=g,a.hemisphereLights.needsUpdate=g}function fo(a){return a.isMeshLambertMaterial||a.isMeshToonMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isShadowMaterial||a.isShaderMaterial&&a.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(a,g,N){const C=Te.get(a);C.__autoAllocateDepthBuffer=a.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),Te.get(a.texture).__webglTexture=g,Te.get(a.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:N,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(a,g){const N=Te.get(a);N.__webglFramebuffer=g,N.__useDefaultFramebuffer=g===void 0},this.setRenderTarget=function(a,g=0,N=0){le=a,Y=g,V=N;let C=null,w=!1,fe=!1;if(a){const oe=Te.get(a);if(oe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(T.FRAMEBUFFER,oe.__webglFramebuffer),ie.copy(a.viewport),Ae.copy(a.scissor),De=a.scissorTest,ue.viewport(ie),ue.scissor(Ae),ue.setScissorTest(De),K=-1;return}else if(oe.__webglFramebuffer===void 0)Ce.setupRenderTarget(a);else if(oe.__hasExternalTextures)Ce.rebindTextures(a,Te.get(a.texture).__webglTexture,Te.get(a.depthTexture).__webglTexture);else if(a.depthBuffer){const Pe=a.depthTexture;if(oe.__boundDepthTexture!==Pe){if(Pe!==null&&Te.has(Pe)&&(a.width!==Pe.image.width||a.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(a)}}const pe=a.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(fe=!0);const ve=Te.get(a).__webglFramebuffer;a.isWebGLCubeRenderTarget?(Array.isArray(ve[g])?C=ve[g][N]:C=ve[g],w=!0):a.samples>0&&Ce.useMultisampledRTT(a)===!1?C=Te.get(a).__webglMultisampledFramebuffer:Array.isArray(ve)?C=ve[N]:C=ve,ie.copy(a.viewport),Ae.copy(a.scissor),De=a.scissorTest}else ie.copy(be).multiplyScalar(me).floor(),Ae.copy(qe).multiplyScalar(me).floor(),De=We;if(N!==0&&(C=$),ue.bindFramebuffer(T.FRAMEBUFFER,C)&&ue.drawBuffers(a,C),ue.viewport(ie),ue.scissor(Ae),ue.setScissorTest(De),w){const oe=Te.get(a.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+g,oe.__webglTexture,N)}else if(fe){const oe=g;for(let pe=0;pe<a.textures.length;pe++){const ve=Te.get(a.textures[pe]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+pe,ve.__webglTexture,N,oe)}}else if(a!==null&&N!==0){const oe=Te.get(a.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,oe.__webglTexture,N)}K=-1};function Ni(a){const g=Te.get(a);return(g.__readFormat!==a.format||g.__readType!==a.type)&&(g.__readFormat=a.format,g.__readType=a.type,g.__formatReadable=$e.textureFormatReadable(a.format),g.__typeReadable=$e.textureTypeReadable(a.type)),g}this.readRenderTargetPixels=function(a,g,N,C,w,fe,_e,oe=0){if(!(a&&a.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Te.get(a).__webglFramebuffer;if(a.isWebGLCubeRenderTarget&&_e!==void 0&&(pe=pe[_e],Array.isArray(pe)&&(pe=pe[0])),pe){ue.bindFramebuffer(T.FRAMEBUFFER,pe);try{const ve=a.textures[oe],Pe=ve.format,ye=ve.type;a.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+oe);const ge=Ni(ve);if(ge.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}g>=0&&g<=a.width-C&&N>=0&&N<=a.height-w&&T.readPixels(g,N,C,w,ee.convert(Pe),ee.convert(ye),fe)}finally{const ve=le!==null?Te.get(le).__webglFramebuffer:null;ue.bindFramebuffer(T.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(a,g,N,C,w,fe,_e,oe=0){if(!(a&&a.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Te.get(a).__webglFramebuffer;if(a.isWebGLCubeRenderTarget&&_e!==void 0&&(pe=pe[_e],Array.isArray(pe)&&(pe=pe[0])),pe)if(g>=0&&g<=a.width-C&&N>=0&&N<=a.height-w){ue.bindFramebuffer(T.FRAMEBUFFER,pe);const ve=a.textures[oe],Pe=ve.format,ye=ve.type;a.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+oe);const ge=Ni(ve);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Fe=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Fe),T.bufferData(T.PIXEL_PACK_BUFFER,fe.byteLength,T.STREAM_READ),T.readPixels(g,N,C,w,ee.convert(Pe),ee.convert(ye),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null);const tt=le!==null?Te.get(le).__webglFramebuffer:null;ue.bindFramebuffer(T.FRAMEBUFFER,tt);const ze=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await ho(T,ze,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Fe),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,fe),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(Fe),T.deleteSync(ze),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(a,g=null,N=0){const C=Math.pow(2,-N),w=Math.floor(a.image.width*C),fe=Math.floor(a.image.height*C),_e=g!==null?g.x:0,oe=g!==null?g.y:0;Ce.setTexture2D(a,0),T.copyTexSubImage2D(T.TEXTURE_2D,N,0,0,_e,oe,w,fe),ue.unbindTexture()},this.copyTextureToTexture=function(a,g,N=null,C=null,w=0,fe=0){let _e,oe,pe,ve,Pe,ye,ge,Fe,tt;const ze=a.isCompressedTexture?a.mipmaps[fe]:a.image;if(N!==null)_e=N.max.x-N.min.x,oe=N.max.y-N.min.y,pe=N.isBox3?N.max.z-N.min.z:1,ve=N.min.x,Pe=N.min.y,ye=N.isBox3?N.min.z:0;else{const Be=Math.pow(2,-w);_e=Math.floor(ze.width*Be),oe=Math.floor(ze.height*Be),a.isDataArrayTexture?pe=ze.depth:a.isData3DTexture?pe=Math.floor(ze.depth*Be):pe=1,ve=0,Pe=0,ye=0}C!==null?(ge=C.x,Fe=C.y,tt=C.z):(ge=0,Fe=0,tt=0);const Xe=ee.convert(g.format),dt=ee.convert(g.type);let Ee;g.isData3DTexture?(Ce.setTexture3D(g,0),Ee=T.TEXTURE_3D):g.isDataArrayTexture||g.isCompressedArrayTexture?(Ce.setTexture2DArray(g,0),Ee=T.TEXTURE_2D_ARRAY):(Ce.setTexture2D(g,0),Ee=T.TEXTURE_2D),ue.activeTexture(T.TEXTURE0),ue.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,g.flipY),ue.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),ue.pixelStorei(T.UNPACK_ALIGNMENT,g.unpackAlignment);const ht=ue.getParameter(T.UNPACK_ROW_LENGTH),Ge=ue.getParameter(T.UNPACK_IMAGE_HEIGHT),Yt=ue.getParameter(T.UNPACK_SKIP_PIXELS),pt=ue.getParameter(T.UNPACK_SKIP_ROWS),Cn=ue.getParameter(T.UNPACK_SKIP_IMAGES);ue.pixelStorei(T.UNPACK_ROW_LENGTH,ze.width),ue.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ze.height),ue.pixelStorei(T.UNPACK_SKIP_PIXELS,ve),ue.pixelStorei(T.UNPACK_SKIP_ROWS,Pe),ue.pixelStorei(T.UNPACK_SKIP_IMAGES,ye);const Vt=a.isDataArrayTexture||a.isData3DTexture,$t=g.isDataArrayTexture||g.isData3DTexture;if(a.isDepthTexture){const Be=Te.get(a),ct=Te.get(g),Ct=Te.get(Be.__renderTarget),je=Te.get(ct.__renderTarget);ue.bindFramebuffer(T.READ_FRAMEBUFFER,Ct.__webglFramebuffer),ue.bindFramebuffer(T.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let ut=0;ut<pe;ut++)Vt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Te.get(a).__webglTexture,w,ye+ut),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Te.get(g).__webglTexture,fe,tt+ut)),T.blitFramebuffer(ve,Pe,ve+_e,Pe+oe,ge,Fe,ge+_e,Fe+oe,T.DEPTH_BUFFER_BIT,T.NEAREST);ue.bindFramebuffer(T.READ_FRAMEBUFFER,null),ue.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(w!==0||a.isRenderTargetTexture||Te.has(a)){const Be=Te.get(a),ct=Te.get(g);ue.bindFramebuffer(T.READ_FRAMEBUFFER,A),ue.bindFramebuffer(T.DRAW_FRAMEBUFFER,Q);for(let Ct=0;Ct<pe;Ct++)Vt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Be.__webglTexture,w,ye+Ct):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Be.__webglTexture,w),$t?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ct.__webglTexture,fe,tt+Ct):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,ct.__webglTexture,fe),w!==0?T.blitFramebuffer(ve,Pe,ve+_e,Pe+oe,ge,Fe,ge+_e,Fe+oe,T.COLOR_BUFFER_BIT,T.NEAREST):$t?T.copyTexSubImage3D(Ee,fe,ge,Fe,tt+Ct,ve,Pe,_e,oe):T.copyTexSubImage2D(Ee,fe,ge,Fe,ve,Pe,_e,oe);ue.bindFramebuffer(T.READ_FRAMEBUFFER,null),ue.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else $t?a.isDataTexture||a.isData3DTexture?T.texSubImage3D(Ee,fe,ge,Fe,tt,_e,oe,pe,Xe,dt,ze.data):g.isCompressedArrayTexture?T.compressedTexSubImage3D(Ee,fe,ge,Fe,tt,_e,oe,pe,Xe,ze.data):T.texSubImage3D(Ee,fe,ge,Fe,tt,_e,oe,pe,Xe,dt,ze):a.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,fe,ge,Fe,_e,oe,Xe,dt,ze.data):a.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,fe,ge,Fe,ze.width,ze.height,Xe,ze.data):T.texSubImage2D(T.TEXTURE_2D,fe,ge,Fe,_e,oe,Xe,dt,ze);ue.pixelStorei(T.UNPACK_ROW_LENGTH,ht),ue.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ge),ue.pixelStorei(T.UNPACK_SKIP_PIXELS,Yt),ue.pixelStorei(T.UNPACK_SKIP_ROWS,pt),ue.pixelStorei(T.UNPACK_SKIP_IMAGES,Cn),fe===0&&g.generateMipmaps===!0&&g.mipmapsAutoUpdate===!0&&T.generateMipmap(Ee),ue.unbindTexture()},this.initRenderTarget=function(a){Te.get(a).__webglFramebuffer===void 0&&Ce.setupRenderTarget(a)},this.initTexture=function(a){a.isCubeTexture?Ce.setTextureCube(a,0):a.isData3DTexture?Ce.setTexture3D(a,0):a.isDataArrayTexture||a.isCompressedArrayTexture?Ce.setTexture2DArray(a,0):Ce.setTexture2D(a,0),ue.unbindTexture()},this.resetState=function(){Y=0,V=0,le=null,ue.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(n),t.unpackColorSpace=et._getUnpackColorSpace()}}var Jr,jr;const Cd=((jr=(Jr=globalThis.matchMedia)==null?void 0:Jr.call(globalThis,"(pointer: coarse) and (hover: none)"))==null?void 0:jr.matches)===!0;function Oa(e=navigator,n=Cd){return Ba||n||e.hardwareConcurrency<=4||e.deviceMemory<=4}function Pd(e){return/SwiftShader|llvmpipe|Microsoft Basic Render|Intel.*(?:UHD|HD Graphics|Iris)|AMD Radeon\(TM\) Graphics/i.test(e)}let Ba=!1;function Ud(e){const n=e.getExtension("WEBGL_debug_renderer_info");Ba=!!n&&Pd(e.getParameter(n.UNMASKED_RENDERER_WEBGL))}var ea;const Jd=((ea=globalThis.navigator)==null?void 0:ea.vendor)==="Apple Computer, Inc.",Et=Math.PI/180,ii=2*Math.PI,Ga=e=>(e%ii+ii)%ii,Ha=Object.freeze({lat:60.1699,lon:24.9414}),Mi=e=>e/864e5-10957.5,Va=e=>(23.4393-3563e-10*e)*Et;function Ld(e,n=Ha.lon){return Ga((280.46061837+360.98564736629*Mi(e)+n)*Et)}function ka(e,n,t){const i=Math.cos(e)*Math.cos(n),f=Math.sin(e)*Math.cos(n),o=Math.sin(n);return{ascension:Ga(Math.atan2(f*Math.cos(t)-o*Math.sin(t),i)),declination:Math.asin(f*Math.sin(t)+o*Math.cos(t))}}function gn({ascension:e,declination:n},t,{lat:i,lon:f}=Ha){const o=Ld(t,f)-e,u=i*Et,p=Math.cos(n),b=Math.sin(n);return[-p*Math.sin(o),b*Math.sin(u)+p*Math.cos(u)*Math.cos(o),-(b*Math.cos(u)-p*Math.sin(u)*Math.cos(o))]}function Wa(e){const n=(357.529+.98560028*e)*Et;return(280.459+.98564736*e+1.915*Math.sin(n)+.02*Math.sin(2*n))*Et}function vi(e,n){const t=Mi(e);return gn(ka(Wa(t),0,Va(t)),e,n)}function wd(e,n){const t=Mi(e),i=(218.316+13.176396*t)*Et,f=(134.963+13.064993*t)*Et,o=(93.272+13.22935*t)*Et,u=(297.85+12.190749*t)*Et,p=(357.529+.98560028*t)*Et,b=i+Et*(6.289*Math.sin(f)+1.274*Math.sin(2*u-f)+.658*Math.sin(2*u)+.214*Math.sin(2*f)-.186*Math.sin(p)-.114*Math.sin(2*o)),x=Et*(5.128*Math.sin(o)+.281*Math.sin(f+o)+.278*Math.sin(f-o)+.173*Math.sin(2*u-o)),[O,U,_]=gn(ka(b,x,Va(t)),e,n),M=.0166*Math.hypot(O,_),R=Math.cos(Math.asin(U)-M)/Math.max(1e-6,Math.hypot(O,_)),F=Math.acos(Math.cos(b-Wa(t))*Math.cos(x));return{direction:[O*R,Math.sin(Math.asin(U)-M),_*R],illuminated:(1-Math.cos(F))/2}}function Si([,e]){const n=Math.asin(Math.max(-1,Math.min(1,e)))/Et;return n<-1?n:n+1.02/Math.tan((n+10.3/(n+5.11))*Et)/60}function Id(e,n){const t=Math.PI/2;return[...gn({ascension:0,declination:0},e,n),...gn({ascension:t,declination:0},e,n),...gn({ascension:0,declination:t},e,n)]}function jd(e,n,t,i=864e5){const f=b=>Si(vi(b,t))-n,u={};let p=f(e);for(let b=e+6e5;b<=e+i;b+=6e5){const x=f(b);if(p<0!=x<0){let O=b-6e5,U=b;for(;U-O>1e3;){const M=(O+U)/2;f(M)<0==p<0?O=M:U=M}const _=p<0?"rise":"set";u[_]??(u[_]=U)}p=x}return u}const di=864e5,En=(e,n,t)=>{const i=Math.min(1,Math.max(0,(t-e)/(n-e)));return i*i*(3-2*i)};function Dd(e){const n=new Date(e).getUTCFullYear(),t=(e-Date.UTC(n,0))/di,i=t>200?t-(Date.UTC(n+1,0)-Date.UTC(n,0))/di:t;return En(-30,28,i)*(1-En(84,108,i))}function Xa(e){const n=(e-Date.UTC(new Date(e).getUTCFullYear(),0))/di;return[En(124,148,n)*(1-En(272,306,n)),n>200?En(250,282,n):0]}const ri={value:1};let za=1,pi;function Ka(){const e=ri.value,n=Number.isFinite(pi)?Math.min(1,Math.max(0,pi/5)):0;return ri.value=za*(1-.7*n),Math.abs(ri.value-e)>.01}function qa(e){za=e?Dd(e):1,Ka()}function ep(e){return pi=e,Ka()}const wn=[{at:-12,away:[.105,.16,.265],glow:[.18,.175,.25],zenith:[.018,.035,.092],sun:[0,0,0],ambient:[.17,.24,.42],photo:0,veil:0},{at:-8.5,away:[.135,.205,.385],glow:[.52,.335,.33],zenith:[.036,.088,.255],sun:[0,0,0],ambient:[.23,.32,.54],photo:0,veil:0},{at:-5.5,away:[.25,.325,.53],glow:[.92,.57,.345],zenith:[.085,.18,.41],sun:[0,0,0],ambient:[.35,.445,.7],photo:0,veil:.04},{at:-3,away:[.37,.395,.585],glow:[.97,.57,.33],zenith:[.125,.235,.475],sun:[0,0,0],ambient:[.47,.545,.78],photo:0,veil:.15},{at:-.8,away:[.49,.46,.61],glow:[.98,.55,.3],zenith:[.18,.27,.49],sun:[.1,.035,.01],ambient:[.58,.63,.82],photo:0,veil:.42},{at:1.5,away:[.62,.58,.69],glow:[1,.66,.37],zenith:[.23,.335,.56],sun:[1.73,.96,.43],ambient:[.66,.71,.87],photo:0,veil:.85},{at:6,away:[.65,.745,.85],glow:[1,.85,.67],zenith:[.2,.41,.69],sun:[1.85,1.32,.78],ambient:[.79,.83,.95],photo:.3,veil:.45},{at:14,away:[.66,.76,.85],glow:[.95,.87,.74],zenith:[.21,.44,.7],sun:[1.35,1.13,.86],ambient:[.92,.94,.99],photo:.6,veil:.15},{at:32,away:[.64,.77,.87],glow:[.86,.88,.87],zenith:[.176,.451,.722],sun:[1,1,1],ambient:[1,1,1],photo:1,veil:0}],Nd=(e,n,t)=>Array.isArray(e)?e.map((i,f)=>i+(n[f]-i)*t):e+(n-e)*t,xi=(e,n,t)=>{const i=Math.min(1,Math.max(0,(t-e)/(n-e)));return i*i*(3-2*i)};function Ya(e){let n=1;for(;n<wn.length-1&&e>wn[n].at;)n++;const t=wn[n-1],i=wn[n],f=Math.min(1,Math.max(0,(e-t.at)/(i.at-t.at))),o={};for(const u of Object.keys(t))u!=="at"&&(o[u]=Nd(t[u],i[u],f));return o}const Ti=e=>xi(-11,-5.5,e),Ai=e=>1-xi(-5.5,-.4,e),yd=e=>1-xi(-13,-5,e),$a={value:!1},Za=[.72,1,.54],Fd=Math.hypot(...Za),Xt=Object.freeze(Za.map(e=>e/Fd)),Od="vec3(.53517,.743294,.401379)",hn=Ya(90),bt=e=>({value:new Float32Array(e)}),rt={dayMix:{value:0},lampMix:{value:1},sunRay:bt(Xt),sunSide:bt([.8,.6]),sunLight:bt(hn.sun),skyLight:bt(hn.ambient),skyAway:bt(hn.away),skyGlow:bt(hn.glow),skyZenith:bt(hn.zenith),skyParams:bt([1,0,1,0]),weatherAir:bt([0,0])},Tn={moonRay:bt([0,-1,0]),starFrame:bt([1,0,0,0,1,0,0,0,1])},Qa=bt([1,0]);let kn=0;const rn={mix:0,lamps:1,elevation:90,ray:[...Xt]},tp=()=>kn,Ja=()=>{kn++},Bd=()=>rt.lampMix.value>0,ja=()=>Bd()&&rt.dayMix.value>0;function np(e,n,t=ja()){for(let i=e;;i=Math.min(n,i+12e4)){const f=Si(vi(i));if((Ai(f)>0&&Ti(f)>0)!==t)return!0;if(i>=n)return!1}}const ip=()=>rt.skyParams.value[2]===1;let hi,yn,zr=0;function rp(e,n,t){yn=t;const i=rt.weatherAir.value;if(Math.abs(e-i[0])<.004&&e&&e!==1&&n===i[1])return;const f=e!==i[0];i[0]=e,i[1]=n,!(!f||!hi)&&(Wn(...hi),Math.abs(e-zr)>.05&&(zr=e,kn++))}function Wn(e,n,t,i,f,o){hi=[e,n,t,i,f,o];const u=Ya(n),p=rt.weatherAir.value[0];p&&(yn==null||yn(u,p),f=Math.min(.99,f),o*=1-p),rt.sunRay.value.set(e);const b=Math.hypot(e[0],e[2])||1;rt.sunSide.value.set([e[0]/b,e[2]/b]),rt.sunLight.value.set(u.sun),rt.skyLight.value.set(u.ambient),rt.skyAway.value.set(u.away),rt.skyGlow.value.set(u.glow),rt.skyZenith.value.set(u.zenith),rt.skyParams.value.set([u.photo,u.veil,f,o]),rt.dayMix.value=t,rt.lampMix.value=i,$a.value=t>.5;const x=e.reduce((O,U,_)=>O+U*rn.ray[_],0);return Math.abs(t-rn.mix)<.012&&Math.abs(n-rn.elevation)<.12&&x>.999995&&t===0==(rn.mix===0)&&i===0==(rn.lamps===0)?!1:(Object.assign(rn,{mix:t,lamps:i,elevation:n,ray:e}),kn++,!0)}function ap(e,n){return Qa.value.set(n?Xa(n):[1,0]),qa(n),Tn.moonRay.value.set([0,-1,0]),Wn([...Xt],90,e?1:0,e?0:1,1,0)}function op(e){const[n,t,i]=rt.sunRay.value,f=.7,o=M=>M*180/Math.PI,u=Math.atan2(Xt[2],Xt[0]),p=o(Math.asin(Xt[1])),b=rt.dayMix.value?o(Math.asin(t)):-13,x=rt.dayMix.value?Math.atan2(i,n):u-f,O=e?p:-13,U=e?u:x+f,_=e?Math.atan2(Math.sin(U-x),Math.cos(U-x)):U-x;return Tn.moonRay.value.set([0,-1,0]),M=>{const R=b+(O-b)*M,F=R*Math.PI/180,c=x+_*M,l=[Math.cos(F)*Math.cos(c),Math.sin(F),Math.cos(F)*Math.sin(c)],E=l.reduce((I,v,P)=>I+v*Xt[P],0);return Wn(l,R,Ti(R),Ai(R),Math.min(.99,Math.max(0,(E-.95)/.05)),0)}}function sp(e){Qa.value.set(Xa(e)),qa(e);const n=vi(e),t=Si(n);Tn.moonRay.value.set(wd(e).direction),Tn.starFrame.value.set(Id(e));const i=n.reduce((o,u,p)=>o+u*Xt[p],0),f=Math.min(.99,Math.max(0,(i-.95)/.05));return Wn(n,t,Ti(t),Ai(t),f,yd(t))}const en={value:0};let Ot,Kr;const fp=()=>Kr??(Kr=Is(()=>import("./snow-cover-BHuqMZRl.js"),__vite__mapDeps([0,1,2,3])).then(e=>{Ot=e,Ja()}).catch(e=>{throw Kr=void 0,e})),Gd=()=>en.value>0&&!!Ot;let An=0,qr=0,ai=0;const up=e=>Number.isFinite(e)&&e>0?Math.min(1,.25+.75*e/12):0;function lp(e,n=!1){An=e,n&&eo(e)}const cp=()=>An!==en.value;function eo(e){en.value=e,(Math.abs(e-ai)>.03||e!==ai&&e===An)&&(ai=e,Ja())}function dp(e,n,t,i){Ot&&n&&Ot.furnish(n,t.position,en.value,i);const f=Math.min(100,Math.max(0,e-qr))/1e3;qr=e;const o=An-en.value;if(!o)return;const u=f/(o>0?8:3);eo(Math.abs(o)<=u?An:en.value+Math.sign(o)*u)}const Hd=e=>{var n;return(n=globalThis.location)==null?void 0:n.search.includes("no-"+e)},Vd={value:1},kd={daylight:$a,...rt,...Tn,snowCover:en,detailScale:Vd},Wd=`
uniform float dayMix,lampMix;
uniform vec3 sunRay,sunLight,skyLight,skyAway,skyGlow,skyZenith,moonRay;
uniform vec4 skyParams;
uniform vec2 sunSide,weatherAir;
uniform mat3 starFrame;

float sunHit=.3,sunUsed=.3;

float selfLit=0.;
#define sunVector (daylight?sunRay:${Od})



vec3 shown(vec3 c){
 ${Hd("tone")?"return c;":""}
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
`,Xd={vertex:"float upward(vec3 eye){return .5;}",fragment:`float upward(vec3 eye){
vec3 n=cross(dFdx(eye),dFdy(eye));
return .5+.5*n.y*(dot(n,eye)<0.?-1.:1.)/max(1e-9,length(n));
}
uniform float detailScale;
#define dFdx(x) (detailScale*dFdx(x))
#define dFdy(x) (detailScale*dFdy(x))
#define fwidth(x) (detailScale*fwidth(x))
`},zd="sunHit=sunUsed=.3;selfLit=0.;",Yr=/\bvoid\s+main\s*\(\s*(?:void)?\s*\)/g,mi=/\b(?:daylight|sunVector|dayMix|lampMix|sunRay|skyLight|sunLight|skyParams|sunSide|starFrame|moonRay|sunThrow)\b/;function Kd(e){const n=[],t=e.replace(/\/\/[^\n]*/g,"");for(const[,i,f]of t.matchAll(new RegExp("(?<=^|[;}\\n])\\s*varying\\s+(float|vec[234])\\s+([^;]+);","g")))for(const o of f.split(","))n.push({type:i,name:o.trim()});return n}function qd(e,n,t=!1,i=""){if(!mi.test(e))return e;const f=e.replace(/uniform\s+bool\s+daylight\s*;|const\s+bool\s+daylight\s*=\s*true\s*;/g,"").replace(/uniform\s+bool\s+daylight\s*,/g,"uniform bool "),o=Wd+Xd[n]+i;if(!t)return"uniform bool daylight;"+o+f;const u=e.match(Yr);if((u==null?void 0:u.length)!==1)throw Error("Expected one shader entry point");const p=n==="fragment"?[{type:"vec4",name:"gl_FragColor"}]:Kd(e),b=p.map(({type:U},_)=>`${U} sum${_}=${U}(0.);`).join(""),x=n==="fragment"?`if(daylight)sum0=gl_FragColor;else{
vec4 lamps=gl_FragColor;

float power=mix(lampMix,sqrt(lampMix),smoothstep(.45,.85,max(lamps.r,lamps.g)));
float gain=dot(power*lamps.rgb-sum0.rgb,vec3(.3,.6,.1));
vec3 dusk=mix(max(sum0.rgb,power*lamps.rgb),lamps.rgb,power*smoothstep(-.04,.10,gain));
sum0=mix(lamps,vec4(dusk,sum0.a),dayMix);
}`:p.map(({name:U},_)=>`sum${_}+=share*${U};`).join(""),O=p.map(({name:U},_)=>`${U}=sum${_};`).join("");return`bool daylight;${o}${f.replace(Yr,"void litMain()")}
void main(){
 ${b}
for(int rig=0;rig<2;rig++){
float share=rig==0?dayMix:${n==="fragment"?"lampMix":"1.-dayMix"};
if(share<=0.)continue;
daylight=rig==0;
  ${zd}
litMain();
  ${x}
}
 ${O}
}`}const $r=new Map;function Zr(e,n,t,i){const f=n+t+!!i+e;let o=$r.get(f);return o===void 0&&$r.set(f,o=qd(e,n,t,i)),o}let Nt=!1,zt=!1;const to=e=>/\bSNOW\b/.test(e.fragmentShader)||/\bSNOW\b/.test(e.vertexShader),Yd=`#define SNOW
uniform float snowCover;
`;function $d(e){const n=zt&&to(e),t=Zr(e.vertexShader,"vertex",Nt),i=Zr(e.fragmentShader,"fragment",Nt,n&&Ot&&/\bsnow[A-Z]/.test(e.fragmentShader)?Ot.snowLibrary:"");if(t===e.vertexShader&&i===e.fragmentShader)return;const f=n?Yd:"";e.vertexShader=f+t,e.fragmentShader=f+i,Object.assign(e.uniforms,kd,n&&(Ot==null?void 0:Ot.snowUniforms))}const jt=new Map,no=({target:e})=>{e.removeEventListener("dispose",no),jt.delete(e)},Qr=new WeakSet;function Zd(){let e=jt.has(this);return!e&&!Qr.has(this)&&(e=mi.test(this.fragmentShader)||mi.test(this.vertexShader),e||Qr.add(this)),e&&!jt.has(this)&&(jt.set(this,to(this)),this.addEventListener("dispose",no)),this.onBeforeCompile.toString()+(e&&Nt?"dusk":"")+(zt&&jt.get(this)?"snow":"")}function pp(){const e=ja(),n=Gd();if(!(Nt===e&&zt===n)){for(const[t,i]of jt)(Nt!==e||i)&&(t.needsUpdate=!0);Nt=e,zt=n}}const hp=()=>({dusk:Nt,snow:zt});function mp(e,n){const t={dusk:Nt,snow:zt};({dusk:Nt,snow:zt}=e);try{n()}finally{({dusk:Nt,snow:zt}=t)}}const _p=jt;Kt.prototype.onBeforeCompile=$d;Kt.prototype.customProgramCacheKey=Zd;const io=!Oa(),Gn=new bd({canvas:document.getElementById("city"),antialias:!1,depth:!io,powerPreference:"default"});Gn.sceneSamples=io?Math.min(4,Gn.capabilities.maxSamples):0;Ud(Gn.getContext());Oa()&&(Gn.outputColorSpace=gi);export{ap as A,sp as B,op as C,Gn as D,fp as E,Cd as F,cp as G,dp as H,pp as I,hp as J,lp as K,np as L,wt as S,de as U,Ei as W,Is as _,mp as a,Bd as b,tp as c,$a as d,Oa as e,Qa as f,jd as g,Si as h,vi as i,Ya as j,Ti as k,_p as l,wd as m,en as n,rp as o,ep as p,up as q,Ja as r,rt as s,ip as t,Hd as u,ri as v,Vd as w,Jd as x,$d as y,ja as z};
