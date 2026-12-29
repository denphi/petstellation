import{P as qe,G as Dn,e as Yo,t as _r,n as Wn,r as Zo,S as Ji,s as pl}from"./noise-ByEOYh2i.js";import{V as Ae,C as et,aG as $a,bx as Ma,by as Nn,bz as _n,aB as qt,bA as hl,bB as Qt,x as ml,a as Tt,bC as _l,bD as Je,bE as ze,k as dt,bF as gr,bG as gl,F as ui,bH as vr,a6 as kt,b8 as tt,ac as ai,aA as Jt,D as Dt,ab as St,aC as Un,bI as vl,o as xt,r as $i,aP as jo,bJ as Sr,bK as Sl,bL as xl,X as Xn,bM as El,bN as Ml,bO as Tl,bP as Al,bQ as Rl,bR as bl,z as wl,bS as Cl,bT as yl,bU as Pl,bV as Ll,br as Dl,bW as Nl,H as Ul,bX as Il,aX as Fl,aY as Ta,ar as Ol,aV as Bl,ay as Nt,aU as xr,aW as ea,aa as Rt,bY as Gl,bZ as Hl,b_ as Qo,b$ as kl,c0 as Ka,c1 as zl,c2 as Jo,c3 as Vl,v as Be,W as Wl,p as Ya,c4 as Xl,w as zt,b as ht,h as Yt,e as bt,bt as ei,c5 as ql,az as bn,c6 as jn,c7 as In,a7 as Fn,aJ as Ot,c8 as On,c9 as es,a2 as on,i as ti,bf as $l,a5 as Kl,ca as nn,cb as Bn,bg as Xe,cc as Yl,P as ta,cd as Zl,ce as na,aE as jt,cf as jl,aD as Za,cg as ts,ch as Aa,ci as ns,an as xn,a1 as ja,cj as is,ck as as,a9 as ri,cl as rs,cm as os,cn as Ql,co as Jl,cp as ec,cq as tc,cr as nc,cs as ic,ct as ac,cu as rc,cv as Er,cw as oc,bq as Ai,J as sc,cx as Mr,cy as Tr,A as Ra,bd as lc,cz as Ar,cA as cc,g as ss,cB as ls,cC as cs,cD as fc,aL as dc,cE as uc,cF as pc,cG as fs,cH as hc,aM as mc,a8 as ds,cI as ia,cJ as aa,cK as ra,cL as oa,cM as Rr,cN as br,cO as wr,cP as Cr,cQ as yr,cR as Pr,cS as Lr,cT as Dr,cU as Nr,cV as ba,cW as Ur,cX as Ir,cY as Fr,cZ as Or,c_ as Br,c$ as Gr,d0 as Hr,d1 as kr,d2 as zr,d3 as Vr,d4 as Wr,d5 as Xr,d6 as qr,d7 as $r,d8 as Kr,d9 as Yr,da as Zr,db as jr,dc as Qr,dd as Jr,de as wa,df as eo,a3 as us,dg as to,dh as ps,di as hs,aj as ms,dj as no,dk as _c,bn as _s,bm as gs,bl as vs,bk as Ss,bj as xs,bi as Es,bh as Ms,dl as Ri,dm as bi,dn as gc,dp as vc,dq as Sc,dr as xc,bp as Ec,ds as Mt,aq as Mc,dt as Tc,du as Ac,dv as Rc,dw as bc,bb as io,ba as wc,S as Hn,dx as Cc,al as yc,B as Gn,I as oi,n as Pc,m as Ts,ao as Lc,O as As,am as Qa,q as Ca,G as Dc,y as Nc}from"./three.core-BsX6khay.js";import{o as Rs,h as gn,aq as Uc,ar as wi,cg as ao,ax as vn,ch as ya,au as Ic,r as ro,at as Fc,ci as Oc}from"./index-DZEuGa0z.js";const Bc=!1,Gc="denphi",B0=(e,n=!0)=>!n||e?.toLowerCase()===Gc;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bs(){let e=null,n=!1,t=null,i=null;function a(r,s){i=e.requestAnimationFrame(a),t(r,s)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Hc(e){const n=new WeakMap;function t(f,g){const m=f.array,v=f.usage,d=m.byteLength,x=e.createBuffer();e.bindBuffer(g,x),e.bufferData(g,m,v),f.onUploadCallback();let E;if(m instanceof Float32Array)E=e.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)E=e.HALF_FLOAT;else if(m instanceof Uint16Array)E=e.UNSIGNED_SHORT;else if(m instanceof Int16Array)E=e.SHORT;else if(m instanceof Uint32Array)E=e.UNSIGNED_INT;else if(m instanceof Int32Array)E=e.INT;else if(m instanceof Int8Array)E=e.BYTE;else if(m instanceof Uint8Array)E=e.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)E=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:E,bytesPerElement:m.BYTES_PER_ELEMENT,version:f.version,size:d}}function i(f,g,m){const v=g.array,d=g.updateRanges;if(e.bindBuffer(m,f),d.length===0)e.bufferSubData(m,0,v);else{d.sort(a);let x=0;for(let E=1;E<d.length;E++){const C=d[x],c=d[E];c.start<=C.start+C.count+1?C.count=Math.max(C.count,c.start+c.count-C.start):(++x,d[x]=c)}d.length=x+1;for(let E=0,C=d.length;E<C;E++){const c=d[E];e.bufferSubData(m,c.start*v.BYTES_PER_ELEMENT,v,c.start,c.count)}g.clearUpdateRanges()}g.onUploadCallback()}function a(f,g){return f.start-g.start}function r(f){return f.isInterleavedBufferAttribute&&(f=f.data),n.get(f)}function s(f){f.isInterleavedBufferAttribute&&(f=f.data);const g=n.get(f);g&&(e.deleteBuffer(g.buffer),n.delete(f))}function u(f,g){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const v=n.get(f);(!v||v.version<f.version)&&n.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const m=n.get(f);if(m===void 0)n.set(f,t(f,g));else if(m.version<f.version){if(m.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(m.buffer,f,g),m.version=f.version}}return{get:r,remove:s,update:u}}var kc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zc=`#ifdef USE_ALPHAHASH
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
#endif`,Vc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$c=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Kc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yc=`#ifdef USE_BATCHING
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
#endif`,Zc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jc=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ef=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,tf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,df=`#define PI 3.141592653589793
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
} // validated`,uf=`vec3 transformedNormal = objectNormal;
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
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Df=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Nf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,If=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ff=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Gf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Hf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jf=`#if defined( USE_POINTS_UV )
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
#endif`,Qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ed=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,td=`#if defined( USE_MORPHCOLORS )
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
#endif`,nd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,id=`#ifdef USE_MORPHTARGETS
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
#endif`,ad=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,od=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,dd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ud=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,md=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_d=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ed=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Md=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Td=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ad=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Rd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,bd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,wd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cd=`#ifdef USE_SKINNING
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
#endif`,yd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pd=`#ifdef USE_SKINNING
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
#endif`,Ld=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ud=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Id=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Fd=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zd=`uniform sampler2D t2D;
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
}`,Vd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wd=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$d=`#include <common>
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
}`,Kd=`#if DEPTH_PACKING == 3200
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
}`,Yd=`#define DISTANCE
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
}`,Zd=`#define DISTANCE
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
}`,jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jd=`uniform float scale;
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
}`,eu=`uniform vec3 diffuse;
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
}`,tu=`#include <common>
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
}`,nu=`uniform vec3 diffuse;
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
}`,iu=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,au=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ru=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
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
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ou=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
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
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,su=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,lu=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cu=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fu=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,du=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,uu=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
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
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pu=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hu=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mu=`uniform float size;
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
}`,_u=`uniform vec3 diffuse;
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
}`,gu=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vu=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Su=`uniform float rotation;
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
}`,xu=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:kc,alphahash_pars_fragment:zc,alphamap_fragment:Vc,alphamap_pars_fragment:Wc,alphatest_fragment:Xc,alphatest_pars_fragment:qc,aomap_fragment:$c,aomap_pars_fragment:Kc,batching_pars_vertex:Yc,batching_vertex:Zc,begin_vertex:jc,beginnormal_vertex:Qc,bsdfs:Jc,iridescence_fragment:ef,bumpmap_pars_fragment:tf,clipping_planes_fragment:nf,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:rf,clipping_planes_vertex:of,color_fragment:sf,color_pars_fragment:lf,color_pars_vertex:cf,color_vertex:ff,common:df,defaultnormal_vertex:uf,displacementmap_pars_vertex:pf,displacementmap_vertex:hf,emissivemap_fragment:mf,emissivemap_pars_fragment:_f,colorspace_fragment:gf,colorspace_pars_fragment:vf,envmap_fragment:Sf,envmap_common_pars_fragment:xf,envmap_pars_fragment:Ef,envmap_pars_vertex:Mf,envmap_physical_pars_fragment:Nf,envmap_vertex:Tf,fog_vertex:Af,fog_pars_vertex:Rf,fog_fragment:bf,fog_pars_fragment:wf,gradientmap_pars_fragment:Cf,lightmap_pars_fragment:yf,lights_lambert_fragment:Pf,lights_lambert_pars_fragment:Lf,lights_pars_begin:Df,lights_toon_fragment:Uf,lights_toon_pars_fragment:If,lights_phong_fragment:Ff,lights_phong_pars_fragment:Of,lights_physical_fragment:Bf,lights_physical_pars_fragment:Gf,lights_fragment_begin:Hf,lights_fragment_maps:kf,lights_fragment_end:zf,lightprobes_pars_fragment:Vf,logdepthbuf_fragment:Wf,logdepthbuf_pars_fragment:Xf,logdepthbuf_pars_vertex:qf,logdepthbuf_vertex:$f,map_fragment:Kf,map_pars_fragment:Yf,map_particle_fragment:Zf,map_particle_pars_fragment:jf,metalnessmap_fragment:Qf,metalnessmap_pars_fragment:Jf,morphinstance_vertex:ed,morphcolor_vertex:td,morphnormal_vertex:nd,morphtarget_pars_vertex:id,morphtarget_vertex:ad,normal_fragment_begin:rd,normal_fragment_maps:od,normal_pars_fragment:sd,normal_pars_vertex:ld,normal_vertex:cd,normalmap_pars_fragment:fd,clearcoat_normal_fragment_begin:dd,clearcoat_normal_fragment_maps:ud,clearcoat_pars_fragment:pd,iridescence_pars_fragment:hd,opaque_fragment:md,packing:_d,premultiplied_alpha_fragment:gd,project_vertex:vd,dithering_fragment:Sd,dithering_pars_fragment:xd,roughnessmap_fragment:Ed,roughnessmap_pars_fragment:Md,shadowmap_pars_fragment:Td,shadowmap_pars_vertex:Ad,shadowmap_vertex:Rd,shadowmask_pars_fragment:bd,skinbase_vertex:wd,skinning_pars_vertex:Cd,skinning_vertex:yd,skinnormal_vertex:Pd,specularmap_fragment:Ld,specularmap_pars_fragment:Dd,tonemapping_fragment:Nd,tonemapping_pars_fragment:Ud,transmission_fragment:Id,transmission_pars_fragment:Fd,uv_pars_fragment:Od,uv_pars_vertex:Bd,uv_vertex:Gd,worldpos_vertex:Hd,background_vert:kd,background_frag:zd,backgroundCube_vert:Vd,backgroundCube_frag:Wd,cube_vert:Xd,cube_frag:qd,depth_vert:$d,depth_frag:Kd,distance_vert:Yd,distance_frag:Zd,equirect_vert:jd,equirect_frag:Qd,linedashed_vert:Jd,linedashed_frag:eu,meshbasic_vert:tu,meshbasic_frag:nu,meshlambert_vert:iu,meshlambert_frag:au,meshmatcap_vert:ru,meshmatcap_frag:ou,meshnormal_vert:su,meshnormal_frag:lu,meshphong_vert:cu,meshphong_frag:fu,meshphysical_vert:du,meshphysical_frag:uu,meshtoon_vert:pu,meshtoon_frag:hu,points_vert:mu,points_frag:_u,shadow_vert:gu,shadow_frag:vu,sprite_vert:Su,sprite_frag:xu};class Ja extends kt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},a=[i,i,i,i,i,i];this.texture=new ts(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new $i(5,5,5),r=new zt({name:"CubemapFromEquirect",uniforms:Aa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:St,blending:bn});r.uniforms.tEquirect.value=t;const s=new xt(a,r),u=t.minFilter;return t.minFilter===ai&&(t.minFilter=Nt),new $a(1,10,this).update(n,s),t.minFilter=u,s.geometry.dispose(),s.material.dispose(),this}clear(n,t=!0,i=!0,a=!0){const r=n.getRenderTarget();for(let s=0;s<6;s++)n.setRenderTarget(this,s),n.clear(t,i,a);n.setRenderTarget(r)}}class ws{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new $a(1,10,null),this._boxMesh=new xt(new $i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let i;return n.mapping===Nn||n.mapping===_n?(this._cubemapMaterial===null&&(this._cubemapMaterial=so(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=oo(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=n,this.render(t,0,i),t}render(n,t,i){const a=this._boxMesh,r=this._cubeCamera;a.material=i,r.renderTarget=n,r.activeMipmapLevel=t;const s=n.width>>t;n.viewport.set(0,0,s,s),r.update(this._renderer,a),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=so(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oo(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ni(e,n,t){return new Ja(e,{minFilter:ai,generateMipmaps:n,type:Jt,colorSpace:jo,depthBuffer:t})}function kn(e,n,t){return new zt({name:e,uniforms:n,vertexShader:Le.cube_vert,fragmentShader:t,side:St,blending:bn,depthTest:!1,depthWrite:!1})}function oo(e){return kn(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function so(e){return kn(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Eu=256,lo=256,Mu=512;class Tu{constructor(n){this._cubeMapGenerator=new ws(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,i=null){const a=t*9-1,r=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,s=Math.min(Math.max(Ma(6/r),16),Eu),u=Math.min(2*s,lo),f=2/u,g=2/s,m=Math.max(Math.sqrt(Math.max(r*r-g*g/3-f*f/6,0)),.25*g);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=Ni(s,!1,!1),i.texture.minFilter=Nt);const v=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=Au());const d=this._blurMaterial.uniforms;return d.envMap.value=v.texture,d.falloff.value=-.5/(m*m),d.level.value=Math.log2(v.width/u),d.sourceSize.value=u,d.radius.value=s>16?Math.ceil(4*m/f):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){const t=n.image,a=n.mapping===Nn||n.mapping===_n?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ma(a),lo),Mu);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ni(r,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}}function Au(){return kn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const ue={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Lt={basic:{uniforms:Mt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:Mt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:Mt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:Mt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:Mt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new et(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:Mt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:Mt([ue.points,ue.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:Mt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:Mt([ue.common,ue.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:Mt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:Mt([ue.sprite,ue.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:Mt([ue.common,ue.displacementmap,{referencePosition:{value:new Ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:Mt([ue.lights,ue.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};Lt.physical={uniforms:Mt([Lt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};const mi={r:0,b:0,g:0},Ru=new Tt,Cs=new Be;Cs.set(-1,0,0,0,1,0,0,0,1);function bu(e,n,t,i,a,r){const s=new et(0);let u=a===!0?0:1,f,g,m=null,v=0,d=null,x=new WeakMap,E=null;function C(P){let _=P.isScene===!0?P.background:null;if(_&&_.isTexture){const o=_.mapping;(o===Nn||o===_n||o===Ri||o===bi)&&P.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=c(P):_=n.get(_)}return _}function c(P){const _=P.background;let o=x.get(P);o===void 0&&(o={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){o.texture.removeEventListener("dispose",o.onTextureDispose),o.texture=null,o.renderTarget.dispose(),o.renderTarget=null}},x.set(P,o));const S=P.backgroundBlurriness;if(o.texture!==_||o.version!==_.pmremVersion||o.blurriness!==S){const O=_.image;if(!(O&&(_.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;E===null&&(E=new Tu(e)),o.renderTarget=E.fromTexture(_,S,o.renderTarget),o.texture!==_&&(o.texture!==null&&o.texture.removeEventListener("dispose",o.onTextureDispose),_.addEventListener("dispose",o.onTextureDispose),o.texture=_),o.version=_.pmremVersion,o.blurriness=S}return o.renderTarget.texture}function l(P){let _=!1;const o=C(P);o===null?L(s,u):o&&o.isColor&&(L(o,1),_=!0);const S=e.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(e.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function T(P,_){const o=C(_);o&&o.isCubeTexture?(g===void 0&&(g=new xt(new $i(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:Aa(Lt.backgroundCube.uniforms),vertexShader:Lt.backgroundCube.vertexShader,fragmentShader:Lt.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(S,O,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(g)),g.material.uniforms.envMap.value=o,g.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(Ru.makeRotationFromEuler(_.backgroundRotation)).transpose(),o.isRenderTargetTexture===!1&&g.material.uniforms.backgroundRotation.value.premultiply(Cs),g.material.toneMapped=tt.getTransfer(o.colorSpace)!==Xe,(m!==o||v!==o.version||d!==e.toneMapping)&&(g.material.needsUpdate=!0,m=o,v=o.version,d=e.toneMapping),g.layers.enableAll(),P.unshift(g,g.geometry,g.material,0,0,null)):o&&o.isTexture&&(f===void 0&&(f=new xt(new ss(2,2),new zt({name:"BackgroundMaterial",uniforms:Aa(Lt.background.uniforms),vertexShader:Lt.background.vertexShader,fragmentShader:Lt.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=o,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.toneMapped=tt.getTransfer(o.colorSpace)!==Xe,o.matrixAutoUpdate===!0&&o.updateMatrix(),f.material.uniforms.uvTransform.value.copy(o.matrix),(m!==o||v!==o.version||d!==e.toneMapping)&&(f.material.needsUpdate=!0,m=o,v=o.version,d=e.toneMapping),f.layers.enableAll(),P.unshift(f,f.geometry,f.material,0,0,null))}function L(P,_){P.getRGB(mi,ls(e)),t.buffers.color.setClear(mi.r,mi.g,mi.b,_,r)}function w(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),x=new WeakMap,E!==null&&(E.dispose(),E=null)}return{getClearColor:function(){return s},setClearColor:function(P,_=1){s.set(P),u=_,L(s,u)},getClearAlpha:function(){return u},setClearAlpha:function(P){u=P,L(s,u)},render:l,addToRenderList:T,dispose:w}}function wu(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=d(null);let r=a,s=!1;function u(U,z,A,N,G){let W=!1;const k=v(U,N,A,z);r!==k&&(r=k,g(r.object)),W=x(U,N,A,G),W&&E(U,N,A,G),G!==null&&n.update(G,e.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,w(U,z,A,N),G!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(G).buffer))}function f(){return e.createVertexArray()}function g(U){return e.bindVertexArray(U)}function m(U){return e.deleteVertexArray(U)}function v(U,z,A,N){const G=N.wireframe===!0;let W=i[z.id];W===void 0&&(W={},i[z.id]=W);const k=U.isInstancedMesh===!0?U.id:0;let q=W[k];q===void 0&&(q={},W[k]=q);let H=q[A.id];H===void 0&&(H={},q[A.id]=H);let j=H[G];return j===void 0&&(j=d(f()),H[G]=j),j}function d(U){const z=[],A=[],N=[];for(let G=0;G<t;G++)z[G]=0,A[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:A,attributeDivisors:N,object:U,attributes:{},index:null}}function x(U,z,A,N){const G=r.attributes,W=z.attributes;let k=0;const q=A.getAttributes();for(const H in q)if(q[H].location>=0){const ce=G[H];let me=W[H];if(me===void 0&&(H==="instanceMatrix"&&U.instanceMatrix&&(me=U.instanceMatrix),H==="instanceColor"&&U.instanceColor&&(me=U.instanceColor)),ce===void 0||ce.attribute!==me||me&&ce.data!==me.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function E(U,z,A,N){const G={},W=z.attributes;let k=0;const q=A.getAttributes();for(const H in q)if(q[H].location>=0){let ce=W[H];ce===void 0&&(H==="instanceMatrix"&&U.instanceMatrix&&(ce=U.instanceMatrix),H==="instanceColor"&&U.instanceColor&&(ce=U.instanceColor));const me={};me.attribute=ce,ce&&ce.data&&(me.data=ce.data),G[H]=me,k++}r.attributes=G,r.attributesNum=k,r.index=N}function C(){const U=r.newAttributes;for(let z=0,A=U.length;z<A;z++)U[z]=0}function c(U){l(U,0)}function l(U,z){const A=r.newAttributes,N=r.enabledAttributes,G=r.attributeDivisors;A[U]=1,N[U]===0&&(e.enableVertexAttribArray(U),N[U]=1),G[U]!==z&&(e.vertexAttribDivisor(U,z),G[U]=z)}function T(){const U=r.newAttributes,z=r.enabledAttributes;for(let A=0,N=z.length;A<N;A++)z[A]!==U[A]&&(e.disableVertexAttribArray(A),z[A]=0)}function L(U,z,A,N,G,W,k){k===!0?e.vertexAttribIPointer(U,z,A,G,W):e.vertexAttribPointer(U,z,A,N,G,W)}function w(U,z,A,N){C();const G=N.attributes,W=A.getAttributes(),k=z.defaultAttributeValues;for(const q in W){const H=W[q];if(H.location>=0){let j=G[q];if(j===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),j!==void 0){const ce=j.normalized,me=j.itemSize,Ge=n.get(j);if(Ge===void 0)continue;const Y=Ge.buffer,pe=Ge.type,ge=Ge.bytesPerElement,we=pe===e.INT||pe===e.UNSIGNED_INT||j.gpuType===fs;if(j.isInterleavedBufferAttribute){const _e=j.data,Ie=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Et=j.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let ye=0;ye<H.locationSize;ye++)l(H.location+ye,_e.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ye=0;ye<H.locationSize;ye++)c(H.location+ye);e.bindBuffer(e.ARRAY_BUFFER,Y);for(let ye=0;ye<H.locationSize;ye++)L(H.location+ye,me/H.locationSize,pe,ce,Ie*ge,(Et+me/H.locationSize*ye)*ge,we)}else{if(j.isInstancedBufferAttribute){for(let _e=0;_e<H.locationSize;_e++)l(H.location+_e,j.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _e=0;_e<H.locationSize;_e++)c(H.location+_e);e.bindBuffer(e.ARRAY_BUFFER,Y);for(let _e=0;_e<H.locationSize;_e++)L(H.location+_e,me/H.locationSize,pe,ce,me*ge,me/H.locationSize*_e*ge,we)}}else if(k!==void 0){const ce=k[q];if(ce!==void 0)switch(ce.length){case 2:e.vertexAttrib2fv(H.location,ce);break;case 3:e.vertexAttrib3fv(H.location,ce);break;case 4:e.vertexAttrib4fv(H.location,ce);break;default:e.vertexAttrib1fv(H.location,ce)}}}}T()}function P(){O();for(const U in i){const z=i[U];for(const A in z){const N=z[A];for(const G in N){const W=N[G];for(const k in W)m(W[k].object),delete W[k];delete N[G]}}delete i[U]}}function _(U){if(i[U.id]===void 0)return;const z=i[U.id];for(const A in z){const N=z[A];for(const G in N){const W=N[G];for(const k in W)m(W[k].object),delete W[k];delete N[G]}}delete i[U.id]}function o(U){for(const z in i){const A=i[z];for(const N in A){const G=A[N];if(G[U.id]===void 0)continue;const W=G[U.id];for(const k in W)m(W[k].object),delete W[k];delete G[U.id]}}}function S(U){for(const z in i){const A=i[z],N=U.isInstancedMesh===!0?U.id:0,G=A[N];if(G!==void 0){for(const W in G){const k=G[W];for(const q in k)m(k[q].object),delete k[q];delete G[W]}delete A[N],Object.keys(A).length===0&&delete i[z]}}}function O(){b(),s=!0,r!==a&&(r=a,g(r.object))}function b(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:u,reset:O,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:_,releaseStatesOfObject:S,releaseStatesOfProgram:o,initAttributes:C,enableAttribute:c,disableUnusedAttributes:T}}function Cu(e,n,t){let i;function a(f){i=f}function r(f,g){e.drawArrays(i,f,g),t.update(g,i,1)}function s(f,g,m){m!==0&&(e.drawArraysInstanced(i,f,g,m),t.update(g,i,m))}function u(f,g,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,g,0,m);let d=0;for(let x=0;x<m;x++)d+=g[x];t.update(d,i,1)}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=u}function yu(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const o=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(o){return!(o!==jt&&i.convert(o)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(o){const S=o===Jt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(o!==qt&&o!==Ot&&!S&&i.convert(o)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function f(o){if(o==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";o="mediump"}return o==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=t.precision!==void 0?t.precision:"highp";const m=f(g);m!==g&&(ze("WebGLRenderer:",g,"not supported, using",m,"instead."),g=m);const v=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&v===!1;t.reversedDepthBuffer===!0&&v===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&v===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const x=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),E=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=e.getParameter(e.MAX_TEXTURE_SIZE),c=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),l=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),L=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=e.getParameter(e.MAX_SAMPLES),_=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:s,textureTypeReadable:u,precision:g,logarithmicDepthBuffer:d,reversedDepthBuffer:v,maxTextures:x,maxVertexTextures:E,maxTextureSize:C,maxCubemapSize:c,maxAttributes:l,maxVertexUniforms:T,maxVaryings:L,maxFragmentUniforms:w,maxSamples:P,samples:_}}function Pu(e){const n=this;let t=null,i=0,a=!1,r=!1;const s=new Wl,u=new Be,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(v,d){const x=v.length!==0||d||i!==0||a;return a=d,i=v.length,x},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(v,d){t=m(v,d,0)},this.setState=function(v,d,x){const E=v.clippingPlanes,C=v.clipIntersection,c=v.clipShadows,l=e.get(v);if(!a||E===null||E.length===0||r&&!c)r?m(null):g();else{const T=r?0:i,L=T*4;let w=l.clippingState||null;f.value=w,w=m(E,d,L,x);for(let P=0;P!==L;++P)w[P]=t[P];l.clippingState=w,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=T}};function g(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function m(v,d,x,E){const C=v!==null?v.length:0;let c=null;if(C!==0){if(c=f.value,E!==!0||c===null){const l=x+C*4,T=d.matrixWorldInverse;u.getNormalMatrix(T),(c===null||c.length<l)&&(c=new Float32Array(l));for(let L=0,w=x;L!==C;++L,w+=4)s.copy(v[L]).applyMatrix4(T,u),s.normal.toArray(c,w),c[w+3]=s.constant}f.value=c,f.needsUpdate=!0}return n.numPlanes=C,n.numIntersection=0,c}}const co=256,Lu=3,Du=20,ys=256,Ps=16,Nu=3,Uu=new Ae,Iu=new et;class Ui{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ws(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,a=100,r={}){const{size:s=256,position:u=Uu}=r,f=this._renderer;this._setSize(s);const g=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);const v=f.autoClear,d=f.autoClearColor,x=f.autoClearDepth,E=f.autoClearStencil,C=n.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,C===null&&(n.background=f.getClearColor(Iu));const c=new $a(i,a,m);return c.position.copy(u),c.update(f,n),f.autoClear=v,f.autoClearColor=d,f.autoClearDepth=x,f.autoClearStencil=E,n.background=C,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(g,t)),this._applyPMREM(g),g}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(co,Ma(n))}_fromTexture(n,t){n.mapping===Nn||n.mapping===_n?this._setSize(n.image.length===0?co:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Ni(n,!1,!1),i=Math.log2(n)-Lu;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:n>>a,height:n>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ni(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Fu(),this._integrationMaterial=Ou());const t=this._cubeSize,i=n.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ps);for(let s=0;s<=i;s++){const u=Ui.lodToRoughness(s,i);if(s>i-Nu)r.roughness.value=u,this._cubeMapGenerator.render(n,s,this._integrationMaterial);else{const f=u>0?Math.log2(t)+.5*Math.log2(6/(ys*Math.pow(u,4)))+.5:0;a.roughness.value=u,a.lodBias.value=f,this._cubeMapGenerator.render(n,s,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Bu());const i=this._blurMaterial,a=i.uniforms,r=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=r.texture,this._cubeMapGenerator.render(n,0,i),a.envMap.value=n.texture,this._cubeMapGenerator.render(r,0,i)}}function Fu(){return kn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ys}u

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
	`)}function Ou(){return kn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ps}},`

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
	`)}function Bu(){return kn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Du}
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
	`)}function Gu(e){let n=new WeakMap,t=new WeakMap,i=null;function a(d,x=!1){return d==null?null:x?s(d):r(d)}function r(d){if(d&&d.isTexture){const x=d.mapping;if(x===Ri||x===bi)if(n.has(d)){const E=n.get(d).texture;return u(E,d.mapping)}else{const E=d.image;if(E&&E.height>0){const C=new Ja(E.height);return C.fromEquirectangularTexture(e,d),n.set(d,C),d.addEventListener("dispose",g),u(C.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const x=d.mapping,E=x===Ri||x===bi,C=x===Nn||x===_n;if(E||C){let c=t.get(d);const l=c!==void 0?c.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==l)return i===null&&(i=new Ui(e)),c=E?i.fromEquirectangular(d,c):i.fromCubemap(d,c),c.texture.pmremVersion=d.pmremVersion,t.set(d,c),c.texture;if(c!==void 0)return c.texture;{const T=d.image;return E&&T&&T.height>0||C&&T&&f(T)?(i===null&&(i=new Ui(e)),c=E?i.fromEquirectangular(d):i.fromCubemap(d),c.texture.pmremVersion=d.pmremVersion,t.set(d,c),d.addEventListener("dispose",m),c.texture):null}}}return d}function u(d,x){return x===Ri?d.mapping=Nn:x===bi&&(d.mapping=_n),d}function f(d){let x=0;const E=6;for(let C=0;C<E;C++)d[C]!==void 0&&x++;return x===E}function g(d){const x=d.target;x.removeEventListener("dispose",g);const E=n.get(x);E!==void 0&&(n.delete(x),E.dispose())}function m(d){const x=d.target;x.removeEventListener("dispose",m);const E=t.get(x);E!==void 0&&(t.delete(x),E.dispose())}function v(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:v}}function Hu(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const a=e.getExtension(i);return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&ns("WebGLRenderer: "+i+" extension not supported."),a}}}function ku(e,n,t,i){const a={},r=new WeakMap,s=new FinalizationRegistry(E=>delete a[E]);function u(E){f(E.target)}function f(E){E.index!==null&&n.remove(E.index);for(const c in E.attributes)n.remove(E.attributes[c]);E.removeEventListener("dispose",u),delete a[E.id],s.unregister(E);const C=r.get(E);C&&(n.remove(C),r.delete(E)),i.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function g(E,C){return a[C.id]!==void 0||(C.addEventListener("dispose",u),a[C.id]=new WeakRef(C),s.register(C,C.id,C),t.memory.geometries++),C}function m(E){const C=E.attributes;for(const c in C)n.update(C[c],e.ARRAY_BUFFER)}function v(E){const C=E.index,c=E.attributes.position;let l=0;if(c===void 0)return;const T=C!==null?C.count:c.count-1,L=c.count>=65535?hs:ms,w=new L(Math.ceil(T/3)*6,1),P=w.array;if(C!==null){const o=C.array;l=C.version;for(let S=0,O=0;S<T;S+=3){const b=o[S+0],U=o[S+1],z=o[S+2];P[O++]=b,P[O++]=U,P[O++]=U,P[O++]=z,P[O++]=z,P[O++]=b}}else{l=c.version;for(let o=0,S=0;o<T;o+=3){const O=o+0,b=o+1,U=o+2;P[S++]=O,P[S++]=b,P[S++]=b,P[S++]=U,P[S++]=U,P[S++]=O}}w.version=l;const _=r.get(E);_&&n.remove(_),r.set(E,w)}function d(E){const C=r.get(E);if(C){const c=E.index;c!==null&&C.version<c.version&&v(E)}else v(E);return r.get(E)}function x(){for(const E in a){const C=a[E].deref();C!==void 0&&f(C)}}return{get:g,update:m,getWireframeAttribute:d,dispose:x}}function zu(e,n,t){let i;function a(v){i=v}let r,s;function u(v){r=v.type,s=v.bytesPerElement}function f(v,d){e.drawElements(i,d,r,v*s),t.update(d,i,1)}function g(v,d,x){x!==0&&(e.drawElementsInstanced(i,d,r,v*s,x),t.update(d,i,x))}function m(v,d,x){if(x===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,v,0,x);let C=0;for(let c=0;c<x;c++)C+=d[c];t.update(C,i,1)}this.setMode=a,this.setIndex=u,this.render=f,this.renderInstances=g,this.renderMultiDraw=m}function Vu(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,u){switch(t.calls++,s){case e.TRIANGLES:t.triangles+=u*(r/3);break;case e.LINES:t.lines+=u*(r/2);break;case e.LINE_STRIP:t.lines+=u*(r-1);break;case e.LINE_LOOP:t.lines+=u*r;break;case e.POINTS:t.points+=u*r;break;default:Je("WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function Wu(e,n,t){const i=new WeakMap,a=new dt;function r(s,u,f){const g=s.morphTargetInfluences,m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,v=m!==void 0?m.length:0;let d=i.get(u);if(d===void 0||d.count!==v){let O=function(){o.dispose(),i.delete(u),u.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();const x=u.morphAttributes.position!==void 0,E=u.morphAttributes.normal!==void 0,C=u.morphAttributes.color!==void 0,c=u.morphAttributes.position||[],l=u.morphAttributes.normal||[],T=u.morphAttributes.color||[];let L=0;x===!0&&(L=1),E===!0&&(L=2),C===!0&&(L=3);let w=u.attributes.position.count*L,P=1;w>n.maxTextureSize&&(P=Math.ceil(w/n.maxTextureSize),w=n.maxTextureSize);const _=new Float32Array(w*P*4*v),o=new us(_,w,P,v);o.type=Ot,o.needsUpdate=!0;const S=L*4;for(let b=0;b<v;b++){const U=c[b],z=l[b],A=T[b],N=w*P*4*b;for(let G=0;G<U.count;G++){const W=G*S;x===!0&&(a.fromBufferAttribute(U,G),_[N+W+0]=a.x,_[N+W+1]=a.y,_[N+W+2]=a.z,_[N+W+3]=0),E===!0&&(a.fromBufferAttribute(z,G),_[N+W+4]=a.x,_[N+W+5]=a.y,_[N+W+6]=a.z,_[N+W+7]=0),C===!0&&(a.fromBufferAttribute(A,G),_[N+W+8]=a.x,_[N+W+9]=a.y,_[N+W+10]=a.z,_[N+W+11]=A.itemSize===4?a.w:1)}}d={count:v,texture:o,size:new ht(w,P)},i.set(u,d),u.addEventListener("dispose",O)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)f.getUniforms().setValue(e,"morphTexture",s.morphTexture,t);else{let x=0;for(let C=0;C<g.length;C++)x+=g[C];const E=u.morphTargetsRelative?1:1-x;f.getUniforms().setValue(e,"morphTargetBaseInfluence",E),f.getUniforms().setValue(e,"morphTargetInfluences",g)}f.getUniforms().setValue(e,"morphTargetsTexture",d.texture,t),f.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function Xu(e,n,t,i,a){let r=new WeakMap;function s(g){const m=a.render.frame,v=g.geometry,d=n.get(g,v);if(r.get(d)!==m&&(n.update(d),r.set(d,m)),g.isInstancedMesh&&(g.hasEventListener("dispose",f)===!1&&g.addEventListener("dispose",f),r.get(g)!==m&&(t.update(g.instanceMatrix,e.ARRAY_BUFFER),g.instanceColor!==null&&t.update(g.instanceColor,e.ARRAY_BUFFER),r.set(g,m))),g.isSkinnedMesh){const x=g.skeleton;r.get(x)!==m&&(x.update(),r.set(x,m))}return d}function u(){r=new WeakMap}function f(g){const m=g.target;m.removeEventListener("dispose",f),i.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:s,dispose:u}}const qu={[Ms]:"LINEAR_TONE_MAPPING",[Es]:"REINHARD_TONE_MAPPING",[xs]:"CINEON_TONE_MAPPING",[Ss]:"ACES_FILMIC_TONE_MAPPING",[vs]:"AGX_TONE_MAPPING",[gs]:"NEUTRAL_TONE_MAPPING",[_s]:"CUSTOM_TONE_MAPPING"};function $u(e,n,t,i,a,r){const s=new kt(n,t,{type:e,depthBuffer:a,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let u=null,f=null,g=null;const m=new Yt;m.setAttribute("position",new ti([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new ti([0,2,0,0,2,0],2));const v=new $l({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new xt(m,v),x=new Kl(-1,1,1,-1,0,1);let E=null,C=null,c=!1,l,T=null,L=[],w=!1,P=performance.now();this.setSize=function(_,o){s.setSize(_,o),u!==null&&u.setSize(_,o),f!==null&&f.setSize(_,o);for(let S=0;S<L.length;S++){const O=L[S];O.setSize&&O.setSize(_,o)}},this.setEffects=function(_){L=_,w=L.length>0&&L[0].isRenderPass===!0;const o=s.width,S=s.height;L.length>0&&u===null&&(u=new kt(o,S,{type:Jt,depthBuffer:!1,stencilBuffer:!1}),f=new kt(o,S,{type:Jt,depthBuffer:!1,stencilBuffer:!1}));const O=a===!0&&L.some(b=>b.needsDepthTexture===!0);O!==(s.depthTexture!==null)&&(O===!0&&g===null&&(g=new Fn(o,S),r===!0&&(g.format=nn,g.type=Bn)),s.dispose(),s.depthTexture=O?g:null,s.resolveDepthBuffer=O,s.storeMultisampledDepthBuffer=O);for(let b=0;b<L.length;b++){const U=L[b];U.setSize&&U.setSize(o,S),O&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(g)}},this.begin=function(_,o){if(c||_.toneMapping===Qt&&L.length===0)return!1;if(T=o,o!==null){const S=o.width,O=o.height;(s.width!==S||s.height!==O)&&this.setSize(S,O)}return w===!1&&_.setRenderTarget(s),l=_.toneMapping,_.toneMapping=Qt,!0},this.hasRenderPass=function(){return w},this.end=function(_){_.toneMapping=l,c=!0;const o=performance.now(),S=(o-P)/1e3;P=o;let O=s,b=u;for(let U=0;U<L.length;U++){const z=L[U];z.enabled!==!1&&(z.render(_,b,O,S),z.needsSwap!==!1&&(O=b,b=b===u?f:u))}if(E!==_.outputColorSpace||C!==_.toneMapping){E=_.outputColorSpace,C=_.toneMapping,v.defines={},tt.getTransfer(E)===Xe&&(v.defines.SRGB_TRANSFER="");const U=qu[C];U&&(v.defines[U]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=O.texture,_.setRenderTarget(T),_.render(d,x),T=null,c=!1},this.isCompositing=function(){return c},this.dispose=function(){s.dispose(),u!==null&&u.dispose(),f!==null&&f.dispose(),g!==null&&g.dispose(),m.dispose(),v.dispose()}}const Ls=new Mc,Ds=new Fn(1,1),Ns=new es(1),Us=new us,Is=new Ec,Fs=new ts,fo=[],uo=[],po=new Float32Array(16),ho=new Float32Array(9),mo=new Float32Array(4);function zn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let r=fo[a];if(r===void 0&&(r=new Float32Array(a),fo[a]=r),n!==0){i.toArray(r,0);for(let s=1,u=0;s!==n;++s)u+=t,e[s].toArray(r,u)}return r}function lt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ct(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Ki(e,n){let t=uo[n];t===void 0&&(t=new Int32Array(n),uo[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Ku(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Yu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2fv(this.addr,n),ct(t,n)}}function Zu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(lt(t,n))return;e.uniform3fv(this.addr,n),ct(t,n)}}function ju(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4fv(this.addr,n),ct(t,n)}}function Qu(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ct(t,n)}else{if(lt(t,i))return;mo.set(i),e.uniformMatrix2fv(this.addr,!1,mo),ct(t,i)}}function Ju(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ct(t,n)}else{if(lt(t,i))return;ho.set(i),e.uniformMatrix3fv(this.addr,!1,ho),ct(t,i)}}function ep(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ct(t,n)}else{if(lt(t,i))return;po.set(i),e.uniformMatrix4fv(this.addr,!1,po),ct(t,i)}}function tp(e,n){const t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function np(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2iv(this.addr,n),ct(t,n)}}function ip(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(lt(t,n))return;e.uniform3iv(this.addr,n),ct(t,n)}}function ap(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4iv(this.addr,n),ct(t,n)}}function rp(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function op(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2uiv(this.addr,n),ct(t,n)}}function sp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(lt(t,n))return;e.uniform3uiv(this.addr,n),ct(t,n)}}function lp(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4uiv(this.addr,n),ct(t,n)}}function Yi(e){return e.version===0&&(e.compareFunction=Jo,e.needsUpdate=!0),e}function cp(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?r=Yi(Ds):r=Ls,t.setTexture2D(n||r,a)}function fp(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||Is,a)}function dp(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Yi(Ns):r=Fs,t.setTextureCube(n||r,a)}function up(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||Us,a)}function pp(e){switch(e){case 5126:return Ku;case 35664:return Yu;case 35665:return Zu;case 35666:return ju;case 35674:return Qu;case 35675:return Ju;case 35676:return ep;case 5124:case 35670:return tp;case 35667:case 35671:return np;case 35668:case 35672:return ip;case 35669:case 35673:return ap;case 5125:return rp;case 36294:return op;case 36295:return sp;case 36296:return lp;case 35678:case 36198:case 36298:case 36306:case 35682:return cp;case 35679:case 36299:case 36307:return fp;case 35680:case 36300:case 36308:case 36293:return dp;case 36289:case 36303:case 36311:case 36292:return up}}function hp(e,n){e.uniform1fv(this.addr,n)}function mp(e,n){const t=zn(n,this.size,2);e.uniform2fv(this.addr,t)}function _p(e,n){const t=zn(n,this.size,3);e.uniform3fv(this.addr,t)}function gp(e,n){const t=zn(n,this.size,4);e.uniform4fv(this.addr,t)}function vp(e,n){const t=zn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Sp(e,n){const t=zn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function xp(e,n){const t=zn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Ep(e,n){e.uniform1iv(this.addr,n)}function Mp(e,n){e.uniform2iv(this.addr,n)}function Tp(e,n){e.uniform3iv(this.addr,n)}function Ap(e,n){e.uniform4iv(this.addr,n)}function Rp(e,n){e.uniform1uiv(this.addr,n)}function bp(e,n){e.uniform2uiv(this.addr,n)}function wp(e,n){e.uniform3uiv(this.addr,n)}function Cp(e,n){e.uniform4uiv(this.addr,n)}function yp(e,n,t){const i=this.cache,a=n.length,r=Ki(t,a);lt(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));let s;this.type===e.SAMPLER_2D_SHADOW?s=Yi(Ds):s=Ls;for(let u=0;u!==a;++u)t.setTexture2D(n[u]||s,r[u])}function Pp(e,n,t){const i=this.cache,a=n.length,r=Ki(t,a);lt(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));for(let s=0;s!==a;++s)t.setTexture3D(n[s]||Is,r[s])}function Lp(e,n,t){const i=this.cache,a=n.length,r=Ki(t,a);lt(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Yi(Ns):s=Fs;for(let u=0;u!==a;++u)t.setTextureCube(n[u]||s,r[u])}function Dp(e,n,t){const i=this.cache,a=n.length,r=Ki(t,a);lt(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));for(let s=0;s!==a;++s)t.setTexture2DArray(n[s]||Us,r[s])}function Np(e){switch(e){case 5126:return hp;case 35664:return mp;case 35665:return _p;case 35666:return gp;case 35674:return vp;case 35675:return Sp;case 35676:return xp;case 5124:case 35670:return Ep;case 35667:case 35671:return Mp;case 35668:case 35672:return Tp;case 35669:case 35673:return Ap;case 5125:return Rp;case 36294:return bp;case 36295:return wp;case 36296:return Cp;case 35678:case 36198:case 36298:case 36306:case 35682:return yp;case 35679:case 36299:case 36307:return Pp;case 35680:case 36300:case 36308:case 36293:return Lp;case 36289:case 36303:case 36311:case 36292:return Dp}}class Up{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=pp(t.type)}}class Ip{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Np(t.type)}}class Fp{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let r=0,s=a.length;r!==s;++r){const u=a[r];u.setValue(n,t[u.id],i)}}}const sa=/(\w+)(\])?(\[|\.)?/g;function _o(e,n){e.seq.push(n),e.map[n.id]=n}function Op(e,n,t){const i=e.name,a=i.length;for(sa.lastIndex=0;;){const r=sa.exec(i),s=sa.lastIndex;let u=r[1];const f=r[2]==="]",g=r[3];if(f&&(u=u|0),g===void 0||g==="["&&s+2===a){_o(t,g===void 0?new Up(u,e,n):new Ip(u,e,n));break}else{let v=t.map[u];v===void 0&&(v=new Fp(u),_o(t,v)),t=v}}}class Ci{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const u=n.getActiveUniform(t,s),f=n.getUniformLocation(t,u.name);Op(u,f,this)}const a=[],r=[];for(const s of this.seq)s.type===n.SAMPLER_2D_SHADOW||s.type===n.SAMPLER_CUBE_SHADOW||s.type===n.SAMPLER_2D_ARRAY_SHADOW?a.push(s):r.push(s);a.length>0&&(this.seq=a.concat(r))}setValue(n,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,s=t.length;r!==s;++r){const u=t[r],f=i[u.id];f.needsUpdate!==!1&&u.setValue(n,f.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,r=n.length;a!==r;++a){const s=n[a];s.id in t&&i.push(s)}return i}}function go(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Bp=37297;let Gp=0;function Hp(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let s=a;s<r;s++){const u=s+1;i.push(`${u===n?">":" "} ${u}: ${t[s]}`)}return i.join(`
`)}const vo=new Be;function kp(e){tt._getMatrix(vo,tt.workingColorSpace,e);const n=`mat3( ${vo.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(e)){case ps:return[n,"LinearTransferOETF"];case Xe:return[n,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function So(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const u=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Hp(e.getShaderSource(n),u)}else return r}function zp(e,n){const t=kp(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Vp={[Ms]:"Linear",[Es]:"Reinhard",[xs]:"Cineon",[Ss]:"ACESFilmic",[vs]:"AgX",[gs]:"Neutral",[_s]:"Custom"};function Wp(e,n){const t=Vp[n];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _i=new Ae;function Xp(){tt.getLuminanceCoefficients(_i);const e=_i.x.toFixed(4),n=_i.y.toFixed(4),t=_i.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qp(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qn).join(`
`)}function $p(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Kp(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(n,a),s=r.name;let u=1;r.type===e.FLOAT_MAT2&&(u=2),r.type===e.FLOAT_MAT3&&(u=3),r.type===e.FLOAT_MAT4&&(u=4),t[s]={type:r.type,location:e.getAttribLocation(n,s),locationSize:u}}return t}function Qn(e){return e!==""}function xo(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Eo(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Yp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pa(e){return e.replace(Yp,Zp)}function Zp(e,n){const t=Le[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Pa(t)}const jp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mo(e){return e.replace(jp,Qp)}function Qp(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function To(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const Jp={[ei]:"SHADOWMAP_TYPE_PCF",[jn]:"SHADOWMAP_TYPE_VSM"};function eh(e){return Jp[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const th={[_n]:"ENVMAP_MODE_REFRACTION"};function nh(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":th[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ih={[xc]:"ENVMAP_BLENDING_MULTIPLY",[Sc]:"ENVMAP_BLENDING_MIX",[vc]:"ENVMAP_BLENDING_ADD"};function ah(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":ih[e.combine]||"ENVMAP_BLENDING_NONE"}function rh(e,n,t,i){const a=e.getContext(),r=t.defines;let s=t.vertexShader,u=t.fragmentShader;const f=eh(t),g=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=nh(t),v=ah(t),d=qp(t),x=$p(r),E=a.createProgram();let C,c,l=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(C=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Qn).join(`
`),C.length>0&&(C+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Qn).join(`
`),c.length>0&&(c+=`
`)):(C=[To(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qn).join(`
`),c=[To(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.envMap?"#define "+m:"",t.envMap?"#define "+v:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qt?"#define TONE_MAPPING":"",t.toneMapping!==Qt?Le.tonemapping_pars_fragment:"",t.toneMapping!==Qt?Wp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,zp("linearToOutputTexel",t.outputColorSpace),Xp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qn).join(`
`)),s=Pa(s),s=xo(s,t),s=Eo(s,t),u=Pa(u),u=xo(u,t),u=Eo(u,t),s=Mo(s),u=Mo(u),t.isRawShaderMaterial!==!0&&(l=`#version 300 es
`,C=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,c=["#define varying in",t.glslVersion===no?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===no?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const T=l+C+s,L=l+c+u,w=go(a,a.VERTEX_SHADER,T),P=go(a,a.FRAGMENT_SHADER,L);a.attachShader(E,w),a.attachShader(E,P),t.index0AttributeName!==void 0?a.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(E,0,"position"),a.linkProgram(E);function _(b){if(e.debug.checkShaderErrors){const U=a.getProgramInfoLog(E)||"",z=a.getShaderInfoLog(w)||"",A=a.getShaderInfoLog(P)||"",N=U.trim(),G=z.trim(),W=A.trim();let k=!0,q=!0;if(a.getProgramParameter(E,a.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,E,w,P);else{const H=So(a,w,"vertex"),j=So(a,P,"fragment");Je("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(E,a.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+H+`
`+j)}else N!==""?ze("WebGLProgram: Program Info Log:",N):(G===""||W==="")&&(q=!1);q&&(b.diagnostics={runnable:k,programLog:N,vertexShader:{log:G,prefix:C},fragmentShader:{log:W,prefix:c}})}a.deleteShader(w),a.deleteShader(P),o=new Ci(a,E),S=Kp(a,E)}let o;this.getUniforms=function(){return o===void 0&&_(this),o};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=a.getProgramParameter(E,Bp)),O},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gp++,this.cacheKey=n,this.usedTimes=1,this.program=E,this.vertexShader=w,this.fragmentShader=P,this}let oh=0;class sh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const a=this._getShaderCacheForMaterial(n);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new lh(n),t.set(n,i)),i}}class lh{constructor(n){this.id=oh++,this.code=n,this.usedTimes=0}}function ch(e){return e===In||e===ba||e===wa}function fh(e,n,t,i,a,r){const s=new _c,u=new sh,f=new Set,g=[],m=new Map,v=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(o){return f.add(o),o===0?"uv":`uv${o}`}function E(o,S,O,b,U,z){const A=b.fog,N=U.geometry,G=o.isMeshStandardMaterial||o.isMeshLambertMaterial||o.isMeshPhongMaterial?b.environment:null,W=o.isMeshStandardMaterial||o.isMeshLambertMaterial&&!o.envMap||o.isMeshPhongMaterial&&!o.envMap,k=n.get(o.envMap||G,W),q=d[o.type];let H=i.precision;o.precision!==null&&(H=i.getMaxPrecision(o.precision),H!==o.precision&&ze("WebGLProgram.getParameters:",o.precision,"not supported, using",H,"instead."));const j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ce=j!==void 0?j.length:0;let me=0;N.morphAttributes.position!==void 0&&(me=1),N.morphAttributes.normal!==void 0&&(me=2),N.morphAttributes.color!==void 0&&(me=3);let Ge,Y,pe,ge;if(q){const de=Lt[q];Ge=de.vertexShader,Y=de.fragmentShader}else{Ge=o.vertexShader,Y=o.fragmentShader;const de=u.getVertexShaderStage(o),Ne=u.getFragmentShaderStage(o);u.update(o,de,Ne),pe=de.id,ge=Ne.id}const we=e.getRenderTarget(),_e=e.state.buffers.depth.getReversed(),Ie=U.isInstancedMesh===!0,Et=U.isBatchedMesh===!0,ye=!!o.map,$e=!!o.matcap,Ye=!!k,Fe=Ye&&k.isPMREMTexture===!0,ut=!!o.aoMap,nt=!!o.lightMap,wt=!!o.bumpMap&&o.wireframe===!1,Ze=!!o.normalMap,Ut=!!o.displacementMap,pt=!!o.emissiveMap,At=!!o.metalnessMap,Ct=!!o.roughnessMap,yt=o.anisotropy>0,D=o.clearcoat>0,Pt=o.diffuseRoughness>0,je=o.dispersion>0,Qe=o.retroreflectivity>0,ae=o.iridescence>0,ot=o.sheen>0,Re=o.transmission>0,Pe=yt&&!!o.anisotropyMap,M=D&&!!o.clearcoatMap,p=D&&!!o.clearcoatNormalMap,I=D&&!!o.clearcoatRoughnessMap,Q=Pt&&!!o.diffuseRoughnessMap,Z=ae&&!!o.iridescenceMap,ne=ae&&!!o.iridescenceThicknessMap,re=ot&&!!o.sheenColorMap,$=ot&&!!o.sheenRoughnessMap,K=!!o.specularMap,ie=!!o.specularColorMap,ve=!!o.specularIntensityMap,R=Re&&!!o.transmissionMap,X=Re&&!!o.thicknessMap,J=!!o.gradientMap,te=!!o.alphaMap,le=o.alphaTest>0,fe=!!o.alphaHash,be=!!o.extensions;let ee=Qt;o.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ee=e.toneMapping);const De=Fe?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Me={shaderID:q,shaderType:o.type,shaderName:o.name,vertexShader:Ge,fragmentShader:Y,defines:o.defines,customVertexShaderID:pe,customFragmentShaderID:ge,isRawShaderMaterial:o.isRawShaderMaterial===!0,glslVersion:o.glslVersion,precision:H,batching:Et,batchingColor:Et&&U._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&U.instanceColor!==null,instancingMorph:Ie&&U.morphTexture!==null,outputColorSpace:we===null?e.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!o.alphaToCoverage,map:ye,matcap:$e,envMap:Ye,envMapMode:Ye&&k.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?De.length-1:null,envMapSize:Fe?De[0].width:null,aoMap:ut,lightMap:nt,bumpMap:wt,normalMap:Ze,displacementMap:Ut,emissiveMap:pt,normalMapObjectSpace:Ze&&o.normalMapType===cc,normalMapTangentSpace:Ze&&o.normalMapType===Ar,packedNormalMap:Ze&&o.normalMapType===Ar&&ch(o.normalMap.format),metalnessMap:At,roughnessMap:Ct,anisotropy:yt,anisotropyMap:Pe,clearcoat:D,clearcoatMap:M,clearcoatNormalMap:p,clearcoatRoughnessMap:I,diffuseRoughness:Pt,diffuseRoughnessMap:Q,dispersion:je,retroreflection:Qe,iridescence:ae,iridescenceMap:Z,iridescenceThicknessMap:ne,sheen:ot,sheenColorMap:re,sheenRoughnessMap:$,specularMap:K,specularColorMap:ie,specularIntensityMap:ve,transmission:Re,transmissionMap:R,thicknessMap:X,gradientMap:J,opaque:o.transparent===!1&&o.blending===Ai&&o.alphaToCoverage===!1,alphaMap:te,alphaTest:le,alphaHash:fe,combine:o.combine,mapUv:ye&&x(o.map.channel),aoMapUv:ut&&x(o.aoMap.channel),lightMapUv:nt&&x(o.lightMap.channel),bumpMapUv:wt&&x(o.bumpMap.channel),normalMapUv:Ze&&x(o.normalMap.channel),displacementMapUv:Ut&&x(o.displacementMap.channel),emissiveMapUv:pt&&x(o.emissiveMap.channel),metalnessMapUv:At&&x(o.metalnessMap.channel),roughnessMapUv:Ct&&x(o.roughnessMap.channel),anisotropyMapUv:Pe&&x(o.anisotropyMap.channel),clearcoatMapUv:M&&x(o.clearcoatMap.channel),clearcoatNormalMapUv:p&&x(o.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&x(o.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&x(o.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&x(o.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(o.iridescenceThicknessMap.channel),sheenColorMapUv:re&&x(o.sheenColorMap.channel),sheenRoughnessMapUv:$&&x(o.sheenRoughnessMap.channel),specularMapUv:K&&x(o.specularMap.channel),specularColorMapUv:ie&&x(o.specularColorMap.channel),specularIntensityMapUv:ve&&x(o.specularIntensityMap.channel),transmissionMapUv:R&&x(o.transmissionMap.channel),thicknessMapUv:X&&x(o.thicknessMap.channel),alphaMapUv:te&&x(o.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ze||yt),vertexNormals:!!N.attributes.normal,vertexColors:o.vertexColors,vertexAlphas:o.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(ye||te),fog:!!A,useFog:o.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:o.wireframe===!1&&(o.flatShading===!0||N.attributes.normal===void 0&&Ze===!1&&(o.isMeshLambertMaterial||o.isMeshPhongMaterial||o.isMeshStandardMaterial||o.isMeshPhysicalMaterial)),sizeAttenuation:o.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:_e,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(de=>de.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:o.dithering,shadowMapEnabled:e.shadowMap.enabled&&O.length>0,shadowMapType:e.shadowMap.type,toneMapping:ee,decodeVideoTexture:ye&&o.map.isVideoTexture===!0&&tt.getTransfer(o.map.colorSpace)===Xe,decodeVideoTextureEmissive:pt&&o.emissiveMap.isVideoTexture===!0&&tt.getTransfer(o.emissiveMap.colorSpace)===Xe,premultipliedAlpha:o.premultipliedAlpha,doubleSided:o.side===Dt,flipSided:o.side===St,useDepthPacking:o.depthPacking>=0,depthPacking:o.depthPacking||0,index0AttributeName:o.index0AttributeName,extensionClipCullDistance:be&&o.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&o.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:o.customProgramCacheKey()};return Me.vertexUv1s=f.has(1),Me.vertexUv2s=f.has(2),Me.vertexUv3s=f.has(3),f.clear(),Me}function C(o){const S=[];if(o.shaderID?S.push(o.shaderID):(S.push(o.customVertexShaderID),S.push(o.customFragmentShaderID)),o.defines!==void 0)for(const O in o.defines)S.push(O),S.push(o.defines[O]);return o.isRawShaderMaterial===!1&&(c(S,o),l(S,o)),S.push(o.customProgramCacheKey),S.join()}function c(o,S){o.push(S.precision),o.push(S.outputColorSpace),o.push(S.envMapMode),o.push(S.envMapPMREM),o.push(S.envMapMaxLod),o.push(S.envMapSize),o.push(S.mapUv),o.push(S.alphaMapUv),o.push(S.lightMapUv),o.push(S.aoMapUv),o.push(S.bumpMapUv),o.push(S.normalMapUv),o.push(S.displacementMapUv),o.push(S.emissiveMapUv),o.push(S.metalnessMapUv),o.push(S.roughnessMapUv),o.push(S.anisotropyMapUv),o.push(S.clearcoatMapUv),o.push(S.clearcoatNormalMapUv),o.push(S.clearcoatRoughnessMapUv),o.push(S.diffuseRoughnessMapUv),o.push(S.iridescenceMapUv),o.push(S.iridescenceThicknessMapUv),o.push(S.sheenColorMapUv),o.push(S.sheenRoughnessMapUv),o.push(S.specularMapUv),o.push(S.specularColorMapUv),o.push(S.specularIntensityMapUv),o.push(S.transmissionMapUv),o.push(S.thicknessMapUv),o.push(S.combine),o.push(S.fogExp2),o.push(S.sizeAttenuation),o.push(S.morphTargetsCount),o.push(S.numSunLights),o.push(S.numDirLights),o.push(S.numPointLights),o.push(S.numSpotLights),o.push(S.numSpotLightMaps),o.push(S.numHemiLights),o.push(S.numRectAreaLights),o.push(S.numSunLightShadows),o.push(S.numDirLightShadows),o.push(S.numPointLightShadows),o.push(S.numSpotLightShadows),o.push(S.numSpotLightShadowsWithMaps),o.push(S.numLightProbeGrids),o.push(S.shadowMapType),o.push(S.toneMapping),o.push(S.numClippingPlanes),o.push(S.numClipIntersection),o.push(S.depthPacking)}function l(o,S){s.disableAll(),S.instancing&&s.enable(0),S.instancingColor&&s.enable(1),S.instancingMorph&&s.enable(2),S.matcap&&s.enable(3),S.envMap&&s.enable(4),S.normalMapObjectSpace&&s.enable(5),S.normalMapTangentSpace&&s.enable(6),S.clearcoat&&s.enable(7),S.iridescence&&s.enable(8),S.alphaTest&&s.enable(9),S.vertexColors&&s.enable(10),S.vertexAlphas&&s.enable(11),S.vertexUv1s&&s.enable(12),S.vertexUv2s&&s.enable(13),S.vertexUv3s&&s.enable(14),S.vertexTangents&&s.enable(15),S.anisotropy&&s.enable(16),S.alphaHash&&s.enable(17),S.batching&&s.enable(18),S.dispersion&&s.enable(19),S.retroreflection&&s.enable(24),S.diffuseRoughness&&s.enable(25),S.batchingColor&&s.enable(20),S.gradientMap&&s.enable(21),S.packedNormalMap&&s.enable(22),S.vertexNormals&&s.enable(23),o.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reversedDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),S.numLightProbeGrids>0&&s.enable(22),S.hasPositionAttribute&&s.enable(23),o.push(s.mask)}function T(o){const S=d[o.type];let O;if(S){const b=Lt[S];O=lc.clone(b.uniforms)}else O=o.uniforms;return O}function L(o,S){let O=m.get(S);return O!==void 0?++O.usedTimes:(O=new rh(e,S,o,a),g.push(O),m.set(S,O)),O}function w(o){if(--o.usedTimes===0){const S=g.indexOf(o);g[S]=g[g.length-1],g.pop(),m.delete(o.cacheKey),o.destroy()}}function P(o){u.remove(o)}function _(){u.dispose()}return{getParameters:E,getProgramCacheKey:C,getUniforms:T,acquireProgram:L,releaseProgram:w,releaseShaderCache:P,programs:g,dispose:_}}function dh(){let e=new WeakMap;function n(s){return e.has(s)}function t(s){let u=e.get(s);return u===void 0&&(u={},e.set(s,u)),u}function i(s){e.delete(s)}function a(s,u,f){e.get(s)[u]=f}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function uh(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Ao(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Ro(){const e=[];let n=0;const t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function s(d){let x=0;return d.isInstancedMesh&&(x+=2),d.isSkinnedMesh&&(x+=1),x}function u(d,x,E,C,c,l){let T=e[n];return T===void 0?(T={id:d.id,object:d,geometry:x,material:E,materialVariant:s(d),groupOrder:C,renderOrder:d.renderOrder,z:c,group:l},e[n]=T):(T.id=d.id,T.object=d,T.geometry=x,T.material=E,T.materialVariant=s(d),T.groupOrder=C,T.renderOrder=d.renderOrder,T.z=c,T.group=l),n++,T}function f(d,x,E,C,c,l,T){T.reversedDepth===!0&&(c=-c);const L=u(d,x,E,C,c,l);E.transmission>0?i.push(L):E.transparent===!0?a.push(L):t.push(L)}function g(d,x,E,C,c,l){const T=u(d,x,E,C,c,l);E.transmission>0?i.unshift(T):E.transparent===!0?a.unshift(T):t.unshift(T)}function m(d,x){t.length>1&&t.sort(d||uh),i.length>1&&i.sort(x||Ao),a.length>1&&a.sort(x||Ao)}function v(){for(let d=n,x=e.length;d<x;d++){const E=e[d];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:f,unshift:g,finish:v,sort:m}}function ph(){let e=new WeakMap;function n(i,a){const r=e.get(i);let s;return r===void 0?(s=new Ro,e.set(i,[s])):a>=r.length?(s=new Ro,r.push(s)):s=r[a],s}function t(){e=new WeakMap}return{get:n,dispose:t}}function hh(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new Ae,color:new et};break;case"SpotLight":t={position:new Ae,direction:new Ae,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ae,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ae,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new Ae,halfWidth:new Ae,halfHeight:new Ae};break}return e[n.id]=t,t}}}function mh(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let _h=0;function gh(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function vh(e){const n=new hh,t=mh(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new Ae,r=new Tt,s=new Tt;function u(g){let m=0,v=0,d=0,x=0,E=0,C=0,c=0,l=0,T=0,L=0,w=0,P=0,_=0,o=0,S=0,O=0;g.sort(gh);for(let U=0,z=g.length;U<z;U++){const A=g[U],N=A.color,G=A.intensity,W=A.distance;let k=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===In?k=A.shadow.map.texture:k=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)m+=N.r*G,v+=N.g*G,d+=N.b*G;else if(A.isSunLight){const q=n.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const H=A.shadow,j=t.get(A);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[E]=j,i.sunShadowMap[E]=k;const ce=H.getViewportCount();for(let me=0;me<ce;me++)i.sunShadowMatrix[C+me]=H.getMatrix(me),i.sunShadowCascade[C+me]=H._cascadeData[me];C+=ce,E++}i.sun[x]=q,x++}else if(A.isDirectionalLight){const q=n.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const H=A.shadow,j=t.get(A);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.directionalShadow[c]=j,i.directionalShadowMap[c]=k,i.directionalShadowMatrix[c]=A.shadow.matrix,P++}i.directional[c]=q,c++}else if(A.isSpotLight){const q=n.get(A);q.position.setFromMatrixPosition(A.matrixWorld),q.color.copy(N).multiplyScalar(G),q.distance=W,q.coneCos=Math.cos(A.angle),q.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),q.decay=A.decay,i.spot[T]=q;const H=A.shadow;if(A.map&&(i.spotLightMap[S]=A.map,S++,H.updateMatrices(A),A.castShadow&&O++),i.spotLightMatrix[T]=H.matrix,A.castShadow){const j=t.get(A);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.spotShadow[T]=j,i.spotShadowMap[T]=k,o++}T++}else if(A.isRectAreaLight){const q=n.get(A);q.color.copy(N).multiplyScalar(G),q.halfWidth.set(A.width*.5,0,0),q.halfHeight.set(0,A.height*.5,0),i.rectArea[L]=q,L++}else if(A.isPointLight){const q=n.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),q.distance=A.distance,q.decay=A.decay,A.castShadow){const H=A.shadow,j=t.get(A);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,i.pointShadow[l]=j,i.pointShadowMap[l]=k,i.pointShadowMatrix[l]=A.shadow.matrix,_++}i.point[l]=q,l++}else if(A.isHemisphereLight){const q=n.get(A);q.skyColor.copy(A.color).multiplyScalar(G),q.groundColor.copy(A.groundColor).multiplyScalar(G),i.hemi[w]=q,w++}}L>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=v,i.ambient[2]=d;const b=i.hash;(b.sunLength!==x||b.directionalLength!==c||b.pointLength!==l||b.spotLength!==T||b.rectAreaLength!==L||b.hemiLength!==w||b.numSunShadows!==E||b.numDirectionalShadows!==P||b.numPointShadows!==_||b.numSpotShadows!==o||b.numSpotMaps!==S)&&(i.sun.length=x,i.directional.length=c,i.spot.length=T,i.rectArea.length=L,i.point.length=l,i.hemi.length=w,i.sunShadow.length=E,i.sunShadowMap.length=E,i.sunShadowMatrix.length=C,i.sunShadowCascade.length=C,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=o,i.spotShadowMap.length=o,i.spotLightMatrix.length=o+S-O,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=O,b.sunLength=x,b.directionalLength=c,b.pointLength=l,b.spotLength=T,b.rectAreaLength=L,b.hemiLength=w,b.numSunShadows=E,b.numDirectionalShadows=P,b.numPointShadows=_,b.numSpotShadows=o,b.numSpotMaps=S,i.version=_h++)}function f(g,m){let v=0,d=0,x=0,E=0,C=0,c=0;const l=m.matrixWorldInverse;for(let T=0,L=g.length;T<L;T++){const w=g[T];if(w.isSunLight){const P=i.sun[v];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(l),v++}else if(w.isDirectionalLight){const P=i.directional[d];P.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(a),P.direction.transformDirection(l),d++}else if(w.isSpotLight){const P=i.spot[E];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(l),P.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(a),P.direction.transformDirection(l),E++}else if(w.isRectAreaLight){const P=i.rectArea[C];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(l),s.identity(),r.copy(w.matrixWorld),r.premultiply(l),s.extractRotation(r),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(s),P.halfHeight.applyMatrix4(s),C++}else if(w.isPointLight){const P=i.point[x];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(l),x++}else if(w.isHemisphereLight){const P=i.hemi[c];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(l),c++}}}return{setup:u,setupView:f,state:i}}function bo(e){const n=new vh(e),t=[],i=[],a=[];function r(v){m.camera=v,t.length=0,i.length=0,a.length=0}function s(v){v.isLightProbeGrid?a.push(v):t.push(v)}function u(v){i.push(v)}function f(){n.setup(t),a.sort((v,d)=>v.priority-d.priority||v.id-d.id)}function g(v){n.setupView(t,v)}const m={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:m,setupLights:f,setupLightsView:g,pushLight:s,pushShadow:u}}function Sh(e){let n=new WeakMap;function t(a,r=0){const s=n.get(a);let u;return s===void 0?(u=new bo(e),n.set(a,[u])):r>=s.length?(u=new bo(e),s.push(u)):u=s[r],u}function i(){n=new WeakMap}return{get:t,dispose:i}}const xh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eh=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Mh=[new Ae(1,0,0),new Ae(-1,0,0),new Ae(0,1,0),new Ae(0,-1,0),new Ae(0,0,1),new Ae(0,0,-1)],Th=[new Ae(0,-1,0),new Ae(0,-1,0),new Ae(0,0,1),new Ae(0,0,-1),new Ae(0,-1,0),new Ae(0,-1,0)],wo=new Tt,qn=new Ae,la=new Ae;function Ah(e,n,t){let i=new ui;const a=new ht,r=new ht,s=new dt,u=new Ya,f=new Xl,g={},m=t.maxTextureSize,v={[Un]:St,[St]:Un,[Dt]:Dt},d=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:xh,fragmentShader:Eh}),x=d.clone();x.defines.HORIZONTAL_PASS=1;const E=new Yt;E.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new xt(E,d),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ei;let l=this.type;this.render=function(_,o,S){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||_.length===0)return;this.type===ql&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ei);const O=e.getRenderTarget(),b=e.getActiveCubeFace(),U=e.getActiveMipmapLevel(),z=e.state;z.setBlending(bn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const A=l!==this.type;A&&o.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(G=>G.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,G=_.length;N<G;N++){const W=_[N],k=W.shadow;if(k===void 0){ze("WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;a.copy(k.mapSize);const q=k.getFrameExtents();a.multiply(q),r.copy(k.mapSize),(a.x>m||a.y>m)&&(a.x>m&&(r.x=Math.floor(m/q.x),a.x=r.x*q.x,k.mapSize.x=r.x),a.y>m&&(r.y=Math.floor(m/q.y),a.y=r.y*q.y,k.mapSize.y=r.y));const H=e.state.buffers.depth.getReversed();if(k.camera._reversedDepth=H,k.map===null||A===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===jn){if(W.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new kt(a.x,a.y,{format:In,type:Jt,minFilter:Nt,magFilter:Nt,generateMipmaps:!1}),k.map.texture.name=W.name+".shadowMap",k.map.depthTexture=new Fn(a.x,a.y,Ot),k.map.depthTexture.name=W.name+".shadowMapDepth",k.map.depthTexture.format=On,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Rt,k.map.depthTexture.magFilter=Rt}else W.isPointLight?(k.map=new Ja(a.x),k.map.depthTexture=new es(a.x,on)):(k.map=new kt(a.x,a.y),k.map.depthTexture=new Fn(a.x,a.y,on)),k.map.depthTexture.name=W.name+".shadowMap",k.map.depthTexture.format=On,this.type===ei?(k.map.depthTexture.compareFunction=H?Qo:Ka,k.map.depthTexture.minFilter=Nt,k.map.depthTexture.magFilter=Nt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Rt,k.map.depthTexture.magFilter=Rt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==a.x||k.map.height!==a.y)&&k.map.setSize(a.x,a.y);const j=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();W.isPointLight!==!0&&k.updateMatrices(W,S);const ce=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let me=0;me<j;me++){const Ge=k.getCamera(me);if(W.isPointLight){const Y=k.camera,pe=k.matrix,ge=W.distance||Y.far;ge!==Y.far&&(Y.far=ge,Y.updateProjectionMatrix()),qn.setFromMatrixPosition(W.matrixWorld),Y.position.copy(qn),la.copy(Y.position),la.add(Mh[me]),Y.up.copy(Th[me]),Y.lookAt(la),Y.updateMatrixWorld(),pe.makeTranslation(-qn.x,-qn.y,-qn.z),wo.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(wo,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)e.setRenderTarget(k.map,me),e.clear();else{me===0&&(e.setRenderTarget(k.map),e.clear());const Y=k.getViewport(me);s.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),z.viewport(s)}i=k.getFrustum(me),w(o,S,Ge,W,ce,this.type)}k.isPointLightShadow!==!0&&this.type===jn&&T(k,S),k.needsUpdate=!1}l=this.type,c.needsUpdate=!1,e.setRenderTarget(O,b,U)};function T(_,o){const S=n.update(C);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,x.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,x.needsUpdate=!0),_.mapPass===null?_.mapPass=new kt(a.x,a.y,{format:In,type:Jt}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,e.setRenderTarget(_.mapPass),e.clear(),e.renderBufferDirect(o,null,S,d,C,null),x.uniforms.shadow_pass.value=_.mapPass.texture,x.uniforms.resolution.value.set(_.map.width,_.map.height),x.uniforms.radius.value=_.radius,e.setRenderTarget(_.map),e.clear(),e.renderBufferDirect(o,null,S,x,C,null)}function L(_,o,S,O){let b=null;const U=S.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(U!==void 0)b=U;else if(b=S.isPointLight===!0?f:u,e.localClippingEnabled&&o.clipShadows===!0&&Array.isArray(o.clippingPlanes)&&o.clippingPlanes.length!==0||o.displacementMap&&o.displacementScale!==0||o.alphaMap&&o.alphaTest>0||o.map&&o.alphaTest>0||o.alphaToCoverage===!0){const z=b.uuid,A=o.uuid;let N=g[z];N===void 0&&(N={},g[z]=N);let G=N[A];G===void 0&&(G=b.clone(),N[A]=G,o.addEventListener("dispose",P)),b=G}if(b.visible=o.visible,b.wireframe=o.wireframe,O===jn?b.side=o.shadowSide!==null?o.shadowSide:o.side:b.side=o.shadowSide!==null?o.shadowSide:v[o.side],b.alphaMap=o.alphaMap,b.alphaTest=o.alphaToCoverage===!0?.5:o.alphaTest,b.map=o.map,b.clipShadows=o.clipShadows,b.clippingPlanes=o.clippingPlanes,b.clipIntersection=o.clipIntersection,b.displacementMap=o.displacementMap,b.displacementScale=o.displacementScale,b.displacementBias=o.displacementBias,b.wireframeLinewidth=o.wireframeLinewidth,b.linewidth=o.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const z=e.properties.get(b);z.light=S}return b}function w(_,o,S,O,b,U){if(_.visible===!1)return;if(_.layers.test(b)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&U===jn)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,_.matrixWorld);const N=n.update(_),G=_.material;if(Array.isArray(G)){const W=N.groups;for(let k=0,q=W.length;k<q;k++){const H=W[k],j=G[H.materialIndex];if(j&&j.visible){const ce=L(_,j,O,U);_.onBeforeShadow(e,_,o,S,N,ce,H),e.renderBufferDirect(S,null,N,ce,_,H),_.onAfterShadow(e,_,o,S,N,ce,H)}}}else if(G.visible){const W=L(_,G,O,U);_.onBeforeShadow(e,_,o,S,N,W,null),e.renderBufferDirect(S,null,N,W,_,null),_.onAfterShadow(e,_,o,S,N,W,null)}}const A=_.children;for(let N=0,G=A.length;N<G;N++)w(A[N],o,S,O,b,U)}function P(_){_.target.removeEventListener("dispose",P);for(const S in g){const O=g[S],b=_.target.uuid;b in O&&(O[b].dispose(),delete O[b])}}}function Rh(e,n){function t(){let R=!1;const X=new dt;let J=null;const te=new dt(0,0,0,0);return{setMask:function(le){J!==le&&!R&&(e.colorMask(le,le,le,le),J=le)},setLocked:function(le){R=le},setClear:function(le,fe,be,ee,De){De===!0&&(le*=ee,fe*=ee,be*=ee),X.set(le,fe,be,ee),te.equals(X)===!1&&(e.clearColor(le,fe,be,ee),te.copy(X))},reset:function(){R=!1,J=null,te.set(-1,0,0,0)}}}function i(){let R=!1,X=!1,J=null,te=null,le=null;return{setReversed:function(fe){if(X!==fe){const be=n.get("EXT_clip_control");fe?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),X=fe;const ee=le;le=null,this.setClear(ee)}},getReversed:function(){return X},setTest:function(fe){fe?_e(e.DEPTH_TEST):Ie(e.DEPTH_TEST)},setMask:function(fe){J!==fe&&!R&&(e.depthMask(fe),J=fe)},setFunc:function(fe){if(X&&(fe=Tc[fe]),te!==fe){switch(fe){case ac:e.depthFunc(e.NEVER);break;case ic:e.depthFunc(e.ALWAYS);break;case nc:e.depthFunc(e.LESS);break;case Sr:e.depthFunc(e.LEQUAL);break;case tc:e.depthFunc(e.EQUAL);break;case ec:e.depthFunc(e.GEQUAL);break;case Jl:e.depthFunc(e.GREATER);break;case Ql:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}te=fe}},setLocked:function(fe){R=fe},setClear:function(fe){le!==fe&&(le=fe,X&&(fe=1-fe),e.clearDepth(fe))},reset:function(){R=!1,J=null,te=null,le=null,X=!1}}}function a(){let R=!1,X=null,J=null,te=null,le=null,fe=null,be=null,ee=null,De=null;return{setTest:function(Me){R||(Me?_e(e.STENCIL_TEST):Ie(e.STENCIL_TEST))},setMask:function(Me){X!==Me&&!R&&(e.stencilMask(Me),X=Me)},setFunc:function(Me,de,Ne){(J!==Me||te!==de||le!==Ne)&&(e.stencilFunc(Me,de,Ne),J=Me,te=de,le=Ne)},setOp:function(Me,de,Ne){(fe!==Me||be!==de||ee!==Ne)&&(e.stencilOp(Me,de,Ne),fe=Me,be=de,ee=Ne)},setLocked:function(Me){R=Me},setClear:function(Me){De!==Me&&(e.clearStencil(Me),De=Me)},reset:function(){R=!1,X=null,J=null,te=null,le=null,fe=null,be=null,ee=null,De=null}}}const r=new t,s=new i,u=new a;let f={};const g=new WeakMap;let m={},v={},d={},x=new WeakMap,E=[],C=null,c=!1,l=null,T=null,L=null,w=null,P=null,_=null,o=null,S=new et(0,0,0),O=0,b=!1,U=null,z=null,A=null,N=null,G=null;const W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,q=0;const H=e.getParameter(e.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=q>=2);let j=null,ce={};const me=e.getParameter(e.SCISSOR_BOX),Ge=e.getParameter(e.VIEWPORT),Y=new dt().fromArray(me),pe=new dt().fromArray(Ge);function ge(R,X,J,te){const le=new Uint8Array(4),fe=e.createTexture();e.bindTexture(R,fe),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let be=0;be<J;be++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(X,0,e.RGBA,1,1,te,0,e.RGBA,e.UNSIGNED_BYTE,le):e.texImage2D(X+be,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,le);return fe}const we={};we[e.TEXTURE_2D]=ge(e.TEXTURE_2D,e.TEXTURE_2D,1),we[e.TEXTURE_CUBE_MAP]=ge(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[e.TEXTURE_2D_ARRAY]=ge(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),we[e.TEXTURE_3D]=ge(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),u.setClear(0),_e(e.DEPTH_TEST),s.setFunc(Sr),Ze(!1),Ut(Er),_e(e.CULL_FACE),nt(bn);function _e(R){m[R]!==!0&&(e.enable(R),m[R]=!0)}function Ie(R){m[R]!==!1&&(e.disable(R),m[R]=!1)}function Et(R,X){return R===e.FRAMEBUFFER?d[e.DRAW_FRAMEBUFFER]===X&&d[e.READ_FRAMEBUFFER]===X?!1:(e.bindFramebuffer(e.FRAMEBUFFER,X),d[e.DRAW_FRAMEBUFFER]=X,d[e.READ_FRAMEBUFFER]=X,!0):d[R]===X?!1:(e.bindFramebuffer(R,X),d[R]=X,!0)}function ye(R){return R===e.FRAMEBUFFER&&(R=e.DRAW_FRAMEBUFFER),d[R]||null}function $e(R,X){let J=E,te=!1;if(R){J=x.get(X),J===void 0&&(J=[],x.set(X,J));const le=R.textures;if(J.length!==le.length||J[0]!==e.COLOR_ATTACHMENT0){for(let fe=0,be=le.length;fe<be;fe++)J[fe]=e.COLOR_ATTACHMENT0+fe;J.length=le.length,te=!0}}else J[0]!==e.BACK&&(J[0]=e.BACK,te=!0);te&&e.drawBuffers(J)}function Ye(R){return C!==R?(e.useProgram(R),C=R,!0):!1}const Fe={[Xn]:e.FUNC_ADD,[xl]:e.FUNC_SUBTRACT,[Sl]:e.FUNC_REVERSE_SUBTRACT};Fe[Ac]=e.MIN,Fe[Rc]=e.MAX;const ut={[Il]:e.ZERO,[Ul]:e.ONE,[Nl]:e.SRC_COLOR,[Dl]:e.SRC_ALPHA,[Ll]:e.SRC_ALPHA_SATURATE,[Pl]:e.DST_COLOR,[yl]:e.DST_ALPHA,[Cl]:e.ONE_MINUS_SRC_COLOR,[wl]:e.ONE_MINUS_SRC_ALPHA,[bl]:e.ONE_MINUS_DST_COLOR,[Rl]:e.ONE_MINUS_DST_ALPHA,[Al]:e.CONSTANT_COLOR,[Tl]:e.ONE_MINUS_CONSTANT_COLOR,[Ml]:e.CONSTANT_ALPHA,[El]:e.ONE_MINUS_CONSTANT_ALPHA};function nt(R,X,J,te,le,fe,be,ee,De,Me){if(R===bn){c===!0&&(Ie(e.BLEND),c=!1);return}if(c===!1&&(_e(e.BLEND),c=!0),R!==sc){if(R!==l||Me!==b){if((T!==Xn||P!==Xn)&&(e.blendEquation(e.FUNC_ADD),T=Xn,P=Xn),Me)switch(R){case Ai:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ra:e.blendFunc(e.ONE,e.ONE);break;case Tr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Mr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Je("WebGLState: Invalid blending: ",R);break}else switch(R){case Ai:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ra:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Tr:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mr:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",R);break}L=null,w=null,_=null,o=null,S.set(0,0,0),O=0,l=R,b=Me}return}le=le||X,fe=fe||J,be=be||te,(X!==T||le!==P)&&(e.blendEquationSeparate(Fe[X],Fe[le]),T=X,P=le),(J!==L||te!==w||fe!==_||be!==o)&&(e.blendFuncSeparate(ut[J],ut[te],ut[fe],ut[be]),L=J,w=te,_=fe,o=be),(ee.equals(S)===!1||De!==O)&&(e.blendColor(ee.r,ee.g,ee.b,De),S.copy(ee),O=De),l=R,b=!1}function wt(R,X){R.side===Dt?Ie(e.CULL_FACE):_e(e.CULL_FACE);let J=R.side===St;X&&(J=!J),Ze(J),R.blending===Ai&&R.transparent===!1?nt(bn):nt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),s.setFunc(R.depthFunc),s.setTest(R.depthTest),s.setMask(R.depthWrite),r.setMask(R.colorWrite);const te=R.stencilWrite;u.setTest(te),te&&(u.setMask(R.stencilWriteMask),u.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),u.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),At(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?_e(e.SAMPLE_ALPHA_TO_COVERAGE):Ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(R){U!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),U=R)}function Ut(R){R!==rc?(_e(e.CULL_FACE),R!==z&&(R===Er?e.cullFace(e.BACK):R===oc?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ie(e.CULL_FACE),z=R}function pt(R){R!==A&&(k&&e.lineWidth(R),A=R)}function At(R,X,J){R?(_e(e.POLYGON_OFFSET_FILL),(N!==X||G!==J)&&(N=X,G=J,s.getReversed()&&(X=-X,J=-J),e.polygonOffset(X,J))):Ie(e.POLYGON_OFFSET_FILL)}function Ct(R){R?_e(e.SCISSOR_TEST):Ie(e.SCISSOR_TEST)}function yt(R){R===void 0&&(R=e.TEXTURE0+W-1),j!==R&&(e.activeTexture(R),j=R)}function D(R,X,J){J===void 0&&(j===null?J=e.TEXTURE0+W-1:J=j);let te=ce[J];te===void 0&&(te={type:void 0,texture:void 0},ce[J]=te),(te.type!==R||te.texture!==X)&&(j!==J&&(e.activeTexture(J),j=J),e.bindTexture(R,X||we[R]),te.type=R,te.texture=X)}function Pt(){const R=ce[j];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function je(){try{e.compressedTexImage2D(...arguments)}catch(R){Je("WebGLState:",R)}}function Qe(){try{e.compressedTexImage3D(...arguments)}catch(R){Je("WebGLState:",R)}}function ae(){try{e.texSubImage2D(...arguments)}catch(R){Je("WebGLState:",R)}}function ot(){try{e.texSubImage3D(...arguments)}catch(R){Je("WebGLState:",R)}}function Re(){try{e.compressedTexSubImage2D(...arguments)}catch(R){Je("WebGLState:",R)}}function Pe(){try{e.compressedTexSubImage3D(...arguments)}catch(R){Je("WebGLState:",R)}}function M(){try{e.texStorage2D(...arguments)}catch(R){Je("WebGLState:",R)}}function p(){try{e.texStorage3D(...arguments)}catch(R){Je("WebGLState:",R)}}function I(){try{e.texImage2D(...arguments)}catch(R){Je("WebGLState:",R)}}function Q(){try{e.texImage3D(...arguments)}catch(R){Je("WebGLState:",R)}}function Z(R){return v[R]!==void 0?v[R]:e.getParameter(R)}function ne(R,X){v[R]!==X&&(e.pixelStorei(R,X),v[R]=X)}function re(R){Y.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),Y.copy(R))}function $(R){pe.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),pe.copy(R))}function K(R,X){let J=g.get(X);J===void 0&&(J=new WeakMap,g.set(X,J));let te=J.get(R);te===void 0&&(te=e.getUniformBlockIndex(X,R.name),e.uniformBlockBinding(X,te,te),J.set(R,te))}function ie(R,X,J){const le=g.get(X).get(R);f[le]!==J&&(e.bindBufferBase(e.UNIFORM_BUFFER,le,J),f[le]=J)}function ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),m={},v={},j=null,ce={},d={},f={},x=new WeakMap,E=[],C=null,c=!1,l=null,T=null,L=null,w=null,P=null,_=null,o=null,S=new et(0,0,0),O=0,b=!1,U=null,z=null,A=null,N=null,G=null,Y.set(0,0,e.canvas.width,e.canvas.height),pe.set(0,0,e.canvas.width,e.canvas.height),r.reset(),s.reset(),u.reset()}return{buffers:{color:r,depth:s,stencil:u},enable:_e,disable:Ie,bindFramebuffer:Et,getBoundFramebuffer:ye,drawBuffers:$e,useProgram:Ye,setBlending:nt,setMaterial:wt,setFlipSided:Ze,setCullFace:Ut,setLineWidth:pt,setPolygonOffset:At,setScissorTest:Ct,activeTexture:yt,bindTexture:D,unbindTexture:Pt,compressedTexImage2D:je,compressedTexImage3D:Qe,texImage2D:I,texImage3D:Q,pixelStorei:ne,getParameter:Z,updateUBOMapping:K,uniformBlockBinding:ie,texStorage2D:M,texStorage3D:p,texSubImage2D:ae,texSubImage3D:ot,compressedTexSubImage2D:Re,compressedTexSubImage3D:Pe,scissor:re,viewport:$,reset:ve}}function bh(e,n,t,i,a,r,s){const u=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new ht,m=new WeakMap,v=new Set;let d;const x=new WeakMap,E=new Set,C=new FinalizationRegistry(M=>E.delete(M));let c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(M,p){return c?new OffscreenCanvas(M,p):gc("canvas")}function T(M,p,I){let Q=1;const Z=Pe(M);if((Z.width>I||Z.height>I)&&(Q=I/Math.max(Z.width,Z.height)),Q<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const ne=Math.floor(Q*Z.width),re=Math.floor(Q*Z.height);d===void 0&&(d=l(ne,re));const $=p?l(ne,re):d;return $.width=ne,$.height=re,$.getContext("2d").drawImage(M,0,0,ne,re),ze("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ne+"x"+re+")."),$}else return"data"in M&&ze("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),M;return M}function L(M){return M.type===Ot&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function w(M){e.generateMipmap(M)}function P(M){return M.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?e.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(M,p,I,Q,Z,ne=!1){if(M!==null){if(e[M]!==void 0)return e[M];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let re;Q&&(re=n.get("EXT_texture_norm16"),re||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=p;if(p===e.RED&&(I===e.FLOAT&&($=e.R32F),I===e.HALF_FLOAT&&($=e.R16F),I===e.UNSIGNED_BYTE&&($=e.R8),I===e.UNSIGNED_SHORT&&re&&($=re.R16_EXT),I===e.SHORT&&re&&($=re.R16_SNORM_EXT)),p===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&($=e.R8UI),I===e.UNSIGNED_SHORT&&($=e.R16UI),I===e.UNSIGNED_INT&&($=e.R32UI),I===e.BYTE&&($=e.R8I),I===e.SHORT&&($=e.R16I),I===e.INT&&($=e.R32I)),p===e.RG&&(I===e.FLOAT&&($=e.RG32F),I===e.HALF_FLOAT&&($=e.RG16F),I===e.UNSIGNED_BYTE&&($=e.RG8),I===e.UNSIGNED_SHORT&&re&&($=re.RG16_EXT),I===e.SHORT&&re&&($=re.RG16_SNORM_EXT)),p===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&($=e.RG8UI),I===e.UNSIGNED_SHORT&&($=e.RG16UI),I===e.UNSIGNED_INT&&($=e.RG32UI),I===e.BYTE&&($=e.RG8I),I===e.SHORT&&($=e.RG16I),I===e.INT&&($=e.RG32I)),p===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&($=e.RGB8UI),I===e.UNSIGNED_SHORT&&($=e.RGB16UI),I===e.UNSIGNED_INT&&($=e.RGB32UI),I===e.BYTE&&($=e.RGB8I),I===e.SHORT&&($=e.RGB16I),I===e.INT&&($=e.RGB32I)),p===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&($=e.RGBA8UI),I===e.UNSIGNED_SHORT&&($=e.RGBA16UI),I===e.UNSIGNED_INT&&($=e.RGBA32UI),I===e.BYTE&&($=e.RGBA8I),I===e.SHORT&&($=e.RGBA16I),I===e.INT&&($=e.RGBA32I)),p===e.RGB&&(I===e.UNSIGNED_SHORT&&re&&($=re.RGB16_EXT),I===e.SHORT&&re&&($=re.RGB16_SNORM_EXT),I===e.UNSIGNED_INT_5_9_9_9_REV&&($=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&($=e.R11F_G11F_B10F)),p===e.RGBA){const K=ne?ps:tt.getTransfer(Z);I===e.FLOAT&&($=e.RGBA32F),I===e.HALF_FLOAT&&($=e.RGBA16F),I===e.UNSIGNED_BYTE&&($=K===Xe?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT&&re&&($=re.RGBA16_EXT),I===e.SHORT&&re&&($=re.RGBA16_SNORM_EXT),I===e.UNSIGNED_SHORT_4_4_4_4&&($=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&($=e.RGB5_A1)}return($===e.R16F||$===e.R32F||$===e.RG16F||$===e.RG32F||$===e.RGBA16F||$===e.RGBA32F)&&n.get("EXT_color_buffer_float"),$}function o(M,p){let I;return M?p===null||p===on||p===Bn?I=e.DEPTH24_STENCIL8:p===Ot?I=e.DEPTH32F_STENCIL8:p===ri&&(I=e.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):p===null||p===on||p===Bn?I=e.DEPTH_COMPONENT24:p===Ot?I=e.DEPTH_COMPONENT32F:p===ri&&(I=e.DEPTH_COMPONENT16),I}function S(M,p){return L(M)===!0||M.isFramebufferTexture&&M.minFilter!==Rt&&M.minFilter!==Nt?Math.log2(Math.max(p.width,p.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?p.mipmaps.length:1}function O(M){const p=new WeakRef(M);i.get(M).__ref=p,E.add(p),C.register(M,p,p)}function b(M){const p=i.get(M).__ref;p!==void 0&&(E.delete(p),C.unregister(p))}function U(M){A(M.target)}function z(M){N(M.target)}function A(M){M.removeEventListener("dispose",U),b(M),W(M),M.isVideoTexture&&m.delete(M),M.isHTMLTexture&&v.delete(M)}function N(M){M.removeEventListener("dispose",z),b(M),q(M)}function G(){for(const M of E){const p=M.deref();p!==void 0&&(p.isRenderTarget===!0?N(p):A(p))}E.clear(),v.clear()}function W(M){const p=i.get(M);if(p.__webglInit===void 0)return;const I=M.source,Q=x.get(I);if(Q){const Z=Q[p.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&k(M),Object.keys(Q).length===0&&x.delete(I)}i.remove(M)}function k(M){const p=i.get(M);e.deleteTexture(p.__webglTexture);const I=M.source,Q=x.get(I);delete Q[p.__cacheKey],s.memory.textures--}function q(M){const p=i.get(M);p.__depthDisposeCallback&&p.__depthDisposeCallback();const I=M.depthTexture;if(I&&I.renderTarget===M&&A(I),M.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(p.__webglFramebuffer[Z]))for(let ne=0;ne<p.__webglFramebuffer[Z].length;ne++)e.deleteFramebuffer(p.__webglFramebuffer[Z][ne]);else e.deleteFramebuffer(p.__webglFramebuffer[Z]);p.__webglDepthbuffer&&e.deleteRenderbuffer(p.__webglDepthbuffer[Z])}else{if(Array.isArray(p.__webglFramebuffer))for(let Z=0;Z<p.__webglFramebuffer.length;Z++)e.deleteFramebuffer(p.__webglFramebuffer[Z]);else e.deleteFramebuffer(p.__webglFramebuffer);if(p.__webglDepthbuffer&&e.deleteRenderbuffer(p.__webglDepthbuffer),p.__webglMultisampledFramebuffer&&e.deleteFramebuffer(p.__webglMultisampledFramebuffer),p.__webglColorRenderbuffer)for(let Z=0;Z<p.__webglColorRenderbuffer.length;Z++)p.__webglColorRenderbuffer[Z]&&e.deleteRenderbuffer(p.__webglColorRenderbuffer[Z]);p.__webglDepthRenderbuffer&&e.deleteRenderbuffer(p.__webglDepthRenderbuffer)}const Q=M.textures;for(let Z=0,ne=Q.length;Z<ne;Z++){const re=i.get(Q[Z]);re.__webglTexture&&(e.deleteTexture(re.__webglTexture),s.memory.textures--),i.remove(Q[Z])}i.remove(M)}let H=0;function j(){H=0}function ce(){return H}function me(M){H=M}function Ge(){const M=H;return M>=a.maxTextures&&ze("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+a.maxTextures),H+=1,M}function Y(M){const p=[];return p.push(M.wrapS),p.push(M.wrapT),p.push(M.wrapR||0),p.push(M.magFilter),p.push(M.minFilter),p.push(M.anisotropy),p.push(M.internalFormat),p.push(M.format),p.push(M.type),p.push(M.generateMipmaps),p.push(M.mipmapsAutoUpdate),p.push(M.premultiplyAlpha),p.push(M.flipY),p.push(M.unpackAlignment),p.push(M.colorSpace),p.join()}function pe(M,p){const I=i.get(M);if(M.isVideoTexture&&ot(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&I.__version!==M.version){const Q=M.image;if(Q===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(I,M,p);return}}else M.isExternalTexture&&(I.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+p)}function ge(M,p){const I=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&I.__version!==M.version){nt(I,M,p);return}else M.isExternalTexture&&(I.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+p)}function we(M,p){const I=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&I.__version!==M.version){nt(I,M,p);return}t.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+p)}function _e(M,p){const I=i.get(M);if(M.version>0&&I.__version!==M.version){wt(I,M,p);return}t.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+p)}const Ie={[Ol]:e.REPEAT,[Ta]:e.CLAMP_TO_EDGE,[Fl]:e.MIRRORED_REPEAT},Et={[Rt]:e.NEAREST,[ea]:e.NEAREST_MIPMAP_NEAREST,[xr]:e.NEAREST_MIPMAP_LINEAR,[Nt]:e.LINEAR,[Bl]:e.LINEAR_MIPMAP_NEAREST,[ai]:e.LINEAR_MIPMAP_LINEAR},ye={[Vl]:e.NEVER,[Jo]:e.ALWAYS,[zl]:e.LESS,[Ka]:e.LEQUAL,[kl]:e.EQUAL,[Qo]:e.GEQUAL,[Hl]:e.GREATER,[Gl]:e.NOTEQUAL};function $e(M,p){let I=p.magFilter,Q=p.minFilter;if(p.type===Ot&&p.format!==On&&p.format!==nn&&n.has("OES_texture_float_linear")===!1&&((I!==Rt||Q!==Rt&&Q!==ea)&&ns("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=Rt,Q=Q!==Rt&&Q!==Nt&&p.mipmaps.length>0?ea:Rt),e.texParameteri(M,e.TEXTURE_WRAP_S,Ie[p.wrapS]),e.texParameteri(M,e.TEXTURE_WRAP_T,Ie[p.wrapT]),(M===e.TEXTURE_3D||M===e.TEXTURE_2D_ARRAY)&&e.texParameteri(M,e.TEXTURE_WRAP_R,Ie[p.wrapR]),e.texParameteri(M,e.TEXTURE_MAG_FILTER,Et[I]),e.texParameteri(M,e.TEXTURE_MIN_FILTER,Et[Q]),p.compareFunction&&(e.texParameteri(M,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(M,e.TEXTURE_COMPARE_FUNC,ye[p.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(p.magFilter===Rt||p.minFilter!==xr&&p.minFilter!==ai||p.type===Ot&&n.has("OES_texture_float_linear")===!1)return;if(p.anisotropy>1||i.get(p).__currentAnisotropy){const Z=n.get("EXT_texture_filter_anisotropic");e.texParameterf(M,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(p.anisotropy,a.getMaxAnisotropy())),i.get(p).__currentAnisotropy=p.anisotropy}}}function Ye(M,p){let I=!1;M.__webglInit===void 0&&(M.__webglInit=!0,p.addEventListener("dispose",U),O(p));const Q=p.source;let Z=x.get(Q);Z===void 0&&(Z={},x.set(Q,Z));const ne=Y(p);if(ne!==M.__cacheKey){Z[ne]===void 0&&(Z[ne]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,I=!0),Z[ne].usedTimes++;const re=Z[M.__cacheKey];re!==void 0&&(Z[M.__cacheKey].usedTimes--,re.usedTimes===0&&k(p)),M.__cacheKey=ne,M.__webglTexture=Z[ne].texture}return I}function Fe(M,p,I){return Math.floor(Math.floor(M/I)/p)}function ut(M,p,I,Q){const ne=M.updateRanges;if(ne.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,p.width,p.height,I,Q,p.data);else{ne.sort((ve,R)=>ve.start-R.start);let re=0;for(let ve=1;ve<ne.length;ve++){const R=ne[re],X=ne[ve],J=R.start+R.count,te=Fe(X.start,p.width,4),le=Fe(R.start,p.width,4);X.start<=J+1&&te===le&&Fe(X.start+X.count-1,p.width,4)===te?R.count=Math.max(R.count,X.start+X.count-R.start):(++re,ne[re]=X)}ne.length=re+1;const $=t.getParameter(e.UNPACK_ROW_LENGTH),K=t.getParameter(e.UNPACK_SKIP_PIXELS),ie=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,p.width);for(let ve=0,R=ne.length;ve<R;ve++){const X=ne[ve],J=Math.floor(X.start/4),te=Math.ceil(X.count/4),le=J%p.width,fe=Math.floor(J/p.width),be=te,ee=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,le),t.pixelStorei(e.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(e.TEXTURE_2D,0,le,fe,be,ee,I,Q,p.data)}M.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,$),t.pixelStorei(e.UNPACK_SKIP_PIXELS,K),t.pixelStorei(e.UNPACK_SKIP_ROWS,ie)}}function nt(M,p,I){let Q=e.TEXTURE_2D;(p.isDataArrayTexture||p.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),p.isData3DTexture&&(Q=e.TEXTURE_3D);const Z=Ye(M,p),ne=p.source;t.bindTexture(Q,M.__webglTexture,e.TEXTURE0+I);const re=i.get(ne);if(ne.version!==re.__version||Z===!0){if(t.activeTexture(e.TEXTURE0+I),(typeof ImageBitmap<"u"&&p.image instanceof ImageBitmap)===!1){const ee=tt.getPrimaries(tt.workingColorSpace),De=p.colorSpace===xn?null:tt.getPrimaries(p.colorSpace),Me=p.colorSpace===xn||ee===De?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,p.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(e.UNPACK_ALIGNMENT,p.unpackAlignment);let K=T(p.image,!1,a.maxTextureSize);K=Re(p,K);const ie=r.convert(p.format,p.colorSpace),ve=r.convert(p.type);let R=_(p.internalFormat,ie,ve,p.normalized,p.colorSpace,p.isVideoTexture);$e(Q,p);let X;const J=p.mipmaps,te=p.isVideoTexture!==!0,le=re.__version===void 0||Z===!0,fe=ne.dataReady,be=S(p,K);if(p.isDepthTexture)R=o(p.format===nn,p.type),le&&(te?t.texStorage2D(e.TEXTURE_2D,1,R,K.width,K.height):t.texImage2D(e.TEXTURE_2D,0,R,K.width,K.height,0,ie,ve,null));else if(p.isDataTexture)if(J.length>0){te&&le&&t.texStorage2D(e.TEXTURE_2D,be,R,J[0].width,J[0].height);for(let ee=0,De=J.length;ee<De;ee++)X=J[ee],te?fe&&t.texSubImage2D(e.TEXTURE_2D,ee,0,0,X.width,X.height,ie,ve,X.data):t.texImage2D(e.TEXTURE_2D,ee,R,X.width,X.height,0,ie,ve,X.data);p.generateMipmaps=!1}else te?(le&&t.texStorage2D(e.TEXTURE_2D,be,R,K.width,K.height),fe&&ut(p,K,ie,ve)):t.texImage2D(e.TEXTURE_2D,0,R,K.width,K.height,0,ie,ve,K.data);else if(p.isCompressedTexture)if(p.isCompressedArrayTexture){te&&le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,be,R,J[0].width,J[0].height,K.depth);for(let ee=0,De=J.length;ee<De;ee++)if(X=J[ee],p.format!==jt)if(ie!==null)if(te){if(fe)if(p.layerUpdates.size>0){const Me=to(X.width,X.height,p.format,p.type);for(const de of p.layerUpdates){const Ne=X.data.subarray(de*Me/X.data.BYTES_PER_ELEMENT,(de+1)*Me/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,de,X.width,X.height,1,ie,Ne)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,X.width,X.height,K.depth,ie,X.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ee,R,X.width,X.height,K.depth,0,X.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?fe&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,X.width,X.height,K.depth,ie,ve,X.data):t.texImage3D(e.TEXTURE_2D_ARRAY,ee,R,X.width,X.height,K.depth,0,ie,ve,X.data);p.layerUpdates.size>0&&p.clearLayerUpdates()}else{te&&le&&t.texStorage2D(e.TEXTURE_2D,be,R,J[0].width,J[0].height);for(let ee=0,De=J.length;ee<De;ee++)X=J[ee],p.format!==jt?ie!==null?te?fe&&t.compressedTexSubImage2D(e.TEXTURE_2D,ee,0,0,X.width,X.height,ie,X.data):t.compressedTexImage2D(e.TEXTURE_2D,ee,R,X.width,X.height,0,X.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?fe&&t.texSubImage2D(e.TEXTURE_2D,ee,0,0,X.width,X.height,ie,ve,X.data):t.texImage2D(e.TEXTURE_2D,ee,R,X.width,X.height,0,ie,ve,X.data)}else if(p.isDataArrayTexture)if(te){if(le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,be,R,K.width,K.height,K.depth),fe)if(p.layerUpdates.size>0){const ee=to(K.width,K.height,p.format,p.type);for(const De of p.layerUpdates){const Me=K.data.subarray(De*ee/K.data.BYTES_PER_ELEMENT,(De+1)*ee/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,De,K.width,K.height,1,ie,ve,Me)}p.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ie,ve,K.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,R,K.width,K.height,K.depth,0,ie,ve,K.data);else if(p.isData3DTexture)te?(le&&t.texStorage3D(e.TEXTURE_3D,be,R,K.width,K.height,K.depth),fe&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ie,ve,K.data)):t.texImage3D(e.TEXTURE_3D,0,R,K.width,K.height,K.depth,0,ie,ve,K.data);else if(p.isFramebufferTexture){if(le)if(te)t.texStorage2D(e.TEXTURE_2D,be,R,K.width,K.height);else{let ee=K.width,De=K.height;for(let Me=0;Me<be;Me++)t.texImage2D(e.TEXTURE_2D,Me,R,ee,De,0,ie,ve,null),ee>>=1,De>>=1}}else if(p.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){const ee=e.canvas;if(ee.getAttribute("content")!=="drawable"&&ee.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ee){ee.appendChild(K),v.add(p),ee.onpaint=Ne=>{const rt=Ne.changedElements;for(const It of v)rt.includes(It.image)&&(It.needsUpdate=!0)},ee.requestPaint();return}let De;try{De=ee.getElementImageDefaultSize(K)}catch(Ne){if(Ne.name!=="InvalidStateError")throw Ne;ee.requestPaint();return}const Me=Math.ceil(De.width),de=Math.ceil(De.height);if(Me===0||de===0)return;(le||M.__width!==Me||M.__height!==de)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Me,de,0,e.RGBA,e.UNSIGNED_BYTE,null),M.__width=Me,M.__height=de),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,K,{width:Me,height:de}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(J.length>0){if(te&&le){const ee=Pe(J[0]);t.texStorage2D(e.TEXTURE_2D,be,R,ee.width,ee.height)}for(let ee=0,De=J.length;ee<De;ee++)X=J[ee],te?fe&&t.texSubImage2D(e.TEXTURE_2D,ee,0,0,ie,ve,X):t.texImage2D(e.TEXTURE_2D,ee,R,ie,ve,X);p.generateMipmaps=!1}else if(te){if(le){const ee=Pe(K);t.texStorage2D(e.TEXTURE_2D,be,R,ee.width,ee.height)}fe&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,ve,K)}else t.texImage2D(e.TEXTURE_2D,0,R,ie,ve,K);L(p)&&p.mipmapsAutoUpdate===!0&&w(Q),re.__version=ne.version,p.onUpdate&&p.onUpdate(p)}M.__version=p.version}function wt(M,p,I){if(p.image.length!==6)return;const Q=Ye(M,p),Z=p.source;t.bindTexture(e.TEXTURE_CUBE_MAP,M.__webglTexture,e.TEXTURE0+I);const ne=i.get(Z);if(Z.version!==ne.__version||Q===!0){t.activeTexture(e.TEXTURE0+I);const re=tt.getPrimaries(tt.workingColorSpace),$=p.colorSpace===xn?null:tt.getPrimaries(p.colorSpace),K=p.colorSpace===xn||re===$?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,p.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,p.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const ie=p.isCompressedTexture||p.image[0].isCompressedTexture,ve=p.image[0]&&p.image[0].isDataTexture,R=[];for(let de=0;de<6;de++)!ie&&!ve?R[de]=T(p.image[de],!0,a.maxCubemapSize):R[de]=ve?p.image[de].image:p.image[de],R[de]=Re(p,R[de]);const X=R[0],J=r.convert(p.format,p.colorSpace),te=r.convert(p.type);let le=_(p.internalFormat,J,te,p.normalized,p.colorSpace);const fe=p.isVideoTexture!==!0,be=ne.__version===void 0||Q===!0,ee=Z.dataReady;let De=S(p,X);$e(e.TEXTURE_CUBE_MAP,p);let Me;if(p.isDepthTexture){if(le=o(p.format===nn,p.type),be)if(fe)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,le,X.width,X.height);else for(let de=0;de<6;de++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,le,X.width,X.height,0,J,te,null)}else if(ie){fe&&be&&t.texStorage2D(e.TEXTURE_CUBE_MAP,De,le,X.width,X.height);for(let de=0;de<6;de++){Me=R[de].mipmaps;for(let Ne=0;Ne<Me.length;Ne++){const rt=Me[Ne];p.format!==jt?J!==null?fe?ee&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,0,0,rt.width,rt.height,J,rt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,le,rt.width,rt.height,0,rt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,0,0,rt.width,rt.height,J,te,rt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,le,rt.width,rt.height,0,J,te,rt.data)}}}else{if(Me=p.mipmaps,fe&&be){Me.length>0&&De++;const de=Pe(R[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,De,le,de.width,de.height)}for(let de=0;de<6;de++)if(ve){fe?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,R[de].width,R[de].height,J,te,R[de].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,le,R[de].width,R[de].height,0,J,te,R[de].data);for(let Ne=0;Ne<Me.length;Ne++){const It=Me[Ne].image[de].image;fe?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,0,0,It.width,It.height,J,te,It.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,le,It.width,It.height,0,J,te,It.data)}}else{fe?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,J,te,R[de]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,le,J,te,R[de]);for(let Ne=0;Ne<Me.length;Ne++){const rt=Me[Ne];fe?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,0,0,J,te,rt.image[de]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,le,J,te,rt.image[de])}}}L(p)&&p.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),ne.__version=Z.version,p.onUpdate&&p.onUpdate(p)}M.__version=p.version}function Ze(M,p,I,Q,Z,ne){const re=r.convert(I.format,I.colorSpace),$=r.convert(I.type),K=_(I.internalFormat,re,$,I.normalized,I.colorSpace),ie=i.get(p),ve=i.get(I);if(ve.__renderTarget=p,!ie.__hasExternalTextures){const R=Math.max(1,p.width>>ne),X=Math.max(1,p.height>>ne);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?t.texImage3D(Z,ne,K,R,X,p.depth,0,re,$,null):t.texImage2D(Z,ne,K,R,X,0,re,$,null)}t.bindFramebuffer(e.FRAMEBUFFER,M),ae(p)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,Z,ve.__webglTexture,0,Qe(p)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,Z,ve.__webglTexture,ne),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ut(M,p,I){if(e.bindRenderbuffer(e.RENDERBUFFER,M),p.depthBuffer){const Q=p.depthTexture,Z=Q&&Q.isDepthTexture?Q.type:null,ne=o(p.stencilBuffer,Z),re=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ae(p)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Qe(p),ne,p.width,p.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,Qe(p),ne,p.width,p.height):e.renderbufferStorage(e.RENDERBUFFER,ne,p.width,p.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,M)}else{const Q=p.textures;for(let Z=0;Z<Q.length;Z++){const ne=Q[Z],re=r.convert(ne.format,ne.colorSpace),$=r.convert(ne.type),K=_(ne.internalFormat,re,$,ne.normalized,ne.colorSpace);ae(p)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Qe(p),K,p.width,p.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,Qe(p),K,p.width,p.height):e.renderbufferStorage(e.RENDERBUFFER,K,p.width,p.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pt(M,p,I){const Q=p.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,M),!(p.depthTexture&&p.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=i.get(p.depthTexture);Z.__renderTarget=p;const ne=Q?p.depthTexture.image[0]:p.depthTexture.image;(!Z.__webglTexture||ne.width!==p.width||ne.height!==p.height)&&(ne.width=p.width,ne.height=p.height,p.depthTexture.needsUpdate=!0),Q?_e(p.depthTexture,0):pe(p.depthTexture,0);const re=Z.__webglTexture,$=Qe(p),K=Q?e.TEXTURE_CUBE_MAP_POSITIVE_X+I:e.TEXTURE_2D,ie=p.depthTexture.format===nn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(p.depthTexture.format===On)ae(p)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,K,re,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,ie,K,re,0);else if(p.depthTexture.format===nn)ae(p)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,K,re,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,ie,K,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function At(M){const p=i.get(M),I=M.isWebGLCubeRenderTarget===!0;if(p.__boundDepthTexture!==M.depthTexture){const Q=M.depthTexture;if(p.__depthDisposeCallback&&p.__depthDisposeCallback(),Q){const Z=()=>{delete p.__boundDepthTexture,delete p.__depthDisposeCallback,Q.removeEventListener("dispose",Z)};Q.addEventListener("dispose",Z),p.__depthDisposeCallback=Z}p.__boundDepthTexture=Q}if(M.depthTexture&&!p.__autoAllocateDepthBuffer)if(I)for(let Q=0;Q<6;Q++)pt(p.__webglFramebuffer[Q],M,Q);else M.texture.mipmaps.length>0?pt(p.__webglFramebuffer[0],M,0):pt(p.__webglFramebuffer,M,0);else if(I){p.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(e.FRAMEBUFFER,p.__webglFramebuffer[Q]),p.__webglDepthbuffer[Q]===void 0)p.__webglDepthbuffer[Q]=e.createRenderbuffer(),Ut(p.__webglDepthbuffer[Q],M,!1);else{const Z=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=p.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,ne)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,p.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,p.__webglFramebuffer),p.__webglDepthbuffer===void 0)p.__webglDepthbuffer=e.createRenderbuffer(),Ut(p.__webglDepthbuffer,M,!1);else{const Z=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=p.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,ne)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ct(M,p,I){const Q=i.get(M);p!==void 0&&Ze(Q.__webglFramebuffer,M,M.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&At(M)}function yt(M){const p=M.texture,I=i.get(M),Q=i.get(p);M.addEventListener("dispose",z),O(M);const Z=M.textures,ne=M.isWebGLCubeRenderTarget===!0,re=Z.length>1;if(re||(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=p.version,s.memory.textures++),ne){I.__webglFramebuffer=[];for(let $=0;$<6;$++)if(p.mipmaps.length>0){I.__webglFramebuffer[$]=[];for(let K=0;K<p.mipmaps.length;K++)I.__webglFramebuffer[$][K]=e.createFramebuffer()}else I.__webglFramebuffer[$]=e.createFramebuffer()}else{if(p.mipmaps.length>0){I.__webglFramebuffer=[];for(let $=0;$<p.mipmaps.length;$++)I.__webglFramebuffer[$]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(re)for(let $=0,K=Z.length;$<K;$++){const ie=i.get(Z[$]);ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture(),s.memory.textures++)}if(M.samples>0&&ae(M)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let $=0;$<Z.length;$++){const K=Z[$];I.__webglColorRenderbuffer[$]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[$]);const ie=r.convert(K.format,K.colorSpace),ve=r.convert(K.type),R=_(K.internalFormat,ie,ve,K.normalized,K.colorSpace,M.isXRRenderTarget===!0),X=Qe(M);e.renderbufferStorageMultisample(e.RENDERBUFFER,X,R,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.RENDERBUFFER,I.__webglColorRenderbuffer[$])}e.bindRenderbuffer(e.RENDERBUFFER,null),M.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),Ut(I.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ne){t.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),$e(e.TEXTURE_CUBE_MAP,p);for(let $=0;$<6;$++)if(p.mipmaps.length>0)for(let K=0;K<p.mipmaps.length;K++)Ze(I.__webglFramebuffer[$][K],M,p,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else Ze(I.__webglFramebuffer[$],M,p,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);L(p)?w(e.TEXTURE_CUBE_MAP):p.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,p.mipmaps.length-1),t.unbindTexture()}else if(re){for(let $=0,K=Z.length;$<K;$++){const ie=Z[$],ve=i.get(ie);let R=e.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(R=M.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(R,ve.__webglTexture),$e(R,ie),Ze(I.__webglFramebuffer,M,ie,e.COLOR_ATTACHMENT0+$,R,0),L(ie)&&w(R)}t.unbindTexture()}else{let $=e.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&($=M.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture($,Q.__webglTexture),$e($,p),p.mipmaps.length>0)for(let K=0;K<p.mipmaps.length;K++)Ze(I.__webglFramebuffer[K],M,p,e.COLOR_ATTACHMENT0,$,K);else Ze(I.__webglFramebuffer,M,p,e.COLOR_ATTACHMENT0,$,0);L(p)?w($):p.mipmaps.length>0&&e.texParameteri($,e.TEXTURE_MAX_LEVEL,p.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&At(M)}function D(M){const p=M.textures;for(let I=0,Q=p.length;I<Q;I++){const Z=p[I];if(L(Z)&&Z.mipmapsAutoUpdate===!0){const ne=P(M),re=i.get(Z).__webglTexture;t.bindTexture(ne,re),w(ne),t.unbindTexture()}}}const Pt=[];function je(M){if(M.samples>0){if(ae(M)===!1){const p=M.textures,I=M.width,Q=M.height;let Z=e.COLOR_BUFFER_BIT;const ne=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=i.get(M),$=p.length>1;if($)for(let ie=0;ie<p.length;ie++)t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ie=0;ie<p.length;ie++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),$){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);const ve=i.get(p[ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ve,0)}e.blitFramebuffer(0,0,I,Q,0,0,I,Q,Z,e.NEAREST),f===!0&&(Pt.length=0,Pt.push(e.COLOR_ATTACHMENT0+ie),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&Pt.push(ne),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),$)for(let ie=0;ie<p.length;ie++){t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);const ve=i.get(p[ie]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,ve,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&f){const p=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[p])}}}function Qe(M){return Math.min(a.maxSamples,M.samples)}function ae(M){const p=i.get(M);return M.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&p.__useRenderToTexture!==!1}function ot(M){const p=s.render.frame;m.get(M)!==p&&(m.set(M,p),M.update())}function Re(M,p){const I=M.colorSpace,Q=M.format,Z=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||I!==jo&&I!==xn&&(tt.getTransfer(I)===Xe?(Q!==jt||Z!==qt)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",I)),p}function Pe(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(g.width=M.naturalWidth||M.width,g.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(g.width=M.displayWidth,g.height=M.displayHeight):(g.width=M.width,g.height=M.height),g}this.allocateTextureUnit=Ge,this.resetTextureUnits=j,this.getTextureUnits=ce,this.setTextureUnits=me,this.setTexture2D=pe,this.setTexture2DArray=ge,this.setTexture3D=we,this.setTextureCube=_e,this.rebindTextures=Ct,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=ae,this.dispose=G}function wh(e,n){function t(i,a=xn){let r;const s=tt.getTransfer(a);if(i===qt)return e.UNSIGNED_BYTE;if(i===rs)return e.UNSIGNED_SHORT_4_4_4_4;if(i===os)return e.UNSIGNED_SHORT_5_5_5_1;if(i===fc)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===dc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===uc)return e.BYTE;if(i===pc)return e.SHORT;if(i===ri)return e.UNSIGNED_SHORT;if(i===fs)return e.INT;if(i===on)return e.UNSIGNED_INT;if(i===Ot)return e.FLOAT;if(i===Jt)return e.HALF_FLOAT;if(i===hc)return e.ALPHA;if(i===mc)return e.RGB;if(i===jt)return e.RGBA;if(i===On)return e.DEPTH_COMPONENT;if(i===nn)return e.DEPTH_STENCIL;if(i===ds)return e.RED;if(i===as)return e.RED_INTEGER;if(i===In)return e.RG;if(i===is)return e.RG_INTEGER;if(i===ja)return e.RGBA_INTEGER;if(i===ia||i===aa||i===ra||i===oa)if(s===Xe)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rr||i===br||i===wr||i===Cr)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===br)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yr||i===Pr||i===Lr||i===Dr||i===Nr||i===ba||i===Ur)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yr||i===Pr)return s===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lr)return s===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dr)return r.COMPRESSED_R11_EAC;if(i===Nr)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ba)return r.COMPRESSED_RG11_EAC;if(i===Ur)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ir||i===Fr||i===Or||i===Br||i===Gr||i===Hr||i===kr||i===zr||i===Vr||i===Wr||i===Xr||i===qr||i===$r||i===Kr)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ir)return s===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fr)return s===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Or)return s===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Br)return s===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gr)return s===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hr)return s===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kr)return s===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zr)return s===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vr)return s===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wr)return s===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xr)return s===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qr)return s===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$r)return s===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kr)return s===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yr||i===Zr||i===jr)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Yr)return s===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qr||i===Jr||i===wa||i===eo)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Ch=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yh=`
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

}`;class Ph{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new cs(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new zt({vertexShader:Ch,fragmentShader:yh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new ss(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lh extends Yl{constructor(n,t){super();const i=this;let a=null,r=1,s=null,u="local-floor",f=1,g=null,m=null,v=null,d=null,x=null,E=null;const C=typeof XRWebGLBinding<"u",c=new Ph,l={},T=t.getContextAttributes();let L=null,w=null;const P=[],_=[],o=new ht;let S=null,O=null;const b=new ta;b.viewport=new dt;const U=new ta;U.viewport=new dt;const z=[b,U],A=new Zl;let N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let pe=P[Y];return pe===void 0&&(pe=new na,P[Y]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Y){let pe=P[Y];return pe===void 0&&(pe=new na,P[Y]=pe),pe.getGripSpace()},this.getHand=function(Y){let pe=P[Y];return pe===void 0&&(pe=new na,P[Y]=pe),pe.getHandSpace()};function W(Y){const pe=_.indexOf(Y.inputSource);if(pe===-1)return;const ge=P[pe];ge!==void 0&&(ge.update(Y.inputSource,Y.frame,g||s),ge.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){a.removeEventListener("select",W),a.removeEventListener("selectstart",W),a.removeEventListener("selectend",W),a.removeEventListener("squeeze",W),a.removeEventListener("squeezestart",W),a.removeEventListener("squeezeend",W),a.removeEventListener("end",k),a.removeEventListener("inputsourceschange",q);for(let Y=0;Y<P.length;Y++){const pe=_[Y];pe!==null&&(_[Y]=null,P[Y].disconnect(pe))}N=null,G=null,c.reset();for(const Y in l)delete l[Y];if(n.setRenderTarget(L),x=null,d=null,v=null,a=null,w=null,Ge.stop(),i.isPresenting=!1,n.setPixelRatio(S),n.setSize(o.width,o.height,!1),O!==null){const Y=O.camera;Y.fov=O.fov,Y.zoom=O.zoom,Y.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){u=Y,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||s},this.setReferenceSpace=function(Y){g=Y},this.getBaseLayer=function(){return d!==null?d:x},this.getBinding=function(){return v===null&&C&&(v=new XRWebGLBinding(a,t)),v},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(Y){if(a=Y,a!==null){if(L=n.getRenderTarget(),a.addEventListener("select",W),a.addEventListener("selectstart",W),a.addEventListener("selectend",W),a.addEventListener("squeeze",W),a.addEventListener("squeezestart",W),a.addEventListener("squeezeend",W),a.addEventListener("end",k),a.addEventListener("inputsourceschange",q),T.xrCompatible!==!0&&await t.makeXRCompatible(),S=n.getPixelRatio(),n.getSize(o),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,we=null,_e=null;T.depth&&(_e=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=T.stencil?nn:On,we=T.stencil?Bn:on);const Ie={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};v=this.getBinding(),d=v.createProjectionLayer(Ie),a.updateRenderState({layers:[d]}),n.setPixelRatio(1),n.setSize(d.textureWidth,d.textureHeight,!1),w=new kt(d.textureWidth,d.textureHeight,{format:jt,type:qt,depthTexture:new Fn(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:T.stencil,colorSpace:n.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ge={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(a,t,ge),a.updateRenderState({baseLayer:x}),n.setPixelRatio(1),n.setSize(x.framebufferWidth,x.framebufferHeight,!1),w=new kt(x.framebufferWidth,x.framebufferHeight,{format:jt,type:qt,colorSpace:n.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(f),g=null,s=await a.requestReferenceSpace(u),Ge.setContext(a),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return c.getDepthTexture()};function q(Y){for(let pe=0;pe<Y.removed.length;pe++){const ge=Y.removed[pe],we=_.indexOf(ge);we>=0&&(_[we]=null,P[we].disconnect(ge))}for(let pe=0;pe<Y.added.length;pe++){const ge=Y.added[pe];let we=_.indexOf(ge);if(we===-1){for(let Ie=0;Ie<P.length;Ie++)if(Ie>=_.length){_.push(ge),we=Ie;break}else if(_[Ie]===null){_[Ie]=ge,we=Ie;break}if(we===-1)break}const _e=P[we];_e&&_e.connect(ge)}}function H(Y,pe){pe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(pe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(a===null)return;let pe=Y.near,ge=Y.far;c.texture!==null&&(c.depthNear>0&&(pe=c.depthNear),c.depthFar>0&&(ge=c.depthFar)),A.near=U.near=b.near=pe,A.far=U.far=b.far=ge,(N!==A.near||G!==A.far)&&(a.updateRenderState({depthNear:A.near,depthFar:A.far}),N=A.near,G=A.far),A.layers.mask=Y.layers.mask|6,b.layers.mask=A.layers.mask&-5,U.layers.mask=A.layers.mask&-3;const we=Y.parent,_e=A.cameras;H(A,we);for(let Ie=0;Ie<_e.length;Ie++)H(_e[Ie],we);A.projectionMatrix.copy(b.projectionMatrix),A.projectionMatrixInverse.copy(b.projectionMatrixInverse),O===null&&Y.isPerspectiveCamera&&(O={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,A,we)};function j(Y,pe,ge){ge===null?Y.matrix.copy(pe.matrixWorld):(Y.matrix.copy(ge.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(pe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(pe.projectionMatrix),Y.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=jl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&x===null))return f},this.setFoveation=function(Y){f=Y,d!==null&&(d.fixedFoveation=Y),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=Y)},this.hasDepthSensing=function(){return c.texture!==null},this.getDepthSensingMesh=function(){return c.getMesh(A)},this.getCameraTexture=function(Y){return l[Y]};let ce=null;function me(Y,pe){if(m=pe.getViewerPose(g||s),E=pe,m!==null){const ge=m.views;x!==null&&(n.setRenderTargetFramebuffer(w,x.framebuffer),n.setRenderTarget(w));let we=!1;ge.length!==A.cameras.length&&(A.cameras.length=0,we=!0);for(let ye=0;ye<ge.length;ye++){const $e=ge[ye];let Ye=null;if(x!==null)Ye=x.getViewport($e);else{const ut=v.getViewSubImage(d,$e);Ye=ut.viewport,ye===0&&(n.setRenderTargetTextures(w,ut.colorTexture,ut.depthStencilTexture),n.setRenderTarget(w))}let Fe=z[ye];Fe===void 0&&(Fe=new ta,Fe.layers.enable(ye),Fe.viewport=new dt,z[ye]=Fe),Fe.matrix.fromArray($e.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray($e.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),ye===0&&(A.matrix.copy(Fe.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),we===!0&&A.cameras.push(Fe)}const _e=a.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&C){v=i.getBinding();const ye=v.getDepthInformation(ge[0]);ye&&ye.isValid&&ye.texture&&c.init(ye,a.renderState)}if(_e&&_e.includes("camera-access")&&C){n.state.unbindTexture(),v=i.getBinding();for(let ye=0;ye<ge.length;ye++){const $e=ge[ye].camera;if($e){let Ye=l[$e];Ye||(Ye=new cs,l[$e]=Ye);const Fe=v.getCameraImage($e);Ye.sourceTexture=Fe}}}}for(let ge=0;ge<P.length;ge++){const we=_[ge],_e=P[ge];we!==null&&_e!==void 0&&_e.update(we,pe,g||s)}ce&&ce(Y,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),E=null}const Ge=new bs;Ge.setAnimationLoop(me),this.setAnimationLoop=function(Y){ce=Y},this.dispose=function(){}}}const Dh=new Tt,Os=new Be;Os.set(-1,0,0,0,1,0,0,0,1);function Nh(e,n){function t(c,l){c.matrixAutoUpdate===!0&&c.updateMatrix(),l.value.copy(c.matrix)}function i(c,l){l.color.getRGB(c.fogColor.value,ls(e)),l.isFog?(c.fogNear.value=l.near,c.fogFar.value=l.far):l.isFogExp2&&(c.fogDensity.value=l.density)}function a(c,l,T,L,w){l.isNodeMaterial?l.uniformsNeedUpdate=!1:l.isMeshBasicMaterial?r(c,l):l.isMeshLambertMaterial?(r(c,l),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(r(c,l),v(c,l)):l.isMeshPhongMaterial?(r(c,l),m(c,l),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(r(c,l),d(c,l),l.isMeshPhysicalMaterial&&x(c,l,w)):l.isMeshMatcapMaterial?(r(c,l),E(c,l)):l.isMeshDepthMaterial?r(c,l):l.isMeshDistanceMaterial?(r(c,l),C(c,l)):l.isMeshNormalMaterial?r(c,l):l.isLineBasicMaterial?(s(c,l),l.isLineDashedMaterial&&u(c,l)):l.isPointsMaterial?f(c,l,T,L):l.isSpriteMaterial?g(c,l):l.isShadowMaterial?(c.color.value.copy(l.color),c.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function r(c,l){c.opacity.value=l.opacity,l.color&&c.diffuse.value.copy(l.color),l.emissive&&c.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(c.map.value=l.map,t(l.map,c.mapTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.bumpMap&&(c.bumpMap.value=l.bumpMap,t(l.bumpMap,c.bumpMapTransform),c.bumpScale.value=l.bumpScale,l.side===St&&(c.bumpScale.value*=-1)),l.normalMap&&(c.normalMap.value=l.normalMap,t(l.normalMap,c.normalMapTransform),c.normalScale.value.copy(l.normalScale),l.side===St&&c.normalScale.value.negate()),l.displacementMap&&(c.displacementMap.value=l.displacementMap,t(l.displacementMap,c.displacementMapTransform),c.displacementScale.value=l.displacementScale,c.displacementBias.value=l.displacementBias),l.emissiveMap&&(c.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,c.emissiveMapTransform)),l.specularMap&&(c.specularMap.value=l.specularMap,t(l.specularMap,c.specularMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest);const T=n.get(l),L=T.envMap,w=T.envMapRotation;L&&(c.envMap.value=L,c.envMapRotation.value.setFromMatrix4(Dh.makeRotationFromEuler(w)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&c.envMapRotation.value.premultiply(Os),c.reflectivity.value=l.reflectivity,c.ior.value=l.ior,c.refractionRatio.value=l.refractionRatio),l.lightMap&&(c.lightMap.value=l.lightMap,c.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,c.lightMapTransform)),l.aoMap&&(c.aoMap.value=l.aoMap,c.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,c.aoMapTransform))}function s(c,l){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,l.map&&(c.map.value=l.map,t(l.map,c.mapTransform))}function u(c,l){c.dashSize.value=l.dashSize,c.totalSize.value=l.dashSize+l.gapSize,c.scale.value=l.scale}function f(c,l,T,L){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,c.size.value=l.size*T,c.scale.value=L*.5,l.map&&(c.map.value=l.map,t(l.map,c.uvTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest)}function g(c,l){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,c.rotation.value=l.rotation,l.map&&(c.map.value=l.map,t(l.map,c.mapTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,t(l.alphaMap,c.alphaMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest)}function m(c,l){c.specular.value.copy(l.specular),c.shininess.value=Math.max(l.shininess,1e-4)}function v(c,l){l.gradientMap&&(c.gradientMap.value=l.gradientMap)}function d(c,l){c.metalness.value=l.metalness,l.metalnessMap&&(c.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,c.metalnessMapTransform)),c.roughness.value=l.roughness,l.roughnessMap&&(c.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,c.roughnessMapTransform)),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)}function x(c,l,T){c.ior.value=l.ior,l.diffuseRoughness>0&&(c.diffuseRoughness.value=l.diffuseRoughness,l.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=l.diffuseRoughnessMap,t(l.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),l.sheen>0&&(c.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),c.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(c.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,c.sheenColorMapTransform)),l.sheenRoughnessMap&&(c.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,c.sheenRoughnessMapTransform))),l.clearcoat>0&&(c.clearcoat.value=l.clearcoat,c.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(c.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,c.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(c.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===St&&c.clearcoatNormalScale.value.negate())),l.dispersion>0&&(c.dispersion.value=l.dispersion),l.retroreflectivity>0&&(c.retroreflectivity.value=l.retroreflectivity),l.iridescence>0&&(c.iridescence.value=l.iridescence,c.iridescenceIOR.value=l.iridescenceIOR,c.iridescenceThicknessMinimum.value=l.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=l.iridescenceThicknessMaximum,l.iridescenceMap&&(c.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,c.iridescenceMapTransform)),l.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),l.transmission>0&&(c.transmission.value=l.transmission,c.transmissionSamplerMap.value=T.texture,c.transmissionSamplerSize.value.set(T.width,T.height),l.transmissionMap&&(c.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,c.transmissionMapTransform)),c.thickness.value=l.thickness,l.thicknessMap&&(c.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=l.attenuationDistance,c.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(c.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(c.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=l.specularIntensity,c.specularColor.value.copy(l.specularColor),l.specularColorMap&&(c.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,c.specularColorMapTransform)),l.specularIntensityMap&&(c.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,c.specularIntensityMapTransform))}function E(c,l){l.matcap&&(c.matcap.value=l.matcap)}function C(c,l){const T=n.get(l).light;c.referencePosition.value.setFromMatrixPosition(T.matrixWorld),c.nearDistance.value=T.shadow.camera.near,c.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Uh(e,n,t,i){let a={},r={};function s(T,L){const w=L.program;i.uniformBlockBinding(T,w,a[T.id])}function u(T,L){let w=a[T.id];w===void 0&&(E(T),w=f(T),a[T.id]=w,T.addEventListener("dispose",c));const P=L.program;i.updateUBOMapping(T,P);const _=n.render.frame;r[T.id]!==_&&(g(T),r[T.id]=_)}function f(T){const L=e.createBuffer(),w=T.__size,P=T.usage;return e.bindBuffer(e.UNIFORM_BUFFER,L),e.bufferData(e.UNIFORM_BUFFER,w,P),e.bindBuffer(e.UNIFORM_BUFFER,null),L}function g(T){const L=a[T.id],w=T.uniforms,P=T.__cache;e.bindBuffer(e.UNIFORM_BUFFER,L);for(let _=0,o=w.length;_<o;_++){const S=w[_];if(Array.isArray(S))for(let O=0,b=S.length;O<b;O++)m(S[O],_,O,P);else m(S,_,0,P)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(T,L,w,P){if(d(T,L,w,P)===!0){const _=T.__offset,o=T.value;if(Array.isArray(o)){let S=0;for(let O=0;O<o.length;O++){const b=o[O],U=C(b,!0);v(b,T.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else v(o,T.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,_,T.__data)}}function v(T,L,w){typeof T=="number"||typeof T=="boolean"?L[w]=T:T.isMatrix3?(L[w]=T.elements[0],L[w+1]=T.elements[1],L[w+2]=T.elements[2],L[w+3]=0,L[w+4]=T.elements[3],L[w+5]=T.elements[4],L[w+6]=T.elements[5],L[w+7]=0,L[w+8]=T.elements[6],L[w+9]=T.elements[7],L[w+10]=T.elements[8],L[w+11]=0):ArrayBuffer.isView(T)?L.set(T.subarray(0,L.length-w),w):T.toArray(L,w)}function d(T,L,w,P){const _=T.value,o=L+"_"+w;if(Array.isArray(_)){P[o]===void 0&&(P[o]=[]);const S=P[o];let O=!1;for(let b=0;b<_.length;b++)x(_[b],S,b)===!0&&(O=!0);return O}return x(_,P,o)}function x(T,L,w){if(L[w]===void 0)return typeof T=="number"||typeof T=="boolean"?L[w]=T:ArrayBuffer.isView(T)?L[w]=T.slice():L[w]=T.clone(),!0;{const P=L[w];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return L[w]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(P.equals(T)===!1)return P.copy(T),!0}}return!1}function E(T){const L=T.uniforms;let w=0;const P=16;for(let o=0,S=L.length;o<S;o++){const O=Array.isArray(L[o])?L[o]:[L[o]];for(let b=0,U=O.length;b<U;b++){const z=O[b],A=Array.isArray(z.value)?z.value:[z.value],N=Array.isArray(L[o])||Array.isArray(z.value);let G=w;for(let k=0,q=A.length;k<q;k++){const H=A[k],j=C(H,N),ce=w%P,me=ce%j.boundary,Ge=ce+me;w+=me,Ge!==0&&P-Ge<j.storage&&(w+=P-Ge),k===0&&(G=w),w+=j.storage}const W=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new W((w-G)/Float32Array.BYTES_PER_ELEMENT),z.__offset=G}}const _=w%P;return _>0&&(w+=P-_),T.__size=w,T.__cache={},this}function C(T,L){const w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=16,w.storage=48):T.isMatrix4?(w.boundary=16,w.storage=64):T.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(w.boundary=16,w.storage=T.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",T),L===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function c(T){const L=T.target;L.removeEventListener("dispose",c),e.deleteBuffer(a[L.id]),delete a[L.id],delete r[L.id]}function l(){for(const T in a)e.deleteBuffer(a[T]);a={},r={}}return{bind:s,update:u,dispose:l}}const Ih=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wt=null;function Fh(){return Wt===null&&(Wt=new Za(Ih,16,16,In,Jt),Wt.name="DFG_LUT",Wt.minFilter=Nt,Wt.magFilter=Nt,Wt.wrapS=Ta,Wt.wrapT=Ta,Wt.generateMipmaps=!1,Wt.needsUpdate=!0),Wt}class G0{constructor(n={}){const{canvas:t=hl(),context:i=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:u=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:g=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:d=!1,outputBufferType:x=qt}=n;this.isWebGLRenderer=!0;let E;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=i.getContextAttributes().alpha}else E=s;const C=x,c=new Set([ja,is,as]),l=new Set([qt,on,ri,Bn,rs,os]),T=new Uint32Array(4),L=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]};let P=null,_=null;const o=[],S=[];let O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let U=!1,z=null,A=null,N=null,G=null;this._outputColorSpace=ml;let W=0,k=0,q=null,H=-1,j=null;const ce=new dt,me=new dt;let Ge=null;const Y=new et(0);let pe=0,ge=t.width,we=t.height,_e=1,Ie=null,Et=null;const ye=new dt(0,0,ge,we),$e=new dt(0,0,ge,we);let Ye=!1;const Fe=new ui,ut=new gl;let nt=!1,wt=!1;const Ze=new Tt,Ut=new Ae,pt=new dt,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function yt(){return q===null?_e:1}let D=i;function Pt(h,y){return t.getContext(h,y)}let je,Qe,ae,ot,Re,Pe,M,p,I,Q,Z,ne,re,$,K,ie,ve,R,X,J,te,le,fe;try{const h={alpha:!0,depth:a,stencil:r,antialias:u,premultipliedAlpha:f,preserveDrawingBuffer:g,powerPreference:m,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_l}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",de,!1),D===null){const y="webgl2";if(D=Pt(y,h),D===null)throw Pt(y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(h){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Je("WebGLRenderer: "+h.message),h}function be(){je=new Hu(D),je.init(),te=new wh(D,je),Qe=new yu(D,je,n,te),ae=new Rh(D,je),Qe.reversedDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),A=D.createFramebuffer(),N=D.createFramebuffer(),G=D.createFramebuffer(),ot=new Vu(D),Re=new dh,Pe=new bh(D,je,ae,Re,Qe,te,ot),M=new Gu(b),p=new Hc(D),le=new wu(D,p),I=new ku(D,p,ot,le),Q=new Xu(D,I,p,le,ot),R=new Wu(D,Qe,Pe),K=new Pu(Re),Z=new fh(b,M,je,Qe,le,K),ne=new Nh(b,Re),re=new ph,$=new Sh(je),ve=new bu(b,M,ae,Q,E,f),ie=new Ah(b,Q,Qe),fe=new Uh(D,ot,Qe,ae),X=new Cu(D,je,ot),J=new zu(D,je,ot),ot.programs=Z.programs,b.capabilities=Qe,b.extensions=je,b.properties=Re,b.renderLists=re,b.shadowMap=ie,b.state=ae,b.info=ot}C!==qt&&(O=new $u(C,t.width,t.height,u,a,r));const ee=new Lh(b,D);this.xr=ee,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const h=je.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){const h=je.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(h){h===void 0||h===_e||(_e=h,this.setSize(ge,we,!1))},this.getSize=function(h){return h.set(ge,we)},this.setSize=function(h,y,V=!0){if(ee.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=h,we=y,t.width=Math.floor(h*_e),t.height=Math.floor(y*_e),V===!0&&(t.style.width=h+"px",t.style.height=y+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,h,y)},this.getDrawingBufferSize=function(h){return h.set(ge*_e,we*_e).floor()},this.setDrawingBufferSize=function(h,y,V){ge=h,we=y,_e=V,t.width=Math.floor(h*V),t.height=Math.floor(y*V),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,h,y)},this.setEffects=function(h){if(C===qt){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(h){for(let y=0;y<h.length;y++)if(h[y].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(h||[])},this.getCurrentViewport=function(h){return h.copy(ce)},this.getViewport=function(h){return h.copy(ye)},this.setViewport=function(h,y,V,F){h.isVector4?ye.set(h.x,h.y,h.z,h.w):ye.set(h,y,V,F),ae.viewport(ce.copy(ye).multiplyScalar(yt()).round())},this.getScissor=function(h){return h.copy($e)},this.setScissor=function(h,y,V,F){h.isVector4?$e.set(h.x,h.y,h.z,h.w):$e.set(h,y,V,F),ae.scissor(me.copy($e).multiplyScalar(yt()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(h){ae.setScissorTest(Ye=h)},this.setOpaqueSort=function(h){Ie=h},this.setTransparentSort=function(h){Et=h},this.getClearColor=function(h){return h.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(h=!0,y=!0,V=!0){let F=0;if(h){let B=!1;if(q!==null){const oe=q.texture.format;B=c.has(oe)}if(B){const oe=q.texture.type,Se=l.has(oe),se=ve.getClearColor(),he=ve.getClearAlpha(),Te=se.r,Ce=se.g,Oe=se.b;Se?(T[0]=Te,T[1]=Ce,T[2]=Oe,T[3]=he,D.clearBufferuiv(D.COLOR,0,T)):(L[0]=Te,L[1]=Ce,L[2]=Oe,L[3]=he,D.clearBufferiv(D.COLOR,0,L))}else F|=D.COLOR_BUFFER_BIT}y&&(F|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(F|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&D.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(h){h.setRenderer(this),z=h},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",de,!1),O!==null&&O.dispose(),ve.dispose(),re.dispose(),$.dispose(),Pe.dispose(),Re.dispose(),M.dispose(),Q.dispose(),I.dispose(),le.dispose(),fe.dispose(),Z.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",or),ee.removeEventListener("sessionend",sr),ln.stop()};function De(h){h.preventDefault(),gr("WebGLRenderer: Context Lost."),U=!0}function Me(){gr("WebGLRenderer: Context Restored."),U=!1;const h=ot.autoReset,y=ie.enabled,V=ie.autoUpdate,F=ie.needsUpdate,B=ie.type;be(),ot.autoReset=h,ie.enabled=y,ie.autoUpdate=V,ie.needsUpdate=F,ie.type=B}function de(h){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function Ne(h){const y=h.target;y.removeEventListener("dispose",Ne),rt(y)}function rt(h){It(h),Re.remove(h)}function It(h){const y=Re.get(h).programs;y!==void 0&&(y.forEach(function(V){Z.releaseProgram(V)}),(h.isShaderMaterial||h.isNodeMaterial)&&Z.releaseShaderCache(h))}this.renderBufferDirect=function(h,y,V,F,B,oe){y===null&&(y=At);const Se=B.isMesh&&B.matrixWorld.determinantAffine()<0,se=fl(h,y,V,F,B);ae.setMaterial(F,Se);let he=V.index,Te=1;if(F.wireframe===!0){if(he=I.getWireframeAttribute(V),he===void 0)return;Te=2}const Ce=V.drawRange,Oe=V.attributes.position;let Ee=Ce.start*Te,Ue=(Ce.start+Ce.count)*Te;oe!==null&&(Ee=Math.max(Ee,oe.start*Te),Ue=Math.min(Ue,(oe.start+oe.count)*Te)),he!==null?(Ee=Math.max(Ee,0),Ue=Math.min(Ue,he.count)):Oe!=null&&(Ee=Math.max(Ee,0),Ue=Math.min(Ue,Oe.count));const it=Ue-Ee;if(it<0||it===1/0)return;le.setup(B,F,se,V,he);let We,Ve=X;if(he!==null&&(We=p.get(he),Ve=J,Ve.setIndex(We)),B.isMesh)F.wireframe===!0?(ae.setLineWidth(F.wireframeLinewidth*yt()),Ve.setMode(D.LINES)):Ve.setMode(D.TRIANGLES);else if(B.isLine){let mt=F.linewidth;mt===void 0&&(mt=1),ae.setLineWidth(mt*yt()),B.isLineSegments?Ve.setMode(D.LINES):B.isLineLoop?Ve.setMode(D.LINE_LOOP):Ve.setMode(D.LINE_STRIP)}else B.isPoints?Ve.setMode(D.POINTS):B.isSprite&&Ve.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(je.get("WEBGL_multi_draw"))Ve.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const mt=B._multiDrawStarts,xe=B._multiDrawCounts,vt=B._multiDrawCount,ke=he?p.get(he).bytesPerElement:1,cn=Re.get(F).currentProgram.getUniforms();for(let _t=0;_t<vt;_t++)cn.setValue(D,"_gl_DrawID",_t),Ve.render(mt[_t]/ke,xe[_t])}else if(B.isInstancedMesh)Ve.renderInstances(Ee,it,B.count);else if(V.isInstancedBufferGeometry){const mt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,xe=Math.min(V.instanceCount,mt);Ve.renderInstances(Ee,it,xe)}else Ve.render(Ee,it)};function rr(h,y,V,F){z!==null&&h.isNodeMaterial&&z.setObject(F,h),nt===!0&&K.setState(h,V,!1),h.transparent===!0&&h.side===Dt&&h.forceSinglePass===!1?(h.side=St,h.needsUpdate=!0,Vn(h,y,F),h.side=Un,h.needsUpdate=!0,Vn(h,y,F),h.side=Dt):Vn(h,y,F)}this.compile=function(h,y,V=null){V===null&&(V=h),z!==null&&z.renderStart(h,y,V),_=$.get(V),_.init(y),S.push(_),V.traverseVisible(function(B){B.isLight&&B.layers.test(y.layers)&&(_.pushLight(B),B.castShadow&&_.pushShadow(B))}),h!==V&&h.traverseVisible(function(B){B.isLight&&B.layers.test(y.layers)&&(_.pushLight(B),B.castShadow&&_.pushShadow(B))}),_.setupLights(),z!==null&&z.updateLights(_.state.lightsArray),wt=this.localClippingEnabled,nt=K.init(this.clippingPlanes,wt),nt===!0&&K.setGlobalState(this.clippingPlanes,y),z!==null&&ie.render(_.state.shadowsArray,V,y);const F=new Set;return h.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const oe=B.material;if(oe)if(Array.isArray(oe))for(let Se=0;Se<oe.length;Se++){const se=oe[Se];rr(se,V,y,B),F.add(se)}else rr(oe,V,y,B),F.add(oe)}),_=S.pop(),z!==null&&z.renderEnd(),F},this.compileAsync=function(h,y,V=null){const F=this.compile(h,y,V);return new Promise(B=>{function oe(){if(F.forEach(function(Se){const he=Re.get(Se).currentProgram;(he===void 0||he.isReady())&&F.delete(Se)}),F.size===0){B(h);return}setTimeout(oe,10)}je.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ji=null;function ll(h){ji&&ji(h)}function or(){ln.stop()}function sr(){ln.start()}const ln=new bs;ln.setAnimationLoop(ll),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(h){ji=h,ee.setAnimationLoop(h),h===null?ln.stop():ln.start()},ee.addEventListener("sessionstart",or),ee.addEventListener("sessionend",sr),this.render=function(h,y){if(y!==void 0&&y.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(h,y);const V=ee.enabled===!0&&ee.isPresenting===!0,F=O!==null&&(q===null||V)&&O.begin(b,q);if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(y),y=ee.getCamera()),h.isScene===!0&&h.onBeforeRender(b,h,y,q),_=$.get(h,S.length),_.init(y),_.state.textureUnits=Pe.getTextureUnits(),S.push(_),Ze.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),y.isArrayCamera?ut.setFromArrayCamera(y):Fe.setFromProjectionMatrix(Ze,vr,y.reversedDepth),wt=this.localClippingEnabled,nt=K.init(this.clippingPlanes,wt),P=re.get(h,o.length),P.init(),o.push(P),this.info.render.frame++,ee.enabled===!0&&ee.isPresenting===!0){const Se=b.xr.getDepthSensingMesh();Se!==null&&Qi(Se,y,-1/0,b.sortObjects)}Qi(h,y,0,b.sortObjects),P.finish(),z!==null&&z.updateLights(_.state.lightsArray),b.sortObjects===!0&&P.sort(Ie,Et),Ct=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Ct&&ve.addToRenderList(P,h),this.info.autoReset===!0&&this.info.reset(),nt===!0&&K.beginShadows();const B=_.state.shadowsArray;if(ie.render(B,h,y),nt===!0&&K.endShadows(),(F&&O.hasRenderPass())===!1){const Se=P.opaque,se=P.transmissive;if(_.setupLights(),y.isArrayCamera){const he=y.cameras;if(se.length>0)for(let Te=0,Ce=he.length;Te<Ce;Te++){const Oe=he[Te];cr(Se,se,h,Oe)}Ct&&ve.render(h);for(let Te=0,Ce=he.length;Te<Ce;Te++){const Oe=he[Te];lr(P,h,Oe,Oe.viewport)}}else se.length>0&&cr(Se,se,h,y),Ct&&ve.render(h),lr(P,h,y)}q!==null&&k===0&&(Pe.updateMultisampleRenderTarget(q),Pe.updateRenderTargetMipmap(q)),F&&O.end(b),h.isScene===!0&&h.onAfterRender(b,h,y),le.resetDefaultState(),H=-1,j=null,S.pop(),S.length>0?(_=S[S.length-1],Pe.setTextureUnits(_.state.textureUnits),nt===!0&&K.setGlobalState(b.clippingPlanes,_.state.camera)):_=null,o.pop(),o.length>0?P=o[o.length-1]:P=null,z!==null&&z.renderEnd()};function Qi(h,y,V,F){if(h.visible===!1)return;if(h.layers.test(y.layers)){if(h.isGroup)V=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(y);else if(h.isLight)_.pushLight(h),h.castShadow&&_.pushShadow(h);else if(h.isSprite){const Se=y.isArrayCamera?ut:Fe;if(!h.frustumCulled||h.intersectsFrustum(Se)){F&&pt.setFromMatrixPosition(h.matrixWorld).applyMatrix4(Ze);const se=Q.update(h),he=h.material;he.visible&&P.push(h,se,he,V,pt.z,null,y)}}else if(h.isMesh||h.isLine||h.isPoints){const Se=y.isArrayCamera?ut:Fe;if(!h.frustumCulled||h.intersectsFrustum(Se)){const se=Q.update(h),he=h.material;if(F&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),pt.copy(h.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),pt.copy(se.boundingSphere.center)),pt.applyMatrix4(h.matrixWorld).applyMatrix4(Ze)),Array.isArray(he)){const Te=se.groups;for(let Ce=0,Oe=Te.length;Ce<Oe;Ce++){const Ee=Te[Ce],Ue=he[Ee.materialIndex];Ue&&Ue.visible&&P.push(h,se,Ue,V,pt.z,Ee,y)}}else he.visible&&P.push(h,se,he,V,pt.z,null,y)}}}const oe=h.children;for(let Se=0,se=oe.length;Se<se;Se++)Qi(oe[Se],y,V,F)}function lr(h,y,V,F){const{opaque:B,transmissive:oe,transparent:Se}=h;_.setupLightsView(V),nt===!0&&K.setGlobalState(b.clippingPlanes,V),F&&ae.viewport(ce.copy(F)),B.length>0&&pi(B,y,V),oe.length>0&&pi(oe,y,V),Se.length>0&&pi(Se,y,V),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function cr(h,y,V,F){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[F.id]===void 0){const Ee=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[F.id]=new kt(1,1,{generateMipmaps:!0,type:Ee?Jt:qt,minFilter:ai,samples:Math.max(4,Qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const oe=_.state.transmissionRenderTarget[F.id],Se=F.viewport||ce;oe.setSize(Se.z*b.transmissionResolutionScale,Se.w*b.transmissionResolutionScale);const se=b.getRenderTarget(),he=b.getActiveCubeFace(),Te=b.getActiveMipmapLevel();b.setRenderTarget(oe),b.getClearColor(Y),pe=b.getClearAlpha(),pe<1&&b.setClearColor(16777215,.5),b.clear(),Ct&&ve.render(V);const Ce=b.toneMapping;b.toneMapping=Qt;const Oe=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),_.setupLightsView(F),nt===!0&&K.setGlobalState(b.clippingPlanes,F),pi(h,V,F),Pe.updateMultisampleRenderTarget(oe),Pe.updateRenderTargetMipmap(oe),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Ue=0,it=y.length;Ue<it;Ue++){const We=y[Ue],{object:Ve,geometry:mt,material:xe,group:vt}=We;if(xe.side===Dt&&Ve.layers.test(F.layers)){const ke=xe.side;xe.side=St,xe.needsUpdate=!0,fr(Ve,V,F,mt,xe,vt),xe.side=ke,xe.needsUpdate=!0,Ee=!0}}Ee===!0&&(Pe.updateMultisampleRenderTarget(oe),Pe.updateRenderTargetMipmap(oe))}b.setRenderTarget(se,he,Te),b.setClearColor(Y,pe),Oe!==void 0&&(F.viewport=Oe),b.toneMapping=Ce}function pi(h,y,V){const F=y.isScene===!0?y.overrideMaterial:null;for(let B=0,oe=h.length;B<oe;B++){const Se=h[B],{object:se,geometry:he,group:Te}=Se;let Ce=Se.material;Ce.allowOverride===!0&&F!==null&&(Ce=F),se.layers.test(V.layers)&&fr(se,y,V,he,Ce,Te)}}function fr(h,y,V,F,B,oe){z!==null&&B.isNodeMaterial&&z.setObject(h,B),h.onBeforeRender(b,y,V,F,B,oe),h.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),B.onBeforeRender(b,y,V,F,h,oe),B.transparent===!0&&B.side===Dt&&B.forceSinglePass===!1?(B.side=St,B.needsUpdate=!0,b.renderBufferDirect(V,y,F,B,h,oe),B.side=Un,B.needsUpdate=!0,b.renderBufferDirect(V,y,F,B,h,oe),B.side=Dt):b.renderBufferDirect(V,y,F,B,h,oe),h.onAfterRender(b,y,V,F,B,oe)}function dr(h){let y=0;for(const V of h)V.texture!==null&&y++;return y}function Vn(h,y,V){y.isScene!==!0&&(y=At);const F=Re.get(h),B=_.state.lights,oe=_.state.shadowsArray,Se=B.state.version,se=Z.getParameters(h,B.state,oe,y,V,_.state.lightProbeGridArray),he=Z.getProgramCacheKey(se);let Te=F.programs;F.environment=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?y.environment:null,F.fog=y.fog;const Ce=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap;F.envMap=M.get(h.envMap||F.environment,Ce),F.envMapRotation=F.environment!==null&&h.envMap===null?y.environmentRotation:h.envMapRotation,Te===void 0&&(h.addEventListener("dispose",Ne),Te=new Map,F.programs=Te,F.programVariants=new Map);let Oe=Te.get(he);if(Oe!==void 0){if(F.currentProgram===Oe&&F.lightsStateVersion===Se)return pr(h,se),Oe}else se.uniforms=Z.getUniforms(h),z!==null&&h.isNodeMaterial&&z.build(h,V,se),h.onBeforeCompile(se,b),Oe=Z.acquireProgram(se,he),Te.set(he,Oe),F.uniforms=se.uniforms;const Ee=F.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(Ee.clippingPlanes=K.uniform),pr(h,se),F.needsLights=ul(h),F.lightsStateVersion=Se,F.needsLights&&(Ee.ambientLightColor.value=B.state.ambient,Ee.sunLights.value=B.state.sun,Ee.sunLightShadows.value=B.state.sunShadow,Ee.directionalLights.value=B.state.directional,Ee.directionalLightShadows.value=B.state.directionalShadow,Ee.spotLights.value=B.state.spot,Ee.spotLightShadows.value=B.state.spotShadow,Ee.rectAreaLights.value=B.state.rectArea,Ee.ltc_1.value=B.state.rectAreaLTC1,Ee.ltc_2.value=B.state.rectAreaLTC2,Ee.pointLights.value=B.state.point,Ee.pointLightShadows.value=B.state.pointShadow,Ee.hemisphereLights.value=B.state.hemi,Ee.sunShadowMatrix.value=B.state.sunShadowMatrix,Ee.sunShadowCascade.value=B.state.sunShadowCascade,Ee.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ee.spotLightMatrix.value=B.state.spotLightMatrix,Ee.spotLightMap.value=B.state.spotLightMap,Ee.pointShadowMatrix.value=B.state.pointShadowMatrix),F.numLightProbeGrids=dr(_.state.lightProbeGridArray),F.currentProgram=Oe,F.uniformsList=null,Oe}function cl(h,y,V,F,B){const oe=Re.get(h),Se=oe.currentProgram.id+","+F+","+B;let se=oe.programVariants.get(Se);return se===void 0?(se=Vn(h,y,V),oe.programVariants.set(Se,se)):(oe.currentProgram=se,oe.uniformsList=null,oe.outputColorSpace=F,oe.toneMapping=B),se}function ur(h){if(h.uniformsList===null){const y=h.currentProgram.getUniforms();h.uniformsList=Ci.seqWithValue(y.seq,h.uniforms)}return h.uniformsList}function pr(h,y){const V=Re.get(h);V.outputColorSpace=y.outputColorSpace,V.batching=y.batching,V.batchingColor=y.batchingColor,V.instancing=y.instancing,V.instancingColor=y.instancingColor,V.instancingMorph=y.instancingMorph,V.skinning=y.skinning,V.morphTargets=y.morphTargets,V.morphNormals=y.morphNormals,V.morphColors=y.morphColors,V.morphTargetsCount=y.morphTargetsCount,V.numClippingPlanes=y.numClippingPlanes,V.numIntersection=y.numClipIntersection,V.vertexAlphas=y.vertexAlphas,V.vertexTangents=y.vertexTangents,V.toneMapping=y.toneMapping}function fl(h,y,V,F,B){y.isScene!==!0&&(y=At),Pe.resetTextureUnits();const oe=y.fog,Se=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?y.environment:null,se=q===null?b.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:tt.workingColorSpace,he=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Te=M.get(F.envMap||Se,he),Ce=F.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Oe=!!V.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ee=!!V.morphAttributes.position,Ue=!!V.morphAttributes.normal,it=!!V.morphAttributes.color;let We=Qt;F.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(We=b.toneMapping);const Ve=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,mt=Ve!==void 0?Ve.length:0,xe=Re.get(F),vt=_.state.lights;if(nt===!0&&(wt===!0||h!==j)){const Ke=h===j&&F.id===H;K.setState(F,h,Ke)}let ke=!1,cn=!1;F.version===xe.__version?xe.needsLights&&xe.lightsStateVersion!==vt.state.version||B.isBatchedMesh&&xe.batching===!1||!B.isBatchedMesh&&xe.batching===!0||B.isBatchedMesh&&xe.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&xe.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&xe.instancing===!1||!B.isInstancedMesh&&xe.instancing===!0||B.isSkinnedMesh&&xe.skinning===!1||!B.isSkinnedMesh&&xe.skinning===!0||B.isInstancedMesh&&xe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&xe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&xe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&xe.instancingMorph===!1&&B.morphTexture!==null||xe.envMap!==Te||F.fog===!0&&xe.fog!==oe||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==K.numPlanes||xe.numIntersection!==K.numIntersection)||xe.vertexAlphas!==Ce||xe.vertexTangents!==Oe||xe.morphTargets!==Ee||xe.morphNormals!==Ue||xe.morphColors!==it||xe.morphTargetsCount!==mt||xe.numLightProbeGrids!==dr(_.state.lightProbeGridArray)?ke=!0:(xe.outputColorSpace!==se||xe.toneMapping!==We)&&(cn=!0):(ke=!0,xe.__version=F.version);let _t=xe.currentProgram;(ke===!0||cn===!0)&&(_t=cn===!0?cl(F,y,B,se,We):Vn(F,y,B),z&&F.isNodeMaterial&&z.onUpdateProgram(F,_t,xe));let hi=!1,en=!1,fn=!1;const He=_t.getUniforms(),ft=xe.uniforms;if(ae.useProgram(_t.program)&&(hi=!0,en=!0,fn=!0),F.id!==H&&(H=F.id,en=!0),hi||j!==h){ae.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),He.setValue(D,"projectionMatrix",h.projectionMatrix),He.setValue(D,"viewMatrix",h.matrixWorldInverse);const st=He.map.cameraPosition;st!==void 0&&st.setValue(D,Ut.setFromMatrixPosition(h.matrixWorld)),Qe.logarithmicDepthBuffer&&He.setValue(D,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&He.setValue(D,"isOrthographic",h.isOrthographicCamera===!0),j!==h&&(j=h,en=!0,fn=!0)}if(xe.needsLights&&(vt.state.sunShadowMap.length>0&&He.setValue(D,"sunShadowMap",vt.state.sunShadowMap,Pe),vt.state.directionalShadowMap.length>0&&He.setValue(D,"directionalShadowMap",vt.state.directionalShadowMap,Pe),vt.state.spotShadowMap.length>0&&He.setValue(D,"spotShadowMap",vt.state.spotShadowMap,Pe),vt.state.pointShadowMap.length>0&&He.setValue(D,"pointShadowMap",vt.state.pointShadowMap,Pe)),B.isSkinnedMesh){He.setOptional(D,B,"bindMatrix"),He.setOptional(D,B,"bindMatrixInverse");const Ke=B.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),He.setValue(D,"boneTexture",Ke.boneTexture,Pe))}B.isBatchedMesh&&(He.setOptional(D,B,"batchingTexture"),He.setValue(D,"batchingTexture",B._matricesTexture,Pe),He.setOptional(D,B,"batchingIdTexture"),He.setValue(D,"batchingIdTexture",B._indirectTexture,Pe),He.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&He.setValue(D,"batchingColorTexture",B._colorsTexture,Pe));const Ft=V.morphAttributes;if((Ft.position!==void 0||Ft.normal!==void 0||Ft.color!==void 0)&&R.update(B,V,_t),(en||xe.receiveShadow!==B.receiveShadow)&&(xe.receiveShadow=B.receiveShadow,He.setValue(D,"receiveShadow",B.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&y.environment!==null&&(ft.envMapIntensity.value=y.environmentIntensity),ft.dfgLUT!==void 0&&(ft.dfgLUT.value=Fh()),en){if(He.setValue(D,"toneMappingExposure",b.toneMappingExposure),xe.needsLights&&dl(ft,fn),oe&&F.fog===!0&&ne.refreshFogUniforms(ft,oe),ne.refreshMaterialUniforms(ft,F,_e,we,_.state.transmissionRenderTarget[h.id]),xe.needsLights&&xe.numLightProbeGrids>0){const Ke=w;let st=0;for(const Vt of _.state.lightProbeGridArray)Vt.texture!==null&&(Ke.textures[st]=Vt.texture,Ke.min[st]=Vt.boundingBox.min,Ke.max[st]=Vt.boundingBox.max,Ke.resolution[st]=Vt.resolution,Ke.intensity[st]=Vt.intensity,st++);for(const Vt in Ke)Ke[Vt].length=st;ft.probesSH.value=Ke.textures,ft.probesMin.value=Ke.min,ft.probesMax.value=Ke.max,ft.probesResolution.value=Ke.resolution,ft.probesIntensity.value=Ke.intensity}Ci.upload(D,ur(xe),ft,Pe)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Ci.upload(D,ur(xe),ft,Pe),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&He.setValue(D,"center",B.center),He.setValue(D,"modelViewMatrix",B.modelViewMatrix),He.setValue(D,"normalMatrix",B.normalMatrix),He.setValue(D,"modelMatrix",B.matrixWorld),F.uniformsGroups!==void 0){const Ke=F.uniformsGroups;for(let st=0,Vt=Ke.length;st<Vt;st++){const mr=Ke[st];fe.update(mr,_t),fe.bind(mr,_t)}}return _t}function dl(h,y){h.ambientLightColor.needsUpdate=y,h.sunLights.needsUpdate=y,h.sunLightShadows.needsUpdate=y,h.directionalLights.needsUpdate=y,h.directionalLightShadows.needsUpdate=y,h.pointLights.needsUpdate=y,h.pointLightShadows.needsUpdate=y,h.spotLights.needsUpdate=y,h.spotLightShadows.needsUpdate=y,h.rectAreaLights.needsUpdate=y,h.hemisphereLights.needsUpdate=y}function ul(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(h,y,V){const F=Re.get(h);F.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Re.get(h.texture).__webglTexture=y,Re.get(h.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:V,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,y){const V=Re.get(h);V.__webglFramebuffer=y,V.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(h,y=0,V=0){q=h,W=y,k=V;let F=null,B=!1,oe=!1;if(h){const se=Re.get(h);if(se.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(D.FRAMEBUFFER,se.__webglFramebuffer),ce.copy(h.viewport),me.copy(h.scissor),Ge=h.scissorTest,ae.viewport(ce),ae.scissor(me),ae.setScissorTest(Ge),H=-1;return}else if(se.__webglFramebuffer===void 0)Pe.setupRenderTarget(h);else if(se.__hasExternalTextures)Pe.rebindTextures(h,Re.get(h.texture).__webglTexture,Re.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){const Ce=h.depthTexture;if(se.__boundDepthTexture!==Ce){if(Ce!==null&&Re.has(Ce)&&(h.width!==Ce.image.width||h.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(h)}}const he=h.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(oe=!0);const Te=Re.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(Te[y])?F=Te[y][V]:F=Te[y],B=!0):h.samples>0&&Pe.useMultisampledRTT(h)===!1?F=Re.get(h).__webglMultisampledFramebuffer:Array.isArray(Te)?F=Te[V]:F=Te,ce.copy(h.viewport),me.copy(h.scissor),Ge=h.scissorTest}else ce.copy(ye).multiplyScalar(_e).round(),me.copy($e).multiplyScalar(_e).round(),Ge=Ye;if(V!==0&&(F=A),ae.bindFramebuffer(D.FRAMEBUFFER,F)&&ae.drawBuffers(h,F),ae.viewport(ce),ae.scissor(me),ae.setScissorTest(Ge),B){const se=Re.get(h.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+y,se.__webglTexture,V)}else if(oe){const se=y;for(let he=0;he<h.textures.length;he++){const Te=Re.get(h.textures[he]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+he,Te.__webglTexture,V,se)}}else if(h!==null&&V!==0){const se=Re.get(h.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,se.__webglTexture,V)}H=-1};function hr(h){const y=Re.get(h);return(y.__readFormat!==h.format||y.__readType!==h.type)&&(y.__readFormat=h.format,y.__readType=h.type,y.__formatReadable=Qe.textureFormatReadable(h.format),y.__typeReadable=Qe.textureTypeReadable(h.type)),y}this.readRenderTargetPixels=function(h,y,V,F,B,oe,Se,se=0){if(!(h&&h.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=Re.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&Se!==void 0&&(he=he[Se]),Array.isArray(he)&&(he=he[0]),he){const Te=ae.getBoundFramebuffer(D.READ_FRAMEBUFFER);ae.bindFramebuffer(D.READ_FRAMEBUFFER,he);try{const Ce=h.textures[se],Oe=Ce.format,Ee=Ce.type;h.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+se);const Ue=hr(Ce);if(Ue.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}y>=0&&y<=h.width-F&&V>=0&&V<=h.height-B&&D.readPixels(y,V,F,B,te.convert(Oe),te.convert(Ee),oe)}finally{ae.bindFramebuffer(D.READ_FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(h,y,V,F,B,oe,Se,se=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=Re.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&Se!==void 0&&(he=he[Se]),Array.isArray(he)&&(he=he[0]),he)if(y>=0&&y<=h.width-F&&V>=0&&V<=h.height-B){const Te=ae.getBoundFramebuffer(D.READ_FRAMEBUFFER);ae.bindFramebuffer(D.READ_FRAMEBUFFER,he);const Ce=h.textures[se],Oe=Ce.format,Ee=Ce.type;h.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+se);const Ue=hr(Ce);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,it),D.bufferData(D.PIXEL_PACK_BUFFER,oe.byteLength,D.STREAM_READ),D.readPixels(y,V,F,B,te.convert(Oe),te.convert(Ee),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(D.READ_FRAMEBUFFER,Te);const We=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await vl(D,We,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,it),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,oe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(it),D.deleteSync(We),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,y=null,V=0){const F=Math.pow(2,-V),B=Math.floor(h.image.width*F),oe=Math.floor(h.image.height*F),Se=y!==null?y.x:0,se=y!==null?y.y:0;Pe.setTexture2D(h,0),ae.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,Se,se,B,oe),ae.unbindTexture()},this.copyTextureToTexture=function(h,y,V=null,F=null,B=0,oe=0){let Se,se,he,Te,Ce,Oe,Ee,Ue,it;const We=h.isCompressedTexture?h.mipmaps[oe]:h.image;if(V!==null)Se=V.max.x-V.min.x,se=V.max.y-V.min.y,he=V.isBox3?V.max.z-V.min.z:1,Te=V.min.x,Ce=V.min.y,Oe=V.isBox3?V.min.z:0;else{const He=Math.pow(2,-B);Se=Math.floor(h.width*He),se=Math.floor(h.height*He),h.isDataArrayTexture?he=We.depth:h.isData3DTexture?he=Math.floor(We.depth*He):he=1,Te=0,Ce=0,Oe=0}F!==null?(Ee=F.x,Ue=F.y,it=F.z):(Ee=0,Ue=0,it=0);const Ve=te.convert(y.format),mt=te.convert(y.type);let xe;y.isData3DTexture?(Pe.setTexture3D(y,0),xe=D.TEXTURE_3D):y.isDataArrayTexture||y.isCompressedArrayTexture?(Pe.setTexture2DArray(y,0),xe=D.TEXTURE_2D_ARRAY):(Pe.setTexture2D(y,0),xe=D.TEXTURE_2D),ae.activeTexture(D.TEXTURE0),ae.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,y.flipY),ae.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),ae.pixelStorei(D.UNPACK_ALIGNMENT,y.unpackAlignment);const vt=ae.getParameter(D.UNPACK_ROW_LENGTH),ke=ae.getParameter(D.UNPACK_IMAGE_HEIGHT),cn=ae.getParameter(D.UNPACK_SKIP_PIXELS),_t=ae.getParameter(D.UNPACK_SKIP_ROWS),hi=ae.getParameter(D.UNPACK_SKIP_IMAGES);ae.pixelStorei(D.UNPACK_ROW_LENGTH,We.width),ae.pixelStorei(D.UNPACK_IMAGE_HEIGHT,We.height),ae.pixelStorei(D.UNPACK_SKIP_PIXELS,Te),ae.pixelStorei(D.UNPACK_SKIP_ROWS,Ce),ae.pixelStorei(D.UNPACK_SKIP_IMAGES,Oe);const en=h.isDataArrayTexture||h.isData3DTexture,fn=y.isDataArrayTexture||y.isData3DTexture;if(h.isDepthTexture){const He=Re.get(h),ft=Re.get(y),Ft=Re.get(He.__renderTarget),Ke=Re.get(ft.__renderTarget);ae.bindFramebuffer(D.READ_FRAMEBUFFER,Ft.__webglFramebuffer),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let st=0;st<he;st++)en&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(h).__webglTexture,B,Oe+st),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(y).__webglTexture,oe,it+st)),D.blitFramebuffer(Te,Ce,Te+Se,Ce+se,Ee,Ue,Ee+Se,Ue+se,D.DEPTH_BUFFER_BIT,D.NEAREST);ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||h.isRenderTargetTexture||Re.has(h)){const He=Re.get(h),ft=Re.get(y);ae.bindFramebuffer(D.READ_FRAMEBUFFER,N),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let Ft=0;Ft<he;Ft++)en?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.__webglTexture,B,Oe+Ft):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,He.__webglTexture,B),fn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ft.__webglTexture,oe,it+Ft):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ft.__webglTexture,oe),B!==0?D.blitFramebuffer(Te,Ce,Te+Se,Ce+se,Ee,Ue,Ee+Se,Ue+se,D.COLOR_BUFFER_BIT,D.NEAREST):fn?D.copyTexSubImage3D(xe,oe,Ee,Ue,it+Ft,Te,Ce,Se,se):D.copyTexSubImage2D(xe,oe,Ee,Ue,Te,Ce,Se,se);ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else fn?h.isDataTexture||h.isData3DTexture?D.texSubImage3D(xe,oe,Ee,Ue,it,Se,se,he,Ve,mt,We.data):y.isCompressedArrayTexture?D.compressedTexSubImage3D(xe,oe,Ee,Ue,it,We.width,We.height,he,Ve,We.data):D.texSubImage3D(xe,oe,Ee,Ue,it,Se,se,he,Ve,mt,We):h.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,oe,Ee,Ue,Se,se,Ve,mt,We.data):h.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,oe,Ee,Ue,We.width,We.height,Ve,We.data):D.texSubImage2D(D.TEXTURE_2D,oe,Ee,Ue,Se,se,Ve,mt,We);ae.pixelStorei(D.UNPACK_ROW_LENGTH,vt),ae.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ke),ae.pixelStorei(D.UNPACK_SKIP_PIXELS,cn),ae.pixelStorei(D.UNPACK_SKIP_ROWS,_t),ae.pixelStorei(D.UNPACK_SKIP_IMAGES,hi),oe===0&&y.generateMipmaps===!0&&y.mipmapsAutoUpdate===!0&&D.generateMipmap(xe),ae.unbindTexture()},this.initRenderTarget=function(h){Re.get(h).__webglFramebuffer===void 0&&Pe.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?Pe.setTextureCube(h,0):h.isData3DTexture?Pe.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?Pe.setTexture2DArray(h,0):Pe.setTexture2D(h,0),ae.unbindTexture()},this.resetState=function(){W=0,k=0,q=null,ae.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(n),t.unpackColorSpace=tt._getUnpackColorSpace()}}const La=new WeakSet;function Oh(e,n){n?La.add(e):La.delete(e)}const H0=e=>!e.visible||La.has(e),Bh=.08;class k0{spent=new WeakMap;rota=new Hh;next(n,t,i){const a=(this.spent.get(n)??0)+t,r=this.rota.time(n,a,i?Bh:0,t);return this.spent.set(n,r?0:a),r?Math.max(t,Math.min(.1,a)):null}}const Da=new Map;let Ii=100;function Gh(){Ii++;for(const[e,n]of Da)n[Ii%e]=0}function Co(e,n){let t=Da.get(e),i=0;t||Da.set(e,t=new Array(e).fill(0));for(let a=1;a<e;a++)t[(n-a)%e]+1<t[(n-i)%e]&&(i=a);return t[(n-i)%e]++,i}class Hh{less=new WeakMap;time(n,t,i,a){if(!i)return this.less.delete(n),!0;const r=Math.ceil(i/a-.001);if(!(r>1&&r<20))return t>=i;const s=this.less.get(n)??Co(r,Ii-1)*a,u=t>=i-s-1e-4;return this.less.set(n,u?Co(r,Ii)*a:s),u}}function z0(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),r={},s={},u=e[0].morphTargetsRelative,f=new Yt;f.morphTargetsRelative=u;let g=0;for(let m=0;m<e.length;++m){const v=e[m];let d=0,x=0;if(t!==(v.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const E in v.attributes){if(!i.has(E))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have compatible attributes; make sure "'+E+'" attribute exists among all geometries, or in none of them.'),null;r[E]===void 0&&(r[E]=[]),r[E].push(v.attributes[E]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of attributes."),null;if(u!==v.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const E in v.morphAttributes){if(!a.has(E))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+".  .morphAttributes must be consistent throughout all geometries."),null;if(v.morphAttributes[E].length!==e[0].morphAttributes[E].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have the same number of morph targets for the "'+E+'" morph attribute.'),null;s[E]===void 0&&(s[E]=[]),s[E].push(v.morphAttributes[E]),x++}if(x!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of morph attributes."),null;if(n){let E;if(t)E=v.index.count;else if(v.attributes.position!==void 0)E=v.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". The geometry must have either an index or a position attribute"),null;f.addGroup(g,E,m),g+=E}}if(t){let m=0;const v=[];for(let d=0;d<e.length;++d){const x=e[d].index;for(let E=0;E<x.count;++E)v.push(x.getX(E)+m);m+=e[d].attributes.position.count}f.setIndex(v)}for(const m in r){const v=yo(r[m]);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" attribute."),null;f.setAttribute(m,v)}for(const m in s){const v=s[m][0].length;if(v!==0){f.morphAttributes=f.morphAttributes||{},f.morphAttributes[m]=[];for(let d=0;d<v;++d){const x=[];for(let C=0;C<s[m].length;++C)x.push(s[m][C][d]);const E=yo(x);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" morphAttribute."),null;f.morphAttributes[m].push(E)}}}return f}function yo(e){let n,t,i,a=-1,r=0;for(let g=0;g<e.length;++g){const m=e[g];if(n===void 0&&(n=m.array.constructor),n!==m.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=m.itemSize),t!==m.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=m.normalized),i!==m.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const v=m.isInterleavedBufferAttribute?Ot:m.gpuType;if(a===-1&&(a=v),a!==v)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=m.count*t}const s=new n(r),u=new bt(s,t,i);let f=0;for(let g=0;g<e.length;++g){const m=e[g];if(m.isInterleavedBufferAttribute){const v=f/t;for(let d=0,x=m.count;d<x;d++)for(let E=0;E<t;E++){const C=m.getComponent(d,E);u.setComponent(d+v,E,C)}}else s.set(m.array,f);f+=m.count*t}return a!==void 0&&(u.gpuType=a),u}const Bs=new Float64Array(1),Po=new Int32Array(Bs.buffer);function kh(e,n=1e-4){n=Math.max(n,Number.EPSILON);const t=e.getIndex(),i=Object.values(e.attributes);let a=0;for(const _ of i)a+=_.itemSize;const r=i.length>0?i[0].count:0,s=t?t.count:r,u=n*.5,f=Math.pow(10,Math.log10(1/n)),g=u*f,m=new Float64Array(r*a);let v=0;for(const _ of i){const o=_.itemSize;for(let S=0;S<r;S++)for(let O=0;O<o;O++){const b=Math.trunc(_.getComponent(S,O)*f+g)+0;m[S*a+v+O]=b===b?b:.5}v+=o}let d=1;for(;d<r*2;)d<<=1;const x=d-1,E=new Uint32Array(d).fill(4294967295),C=new Uint32Array(r).fill(4294967295),c=new Uint32Array(r),l=new Uint32Array(s);let T=0;for(let _=0;_<s;_++){const o=t?t.getX(_):_;let S=C[o];if(S===4294967295){const O=o*a;let b=-2128831035;for(let z=0;z<a;z++)Bs[0]=m[O+z],b^=Po[0]^Po[1],b=Math.imul(b,2654435761),b^=b>>>16;b=Math.imul(b,2246822507),b^=b>>>13,b=Math.imul(b,3266489909),b^=b>>>16;let U=b&x;for(;;){const z=E[U];if(z===4294967295){c[T]=o,S=T++,E[U]=o;break}const A=z*a;let N=!0;for(let G=0;G<a;G++)if(m[A+G]!==m[O+G]){N=!1;break}if(N){S=C[z];break}U=U+1&x}C[o]=S}l[_]=S}const L=c.subarray(0,T),w=new Map,P=e.clone();for(const _ in e.attributes)P.setAttribute(_,Lo(e.attributes[_],L,w));for(const _ in e.morphAttributes)P.morphAttributes[_]=e.morphAttributes[_].map(o=>Lo(o,L,w));return P.setIndex(T>65535?new hs(l.buffer,1):new ms(l,1)),P}function V0(e,n){if(n===bc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===io||n===wc){let t=e.getIndex();if(t===null){const r=[],s=e.getAttribute("position");if(s!==void 0){for(let u=0;u<s.count;u++)r.push(u);e.setIndex(r),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,a=[];if(n===io)for(let r=1;r<=i;r++)a.push(t.getX(0)),a.push(t.getX(r)),a.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(a.push(t.getX(r)),a.push(t.getX(r+1)),a.push(t.getX(r+2))):(a.push(t.getX(r+2)),a.push(t.getX(r+1)),a.push(t.getX(r)));return a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),e.setIndex(a),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}function Lo(e,n,t=new Map){const i=e.isInterleavedBufferAttribute,a=i?e.data:e,r=i?a.stride:e.itemSize;let s=i?t.get(a):void 0;if(s===void 0){const f=new a.array.constructor(n.length*r);for(let g=0;g<n.length;g++)for(let m=0;m<r;m++)f[g*r+m]=a.array[n[g]*r+m];s=i?new a.constructor(f,r,a.meshPerAttribute):new e.constructor(f,e.itemSize,e.normalized,e.meshPerAttribute),s.setUsage(a.usage),i&&t.set(a,s)}const u=i?new e.constructor(s,e.itemSize,e.offset,e.normalized):s;return u.name=e.name,i||(u.gpuType=e.gpuType),u}const Gs=new Map([[Int8Array,127],[Uint8Array,255],[Uint8ClampedArray,255],[Int16Array,32767],[Uint16Array,65535],[Int32Array,2147483647],[Uint32Array,4294967295]]);function zh(e,n=e.itemSize){const{count:t,normalized:i}=e,{array:a}=e,r=e.isInterleavedBufferAttribute===!0,s=r?e.data.stride:e.itemSize,u=r?e.offset:0,f=new Float64Array(t*n),g=i?Gs.get(a.constructor):void 0;for(let m=0,v=0;m<t;m++)for(let d=0,x=u+m*s;d<n;d++)f[v++]=g?Math.max(a[x+d]/g,-1):a[x+d];return f}function W0(e,n,t){const{array:i}=e,a=e.normalized?Gs.get(i.constructor):void 0;for(let r=0,s=n*e.itemSize;r<t.length;r++,s++)i[s]=a?Math.round(Math.max(-1,Math.min(1,t[r]))*a):t[r]}const yi=7,gi=4*yi,Vh=.8,Wh=[-1,1,0,0],Xh=[1,1,.6,.25],qh=7;class $h{constructor(n,t){this.solid=n,this.cloth=t}ends=new Float32Array(gi);next=0;blocked=0;get waiting(){return this.blocked>0}look(n,t,i,a){const r=t.x-n.x,s=t.z-n.z,u=Math.hypot(r,s);if(u<2*i)return this.blocked=0,!1;for(let f=this.blocked>=gi?qh:1;f>0;f--){const g=this.next,m=Math.floor(g/yi),v=g%yi/(yi-1)*2-1,d=Wh[m],x=Xh[m];if(!this.ended(g,n,r+(d*r-v*s)/u*i,t.y+x*a-n.y,s+(d*s+v*r)/u*i,(u-i)/(u+d*i)))return this.blocked=0,!1;this.next=(g+1)%gi,this.blocked++}return this.blocked>=gi}ended(n,{x:t,y:i,z:a},r,s,u,f){const{ends:g,solid:m}=this,v=Vh/Math.hypot(r,u),d=g[n];if(this.cloth?.(t,i,a,t+r*f,i+s*f,a+u*f)||d&&d<f&&m(t+r*d,i+s*d,a+u*d))return!0;for(let x=2*v;x<f;x+=v)if(m(t+r*x,i+s*x,a+u*x))return g[n]=x,!0;return g[n]=0,!1}}let ni=null,Na,Fi=new WeakMap;const Do=5,No=6;let Kh=0;function X0(e,n){return ni=e,Na=n,Fi=new WeakMap,()=>{ni===e&&(ni=null,Na=void 0,Fi=new WeakMap)}}function Hs(e,n,t,i,a){if(!qe||!ni||n.distanceToSquared(t)<Do*Do)return!1;let r=Fi.get(e);return r||Fi.set(e,r={behind:new $h(ni,Na),hidden:!1,count:Kh++%No}),!r.hidden&&!r.behind.waiting&&++r.count%No?!1:r.hidden=r.behind.look(n,t,i,a)}const ca=.12,Yh=.06,Zh=.3,jh=2500,Qh=.25,Mn=new Ae,Oi=new Ae,Jh=new Tt,Uo=new Tt,ii=new Hn,Io=new WeakMap;function em({geometry:e,skeleton:n,bindMatrix:t}){const i=Io.get(e),{position:a,skinIndex:r,skinWeight:s}=e.attributes;if(i)return i;if(!a?.array?.length||!r||!s)return null;if(r.isInstancedBufferAttribute)return"loose";const u=n.boneInverses.map(g=>new Ae().setFromMatrixPosition(Jh.copy(g).invert())),f=new Float32Array(u.length);for(let g=0,m=Math.ceil(a.count/jh);g<a.count;g+=m){Mn.fromBufferAttribute(a,g).applyMatrix4(t);for(let v=0;v<4;v++)if(s.getComponent(g,v)>=Qh){const d=r.getComponent(g,v);d<f.length&&(f[d]=Math.max(f[d],Mn.distanceTo(u[d])))}}return Io.set(e,f),f}const tm=(e,n)=>{for(;n&&n!==e;)n=n.parent;return!!n};function nm(e,n){const t=new Map,i=(u,f)=>{t.set(u,Math.max(t.get(u)??0,f))},a=e.matrixWorld.getMaxScaleOnAxis();let r=0,s=ca;for(const u of n){if(u.isSkinnedMesh){const v=em(u);if(!v)return null;if(v==="loose"){s=Math.max(s,ca+Yh);continue}r++,v.forEach((d,x)=>{const E=u.skeleton.bones[x];d&&tm(e,E)&&i(E,d)});continue}const{parent:f,geometry:g}=u,m=f;if(f?.name!=="collar-tag"){if(!m?.isBone||!g.boundingSphere||g.isInstancedBufferGeometry){s=ca+Zh;continue}Oi.setFromMatrixPosition(m.matrixWorld),i(m,(ii.copy(g.boundingSphere).applyMatrix4(u.matrixWorld).center.distanceTo(Oi)+ii.radius)/a)}}return r?{bones:[...t.keys()],radii:[...t.values()],over:s}:null}function im({bones:e,radii:n,over:t},i,a,r,s){const u=a.getMaxScaleOnAxis();Uo.copy(i).invert().premultiply(a),s.makeEmpty();let f=!1;for(let g=0;g<e.length;g++){const m=(n[g]+t)*u;Mn.setFromMatrixPosition(e[g].matrixWorld).applyMatrix4(Uo),s.min.min(Oi.copy(Mn).subScalar(m)),s.max.max(Oi.copy(Mn).addScalar(m)),f||(ii.center.copy(Mn),ii.radius=m,f=r.intersectsSphere(ii))}return f?s:null}const mn=512,si=mn/4,an={value:er(si*4)};function er(e){const n=Math.ceil(e*4/mn);return new Za(new Float32Array(mn*n*4),mn,n,jt,Ot)}const li=[];function am(e,n){let t=0;for(let i=0;i<t+n;i++)li[i]&&(t=i+1);if(t+n>mn)throw new Error("Too many rows of corners");for(let i=t;i<t+n;i++)li[i]=e;return e.addEventListener("dispose",()=>ks(e)),t}function ks(e){li.forEach((n,t)=>{n===e&&(li[t]=null)})}let Tn=si;function rm(){Tn=si}function om(e){const n=Tn,{value:t}=an;return Tn+=e,Tn*4>t.image.width*t.image.height&&(an.value=er(Math.ceil(Tn*1.5)),an.value.image.data.set(t.image.data),t.dispose()),an.value.needsUpdate=!0,n}const zs=()=>an.value.image.data;function sm(e,n){zs()[e*4]=n*4}function lm(){an.value.dispose(),an.value=er(si*4),li.length=0,Tn=si}const cm=`
  uniform highp sampler2D tPlaces;
  vec4 placePart(int i) { return texelFetch(tPlaces, ivec2(i % ${mn}, i / ${mn}), 0); }
  mat4 placeOf(float row, int copy) { int i = int(placePart(int(row + 0.5)).x + 0.5) + copy * 4; return mat4(placePart(i), placePart(i + 1), placePart(i + 2), placePart(i + 3)); }`,sn=30;let wn=!0;const fm=()=>wn?"if (mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) < 0.5) discard;":"",dm=.12,Fo=new Map;function q0(e){const n=e?.polygonOffset?[e.polygonOffsetFactor,e.polygonOffsetUnits]:[0,0],t=n.join(),i=Fo.get(t);if(i)return i;const a=new Ya({polygonOffset:n[1]>0,polygonOffsetFactor:n[0],polygonOffsetUnits:n[1]});return a.customProgramCacheKey=()=>`body depth ${a.polygonOffset}`,a.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float aThin; varying float vThin;`).replace("#include <project_vertex>",`#include <project_vertex>
vThin = aThin;${a.polygonOffset?"":` gl_Position.z -= aThin * ${dm.toFixed(3)} * projectionMatrix[2].z;`}`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vThin;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vThin > 0.5) { ${fm()} }`)},Fo.set(t,a),a}function $0(e){return e.userData.thin=!0,e}function um(e){const n=(x,E)=>{const C=e.createShader(x);return e.shaderSource(C,`#version 300 es
precision highp float; precision highp sampler2DShadow; ${E}`),e.compileShader(C),C},t=e.createProgram(),i=n(e.VERTEX_SHADER,"void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0.0, 1.0); }"),a=n(e.FRAGMENT_SHADER,"uniform sampler2DShadow tFar; out vec4 seen; void main() { seen = vec4(texture(tFar, vec3(0.5, 0.5, 0.4)), texture(tFar, vec3(0.5, 0.5, 0.6)), 0.0, 1.0); }");e.attachShader(t,i),e.attachShader(t,a),e.linkProgram(t);const r=(x,E)=>{const C=e.createTexture();e.bindTexture(e.TEXTURE_2D,C);for(const c of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,c,E);return e.texStorage2D(e.TEXTURE_2D,1,x,4,4),C},s=(x,E)=>{const C=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,C),e.framebufferTexture2D(e.FRAMEBUFFER,x,e.TEXTURE_2D,E,0),C},u=r(e.DEPTH_COMPONENT16,e.LINEAR),f=r(e.RGBA8,e.NEAREST),g=e.createVertexArray(),m=s(e.DEPTH_ATTACHMENT,u),v=new Uint8Array(4);e.viewport(0,0,4,4),e.clearDepth(.5),e.clear(e.DEPTH_BUFFER_BIT);const d=s(e.COLOR_ATTACHMENT0,f);e.bindTexture(e.TEXTURE_2D,u),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL),e.useProgram(t),e.bindVertexArray(g),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.drawArrays(e.TRIANGLES,0,3),e.readPixels(1,1,1,1,e.RGBA,e.UNSIGNED_BYTE,v),e.clearDepth(1);for(const x of[m,d])e.deleteFramebuffer(x);for(const x of[u,f])e.deleteTexture(x);for(const x of[i,a])e.deleteShader(x);return e.deleteProgram(t),e.deleteVertexArray(g),v[0]>200&&v[1]<50}function K0(e){try{wn=um(e.getContext())&&!(Bc&&new URLSearchParams(location.search).has("nocompare"))}catch{wn=!1}e.resetState(),e.shadowMap.type=wn?ei:Cc}function Y0(e){const{shadow:n}=e,{x:t,y:i}=n.mapSize,a=new Fn(t,i,ri);a.compareFunction=wn?Ka:null,a.minFilter=a.magFilter=wn?Nt:Rt,n.map=new kt(t,i,{depthTexture:a,format:ds}),n.camera.layers.enable(sn),n.camera.updateProjectionMatrix()}const pm=5,hm=.35,Oo=14,mm=1.5,_m=8,Ua=300,gm=.3;let Bi=new WeakMap,Bt=1,vm=0,Cn=!0,Vs=null,yn=[],un=[],fa=0;const Bo=new Ae(1/0,0,0),$n=new Ae,Kn=new Ae,Ws=()=>({box:new Gn,query:null,asked:0,queued:!1,hidden:!1,wanted:0,next:0,late:!1});let tn=Ws();function Sm(e){if(Bt++,!qe||!Cn)return;const n=e.distanceTo(Bo)>mm;if(Bo.copy(e),n){un=[],Bi=new WeakMap;for(const i of yn.flat())i.late=!0}const t=performance.now();xm(),fa+=performance.now()-t,Bt%Ua===0&&(fa>gm*Ua&&(Cn=!1),fa=0),Cn||(yn=[],un=[],Bi=new WeakMap)}function xm(){for(;yn.length;){const e=yn[0],n=Bt-e[0].asked,t=Vs;if(n<2)return;if(!t.getQueryParameter(e[e.length-1].query,t.QUERY_RESULT_AVAILABLE)){if(n>_m)for(const i of e)i.hidden=!1,i.late=!0;return}yn.shift();for(const i of e){const a=!!t.getQueryParameter(i.query,t.QUERY_RESULT);i.asked=0,i===tn?a||(Cn=!1):i.late||(i.hidden=!a),i.late=!1}}}function Em(e,n,t){if(!qe||!Cn)return!1;let i=Bi.get(e);return i||(Bi.set(e,i=Ws()),i.next=Bt+vm++%Oo),i.wanted<Bt-1&&(i.hidden=!1,i.late=i.asked>0),i.wanted=Bt,t.distanceToPoint(n)<pm?i.hidden=!1:(!i.asked&&!i.queued&&(i.hidden||Bt>=i.next)&&(i.queued=!0,i.box.copy(t).expandByScalar(hm),i.next=Bt+Oo,un.push(i)),i.hidden)}function Z0(e){const n=new $i,t=new yc,i=new WeakMap;t.setAttribute("position",n.attributes.position).setIndex(n.index),t.instanceCount=0;const a=new xt(t,new zt({uniforms:{uMiddle:{value:new Ae},uSize:{value:new Ae}},colorWrite:!1,depthWrite:!1,side:Dt,vertexShader:"uniform vec3 uMiddle, uSize; void main() { gl_Position = projectionMatrix * viewMatrix * vec4(uMiddle + position * uSize, 1.0); }",fragmentShader:"void main() { gl_FragColor = vec4(0.0); }"}));return a.name="sight",a.frustumCulled=!1,a.raycast=()=>{},a.renderOrder=1e4,a.onAfterRender=(r,s,u)=>{if(u!==e||!un.length||!Cn)return;const f=Vs=r.getContext(),g=f.getParameter(f.CURRENT_PROGRAM);Bt>=tn.next&&!tn.asked&&(tn.next=Bt+Ua,tn.box.setFromCenterAndSize(Kn.set(0,0,-2*e.near).applyMatrix4(u.matrixWorld),$n.setScalar(.7*e.near)),un.push(tn));let m=i.get(g);m||i.set(g,m=["uMiddle","uSize"].map(d=>f.getUniformLocation(g,d)));const v=[];for(const d of un)d.queued=!1,d.query??=f.createQuery(),d.query&&(d.box.getCenter(Kn),d.box.getSize($n),f.uniform3f(m[0],Kn.x,Kn.y,Kn.z),f.uniform3f(m[1],$n.x,$n.y,$n.z),d===tn&&f.depthFunc(f.ALWAYS),f.beginQuery(f.ANY_SAMPLES_PASSED_CONSERVATIVE,d.query),f.drawElements(f.TRIANGLES,36,f.UNSIGNED_SHORT,0),f.endQuery(f.ANY_SAMPLES_PASSED_CONSERVATIVE),d===tn&&f.depthFunc(f.LEQUAL),r.info.update(36,f.TRIANGLES,1),d.asked=Bt,v.push(d));v.length&&yn.push(v),un.length=0},a}const rn=1024,Ia=new Map;let An=0;const ci={value:tr(1)};function tr(e){const n=new Za(new Uint32Array(rn*e*4),rn,e,ja,on);return n.needsUpdate=!0,n}const Gi=e=>e.attributes.position?.array.length>0&&!e.isInstancedBufferGeometry&&!e.groups.length&&Object.keys(e.attributes).every(n=>n==="position"||n==="normal"||n==="aSkin")&&!!e.attributes.normal&&(!e.index||e.index.array.length>0),Gt=e=>e.index?.count??e.attributes.position.count,Xs=e=>!!e.attributes.aSkin,qs=(e,n)=>e.attributes.position.count===n.attributes.position.count&&!!e.index&&e.index.count===n.index?.count&&e.index.array.every((t,i)=>t===n.index.array[i]),Mm=e=>Xs(e)?Gt(e)>240?1.3:2.2:Gt(e)>240?1.4:5;function Tm(e){const n=[];for(const t of[...new Set(e)].sort((i,a)=>Gt(a)-Gt(i))){const i=Gi(t)&&n.find(([a])=>Gi(a)&&(qs(a,t)||Gt(a)<500&&Gt(a)<Mm(a)*Gt(t)));i?i.push(t):n.push([t])}return n}function Am(e,n){const[t]=e,i=new Map,a=[],r=[];if(e.length<2)return{shape:t,rows:[{first:0,count:Gt(t),row:0}],ways:i.set(t,[0,1])};const s=new Yt,u=Tm(e),f=am(s,u.length),g=[];for(const v of u){const[d]=v,x=v.every(l=>qs(d,l)),E=x?d.attributes.position.count:Math.max(...v.map(Gt)),C={first:r.length,count:x?Gt(d):E,row:f+a.length},c=g.length/2;for(const l of v)i.set(l,[a.length,Rm(l,x,E,n)]);for(let l=0;l<C.count;l++)r.push(c+(x&&d.index?d.index.getX(l):l));for(let l=0;l<E;l++)g.push(C.row,c);a.push(C)}const m=new bt(new Float32Array(g),2);s.setAttribute("position",m),s.setAttribute("normal",m),s.setIndex(new bt(m.count>65535?new Uint32Array(r):new Uint16Array(r),1)),s.boundingSphere=t.boundingSphere??new Hn;for(const v of e)v.dispose();return{shape:s,rows:a,ways:i}}function Rm(e,n,t,i){const{position:a,normal:r,aSkin:s}=e.attributes,u=i?2:1,f=`${e.uuid} ${n?0:t} ${u}`,g=Ia.get(f);if(g!==void 0)return g;const m=An;An+=t*u;let{value:v}=ci;if(An>v.image.height*rn){const E=v;v=ci.value=tr(Math.ceil(An*1.5/rn)),v.image.data.set(E.image.data),E.dispose()}const d=v.image.data,x=new Float32Array(d.buffer);for(let E=0;E<t;E++){const C=(m+E*u)*4,c=n?E:Math.min(E,Gt(e)-1),l=n?E:e.index?e.index.getX(c):c,T=r.getX(l),L=r.getY(l),w=r.getZ(l),P=Math.abs(T)+Math.abs(L)+Math.abs(w)||1,_=T/P,o=w/P,S=L<0,O=S?(1-Math.abs(o))*(_<0?-1:1):_,b=S?(1-Math.abs(_))*(o<0?-1:1):o;x[C]=a.getX(l),x[C+1]=a.getY(l),x[C+2]=a.getZ(l),d[C+3]=Math.round(O*32767)&65535|Math.round(b*32767)<<16,i&&s&&(d[C+4]=[0,1,2,3].reduce((U,z)=>U|Math.round(s.getComponent(l,z)*255)<<z*8,0))}return v.needsUpdate=!0,Ia.set(f,m+2),m+2}function bm(){An&&(ci.value.dispose(),ci.value=tr(1),Ia.clear(),An=0,lm())}const Fa="attribute vec4 aSkin;",wm=`#define SKINNED
${Fa} vec4 shapeSkin;
`,Cm=`
#ifdef SKINNED
  #define STEP 2
#else
  #define STEP 1
#endif
#ifdef USE_INSTANCING
  uniform highp usampler2D tShapes; vec3 shapePoint, shapeNormal; mat4 shapePlace;${cm}
  // The last number of the place is 1 for a normal copy, and less than 0 when the place lies in a picture
  void shape() {
    #ifdef SKINNED
      shapeSkin = aSkin;
    #endif
    shapePlace = instanceMatrix; shapePoint = position; shapeNormal = normal;
    if (shapePlace[3].w < 0.0) shapePlace = placeOf(position.x, gl_InstanceID);
    if (shapePlace[3].w > 1.5) {
      int i = int(shapePlace[3].w + 0.5) - 2 + (gl_VertexID - int(position.y + 0.5)) * STEP; uvec4 t = texelFetch(tShapes, ivec2(i % ${rn}, i / ${rn}), 0); vec2 n = unpackSnorm2x16(t.w);
      shapePoint = uintBitsToFloat(t.xyz); shapeNormal = vec3(n.x, 1.0 - abs(n.x) - abs(n.y), n.y); shapePlace[3].w = 1.0;
      if (shapeNormal.y < 0.0) shapeNormal.xz = (1.0 - abs(shapeNormal.zx)) * vec2(shapeNormal.x < 0.0 ? -1.0 : 1.0, shapeNormal.z < 0.0 ? -1.0 : 1.0);
      shapeNormal = normalize(shapeNormal);
      #ifdef SKINNED
        i++; uint four = texelFetch(tShapes, ivec2(i % ${rn}, i / ${rn}), 0).x; shapeSkin = vec4(uvec4(four, four >> 8u, four >> 16u, four >> 24u) & 255u) / 255.0;
      #endif
    }
  }
  #define position shapePoint
  #define normal shapeNormal
  #define instanceMatrix shapePlace
  #ifdef SKINNED
    #define aSkin shapeSkin
  #endif
#endif
`,Go=new WeakSet;function Ho(e){if(Go.has(e))return e;Go.add(e);const n=e.onBeforeCompile,t=e.customProgramCacheKey();return e.onBeforeCompile=(i,a)=>{n.call(e,i,a),i.uniforms.tShapes=ci,i.uniforms.tPlaces=an;const r=i.vertexShader.includes(Fa);i.vertexShader=(r?wm:"")+Cm+i.vertexShader.replace(r?Fa:"","").replace(/void main\(\)\s*\{/,`$&
#ifdef USE_INSTANCING
shape();
#endif
`)},e.customProgramCacheKey=()=>`${t} shapes`,e.needsUpdate=!0,e}const Zt=new Map,Ht=new Set,da=8,Oa=7;function ym(e,n,t){const i=new Map,a=[];for(let m=0;m<n.length;m++){if(t(m)){a.push(m);continue}const v=e[m*4+3],d=`${Math.floor(e[m*4]/da)} ${Math.floor(e[m*4+1]/da)} ${Math.floor(e[m*4+2]/da)} ${v<.06?0:v<.15?1:v<.4?2:3}`,x=i.get(d);x?x.push(m):i.set(d,[m])}const r=[...a.length?[a]:[],...i.values()],s=new Int32Array(n.length),u=new Int32Array(r.length+1),f=new Float64Array(r.length*Oa);let g=0;return r.forEach((m,v)=>{u[v]=g;let d=0,x=0,E=0;for(const L of m)s[g++]=L,d+=e[L*4]/m.length,x+=e[L*4+1]/m.length,E+=e[L*4+2]/m.length;let C=0,c=0,l=0,T=0;for(const L of m){const w=Math.hypot(e[L*4]-d,e[L*4+1]-x,e[L*4+2]-E),P=e[L*4+3];C=Math.max(C,w),c=Math.max(c,w+P),l=Math.max(l,P),T=Math.max(T,n[L])}f.set(v||!a.length?[d,x,E,c+.01,C+.01,l*1.001,T*1.001]:[0,0,0,1/0,1/0,1/0,1/0],v*Oa)}),u[r.length]=g,{order:s,starts:u,balls:f}}const Pm=.075,Lm=.022,ua=.009,Hi=qe?.003:3e-4,Dm=.014,Nm=qe?.05:0,Um=new Ya,Rn=new Tt,Im=new Tt,at=new Hn,pn=new ui,Jn=new ui,nr=e=>[e.userData.far].flat()[0],Ba=e=>e.userData.shade??nr(e)??e,ko=e=>{const n=[e,...[e.userData.far??[]].flat()];return[0,1,2,3].map(t=>n[Math.min(t,n.length-1)])},$t=5;function j0(e){e.updateWorldMatrix(!0,!0);const n=[...Zt].filter(([_])=>{for(let o=_;o;o=o.parent)if(o===e)return!0;return!1}),t=new Tt().copy(e.matrixWorld).invert(),i=[],a=n.flatMap(([,_])=>_.greats);for(const[_,o]of n)o.open(),Zt.delete(_);e.traverse(_=>{const o=_;o.isInstancedMesh?o.userData.still&&o.count&&i.push(o):o.isMesh&&nr(o.geometry)&&o.geometry.userData.size&&!o.userData.still&&!a.some(S=>S.mesh===o)&&a.push(Fm(o))});const r=new Map,s=_=>_.material,u=(_,o)=>{const S=o?`shadow ${s(_).shadowSide??s(_).side}`:`${s(_).uuid} ${_.receiveShadow}`;r.has(S)||r.set(S,{first:_,name:_.name,dark:o,copies:new Map,found:new Map});const O=r.get(S);return O.name!==_.name&&(O.name=""),O},f=(_,o,S)=>{_.copies.set(o,(_.copies.get(o)??0)+S)};for(const _ of i){for(const o of new Set(ko(_.geometry)))f(u(_,!1),o,_.count);_.castShadow&&f(u(_,!0),Ba(_.geometry),_.count)}const g=[],m=[],v=new Set;for(const{first:_,name:o,dark:S,copies:O,found:b}of r.values()){const U=[...O.keys()],z=U.filter(Gi),A=!S&&z.some(Xs)?z:[];for(const N of[z.filter(G=>!A.includes(G)),A,...U.filter(G=>!Gi(G)).map(G=>[G])]){if(!N.length)continue;const{shape:G,rows:W,ways:k}=Am(N,N===A),q=new oi(G,_.material,N.reduce((j,ce)=>j+O.get(ce),0)),H={mesh:q,rows:W.map(j=>({...j,mesh:q,copies:0,from:0,next:0})),far:!1};N.length>1&&(Ho(_.material),v.add(G)),q.instanceMatrix.setUsage(Pc),q.boundingSphere=new Hn,q.frustumCulled=!1,q.receiveShadow=_.receiveShadow,q.name=o||(S?"shadows of copies":"copies"),q.userData.chosen=!0,S&&(q.castShadow=!0,q.layers.set(sn),q.customDepthMaterial=Ho(Um)),H.rows.length>1&&(q[S?"onAfterShadow":"onAfterRender"]=j=>Ym(j,H)),e.add(q);for(const[j,[ce,me]]of k)b.set(j,[m.length+ce,me]);g.push(H),m.push(...H.rows)}}const d=i.reduce((_,o)=>_+o.count,0),x=new Float32Array(d*16),E=new Float32Array(d*4),C=new Float32Array(d),c=new Int16Array(d*$t).fill(-1),l=new Float32Array(d*$t).fill(1),T=[];let L=0;for(const _ of new Set(i.map(o=>o.geometry)))for(const o of i){if(o.geometry!==_)continue;_.boundingSphere||_.computeBoundingSphere();const S=L,O=[...ko(_).map(U=>u(o,!1).found.get(U)),...o.castShadow?[u(o,!0).found.get(Ba(_))]:[]],b=(_.userData.size??_.boundingSphere.radius)/_.boundingSphere.radius;for(let U=0;U<o.count;U++,L++)o.getMatrixAt(U,Rn),Rn.premultiply(Im.multiplyMatrices(t,o.matrixWorld)).toArray(x,L*16),at.copy(_.boundingSphere).applyMatrix4(Rn.premultiply(e.matrixWorld)),E.set([...at.center,at.radius],L*4),C[L]=at.radius*b,O.forEach(([z,A],N)=>{(N<$t-1||at.radius>Nm)&&(c[L*$t+N]=z,l[L*$t+N]=A)});T.push({shape:_,material:s(o),from:S,to:L,dark:o.castShadow,lit:o.receiveShadow,moves:o.userData.moves}),o.userData.moves?.((U,z)=>{z.toArray(x,(S+U)*16),at.copy(_.boundingSphere).applyMatrix4(Rn.multiplyMatrices(e.matrixWorld,z)),E.set([...at.center,at.radius],(S+U)*4),C[S+U]=at.radius*b}),o.removeFromParent(),o.dispose()}const w=()=>{for(const{mesh:_}of g)_.removeFromParent(),_.dispose(),v.has(_.geometry)&&_.geometry.dispose();for(const{shape:_,material:o,from:S,to:O,dark:b,lit:U,moves:z}of T){const A=new oi(_,o,O-S);A.instanceMatrix.array.set(x.subarray(S*16,O*16)),A.castShadow=b,A.receiveShadow=U,A.userData.still=!0,A.userData.moves=z,e.add(A),A.updateWorldMatrix(!1,!1)}},P=new Uint8Array(d);for(const{from:_,to:o,material:S,moves:O}of T)(O||S.transparent)&&P.fill(1,_,o);return Zt.set(e,{places:x,balls:E,sizes:C,runs:T,drawings:g,rows:m,which:c,start:l,picks:new Int32Array(d*2),heaps:ym(E,C,_=>P[_]>0),greats:a,open:w}),()=>{Zt.delete(e);for(const{mesh:_}of g)ks(_.geometry);for(const _ of a)_.near.dispose(),_.far.dispose();Zt.size||bm()}}function Fm(e){const n=e.geometry,t=nr(n);n.boundingBox||n.computeBoundingBox();let i=null;return e.castShadow&&(i=new xt(Ba(n),e.material),i.castShadow=!0,i.customDepthMaterial=e.customDepthMaterial,i.layers.set(sn),i.name=e.name,e.castShadow=!1,e.add(i),i.updateMatrixWorld()),{mesh:e,dark:i,near:n,far:t,box:n.boundingBox.clone().applyMatrix4(e.matrixWorld),size:n.userData.size}}function Q0(e){return[...Zt].flatMap(([n,{runs:t,places:i}])=>t.filter(a=>a.material===e).map(({shape:a,from:r,to:s})=>{const u=new oi(a,e,0);return u.instanceMatrix=new Ts(i.subarray(r*16,s*16),16),u.count=s-r,u.matrixWorld.copy(n.matrixWorld),u}))}function J0(e,n,t){if(!qe)return[n,t];const i=[n,t].map(s=>new Ts(new Float32Array(s.array.length),4)),a=e.geometry,r={choose(s,u,f,g){const[m,v]=i.map(E=>E.array),d=[n.array,t.array];let x=0;for(let E=0;E<m.length;E+=4){const C=m[E+3];if(C&&(at.center.set(m[E],m[E+1]+C*.5,m[E+2]),at.radius=C*1.3,!(at.radius<at.center.distanceTo(f)*g*Hi||!s.intersectsSphere(at)))){for(let c=0;c<4;c++)d[0][x+c]=m[E+c],d[1][x+c]=v[E+c];x+=4}}a.instanceCount=x/4,e.visible=x>0;for(const E of[n,t])E.clearUpdateRanges(),E.addUpdateRange(0,x),E.needsUpdate=!0}};return Ht.add(r),a.addEventListener("dispose",()=>{Ht.delete(r)}),i}const fi=new Set;function e_(e){fi.add(new WeakRef(e))}function t_(e){e.userData.joint?.whole();for(const{mesh:n,main:t,dark:i}of e.userData.parts??[])t&&!e.userData.joint?.has(n)&&n.layers.enable(0),i&&(n.castShadow=!0)}const Om=[[/(Cometail|Eclipsowl|Frostruff|Icequill|Slipstreak|Solbark|Sunsqueak|Umbrapaw)_Claws/,.016],[/collar-band/,.025],[/Frostruff_Breath/,.014],[/(Cloudove|Coronix)_Feet/,.032],[/Sunsqueak_Seeds/,.05],[/Embergecko_(Soft|Crystals)/,.06],[/Cryolphin_Trail/,.075],[/^Parts$/,.016]],Bm=2.6,Gm=.004,$s=new Ae,Ks=new Ae,Ga=new Ae,Hm=1.9;let km=0;const Ys=new Tt,pa=new Gn,zm=new Ae;function Vm(e,n,t){if(!im(n,Ys,e.matrixWorld,pn,pa))return!1;const{min:i,max:a}=pa;return!Hs(e,t,zm.set((i.x+a.x)/2,i.y,(i.z+a.z)/2),Math.max(a.x-i.x,a.z-i.z)/2,a.y-i.y)&&!Em(e,t,pa)}function Wm(e,n){for(const t of fi){const i=t.deref();if(!i){fi.delete(t);continue}if(!i.parent||!i.visible)continue;Ys.copy(i.matrixWorld),i.updateWorldMatrix(!0,!1);const{userData:a}=i,r=i.matrixWorld.getMaxScaleOnAxis();if(!a.parts||--a.fresh<0){const d=!a.parts;a.room=qe&&!d?nm(i,a.parts.filter(x=>x.main).map(x=>x.mesh)):null,a.parts=qm(i,a.parts),a.fresh=d?km++%8:40}at.center.setFromMatrixPosition(i.matrixWorld);const s=Math.max(.01,at.center.distanceTo(e))*n/r;at.center.y+=.5*r,at.radius=Hm*r;const u=pn.intersectsSphere(at)&&(!a.room||Vm(i,a.room,e)),f=Jn.intersectsSphere(at)&&Zi(e),g=u?Xm(a.parts,e):1;Oh(i,!u&&!f);const{elements:m}=i.matrixWorld,v=u?Ks.set(e.x-m[12],0,e.z-m[14]).normalize().dot(Ga.set(m[8],0,m[10]).normalize()):1;for(const d of a.parts){const{mesh:x,mesh:{layers:E}}=d;if(d.main){const C=u&&d.radius>=s*Gm&&(d.trunk?v:g)>d.face&&!(qe&&(d.shut&&s>Bm&&d.shut.value<.02||d.below?.value===1));d.joined?a.joint.want(x,C):C?E.enable(0):E.disable(0)}(x.castShadow?!f:d.dark&&f)&&(x.castShadow=f,d.dark=!f),d.main&&(x.castShadow&&!E.isEnabled(0)?E.enable(sn):E.disable(sn))}a.joint?.list()}}function Xm(e,n){const{skeleton:t,geometry:i}=(e.find(s=>/Nose/.test(s.mesh.name))??e.find(s=>s.face>-1&&s.mesh.isSkinnedMesh))?.mesh??{};if(!t||!i?.attributes.skinIndex)return 1;const a=i.attributes.skinIndex.getX(0),r=t.bones[a];return r?(r.updateWorldMatrix(!0,!1),Ga.set(0,0,1).transformDirection(Rn.multiplyMatrices(r.matrixWorld,t.boneInverses[a])),Ga.dot(Ks.copy(n).sub($s.setFromMatrixPosition(r.matrixWorld)).normalize())):1}function qm(e,n=[]){const t=[],i=new Map(n.map(r=>[r.mesh,r])),a=e.userData.joint;return e.traverse(r=>{const s=r,{geometry:u}=s;if(!s.isMesh||s===a?.mesh)return;if(i.has(s)){t.push(i.get(s));return}const f=!!a?.has(s),g=f||s.layers.isEnabled(0),m=u.isInstancedBufferGeometry;if(!g&&!s.layers.isEnabled(sn))return;!u.boundingSphere&&!m&&u.computeBoundingSphere();const v=qe&&Om.find(([x])=>x.test(s.name))?.[1],d=v||(m?1/0:u.userData.size??u.boundingSphere.radius);t.push({mesh:s,radius:d<.16?d:1/0,main:g,joined:f,dark:!1,face:/Claws/.test(s.name)?s.userData.allRound?-2:-.75:/Nose|Mouth/.test(s.name)||s.parent?.name==="collar-tag"?-.5:/Eyes|Lids/.test(s.name)&&$m.test(s.name)?-.86:-2,trunk:/Claws/.test(s.name)||s.parent?.name==="collar-tag",shut:/Lids/.test(s.name)&&s.material.userData?.shut||null,below:s.userData.underClothes})}),t}const $m=/Solbark|Frostruff|Umbrapaw|Nebuletta/,Ha=new Ae(0,-1,0),Zs=new Ae;let js=1;const n_=e=>e.radius>=Zs.distanceTo(e.center)*js*Hi&&pn.intersectsSphere(e),hn=new Float64Array(24),ha=new Float64Array(24),Qs=new Float64Array(6);function zo({planes:e},n){e.forEach(({normal:t,constant:i},a)=>{n[a*4]=t.x,n[a*4+1]=t.y,n[a*4+2]=t.z,n[a*4+3]=i})}function vi(e,n,t,i,a){for(let r=0;r<24;r+=4)if(e[r]*n+e[r+1]*t+e[r+2]*i+e[r+3]<-a)return!1;return!0}function Zi(e,{center:n,radius:t}=at){return Js(e.y,n.x,n.y,n.z,t)}function Js(e,n,t,i,a){const r=Math.max(0,Math.min(90,(t-e+12)/Math.max(.05,-Ha.y)));for(let s=0,u=0;u<6;s+=4,u++){const f=hn[s]*n+hn[s+1]*t+hn[s+2]*i+hn[s+3];if(!(Math.max(f,f+Qs[u]*r)>-a))return!1}return!0}const Km=780,i_=e=>Math.min(2,Math.max(1,Km/e));function a_(e,n,t=1){if(Gh(),!qe&&!fi.size&&!Zt.size&&!Ht.size)return;e.updateMatrixWorld(),n.updateMatrixWorld(),n.target.updateMatrixWorld(),n.shadow.updateMatrices(n),Jn.copy(n.shadow.getFrustum()),pn.setFromProjectionMatrix(Rn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),Sm(e.position);const i=e.position,a=js=Math.tan(e.fov*Math.PI/360)*t;Zs.copy(i),Ha.setFromMatrixPosition(n.target.matrixWorld).sub($s.setFromMatrixPosition(n.matrixWorld)).normalize(),zo(pn,hn),zo(Jn,ha);for(let r=0;r<6;r++)Qs[r]=pn.planes[r].normal.dot(Ha);fi.size&&Wm(i,a);for(const r of Ht)r.choose(pn,Jn,i,a);rm();for(const[r,s]of Zt){if(r.userData.away)continue;const{balls:u,sizes:f,rows:g,which:m,picks:v,greats:d,heaps:{order:x,starts:E,balls:C}}=s;let c=0;for(const w of g)w.copies=0;const{x:l,y:T,z:L}=i;for(let w=0,P=0;w<E.length-1;w++,P+=Oa){const _=C[P],o=C[P+1],S=C[P+2],O=C[P+3],b=C[P+5],U=Math.max(0,Math.sqrt((_-l)**2+(o-T)**2+(S-L)**2)-C[P+4])*a,z=O===1/0,A=z||(!qe||b>U*ua)&&vi(ha,_,o,S,O),N=z||b>=U*Hi&&vi(hn,_,o,S,O);if(!(!A&&!N))for(let G=E[w];G<E[w+1];G++){const W=x[G],k=u[W*4],q=u[W*4+1],H=u[W*4+2],j=u[W*4+3],ce=f[W],me=k-l,Ge=q-T,Y=H-L,pe=Math.max(.01,Math.sqrt(me*me+Ge*Ge+Y*Y))*a;let ge=W*$t+4;A&&m[ge]>=0&&(!qe||j>pe*ua)&&vi(ha,k,q,H,j)&&(!qe||Js(T,k,q,H,j))&&(g[m[ge]].copies++,v[c++]=ge),!(!N||j<pe*Hi||!vi(hn,k,q,H,j))&&(ge=W*$t+(ce>=pe*Pm?0:ce>=pe*Lm?1:ce>=pe*ua?2:3),g[m[ge]].copies++,v[c++]=ge)}}el(s,c,!0);for(const w of d)w.mesh.geometry=w.size<Math.max(.01,w.box.distanceToPoint(i))*a*Dm?w.far:w.near,w.dark&&(w.box.getBoundingSphere(at),w.dark.visible=Jn.intersectsBox(w.box)&&Zi(i))}}function r_(){for(const e of Ht)e.drawAll?.();for(const e of Zt.values()){const{rows:n,which:t,sizes:i,picks:a}=e;for(const r of n)r.mesh.castShadow||(r.copies=0);for(let r=0;r<i.length;r++)n[t[r*$t]].copies++,a[r]=r*$t;el(e,i.length,!1)}}function el({places:e,drawings:n,rows:t,which:i,start:a,picks:r},s,u){for(const g of n){const{mesh:m,rows:v}=g;if(m.castShadow&&!u)continue;let d=0;for(const E of v)E.from=E.next=d,d+=E.copies;if(m.visible=d>0,v.length>1&&Pi){if(g.far||(g.far=!0,m.instanceMatrix.array.fill(-1),m.instanceMatrix.clearUpdateRanges(),m.instanceMatrix.needsUpdate=!0),!d)continue;const E=om(d),C=v.filter(c=>c.copies);for(const c of C)sm(c.row,c.from=c.next=E+c.from);m.geometry.setDrawRange(C[0].first,C[0].count),m.count=C.length>1?0:d;continue}const x=v.find(E=>E.copies)??v[0];v.length>1&&m.geometry.setDrawRange(x.first,x.count),m.count=x.copies,d&&(m.instanceMatrix.clearUpdateRanges(),m.instanceMatrix.addUpdateRange(0,d*16),m.instanceMatrix.needsUpdate=!0)}const f=zs();for(let g=0;g<s;g++){const m=r[g],v=t[i[m]];Zm(e,Math.floor(m/$t)*16,v.mesh.instanceMatrix.array[15]<0?f:v.mesh.instanceMatrix.array,v.next++,a[m])}}const Vo=new WeakMap;let Pi,Yn=new Int32Array(32),Si=new Int32Array(32),xi=new Int32Array(32);function Ym(e,{mesh:n,rows:t,far:i}){Pi===void 0&&(Pi=e.extensions.has("WEBGL_multi_draw")?e.extensions.get("WEBGL_multi_draw"):null);const a=e.getContext(),r=t.findIndex(v=>v.copies),s=t.filter((v,d)=>v.copies&&d>r);if(!s.length)return;const u=n.geometry.index.array.BYTES_PER_ELEMENT;if(i){t.length>Yn.length&&([Yn,Si,xi]=[Yn,Si,xi].map(()=>new Int32Array(t.length)));let v=0,d=0;for(const x of t)x.copies&&(Yn[v]=x.count,Si[v]=x.first*u,xi[v++]=x.copies,d+=x.count*x.copies);Pi.multiDrawElementsInstancedWEBGL(a.TRIANGLES,Yn,0,u>2?a.UNSIGNED_INT:a.UNSIGNED_SHORT,Si,0,xi,0,v),e.info.update(d,a.TRIANGLES,1);return}const f=a.getParameter(a.CURRENT_PROGRAM);let g=Vo.get(f);if(g===void 0&&Vo.set(f,g=a.getAttribLocation(f,"instanceMatrix")),g<0)return;const m=v=>{for(let d=0;d<4;d++)a.vertexAttribPointer(g+d,4,a.FLOAT,!1,64,v*64+d*16)};a.bindBuffer(a.ARRAY_BUFFER,a.getVertexAttrib(g,a.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING));for(const v of s)m(v.from),a.drawElementsInstanced(a.TRIANGLES,v.count,u>2?a.UNSIGNED_INT:a.UNSIGNED_SHORT,v.first*u,v.copies),e.info.update(v.count,a.TRIANGLES,v.copies);m(0)}function Zm(e,n,t,i,a){for(let r=0;r<15;r++)t[i*16+r]=e[n+r];t[i*16+15]=a}const ma="#include <defaultnormal_vertex>",Wo="#include <normal_fragment_begin>",Sn="void main() {",tl=e=>e.transparent&&e.side===Dt&&!e.forceSinglePass;function o_(e){const{material:n,onBeforeRender:t,onAfterRender:i}=e;if(!tl(n)||!n.isMeshStandardMaterial||e.geometry.isInstancedBufferGeometry)return e;const a={vertexShader:Lt.physical.vertexShader,fragmentShader:Lt.physical.fragmentShader,uniforms:{}};if(n.onBeforeCompile(a,void 0),![a.vertexShader.includes(ma),a.fragmentShader.includes(Wo),a.vertexShader.includes(Sn),a.fragmentShader.includes(Sn)].every(Boolean))return e;const r=n.onBeforeCompile,s=n.customProgramCacheKey();return n.forceSinglePass=!0,n.onBeforeCompile=(u,f)=>{r.call(n,u,f),u.vertexShader=u.vertexShader.replace(Sn,`flat varying int vCopy;
${Sn}
vCopy = gl_InstanceID;`).replace(ma,`${ma}
if (gl_InstanceID == 0) transformedNormal = - transformedNormal;`),u.fragmentShader=u.fragmentShader.replace(Sn,`flat varying int vCopy;
${Sn}
if ((vCopy == 0) == gl_FrontFacing) discard;`).replace(Wo,()=>Le.normal_fragment_begin.replace("gl_FrontFacing","true"))},n.customProgramCacheKey=()=>`${s} one pass`,e.onBeforeRender=(...u)=>{t.apply(e,u),Object.assign(u[3],{isInstancedBufferGeometry:!0,instanceCount:2})},e.onAfterRender=(...u)=>{const f=u[3];delete f.isInstancedBufferGeometry,delete f.instanceCount,i.apply(e,u)},e}function Xo(e){const n=Object.create(e,{_listeners:{value:void 0,writable:!0}});return e.addEventListener("dispose",()=>n.dispose()),n}function s_(e,n=0,t=!1){return qe&&(e.userData.still=!0,Object.assign(e.geometry.userData,{sway:n,fine:t})),e}function l_(e,n,t){const i=n.geometry,a=i.clone().setIndex([]);a.userData={far:i,size:t},n.geometry=a,e.geometry.userData.until=t}const jm=400,Qm=240,ka=.014,Jm=[.05,.12],e0=.0025;class ki{starts;counts;n=0;muted=null;constructor(n){this.starts=new Int32Array(n),this.counts=new Int32Array(n)}add(n,t){const{starts:i,counts:a}=this,r=this.n;for(const{ball:s,start:u,count:f}of n){if(!t(s))continue;const g=this.n-1;g>=r&&u-i[g]-a[g]<=Qm*3?a[g]=u+f-i[g]:(i[this.n]=u,a[this.n++]=f)}}put(n,t){const{starts:i,counts:a,n:r}=this;r&&i[r-1]+a[r-1]===n?a[r-1]+=t:(i[r]=n,a[this.n++]=t)}}let En;function ir(e,n,t){e.setDrawRange(n.starts[0],n.counts[0]),En&&n.n>1&&!tl(t)&&(n.muted=Object.assign(e,{isInstancedBufferGeometry:!0,instanceCount:0}))}function zi(e,n,t){const{starts:i,counts:a,n:r,muted:s}=n,u=s?0:1;if(s){const d=s;delete d.isInstancedBufferGeometry,delete d.instanceCount,n.muted=null}if(r<2)return;En===void 0&&(En=e.extensions.has("WEBGL_multi_draw")?e.extensions.get("WEBGL_multi_draw"):null);const f=e.getContext(),g=t?f.UNSIGNED_INT:f.UNSIGNED_SHORT,m=t?4:2;let v=0;for(let d=u;d<r;d++)v+=a[d],En?i[d]*=m:f.drawElements(f.TRIANGLES,a[d],g,i[d]*m);if(En?.multiDrawElementsWEBGL(f.TRIANGLES,a,u,g,i,u,r-u),En)for(let d=u;d<r;d++)i[d]/=m;e.info.update(v,f.TRIANGLES,1)}function t0(e,n,t,i,a,r){const s=zh(e.attributes.position,3),u=n.length/3,f=new Float64Array(u),g=[],m=new Gn,v=new Ae,d=9;e.computeBoundingBox();const{min:x}=e.boundingBox,E=Math.max(...e.boundingBox.getSize(v).toArray(),1e-6)*1.0001;for(let c=0;c<u;c++){const l=n[c*3]*3,T=n[c*3+1]*3,L=n[c*3+2]*3;let w=0;const P=(s[l]/3+s[T]/3+s[L]/3-x.x)/E*2**d,_=(s[l+1]/3+s[T+1]/3+s[L+1]/3-x.y)/E*2**d,o=(s[l+2]/3+s[T+2]/3+s[L+2]/3-x.z)/E*2**d;for(let S=d-1;S>=0;S--)w=w*8+(P>>S&1)+(_>>S&1)*2+(o>>S&1)*4;f[c]=w*2**21+c}f.sort();const C=(c,l,T)=>{if(c>=l)return;if(l-c>jm&&T>0){const b=8**(T-1)*2097152;for(let U=c;U<l;){const z=Math.floor(f[U]/b);let A=U+1;for(;A<l&&Math.floor(f[A]/b)===z;)A++;C(U,A,T-1),U=A}return}let L=1/0,w=1/0,P=1/0,_=-1/0,o=-1/0,S=-1/0;for(let b=c;b<l;b++)for(let U=0,z=f[b]%2**21*3;U<3;U++){const A=n[z+U],N=s[A*3],G=s[A*3+1],W=s[A*3+2];i[a+b*3+U]=t+A,N<L&&(L=N),N>_&&(_=N),G<w&&(w=G),G>o&&(o=G),W<P&&(P=W),W>S&&(S=W)}m.min.set(L,w,P),m.max.set(_,o,S);const O=m.getBoundingSphere(new Hn);O.radius+=r+.05,g.push({ball:O,start:a+c*3,count:(l-c)*3})};return C(0,u,d),g}function n0(e,n,t){const{position:i,normal:a}=e.attributes,r=new Map,s=new Map,u=[],f=m=>m>.35?1:m<-.35?2:0,g=m=>{let v=s.get(m);if(v===void 0){const d=[Math.floor(i.getX(m)/t),Math.floor(i.getY(m)/t),Math.floor(i.getZ(m)/t),a?f(a.getX(m))+3*f(a.getY(m))+9*f(a.getZ(m)):0].join();(v=r.get(d))===void 0&&r.set(d,v=m),s.set(m,v)}return v};for(let m=0;m<n.length;m+=3){const v=g(n[m]),d=g(n[m+1]),x=g(n[m+2]);v!==d&&d!==x&&x!==v&&u.push(v,d,x)}return Uint32Array.from(u)}const i0=e=>[e.material.uuid,e.layers.mask,e.receiveShadow,e.customDepthMaterial?.uuid,e.renderOrder,...Object.entries(e.geometry.attributes).map(([n,t])=>`${n} ${t.itemSize} ${t.normalized} ${t.array.constructor.name}`).sort()].join();class a0{constructor(n,t=!1){this.below=t;const[i]=n,a=i.layers.isEnabled(0),r=c=>c.index?.array??Uint32Array.from({length:c.attributes.position.count},(l,T)=>T),s=n.map(({geometry:c})=>{const l=[c.userData.far].flat()[0],T=r(c),L=[{g:c,list:T,size:0}];if(l&&L.push({g:l,list:r(l),size:c.userData.size}),c.userData.until&&L.push({g:c,list:[],size:c.userData.until}),c.userData.fine&&a)for(const w of Jm)L.push({g:c,list:n0(c,T,w),size:w*ka/e0});return L}),u=s.map(c=>[...new Set(c.map(l=>l.g))]),f=u.flat().reduce((c,l)=>c+l.attributes.position.count,0),g=new Yt,m=new Uint32Array(s.flat().reduce((c,l)=>c+l.list.length,0));for(const[c,l]of Object.entries(i.geometry.attributes))g.setAttribute(c,new bt(new l.array.constructor(f*l.itemSize),l.itemSize,l.normalized));let v=0,d=0;n.forEach((c,l)=>{const T=c.geometry.userData.sway,L=new Map;c.updateWorldMatrix(!0,!1);for(const P of u[l]){c.matrixWorld.equals(s0)||P.applyMatrix4(c.matrixWorld);for(const[_,o]of Object.entries(P.attributes))g.attributes[_].array.set(o.array,v*o.itemSize);L.set(P,v),v+=P.attributes.position.count}const w=s[l].map(({g:P,list:_,size:o})=>{const S=t0(P,_,L.get(P),m,d,T);return d+=_.length,{size:o,pieces:S}});this.things.push({box:c.geometry.boundingBox.clone().expandByScalar(.1+T),levels:a?w:[],dark:c.castShadow?w[c.geometry.userData.far?1:0].pieces:[]})}),this.wide=f>65535,g.setIndex(new bt(this.wide?m:new Uint16Array(m),1)),g.boundingBox=this.things.reduce((c,l)=>c.union(l.box),new Gn),g.boundingSphere=g.boundingBox.getBoundingSphere(new Hn);const x=this.things.reduce((c,l)=>c+Math.max(l.dark.length,...l.levels.map(T=>T.pieces.length)),0);this.main=new ki(x),this.shade=new ki(x),this.one=this.things.flatMap(c=>[...c.levels.flatMap(l=>l.pieces),...c.dark])[0];const E=Xo(i.material),C=()=>Object.assign(new xt(g,E),{frustumCulled:!1,name:n.length>1?"great things":i.name});this.mesh=C(),this.mesh.receiveShadow=i.receiveShadow,this.mesh.renderOrder=i.renderOrder,this.mesh.onBeforeRender=(c,l,T,L,w)=>this.begin(this.main,w),this.mesh.onAfterRender=c=>zi(c,this.main,this.wide),n.some(c=>c.castShadow)&&(this.dark=C(),this.dark.castShadow=!0,this.dark.layers.set(sn),i.customDepthMaterial&&(this.dark.customDepthMaterial=Xo(i.customDepthMaterial)),this.dark.onBeforeShadow=(c,l,T,L,w,P)=>this.begin(this.shade,P),this.dark.onAfterShadow=c=>zi(c,this.shade,this.wide),this.mesh.add(this.dark))}mesh;dark=null;things=[];main;shade;wide;one;begin(n,t){const{geometry:i}=this.mesh;n.n?ir(i,n,t):i.setDrawRange(this.one.start,this.one.count)}choose(n,t,i,a){const{main:r,shade:s,things:u,dark:f}=this;if(r.n=s.n=0,this.below){n=l0.copy(n);for(const{normal:g}of n.planes)g.y*=-1;i=c0.set(i.x,-i.y,i.z)}for(const{box:g,levels:m,dark:v}of u){const d=Math.max(.01,g.distanceToPoint(i))*a*ka;let x=m.length-1;for(;x>0&&m[x].size>d;)x--;m.length&&!m[x].pieces.length||(m.length&&n.intersectsBox(g)&&r.add(m[x].pieces,E=>n.intersectsSphere(E)),v.length&&t.intersectsBox(g)&&s.add(v,E=>t.intersectsSphere(E)&&Zi(i,E)))}r.n?this.mesh.layers.enable(0):this.mesh.layers.disable(0),f&&(f.visible=s.n>0)}drawAll(){this.main.n=0;for(const{levels:[n]}of this.things)n&&this.main.add(n.pieces,()=>!0);this.mesh.layers.enable(0)}}class r0{mesh;things=[];rows;constructor(n){const t=[],i=[],[{dark:a}]=n;for(const u of n){const{attributes:{position:f},index:g}=u.mesh.geometry,m=new Map;for(const v of u.things)v.dark.length&&(this.things.push({...v,dark:v.dark.map(({ball:d,start:x,count:E})=>{const C=i.length;for(let c=x;c<x+E;c++){const l=g.getX(c);let T=m.get(l);T===void 0&&(m.set(l,T=t.length/3),t.push(f.getX(l),f.getY(l),f.getZ(l))),i.push(T)}return{ball:d,start:C,count:E}})}),v.dark=[]);u.dark.removeFromParent(),u.dark=null}const r=new Yt,s=t.length/3>65535;r.setAttribute("position",new bt(Float32Array.from(t),3)),r.setIndex(new bt(s?Uint32Array.from(i):Uint16Array.from(i),1)),this.rows=new ki(this.things.reduce((u,f)=>u+f.dark.length,0)),this.mesh=Object.assign(new xt(r,a.material),{name:"great shadows",castShadow:!0,frustumCulled:!1,onBeforeShadow:()=>{this.rows.n?ir(r,this.rows,a.material):r.setDrawRange(0,0)},onAfterShadow:u=>zi(u,this.rows,s)}),a.customDepthMaterial&&(this.mesh.customDepthMaterial=a.customDepthMaterial),this.mesh.layers.set(sn)}choose(n,t,i,a){this.rows.n=0;for(const{box:r,levels:s,dark:u}of this.things){const f=s.at(-1);f&&!f.pieces.length&&f.size<=Math.max(.01,r.distanceToPoint(i))*a*ka||t.intersectsBox(r)&&this.rows.add(u,g=>t.intersectsSphere(g)&&Zi(i,g))}this.mesh.visible=this.rows.n>0}}function o0({dark:e}){if(!e)return null;const n=e.material,t=e.customDepthMaterial;return n.alphaTest||n.alphaMap||t&&(Object.hasOwn(t,"onBeforeCompile")||Object.hasOwn(t,"customProgramCacheKey"))?null:`${t?.uuid} ${n.shadowSide??n.side}`}const s0=new Tt,l0=new ui,c0=new Ae,nl=new WeakMap,c_=e=>nl.get(e)??e;function f_(e,n=!1){const t=new Map,i=[],a=[];e.updateWorldMatrix(!0,!0),e.traverse(u=>{const f=u;if(f.isMesh&&f.userData.still&&!Array.isArray(f.material)&&!f.isInstancedMesh){const g=i0(f);t.set(g,[...t.get(g)??[],f])}});for(const u of t.values()){const f=new a0(u,n);i.push(f),a.push(f),Ht.add(f);for(const{geometry:g}of u){g.dispose();for(const m of[g.userData.far].flat())m?.dispose()}for(const g of u)g.removeFromParent(),nl.set(g,f.mesh);e.add(f.mesh)}const r=i.map(u=>u.mesh),s=new Map;for(const u of i){const f=o0(u);f!==null&&s.set(f,[...s.get(f)??[],u])}for(const u of s.values()){if(!qe||u.length<2)continue;const f=new r0(u);Ht.add(f),a.push(f),e.add(f.mesh),r.push(f.mesh);for(const g of u)g.things.every(m=>!m.levels.length)&&(Ht.delete(g),g.mesh.geometry.dispose(),g.mesh.removeFromParent(),r.splice(r.indexOf(g.mesh),1))}return{meshes:r,end:()=>{for(const u of a)Ht.delete(u)}}}const d_=82;let za,Va,f0;const dn=new Float64Array(512*3);Rs(()=>{Va=gn.places,za=Va[0],f0=gn.chests,dn.fill(NaN)});const u_=e=>Va.find(n=>n.id===e),p_=(e,n)=>gn.land(e,n);function Ei(e,n){const t=((Math.imul(e*256|0,73856093)^Math.imul(n*256|0,19349663))>>>23)*3;return(dn[t]!==e||dn[t+1]!==n)&&(dn[t+2]=gn.height(e,n),dn[t]=e,dn[t+1]=n),dn[t+2]}const qo=(e,n,t=0)=>gn.ways?.bridge?.(e,n,t)??null,h_=(e,n)=>gn.ways?.side?.(e,n)??"",d0=`
  vec3 lava(vec2 p, float d, vec2 flow, float extra) {
    float px = max(length(dFdx(p)), length(dFdy(p))), blurred = smoothstep(0.12, 0.55, px);
    float speed = 0.16 * smoothstep(3.2, 0.0, d), wsum = 0.0, heat = 0.0, plate = 0.0;
    for (int i = 0; i < 2; i++) { // two overlapping flows so the pattern never visibly stretches
      float ph = fract(uTime * 0.05 + float(i) * 0.5); float w = 1.0 - abs(ph * 2.0 - 1.0);
      vec2 q = p - flow * ph * 20.0 * speed + float(i) * 13.7;
      q += 0.35 * vec2(fbm(q * 0.9), fbm(q * 0.9 + 4.0));
      vec2 g = q * 1.35, gi = floor(g); float d1 = 9.0, d2 = 9.0;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 c = gi + vec2(x, y); vec2 o = c + h22(c); float dd = length(g - o); if (dd < d1) { d2 = d1; d1 = dd; } else if (dd < d2) d2 = dd; }
      float crack = smoothstep(0.16 + 0.22 * fbm(q * 1.7), 0.0, d2 - d1);
      float veins = pow(1.0 - abs(2.0 * fbm(q * 3.4) - 0.94), 9.0);
      heat += w * max(crack, 0.55 * veins); plate += w * fbm(q * 6.0); wsum += w;
    }
    // Far away the cracks are smaller than a pixel and only their average glow is left
    heat = mix(heat / wsum, 0.30, blurred); plate = mix(plate / wsum, 0.47, blurred);
    heat = clamp(heat + 0.35 * smoothstep(1.4, 0.0, d) * plate + 0.55 * smoothstep(0.55, 0.0, abs(d - 1.95 - 0.4 * vnoise(p * 1.3))) + extra, 0.0, 1.2);
    vec3 crust = vec3(0.020, 0.014, 0.012) * (0.5 + plate) + vec3(0.10, 0.012, 0.002) * plate;
    return crust + vec3(2.6, 0.24, 0.02) * smoothstep(0.08, 0.5, heat) + vec3(4.4, 1.55, 0.16) * smoothstep(0.42, 0.95, heat) + vec3(3.0, 2.3, 0.9) * smoothstep(0.85, 1.2, heat);
  }`,u0="attribute vec3 aFlow; varying vec3 vFlow; varying vec3 vW; void main(){ vW = position; vFlow = aFlow; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",p0=`${Dn} uniform float uTime; varying vec3 vW; varying vec3 vFlow; ${d0}`;function h0(e){const n=[],t=[],i=[],a=[];Uc.forEach((v,d)=>{const x=Math.max(-128,v.from-1),E=Math.min(128,v.to+1),C=Math.ceil((E-x)/1.5),c=n.length/3;for(let l=0;l<=C;l++){l%_a===0&&l<C&&a.push({box:new Gn,start:i.length,count:6*Math.min(_a,C-l),at:new Ae,wide:0});const T=x+(E-x)*l/C,L=wi(d,T),w=.05,P=(wi(d,T+w)-wi(d,T-w))/(2*w),_=Math.hypot(1,P);for(const o of[-6,6]){const S=T-o*P/_,O=L+o/_;v.along==="x"?n.push(S,ao,O):n.push(O,ao,S);for(const b of[a[a.length-1],...l&&l<C&&l%_a===0?[a[a.length-2]]:[]])b.box.expandByPoint(m0.fromArray(n,n.length-3));v.along==="x"?t.push(v.flow/_,v.flow*P/_,d):t.push(v.flow*P/_,v.flow/_,d)}if(l<C){const o=c+l*2;v.along==="x"?i.push(o,o+1,o+2,o+2,o+1,o+3):i.push(o,o+2,o+1,o+2,o+3,o+1)}}});const s=new Yt,u=new Lc(vn.r+1.4,40).rotateX(-Math.PI/2).translate(vn.x,vn.level,vn.z),f=n.length/3,g=i.length;for(let v=0;v<u.attributes.position.count;v++)t.push(0,0,3);n.push(...u.attributes.position.array);for(const v of u.index.array)i.push(f+v);s.setAttribute("position",new ti(n,3)),s.setAttribute("aFlow",new ti(t,3)),s.setIndex(i),s.setDrawRange(0,g);const m=Vi=new xt(s,new zt({uniforms:{uTime:e},vertexShader:u0,side:Dt,fragmentShader:`${p0} ${ya}
      void main() {
        if (vFlow.z > 2.5) { vec2 c = vW.xz - vec2(${vn.x.toFixed(1)}, ${vn.z.toFixed(1)}); float far = length(c); gl_FragColor = vec4(lava(vW.xz, far, vec2(-c.y, c.x) / max(far, 0.5), 0.25), 1.0); return; }
        vec3 r = vec3(river0(vW.xz).x, river1(vW.xz).x, river2(vW.xz).x); float d = min(r.x, min(r.y, r.z));
        float own = vFlow.z < 0.5 ? r.x : vFlow.z < 1.5 ? r.y : r.z; if (own > 5.0 || own > d + 1e-4) discard;
        // Where two rivers meet the crust is torn open
        vec3 o = abs(r - own); float seam = vFlow.z < 0.5 ? min(o.y, o.z) : o.x;
        gl_FragColor = vec4(lava(vW.xz, d, vFlow.xy, 0.7 * smoothstep(0.7, 0.0, seam) * vnoise(vW.xz * 2.0 + uTime * 0.2)), 1.0);
      }`}));return m.name="lava",qe&&_0(m,a,{box:new Gn().setFromBufferAttribute(new ti(u.attributes.position.array,3)),start:g,count:i.length-g,at:new Ae,wide:0}),m}const _a=8,m0=new Ae;function _0(e,n,t){const i=[...n,t],a=new ki(i.length),{geometry:r}=e;for(const u of i)u.box.getCenter(u.at),u.wide=Math.max(u.box.max.x-u.box.min.x,u.box.max.z-u.box.min.z)/2,u.box.expandByScalar(.2);e.frustumCulled=!1;const s={choose(u,f,g){a.n=0;for(const m of Vi===e?n:i)u.intersectsBox(m.box)&&!Hs(m,g,m.at,m.wide,.3)&&a.put(m.start,m.count);a.n?e.layers.enable(0):e.layers.disable(0)},drawAll(){a.n=0,e.layers.enable(0)}};e.onBeforeRender=()=>{a.n&&ir(r,a,e.material)},e.onAfterRender=u=>zi(u,a,!1),Ht.add(s),e.add(Object.assign(new As,{dispose:()=>{Ht.delete(s)}}))}function m_(){Vi?.geometry.setDrawRange(0,1/0),Vi=null}let Vi=null;const di=Math.PI/180,Wa=(e,n)=>[+(Math.sin(e*di)*n).toFixed(3),+(Math.cos(e*di)*n).toFixed(3)],Xt=(e,n,t,i,a=0)=>e.map((r,s)=>{const[u,f]=Wa(r,n),[g,m]=Wa(r,typeof t=="number"?t:t[s]);return[u,f+a,g,m+a,i]}),Mi=(e,n,t,i=0)=>e.map((a,r)=>{const[s,u]=Wa(a,typeof n=="number"?n:n[r]);return[s,u+i,t,t]}),$o=[-92,-46,0,46,92],g0=[-58,-28,0,28,58],v0=[-33,0,33],ga=[-34,0,34],ar={gecko:{toes:Xt($o,.2,1.15,.11),pads:[[0,-.05,.44,.4],...Mi($o,1.28,.27)]},claws:{toes:Xt(g0,.3,[1,1.25,1.35,1.25,1],.12,-.15),pads:[[0,-.28,.52,.44]]},bird:{toes:[...Xt([-36,0,36],0,[1.35,1.6,1.35],.12),...Xt([180],0,.95,.11)]},climber:{toes:[...Xt([-24,22],0,[1.35,1.45],.15),...Xt([-146,150],0,[.95,1.1],.15)]},web:{toes:Xt(v0,0,2.1,.13,-.95),webs:[[-.48,.42,.4,.95,-17],[.48,.42,.4,.95,17]]},hoof:{pads:[[0,0,.92,1.04]],hollow:[[0,-.22,.56,.68],[0,-.95,.34,.42]]},cloven:{pads:[[-.4,0,.29,1.02,7],[.4,0,.29,1.02,-7]]},round:{pads:[[0,-.12,1,1],...Mi([-56,-20,20,56],1.1,.2,-.05)]},stego:{pads:[[0,-.24,.9,.86],...Mi([-40,0,40],[.92,1,.92],.34,-.02)],toes:Xt([-40,0,40],1.28,[1.36,1.46,1.36],.13,-.02)},hand:{toes:[[-.45,0,-.72,1,.15],[-.16,.1,-.24,1.32,.15],[.14,.1,.24,1.28,.15],[.38,0,.66,.98,.15],[.35,-.45,1.12,.1,.17]],pads:[[0,-.42,.6,.6]]},bear:{pads:[[0,-.36,.98,.52],[-.9,.36,.21,.24],[-.47,.66,.22,.26],[0,.76,.22,.27],[.47,.66,.22,.26],[.9,.36,.21,.24]],toes:[[-1.04,.8,-1.07,.88,.06],[-.53,1.16,-.55,1.26,.06],[0,1.27,0,1.38,.06],[.53,1.16,.55,1.26,.06],[1.04,.8,1.07,.88,.06]]},furry:{pads:[[0,0,.5,1.2],[-.24,.98,.17,.26],[.24,.98,.17,.26]]},trike:{pads:[[0,-.3,.82,.74],[-.6,.62,.27,.36,24],[0,.8,.3,.4],[.6,.62,.27,.36,-24]]},raptor:{toes:[...Xt(ga,.1,[1.15,1.4,1.15],.2,-.3),...Xt(ga,1.45,[1.62,1.88,1.62],.07,-.3)],pads:[[0,-.4,.4,.36],...Mi(ga,[1.1,1.35,1.1],.28,-.3)]}},Wi=Object.keys(ar),S0={embergecko:["gecko",.85,.92],sunsqueak:["claws",.5,.58],icequill:["claws",.52,.6],slipstreak:["claws",.58,.62],acornet:["claws",.52,.7],coronix:["climber",.85,.85],eclipsowl:["climber",.95,.95],cloudove:["bird",.62,.62],voidraptor:["raptor",.8,.8],nightwaddle:["web",.85,.85],duskbill:["web",.72,.66],mistcroak:["web",.55,.9],lumilotl:["claws",.6,.6],hailmane:["hoof",1.05,1],pulsebra:["hoof",.95,.9],starfawn:["cloven",.75,.7],astraffe:["cloven",1.15,1.1],elevoid:["round",1.75,1.6],brontobloom:["round",1.6,1.55],gravitoise:["round",.95,.9],sunkey:["hand",.72,.8],koalune:["hand",.82,.86],pandaura:["bear",1,.98],cometail:["furry",.6,.95],stegoflare:["stego",1.22,1.12],purrseid:["paw",.85,.8],umbrapaw:["paw",.85,.8],ocelumen:["paw",.9,.84],flennec:["paw",.75,.7],frostruff:["paw",1.08,1],leonova:["paw",1.12,1.04],glacitops:["trike",1.3,1.22],eggnova:["bird",.8,.8],voinky:["cloven",.8,.76],lambula:["cloven",.66,.62],moomet:["cloven",1,.95]},__=(e,n=!1)=>{const t=e&&S0[e];return t?{kind:t[0],size:t[n?2:1]}:{kind:"paw",size:n?.92:1}},x0=(e,n=!1)=>e==="paw"?0:e==="hand"&&n?10+Wi.length:10+Wi.indexOf(e),gt=e=>e.toFixed(3),E0=([e,n,t,i,a])=>`line(q, vec2(${gt(e)}, ${gt(n)}), vec2(${gt(t-e)}, ${gt(i-n)}), ${gt(a)})`,va=([e,n,t,i,a=0])=>`oval(${a?`turned(q - vec2(${gt(e)}, ${gt(n)}), vec2(${gt(Math.cos(a*di))}, ${gt(Math.sin(a*di))}))`:`q - vec2(${gt(e)}, ${gt(n)})`}, vec2(${gt(t)}, ${gt(i)}))`,Sa=e=>e.reduce((n,t)=>`min(${n}, ${t})`),M0=`
      float dent(float d) { return smoothstep(0.10, -0.30, d) - 0.22 * smoothstep(0.62, 0.25, d) * smoothstep(0.02, 0.25, d); }
      float egg(vec2 q, vec2 r) { return (length(q / r) - 1.0) * min(r.x, r.y); }
      // The same as egg, but also right beyond the tips of a long one
      float oval(vec2 q, vec2 r) { float a = length(q / r); return a < 1.0 ? (a - 1.0) * min(r.x, r.y) : a * (a - 1.0) / length(q / (r * r)); }
      float line(vec2 q, vec2 a, vec2 way, float r) { q -= a; return length(q - way * clamp(dot(q, way) / dot(way, way), 0.0, 1.0)) - r; }
      vec2 turned(vec2 q, vec2 t) { return vec2(q.x * t.x - q.y * t.y, q.x * t.y + q.y * t.x); }
      float foot(vec2 q, float kind) {
        if (kind > ${gt(9.5+Wi.length)}) { q.x = -q.x; kind = ${gt(x0("hand"))}; }
        ${Wi.map((e,n)=>{const{toes:t=[],pads:i=[],webs:a,hollow:r}=ar[e],s=[...t.map(E0),...i.map(va)];return`${n?"else ":""}if (kind < ${gt(10.5+n)}) { float m = dent(${t.length?"1.9":"1.2"} * ${Sa(s)}); ${a?`m = max(m, 0.5 * dent(${Sa(a.map(va))})); `:""}${r?`m *= 1.0 - 0.62 * smoothstep(0.10, -0.12, ${Sa(r.map(va))}); `:""}return m; }`}).join(`
        `)}
        return 0.0;
      }
`,T0={pads:[[0,-.32,.62,.5],[-.75,.32,.27,.35],[-.25,.64,.27,.37],[.25,.64,.27,.37],[.75,.32,.27,.35]]};function g_(e,n,t,i=1){const{toes:a=[],pads:r=[],webs:s=[]}=n==="paw"?T0:ar[n],u=([f,g,m,v,d=0])=>{e.beginPath(),e.ellipse(f*t,-g*t,m*t*i,v*t*i,d*di,0,7),e.fill()};e.globalAlpha=.45,s.forEach(u),e.globalAlpha=1,e.lineCap="round";for(const[f,g,m,v,d]of a)e.lineWidth=2*d*t*i,e.beginPath(),e.moveTo(f*t,-g*t),e.lineTo(m*t,-v*t),e.stroke();r.forEach(u)}const Xi=new Ae;Rs(()=>{Xi.set(...gn.light.sun).normalize()});const xa=[.5,.5],v_=(e,n)=>(xa[0]=e,xa[1]=n,xa),A0=232,Xa=`
  uniform float uWide; uniform highp sampler2D uSunMap; uniform sampler2D uGroundSun; uniform mat4 uSunMatrix;
  float farGround(vec3 p){ if (uWide < 0.5) return 1.0; vec2 q = p.xz / ${A0.toFixed(1)}; return mix(texture2D(uGroundSun, vec2(q.x + 0.5, 0.5 - q.y)).r, 1.0, smoothstep(0.46, 0.49, max(abs(q.x), abs(q.y)))); }
  float farStone(vec3 p, vec3 n){ if (uWide < 0.5) return 1.0; vec3 q = (uSunMatrix * vec4(p + n * 0.22, 1.0)).xyz; float s = 0.0;
    ${qe?`// The picture is coarse here. Nine looks that fade into each other, or its dots are stairs along the shadow
    vec2 size = vec2(textureSize(uSunMap, 0)), g = q.xy * size - 0.5, f = fract(g); ivec2 at = ivec2(floor(g)), most = ivec2(size) - 1;
    for (int i = 0; i < 9; i++) { ivec2 o = ivec2(i % 3, i / 3) - 1; vec2 w = vec2(o.x < 0 ? 1.0 - f.x : o.x > 0 ? f.x : 1.0, o.y < 0 ? 1.0 - f.y : o.y > 0 ? f.y : 1.0); s += w.x * w.y * step(q.z - 0.0012, texelFetch(uSunMap, clamp(at + o, ivec2(0), most), 0).r); } return s / 4.0; }`:"for (int i = 0; i < 5; i++) { vec2 o = i == 0 ? vec2(0.0) : vec2(i < 3 ? 1.6 : -1.6, float(i % 2) * 3.2 - 1.6); s += step(q.z - 0.0012, texture2D(uSunMap, q.xy + o / float(textureSize(uSunMap, 0).x)).r); } return s / 5.0; }"}
`,qa=e=>Le.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap[^;]*;/,n=>`{ vec3 sq = abs(vDirectionalShadowCoord[ i ].xyz / vDirectionalShadowCoord[ i ].w - 0.5) * 2.0; float close = smoothstep(1.0, 0.86, max(sq.x, sq.y)) * step(sq.z, 1.0);
    vec3 whole = directLight.color; ${n} float far = ${e};${qe&&e.startsWith("farGround")?" directLight.color *= smoothstep(0.0, 0.3, far);":""} directLight.color = mix(whole * far, directLight.color, uWide < 0.5 ? 1.0 : close); }`),S_=`
  float lower(float tall, vec2 root, float ground, vec3 pet){ vec2 from = root - cameraPosition.xz, line = pet.xz - cameraPosition.xz; float along = dot(from, line) / max(dot(line, line), 0.01), beside = length(from - line * along);
    return mix(tall, clamp(mix(cameraPosition.y, pet.y + 0.10, along) - ground, 0.22 * tall, tall), smoothstep(0.75, 0.38, beside) * step(0.0, along) * smoothstep(1.06, 0.98, along)); }`,Pn=8,Ea=4,Ln=9,il=Pn*Ln,Kt=5,qi=5,Ti=1e4,R0={paw:0,boot:2,sneaker:3,bunny:4},x_=(e,n)=>100*R0[e]+n,E_=(e,n)=>100*e+n,M_=(e,n)=>100+Math.max(1,Math.round(e*10))+Math.min(.95,n),b0=e=>e<100?e:e<200?Math.floor(e-100)/10:e%100,w0=e=>e>=100&&e<200?e%1:Math.max(0,b0(e)*.081-.1);class C0{uBlobs={value:Array.from({length:Kt*qi},()=>new dt(Ti,0,0,.1))};uPrints={value:Array.from({length:il},()=>new dt(0,0,0,0))};uNear={value:Array.from({length:Ln},()=>new Ae(Ti,0,0))};walkers=new WeakMap;next={own:0,others:0};addPrint(n,t,i,a,r=this){let s=this.walkers.get(r);(!s||s.used>=Pn)&&this.walkers.set(r,s={group:r===this?this.next.own++%Ea:Ea+this.next.others++%(Ln-Ea),used:0});const u=this.uPrints.value.slice(s.group*Pn,(s.group+1)*Pn);u[s.used++].set(n,t,i,a);const f=u.filter(x=>x.w>0),g=f.map(x=>x.x),m=f.map(x=>x.y),v=(Math.min(...g)+Math.max(...g))/2,d=(Math.min(...m)+Math.max(...m))/2;this.uNear.value[s.group].set(v,d,.1+Math.max(...f.map(x=>Math.hypot(x.x-v,x.y-d)+w0(x.w))))}follow(n){for(let t=0;t<qi;t++){const i=n[t],a=i?.bulk??1;for(let r=0;r<Kt-1;r++){const s=i?.paws[r],u=this.uBlobs.value[t*Kt+r].set(s?.x??Ti,s?s.y-.037*a:0,s?.z??0,.066*a),f=i?.lies?.much?i.lies:null;f&&(s?u.lerp(f.at[r],f.much):u.copy(f.at[r]).setW(Math.max(.001,f.much*f.at[r].w)))}this.uBlobs.value[t*Kt+4].set(i?i.spot.x+i.shift.x:Ti,i?i.spot.y+i.shift.y:0,i?i.spot.z+i.shift.z:0,.3*a)}}}const al=`
      uniform vec4 uBlobs[${Kt*qi}]; uniform vec4 uPrints[${il}]; uniform vec3 uNear[${Ln}];
      float paw(vec2 p, vec4 pr) {
        vec2 q = p - pr.xy; float sz = 0.034 * pr.w; if (dot(q, q) > sz * sz * 5.0) return 0.0;
        float c = cos(pr.z), s = sin(pr.z); q = vec2(q.x * c - q.y * s, q.x * s + q.y * c) / sz;
        float m = smoothstep(0.85, 0.10, length((q - vec2(0.0, -0.32)) * vec2(1.0, 1.25)));
        for (int i = 0; i < 4; i++) { float f = float(i) - 1.5; m = max(m, smoothstep(0.46, 0.05, length((q - vec2(f * 0.50, 0.68 - 0.16 * f * f)) * vec2(1.15, 0.9)))); }
        float rim = smoothstep(1.7, 1.2, length(q)) * smoothstep(0.7, 1.2, length(q));
        return m - 0.22 * rim;
      }
${M0}      // Prints of shoes and of all other feet. pr.w is 100 for each kind, and the size
      float shoe(vec2 p, vec4 pr) {
        float kind = floor(pr.w * 0.01), rest = pr.w - 100.0 * kind; vec2 q = p - pr.xy; float c = cos(pr.z), s = sin(pr.z);
        if (kind < 1.5) { // the wheels of a skate: two thin lines, as long as it rolled
          float far = fract(rest), wide = 0.0042 * floor(rest); if (dot(q, q) > (far + 0.08) * (far + 0.08)) return 0.0;
          q = vec2(q.x * c - q.y * s, q.x * s + q.y * c);
          return dent((abs(abs(q.x) - wide) - 0.0065) * 90.0) * smoothstep(far + 0.008, far - 0.004, abs(q.y));
        }
        float sz = 0.034 * rest; if (dot(q, q) > sz * sz * 5.6) return 0.0;
        q = vec2(q.x * c - q.y * s, q.x * s + q.y * c) / sz;
        if (kind > 9.5) return foot(q, kind);
        if (kind < 2.5) return max(dent(egg(q - vec2(0.0, 0.52), vec2(0.86, 1.04))), dent(egg(q - vec2(0.0, -1.12), vec2(0.68, 0.46)))); // a sole and a heel
        if (kind < 3.5) return dent(egg(q - vec2(0.0, 0.02), vec2(0.92 + 0.10 * q.y, 1.52))) * (0.62 + 0.38 * smoothstep(-0.35, 0.35, sin(q.y * 8.5 + 3.0 * abs(q.x)))); // a sole with waves
        float face = dent(egg(q - vec2(0.0, -0.55), vec2(1.02, 0.86))), ears = dent(egg(vec2(abs(q.x) - 0.46 - 0.14 * (q.y - 0.4), q.y - 0.95), vec2(0.27, 0.86)));
        float eyes = smoothstep(0.24, 0.12, length(vec2(abs(q.x) - 0.40, q.y + 0.40))) + smoothstep(0.20, 0.10, length(q - vec2(0.0, -0.78)));
        return max(face, ears) * (1.0 - 1.3 * min(1.0, eyes));
      }
      int gTrod; // which groups of prints are close to this dot, one bit for each
      void lookForPrints(vec2 p, float dist) { gTrod = 0; if (dist < 14.0) { vec2 off; ${Yo(Ln,e=>`off = p - uNear[${e}].xy; if (dot(off, off) < uNear[${e}].z * uNear[${e}].z) gTrod |= ${1<<e};`)} } }
      float pressed(vec2 p) {
        float m = 0.0;
        for (int g = 0; g < ${Ln}; g++) {
          if ((gTrod >> g & 1) == 0) continue;
          for (int i = 0; i < ${Pn}; i++) { vec4 pr = uPrints[g * ${Pn} + i]; if (pr.w > 0.0) { float v = pr.w < 100.0 ? paw(p, pr) : shoe(p, pr); m = abs(v) > abs(m) ? v : m; } }
        }
        return m;
      }
`,rl=e=>`
        ${Yo(qi,n=>`{
          vec4 body = uBlobs[${n*Kt+4}]; vec3 off = ${e} - body.xyz; float wide = 1.0 / body.w, r2 = dot(off.xz, off.xz) * wide * wide; if (r2 <= 7.0) {
          vec4 a = uBlobs[${n*Kt}], b = uBlobs[${n*Kt+1}], c = uBlobs[${n*Kt+2}], d = uBlobs[${n*Kt+3}], ox = ${e}.x - vec4(a.x, b.x, c.x, d.x), oz = ${e}.z - vec4(a.z, b.z, c.z, d.z), up = max(vec4(a.y, b.y, c.y, d.y) - ${e}.y, 0.0); vec4 paw = 1.0 / vec4(a.w, b.w, c.w, d.w); float over = max(0.0, -off.y) * wide / 1.6;
          vec4 dark = 1.0 - 0.72 * exp(-paw * paw * (1.5 * (ox * ox + oz * oz) + 0.390625 * up * up));
          shade *= (1.0 - 0.50 * exp(-1.5 * r2 - over * over)) * dark.x * dark.y * dark.z * dark.w; } }`)}`,ol=e=>`if (gTrod != 0) { float e = max(0.0016, px * 0.9); gn = normalize(gn + keep * (${e}) * vec3(pressed(p + vec2(e, 0.0)) - gPress, 0.0, pressed(p + vec2(0.0, e)) - gPress) / e); }`,sl=e=>`
          float h = keep > 0.0 ? ${e} : 0.0, few = 0.01 * px * px, xx = dx.x * dx.x + dy.x * dy.x + few, zz = dx.y * dx.y + dy.y * dy.y + few, xz = dx.x * dx.y + dy.x * dy.y;
          vec2 climbs = dx * dFdx(h) + dy * dFdy(h);
          gn = normalize(gn - keep * vec3(zz * climbs.x - xz * climbs.y, 0.0, xx * climbs.y - xz * climbs.x) / max(1e-20, xx * zz - xz * xz));`;function Li(e,n){n=Math.max(1,Math.round(n*_r.stones));const t=Zn(e,n),i=_r.stones>.6?4:3;if(!qe)return t;const a=Zn(e,0),r=n>1?Zn(e,1):t;return t.userData={far:[n>i?Zn(e,i):n>1?r:t,r,a],shade:n>2?Zn(e,2):t},t}function T_(e,n){const t=Li(e,n);return qe&&(t.userData.size=2.4),t}function A_({position:{x:e,y:n,z:t},rotation:i,scale:a}){const r=.92*Math.min(a.x,a.z),s=.92*Math.max(a.x,a.z)-r,u=i.y+(a.x>a.z?0:-Math.PI/2),f=n+.9*a.y;return(s>.15*r?[-s,0,s]:[0]).map(g=>({x:e+Math.cos(u)*g,z:t-Math.sin(u)*g,r,top:f}))}function Zn(e,n){const t=Zo(e*991+5),i=kh(new Qa(1,n).deleteAttribute("uv").deleteAttribute("normal"),1e-4),a=Array.from({length:13},()=>({n:new Ae(t()-.5,t()-.5,t()-.5).normalize(),d:.5+.36*t()})),r=i.attributes.position,s=new Ae;for(let u=0;u<r.count;u++){s.fromBufferAttribute(r,u);for(const v of a){const d=s.dot(v.n)-v.d;d>0&&s.addScaledVector(v.n,-d*.94)}const f=e*7.3,g=Wn(s.x*2.3+f,s.y*2.3)+Wn(s.y*2.3+f,s.z*2.3)+Wn(s.z*2.3+f,s.x*2.3),m=Wn(s.x*8+f,s.y*8+s.z*5)+Wn(s.z*8+f,s.x*8-s.y*5);s.multiplyScalar(1+g*.055+m*.018),r.setXYZ(u,s.x,s.y,s.z)}return i.computeVertexNormals(),i}function R_({uniforms:e,helpers:n="",color:t,relief:i,exact:a,deep:r},s,u,{uBlobs:f,uPrints:g,uNear:m}){const v=new Ca({color:16777215,metalness:0});return v.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTime:s,uBlobs:f,uPrints:g,uNear:m,...u,...e}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aLand; varying vec2 vLand; varying vec3 vW; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position; vWN = normal; vLand = aLand;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
      ${Dn} ${Xa}
      varying vec2 vLand; uniform float uTime; varying vec3 vW; varying vec3 vWN; float gPress, gRough; vec3 gGlow;
      ${al} ${n}
      float relief(vec2 p, float own, float detail) { ${i} }`).replace("#include <color_fragment>",`
        vec3 gn = normalize(vWN); float dist = length(vViewPosition), own = vLand.y, shade = 1.0; gRough = 0.9; gGlow = vec3(0.0); lookForPrints(vW.xz, dist); gPress = gTrod != 0 ? pressed(vW.xz) : 0.0;
        ${t}
        ${rl("vW")}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += gGlow;").replace("#include <normal_fragment_maps>",`
        {
          vec2 p = vW.xz, dx = dFdx(p), dy = dFdy(p); float px = max(length(dx), length(dy)), detail = smoothstep(0.012, 0.002, px), keep = smoothstep(0.30, 0.02, px);
          ${qe&&!a?sl("relief(p, own, detail)"):`float e = max(0.0016, px * 0.9), h0 = relief(p, own, detail);
          gn = normalize(gn - keep * vec3(relief(p + vec2(e, 0.0), own, detail) - h0, 0.0, relief(p + vec2(0.0, e), own, detail) - h0) / e);`}
          ${r?ol(r):""}
          normal = normalize((viewMatrix * vec4(gn, 0.0)).xyz);
        }`).replace("#include <lights_fragment_begin>",qa("farGround(vW)")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        shade *= 1.0 - vLand.x; reflectedLight.indirectDiffuse *= shade; reflectedLight.directDiffuse *= mix(1.0, shade, 0.60 - 0.25 * shade);`)},v}function b_(e,n,t=""){const i=new xt(new Qa(1500,2),new zt({side:St,depthWrite:!1,uniforms:{uSun:{value:Xi},uTime:n,uDisc:{value:1}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`${Dn} uniform vec3 uSun; uniform float uTime, uDisc; varying vec3 vDir; ${t}
      void main(){ vec3 d = normalize(vDir); float up = max(d.y, 0.0), s = clamp(dot(d, uSun), 0.0, 1.0); vec3 c; ${e} gl_FragColor = vec4(c, 1.0); }`}));return i.name="sky",i.frustumCulled=!1,i.renderOrder=10,i}const y0=`
const mat3 TURN_A = mat3(0.80, 0.36, -0.48, -0.60, 0.48, -0.64, 0.0, 0.80, 0.60), TURN_B = mat3(0.36, 0.48, -0.80, -0.80, 0.60, 0.0, 0.48, 0.64, 0.60);
/** The same number as vnoise3 in w, and in xyz how it climbs. After a turn, "slope * TURN" is the slope in the space from before. */
vec4 slope3(vec3 p){ vec3 i = floor(p), f = p - i, u = f*f*(3.0-2.0*f), d = 6.0*f*(1.0-f); ivec3 n = ivec3(i); ivec2 at = n.xy + n.z * ivec2(37, 17);
  highp vec4 a = texelFetch(uNoise, at & ${Ji-1}, 0), e = texelFetch(uNoise, (at + ivec2(37, 17)) & ${Ji-1}, 0) - a, h = a + e * u.z; vec2 g = mix(h.xz, h.yw, u.x), k = mix(e.xz, e.yw, u.x);
  return vec4(d.x * mix(h.y - h.x, h.w - h.z, u.y), d.y * (g.y - g.x), d.z * mix(k.x, k.y, u.y), mix(g.x, g.y, u.y)); }
/** One small thing in each cube of space, like a grain or a bubble: the way from its middle to this point, 1 long at its edge, and four numbers of its own. Only one look into the table. */
vec3 oneIn(vec3 p, float wide, out vec4 own){ vec3 i = floor(p); ivec3 n = ivec3(i); own = texelFetch(uNoise, (n.xy + n.z * ivec2(37, 17)) & ${Ji-1}, 0); return (p - i - 0.5 - (0.5 - wide) * (2.0 * own.xyz - 1.0)) / wide; }
/** Leans a normal as the camera sees it. "slope" is in the space of the world: metres up for each metre on. */
vec3 dent(vec3 n, vec3 slope){ vec3 g = (viewMatrix * vec4(slope, 0.0)).xyz; return normalize(n - g + n * dot(n, g)); }
/** Metres between two dots of the picture. */
float dotAt(vec3 p){ return max(length(dFdx(p)), length(dFdy(p))); }
`,P0={uTip:{value:new dt},uCaps:{value:Array.from({length:4},()=>new dt(0,1e4,0,0))}},L0="uniform vec4 uTip, uCaps[4];",D0=`
  if (uTip != vec4(0.0)) for (int i = 0; i < 4; i++) {
    vec3 d = position - uCaps[i].xyz; vec2 tip = (i == 0 || i == 2 ? uTip.xy : uTip.zw) * smoothstep(-0.30, 0.25, d.y) * step(length(d.xz), uCaps[i].w);
    transformed += vec3(-tip.y * d.y, tip.y * d.x - tip.x * d.z, tip.x * d.y);
  }`,N0=38,Ko=e=>wi(0,e),U0=`
  ${Dn}
  uniform vec3 uSun; uniform float uTime; uniform float uDisc; varying vec3 vDir;
  void main() {
    vec3 d = normalize(vDir);
    float up = max(d.y, 0.0), s = dot(d, uSun);
    float toward = pow(clamp(dot(normalize(vec3(d.x, 0.0, d.z)), normalize(vec3(uSun.x, 0.0, uSun.z))) * 0.5 + 0.5, 0.0, 1.0), 2.5);
    vec3 horizon = mix(vec3(0.58, 0.37, 0.33), vec3(1.30, 0.78, 0.50), toward);
    vec3 mid = mix(vec3(0.24, 0.21, 0.31), vec3(0.50, 0.36, 0.36), toward);
    vec3 zenith = vec3(0.075, 0.085, 0.165);
    vec3 c = mix(horizon, mid, smoothstep(0.0, 0.28, up));
    c = mix(c, zenith, smoothstep(0.16, 0.95, up));

    // Faint stars overhead
    vec3 sp = d * 190.0; vec3 cell = floor(sp); float star = h31(cell);
    c += vec3(0.9, 0.95, 1.0) * smoothstep(0.9972, 1.0, star) * smoothstep(0.45, 0.10, length(fract(sp) - 0.5)) * smoothstep(0.30, 0.85, up) * 0.7;

    // A pale ringed planet
    vec3 pd = normalize(vec3(-0.17, 0.155, 1.0)); vec3 px = normalize(cross(vec3(0.25, 1.0, 0.0), pd)), py = cross(pd, px);
    vec2 q = vec2(dot(d, px), dot(d, py)) / 0.062;
    if (dot(d, pd) > 0.0) {
      float r = length(q);
      vec2 e = vec2(q.x, q.y / 0.22); float er = length(e);
      float ring = smoothstep(1.35, 1.42, er) * smoothstep(2.25, 2.10, er) * (0.55 + 0.45 * vnoise(vec2(er * 26.0, 1.0))) * (1.0 - 0.8 * smoothstep(0.03, 0.0, abs(er - 1.86)));
      vec3 pc = vec3(0.92, 0.66, 0.50);
      if (r < 1.0) {
        vec3 n = vec3(q, sqrt(1.0 - r * r)); vec3 wn = n.x * px + n.y * py - n.z * pd;
        float lit = clamp(dot(wn, uSun) * 1.2 + 0.25, 0.0, 1.0);
        float bands = 0.82 + 0.28 * fbm(vec2(q.y * 7.0 + 0.4 * fbm(q * 3.0), q.x * 0.6));
        c = mix(c, c * 0.72 + pc * bands * lit * 0.62, smoothstep(1.0, 0.975, r) * 0.88);
      }
      if (r > 1.0 || q.y < 0.0) c += pc * ring * 0.20;
    }

    // High thin cloud, lit from below by the low sun
    vec2 cp = d.xz / (up + 0.13);
    float cl = fbm(vec2(cp.x * 0.9 + cp.y * 0.4, cp.y * 2.6 - cp.x * 0.7) + uTime * 0.003);
    cl = smoothstep(0.47, 0.82, cl) * smoothstep(0.02, 0.18, up) * smoothstep(1.0, 0.4, up);
    c = mix(c, mix(vec3(0.72, 0.42, 0.36), vec3(2.0, 1.20, 0.68), pow(clamp(s * 0.5 + 0.5, 0.0, 1.0), 4.0)), cl * 0.55);

    // Sun glow, then the disc itself with slow boiling texture and a darker rim
    c += vec3(1.0, 0.56, 0.22) * (0.85 * pow(clamp(s, 0.0, 1.0), 24.0) + 1.7 * pow(clamp(s, 0.0, 1.0), 240.0));
    float ang = acos(clamp(s, -1.0, 1.0)), R = 0.068;
    if (ang < R * 1.02) {
      float k = ang / R; float limb = sqrt(max(0.0, 1.0 - k * k));
      vec3 sx = normalize(cross(vec3(0.0, 1.0, 0.0), uSun)); vec2 suv = vec2(dot(d, sx), d.y - uSun.y) * 90.0;
      float boil = 0.86 + 0.28 * fbm(suv + uTime * 0.04);
      c = mix(c, vec3(15.0, 8.8, 3.8) * (0.42 + 0.58 * limb) * boil * uDisc + (1.0 - uDisc) * c, smoothstep(1.02, 0.985, k));
    }
    gl_FragColor = vec4(c, 1.0);
  }`;function w_(){const e=new Dc,n={value:0},t={value:new Ae},i=new C0,{uBlobs:a,uPrints:r,uNear:s}=i,u={uWide:{value:0},uSunMap:{value:null},uSunMatrix:{value:new Tt},uGroundSun:{value:null}},f=Zo(77),g=new xt(new Qa(1500,2),new zt({side:St,depthWrite:!1,uniforms:{uSun:{value:Xi},uTime:n,uDisc:{value:1}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:U0}));g.name="sky",g.frustumCulled=!1,g.renderOrder=10,e.add(g);const m=qe?150:380,v=qe?220:560,d=new Float32Array((m*v+1)*3),x=[];d[1]=Ei(0,0);const E=Math.log(900/.07+1)/m;for(let A=0;A<m;A++){const N=.07*(Math.exp(E*(A+1))-1);for(let G=0;G<v;G++){const W=(G+A%2*.5)/v*Math.PI*2,k=Math.sin(W)*N,q=Math.cos(W)*N,H=(1+A*v+G)*3;d[H]=k,d[H+1]=Ei(k,q),d[H+2]=q;const j=(G+1)%v,ce=1+(A-1)*v,me=1+A*v;A===0?x.push(0,me+G,me+j):A%2?x.push(ce+G,me+G,ce+j,ce+j,me+G,me+j):x.push(ce+G,me+G,me+j,ce+G,me+j,ce+j)}}const C=new Yt;C.setAttribute("position",new bt(d,3)),C.setIndex(x),C.computeVertexNormals();const c=new Ca({color:16777215,roughness:.95,metalness:0});c.onBeforeCompile=A=>{Object.assign(A.uniforms,{uTime:n,uBlobs:a,uPrints:r,uNear:s,...u}),A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aLand; varying vec2 vLand; varying vec3 vW; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position; vWN = normal; vLand = aLand;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
      ${Dn} ${ya} ${Xa}
      varying vec2 vLand; uniform float uTime; varying vec3 vW; varying vec3 vWN;
      float gRock; float gPress;
      ${al}
      // The waves of the wind: how many there are up to this point, and how high they are here
      vec2 waves(vec2 p) {
        vec2 w = p + 0.55 * vec2(vnoise(p * 0.8), vnoise(p * 0.8 + 5.0));
        return vec2((w.x * 0.86 + w.y * 0.52 + 0.10 * vnoise(p * 3.1)) * 9.5 + 0.35 * vnoise(p * 2.0), smoothstep(0.25, 0.65, vnoise(p * 0.33 + 3.0)));
      }
      float ripple(float w) { float t = fract(w); return t < 0.68 ? smoothstep(0.0, 0.68, t) : smoothstep(1.0, 0.68, t); }
      // How high the waves are here: none on rock, and none where somebody stepped
      float tall(vec2 wave, float rock, float press) { return 0.0085 * wave.y * (1.0 - rock) * (1.0 - clamp(press * 1.4, 0.0, 1.0)); }
      float grain(vec2 p, float detail, float rock) {
        float h = 0.0040 * vnoise(p * 17.0);
        if (detail > 0.0) h += detail * (0.0015 * vnoise(vec2(p.x * 0.8 - p.y * 0.6, p.x * 0.6 + p.y * 0.8) * 71.0) + 0.0008 * vnoise(vec2(p.x * 0.36 + p.y * 0.93, p.y * 0.36 - p.x * 0.93) * 230.0));
        if (rock > 0.0) { float fold = vnoise(p * 9.0) - 0.5; h += rock * (0.10 * fbm(p * 2.4) + 0.030 * sqrt(fold * fold + 0.0016)); } // round at the bottom: a sharp fold is a row of steps, because four dots share one slope
        return h;
      }`).replace("#include <color_fragment>",`
        vec3 gn = normalize(vWN); float dist = length(vViewPosition);
        float rd = riverDist(vW.xz); float nearLand = smoothstep(150.0, 110.0, length(vW.xz));
        // Most of the land is plain sand, and only what can be seen there is worked out
        gRock = 0.0;
        if (rd < 5.9 || vLand.y > 0.12) { float edge = fbm(vW.xz * 0.9) * 2.4; gRock = max(smoothstep(4.9, 3.5, rd + edge - 1.0) * nearLand, smoothstep(0.30, 0.60, vLand.y + 0.35 * (edge / 2.4 - 0.5))); }
        if (nearLand < 1.0 && gn.y < 0.92) gRock = max(gRock, smoothstep(0.86, 0.70, gn.y + 0.10 * (vnoise(vW.xz * 0.15) - 0.5)) * (1.0 - nearLand));
        lookForPrints(vW.xz, dist); gPress = gTrod != 0 ? pressed(vW.xz) : 0.0;
        vec3 sandC = mix(vec3(0.46, 0.255, 0.140), vec3(0.66, 0.415, 0.250), fbm(vW.xz * 0.55));
        // Away from the landing place the sand is paler or redder from one hollow to the next
        float hollow = smoothstep(16.0, 40.0, length(vW.xz)) * nearLand;
        if (hollow > 0.0) sandC *= mix(vec3(1.0), mix(vec3(0.86, 0.76, 0.70), vec3(1.10, 1.12, 1.12), smoothstep(0.25, 0.70, fbm(vW.xz * 0.035 + 3.0))), hollow);
        float nearFade = smoothstep(7.0, 0.8, dist);
        if (nearFade > 0.0) {
          float speck = h21(floor(vW.xz * 620.0));
          sandC *= mix(1.0, 0.78 + 0.30 * vnoise(vW.xz * 260.0) + 0.22 * (speck - 0.5), nearFade);
          sandC = mix(sandC, vec3(0.10, 0.06, 0.045), step(0.965, speck) * 0.65 * nearFade);
        }
        if (gRock > 0.0) sandC = mix(sandC, nearLand < 0.5 ? mix(vec3(0.17, 0.085, 0.055), vec3(0.30, 0.155, 0.085), fbm(vec2(vW.y * 0.16, vW.x * 0.01))) : mix(vec3(0.100, 0.075, 0.064), vec3(0.235, 0.166, 0.132), smoothstep(0.22, 0.72, 0.6 * fbm(vW.xz * 3.0) + 0.4 * vnoise(vW.xz * 0.55))) * (0.86 + 0.28 * vnoise(vW.xz * 23.0)), gRock);
        diffuseColor.rgb = sandC * (1.0 - 0.28 * clamp(gPress, 0.0, 1.0));
        float shade = 1.0; ${rl("vW")}`).replace("#include <normal_fragment_maps>",`
        {
          vec2 p = vW.xz, dx = dFdx(p), dy = dFdy(p), wave = waves(p); float px = max(length(dx), length(dy)), detail = smoothstep(0.012, 0.002, px), keep = smoothstep(0.30, 0.02, px);
          // The waves bend so slowly that their slope can be read from the pixels beside this one. Each pixel sees a strip of a wave that is a little wider than itself, so that none is left out
          float ax = dFdx(wave.x), ay = dFdy(wave.x), wide = dx.x * dy.y - dx.y * dy.x, strip = max(0.02, 1.5 * (abs(ax) + abs(ay)));
          if (abs(wide) > 1e-12) gn = normalize(gn - keep * tall(wave, gRock, gPress) * (ripple(wave.x + 0.5 * strip) - ripple(wave.x - 0.5 * strip)) / strip * vec3(ax * dy.y - ay * dx.y, 0.0, ay * dx.x - ax * dy.x) / wide);
          ${qe?sl("grain(p, detail, gRock)")+" gn = normalize(vec3(gn.x, max(gn.y, 0.45 * vWN.y), gn.z)); // at the edge of a hill the dots beside each other are far apart, and the slope there is not real":"if (keep > 0.0) { float e = max(0.0016, px * 0.9), h0 = grain(p, detail, gRock); gn = normalize(gn - keep * vec3(grain(p + vec2(e, 0.0), detail, gRock) - h0, 0.0, grain(p + vec2(0.0, e), detail, gRock) - h0) / e); }"}
          ${ol("0.0060")}
          normal = normalize((viewMatrix * vec4(gn, 0.0)).xyz);
        }`).replace("#include <lights_fragment_begin>",qa("farGround(vW)")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        shade *= 1.0 - vLand.x;
        reflectedLight.indirectDiffuse *= shade; reflectedLight.directDiffuse *= mix(1.0, shade, 0.60 - 0.25 * shade);
        reflectedLight.directDiffuse += diffuseColor.rgb * lavaLight(vW, gn, uTime) * nearLand;
        // A few grains face the camera and glitter
        if (nearFade > 0.0) { vec2 gc = floor(vW.xz * 520.0); vec3 gl = normalize(vec3(h22(gc) - 0.5, 0.45)); vec3 hv = normalize(normalize(vViewPosition) + directionalLights[0].direction);
          float glint = step(0.985, h21(gc + 3.0)) * pow(max(0.0, dot(normalize(normal + (viewMatrix * vec4(gl.x, 0.0, gl.y, 0.0)).xyz * 1.4), hv)), 60.0);
          reflectedLight.directSpecular += vec3(1.0, 0.82, 0.58) * glint * 5.0 * nearFade * (1.0 - gRock); }`)};const l=new xt(C,c);l.receiveShadow=!0,l.name="ground",e.add(l),e.add(h0(n));const T=new Ca({color:16777215,roughness:.86,shadowSide:Un});T.onBeforeCompile=A=>{Object.assign(A.uniforms,{uTime:n,...u,...P0}),A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
attribute float aShut; varying float vShut; varying vec3 vW; varying vec3 vWN;
`+L0).replace("#include <begin_vertex>",`#include <begin_vertex>
        vShut = aShut;
        #ifdef USE_INSTANCING
          vW = (instanceMatrix * vec4(position, 1.0)).xyz; vWN = normalize(mat3(instanceMatrix) * normal);
        #else
          vW = position; vWN = normal; ${D0}
        #endif`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
${Dn} ${y0} ${ya} ${Xa}
uniform float uTime; varying float vShut; varying vec3 vW; varying vec3 vWN;`).replace("#include <lights_fragment_begin>",qa("farStone(vW, normalize(vWN))")).replace("#include <color_fragment>",`
        float wild = smoothstep(14.5, 18.0, length(vW.xz));
        float rn = fbm3(vW * 3.3); float pit = smoothstep(9.0, 2.0, length(vViewPosition)) * (1.0 - wild); if (pit > 0.0) pit *= smoothstep(0.62, 0.74, vnoise3(vW * 31.0));
        diffuseColor.rgb = mix(vec3(0.026, 0.023, 0.024), vec3(0.098, 0.076, 0.066), rn) * (1.0 - 0.5 * pit);
        float dusty = smoothstep(0.52, 0.90, vWN.y + 0.42 * (fbm3(vW * 5.0) - 0.45)) * 0.85;
        // Hot air blows the dust off stones close to the lava. Big rocks show hard and soft layers.
        dusty *= 1.0 - wild * 0.8 * smoothstep(5.6, 3.2, riverDist(vW.xz) + 1.4 * (rn - 0.5));
        if (wild > 0.0) diffuseColor.rgb *= 1.0 + wild * 0.55 * (vnoise3(vec3(vW.x * 0.35, vW.y * 4.2 + 1.2 * fbm3(vW * 0.7), vW.z * 0.35)) - 0.5);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.56, 0.31, 0.135), dusty);`).replace("#include <normal_fragment_maps>",`float dots = dotAt(vW), coarse = smoothstep(0.12, 0.03, dots); if (coarse > 0.0) {
        vec3 a = 0.20 * slope3(TURN_A * vW * 7.0).xyz + 0.24 * smoothstep(0.035, 0.010, dots) * slope3(TURN_A * vW * 29.0 + 3.0).xyz, b = 0.26 * slope3(TURN_B * vW * 14.0).xyz; if (dots < 0.012) b += 0.26 * smoothstep(0.012, 0.004, dots) * slope3(TURN_B * vW * 63.0).xyz;
        normal = dent(normal, (a * TURN_A + b * TURN_B) * (1.0 - 0.7 * dusty) * coarse); }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse *= 1.0 - vShut; reflectedLight.indirectSpecular *= 1.0 - vShut;
// The top of a bridge is in its own shade
reflectedLight.directDiffuse += diffuseColor.rgb * lavaLight(vW, vWN, uTime) * 1.6 * (1.0 - wild * smoothstep(0.15, 0.7, vWN.y) * smoothstep(3.6, 2.2, riverDist(vW.xz)));`)};const L=[],w=[];for(let A=0;A<64;A++){const N=-46+92*f(),G=f()<.5?-1:1,W=3+2.6*f()*f();w.push({x:N,z:Ko(N)+G*W,s:.16+.75*Math.pow(f(),2.4),sink:.35})}for(let A=0;A<34;A++){const N=f()*Math.PI*2,G=5.5+42*f();w.push({x:Math.sin(N)*G,z:Math.cos(N)*G,s:.1+.95*Math.pow(f(),3)*pl(5,16,G),sink:.4})}for(const[A,N,G]of[[-3.6,5.1,.62],[-4.5,4.4,.36],[3.9,4.4,.42],[6.8,6.2,1.35],[8.3,5.2,.6],[-9.5,6.8,1.7]])w.push({x:A,z:N,s:G,sink:.3});const P=Array.from({length:6},(A,N)=>Li(N,22)),_=Array.from({length:6},(A,N)=>Li(N,10)),o=new As;P.forEach((A,N)=>{const G=w.filter((H,j)=>j%P.length===N&&Ic(0,H.x,H.z)>1.9),W=[],k=[],q=[];for(const H of G)o.position.set(H.x,Ei(H.x,H.z)-H.s*H.sink+H.s*.45,H.z),o.rotation.set(f()*.5,f()*6.28,f()*.5),o.scale.set(H.s*(.85+.5*f()),H.s*(.65+.5*f()),H.s*(.85+.4*f())),!(ro(H.x,H.z)<1.9||qo(H.x,H.z,-1.2)||Math.hypot(H.x-za.x,H.z-za.z)<9)&&(o.updateMatrix(),(Math.hypot(H.x,H.z)<19?W:H.x<0?k:q).push(o.matrix.clone()),H.s>.2&&L.push({x:H.x,z:H.z,r:H.s*1.05}));for(const[H,j]of[[A,W],[_[N],k],[_[N],q]]){if(!j.length)continue;const ce=new oi(H,T,j.length);j.forEach((me,Ge)=>ce.setMatrixAt(Ge,me)),ce.castShadow=ce.receiveShadow=ce.userData.still=!0,ce.computeBoundingSphere(),e.add(ce)}});const S=new oi(Li(11,qe?2:5),T,900);for(let A=0;A<900;A++){const N=f()*Math.PI*2,G=.7+15*Math.pow(f(),.8);let W=Math.sin(N)*G,k=Math.cos(N)*G;A%3===0&&(W=-20+40*f(),k=Ko(W)+(f()<.5?-1:1)*(3+3*f()));const q=.006+.036*Math.pow(f(),4);o.position.set(W,Ei(W,k)+q*.15,k),o.rotation.set(f()*3,f()*6,f()*3),o.scale.set(q,q*(.5+.4*f()),q*(.7+.5*f())),o.updateMatrix(),S.setMatrixAt(A,o.matrix)}S.castShadow=!qe,S.receiveShadow=S.userData.still=!0,S.computeBoundingSphere(),e.add(S);const O=260,b=320,U=Float32Array.from({length:(O+b)*3},f),z=new Nc(new Yt,new zt({uniforms:{uTime:n,uFocus:t,uSun:{value:Xi}},transparent:!0,depthWrite:!1,blending:Ra,vertexShader:`attribute float aSeed; uniform float uTime; uniform vec3 uFocus; varying float vA; varying vec3 vColor;
      void main(){
        vec3 p; float ember = step(${O-.5}, float(gl_VertexID));
        if (gl_VertexID >= ${O+b}) {
          float life = fract(aSeed * 13.7 + uTime * (0.05 + 0.07 * aSeed)); p = position + vec3(sin(uTime * 0.9 + aSeed * 240.0) * 0.5 * life + life * 1.2, life * 3.8, cos(uTime * 0.7 + aSeed * 360.0) * 0.4 * life);
          vA = smoothstep(0.0, 0.08, life) * pow(1.0 - life, 1.5) * (0.6 + 0.4 * sin(uTime * 9.0 + aSeed * 90.0)); vColor = vec3(5.0, 1.35, 0.18);
        } else if (ember > 0.5) {
          float life = fract(position.y + uTime * (0.05 + 0.07 * position.z)); float x = uFocus.x - 26.0 + 52.0 * fract(position.x - uFocus.x / 52.0);
          float z = 11.5 + 2.6*sin(x*0.085+0.4) + 1.1*sin(x*0.21+1.3) + (position.z - 0.5) * 3.0;
          p = vec3(x + sin(uTime * 0.9 + position.y * 40.0) * 0.5 * life + life * 1.2, -0.5 + life * 3.6, z + cos(uTime * 0.7 + position.x * 60.0) * 0.4 * life);
          vA = smoothstep(0.0, 0.08, life) * pow(1.0 - life, 1.5) * (0.6 + 0.4 * sin(uTime * 9.0 + position.x * 90.0)); vColor = vec3(5.0, 1.35, 0.18);
        } else {
          vec3 box = vec3(7.0, 2.4, 7.0), q = fract(position + vec3(uTime * 0.018, sin(uTime * 0.13 + position.x * 20.0) * 0.03, uTime * 0.007) - uFocus / box) - 0.5;
          p = uFocus + q * box + vec3(0.0, 0.7, 0.0); vA = smoothstep(0.5, 0.3, max(abs(q.x), abs(q.z))) * (0.35 + 0.65 * position.y); vColor = vec3(1.0, 0.72, 0.42) * 0.38;
        }
        vec4 m = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * m;
        if (ember < 0.5) vA *= smoothstep(0.5, 1.4, -m.z);
        gl_PointSize = clamp(mix(9.0, 16.0, ember) / -m.z, 1.0, 9.0); }`,fragmentShader:"varying float vA; varying vec3 vColor; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.1, d) * vA; gl_FragColor = vec4(vColor * a, a); }"}));return z.geometry.setAttribute("position",new bt(U,3)),z.geometry.setAttribute("aSeed",new bt(new Uint8Array(U.length/3),1,!0)),Di={specks:z,seeds:U},z.frustumCulled=!1,z.renderOrder=20,z.name="dust and embers",e.add(z),{group:e,kit:{sand:c,stone:T,uTime:n,uFocus:t,far:u,solid:L},wide:null,update(A,N,G,W){this.wide&&l.parent&&(l.removeFromParent(),C.dispose()),S.visible=!this.wide||Math.hypot(G.x,G.z)<34,this.wide?.update(A,N,G),n.value=A,t.value.copy(G),i.follow(W)},addPrint(A,N,G,W,k){i.addPrint(A,N,G,W,k)},blocked(A,N){if(this.wide)return this.wide.blocked(A,N);if(ro(A,N)<Fc&&!qo(A,N,.3)){const{ax:W,az:k}=Oc(A,N);return new ht(W,k)}for(const W of L){const k=A-W.x,q=N-W.z,H=Math.hypot(k,q);if(H<W.r+.26)return new ht(k/H,q/H)}const G=Math.hypot(A,N);return G>N0?new ht(-A/G,-N/G):null}}}let Di=null;function C_(e){if(!Di)return;const{specks:n,seeds:t}=Di,{geometry:i}=n,a=t.length/3,r=e.length/3,s=new Float32Array((a+r)*3),u=new Float32Array(a+r);s.set(t),s.set(e,a*3);for(let f=0;f<r;f++)u[a+f]=Math.random();n.geometry=new Yt().setAttribute("position",new bt(s,3)).setAttribute("aSeed",new bt(u,1)),i.dispose(),Di=null}export{R_ as $,j0 as A,$h as B,f0 as C,X0 as D,Bc as E,M0 as F,B0 as G,C0 as H,rl as I,kh as J,Y0 as K,Bh as L,t_ as M,Xa as N,qa as O,Va as P,s_ as Q,Hh as R,Xi as S,k0 as T,m_ as U,v_ as V,C_ as W,y0 as X,A_ as Y,c_ as Z,b_ as _,h_ as a,T_ as a0,Ja as a1,r_ as a2,S_ as a3,i_ as a4,J0 as a5,V0 as a6,zh as a7,Le as a8,n_ as a9,Zs as aa,q0 as ab,ki as ac,ir as ad,zi as ae,Lt as af,W0 as ag,o_ as ah,K0 as ai,Z0 as aj,Ui as ak,G0 as al,a_ as am,nm as an,im as ao,fm as ap,$0 as aq,l_ as ar,b0 as as,Xo as at,qo as b,P0 as c,Ht as d,Hs as e,sn as f,za as g,Ei as h,d_ as i,Q0 as j,x_ as k,p_ as l,z0 as m,__ as n,Em as o,u_ as p,E_ as q,x0 as r,M_ as s,g_ as t,H0 as u,Li as v,e_ as w,w_ as x,f_ as y,A0 as z};
