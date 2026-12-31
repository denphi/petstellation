import{P as rt,e as Ro,t as Ka,n as Bn,r as Gs,G as bo}from"./noise-BT0C6XBG.js";import{V as Ce,C as Je,aG as wa,bx as oa,by as Cn,bz as hn,aB as Wt,bA as Hs,bB as Yt,x as Vs,a as At,bC as ks,bD as Qe,bE as ke,k as _t,bF as Ya,bG as Ws,F as ri,bH as Za,a6 as Gt,b5 as et,ac as jn,aA as Zt,D as It,ab as xt,aC as Qn,bI as zs,o as yt,r as Di,aM as wo,bJ as ja,bK as Xs,bL as qs,X as Gn,bM as $s,bN as Ks,bO as Ys,bP as Zs,bQ as js,bR as Qs,z as Js,bS as el,bT as tl,bU as nl,bV as il,bc as al,bW as rl,H as ol,bX as sl,aU as ll,aV as sa,ar as cl,aS as fl,ay as Lt,aR as Qa,aT as Gi,aa as Tt,bY as dl,bZ as ul,b_ as Co,b$ as pl,c0 as Ca,c1 as hl,c2 as Po,c3 as ml,v as Be,W as _l,p as Pa,c4 as gl,w as nn,b as Et,h as Un,e as an,bv as Kn,c5 as vl,az as Mn,c6 as Xn,c7 as Pn,a7 as Ln,aJ as Ft,c8 as yn,c9 as Lo,a2 as rn,i as Ja,bl as Sl,a5 as xl,ca as Jt,cb as Dn,bm as Xe,cc as El,P as Hi,cd as Ml,ce as Vi,aE as $t,cf as Tl,aD as La,cg as yo,ch as la,ci as Do,an as _n,a1 as ya,cj as Uo,ck as No,a9 as Jn,cl as Io,cm as Fo,cn as Al,co as Rl,cp as bl,cq as wl,cr as Cl,cs as Pl,ct as Ll,cu as yl,cv as er,cw as Dl,bb as _i,J as Ul,cx as tr,cy as nr,A as ir,bj as Nl,cz as ar,cA as Il,g as Oo,cB as Bo,cC as Go,cD as Fl,bg as Ol,cE as Bl,cF as Gl,cG as Ho,cH as Hl,bh as Vl,a8 as Vo,cI as ki,cJ as Wi,cK as zi,cL as Xi,cM as rr,cN as or,cO as sr,cP as lr,cQ as cr,cR as fr,cS as dr,cT as ur,cU as pr,cV as ca,cW as hr,cX as mr,cY as _r,cZ as gr,c_ as vr,c$ as Sr,d0 as xr,d1 as Er,d2 as Mr,d3 as Tr,d4 as Ar,d5 as Rr,d6 as br,d7 as wr,d8 as Cr,d9 as Pr,da as Lr,db as yr,dc as Dr,dd as Ur,de as fa,df as Nr,a3 as ko,dg as Ir,dh as Wo,di as zo,aj as Xo,dj as Fr,dk as kl,bt as qo,bs as $o,br as Ko,bq as Yo,bp as Zo,bo as jo,bn as Qo,dl as gi,dm as vi,dn as Wl,dp as zl,dq as Xl,dr as ql,b9 as $l,ds as St,aq as Kl,dt as Yl,du as Zl,dv as jl,dw as Ql,b8 as Or,b7 as Jl,S as Nn,dx as ec,al as tc,B as Ui,I as da,n as nc,m as Jo,am as es,q as ic}from"./three.core-aAuVXntT.js";import{o as ac,h as rc}from"./index-DBSEP5Is.js";const oc=!1,sc="denphi",e_=(e,n=!0)=>!n||e?.toLowerCase()===sc;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ts(){let e=null,n=!1,t=null,i=null;function a(r,o){i=e.requestAnimationFrame(a),t(r,o)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function lc(e){const n=new WeakMap;function t(h,g){const m=h.array,x=h.usage,f=m.byteLength,v=e.createBuffer();e.bindBuffer(g,v),e.bufferData(g,m,x),h.onUploadCallback();let E;if(m instanceof Float32Array)E=e.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)E=e.HALF_FLOAT;else if(m instanceof Uint16Array)E=e.UNSIGNED_SHORT;else if(m instanceof Int16Array)E=e.SHORT;else if(m instanceof Uint32Array)E=e.UNSIGNED_INT;else if(m instanceof Int32Array)E=e.INT;else if(m instanceof Int8Array)E=e.BYTE;else if(m instanceof Uint8Array)E=e.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)E=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:E,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:f}}function i(h,g,m){const x=g.array,f=g.updateRanges;if(e.bindBuffer(m,h),f.length===0)e.bufferSubData(m,0,x);else{f.sort(a);let v=0;for(let E=1;E<f.length;E++){const P=f[v],l=f[E];l.start<=P.start+P.count+1?P.count=Math.max(P.count,l.start+l.count-P.start):(++v,f[v]=l)}f.length=v+1;for(let E=0,P=f.length;E<P;E++){const l=f[E];e.bufferSubData(m,l.start*x.BYTES_PER_ELEMENT,x,l.start,l.count)}g.clearUpdateRanges()}g.onUploadCallback()}function a(h,g){return h.start-g.start}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=n.get(h);g&&(e.deleteBuffer(g.buffer),n.delete(h))}function u(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const x=n.get(h);(!x||x.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=n.get(h);if(m===void 0)n.set(h,t(h,g));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(m.buffer,h,g),m.version=h.version}}return{get:r,remove:o,update:u}}var cc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fc=`#ifdef USE_ALPHAHASH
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
#endif`,dc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mc=`#ifdef USE_AOMAP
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
#endif`,_c=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gc=`#ifdef USE_BATCHING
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
#endif`,vc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ec=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mc=`#ifdef USE_IRIDESCENCE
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
#endif`,Tc=`#ifdef USE_BUMPMAP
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
#endif`,Ac=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dc=`#define PI 3.141592653589793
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
} // validated`,Uc=`vec3 transformedNormal = objectNormal;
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
#endif`,Nc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ic=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Oc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hc=`#ifdef USE_ENVMAP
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
#endif`,Vc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kc=`#ifdef USE_ENVMAP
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
#endif`,Wc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zc=`#ifdef USE_ENVMAP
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
#endif`,Xc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$c=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yc=`#ifdef USE_GRADIENTMAP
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
}`,Zc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jc=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ef=`#ifdef USE_ANISOTROPY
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
#endif`,tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,of=`PhysicalMaterial material;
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
#endif`,sf=`uniform sampler2D dfgLUT;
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
}`,lf=`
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,df=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,uf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_f=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sf=`#if defined( USE_POINTS_UV )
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
#endif`,xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Af=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`#ifdef USE_MORPHTARGETS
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
#endif`,bf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Df=`#ifdef USE_NORMALMAP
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
#endif`,Uf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,If=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kf=`float getShadowMask() {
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
}`,Yf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zf=`#ifdef USE_SKINNING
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
#endif`,jf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qf=`#ifdef USE_SKINNING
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
#endif`,Jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ed=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,td=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,id=`#ifdef USE_TRANSMISSION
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
#endif`,ad=`#ifdef USE_TRANSMISSION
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
#endif`,rd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ld=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fd=`uniform sampler2D t2D;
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
}`,dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ud=`uniform float backgroundBlurriness;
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
}`,pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,md=`#include <common>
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
}`,_d=`#if DEPTH_PACKING == 3200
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
}`,gd=`#define DISTANCE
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
}`,vd=`#define DISTANCE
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
}`,Sd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ed=`uniform float scale;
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
}`,Md=`uniform vec3 diffuse;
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
}`,Td=`#include <common>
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
}`,Ad=`uniform vec3 diffuse;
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
}`,Rd=`#define LAMBERT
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
}`,bd=`#define LAMBERT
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
}`,wd=`#define MATCAP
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
}`,Cd=`#define MATCAP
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
}`,Pd=`#define NORMAL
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
}`,Ld=`#define NORMAL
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
}`,yd=`#define PHONG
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
}`,Dd=`#define PHONG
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
}`,Ud=`#define STANDARD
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
}`,Nd=`#define STANDARD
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
}`,Id=`#define TOON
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
}`,Fd=`#define TOON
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
}`,Od=`uniform float size;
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
}`,Bd=`uniform vec3 diffuse;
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
}`,Gd=`#include <common>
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
}`,Hd=`uniform vec3 color;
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
}`,Vd=`uniform float rotation;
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
}`,kd=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:cc,alphahash_pars_fragment:fc,alphamap_fragment:dc,alphamap_pars_fragment:uc,alphatest_fragment:pc,alphatest_pars_fragment:hc,aomap_fragment:mc,aomap_pars_fragment:_c,batching_pars_vertex:gc,batching_vertex:vc,begin_vertex:Sc,beginnormal_vertex:xc,bsdfs:Ec,iridescence_fragment:Mc,bumpmap_pars_fragment:Tc,clipping_planes_fragment:Ac,clipping_planes_pars_fragment:Rc,clipping_planes_pars_vertex:bc,clipping_planes_vertex:wc,color_fragment:Cc,color_pars_fragment:Pc,color_pars_vertex:Lc,color_vertex:yc,common:Dc,defaultnormal_vertex:Uc,displacementmap_pars_vertex:Nc,displacementmap_vertex:Ic,emissivemap_fragment:Fc,emissivemap_pars_fragment:Oc,colorspace_fragment:Bc,colorspace_pars_fragment:Gc,envmap_fragment:Hc,envmap_common_pars_fragment:Vc,envmap_pars_fragment:kc,envmap_pars_vertex:Wc,envmap_physical_pars_fragment:ef,envmap_vertex:zc,fog_vertex:Xc,fog_pars_vertex:qc,fog_fragment:$c,fog_pars_fragment:Kc,gradientmap_pars_fragment:Yc,lightmap_pars_fragment:Zc,lights_lambert_fragment:jc,lights_lambert_pars_fragment:Qc,lights_pars_begin:Jc,lights_toon_fragment:tf,lights_toon_pars_fragment:nf,lights_phong_fragment:af,lights_phong_pars_fragment:rf,lights_physical_fragment:of,lights_physical_pars_fragment:sf,lights_fragment_begin:lf,lights_fragment_maps:cf,lights_fragment_end:ff,lightprobes_pars_fragment:df,logdepthbuf_fragment:uf,logdepthbuf_pars_fragment:pf,logdepthbuf_pars_vertex:hf,logdepthbuf_vertex:mf,map_fragment:_f,map_pars_fragment:gf,map_particle_fragment:vf,map_particle_pars_fragment:Sf,metalnessmap_fragment:xf,metalnessmap_pars_fragment:Ef,morphinstance_vertex:Mf,morphcolor_vertex:Tf,morphnormal_vertex:Af,morphtarget_pars_vertex:Rf,morphtarget_vertex:bf,normal_fragment_begin:wf,normal_fragment_maps:Cf,normal_pars_fragment:Pf,normal_pars_vertex:Lf,normal_vertex:yf,normalmap_pars_fragment:Df,clearcoat_normal_fragment_begin:Uf,clearcoat_normal_fragment_maps:Nf,clearcoat_pars_fragment:If,iridescence_pars_fragment:Ff,opaque_fragment:Of,packing:Bf,premultiplied_alpha_fragment:Gf,project_vertex:Hf,dithering_fragment:Vf,dithering_pars_fragment:kf,roughnessmap_fragment:Wf,roughnessmap_pars_fragment:zf,shadowmap_pars_fragment:Xf,shadowmap_pars_vertex:qf,shadowmap_vertex:$f,shadowmask_pars_fragment:Kf,skinbase_vertex:Yf,skinning_pars_vertex:Zf,skinning_vertex:jf,skinnormal_vertex:Qf,specularmap_fragment:Jf,specularmap_pars_fragment:ed,tonemapping_fragment:td,tonemapping_pars_fragment:nd,transmission_fragment:id,transmission_pars_fragment:ad,uv_pars_fragment:rd,uv_pars_vertex:od,uv_vertex:sd,worldpos_vertex:ld,background_vert:cd,background_frag:fd,backgroundCube_vert:dd,backgroundCube_frag:ud,cube_vert:pd,cube_frag:hd,depth_vert:md,depth_frag:_d,distance_vert:gd,distance_frag:vd,equirect_vert:Sd,equirect_frag:xd,linedashed_vert:Ed,linedashed_frag:Md,meshbasic_vert:Td,meshbasic_frag:Ad,meshlambert_vert:Rd,meshlambert_frag:bd,meshmatcap_vert:wd,meshmatcap_frag:Cd,meshnormal_vert:Pd,meshnormal_frag:Ld,meshphong_vert:yd,meshphong_frag:Dd,meshphysical_vert:Ud,meshphysical_frag:Nd,meshtoon_vert:Id,meshtoon_frag:Fd,points_vert:Od,points_frag:Bd,shadow_vert:Gd,shadow_frag:Hd,sprite_vert:Vd,sprite_frag:kd};class Da extends Gt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},a=[i,i,i,i,i,i];this.texture=new yo(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Di(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:la(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xt,blending:Mn});r.uniforms.tEquirect.value=t;const o=new yt(a,r),u=t.minFilter;return t.minFilter===jn&&(t.minFilter=Lt),new wa(1,10,this).update(n,o),t.minFilter=u,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,a=!0){const r=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,a);n.setRenderTarget(r)}}class ns{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new wa(1,10,null),this._boxMesh=new yt(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let i;return n.mapping===Cn||n.mapping===hn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gr(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Br(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=n,this.render(t,0,i),t}render(n,t,i){const a=this._boxMesh,r=this._cubeCamera;a.material=i,r.renderTarget=n,r.activeMipmapLevel=t;const o=n.width>>t;n.viewport.set(0,0,o,o),r.update(this._renderer,a),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gr(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Br(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Mi(e,n,t){return new Da(e,{minFilter:jn,generateMipmaps:n,type:Zt,colorSpace:wo,depthBuffer:t})}function In(e,n,t){return new nn({name:e,uniforms:n,vertexShader:ye.cube_vert,fragmentShader:t,side:xt,blending:Mn,depthTest:!1,depthWrite:!1})}function Br(e){return In(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gr(e){return In(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Wd=256,Hr=256,zd=512;class Xd{constructor(n){this._cubeMapGenerator=new ns(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,i=null){const a=t*9-1,r=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,o=Math.min(Math.max(oa(6/r),16),Wd),u=Math.min(2*o,Hr),h=2/u,g=2/o,m=Math.max(Math.sqrt(Math.max(r*r-g*g/3-h*h/6,0)),.25*g);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Mi(o,!1,!1),i.texture.minFilter=Lt);const x=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=qd());const f=this._blurMaterial.uniforms;return f.envMap.value=x.texture,f.falloff.value=-.5/(m*m),f.level.value=Math.log2(x.width/u),f.sourceSize.value=u,f.radius.value=o>16?Math.ceil(4*m/h):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){const t=n.image,a=n.mapping===Cn||n.mapping===hn?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(oa(a),Hr),zd);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mi(r,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}}function qd(){return In("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const de={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Pt={basic:{uniforms:St([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:St([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:St([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:St([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:St([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Je(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:St([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:St([de.points,de.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:St([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:St([de.common,de.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:St([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:St([de.sprite,de.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:St([de.common,de.displacementmap,{referencePosition:{value:new Ce},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:St([de.lights,de.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Pt.physical={uniforms:St([Pt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const li={r:0,b:0,g:0},$d=new At,is=new Be;is.set(-1,0,0,0,1,0,0,0,1);function Kd(e,n,t,i,a,r){const o=new Je(0);let u=a===!0?0:1,h,g,m=null,x=0,f=null,v=new WeakMap,E=null;function P(C){let _=C.isScene===!0?C.background:null;if(_&&_.isTexture){const s=_.mapping;(s===Cn||s===hn||s===gi||s===vi)&&C.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=l(C):_=n.get(_)}return _}function l(C){const _=C.background;let s=v.get(C);s===void 0&&(s={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){s.texture.removeEventListener("dispose",s.onTextureDispose),s.texture=null,s.renderTarget.dispose(),s.renderTarget=null}},v.set(C,s));const S=C.backgroundBlurriness;if(s.texture!==_||s.version!==_.pmremVersion||s.blurriness!==S){const O=_.image;if(!(O&&(_.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;E===null&&(E=new Xd(e)),s.renderTarget=E.fromTexture(_,S,s.renderTarget),s.texture!==_&&(s.texture!==null&&s.texture.removeEventListener("dispose",s.onTextureDispose),_.addEventListener("dispose",s.onTextureDispose),s.texture=_),s.version=_.pmremVersion,s.blurriness=S}return s.renderTarget.texture}function c(C){let _=!1;const s=P(C);s===null?D(o,u):s&&s.isColor&&(D(s,1),_=!0);const S=e.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(e.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function T(C,_){const s=P(_);s&&s.isCubeTexture?(g===void 0&&(g=new yt(new Di(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:la(Pt.backgroundCube.uniforms),vertexShader:Pt.backgroundCube.vertexShader,fragmentShader:Pt.backgroundCube.fragmentShader,side:xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(S,O,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(g)),g.material.uniforms.envMap.value=s,g.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4($d.makeRotationFromEuler(_.backgroundRotation)).transpose(),s.isRenderTargetTexture===!1&&g.material.uniforms.backgroundRotation.value.premultiply(is),g.material.toneMapped=et.getTransfer(s.colorSpace)!==Xe,(m!==s||x!==s.version||f!==e.toneMapping)&&(g.material.needsUpdate=!0,m=s,x=s.version,f=e.toneMapping),g.layers.enableAll(),C.unshift(g,g.geometry,g.material,0,0,null)):s&&s.isTexture&&(h===void 0&&(h=new yt(new Oo(2,2),new nn({name:"BackgroundMaterial",uniforms:la(Pt.background.uniforms),vertexShader:Pt.background.vertexShader,fragmentShader:Pt.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=s,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=et.getTransfer(s.colorSpace)!==Xe,s.matrixAutoUpdate===!0&&s.updateMatrix(),h.material.uniforms.uvTransform.value.copy(s.matrix),(m!==s||x!==s.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,m=s,x=s.version,f=e.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null))}function D(C,_){C.getRGB(li,Bo(e)),t.buffers.color.setClear(li.r,li.g,li.b,_,r)}function b(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),v=new WeakMap,E!==null&&(E.dispose(),E=null)}return{getClearColor:function(){return o},setClearColor:function(C,_=1){o.set(C),u=_,D(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(C){u=C,D(o,u)},render:c,addToRenderList:T,dispose:b}}function Yd(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=f(null);let r=a,o=!1;function u(U,H,y,G,q){let Y=!1;const V=x(U,G,y,H);r!==V&&(r=V,g(r.object)),Y=v(U,G,y,q),Y&&E(U,G,y,q),q!==null&&n.update(q,e.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,b(U,H,y,G),q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(q).buffer))}function h(){return e.createVertexArray()}function g(U){return e.bindVertexArray(U)}function m(U){return e.deleteVertexArray(U)}function x(U,H,y,G){const q=G.wireframe===!0;let Y=i[H.id];Y===void 0&&(Y={},i[H.id]=Y);const V=U.isInstancedMesh===!0?U.id:0;let Z=Y[V];Z===void 0&&(Z={},Y[V]=Z);let $=Z[y.id];$===void 0&&($={},Z[y.id]=$);let ee=$[q];return ee===void 0&&(ee=f(h()),$[q]=ee),ee}function f(U){const H=[],y=[],G=[];for(let q=0;q<t;q++)H[q]=0,y[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:y,attributeDivisors:G,object:U,attributes:{},index:null}}function v(U,H,y,G){const q=r.attributes,Y=H.attributes;let V=0;const Z=y.getAttributes();for(const $ in Z)if(Z[$].location>=0){const _e=q[$];let Ee=Y[$];if(Ee===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(Ee=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(Ee=U.instanceColor)),_e===void 0||_e.attribute!==Ee||Ee&&_e.data!==Ee.data)return!0;V++}return r.attributesNum!==V||r.index!==G}function E(U,H,y,G){const q={},Y=H.attributes;let V=0;const Z=y.getAttributes();for(const $ in Z)if(Z[$].location>=0){let _e=Y[$];_e===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(_e=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(_e=U.instanceColor));const Ee={};Ee.attribute=_e,_e&&_e.data&&(Ee.data=_e.data),q[$]=Ee,V++}r.attributes=q,r.attributesNum=V,r.index=G}function P(){const U=r.newAttributes;for(let H=0,y=U.length;H<y;H++)U[H]=0}function l(U){c(U,0)}function c(U,H){const y=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;y[U]=1,G[U]===0&&(e.enableVertexAttribArray(U),G[U]=1),q[U]!==H&&(e.vertexAttribDivisor(U,H),q[U]=H)}function T(){const U=r.newAttributes,H=r.enabledAttributes;for(let y=0,G=H.length;y<G;y++)H[y]!==U[y]&&(e.disableVertexAttribArray(y),H[y]=0)}function D(U,H,y,G,q,Y,V){V===!0?e.vertexAttribIPointer(U,H,y,q,Y):e.vertexAttribPointer(U,H,y,G,q,Y)}function b(U,H,y,G){P();const q=G.attributes,Y=y.getAttributes(),V=H.defaultAttributeValues;for(const Z in Y){const $=Y[Z];if($.location>=0){let ee=q[Z];if(ee===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor)),ee!==void 0){const _e=ee.normalized,Ee=ee.itemSize,He=n.get(ee);if(He===void 0)continue;const X=He.buffer,ue=He.type,me=He.bytesPerElement,be=ue===e.INT||ue===e.UNSIGNED_INT||ee.gpuType===Ho;if(ee.isInterleavedBufferAttribute){const he=ee.data,Ie=he.isInterleavedBuffer===!0?he.stride:he.itemSize,vt=ee.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Pe=0;Pe<$.locationSize;Pe++)c($.location+Pe,he.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Pe=0;Pe<$.locationSize;Pe++)l($.location+Pe);e.bindBuffer(e.ARRAY_BUFFER,X);for(let Pe=0;Pe<$.locationSize;Pe++)D($.location+Pe,Ee/$.locationSize,ue,_e,Ie*me,(vt+Ee/$.locationSize*Pe)*me,be)}else{if(ee.isInstancedBufferAttribute){for(let he=0;he<$.locationSize;he++)c($.location+he,ee.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let he=0;he<$.locationSize;he++)l($.location+he);e.bindBuffer(e.ARRAY_BUFFER,X);for(let he=0;he<$.locationSize;he++)D($.location+he,Ee/$.locationSize,ue,_e,Ee*me,Ee/$.locationSize*he*me,be)}}else if(V!==void 0){const _e=V[Z];if(_e!==void 0)switch(_e.length){case 2:e.vertexAttrib2fv($.location,_e);break;case 3:e.vertexAttrib3fv($.location,_e);break;case 4:e.vertexAttrib4fv($.location,_e);break;default:e.vertexAttrib1fv($.location,_e)}}}}T()}function C(){O();for(const U in i){const H=i[U];for(const y in H){const G=H[y];for(const q in G){const Y=G[q];for(const V in Y)m(Y[V].object),delete Y[V];delete G[q]}}delete i[U]}}function _(U){if(i[U.id]===void 0)return;const H=i[U.id];for(const y in H){const G=H[y];for(const q in G){const Y=G[q];for(const V in Y)m(Y[V].object),delete Y[V];delete G[q]}}delete i[U.id]}function s(U){for(const H in i){const y=i[H];for(const G in y){const q=y[G];if(q[U.id]===void 0)continue;const Y=q[U.id];for(const V in Y)m(Y[V].object),delete Y[V];delete q[U.id]}}}function S(U){for(const H in i){const y=i[H],G=U.isInstancedMesh===!0?U.id:0,q=y[G];if(q!==void 0){for(const Y in q){const V=q[Y];for(const Z in V)m(V[Z].object),delete V[Z];delete q[Y]}delete y[G],Object.keys(y).length===0&&delete i[H]}}}function O(){R(),o=!0,r!==a&&(r=a,g(r.object))}function R(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:u,reset:O,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:_,releaseStatesOfObject:S,releaseStatesOfProgram:s,initAttributes:P,enableAttribute:l,disableUnusedAttributes:T}}function Zd(e,n,t){let i;function a(h){i=h}function r(h,g){e.drawArrays(i,h,g),t.update(g,i,1)}function o(h,g,m){m!==0&&(e.drawArraysInstanced(i,h,g,m),t.update(g,i,m))}function u(h,g,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,g,0,m);let f=0;for(let v=0;v<m;v++)f+=g[v];t.update(f,i,1)}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=u}function jd(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const s=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(s){return!(s!==$t&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(s){const S=s===Zt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(s!==Wt&&s!==Ft&&!S&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function h(s){if(s==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";s="mediump"}return s==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=t.precision!==void 0?t.precision:"highp";const m=h(g);m!==g&&(ke("WebGLRenderer:",g,"not supported, using",m,"instead."),g=m);const x=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&x===!1;t.reversedDepthBuffer===!0&&x===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&x===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const v=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),E=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=e.getParameter(e.MAX_TEXTURE_SIZE),l=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),D=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=e.getParameter(e.MAX_SAMPLES),_=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:u,precision:g,logarithmicDepthBuffer:f,reversedDepthBuffer:x,maxTextures:v,maxVertexTextures:E,maxTextureSize:P,maxCubemapSize:l,maxAttributes:c,maxVertexUniforms:T,maxVaryings:D,maxFragmentUniforms:b,maxSamples:C,samples:_}}function Qd(e){const n=this;let t=null,i=0,a=!1,r=!1;const o=new _l,u=new Be,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(x,f){const v=x.length!==0||f||i!==0||a;return a=f,i=x.length,v},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(x,f){t=m(x,f,0)},this.setState=function(x,f,v){const E=x.clippingPlanes,P=x.clipIntersection,l=x.clipShadows,c=e.get(x);if(!a||E===null||E.length===0||r&&!l)r?m(null):g();else{const T=r?0:i,D=T*4;let b=c.clippingState||null;h.value=b,b=m(E,f,D,v);for(let C=0;C!==D;++C)b[C]=t[C];c.clippingState=b,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=T}};function g(){h.value!==t&&(h.value=t,h.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function m(x,f,v,E){const P=x!==null?x.length:0;let l=null;if(P!==0){if(l=h.value,E!==!0||l===null){const c=v+P*4,T=f.matrixWorldInverse;u.getNormalMatrix(T),(l===null||l.length<c)&&(l=new Float32Array(c));for(let D=0,b=v;D!==P;++D,b+=4)o.copy(x[D]).applyMatrix4(T,u),o.normal.toArray(l,b),l[b+3]=o.constant}h.value=l,h.needsUpdate=!0}return n.numPlanes=P,n.numIntersection=0,l}}const Vr=256,Jd=3,eu=20,as=256,rs=16,tu=3,nu=new Ce,iu=new Je;class Ti{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ns(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,a=100,r={}){const{size:o=256,position:u=nu}=r,h=this._renderer;this._setSize(o);const g=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);const x=h.autoClear,f=h.autoClearColor,v=h.autoClearDepth,E=h.autoClearStencil,P=n.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,P===null&&(n.background=h.getClearColor(iu));const l=new wa(i,a,m);return l.position.copy(u),l.update(h,n),h.autoClear=x,h.autoClearColor=f,h.autoClearDepth=v,h.autoClearStencil=E,n.background=P,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(g,t)),this._applyPMREM(g),g}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Vr,oa(n))}_fromTexture(n,t){n.mapping===Cn||n.mapping===hn?this._setSize(n.image.length===0?Vr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Mi(n,!1,!1),i=Math.log2(n)-Jd;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:n>>a,height:n>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mi(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=au(),this._integrationMaterial=ru());const t=this._cubeSize,i=n.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/rs);for(let o=0;o<=i;o++){const u=Ti.lodToRoughness(o,i);if(o>i-tu)r.roughness.value=u,this._cubeMapGenerator.render(n,o,this._integrationMaterial);else{const h=u>0?Math.log2(t)+.5*Math.log2(6/(as*Math.pow(u,4)))+.5:0;a.roughness.value=u,a.lodBias.value=h,this._cubeMapGenerator.render(n,o,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=ou());const i=this._blurMaterial,a=i.uniforms,r=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=r.texture,this._cubeMapGenerator.render(n,0,i),a.envMap.value=n.texture,this._cubeMapGenerator.render(r,0,i)}}function au(){return In("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${as}u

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
	`)}function ru(){return In("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rs}},`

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
	`)}function ou(){return In("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eu}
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
	`)}function su(e){let n=new WeakMap,t=new WeakMap,i=null;function a(f,v=!1){return f==null?null:v?o(f):r(f)}function r(f){if(f&&f.isTexture){const v=f.mapping;if(v===gi||v===vi)if(n.has(f)){const E=n.get(f).texture;return u(E,f.mapping)}else{const E=f.image;if(E&&E.height>0){const P=new Da(E.height);return P.fromEquirectangularTexture(e,f),n.set(f,P),f.addEventListener("dispose",g),u(P.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const v=f.mapping,E=v===gi||v===vi,P=v===Cn||v===hn;if(E||P){let l=t.get(f);const c=l!==void 0?l.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==c)return i===null&&(i=new Ti(e)),l=E?i.fromEquirectangular(f,l):i.fromCubemap(f,l),l.texture.pmremVersion=f.pmremVersion,t.set(f,l),l.texture;if(l!==void 0)return l.texture;{const T=f.image;return E&&T&&T.height>0||P&&T&&h(T)?(i===null&&(i=new Ti(e)),l=E?i.fromEquirectangular(f):i.fromCubemap(f),l.texture.pmremVersion=f.pmremVersion,t.set(f,l),f.addEventListener("dispose",m),l.texture):null}}}return f}function u(f,v){return v===gi?f.mapping=Cn:v===vi&&(f.mapping=hn),f}function h(f){let v=0;const E=6;for(let P=0;P<E;P++)f[P]!==void 0&&v++;return v===E}function g(f){const v=f.target;v.removeEventListener("dispose",g);const E=n.get(v);E!==void 0&&(n.delete(v),E.dispose())}function m(f){const v=f.target;v.removeEventListener("dispose",m);const E=t.get(v);E!==void 0&&(t.delete(v),E.dispose())}function x(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:x}}function lu(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const a=e.getExtension(i);return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&Do("WebGLRenderer: "+i+" extension not supported."),a}}}function cu(e,n,t,i){const a={},r=new WeakMap,o=new FinalizationRegistry(E=>delete a[E]);function u(E){h(E.target)}function h(E){E.index!==null&&n.remove(E.index);for(const l in E.attributes)n.remove(E.attributes[l]);E.removeEventListener("dispose",u),delete a[E.id],o.unregister(E);const P=r.get(E);P&&(n.remove(P),r.delete(E)),i.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function g(E,P){return a[P.id]!==void 0||(P.addEventListener("dispose",u),a[P.id]=new WeakRef(P),o.register(P,P.id,P),t.memory.geometries++),P}function m(E){const P=E.attributes;for(const l in P)n.update(P[l],e.ARRAY_BUFFER)}function x(E){const P=E.index,l=E.attributes.position;let c=0;if(l===void 0)return;const T=P!==null?P.count:l.count-1,D=l.count>=65535?zo:Xo,b=new D(Math.ceil(T/3)*6,1),C=b.array;if(P!==null){const s=P.array;c=P.version;for(let S=0,O=0;S<T;S+=3){const R=s[S+0],U=s[S+1],H=s[S+2];C[O++]=R,C[O++]=U,C[O++]=U,C[O++]=H,C[O++]=H,C[O++]=R}}else{c=l.version;for(let s=0,S=0;s<T;s+=3){const O=s+0,R=s+1,U=s+2;C[S++]=O,C[S++]=R,C[S++]=R,C[S++]=U,C[S++]=U,C[S++]=O}}b.version=c;const _=r.get(E);_&&n.remove(_),r.set(E,b)}function f(E){const P=r.get(E);if(P){const l=E.index;l!==null&&P.version<l.version&&x(E)}else x(E);return r.get(E)}function v(){for(const E in a){const P=a[E].deref();P!==void 0&&h(P)}}return{get:g,update:m,getWireframeAttribute:f,dispose:v}}function fu(e,n,t){let i;function a(x){i=x}let r,o;function u(x){r=x.type,o=x.bytesPerElement}function h(x,f){e.drawElements(i,f,r,x*o),t.update(f,i,1)}function g(x,f,v){v!==0&&(e.drawElementsInstanced(i,f,r,x*o,v),t.update(f,i,v))}function m(x,f,v){if(v===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,x,0,v);let P=0;for(let l=0;l<v;l++)P+=f[l];t.update(P,i,1)}this.setMode=a,this.setIndex=u,this.render=h,this.renderInstances=g,this.renderMultiDraw=m}function du(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,u){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=u*(r/3);break;case e.LINES:t.lines+=u*(r/2);break;case e.LINE_STRIP:t.lines+=u*(r-1);break;case e.LINE_LOOP:t.lines+=u*r;break;case e.POINTS:t.points+=u*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function uu(e,n,t){const i=new WeakMap,a=new _t;function r(o,u,h){const g=o.morphTargetInfluences,m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,x=m!==void 0?m.length:0;let f=i.get(u);if(f===void 0||f.count!==x){let O=function(){s.dispose(),i.delete(u),u.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();const v=u.morphAttributes.position!==void 0,E=u.morphAttributes.normal!==void 0,P=u.morphAttributes.color!==void 0,l=u.morphAttributes.position||[],c=u.morphAttributes.normal||[],T=u.morphAttributes.color||[];let D=0;v===!0&&(D=1),E===!0&&(D=2),P===!0&&(D=3);let b=u.attributes.position.count*D,C=1;b>n.maxTextureSize&&(C=Math.ceil(b/n.maxTextureSize),b=n.maxTextureSize);const _=new Float32Array(b*C*4*x),s=new ko(_,b,C,x);s.type=Ft,s.needsUpdate=!0;const S=D*4;for(let R=0;R<x;R++){const U=l[R],H=c[R],y=T[R],G=b*C*4*R;for(let q=0;q<U.count;q++){const Y=q*S;v===!0&&(a.fromBufferAttribute(U,q),_[G+Y+0]=a.x,_[G+Y+1]=a.y,_[G+Y+2]=a.z,_[G+Y+3]=0),E===!0&&(a.fromBufferAttribute(H,q),_[G+Y+4]=a.x,_[G+Y+5]=a.y,_[G+Y+6]=a.z,_[G+Y+7]=0),P===!0&&(a.fromBufferAttribute(y,q),_[G+Y+8]=a.x,_[G+Y+9]=a.y,_[G+Y+10]=a.z,_[G+Y+11]=y.itemSize===4?a.w:1)}}f={count:x,texture:s,size:new Et(b,C)},i.set(u,f),u.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let v=0;for(let P=0;P<g.length;P++)v+=g[P];const E=u.morphTargetsRelative?1:1-v;h.getUniforms().setValue(e,"morphTargetBaseInfluence",E),h.getUniforms().setValue(e,"morphTargetInfluences",g)}h.getUniforms().setValue(e,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:r}}function pu(e,n,t,i,a){let r=new WeakMap;function o(g){const m=a.render.frame,x=g.geometry,f=n.get(g,x);if(r.get(f)!==m&&(n.update(f),r.set(f,m)),g.isInstancedMesh&&(g.hasEventListener("dispose",h)===!1&&g.addEventListener("dispose",h),r.get(g)!==m&&(t.update(g.instanceMatrix,e.ARRAY_BUFFER),g.instanceColor!==null&&t.update(g.instanceColor,e.ARRAY_BUFFER),r.set(g,m))),g.isSkinnedMesh){const v=g.skeleton;r.get(v)!==m&&(v.update(),r.set(v,m))}return f}function u(){r=new WeakMap}function h(g){const m=g.target;m.removeEventListener("dispose",h),i.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:o,dispose:u}}const hu={[Qo]:"LINEAR_TONE_MAPPING",[jo]:"REINHARD_TONE_MAPPING",[Zo]:"CINEON_TONE_MAPPING",[Yo]:"ACES_FILMIC_TONE_MAPPING",[Ko]:"AGX_TONE_MAPPING",[$o]:"NEUTRAL_TONE_MAPPING",[qo]:"CUSTOM_TONE_MAPPING"};function mu(e,n,t,i,a,r){const o=new Gt(n,t,{type:e,depthBuffer:a,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let u=null,h=null,g=null;const m=new Un;m.setAttribute("position",new Ja([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Ja([0,2,0,0,2,0],2));const x=new Sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new yt(m,x),v=new xl(-1,1,1,-1,0,1);let E=null,P=null,l=!1,c,T=null,D=[],b=!1,C=performance.now();this.setSize=function(_,s){o.setSize(_,s),u!==null&&u.setSize(_,s),h!==null&&h.setSize(_,s);for(let S=0;S<D.length;S++){const O=D[S];O.setSize&&O.setSize(_,s)}},this.setEffects=function(_){D=_,b=D.length>0&&D[0].isRenderPass===!0;const s=o.width,S=o.height;D.length>0&&u===null&&(u=new Gt(s,S,{type:Zt,depthBuffer:!1,stencilBuffer:!1}),h=new Gt(s,S,{type:Zt,depthBuffer:!1,stencilBuffer:!1}));const O=a===!0&&D.some(R=>R.needsDepthTexture===!0);O!==(o.depthTexture!==null)&&(O===!0&&g===null&&(g=new Ln(s,S),r===!0&&(g.format=Jt,g.type=Dn)),o.dispose(),o.depthTexture=O?g:null,o.resolveDepthBuffer=O,o.storeMultisampledDepthBuffer=O);for(let R=0;R<D.length;R++){const U=D[R];U.setSize&&U.setSize(s,S),O&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(g)}},this.begin=function(_,s){if(l||_.toneMapping===Yt&&D.length===0)return!1;if(T=s,s!==null){const S=s.width,O=s.height;(o.width!==S||o.height!==O)&&this.setSize(S,O)}return b===!1&&_.setRenderTarget(o),c=_.toneMapping,_.toneMapping=Yt,!0},this.hasRenderPass=function(){return b},this.end=function(_){_.toneMapping=c,l=!0;const s=performance.now(),S=(s-C)/1e3;C=s;let O=o,R=u;for(let U=0;U<D.length;U++){const H=D[U];H.enabled!==!1&&(H.render(_,R,O,S),H.needsSwap!==!1&&(O=R,R=R===u?h:u))}if(E!==_.outputColorSpace||P!==_.toneMapping){E=_.outputColorSpace,P=_.toneMapping,x.defines={},et.getTransfer(E)===Xe&&(x.defines.SRGB_TRANSFER="");const U=hu[P];U&&(x.defines[U]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=O.texture,_.setRenderTarget(T),_.render(f,v),T=null,l=!1},this.isCompositing=function(){return l},this.dispose=function(){o.dispose(),u!==null&&u.dispose(),h!==null&&h.dispose(),g!==null&&g.dispose(),m.dispose(),x.dispose()}}const os=new Kl,ss=new Ln(1,1),ls=new Lo(1),cs=new ko,fs=new $l,ds=new yo,kr=[],Wr=[],zr=new Float32Array(16),Xr=new Float32Array(9),qr=new Float32Array(4);function Fn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let r=kr[a];if(r===void 0&&(r=new Float32Array(a),kr[a]=r),n!==0){i.toArray(r,0);for(let o=1,u=0;o!==n;++o)u+=t,e[o].toArray(r,u)}return r}function lt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ct(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Ni(e,n){let t=Wr[n];t===void 0&&(t=new Int32Array(n),Wr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function _u(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function gu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2fv(this.addr,n),ct(t,n)}}function vu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(lt(t,n))return;e.uniform3fv(this.addr,n),ct(t,n)}}function Su(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4fv(this.addr,n),ct(t,n)}}function xu(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ct(t,n)}else{if(lt(t,i))return;qr.set(i),e.uniformMatrix2fv(this.addr,!1,qr),ct(t,i)}}function Eu(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ct(t,n)}else{if(lt(t,i))return;Xr.set(i),e.uniformMatrix3fv(this.addr,!1,Xr),ct(t,i)}}function Mu(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ct(t,n)}else{if(lt(t,i))return;zr.set(i),e.uniformMatrix4fv(this.addr,!1,zr),ct(t,i)}}function Tu(e,n){const t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Au(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2iv(this.addr,n),ct(t,n)}}function Ru(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(lt(t,n))return;e.uniform3iv(this.addr,n),ct(t,n)}}function bu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4iv(this.addr,n),ct(t,n)}}function wu(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Cu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2uiv(this.addr,n),ct(t,n)}}function Pu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(lt(t,n))return;e.uniform3uiv(this.addr,n),ct(t,n)}}function Lu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4uiv(this.addr,n),ct(t,n)}}function Ii(e){return e.version===0&&(e.compareFunction=Po,e.needsUpdate=!0),e}function yu(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?r=Ii(ss):r=os,t.setTexture2D(n||r,a)}function Du(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||fs,a)}function Uu(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Ii(ls):r=ds,t.setTextureCube(n||r,a)}function Nu(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||cs,a)}function Iu(e){switch(e){case 5126:return _u;case 35664:return gu;case 35665:return vu;case 35666:return Su;case 35674:return xu;case 35675:return Eu;case 35676:return Mu;case 5124:case 35670:return Tu;case 35667:case 35671:return Au;case 35668:case 35672:return Ru;case 35669:case 35673:return bu;case 5125:return wu;case 36294:return Cu;case 36295:return Pu;case 36296:return Lu;case 35678:case 36198:case 36298:case 36306:case 35682:return yu;case 35679:case 36299:case 36307:return Du;case 35680:case 36300:case 36308:case 36293:return Uu;case 36289:case 36303:case 36311:case 36292:return Nu}}function Fu(e,n){e.uniform1fv(this.addr,n)}function Ou(e,n){const t=Fn(n,this.size,2);e.uniform2fv(this.addr,t)}function Bu(e,n){const t=Fn(n,this.size,3);e.uniform3fv(this.addr,t)}function Gu(e,n){const t=Fn(n,this.size,4);e.uniform4fv(this.addr,t)}function Hu(e,n){const t=Fn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Vu(e,n){const t=Fn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function ku(e,n){const t=Fn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Wu(e,n){e.uniform1iv(this.addr,n)}function zu(e,n){e.uniform2iv(this.addr,n)}function Xu(e,n){e.uniform3iv(this.addr,n)}function qu(e,n){e.uniform4iv(this.addr,n)}function $u(e,n){e.uniform1uiv(this.addr,n)}function Ku(e,n){e.uniform2uiv(this.addr,n)}function Yu(e,n){e.uniform3uiv(this.addr,n)}function Zu(e,n){e.uniform4uiv(this.addr,n)}function ju(e,n,t){const i=this.cache,a=n.length,r=Ni(t,a);lt(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=Ii(ss):o=os;for(let u=0;u!==a;++u)t.setTexture2D(n[u]||o,r[u])}function Qu(e,n,t){const i=this.cache,a=n.length,r=Ni(t,a);lt(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));for(let o=0;o!==a;++o)t.setTexture3D(n[o]||fs,r[o])}function Ju(e,n,t){const i=this.cache,a=n.length,r=Ni(t,a);lt(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=Ii(ls):o=ds;for(let u=0;u!==a;++u)t.setTextureCube(n[u]||o,r[u])}function ep(e,n,t){const i=this.cache,a=n.length,r=Ni(t,a);lt(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));for(let o=0;o!==a;++o)t.setTexture2DArray(n[o]||cs,r[o])}function tp(e){switch(e){case 5126:return Fu;case 35664:return Ou;case 35665:return Bu;case 35666:return Gu;case 35674:return Hu;case 35675:return Vu;case 35676:return ku;case 5124:case 35670:return Wu;case 35667:case 35671:return zu;case 35668:case 35672:return Xu;case 35669:case 35673:return qu;case 5125:return $u;case 36294:return Ku;case 36295:return Yu;case 36296:return Zu;case 35678:case 36198:case 36298:case 36306:case 35682:return ju;case 35679:case 36299:case 36307:return Qu;case 35680:case 36300:case 36308:case 36293:return Ju;case 36289:case 36303:case 36311:case 36292:return ep}}class np{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Iu(t.type)}}class ip{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tp(t.type)}}class ap{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let r=0,o=a.length;r!==o;++r){const u=a[r];u.setValue(n,t[u.id],i)}}}const qi=/(\w+)(\])?(\[|\.)?/g;function $r(e,n){e.seq.push(n),e.map[n.id]=n}function rp(e,n,t){const i=e.name,a=i.length;for(qi.lastIndex=0;;){const r=qi.exec(i),o=qi.lastIndex;let u=r[1];const h=r[2]==="]",g=r[3];if(h&&(u=u|0),g===void 0||g==="["&&o+2===a){$r(t,g===void 0?new np(u,e,n):new ip(u,e,n));break}else{let x=t.map[u];x===void 0&&(x=new ap(u),$r(t,x)),t=x}}}class Si{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const u=n.getActiveUniform(t,o),h=n.getUniformLocation(t,u.name);rp(u,h,this)}const a=[],r=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?a.push(o):r.push(o);a.length>0&&(this.seq=a.concat(r))}setValue(n,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,o=t.length;r!==o;++r){const u=t[r],h=i[u.id];h.needsUpdate!==!1&&u.setValue(n,h.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.id in t&&i.push(o)}return i}}function Kr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const op=37297;let sp=0;function lp(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let o=a;o<r;o++){const u=o+1;i.push(`${u===n?">":" "} ${u}: ${t[o]}`)}return i.join(`
`)}const Yr=new Be;function cp(e){et._getMatrix(Yr,et.workingColorSpace,e);const n=`mat3( ${Yr.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(e)){case Wo:return[n,"LinearTransferOETF"];case Xe:return[n,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Zr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const u=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+lp(e.getShaderSource(n),u)}else return r}function fp(e,n){const t=cp(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const dp={[Qo]:"Linear",[jo]:"Reinhard",[Zo]:"Cineon",[Yo]:"ACESFilmic",[Ko]:"AgX",[$o]:"Neutral",[qo]:"Custom"};function up(e,n){const t=dp[n];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ci=new Ce;function pp(){et.getLuminanceCoefficients(ci);const e=ci.x.toFixed(4),n=ci.y.toFixed(4),t=ci.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hp(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qn).join(`
`)}function mp(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function _p(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(n,a),o=r.name;let u=1;r.type===e.FLOAT_MAT2&&(u=2),r.type===e.FLOAT_MAT3&&(u=3),r.type===e.FLOAT_MAT4&&(u=4),t[o]={type:r.type,location:e.getAttribLocation(n,o),locationSize:u}}return t}function qn(e){return e!==""}function jr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Qr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const gp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ua(e){return e.replace(gp,vp)}function vp(e,n){const t=ye[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return ua(t)}const Sp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jr(e){return e.replace(Sp,xp)}function xp(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function eo(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const Ep={[Kn]:"SHADOWMAP_TYPE_PCF",[Xn]:"SHADOWMAP_TYPE_VSM"};function Mp(e){return Ep[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Tp={[hn]:"ENVMAP_MODE_REFRACTION"};function Ap(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Tp[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Rp={[ql]:"ENVMAP_BLENDING_MULTIPLY",[Xl]:"ENVMAP_BLENDING_MIX",[zl]:"ENVMAP_BLENDING_ADD"};function bp(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Rp[e.combine]||"ENVMAP_BLENDING_NONE"}function wp(e,n,t,i){const a=e.getContext(),r=t.defines;let o=t.vertexShader,u=t.fragmentShader;const h=Mp(t),g=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=Ap(t),x=bp(t),f=hp(t),v=mp(r),E=a.createProgram();let P,l,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(P=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(qn).join(`
`),P.length>0&&(P+=`
`),l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(qn).join(`
`),l.length>0&&(l+=`
`)):(P=[eo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qn).join(`
`),l=[eo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.envMap?"#define "+m:"",t.envMap?"#define "+x:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yt?"#define TONE_MAPPING":"",t.toneMapping!==Yt?ye.tonemapping_pars_fragment:"",t.toneMapping!==Yt?up("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,fp("linearToOutputTexel",t.outputColorSpace),pp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qn).join(`
`)),o=ua(o),o=jr(o,t),o=Qr(o,t),u=ua(u),u=jr(u,t),u=Qr(u,t),o=Jr(o),u=Jr(u),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,P=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+P,l=["#define varying in",t.glslVersion===Fr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);const T=c+P+o,D=c+l+u,b=Kr(a,a.VERTEX_SHADER,T),C=Kr(a,a.FRAGMENT_SHADER,D);a.attachShader(E,b),a.attachShader(E,C),t.index0AttributeName!==void 0?a.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(E,0,"position"),a.linkProgram(E);function _(R){if(e.debug.checkShaderErrors){const U=a.getProgramInfoLog(E)||"",H=a.getShaderInfoLog(b)||"",y=a.getShaderInfoLog(C)||"",G=U.trim(),q=H.trim(),Y=y.trim();let V=!0,Z=!0;if(a.getProgramParameter(E,a.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,E,b,C);else{const $=Zr(a,b,"vertex"),ee=Zr(a,C,"fragment");Qe("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(E,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+$+`
`+ee)}else G!==""?ke("WebGLProgram: Program Info Log:",G):(q===""||Y==="")&&(Z=!1);Z&&(R.diagnostics={runnable:V,programLog:G,vertexShader:{log:q,prefix:P},fragmentShader:{log:Y,prefix:l}})}a.deleteShader(b),a.deleteShader(C),s=new Si(a,E),S=_p(a,E)}let s;this.getUniforms=function(){return s===void 0&&_(this),s};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=a.getProgramParameter(E,op)),O},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sp++,this.cacheKey=n,this.usedTimes=1,this.program=E,this.vertexShader=b,this.fragmentShader=C,this}let Cp=0;class Pp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const a=this._getShaderCacheForMaterial(n);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Lp(n),t.set(n,i)),i}}class Lp{constructor(n){this.id=Cp++,this.code=n,this.usedTimes=0}}function yp(e){return e===Pn||e===ca||e===fa}function Dp(e,n,t,i,a,r){const o=new kl,u=new Pp,h=new Set,g=[],m=new Map,x=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(s){return h.add(s),s===0?"uv":`uv${s}`}function E(s,S,O,R,U,H){const y=R.fog,G=U.geometry,q=s.isMeshStandardMaterial||s.isMeshLambertMaterial||s.isMeshPhongMaterial?R.environment:null,Y=s.isMeshStandardMaterial||s.isMeshLambertMaterial&&!s.envMap||s.isMeshPhongMaterial&&!s.envMap,V=n.get(s.envMap||q,Y),Z=f[s.type];let $=i.precision;s.precision!==null&&($=i.getMaxPrecision(s.precision),$!==s.precision&&ke("WebGLProgram.getParameters:",s.precision,"not supported, using",$,"instead."));const ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_e=ee!==void 0?ee.length:0;let Ee=0;G.morphAttributes.position!==void 0&&(Ee=1),G.morphAttributes.normal!==void 0&&(Ee=2),G.morphAttributes.color!==void 0&&(Ee=3);let He,X,ue,me;if(Z){const fe=Pt[Z];He=fe.vertexShader,X=fe.fragmentShader}else{He=s.vertexShader,X=s.fragmentShader;const fe=u.getVertexShaderStage(s),Ue=u.getFragmentShaderStage(s);u.update(s,fe,Ue),ue=fe.id,me=Ue.id}const be=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),Ie=U.isInstancedMesh===!0,vt=U.isBatchedMesh===!0,Pe=!!s.map,qe=!!s.matcap,Ke=!!V,Fe=Ke&&V.isPMREMTexture===!0,dt=!!s.aoMap,tt=!!s.lightMap,Rt=!!s.bumpMap&&s.wireframe===!1,Ye=!!s.normalMap,Dt=!!s.displacementMap,ut=!!s.emissiveMap,Mt=!!s.metalnessMap,bt=!!s.roughnessMap,wt=s.anisotropy>0,L=s.clearcoat>0,Ct=s.diffuseRoughness>0,Ze=s.dispersion>0,je=s.retroreflectivity>0,ae=s.iridescence>0,ot=s.sheen>0,Ae=s.transmission>0,Le=wt&&!!s.anisotropyMap,M=L&&!!s.clearcoatMap,d=L&&!!s.clearcoatNormalMap,N=L&&!!s.clearcoatRoughnessMap,j=Ct&&!!s.diffuseRoughnessMap,K=ae&&!!s.iridescenceMap,ne=ae&&!!s.iridescenceThicknessMap,re=ot&&!!s.sheenColorMap,W=ot&&!!s.sheenRoughnessMap,z=!!s.specularMap,ie=!!s.specularColorMap,ge=!!s.specularIntensityMap,A=Ae&&!!s.transmissionMap,k=Ae&&!!s.thicknessMap,Q=!!s.gradientMap,te=!!s.alphaMap,le=s.alphaTest>0,ce=!!s.alphaHash,Re=!!s.extensions;let J=Yt;s.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(J=e.toneMapping);const De=Fe?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Me={shaderID:Z,shaderType:s.type,shaderName:s.name,vertexShader:He,fragmentShader:X,defines:s.defines,customVertexShaderID:ue,customFragmentShaderID:me,isRawShaderMaterial:s.isRawShaderMaterial===!0,glslVersion:s.glslVersion,precision:$,batching:vt,batchingColor:vt&&U._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&U.instanceColor!==null,instancingMorph:Ie&&U.morphTexture!==null,outputColorSpace:be===null?e.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!s.alphaToCoverage,map:Pe,matcap:qe,envMap:Ke,envMapMode:Ke&&V.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?De.length-1:null,envMapSize:Fe?De[0].width:null,aoMap:dt,lightMap:tt,bumpMap:Rt,normalMap:Ye,displacementMap:Dt,emissiveMap:ut,normalMapObjectSpace:Ye&&s.normalMapType===Il,normalMapTangentSpace:Ye&&s.normalMapType===ar,packedNormalMap:Ye&&s.normalMapType===ar&&yp(s.normalMap.format),metalnessMap:Mt,roughnessMap:bt,anisotropy:wt,anisotropyMap:Le,clearcoat:L,clearcoatMap:M,clearcoatNormalMap:d,clearcoatRoughnessMap:N,diffuseRoughness:Ct,diffuseRoughnessMap:j,dispersion:Ze,retroreflection:je,iridescence:ae,iridescenceMap:K,iridescenceThicknessMap:ne,sheen:ot,sheenColorMap:re,sheenRoughnessMap:W,specularMap:z,specularColorMap:ie,specularIntensityMap:ge,transmission:Ae,transmissionMap:A,thicknessMap:k,gradientMap:Q,opaque:s.transparent===!1&&s.blending===_i&&s.alphaToCoverage===!1,alphaMap:te,alphaTest:le,alphaHash:ce,combine:s.combine,mapUv:Pe&&v(s.map.channel),aoMapUv:dt&&v(s.aoMap.channel),lightMapUv:tt&&v(s.lightMap.channel),bumpMapUv:Rt&&v(s.bumpMap.channel),normalMapUv:Ye&&v(s.normalMap.channel),displacementMapUv:Dt&&v(s.displacementMap.channel),emissiveMapUv:ut&&v(s.emissiveMap.channel),metalnessMapUv:Mt&&v(s.metalnessMap.channel),roughnessMapUv:bt&&v(s.roughnessMap.channel),anisotropyMapUv:Le&&v(s.anisotropyMap.channel),clearcoatMapUv:M&&v(s.clearcoatMap.channel),clearcoatNormalMapUv:d&&v(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&v(s.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&v(s.diffuseRoughnessMap.channel),iridescenceMapUv:K&&v(s.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&v(s.iridescenceThicknessMap.channel),sheenColorMapUv:re&&v(s.sheenColorMap.channel),sheenRoughnessMapUv:W&&v(s.sheenRoughnessMap.channel),specularMapUv:z&&v(s.specularMap.channel),specularColorMapUv:ie&&v(s.specularColorMap.channel),specularIntensityMapUv:ge&&v(s.specularIntensityMap.channel),transmissionMapUv:A&&v(s.transmissionMap.channel),thicknessMapUv:k&&v(s.thicknessMap.channel),alphaMapUv:te&&v(s.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ye||wt),vertexNormals:!!G.attributes.normal,vertexColors:s.vertexColors,vertexAlphas:s.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(Pe||te),fog:!!y,useFog:s.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:s.wireframe===!1&&(s.flatShading===!0||G.attributes.normal===void 0&&Ye===!1&&(s.isMeshLambertMaterial||s.isMeshPhongMaterial||s.isMeshStandardMaterial||s.isMeshPhysicalMaterial)),sizeAttenuation:s.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:he,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ee,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(fe=>fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:s.dithering,shadowMapEnabled:e.shadowMap.enabled&&O.length>0,shadowMapType:e.shadowMap.type,toneMapping:J,decodeVideoTexture:Pe&&s.map.isVideoTexture===!0&&et.getTransfer(s.map.colorSpace)===Xe,decodeVideoTextureEmissive:ut&&s.emissiveMap.isVideoTexture===!0&&et.getTransfer(s.emissiveMap.colorSpace)===Xe,premultipliedAlpha:s.premultipliedAlpha,doubleSided:s.side===It,flipSided:s.side===xt,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionClipCullDistance:Re&&s.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&s.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()};return Me.vertexUv1s=h.has(1),Me.vertexUv2s=h.has(2),Me.vertexUv3s=h.has(3),h.clear(),Me}function P(s){const S=[];if(s.shaderID?S.push(s.shaderID):(S.push(s.customVertexShaderID),S.push(s.customFragmentShaderID)),s.defines!==void 0)for(const O in s.defines)S.push(O),S.push(s.defines[O]);return s.isRawShaderMaterial===!1&&(l(S,s),c(S,s)),S.push(s.customProgramCacheKey),S.join()}function l(s,S){s.push(S.precision),s.push(S.outputColorSpace),s.push(S.envMapMode),s.push(S.envMapPMREM),s.push(S.envMapMaxLod),s.push(S.envMapSize),s.push(S.mapUv),s.push(S.alphaMapUv),s.push(S.lightMapUv),s.push(S.aoMapUv),s.push(S.bumpMapUv),s.push(S.normalMapUv),s.push(S.displacementMapUv),s.push(S.emissiveMapUv),s.push(S.metalnessMapUv),s.push(S.roughnessMapUv),s.push(S.anisotropyMapUv),s.push(S.clearcoatMapUv),s.push(S.clearcoatNormalMapUv),s.push(S.clearcoatRoughnessMapUv),s.push(S.diffuseRoughnessMapUv),s.push(S.iridescenceMapUv),s.push(S.iridescenceThicknessMapUv),s.push(S.sheenColorMapUv),s.push(S.sheenRoughnessMapUv),s.push(S.specularMapUv),s.push(S.specularColorMapUv),s.push(S.specularIntensityMapUv),s.push(S.transmissionMapUv),s.push(S.thicknessMapUv),s.push(S.combine),s.push(S.fogExp2),s.push(S.sizeAttenuation),s.push(S.morphTargetsCount),s.push(S.numSunLights),s.push(S.numDirLights),s.push(S.numPointLights),s.push(S.numSpotLights),s.push(S.numSpotLightMaps),s.push(S.numHemiLights),s.push(S.numRectAreaLights),s.push(S.numSunLightShadows),s.push(S.numDirLightShadows),s.push(S.numPointLightShadows),s.push(S.numSpotLightShadows),s.push(S.numSpotLightShadowsWithMaps),s.push(S.numLightProbeGrids),s.push(S.shadowMapType),s.push(S.toneMapping),s.push(S.numClippingPlanes),s.push(S.numClipIntersection),s.push(S.depthPacking)}function c(s,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),s.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),s.push(o.mask)}function T(s){const S=f[s.type];let O;if(S){const R=Pt[S];O=Nl.clone(R.uniforms)}else O=s.uniforms;return O}function D(s,S){let O=m.get(S);return O!==void 0?++O.usedTimes:(O=new wp(e,S,s,a),g.push(O),m.set(S,O)),O}function b(s){if(--s.usedTimes===0){const S=g.indexOf(s);g[S]=g[g.length-1],g.pop(),m.delete(s.cacheKey),s.destroy()}}function C(s){u.remove(s)}function _(){u.dispose()}return{getParameters:E,getProgramCacheKey:P,getUniforms:T,acquireProgram:D,releaseProgram:b,releaseShaderCache:C,programs:g,dispose:_}}function Up(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let u=e.get(o);return u===void 0&&(u={},e.set(o,u)),u}function i(o){e.delete(o)}function a(o,u,h){e.get(o)[u]=h}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function Np(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function to(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function no(){const e=[];let n=0;const t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function o(f){let v=0;return f.isInstancedMesh&&(v+=2),f.isSkinnedMesh&&(v+=1),v}function u(f,v,E,P,l,c){let T=e[n];return T===void 0?(T={id:f.id,object:f,geometry:v,material:E,materialVariant:o(f),groupOrder:P,renderOrder:f.renderOrder,z:l,group:c},e[n]=T):(T.id=f.id,T.object=f,T.geometry=v,T.material=E,T.materialVariant=o(f),T.groupOrder=P,T.renderOrder=f.renderOrder,T.z=l,T.group=c),n++,T}function h(f,v,E,P,l,c,T){T.reversedDepth===!0&&(l=-l);const D=u(f,v,E,P,l,c);E.transmission>0?i.push(D):E.transparent===!0?a.push(D):t.push(D)}function g(f,v,E,P,l,c){const T=u(f,v,E,P,l,c);E.transmission>0?i.unshift(T):E.transparent===!0?a.unshift(T):t.unshift(T)}function m(f,v){t.length>1&&t.sort(f||Np),i.length>1&&i.sort(v||to),a.length>1&&a.sort(v||to)}function x(){for(let f=n,v=e.length;f<v;f++){const E=e[f];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:h,unshift:g,finish:x,sort:m}}function Ip(){let e=new WeakMap;function n(i,a){const r=e.get(i);let o;return r===void 0?(o=new no,e.set(i,[o])):a>=r.length?(o=new no,r.push(o)):o=r[a],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function Fp(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new Ce,color:new Je};break;case"SpotLight":t={position:new Ce,direction:new Ce,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ce,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ce,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new Ce,halfWidth:new Ce,halfHeight:new Ce};break}return e[n.id]=t,t}}}function Op(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Bp=0;function Gp(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Hp(e){const n=new Fp,t=Op(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new Ce,r=new At,o=new At;function u(g){let m=0,x=0,f=0,v=0,E=0,P=0,l=0,c=0,T=0,D=0,b=0,C=0,_=0,s=0,S=0,O=0;g.sort(Gp);for(let U=0,H=g.length;U<H;U++){const y=g[U],G=y.color,q=y.intensity,Y=y.distance;let V=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===Pn?V=y.shadow.map.texture:V=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)m+=G.r*q,x+=G.g*q,f+=G.b*q;else if(y.isSunLight){const Z=n.get(y);if(Z.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const $=y.shadow,ee=t.get(y);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[E]=ee,i.sunShadowMap[E]=V;const _e=$.getViewportCount();for(let Ee=0;Ee<_e;Ee++)i.sunShadowMatrix[P+Ee]=$.getMatrix(Ee),i.sunShadowCascade[P+Ee]=$._cascadeData[Ee];P+=_e,E++}i.sun[v]=Z,v++}else if(y.isDirectionalLight){const Z=n.get(y);if(Z.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const $=y.shadow,ee=t.get(y);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,i.directionalShadow[l]=ee,i.directionalShadowMap[l]=V,i.directionalShadowMatrix[l]=y.shadow.matrix,C++}i.directional[l]=Z,l++}else if(y.isSpotLight){const Z=n.get(y);Z.position.setFromMatrixPosition(y.matrixWorld),Z.color.copy(G).multiplyScalar(q),Z.distance=Y,Z.coneCos=Math.cos(y.angle),Z.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),Z.decay=y.decay,i.spot[T]=Z;const $=y.shadow;if(y.map&&(i.spotLightMap[S]=y.map,S++,$.updateMatrices(y),y.castShadow&&O++),i.spotLightMatrix[T]=$.matrix,y.castShadow){const ee=t.get(y);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,i.spotShadow[T]=ee,i.spotShadowMap[T]=V,s++}T++}else if(y.isRectAreaLight){const Z=n.get(y);Z.color.copy(G).multiplyScalar(q),Z.halfWidth.set(y.width*.5,0,0),Z.halfHeight.set(0,y.height*.5,0),i.rectArea[D]=Z,D++}else if(y.isPointLight){const Z=n.get(y);if(Z.color.copy(y.color).multiplyScalar(y.intensity),Z.distance=y.distance,Z.decay=y.decay,y.castShadow){const $=y.shadow,ee=t.get(y);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,ee.shadowCameraNear=$.camera.near,ee.shadowCameraFar=$.camera.far,i.pointShadow[c]=ee,i.pointShadowMap[c]=V,i.pointShadowMatrix[c]=y.shadow.matrix,_++}i.point[c]=Z,c++}else if(y.isHemisphereLight){const Z=n.get(y);Z.skyColor.copy(y.color).multiplyScalar(q),Z.groundColor.copy(y.groundColor).multiplyScalar(q),i.hemi[b]=Z,b++}}D>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=x,i.ambient[2]=f;const R=i.hash;(R.sunLength!==v||R.directionalLength!==l||R.pointLength!==c||R.spotLength!==T||R.rectAreaLength!==D||R.hemiLength!==b||R.numSunShadows!==E||R.numDirectionalShadows!==C||R.numPointShadows!==_||R.numSpotShadows!==s||R.numSpotMaps!==S)&&(i.sun.length=v,i.directional.length=l,i.spot.length=T,i.rectArea.length=D,i.point.length=c,i.hemi.length=b,i.sunShadow.length=E,i.sunShadowMap.length=E,i.sunShadowMatrix.length=P,i.sunShadowCascade.length=P,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=s,i.spotShadowMap.length=s,i.spotLightMatrix.length=s+S-O,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=O,R.sunLength=v,R.directionalLength=l,R.pointLength=c,R.spotLength=T,R.rectAreaLength=D,R.hemiLength=b,R.numSunShadows=E,R.numDirectionalShadows=C,R.numPointShadows=_,R.numSpotShadows=s,R.numSpotMaps=S,i.version=Bp++)}function h(g,m){let x=0,f=0,v=0,E=0,P=0,l=0;const c=m.matrixWorldInverse;for(let T=0,D=g.length;T<D;T++){const b=g[T];if(b.isSunLight){const C=i.sun[x];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(c),x++}else if(b.isDirectionalLight){const C=i.directional[f];C.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(c),f++}else if(b.isSpotLight){const C=i.spot[E];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(c),C.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(c),E++}else if(b.isRectAreaLight){const C=i.rectArea[P];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(c),o.identity(),r.copy(b.matrixWorld),r.premultiply(c),o.extractRotation(r),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),P++}else if(b.isPointLight){const C=i.point[v];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(c),v++}else if(b.isHemisphereLight){const C=i.hemi[l];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(c),l++}}}return{setup:u,setupView:h,state:i}}function io(e){const n=new Hp(e),t=[],i=[],a=[];function r(x){m.camera=x,t.length=0,i.length=0,a.length=0}function o(x){x.isLightProbeGrid?a.push(x):t.push(x)}function u(x){i.push(x)}function h(){n.setup(t),a.sort((x,f)=>x.priority-f.priority||x.id-f.id)}function g(x){n.setupView(t,x)}const m={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:m,setupLights:h,setupLightsView:g,pushLight:o,pushShadow:u}}function Vp(e){let n=new WeakMap;function t(a,r=0){const o=n.get(a);let u;return o===void 0?(u=new io(e),n.set(a,[u])):r>=o.length?(u=new io(e),o.push(u)):u=o[r],u}function i(){n=new WeakMap}return{get:t,dispose:i}}const kp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wp=`uniform sampler2D shadow_pass;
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
}`,zp=[new Ce(1,0,0),new Ce(-1,0,0),new Ce(0,1,0),new Ce(0,-1,0),new Ce(0,0,1),new Ce(0,0,-1)],Xp=[new Ce(0,-1,0),new Ce(0,-1,0),new Ce(0,0,1),new Ce(0,0,-1),new Ce(0,-1,0),new Ce(0,-1,0)],ao=new At,Hn=new Ce,$i=new Ce;function qp(e,n,t){let i=new ri;const a=new Et,r=new Et,o=new _t,u=new Pa,h=new gl,g={},m=t.maxTextureSize,x={[Qn]:xt,[xt]:Qn,[It]:It},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:kp,fragmentShader:Wp}),v=f.clone();v.defines.HORIZONTAL_PASS=1;const E=new Un;E.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const P=new yt(E,f),l=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kn;let c=this.type;this.render=function(_,s,S){if(l.enabled===!1||l.autoUpdate===!1&&l.needsUpdate===!1||_.length===0)return;this.type===vl&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kn);const O=e.getRenderTarget(),R=e.getActiveCubeFace(),U=e.getActiveMipmapLevel(),H=e.state;H.setBlending(Mn),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const y=c!==this.type;y&&s.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(q=>q.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,q=_.length;G<q;G++){const Y=_[G],V=Y.shadow;if(V===void 0){ke("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const Z=V.getFrameExtents();a.multiply(Z),r.copy(V.mapSize),(a.x>m||a.y>m)&&(a.x>m&&(r.x=Math.floor(m/Z.x),a.x=r.x*Z.x,V.mapSize.x=r.x),a.y>m&&(r.y=Math.floor(m/Z.y),a.y=r.y*Z.y,V.mapSize.y=r.y));const $=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=$,V.map===null||y===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Xn){if(Y.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Gt(a.x,a.y,{format:Pn,type:Zt,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new Ln(a.x,a.y,Ft),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=yn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Tt,V.map.depthTexture.magFilter=Tt}else Y.isPointLight?(V.map=new Da(a.x),V.map.depthTexture=new Lo(a.x,rn)):(V.map=new Gt(a.x,a.y),V.map.depthTexture=new Ln(a.x,a.y,rn)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=yn,this.type===Kn?(V.map.depthTexture.compareFunction=$?Co:Ca,V.map.depthTexture.minFilter=Lt,V.map.depthTexture.magFilter=Lt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Tt,V.map.depthTexture.magFilter=Tt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==a.x||V.map.height!==a.y)&&V.map.setSize(a.x,a.y);const ee=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,S);const _e=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let Ee=0;Ee<ee;Ee++){const He=V.getCamera(Ee);if(Y.isPointLight){const X=V.camera,ue=V.matrix,me=Y.distance||X.far;me!==X.far&&(X.far=me,X.updateProjectionMatrix()),Hn.setFromMatrixPosition(Y.matrixWorld),X.position.copy(Hn),$i.copy(X.position),$i.add(zp[Ee]),X.up.copy(Xp[Ee]),X.lookAt($i),X.updateMatrixWorld(),ue.makeTranslation(-Hn.x,-Hn.y,-Hn.z),ao.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),V._frustum.setFromProjectionMatrix(ao,X.coordinateSystem,X.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,Ee),e.clear();else{Ee===0&&(e.setRenderTarget(V.map),e.clear());const X=V.getViewport(Ee);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),H.viewport(o)}i=V.getFrustum(Ee),b(s,S,He,Y,_e,this.type)}V.isPointLightShadow!==!0&&this.type===Xn&&T(V,S),V.needsUpdate=!1}c=this.type,l.needsUpdate=!1,e.setRenderTarget(O,R,U)};function T(_,s){const S=n.update(P);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,v.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,v.needsUpdate=!0),_.mapPass===null?_.mapPass=new Gt(a.x,a.y,{format:Pn,type:Zt}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,e.setRenderTarget(_.mapPass),e.clear(),e.renderBufferDirect(s,null,S,f,P,null),v.uniforms.shadow_pass.value=_.mapPass.texture,v.uniforms.resolution.value.set(_.map.width,_.map.height),v.uniforms.radius.value=_.radius,e.setRenderTarget(_.map),e.clear(),e.renderBufferDirect(s,null,S,v,P,null)}function D(_,s,S,O){let R=null;const U=S.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(U!==void 0)R=U;else if(R=S.isPointLight===!0?h:u,e.localClippingEnabled&&s.clipShadows===!0&&Array.isArray(s.clippingPlanes)&&s.clippingPlanes.length!==0||s.displacementMap&&s.displacementScale!==0||s.alphaMap&&s.alphaTest>0||s.map&&s.alphaTest>0||s.alphaToCoverage===!0){const H=R.uuid,y=s.uuid;let G=g[H];G===void 0&&(G={},g[H]=G);let q=G[y];q===void 0&&(q=R.clone(),G[y]=q,s.addEventListener("dispose",C)),R=q}if(R.visible=s.visible,R.wireframe=s.wireframe,O===Xn?R.side=s.shadowSide!==null?s.shadowSide:s.side:R.side=s.shadowSide!==null?s.shadowSide:x[s.side],R.alphaMap=s.alphaMap,R.alphaTest=s.alphaToCoverage===!0?.5:s.alphaTest,R.map=s.map,R.clipShadows=s.clipShadows,R.clippingPlanes=s.clippingPlanes,R.clipIntersection=s.clipIntersection,R.displacementMap=s.displacementMap,R.displacementScale=s.displacementScale,R.displacementBias=s.displacementBias,R.wireframeLinewidth=s.wireframeLinewidth,R.linewidth=s.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const H=e.properties.get(R);H.light=S}return R}function b(_,s,S,O,R,U){if(_.visible===!1)return;if(_.layers.test(R)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&U===Xn)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,_.matrixWorld);const G=n.update(_),q=_.material;if(Array.isArray(q)){const Y=G.groups;for(let V=0,Z=Y.length;V<Z;V++){const $=Y[V],ee=q[$.materialIndex];if(ee&&ee.visible){const _e=D(_,ee,O,U);_.onBeforeShadow(e,_,s,S,G,_e,$),e.renderBufferDirect(S,null,G,_e,_,$),_.onAfterShadow(e,_,s,S,G,_e,$)}}}else if(q.visible){const Y=D(_,q,O,U);_.onBeforeShadow(e,_,s,S,G,Y,null),e.renderBufferDirect(S,null,G,Y,_,null),_.onAfterShadow(e,_,s,S,G,Y,null)}}const y=_.children;for(let G=0,q=y.length;G<q;G++)b(y[G],s,S,O,R,U)}function C(_){_.target.removeEventListener("dispose",C);for(const S in g){const O=g[S],R=_.target.uuid;R in O&&(O[R].dispose(),delete O[R])}}}function $p(e,n){function t(){let A=!1;const k=new _t;let Q=null;const te=new _t(0,0,0,0);return{setMask:function(le){Q!==le&&!A&&(e.colorMask(le,le,le,le),Q=le)},setLocked:function(le){A=le},setClear:function(le,ce,Re,J,De){De===!0&&(le*=J,ce*=J,Re*=J),k.set(le,ce,Re,J),te.equals(k)===!1&&(e.clearColor(le,ce,Re,J),te.copy(k))},reset:function(){A=!1,Q=null,te.set(-1,0,0,0)}}}function i(){let A=!1,k=!1,Q=null,te=null,le=null;return{setReversed:function(ce){if(k!==ce){const Re=n.get("EXT_clip_control");ce?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),k=ce;const J=le;le=null,this.setClear(J)}},getReversed:function(){return k},setTest:function(ce){ce?he(e.DEPTH_TEST):Ie(e.DEPTH_TEST)},setMask:function(ce){Q!==ce&&!A&&(e.depthMask(ce),Q=ce)},setFunc:function(ce){if(k&&(ce=Yl[ce]),te!==ce){switch(ce){case Ll:e.depthFunc(e.NEVER);break;case Pl:e.depthFunc(e.ALWAYS);break;case Cl:e.depthFunc(e.LESS);break;case ja:e.depthFunc(e.LEQUAL);break;case wl:e.depthFunc(e.EQUAL);break;case bl:e.depthFunc(e.GEQUAL);break;case Rl:e.depthFunc(e.GREATER);break;case Al:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}te=ce}},setLocked:function(ce){A=ce},setClear:function(ce){le!==ce&&(le=ce,k&&(ce=1-ce),e.clearDepth(ce))},reset:function(){A=!1,Q=null,te=null,le=null,k=!1}}}function a(){let A=!1,k=null,Q=null,te=null,le=null,ce=null,Re=null,J=null,De=null;return{setTest:function(Me){A||(Me?he(e.STENCIL_TEST):Ie(e.STENCIL_TEST))},setMask:function(Me){k!==Me&&!A&&(e.stencilMask(Me),k=Me)},setFunc:function(Me,fe,Ue){(Q!==Me||te!==fe||le!==Ue)&&(e.stencilFunc(Me,fe,Ue),Q=Me,te=fe,le=Ue)},setOp:function(Me,fe,Ue){(ce!==Me||Re!==fe||J!==Ue)&&(e.stencilOp(Me,fe,Ue),ce=Me,Re=fe,J=Ue)},setLocked:function(Me){A=Me},setClear:function(Me){De!==Me&&(e.clearStencil(Me),De=Me)},reset:function(){A=!1,k=null,Q=null,te=null,le=null,ce=null,Re=null,J=null,De=null}}}const r=new t,o=new i,u=new a;let h={};const g=new WeakMap;let m={},x={},f={},v=new WeakMap,E=[],P=null,l=!1,c=null,T=null,D=null,b=null,C=null,_=null,s=null,S=new Je(0,0,0),O=0,R=!1,U=null,H=null,y=null,G=null,q=null;const Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Z=0;const $=e.getParameter(e.VERSION);$.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec($)[1]),V=Z>=1):$.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),V=Z>=2);let ee=null,_e={};const Ee=e.getParameter(e.SCISSOR_BOX),He=e.getParameter(e.VIEWPORT),X=new _t().fromArray(Ee),ue=new _t().fromArray(He);function me(A,k,Q,te){const le=new Uint8Array(4),ce=e.createTexture();e.bindTexture(A,ce),e.texParameteri(A,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(A,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Re=0;Re<Q;Re++)A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY?e.texImage3D(k,0,e.RGBA,1,1,te,0,e.RGBA,e.UNSIGNED_BYTE,le):e.texImage2D(k+Re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,le);return ce}const be={};be[e.TEXTURE_2D]=me(e.TEXTURE_2D,e.TEXTURE_2D,1),be[e.TEXTURE_CUBE_MAP]=me(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[e.TEXTURE_2D_ARRAY]=me(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),be[e.TEXTURE_3D]=me(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),u.setClear(0),he(e.DEPTH_TEST),o.setFunc(ja),Ye(!1),Dt(er),he(e.CULL_FACE),tt(Mn);function he(A){m[A]!==!0&&(e.enable(A),m[A]=!0)}function Ie(A){m[A]!==!1&&(e.disable(A),m[A]=!1)}function vt(A,k){return A===e.FRAMEBUFFER?f[e.DRAW_FRAMEBUFFER]===k&&f[e.READ_FRAMEBUFFER]===k?!1:(e.bindFramebuffer(e.FRAMEBUFFER,k),f[e.DRAW_FRAMEBUFFER]=k,f[e.READ_FRAMEBUFFER]=k,!0):f[A]===k?!1:(e.bindFramebuffer(A,k),f[A]=k,!0)}function Pe(A){return A===e.FRAMEBUFFER&&(A=e.DRAW_FRAMEBUFFER),f[A]||null}function qe(A,k){let Q=E,te=!1;if(A){Q=v.get(k),Q===void 0&&(Q=[],v.set(k,Q));const le=A.textures;if(Q.length!==le.length||Q[0]!==e.COLOR_ATTACHMENT0){for(let ce=0,Re=le.length;ce<Re;ce++)Q[ce]=e.COLOR_ATTACHMENT0+ce;Q.length=le.length,te=!0}}else Q[0]!==e.BACK&&(Q[0]=e.BACK,te=!0);te&&e.drawBuffers(Q)}function Ke(A){return P!==A?(e.useProgram(A),P=A,!0):!1}const Fe={[Gn]:e.FUNC_ADD,[qs]:e.FUNC_SUBTRACT,[Xs]:e.FUNC_REVERSE_SUBTRACT};Fe[Zl]=e.MIN,Fe[jl]=e.MAX;const dt={[sl]:e.ZERO,[ol]:e.ONE,[rl]:e.SRC_COLOR,[al]:e.SRC_ALPHA,[il]:e.SRC_ALPHA_SATURATE,[nl]:e.DST_COLOR,[tl]:e.DST_ALPHA,[el]:e.ONE_MINUS_SRC_COLOR,[Js]:e.ONE_MINUS_SRC_ALPHA,[Qs]:e.ONE_MINUS_DST_COLOR,[js]:e.ONE_MINUS_DST_ALPHA,[Zs]:e.CONSTANT_COLOR,[Ys]:e.ONE_MINUS_CONSTANT_COLOR,[Ks]:e.CONSTANT_ALPHA,[$s]:e.ONE_MINUS_CONSTANT_ALPHA};function tt(A,k,Q,te,le,ce,Re,J,De,Me){if(A===Mn){l===!0&&(Ie(e.BLEND),l=!1);return}if(l===!1&&(he(e.BLEND),l=!0),A!==Ul){if(A!==c||Me!==R){if((T!==Gn||C!==Gn)&&(e.blendEquation(e.FUNC_ADD),T=Gn,C=Gn),Me)switch(A){case _i:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ir:e.blendFunc(e.ONE,e.ONE);break;case nr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case tr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Qe("WebGLState: Invalid blending: ",A);break}else switch(A){case _i:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ir:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case nr:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tr:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",A);break}D=null,b=null,_=null,s=null,S.set(0,0,0),O=0,c=A,R=Me}return}le=le||k,ce=ce||Q,Re=Re||te,(k!==T||le!==C)&&(e.blendEquationSeparate(Fe[k],Fe[le]),T=k,C=le),(Q!==D||te!==b||ce!==_||Re!==s)&&(e.blendFuncSeparate(dt[Q],dt[te],dt[ce],dt[Re]),D=Q,b=te,_=ce,s=Re),(J.equals(S)===!1||De!==O)&&(e.blendColor(J.r,J.g,J.b,De),S.copy(J),O=De),c=A,R=!1}function Rt(A,k){A.side===It?Ie(e.CULL_FACE):he(e.CULL_FACE);let Q=A.side===xt;k&&(Q=!Q),Ye(Q),A.blending===_i&&A.transparent===!1?tt(Mn):tt(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),o.setFunc(A.depthFunc),o.setTest(A.depthTest),o.setMask(A.depthWrite),r.setMask(A.colorWrite);const te=A.stencilWrite;u.setTest(te),te&&(u.setMask(A.stencilWriteMask),u.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),u.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Mt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):Ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(A){U!==A&&(A?e.frontFace(e.CW):e.frontFace(e.CCW),U=A)}function Dt(A){A!==yl?(he(e.CULL_FACE),A!==H&&(A===er?e.cullFace(e.BACK):A===Dl?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ie(e.CULL_FACE),H=A}function ut(A){A!==y&&(V&&e.lineWidth(A),y=A)}function Mt(A,k,Q){A?(he(e.POLYGON_OFFSET_FILL),(G!==k||q!==Q)&&(G=k,q=Q,o.getReversed()&&(k=-k,Q=-Q),e.polygonOffset(k,Q))):Ie(e.POLYGON_OFFSET_FILL)}function bt(A){A?he(e.SCISSOR_TEST):Ie(e.SCISSOR_TEST)}function wt(A){A===void 0&&(A=e.TEXTURE0+Y-1),ee!==A&&(e.activeTexture(A),ee=A)}function L(A,k,Q){Q===void 0&&(ee===null?Q=e.TEXTURE0+Y-1:Q=ee);let te=_e[Q];te===void 0&&(te={type:void 0,texture:void 0},_e[Q]=te),(te.type!==A||te.texture!==k)&&(ee!==Q&&(e.activeTexture(Q),ee=Q),e.bindTexture(A,k||be[A]),te.type=A,te.texture=k)}function Ct(){const A=_e[ee];A!==void 0&&A.type!==void 0&&(e.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Ze(){try{e.compressedTexImage2D(...arguments)}catch(A){Qe("WebGLState:",A)}}function je(){try{e.compressedTexImage3D(...arguments)}catch(A){Qe("WebGLState:",A)}}function ae(){try{e.texSubImage2D(...arguments)}catch(A){Qe("WebGLState:",A)}}function ot(){try{e.texSubImage3D(...arguments)}catch(A){Qe("WebGLState:",A)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(A){Qe("WebGLState:",A)}}function Le(){try{e.compressedTexSubImage3D(...arguments)}catch(A){Qe("WebGLState:",A)}}function M(){try{e.texStorage2D(...arguments)}catch(A){Qe("WebGLState:",A)}}function d(){try{e.texStorage3D(...arguments)}catch(A){Qe("WebGLState:",A)}}function N(){try{e.texImage2D(...arguments)}catch(A){Qe("WebGLState:",A)}}function j(){try{e.texImage3D(...arguments)}catch(A){Qe("WebGLState:",A)}}function K(A){return x[A]!==void 0?x[A]:e.getParameter(A)}function ne(A,k){x[A]!==k&&(e.pixelStorei(A,k),x[A]=k)}function re(A){X.equals(A)===!1&&(e.scissor(A.x,A.y,A.z,A.w),X.copy(A))}function W(A){ue.equals(A)===!1&&(e.viewport(A.x,A.y,A.z,A.w),ue.copy(A))}function z(A,k){let Q=g.get(k);Q===void 0&&(Q=new WeakMap,g.set(k,Q));let te=Q.get(A);te===void 0&&(te=e.getUniformBlockIndex(k,A.name),e.uniformBlockBinding(k,te,te),Q.set(A,te))}function ie(A,k,Q){const le=g.get(k).get(A);h[le]!==Q&&(e.bindBufferBase(e.UNIFORM_BUFFER,le,Q),h[le]=Q)}function ge(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),m={},x={},ee=null,_e={},f={},h={},v=new WeakMap,E=[],P=null,l=!1,c=null,T=null,D=null,b=null,C=null,_=null,s=null,S=new Je(0,0,0),O=0,R=!1,U=null,H=null,y=null,G=null,q=null,X.set(0,0,e.canvas.width,e.canvas.height),ue.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),u.reset()}return{buffers:{color:r,depth:o,stencil:u},enable:he,disable:Ie,bindFramebuffer:vt,getBoundFramebuffer:Pe,drawBuffers:qe,useProgram:Ke,setBlending:tt,setMaterial:Rt,setFlipSided:Ye,setCullFace:Dt,setLineWidth:ut,setPolygonOffset:Mt,setScissorTest:bt,activeTexture:wt,bindTexture:L,unbindTexture:Ct,compressedTexImage2D:Ze,compressedTexImage3D:je,texImage2D:N,texImage3D:j,pixelStorei:ne,getParameter:K,updateUBOMapping:z,uniformBlockBinding:ie,texStorage2D:M,texStorage3D:d,texSubImage2D:ae,texSubImage3D:ot,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Le,scissor:re,viewport:W,reset:ge}}function Kp(e,n,t,i,a,r,o){const u=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Et,m=new WeakMap,x=new Set;let f;const v=new WeakMap,E=new Set,P=new FinalizationRegistry(M=>E.delete(M));let l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(M,d){return l?new OffscreenCanvas(M,d):Wl("canvas")}function T(M,d,N){let j=1;const K=Le(M);if((K.width>N||K.height>N)&&(j=N/Math.max(K.width,K.height)),j<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const ne=Math.floor(j*K.width),re=Math.floor(j*K.height);f===void 0&&(f=c(ne,re));const W=d?c(ne,re):f;return W.width=ne,W.height=re,W.getContext("2d").drawImage(M,0,0,ne,re),ke("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ne+"x"+re+")."),W}else return"data"in M&&ke("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),M;return M}function D(M){return M.type===Ft&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function b(M){e.generateMipmap(M)}function C(M){return M.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?e.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(M,d,N,j,K,ne=!1){if(M!==null){if(e[M]!==void 0)return e[M];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let re;j&&(re=n.get("EXT_texture_norm16"),re||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=d;if(d===e.RED&&(N===e.FLOAT&&(W=e.R32F),N===e.HALF_FLOAT&&(W=e.R16F),N===e.UNSIGNED_BYTE&&(W=e.R8),N===e.UNSIGNED_SHORT&&re&&(W=re.R16_EXT),N===e.SHORT&&re&&(W=re.R16_SNORM_EXT)),d===e.RED_INTEGER&&(N===e.UNSIGNED_BYTE&&(W=e.R8UI),N===e.UNSIGNED_SHORT&&(W=e.R16UI),N===e.UNSIGNED_INT&&(W=e.R32UI),N===e.BYTE&&(W=e.R8I),N===e.SHORT&&(W=e.R16I),N===e.INT&&(W=e.R32I)),d===e.RG&&(N===e.FLOAT&&(W=e.RG32F),N===e.HALF_FLOAT&&(W=e.RG16F),N===e.UNSIGNED_BYTE&&(W=e.RG8),N===e.UNSIGNED_SHORT&&re&&(W=re.RG16_EXT),N===e.SHORT&&re&&(W=re.RG16_SNORM_EXT)),d===e.RG_INTEGER&&(N===e.UNSIGNED_BYTE&&(W=e.RG8UI),N===e.UNSIGNED_SHORT&&(W=e.RG16UI),N===e.UNSIGNED_INT&&(W=e.RG32UI),N===e.BYTE&&(W=e.RG8I),N===e.SHORT&&(W=e.RG16I),N===e.INT&&(W=e.RG32I)),d===e.RGB_INTEGER&&(N===e.UNSIGNED_BYTE&&(W=e.RGB8UI),N===e.UNSIGNED_SHORT&&(W=e.RGB16UI),N===e.UNSIGNED_INT&&(W=e.RGB32UI),N===e.BYTE&&(W=e.RGB8I),N===e.SHORT&&(W=e.RGB16I),N===e.INT&&(W=e.RGB32I)),d===e.RGBA_INTEGER&&(N===e.UNSIGNED_BYTE&&(W=e.RGBA8UI),N===e.UNSIGNED_SHORT&&(W=e.RGBA16UI),N===e.UNSIGNED_INT&&(W=e.RGBA32UI),N===e.BYTE&&(W=e.RGBA8I),N===e.SHORT&&(W=e.RGBA16I),N===e.INT&&(W=e.RGBA32I)),d===e.RGB&&(N===e.UNSIGNED_SHORT&&re&&(W=re.RGB16_EXT),N===e.SHORT&&re&&(W=re.RGB16_SNORM_EXT),N===e.UNSIGNED_INT_5_9_9_9_REV&&(W=e.RGB9_E5),N===e.UNSIGNED_INT_10F_11F_11F_REV&&(W=e.R11F_G11F_B10F)),d===e.RGBA){const z=ne?Wo:et.getTransfer(K);N===e.FLOAT&&(W=e.RGBA32F),N===e.HALF_FLOAT&&(W=e.RGBA16F),N===e.UNSIGNED_BYTE&&(W=z===Xe?e.SRGB8_ALPHA8:e.RGBA8),N===e.UNSIGNED_SHORT&&re&&(W=re.RGBA16_EXT),N===e.SHORT&&re&&(W=re.RGBA16_SNORM_EXT),N===e.UNSIGNED_SHORT_4_4_4_4&&(W=e.RGBA4),N===e.UNSIGNED_SHORT_5_5_5_1&&(W=e.RGB5_A1)}return(W===e.R16F||W===e.R32F||W===e.RG16F||W===e.RG32F||W===e.RGBA16F||W===e.RGBA32F)&&n.get("EXT_color_buffer_float"),W}function s(M,d){let N;return M?d===null||d===rn||d===Dn?N=e.DEPTH24_STENCIL8:d===Ft?N=e.DEPTH32F_STENCIL8:d===Jn&&(N=e.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):d===null||d===rn||d===Dn?N=e.DEPTH_COMPONENT24:d===Ft?N=e.DEPTH_COMPONENT32F:d===Jn&&(N=e.DEPTH_COMPONENT16),N}function S(M,d){return D(M)===!0||M.isFramebufferTexture&&M.minFilter!==Tt&&M.minFilter!==Lt?Math.log2(Math.max(d.width,d.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?d.mipmaps.length:1}function O(M){const d=new WeakRef(M);i.get(M).__ref=d,E.add(d),P.register(M,d,d)}function R(M){const d=i.get(M).__ref;d!==void 0&&(E.delete(d),P.unregister(d))}function U(M){y(M.target)}function H(M){G(M.target)}function y(M){M.removeEventListener("dispose",U),R(M),Y(M),M.isVideoTexture&&m.delete(M),M.isHTMLTexture&&x.delete(M)}function G(M){M.removeEventListener("dispose",H),R(M),Z(M)}function q(){for(const M of E){const d=M.deref();d!==void 0&&(d.isRenderTarget===!0?G(d):y(d))}E.clear(),x.clear()}function Y(M){const d=i.get(M);if(d.__webglInit===void 0)return;const N=M.source,j=v.get(N);if(j){const K=j[d.__cacheKey];K.usedTimes--,K.usedTimes===0&&V(M),Object.keys(j).length===0&&v.delete(N)}i.remove(M)}function V(M){const d=i.get(M);e.deleteTexture(d.__webglTexture);const N=M.source,j=v.get(N);delete j[d.__cacheKey],o.memory.textures--}function Z(M){const d=i.get(M);d.__depthDisposeCallback&&d.__depthDisposeCallback();const N=M.depthTexture;if(N&&N.renderTarget===M&&y(N),M.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(d.__webglFramebuffer[K]))for(let ne=0;ne<d.__webglFramebuffer[K].length;ne++)e.deleteFramebuffer(d.__webglFramebuffer[K][ne]);else e.deleteFramebuffer(d.__webglFramebuffer[K]);d.__webglDepthbuffer&&e.deleteRenderbuffer(d.__webglDepthbuffer[K])}else{if(Array.isArray(d.__webglFramebuffer))for(let K=0;K<d.__webglFramebuffer.length;K++)e.deleteFramebuffer(d.__webglFramebuffer[K]);else e.deleteFramebuffer(d.__webglFramebuffer);if(d.__webglDepthbuffer&&e.deleteRenderbuffer(d.__webglDepthbuffer),d.__webglMultisampledFramebuffer&&e.deleteFramebuffer(d.__webglMultisampledFramebuffer),d.__webglColorRenderbuffer)for(let K=0;K<d.__webglColorRenderbuffer.length;K++)d.__webglColorRenderbuffer[K]&&e.deleteRenderbuffer(d.__webglColorRenderbuffer[K]);d.__webglDepthRenderbuffer&&e.deleteRenderbuffer(d.__webglDepthRenderbuffer)}const j=M.textures;for(let K=0,ne=j.length;K<ne;K++){const re=i.get(j[K]);re.__webglTexture&&(e.deleteTexture(re.__webglTexture),o.memory.textures--),i.remove(j[K])}i.remove(M)}let $=0;function ee(){$=0}function _e(){return $}function Ee(M){$=M}function He(){const M=$;return M>=a.maxTextures&&ke("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+a.maxTextures),$+=1,M}function X(M){const d=[];return d.push(M.wrapS),d.push(M.wrapT),d.push(M.wrapR||0),d.push(M.magFilter),d.push(M.minFilter),d.push(M.anisotropy),d.push(M.internalFormat),d.push(M.format),d.push(M.type),d.push(M.generateMipmaps),d.push(M.mipmapsAutoUpdate),d.push(M.premultiplyAlpha),d.push(M.flipY),d.push(M.unpackAlignment),d.push(M.colorSpace),d.join()}function ue(M,d){const N=i.get(M);if(M.isVideoTexture&&ot(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&N.__version!==M.version){const j=M.image;if(j===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(N,M,d);return}}else M.isExternalTexture&&(N.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,N.__webglTexture,e.TEXTURE0+d)}function me(M,d){const N=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){tt(N,M,d);return}else M.isExternalTexture&&(N.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,N.__webglTexture,e.TEXTURE0+d)}function be(M,d){const N=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){tt(N,M,d);return}t.bindTexture(e.TEXTURE_3D,N.__webglTexture,e.TEXTURE0+d)}function he(M,d){const N=i.get(M);if(M.version>0&&N.__version!==M.version){Rt(N,M,d);return}t.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+d)}const Ie={[cl]:e.REPEAT,[sa]:e.CLAMP_TO_EDGE,[ll]:e.MIRRORED_REPEAT},vt={[Tt]:e.NEAREST,[Gi]:e.NEAREST_MIPMAP_NEAREST,[Qa]:e.NEAREST_MIPMAP_LINEAR,[Lt]:e.LINEAR,[fl]:e.LINEAR_MIPMAP_NEAREST,[jn]:e.LINEAR_MIPMAP_LINEAR},Pe={[ml]:e.NEVER,[Po]:e.ALWAYS,[hl]:e.LESS,[Ca]:e.LEQUAL,[pl]:e.EQUAL,[Co]:e.GEQUAL,[ul]:e.GREATER,[dl]:e.NOTEQUAL};function qe(M,d){let N=d.magFilter,j=d.minFilter;if(d.type===Ft&&d.format!==yn&&d.format!==Jt&&n.has("OES_texture_float_linear")===!1&&((N!==Tt||j!==Tt&&j!==Gi)&&Do("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=Tt,j=j!==Tt&&j!==Lt&&d.mipmaps.length>0?Gi:Tt),e.texParameteri(M,e.TEXTURE_WRAP_S,Ie[d.wrapS]),e.texParameteri(M,e.TEXTURE_WRAP_T,Ie[d.wrapT]),(M===e.TEXTURE_3D||M===e.TEXTURE_2D_ARRAY)&&e.texParameteri(M,e.TEXTURE_WRAP_R,Ie[d.wrapR]),e.texParameteri(M,e.TEXTURE_MAG_FILTER,vt[N]),e.texParameteri(M,e.TEXTURE_MIN_FILTER,vt[j]),d.compareFunction&&(e.texParameteri(M,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(M,e.TEXTURE_COMPARE_FUNC,Pe[d.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(d.magFilter===Tt||d.minFilter!==Qa&&d.minFilter!==jn||d.type===Ft&&n.has("OES_texture_float_linear")===!1)return;if(d.anisotropy>1||i.get(d).__currentAnisotropy){const K=n.get("EXT_texture_filter_anisotropic");e.texParameterf(M,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(d.anisotropy,a.getMaxAnisotropy())),i.get(d).__currentAnisotropy=d.anisotropy}}}function Ke(M,d){let N=!1;M.__webglInit===void 0&&(M.__webglInit=!0,d.addEventListener("dispose",U),O(d));const j=d.source;let K=v.get(j);K===void 0&&(K={},v.set(j,K));const ne=X(d);if(ne!==M.__cacheKey){K[ne]===void 0&&(K[ne]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,N=!0),K[ne].usedTimes++;const re=K[M.__cacheKey];re!==void 0&&(K[M.__cacheKey].usedTimes--,re.usedTimes===0&&V(d)),M.__cacheKey=ne,M.__webglTexture=K[ne].texture}return N}function Fe(M,d,N){return Math.floor(Math.floor(M/N)/d)}function dt(M,d,N,j){const ne=M.updateRanges;if(ne.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,d.width,d.height,N,j,d.data);else{ne.sort((ge,A)=>ge.start-A.start);let re=0;for(let ge=1;ge<ne.length;ge++){const A=ne[re],k=ne[ge],Q=A.start+A.count,te=Fe(k.start,d.width,4),le=Fe(A.start,d.width,4);k.start<=Q+1&&te===le&&Fe(k.start+k.count-1,d.width,4)===te?A.count=Math.max(A.count,k.start+k.count-A.start):(++re,ne[re]=k)}ne.length=re+1;const W=t.getParameter(e.UNPACK_ROW_LENGTH),z=t.getParameter(e.UNPACK_SKIP_PIXELS),ie=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,d.width);for(let ge=0,A=ne.length;ge<A;ge++){const k=ne[ge],Q=Math.floor(k.start/4),te=Math.ceil(k.count/4),le=Q%d.width,ce=Math.floor(Q/d.width),Re=te,J=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,le),t.pixelStorei(e.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(e.TEXTURE_2D,0,le,ce,Re,J,N,j,d.data)}M.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,W),t.pixelStorei(e.UNPACK_SKIP_PIXELS,z),t.pixelStorei(e.UNPACK_SKIP_ROWS,ie)}}function tt(M,d,N){let j=e.TEXTURE_2D;(d.isDataArrayTexture||d.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),d.isData3DTexture&&(j=e.TEXTURE_3D);const K=Ke(M,d),ne=d.source;t.bindTexture(j,M.__webglTexture,e.TEXTURE0+N);const re=i.get(ne);if(ne.version!==re.__version||K===!0){if(t.activeTexture(e.TEXTURE0+N),(typeof ImageBitmap<"u"&&d.image instanceof ImageBitmap)===!1){const J=et.getPrimaries(et.workingColorSpace),De=d.colorSpace===_n?null:et.getPrimaries(d.colorSpace),Me=d.colorSpace===_n||J===De?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,d.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(e.UNPACK_ALIGNMENT,d.unpackAlignment);let z=T(d.image,!1,a.maxTextureSize);z=Ae(d,z);const ie=r.convert(d.format,d.colorSpace),ge=r.convert(d.type);let A=_(d.internalFormat,ie,ge,d.normalized,d.colorSpace,d.isVideoTexture);qe(j,d);let k;const Q=d.mipmaps,te=d.isVideoTexture!==!0,le=re.__version===void 0||K===!0,ce=ne.dataReady,Re=S(d,z);if(d.isDepthTexture)A=s(d.format===Jt,d.type),le&&(te?t.texStorage2D(e.TEXTURE_2D,1,A,z.width,z.height):t.texImage2D(e.TEXTURE_2D,0,A,z.width,z.height,0,ie,ge,null));else if(d.isDataTexture)if(Q.length>0){te&&le&&t.texStorage2D(e.TEXTURE_2D,Re,A,Q[0].width,Q[0].height);for(let J=0,De=Q.length;J<De;J++)k=Q[J],te?ce&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,k.width,k.height,ie,ge,k.data):t.texImage2D(e.TEXTURE_2D,J,A,k.width,k.height,0,ie,ge,k.data);d.generateMipmaps=!1}else te?(le&&t.texStorage2D(e.TEXTURE_2D,Re,A,z.width,z.height),ce&&dt(d,z,ie,ge)):t.texImage2D(e.TEXTURE_2D,0,A,z.width,z.height,0,ie,ge,z.data);else if(d.isCompressedTexture)if(d.isCompressedArrayTexture){te&&le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Re,A,Q[0].width,Q[0].height,z.depth);for(let J=0,De=Q.length;J<De;J++)if(k=Q[J],d.format!==$t)if(ie!==null)if(te){if(ce)if(d.layerUpdates.size>0){const Me=Ir(k.width,k.height,d.format,d.type);for(const fe of d.layerUpdates){const Ue=k.data.subarray(fe*Me/k.data.BYTES_PER_ELEMENT,(fe+1)*Me/k.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,fe,k.width,k.height,1,ie,Ue)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,k.width,k.height,z.depth,ie,k.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,A,k.width,k.height,z.depth,0,k.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?ce&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,k.width,k.height,z.depth,ie,ge,k.data):t.texImage3D(e.TEXTURE_2D_ARRAY,J,A,k.width,k.height,z.depth,0,ie,ge,k.data);d.layerUpdates.size>0&&d.clearLayerUpdates()}else{te&&le&&t.texStorage2D(e.TEXTURE_2D,Re,A,Q[0].width,Q[0].height);for(let J=0,De=Q.length;J<De;J++)k=Q[J],d.format!==$t?ie!==null?te?ce&&t.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,k.width,k.height,ie,k.data):t.compressedTexImage2D(e.TEXTURE_2D,J,A,k.width,k.height,0,k.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?ce&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,k.width,k.height,ie,ge,k.data):t.texImage2D(e.TEXTURE_2D,J,A,k.width,k.height,0,ie,ge,k.data)}else if(d.isDataArrayTexture)if(te){if(le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Re,A,z.width,z.height,z.depth),ce)if(d.layerUpdates.size>0){const J=Ir(z.width,z.height,d.format,d.type);for(const De of d.layerUpdates){const Me=z.data.subarray(De*J/z.data.BYTES_PER_ELEMENT,(De+1)*J/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,De,z.width,z.height,1,ie,ge,Me)}d.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,ie,ge,z.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,A,z.width,z.height,z.depth,0,ie,ge,z.data);else if(d.isData3DTexture)te?(le&&t.texStorage3D(e.TEXTURE_3D,Re,A,z.width,z.height,z.depth),ce&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,ie,ge,z.data)):t.texImage3D(e.TEXTURE_3D,0,A,z.width,z.height,z.depth,0,ie,ge,z.data);else if(d.isFramebufferTexture){if(le)if(te)t.texStorage2D(e.TEXTURE_2D,Re,A,z.width,z.height);else{let J=z.width,De=z.height;for(let Me=0;Me<Re;Me++)t.texImage2D(e.TEXTURE_2D,Me,A,J,De,0,ie,ge,null),J>>=1,De>>=1}}else if(d.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){const J=e.canvas;if(J.getAttribute("content")!=="drawable"&&J.setAttribute("content","drawable"),z.hasAttribute("drawable")||z.setAttribute("drawable",""),z.parentNode!==J){J.appendChild(z),x.add(d),J.onpaint=Ue=>{const at=Ue.changedElements;for(const Ut of x)at.includes(Ut.image)&&(Ut.needsUpdate=!0)},J.requestPaint();return}let De;try{De=J.getElementImageDefaultSize(z)}catch(Ue){if(Ue.name!=="InvalidStateError")throw Ue;J.requestPaint();return}const Me=Math.ceil(De.width),fe=Math.ceil(De.height);if(Me===0||fe===0)return;(le||M.__width!==Me||M.__height!==fe)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Me,fe,0,e.RGBA,e.UNSIGNED_BYTE,null),M.__width=Me,M.__height=fe),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,z,{width:Me,height:fe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Q.length>0){if(te&&le){const J=Le(Q[0]);t.texStorage2D(e.TEXTURE_2D,Re,A,J.width,J.height)}for(let J=0,De=Q.length;J<De;J++)k=Q[J],te?ce&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,ie,ge,k):t.texImage2D(e.TEXTURE_2D,J,A,ie,ge,k);d.generateMipmaps=!1}else if(te){if(le){const J=Le(z);t.texStorage2D(e.TEXTURE_2D,Re,A,J.width,J.height)}ce&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,ge,z)}else t.texImage2D(e.TEXTURE_2D,0,A,ie,ge,z);D(d)&&d.mipmapsAutoUpdate===!0&&b(j),re.__version=ne.version,d.onUpdate&&d.onUpdate(d)}M.__version=d.version}function Rt(M,d,N){if(d.image.length!==6)return;const j=Ke(M,d),K=d.source;t.bindTexture(e.TEXTURE_CUBE_MAP,M.__webglTexture,e.TEXTURE0+N);const ne=i.get(K);if(K.version!==ne.__version||j===!0){t.activeTexture(e.TEXTURE0+N);const re=et.getPrimaries(et.workingColorSpace),W=d.colorSpace===_n?null:et.getPrimaries(d.colorSpace),z=d.colorSpace===_n||re===W?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,d.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,d.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);const ie=d.isCompressedTexture||d.image[0].isCompressedTexture,ge=d.image[0]&&d.image[0].isDataTexture,A=[];for(let fe=0;fe<6;fe++)!ie&&!ge?A[fe]=T(d.image[fe],!0,a.maxCubemapSize):A[fe]=ge?d.image[fe].image:d.image[fe],A[fe]=Ae(d,A[fe]);const k=A[0],Q=r.convert(d.format,d.colorSpace),te=r.convert(d.type);let le=_(d.internalFormat,Q,te,d.normalized,d.colorSpace);const ce=d.isVideoTexture!==!0,Re=ne.__version===void 0||j===!0,J=K.dataReady;let De=S(d,k);qe(e.TEXTURE_CUBE_MAP,d);let Me;if(d.isDepthTexture){if(le=s(d.format===Jt,d.type),Re)if(ce)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,le,k.width,k.height);else for(let fe=0;fe<6;fe++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,k.width,k.height,0,Q,te,null)}else if(ie){ce&&Re&&t.texStorage2D(e.TEXTURE_CUBE_MAP,De,le,k.width,k.height);for(let fe=0;fe<6;fe++){Me=A[fe].mipmaps;for(let Ue=0;Ue<Me.length;Ue++){const at=Me[Ue];d.format!==$t?Q!==null?ce?J&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue,0,0,at.width,at.height,Q,at.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue,le,at.width,at.height,0,at.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue,0,0,at.width,at.height,Q,te,at.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue,le,at.width,at.height,0,Q,te,at.data)}}}else{if(Me=d.mipmaps,ce&&Re){Me.length>0&&De++;const fe=Le(A[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,De,le,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ge){ce?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,A[fe].width,A[fe].height,Q,te,A[fe].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,A[fe].width,A[fe].height,0,Q,te,A[fe].data);for(let Ue=0;Ue<Me.length;Ue++){const Ut=Me[Ue].image[fe].image;ce?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue+1,0,0,Ut.width,Ut.height,Q,te,Ut.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue+1,le,Ut.width,Ut.height,0,Q,te,Ut.data)}}else{ce?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Q,te,A[fe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,Q,te,A[fe]);for(let Ue=0;Ue<Me.length;Ue++){const at=Me[Ue];ce?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue+1,0,0,Q,te,at.image[fe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ue+1,le,Q,te,at.image[fe])}}}D(d)&&d.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),ne.__version=K.version,d.onUpdate&&d.onUpdate(d)}M.__version=d.version}function Ye(M,d,N,j,K,ne){const re=r.convert(N.format,N.colorSpace),W=r.convert(N.type),z=_(N.internalFormat,re,W,N.normalized,N.colorSpace),ie=i.get(d),ge=i.get(N);if(ge.__renderTarget=d,!ie.__hasExternalTextures){const A=Math.max(1,d.width>>ne),k=Math.max(1,d.height>>ne);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?t.texImage3D(K,ne,z,A,k,d.depth,0,re,W,null):t.texImage2D(K,ne,z,A,k,0,re,W,null)}t.bindFramebuffer(e.FRAMEBUFFER,M),ae(d)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,K,ge.__webglTexture,0,je(d)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,K,ge.__webglTexture,ne),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Dt(M,d,N){if(e.bindRenderbuffer(e.RENDERBUFFER,M),d.depthBuffer){const j=d.depthTexture,K=j&&j.isDepthTexture?j.type:null,ne=s(d.stencilBuffer,K),re=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ae(d)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,je(d),ne,d.width,d.height):N?e.renderbufferStorageMultisample(e.RENDERBUFFER,je(d),ne,d.width,d.height):e.renderbufferStorage(e.RENDERBUFFER,ne,d.width,d.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,M)}else{const j=d.textures;for(let K=0;K<j.length;K++){const ne=j[K],re=r.convert(ne.format,ne.colorSpace),W=r.convert(ne.type),z=_(ne.internalFormat,re,W,ne.normalized,ne.colorSpace);ae(d)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,je(d),z,d.width,d.height):N?e.renderbufferStorageMultisample(e.RENDERBUFFER,je(d),z,d.width,d.height):e.renderbufferStorage(e.RENDERBUFFER,z,d.width,d.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ut(M,d,N){const j=d.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,M),!(d.depthTexture&&d.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const K=i.get(d.depthTexture);K.__renderTarget=d;const ne=j?d.depthTexture.image[0]:d.depthTexture.image;(!K.__webglTexture||ne.width!==d.width||ne.height!==d.height)&&(ne.width=d.width,ne.height=d.height,d.depthTexture.needsUpdate=!0),j?he(d.depthTexture,0):ue(d.depthTexture,0);const re=K.__webglTexture,W=je(d),z=j?e.TEXTURE_CUBE_MAP_POSITIVE_X+N:e.TEXTURE_2D,ie=d.depthTexture.format===Jt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(d.depthTexture.format===yn)ae(d)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,z,re,0,W):e.framebufferTexture2D(e.FRAMEBUFFER,ie,z,re,0);else if(d.depthTexture.format===Jt)ae(d)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,z,re,0,W):e.framebufferTexture2D(e.FRAMEBUFFER,ie,z,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(M){const d=i.get(M),N=M.isWebGLCubeRenderTarget===!0;if(d.__boundDepthTexture!==M.depthTexture){const j=M.depthTexture;if(d.__depthDisposeCallback&&d.__depthDisposeCallback(),j){const K=()=>{delete d.__boundDepthTexture,delete d.__depthDisposeCallback,j.removeEventListener("dispose",K)};j.addEventListener("dispose",K),d.__depthDisposeCallback=K}d.__boundDepthTexture=j}if(M.depthTexture&&!d.__autoAllocateDepthBuffer)if(N)for(let j=0;j<6;j++)ut(d.__webglFramebuffer[j],M,j);else M.texture.mipmaps.length>0?ut(d.__webglFramebuffer[0],M,0):ut(d.__webglFramebuffer,M,0);else if(N){d.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer[j]),d.__webglDepthbuffer[j]===void 0)d.__webglDepthbuffer[j]=e.createRenderbuffer(),Dt(d.__webglDepthbuffer[j],M,!1);else{const K=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=d.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,ne)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer),d.__webglDepthbuffer===void 0)d.__webglDepthbuffer=e.createRenderbuffer(),Dt(d.__webglDepthbuffer,M,!1);else{const K=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=d.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,ne)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function bt(M,d,N){const j=i.get(M);d!==void 0&&Ye(j.__webglFramebuffer,M,M.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),N!==void 0&&Mt(M)}function wt(M){const d=M.texture,N=i.get(M),j=i.get(d);M.addEventListener("dispose",H),O(M);const K=M.textures,ne=M.isWebGLCubeRenderTarget===!0,re=K.length>1;if(re||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=d.version,o.memory.textures++),ne){N.__webglFramebuffer=[];for(let W=0;W<6;W++)if(d.mipmaps.length>0){N.__webglFramebuffer[W]=[];for(let z=0;z<d.mipmaps.length;z++)N.__webglFramebuffer[W][z]=e.createFramebuffer()}else N.__webglFramebuffer[W]=e.createFramebuffer()}else{if(d.mipmaps.length>0){N.__webglFramebuffer=[];for(let W=0;W<d.mipmaps.length;W++)N.__webglFramebuffer[W]=e.createFramebuffer()}else N.__webglFramebuffer=e.createFramebuffer();if(re)for(let W=0,z=K.length;W<z;W++){const ie=i.get(K[W]);ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture(),o.memory.textures++)}if(M.samples>0&&ae(M)===!1){N.__webglMultisampledFramebuffer=e.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let W=0;W<K.length;W++){const z=K[W];N.__webglColorRenderbuffer[W]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,N.__webglColorRenderbuffer[W]);const ie=r.convert(z.format,z.colorSpace),ge=r.convert(z.type),A=_(z.internalFormat,ie,ge,z.normalized,z.colorSpace,M.isXRRenderTarget===!0),k=je(M);e.renderbufferStorageMultisample(e.RENDERBUFFER,k,A,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+W,e.RENDERBUFFER,N.__webglColorRenderbuffer[W])}e.bindRenderbuffer(e.RENDERBUFFER,null),M.depthBuffer&&(N.__webglDepthRenderbuffer=e.createRenderbuffer(),Dt(N.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ne){t.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),qe(e.TEXTURE_CUBE_MAP,d);for(let W=0;W<6;W++)if(d.mipmaps.length>0)for(let z=0;z<d.mipmaps.length;z++)Ye(N.__webglFramebuffer[W][z],M,d,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+W,z);else Ye(N.__webglFramebuffer[W],M,d,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);D(d)?b(e.TEXTURE_CUBE_MAP):d.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,d.mipmaps.length-1),t.unbindTexture()}else if(re){for(let W=0,z=K.length;W<z;W++){const ie=K[W],ge=i.get(ie);let A=e.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(A=M.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(A,ge.__webglTexture),qe(A,ie),Ye(N.__webglFramebuffer,M,ie,e.COLOR_ATTACHMENT0+W,A,0),D(ie)&&b(A)}t.unbindTexture()}else{let W=e.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(W=M.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(W,j.__webglTexture),qe(W,d),d.mipmaps.length>0)for(let z=0;z<d.mipmaps.length;z++)Ye(N.__webglFramebuffer[z],M,d,e.COLOR_ATTACHMENT0,W,z);else Ye(N.__webglFramebuffer,M,d,e.COLOR_ATTACHMENT0,W,0);D(d)?b(W):d.mipmaps.length>0&&e.texParameteri(W,e.TEXTURE_MAX_LEVEL,d.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&Mt(M)}function L(M){const d=M.textures;for(let N=0,j=d.length;N<j;N++){const K=d[N];if(D(K)&&K.mipmapsAutoUpdate===!0){const ne=C(M),re=i.get(K).__webglTexture;t.bindTexture(ne,re),b(ne),t.unbindTexture()}}}const Ct=[];function Ze(M){if(M.samples>0){if(ae(M)===!1){const d=M.textures,N=M.width,j=M.height;let K=e.COLOR_BUFFER_BIT;const ne=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=i.get(M),W=d.length>1;if(W)for(let ie=0;ie<d.length;ie++)t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ie=0;ie<d.length;ie++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),W){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);const ge=i.get(d[ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ge,0)}e.blitFramebuffer(0,0,N,j,0,0,N,j,K,e.NEAREST),h===!0&&(Ct.length=0,Ct.push(e.COLOR_ATTACHMENT0+ie),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&Ct.push(ne),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),W)for(let ie=0;ie<d.length;ie++){t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);const ge=i.get(d[ie]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,ge,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&h){const d=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[d])}}}function je(M){return Math.min(a.maxSamples,M.samples)}function ae(M){const d=i.get(M);return M.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&d.__useRenderToTexture!==!1}function ot(M){const d=o.render.frame;m.get(M)!==d&&(m.set(M,d),M.update())}function Ae(M,d){const N=M.colorSpace,j=M.format,K=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||N!==wo&&N!==_n&&(et.getTransfer(N)===Xe?(j!==$t||K!==Wt)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",N)),d}function Le(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(g.width=M.naturalWidth||M.width,g.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(g.width=M.displayWidth,g.height=M.displayHeight):(g.width=M.width,g.height=M.height),g}this.allocateTextureUnit=He,this.resetTextureUnits=ee,this.getTextureUnits=_e,this.setTextureUnits=Ee,this.setTexture2D=ue,this.setTexture2DArray=me,this.setTexture3D=be,this.setTextureCube=he,this.rebindTextures=bt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=ae,this.dispose=q}function Yp(e,n){function t(i,a=_n){let r;const o=et.getTransfer(a);if(i===Wt)return e.UNSIGNED_BYTE;if(i===Io)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Fo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Fl)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ol)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bl)return e.BYTE;if(i===Gl)return e.SHORT;if(i===Jn)return e.UNSIGNED_SHORT;if(i===Ho)return e.INT;if(i===rn)return e.UNSIGNED_INT;if(i===Ft)return e.FLOAT;if(i===Zt)return e.HALF_FLOAT;if(i===Hl)return e.ALPHA;if(i===Vl)return e.RGB;if(i===$t)return e.RGBA;if(i===yn)return e.DEPTH_COMPONENT;if(i===Jt)return e.DEPTH_STENCIL;if(i===Vo)return e.RED;if(i===No)return e.RED_INTEGER;if(i===Pn)return e.RG;if(i===Uo)return e.RG_INTEGER;if(i===ya)return e.RGBA_INTEGER;if(i===ki||i===Wi||i===zi||i===Xi)if(o===Xe)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ki)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ki)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zi)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rr||i===or||i===sr||i===lr)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===or)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cr||i===fr||i===dr||i===ur||i===pr||i===ca||i===hr)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===cr||i===fr)return o===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dr)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ur)return r.COMPRESSED_R11_EAC;if(i===pr)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ca)return r.COMPRESSED_RG11_EAC;if(i===hr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mr||i===_r||i===gr||i===vr||i===Sr||i===xr||i===Er||i===Mr||i===Tr||i===Ar||i===Rr||i===br||i===wr||i===Cr)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mr)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_r)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gr)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vr)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sr)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xr)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Er)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mr)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tr)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ar)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rr)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===br)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wr)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cr)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pr||i===Lr||i===yr)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Pr)return o===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dr||i===Ur||i===fa||i===Nr)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Dr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ur)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Dn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Zp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jp=`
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

}`;class Qp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Go(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new nn({vertexShader:Zp,fragmentShader:jp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Oo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jp extends El{constructor(n,t){super();const i=this;let a=null,r=1,o=null,u="local-floor",h=1,g=null,m=null,x=null,f=null,v=null,E=null;const P=typeof XRWebGLBinding<"u",l=new Qp,c={},T=t.getContextAttributes();let D=null,b=null;const C=[],_=[],s=new Et;let S=null,O=null;const R=new Hi;R.viewport=new _t;const U=new Hi;U.viewport=new _t;const H=[R,U],y=new Ml;let G=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ue=C[X];return ue===void 0&&(ue=new Vi,C[X]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(X){let ue=C[X];return ue===void 0&&(ue=new Vi,C[X]=ue),ue.getGripSpace()},this.getHand=function(X){let ue=C[X];return ue===void 0&&(ue=new Vi,C[X]=ue),ue.getHandSpace()};function Y(X){const ue=_.indexOf(X.inputSource);if(ue===-1)return;const me=C[ue];me!==void 0&&(me.update(X.inputSource,X.frame,g||o),me.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){a.removeEventListener("select",Y),a.removeEventListener("selectstart",Y),a.removeEventListener("selectend",Y),a.removeEventListener("squeeze",Y),a.removeEventListener("squeezestart",Y),a.removeEventListener("squeezeend",Y),a.removeEventListener("end",V),a.removeEventListener("inputsourceschange",Z);for(let X=0;X<C.length;X++){const ue=_[X];ue!==null&&(_[X]=null,C[X].disconnect(ue))}G=null,q=null,l.reset();for(const X in c)delete c[X];if(n.setRenderTarget(D),v=null,f=null,x=null,a=null,b=null,He.stop(),i.isPresenting=!1,n.setPixelRatio(S),n.setSize(s.width,s.height,!1),O!==null){const X=O.camera;X.fov=O.fov,X.zoom=O.zoom,X.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){u=X,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||o},this.setReferenceSpace=function(X){g=X},this.getBaseLayer=function(){return f!==null?f:v},this.getBinding=function(){return x===null&&P&&(x=new XRWebGLBinding(a,t)),x},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(X){if(a=X,a!==null){if(D=n.getRenderTarget(),a.addEventListener("select",Y),a.addEventListener("selectstart",Y),a.addEventListener("selectend",Y),a.addEventListener("squeeze",Y),a.addEventListener("squeezestart",Y),a.addEventListener("squeezeend",Y),a.addEventListener("end",V),a.addEventListener("inputsourceschange",Z),T.xrCompatible!==!0&&await t.makeXRCompatible(),S=n.getPixelRatio(),n.getSize(s),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,be=null,he=null;T.depth&&(he=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=T.stencil?Jt:yn,be=T.stencil?Dn:rn);const Ie={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};x=this.getBinding(),f=x.createProjectionLayer(Ie),a.updateRenderState({layers:[f]}),n.setPixelRatio(1),n.setSize(f.textureWidth,f.textureHeight,!1),b=new Gt(f.textureWidth,f.textureHeight,{format:$t,type:Wt,depthTexture:new Ln(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:T.stencil,colorSpace:n.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const me={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(a,t,me),a.updateRenderState({baseLayer:v}),n.setPixelRatio(1),n.setSize(v.framebufferWidth,v.framebufferHeight,!1),b=new Gt(v.framebufferWidth,v.framebufferHeight,{format:$t,type:Wt,colorSpace:n.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(h),g=null,o=await a.requestReferenceSpace(u),He.setContext(a),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return l.getDepthTexture()};function Z(X){for(let ue=0;ue<X.removed.length;ue++){const me=X.removed[ue],be=_.indexOf(me);be>=0&&(_[be]=null,C[be].disconnect(me))}for(let ue=0;ue<X.added.length;ue++){const me=X.added[ue];let be=_.indexOf(me);if(be===-1){for(let Ie=0;Ie<C.length;Ie++)if(Ie>=_.length){_.push(me),be=Ie;break}else if(_[Ie]===null){_[Ie]=me,be=Ie;break}if(be===-1)break}const he=C[be];he&&he.connect(me)}}function $(X,ue){ue===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ue.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(a===null)return;let ue=X.near,me=X.far;l.texture!==null&&(l.depthNear>0&&(ue=l.depthNear),l.depthFar>0&&(me=l.depthFar)),y.near=U.near=R.near=ue,y.far=U.far=R.far=me,(G!==y.near||q!==y.far)&&(a.updateRenderState({depthNear:y.near,depthFar:y.far}),G=y.near,q=y.far),y.layers.mask=X.layers.mask|6,R.layers.mask=y.layers.mask&-5,U.layers.mask=y.layers.mask&-3;const be=X.parent,he=y.cameras;$(y,be);for(let Ie=0;Ie<he.length;Ie++)$(he[Ie],be);y.projectionMatrix.copy(R.projectionMatrix),y.projectionMatrixInverse.copy(R.projectionMatrixInverse),O===null&&X.isPerspectiveCamera&&(O={camera:X,fov:X.fov,zoom:X.zoom}),ee(X,y,be)};function ee(X,ue,me){me===null?X.matrix.copy(ue.matrixWorld):(X.matrix.copy(me.matrixWorld),X.matrix.invert(),X.matrix.multiply(ue.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ue.projectionMatrix),X.projectionMatrixInverse.copy(ue.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Tl*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&v===null))return h},this.setFoveation=function(X){h=X,f!==null&&(f.fixedFoveation=X),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=X)},this.hasDepthSensing=function(){return l.texture!==null},this.getDepthSensingMesh=function(){return l.getMesh(y)},this.getCameraTexture=function(X){return c[X]};let _e=null;function Ee(X,ue){if(m=ue.getViewerPose(g||o),E=ue,m!==null){const me=m.views;v!==null&&(n.setRenderTargetFramebuffer(b,v.framebuffer),n.setRenderTarget(b));let be=!1;me.length!==y.cameras.length&&(y.cameras.length=0,be=!0);for(let Pe=0;Pe<me.length;Pe++){const qe=me[Pe];let Ke=null;if(v!==null)Ke=v.getViewport(qe);else{const dt=x.getViewSubImage(f,qe);Ke=dt.viewport,Pe===0&&(n.setRenderTargetTextures(b,dt.colorTexture,dt.depthStencilTexture),n.setRenderTarget(b))}let Fe=H[Pe];Fe===void 0&&(Fe=new Hi,Fe.layers.enable(Pe),Fe.viewport=new _t,H[Pe]=Fe),Fe.matrix.fromArray(qe.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(qe.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Pe===0&&(y.matrix.copy(Fe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),be===!0&&y.cameras.push(Fe)}const he=a.enabledFeatures;if(he&&he.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&P){x=i.getBinding();const Pe=x.getDepthInformation(me[0]);Pe&&Pe.isValid&&Pe.texture&&l.init(Pe,a.renderState)}if(he&&he.includes("camera-access")&&P){n.state.unbindTexture(),x=i.getBinding();for(let Pe=0;Pe<me.length;Pe++){const qe=me[Pe].camera;if(qe){let Ke=c[qe];Ke||(Ke=new Go,c[qe]=Ke);const Fe=x.getCameraImage(qe);Ke.sourceTexture=Fe}}}}for(let me=0;me<C.length;me++){const be=_[me],he=C[me];be!==null&&he!==void 0&&he.update(be,ue,g||o)}_e&&_e(X,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),E=null}const He=new ts;He.setAnimationLoop(Ee),this.setAnimationLoop=function(X){_e=X},this.dispose=function(){}}}const eh=new At,us=new Be;us.set(-1,0,0,0,1,0,0,0,1);function th(e,n){function t(l,c){l.matrixAutoUpdate===!0&&l.updateMatrix(),c.value.copy(l.matrix)}function i(l,c){c.color.getRGB(l.fogColor.value,Bo(e)),c.isFog?(l.fogNear.value=c.near,l.fogFar.value=c.far):c.isFogExp2&&(l.fogDensity.value=c.density)}function a(l,c,T,D,b){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(l,c):c.isMeshLambertMaterial?(r(l,c),c.envMap&&(l.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(l,c),x(l,c)):c.isMeshPhongMaterial?(r(l,c),m(l,c),c.envMap&&(l.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(l,c),f(l,c),c.isMeshPhysicalMaterial&&v(l,c,b)):c.isMeshMatcapMaterial?(r(l,c),E(l,c)):c.isMeshDepthMaterial?r(l,c):c.isMeshDistanceMaterial?(r(l,c),P(l,c)):c.isMeshNormalMaterial?r(l,c):c.isLineBasicMaterial?(o(l,c),c.isLineDashedMaterial&&u(l,c)):c.isPointsMaterial?h(l,c,T,D):c.isSpriteMaterial?g(l,c):c.isShadowMaterial?(l.color.value.copy(c.color),l.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(l,c){l.opacity.value=c.opacity,c.color&&l.diffuse.value.copy(c.color),c.emissive&&l.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(l.map.value=c.map,t(c.map,l.mapTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,t(c.alphaMap,l.alphaMapTransform)),c.bumpMap&&(l.bumpMap.value=c.bumpMap,t(c.bumpMap,l.bumpMapTransform),l.bumpScale.value=c.bumpScale,c.side===xt&&(l.bumpScale.value*=-1)),c.normalMap&&(l.normalMap.value=c.normalMap,t(c.normalMap,l.normalMapTransform),l.normalScale.value.copy(c.normalScale),c.side===xt&&l.normalScale.value.negate()),c.displacementMap&&(l.displacementMap.value=c.displacementMap,t(c.displacementMap,l.displacementMapTransform),l.displacementScale.value=c.displacementScale,l.displacementBias.value=c.displacementBias),c.emissiveMap&&(l.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,l.emissiveMapTransform)),c.specularMap&&(l.specularMap.value=c.specularMap,t(c.specularMap,l.specularMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest);const T=n.get(c),D=T.envMap,b=T.envMapRotation;D&&(l.envMap.value=D,l.envMapRotation.value.setFromMatrix4(eh.makeRotationFromEuler(b)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&l.envMapRotation.value.premultiply(us),l.reflectivity.value=c.reflectivity,l.ior.value=c.ior,l.refractionRatio.value=c.refractionRatio),c.lightMap&&(l.lightMap.value=c.lightMap,l.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,l.lightMapTransform)),c.aoMap&&(l.aoMap.value=c.aoMap,l.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,l.aoMapTransform))}function o(l,c){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,c.map&&(l.map.value=c.map,t(c.map,l.mapTransform))}function u(l,c){l.dashSize.value=c.dashSize,l.totalSize.value=c.dashSize+c.gapSize,l.scale.value=c.scale}function h(l,c,T,D){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,l.size.value=c.size*T,l.scale.value=D*.5,c.map&&(l.map.value=c.map,t(c.map,l.uvTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,t(c.alphaMap,l.alphaMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest)}function g(l,c){l.diffuse.value.copy(c.color),l.opacity.value=c.opacity,l.rotation.value=c.rotation,c.map&&(l.map.value=c.map,t(c.map,l.mapTransform)),c.alphaMap&&(l.alphaMap.value=c.alphaMap,t(c.alphaMap,l.alphaMapTransform)),c.alphaTest>0&&(l.alphaTest.value=c.alphaTest)}function m(l,c){l.specular.value.copy(c.specular),l.shininess.value=Math.max(c.shininess,1e-4)}function x(l,c){c.gradientMap&&(l.gradientMap.value=c.gradientMap)}function f(l,c){l.metalness.value=c.metalness,c.metalnessMap&&(l.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,l.metalnessMapTransform)),l.roughness.value=c.roughness,c.roughnessMap&&(l.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,l.roughnessMapTransform)),c.envMap&&(l.envMapIntensity.value=c.envMapIntensity)}function v(l,c,T){l.ior.value=c.ior,c.diffuseRoughness>0&&(l.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(l.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,l.diffuseRoughnessMapTransform))),c.sheen>0&&(l.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),l.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(l.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,l.sheenColorMapTransform)),c.sheenRoughnessMap&&(l.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,l.sheenRoughnessMapTransform))),c.clearcoat>0&&(l.clearcoat.value=c.clearcoat,l.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(l.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,l.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(l.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===xt&&l.clearcoatNormalScale.value.negate())),c.dispersion>0&&(l.dispersion.value=c.dispersion),c.retroreflectivity>0&&(l.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(l.iridescence.value=c.iridescence,l.iridescenceIOR.value=c.iridescenceIOR,l.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,l.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(l.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,l.iridescenceMapTransform)),c.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),c.transmission>0&&(l.transmission.value=c.transmission,l.transmissionSamplerMap.value=T.texture,l.transmissionSamplerSize.value.set(T.width,T.height),c.transmissionMap&&(l.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,l.transmissionMapTransform)),l.thickness.value=c.thickness,c.thicknessMap&&(l.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=c.attenuationDistance,l.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(l.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(l.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=c.specularIntensity,l.specularColor.value.copy(c.specularColor),c.specularColorMap&&(l.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,l.specularColorMapTransform)),c.specularIntensityMap&&(l.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,l.specularIntensityMapTransform))}function E(l,c){c.matcap&&(l.matcap.value=c.matcap)}function P(l,c){const T=n.get(c).light;l.referencePosition.value.setFromMatrixPosition(T.matrixWorld),l.nearDistance.value=T.shadow.camera.near,l.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function nh(e,n,t,i){let a={},r={};function o(T,D){const b=D.program;i.uniformBlockBinding(T,b,a[T.id])}function u(T,D){let b=a[T.id];b===void 0&&(E(T),b=h(T),a[T.id]=b,T.addEventListener("dispose",l));const C=D.program;i.updateUBOMapping(T,C);const _=n.render.frame;r[T.id]!==_&&(g(T),r[T.id]=_)}function h(T){const D=e.createBuffer(),b=T.__size,C=T.usage;return e.bindBuffer(e.UNIFORM_BUFFER,D),e.bufferData(e.UNIFORM_BUFFER,b,C),e.bindBuffer(e.UNIFORM_BUFFER,null),D}function g(T){const D=a[T.id],b=T.uniforms,C=T.__cache;e.bindBuffer(e.UNIFORM_BUFFER,D);for(let _=0,s=b.length;_<s;_++){const S=b[_];if(Array.isArray(S))for(let O=0,R=S.length;O<R;O++)m(S[O],_,O,C);else m(S,_,0,C)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(T,D,b,C){if(f(T,D,b,C)===!0){const _=T.__offset,s=T.value;if(Array.isArray(s)){let S=0;for(let O=0;O<s.length;O++){const R=s[O],U=P(R,!0);x(R,T.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else x(s,T.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,_,T.__data)}}function x(T,D,b){typeof T=="number"||typeof T=="boolean"?D[b]=T:T.isMatrix3?(D[b]=T.elements[0],D[b+1]=T.elements[1],D[b+2]=T.elements[2],D[b+3]=0,D[b+4]=T.elements[3],D[b+5]=T.elements[4],D[b+6]=T.elements[5],D[b+7]=0,D[b+8]=T.elements[6],D[b+9]=T.elements[7],D[b+10]=T.elements[8],D[b+11]=0):ArrayBuffer.isView(T)?D.set(T.subarray(0,D.length-b),b):T.toArray(D,b)}function f(T,D,b,C){const _=T.value,s=D+"_"+b;if(Array.isArray(_)){C[s]===void 0&&(C[s]=[]);const S=C[s];let O=!1;for(let R=0;R<_.length;R++)v(_[R],S,R)===!0&&(O=!0);return O}return v(_,C,s)}function v(T,D,b){if(D[b]===void 0)return typeof T=="number"||typeof T=="boolean"?D[b]=T:ArrayBuffer.isView(T)?D[b]=T.slice():D[b]=T.clone(),!0;{const C=D[b];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return D[b]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(C.equals(T)===!1)return C.copy(T),!0}}return!1}function E(T){const D=T.uniforms;let b=0;const C=16;for(let s=0,S=D.length;s<S;s++){const O=Array.isArray(D[s])?D[s]:[D[s]];for(let R=0,U=O.length;R<U;R++){const H=O[R],y=Array.isArray(H.value)?H.value:[H.value],G=Array.isArray(D[s])||Array.isArray(H.value);let q=b;for(let V=0,Z=y.length;V<Z;V++){const $=y[V],ee=P($,G),_e=b%C,Ee=_e%ee.boundary,He=_e+Ee;b+=Ee,He!==0&&C-He<ee.storage&&(b+=C-He),V===0&&(q=b),b+=ee.storage}const Y=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Y((b-q)/Float32Array.BYTES_PER_ELEMENT),H.__offset=q}}const _=b%C;return _>0&&(b+=C-_),T.__size=b,T.__cache={},this}function P(T,D){const b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=16,b.storage=48):T.isMatrix4?(b.boundary=16,b.storage=64):T.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(b.boundary=16,b.storage=T.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",T),D===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function l(T){const D=T.target;D.removeEventListener("dispose",l),e.deleteBuffer(a[D.id]),delete a[D.id],delete r[D.id]}function c(){for(const T in a)e.deleteBuffer(a[T]);a={},r={}}return{bind:o,update:u,dispose:c}}const ih=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vt=null;function ah(){return Vt===null&&(Vt=new La(ih,16,16,Pn,Zt),Vt.name="DFG_LUT",Vt.minFilter=Lt,Vt.magFilter=Lt,Vt.wrapS=sa,Vt.wrapT=sa,Vt.generateMipmaps=!1,Vt.needsUpdate=!0),Vt}class t_{constructor(n={}){const{canvas:t=Hs(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:g=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:f=!1,outputBufferType:v=Wt}=n;this.isWebGLRenderer=!0;let E;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=i.getContextAttributes().alpha}else E=o;const P=v,l=new Set([ya,Uo,No]),c=new Set([Wt,rn,Jn,Dn,Io,Fo]),T=new Uint32Array(4),D=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let C=null,_=null;const s=[],S=[];let O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let U=!1,H=null,y=null,G=null,q=null;this._outputColorSpace=Vs;let Y=0,V=0,Z=null,$=-1,ee=null;const _e=new _t,Ee=new _t;let He=null;const X=new Je(0);let ue=0,me=t.width,be=t.height,he=1,Ie=null,vt=null;const Pe=new _t(0,0,me,be),qe=new _t(0,0,me,be);let Ke=!1;const Fe=new ri,dt=new Ws;let tt=!1,Rt=!1;const Ye=new At,Dt=new Ce,ut=new _t,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function wt(){return Z===null?he:1}let L=i;function Ct(p,w){return t.getContext(p,w)}let Ze,je,ae,ot,Ae,Le,M,d,N,j,K,ne,re,W,z,ie,ge,A,k,Q,te,le,ce;try{const p={alpha:!0,depth:a,stencil:r,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:g,powerPreference:m,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ks}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",fe,!1),L===null){const w="webgl2";if(L=Ct(w,p),L===null)throw Ct(w)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(p){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Qe("WebGLRenderer: "+p.message),p}function Re(){Ze=new lu(L),Ze.init(),te=new Yp(L,Ze),je=new jd(L,Ze,n,te),ae=new $p(L,Ze),je.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),y=L.createFramebuffer(),G=L.createFramebuffer(),q=L.createFramebuffer(),ot=new du(L),Ae=new Up,Le=new Kp(L,Ze,ae,Ae,je,te,ot),M=new su(R),d=new lc(L),le=new Yd(L,d),N=new cu(L,d,ot,le),j=new pu(L,N,d,le,ot),A=new uu(L,je,Le),z=new Qd(Ae),K=new Dp(R,M,Ze,je,le,z),ne=new th(R,Ae),re=new Ip,W=new Vp(Ze),ge=new Kd(R,M,ae,j,E,h),ie=new qp(R,j,je),ce=new nh(L,ot,je,ae),k=new Zd(L,Ze,ot),Q=new fu(L,Ze,ot),ot.programs=K.programs,R.capabilities=je,R.extensions=Ze,R.properties=Ae,R.renderLists=re,R.shadowMap=ie,R.state=ae,R.info=ot}P!==Wt&&(O=new mu(P,t.width,t.height,u,a,r));const J=new Jp(R,L);this.xr=J,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const p=Ze.get("WEBGL_lose_context");p&&p.loseContext()},this.forceContextRestore=function(){const p=Ze.get("WEBGL_lose_context");p&&p.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(p){p===void 0||p===he||(he=p,this.setSize(me,be,!1))},this.getSize=function(p){return p.set(me,be)},this.setSize=function(p,w,B=!0){if(J.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}me=p,be=w,t.width=Math.floor(p*he),t.height=Math.floor(w*he),B===!0&&(t.style.width=p+"px",t.style.height=w+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,p,w)},this.getDrawingBufferSize=function(p){return p.set(me*he,be*he).floor()},this.setDrawingBufferSize=function(p,w,B){me=p,be=w,he=B,t.width=Math.floor(p*B),t.height=Math.floor(w*B),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,p,w)},this.setEffects=function(p){if(P===Wt){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(p){for(let w=0;w<p.length;w++)if(p[w].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(p||[])},this.getCurrentViewport=function(p){return p.copy(_e)},this.getViewport=function(p){return p.copy(Pe)},this.setViewport=function(p,w,B,I){p.isVector4?Pe.set(p.x,p.y,p.z,p.w):Pe.set(p,w,B,I),ae.viewport(_e.copy(Pe).multiplyScalar(wt()).round())},this.getScissor=function(p){return p.copy(qe)},this.setScissor=function(p,w,B,I){p.isVector4?qe.set(p.x,p.y,p.z,p.w):qe.set(p,w,B,I),ae.scissor(Ee.copy(qe).multiplyScalar(wt()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(p){ae.setScissorTest(Ke=p)},this.setOpaqueSort=function(p){Ie=p},this.setTransparentSort=function(p){vt=p},this.getClearColor=function(p){return p.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(p=!0,w=!0,B=!0){let I=0;if(p){let F=!1;if(Z!==null){const oe=Z.texture.format;F=l.has(oe)}if(F){const oe=Z.texture.type,ve=c.has(oe),se=ge.getClearColor(),pe=ge.getClearAlpha(),Te=se.r,we=se.g,Oe=se.b;ve?(T[0]=Te,T[1]=we,T[2]=Oe,T[3]=pe,L.clearBufferuiv(L.COLOR,0,T)):(D[0]=Te,D[1]=we,D[2]=Oe,D[3]=pe,L.clearBufferiv(L.COLOR,0,D))}else I|=L.COLOR_BUFFER_BIT}w&&(I|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),B&&(I|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I!==0&&L.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(p){p.setRenderer(this),H=p},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),O!==null&&O.dispose(),ge.dispose(),re.dispose(),W.dispose(),Le.dispose(),Ae.dispose(),M.dispose(),j.dispose(),N.dispose(),le.dispose(),ce.dispose(),K.dispose(),J.dispose(),J.removeEventListener("sessionstart",Ba),J.removeEventListener("sessionend",Ga),sn.stop()};function De(p){p.preventDefault(),Ya("WebGLRenderer: Context Lost."),U=!0}function Me(){Ya("WebGLRenderer: Context Restored."),U=!1;const p=ot.autoReset,w=ie.enabled,B=ie.autoUpdate,I=ie.needsUpdate,F=ie.type;Re(),ot.autoReset=p,ie.enabled=w,ie.autoUpdate=B,ie.needsUpdate=I,ie.type=F}function fe(p){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",p.statusMessage)}function Ue(p){const w=p.target;w.removeEventListener("dispose",Ue),at(w)}function at(p){Ut(p),Ae.remove(p)}function Ut(p){const w=Ae.get(p).programs;w!==void 0&&(w.forEach(function(B){K.releaseProgram(B)}),(p.isShaderMaterial||p.isNodeMaterial)&&K.releaseShaderCache(p))}this.renderBufferDirect=function(p,w,B,I,F,oe){w===null&&(w=Mt);const ve=F.isMesh&&F.matrixWorld.determinantAffine()<0,se=Fs(p,w,B,I,F);ae.setMaterial(I,ve);let pe=B.index,Te=1;if(I.wireframe===!0){if(pe=N.getWireframeAttribute(B),pe===void 0)return;Te=2}const we=B.drawRange,Oe=B.attributes.position;let xe=we.start*Te,Ne=(we.start+we.count)*Te;oe!==null&&(xe=Math.max(xe,oe.start*Te),Ne=Math.min(Ne,(oe.start+oe.count)*Te)),pe!==null?(xe=Math.max(xe,0),Ne=Math.min(Ne,pe.count)):Oe!=null&&(xe=Math.max(xe,0),Ne=Math.min(Ne,Oe.count));const nt=Ne-xe;if(nt<0||nt===1/0)return;le.setup(F,I,se,B,pe);let ze,We=k;if(pe!==null&&(ze=d.get(pe),We=Q,We.setIndex(ze)),F.isMesh)I.wireframe===!0?(ae.setLineWidth(I.wireframeLinewidth*wt()),We.setMode(L.LINES)):We.setMode(L.TRIANGLES);else if(F.isLine){let pt=I.linewidth;pt===void 0&&(pt=1),ae.setLineWidth(pt*wt()),F.isLineSegments?We.setMode(L.LINES):F.isLineLoop?We.setMode(L.LINE_LOOP):We.setMode(L.LINE_STRIP)}else F.isPoints?We.setMode(L.POINTS):F.isSprite&&We.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))We.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const pt=F._multiDrawStarts,Se=F._multiDrawCounts,gt=F._multiDrawCount,Ve=pe?d.get(pe).bytesPerElement:1,ln=Ae.get(I).currentProgram.getUniforms();for(let ht=0;ht<gt;ht++)ln.setValue(L,"_gl_DrawID",ht),We.render(pt[ht]/Ve,Se[ht])}else if(F.isInstancedMesh)We.renderInstances(xe,nt,F.count);else if(B.isInstancedBufferGeometry){const pt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Se=Math.min(B.instanceCount,pt);We.renderInstances(xe,nt,Se)}else We.render(xe,nt)};function Oa(p,w,B,I){H!==null&&p.isNodeMaterial&&H.setObject(I,p),tt===!0&&z.setState(p,B,!1),p.transparent===!0&&p.side===It&&p.forceSinglePass===!1?(p.side=xt,p.needsUpdate=!0,On(p,w,I),p.side=Qn,p.needsUpdate=!0,On(p,w,I),p.side=It):On(p,w,I)}this.compile=function(p,w,B=null){B===null&&(B=p),H!==null&&H.renderStart(p,w,B),_=W.get(B),_.init(w),S.push(_),B.traverseVisible(function(F){F.isLight&&F.layers.test(w.layers)&&(_.pushLight(F),F.castShadow&&_.pushShadow(F))}),p!==B&&p.traverseVisible(function(F){F.isLight&&F.layers.test(w.layers)&&(_.pushLight(F),F.castShadow&&_.pushShadow(F))}),_.setupLights(),H!==null&&H.updateLights(_.state.lightsArray),Rt=this.localClippingEnabled,tt=z.init(this.clippingPlanes,Rt),tt===!0&&z.setGlobalState(this.clippingPlanes,w),H!==null&&ie.render(_.state.shadowsArray,B,w);const I=new Set;return p.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const oe=F.material;if(oe)if(Array.isArray(oe))for(let ve=0;ve<oe.length;ve++){const se=oe[ve];Oa(se,B,w,F),I.add(se)}else Oa(oe,B,w,F),I.add(oe)}),_=S.pop(),H!==null&&H.renderEnd(),I},this.compileAsync=function(p,w,B=null){const I=this.compile(p,w,B);return new Promise(F=>{function oe(){if(I.forEach(function(ve){const pe=Ae.get(ve).currentProgram;(pe===void 0||pe.isReady())&&I.delete(ve)}),I.size===0){F(p);return}setTimeout(oe,10)}Ze.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Oi=null;function Ns(p){Oi&&Oi(p)}function Ba(){sn.stop()}function Ga(){sn.start()}const sn=new ts;sn.setAnimationLoop(Ns),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(p){Oi=p,J.setAnimationLoop(p),p===null?sn.stop():sn.start()},J.addEventListener("sessionstart",Ba),J.addEventListener("sessionend",Ga),this.render=function(p,w){if(w!==void 0&&w.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;H!==null&&H.renderStart(p,w);const B=J.enabled===!0&&J.isPresenting===!0,I=O!==null&&(Z===null||B)&&O.begin(R,Z);if(p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(w),w=J.getCamera()),p.isScene===!0&&p.onBeforeRender(R,p,w,Z),_=W.get(p,S.length),_.init(w),_.state.textureUnits=Le.getTextureUnits(),S.push(_),Ye.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),w.isArrayCamera?dt.setFromArrayCamera(w):Fe.setFromProjectionMatrix(Ye,Za,w.reversedDepth),Rt=this.localClippingEnabled,tt=z.init(this.clippingPlanes,Rt),C=re.get(p,s.length),C.init(),s.push(C),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){const ve=R.xr.getDepthSensingMesh();ve!==null&&Bi(ve,w,-1/0,R.sortObjects)}Bi(p,w,0,R.sortObjects),C.finish(),H!==null&&H.updateLights(_.state.lightsArray),R.sortObjects===!0&&C.sort(Ie,vt),bt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,bt&&ge.addToRenderList(C,p),this.info.autoReset===!0&&this.info.reset(),tt===!0&&z.beginShadows();const F=_.state.shadowsArray;if(ie.render(F,p,w),tt===!0&&z.endShadows(),(I&&O.hasRenderPass())===!1){const ve=C.opaque,se=C.transmissive;if(_.setupLights(),w.isArrayCamera){const pe=w.cameras;if(se.length>0)for(let Te=0,we=pe.length;Te<we;Te++){const Oe=pe[Te];Va(ve,se,p,Oe)}bt&&ge.render(p);for(let Te=0,we=pe.length;Te<we;Te++){const Oe=pe[Te];Ha(C,p,Oe,Oe.viewport)}}else se.length>0&&Va(ve,se,p,w),bt&&ge.render(p),Ha(C,p,w)}Z!==null&&V===0&&(Le.updateMultisampleRenderTarget(Z),Le.updateRenderTargetMipmap(Z)),I&&O.end(R),p.isScene===!0&&p.onAfterRender(R,p,w),le.resetDefaultState(),$=-1,ee=null,S.pop(),S.length>0?(_=S[S.length-1],Le.setTextureUnits(_.state.textureUnits),tt===!0&&z.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,s.pop(),s.length>0?C=s[s.length-1]:C=null,H!==null&&H.renderEnd()};function Bi(p,w,B,I){if(p.visible===!1)return;if(p.layers.test(w.layers)){if(p.isGroup)B=p.renderOrder;else if(p.isLOD)p.autoUpdate===!0&&p.update(w);else if(p.isLight)_.pushLight(p),p.castShadow&&_.pushShadow(p);else if(p.isSprite){const ve=w.isArrayCamera?dt:Fe;if(!p.frustumCulled||p.intersectsFrustum(ve)){I&&ut.setFromMatrixPosition(p.matrixWorld).applyMatrix4(Ye);const se=j.update(p),pe=p.material;pe.visible&&C.push(p,se,pe,B,ut.z,null,w)}}else if(p.isMesh||p.isLine||p.isPoints){const ve=w.isArrayCamera?dt:Fe;if(!p.frustumCulled||p.intersectsFrustum(ve)){const se=j.update(p),pe=p.material;if(I&&(p.boundingSphere!==void 0?(p.boundingSphere===null&&p.computeBoundingSphere(),ut.copy(p.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),ut.copy(se.boundingSphere.center)),ut.applyMatrix4(p.matrixWorld).applyMatrix4(Ye)),Array.isArray(pe)){const Te=se.groups;for(let we=0,Oe=Te.length;we<Oe;we++){const xe=Te[we],Ne=pe[xe.materialIndex];Ne&&Ne.visible&&C.push(p,se,Ne,B,ut.z,xe,w)}}else pe.visible&&C.push(p,se,pe,B,ut.z,null,w)}}}const oe=p.children;for(let ve=0,se=oe.length;ve<se;ve++)Bi(oe[ve],w,B,I)}function Ha(p,w,B,I){const{opaque:F,transmissive:oe,transparent:ve}=p;_.setupLightsView(B),tt===!0&&z.setGlobalState(R.clippingPlanes,B),I&&ae.viewport(_e.copy(I)),F.length>0&&oi(F,w,B),oe.length>0&&oi(oe,w,B),ve.length>0&&oi(ve,w,B),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Va(p,w,B,I){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[I.id]===void 0){const xe=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[I.id]=new Gt(1,1,{generateMipmaps:!0,type:xe?Zt:Wt,minFilter:jn,samples:Math.max(4,je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}const oe=_.state.transmissionRenderTarget[I.id],ve=I.viewport||_e;oe.setSize(ve.z*R.transmissionResolutionScale,ve.w*R.transmissionResolutionScale);const se=R.getRenderTarget(),pe=R.getActiveCubeFace(),Te=R.getActiveMipmapLevel();R.setRenderTarget(oe),R.getClearColor(X),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),bt&&ge.render(B);const we=R.toneMapping;R.toneMapping=Yt;const Oe=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),_.setupLightsView(I),tt===!0&&z.setGlobalState(R.clippingPlanes,I),oi(p,B,I),Le.updateMultisampleRenderTarget(oe),Le.updateRenderTargetMipmap(oe),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Ne=0,nt=w.length;Ne<nt;Ne++){const ze=w[Ne],{object:We,geometry:pt,material:Se,group:gt}=ze;if(Se.side===It&&We.layers.test(I.layers)){const Ve=Se.side;Se.side=xt,Se.needsUpdate=!0,ka(We,B,I,pt,Se,gt),Se.side=Ve,Se.needsUpdate=!0,xe=!0}}xe===!0&&(Le.updateMultisampleRenderTarget(oe),Le.updateRenderTargetMipmap(oe))}R.setRenderTarget(se,pe,Te),R.setClearColor(X,ue),Oe!==void 0&&(I.viewport=Oe),R.toneMapping=we}function oi(p,w,B){const I=w.isScene===!0?w.overrideMaterial:null;for(let F=0,oe=p.length;F<oe;F++){const ve=p[F],{object:se,geometry:pe,group:Te}=ve;let we=ve.material;we.allowOverride===!0&&I!==null&&(we=I),se.layers.test(B.layers)&&ka(se,w,B,pe,we,Te)}}function ka(p,w,B,I,F,oe){H!==null&&F.isNodeMaterial&&H.setObject(p,F),p.onBeforeRender(R,w,B,I,F,oe),p.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,p.matrixWorld),p.normalMatrix.getNormalMatrix(p.modelViewMatrix),F.onBeforeRender(R,w,B,I,p,oe),F.transparent===!0&&F.side===It&&F.forceSinglePass===!1?(F.side=xt,F.needsUpdate=!0,R.renderBufferDirect(B,w,I,F,p,oe),F.side=Qn,F.needsUpdate=!0,R.renderBufferDirect(B,w,I,F,p,oe),F.side=It):R.renderBufferDirect(B,w,I,F,p,oe),p.onAfterRender(R,w,B,I,F,oe)}function Wa(p){let w=0;for(const B of p)B.texture!==null&&w++;return w}function On(p,w,B){w.isScene!==!0&&(w=Mt);const I=Ae.get(p),F=_.state.lights,oe=_.state.shadowsArray,ve=F.state.version,se=K.getParameters(p,F.state,oe,w,B,_.state.lightProbeGridArray),pe=K.getProgramCacheKey(se);let Te=I.programs;I.environment=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?w.environment:null,I.fog=w.fog;const we=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap;I.envMap=M.get(p.envMap||I.environment,we),I.envMapRotation=I.environment!==null&&p.envMap===null?w.environmentRotation:p.envMapRotation,Te===void 0&&(p.addEventListener("dispose",Ue),Te=new Map,I.programs=Te,I.programVariants=new Map);let Oe=Te.get(pe);if(Oe!==void 0){if(I.currentProgram===Oe&&I.lightsStateVersion===ve)return Xa(p,se),Oe}else se.uniforms=K.getUniforms(p),H!==null&&p.isNodeMaterial&&H.build(p,B,se),p.onBeforeCompile(se,R),Oe=K.acquireProgram(se,pe),Te.set(pe,Oe),I.uniforms=se.uniforms;const xe=I.uniforms;return(!p.isShaderMaterial&&!p.isRawShaderMaterial||p.clipping===!0)&&(xe.clippingPlanes=z.uniform),Xa(p,se),I.needsLights=Bs(p),I.lightsStateVersion=ve,I.needsLights&&(xe.ambientLightColor.value=F.state.ambient,xe.sunLights.value=F.state.sun,xe.sunLightShadows.value=F.state.sunShadow,xe.directionalLights.value=F.state.directional,xe.directionalLightShadows.value=F.state.directionalShadow,xe.spotLights.value=F.state.spot,xe.spotLightShadows.value=F.state.spotShadow,xe.rectAreaLights.value=F.state.rectArea,xe.ltc_1.value=F.state.rectAreaLTC1,xe.ltc_2.value=F.state.rectAreaLTC2,xe.pointLights.value=F.state.point,xe.pointLightShadows.value=F.state.pointShadow,xe.hemisphereLights.value=F.state.hemi,xe.sunShadowMatrix.value=F.state.sunShadowMatrix,xe.sunShadowCascade.value=F.state.sunShadowCascade,xe.directionalShadowMatrix.value=F.state.directionalShadowMatrix,xe.spotLightMatrix.value=F.state.spotLightMatrix,xe.spotLightMap.value=F.state.spotLightMap,xe.pointShadowMatrix.value=F.state.pointShadowMatrix),I.numLightProbeGrids=Wa(_.state.lightProbeGridArray),I.currentProgram=Oe,I.uniformsList=null,Oe}function Is(p,w,B,I,F){const oe=Ae.get(p),ve=oe.currentProgram.id+","+I+","+F;let se=oe.programVariants.get(ve);return se===void 0?(se=On(p,w,B),oe.programVariants.set(ve,se)):(oe.currentProgram=se,oe.uniformsList=null,oe.outputColorSpace=I,oe.toneMapping=F),se}function za(p){if(p.uniformsList===null){const w=p.currentProgram.getUniforms();p.uniformsList=Si.seqWithValue(w.seq,p.uniforms)}return p.uniformsList}function Xa(p,w){const B=Ae.get(p);B.outputColorSpace=w.outputColorSpace,B.batching=w.batching,B.batchingColor=w.batchingColor,B.instancing=w.instancing,B.instancingColor=w.instancingColor,B.instancingMorph=w.instancingMorph,B.skinning=w.skinning,B.morphTargets=w.morphTargets,B.morphNormals=w.morphNormals,B.morphColors=w.morphColors,B.morphTargetsCount=w.morphTargetsCount,B.numClippingPlanes=w.numClippingPlanes,B.numIntersection=w.numClipIntersection,B.vertexAlphas=w.vertexAlphas,B.vertexTangents=w.vertexTangents,B.toneMapping=w.toneMapping}function Fs(p,w,B,I,F){w.isScene!==!0&&(w=Mt),Le.resetTextureUnits();const oe=w.fog,ve=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?w.environment:null,se=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:et.workingColorSpace,pe=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,Te=M.get(I.envMap||ve,pe),we=I.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Oe=!!B.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),xe=!!B.morphAttributes.position,Ne=!!B.morphAttributes.normal,nt=!!B.morphAttributes.color;let ze=Yt;I.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ze=R.toneMapping);const We=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pt=We!==void 0?We.length:0,Se=Ae.get(I),gt=_.state.lights;if(tt===!0&&(Rt===!0||p!==ee)){const $e=p===ee&&I.id===$;z.setState(I,p,$e)}let Ve=!1,ln=!1;I.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==gt.state.version||F.isBatchedMesh&&Se.batching===!1||!F.isBatchedMesh&&Se.batching===!0||F.isBatchedMesh&&Se.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&Se.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&Se.instancing===!1||!F.isInstancedMesh&&Se.instancing===!0||F.isSkinnedMesh&&Se.skinning===!1||!F.isSkinnedMesh&&Se.skinning===!0||F.isInstancedMesh&&Se.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Se.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Se.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Se.instancingMorph===!1&&F.morphTexture!==null||Se.envMap!==Te||I.fog===!0&&Se.fog!==oe||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==z.numPlanes||Se.numIntersection!==z.numIntersection)||Se.vertexAlphas!==we||Se.vertexTangents!==Oe||Se.morphTargets!==xe||Se.morphNormals!==Ne||Se.morphColors!==nt||Se.morphTargetsCount!==pt||Se.numLightProbeGrids!==Wa(_.state.lightProbeGridArray)?Ve=!0:(Se.outputColorSpace!==se||Se.toneMapping!==ze)&&(ln=!0):(Ve=!0,Se.__version=I.version);let ht=Se.currentProgram;(Ve===!0||ln===!0)&&(ht=ln===!0?Is(I,w,F,se,ze):On(I,w,F),H&&I.isNodeMaterial&&H.onUpdateProgram(I,ht,Se));let si=!1,jt=!1,cn=!1;const Ge=ht.getUniforms(),ft=Se.uniforms;if(ae.useProgram(ht.program)&&(si=!0,jt=!0,cn=!0),I.id!==$&&($=I.id,jt=!0),si||ee!==p){ae.buffers.depth.getReversed()&&p.reversedDepth!==!0&&(p._reversedDepth=!0,p.updateProjectionMatrix()),Ge.setValue(L,"projectionMatrix",p.projectionMatrix),Ge.setValue(L,"viewMatrix",p.matrixWorldInverse);const st=Ge.map.cameraPosition;st!==void 0&&st.setValue(L,Dt.setFromMatrixPosition(p.matrixWorld)),je.logarithmicDepthBuffer&&Ge.setValue(L,"logDepthBufFC",2/(Math.log(p.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&Ge.setValue(L,"isOrthographic",p.isOrthographicCamera===!0),ee!==p&&(ee=p,jt=!0,cn=!0)}if(Se.needsLights&&(gt.state.sunShadowMap.length>0&&Ge.setValue(L,"sunShadowMap",gt.state.sunShadowMap,Le),gt.state.directionalShadowMap.length>0&&Ge.setValue(L,"directionalShadowMap",gt.state.directionalShadowMap,Le),gt.state.spotShadowMap.length>0&&Ge.setValue(L,"spotShadowMap",gt.state.spotShadowMap,Le),gt.state.pointShadowMap.length>0&&Ge.setValue(L,"pointShadowMap",gt.state.pointShadowMap,Le)),F.isSkinnedMesh){Ge.setOptional(L,F,"bindMatrix"),Ge.setOptional(L,F,"bindMatrixInverse");const $e=F.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Ge.setValue(L,"boneTexture",$e.boneTexture,Le))}F.isBatchedMesh&&(Ge.setOptional(L,F,"batchingTexture"),Ge.setValue(L,"batchingTexture",F._matricesTexture,Le),Ge.setOptional(L,F,"batchingIdTexture"),Ge.setValue(L,"batchingIdTexture",F._indirectTexture,Le),Ge.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&Ge.setValue(L,"batchingColorTexture",F._colorsTexture,Le));const Nt=B.morphAttributes;if((Nt.position!==void 0||Nt.normal!==void 0||Nt.color!==void 0)&&A.update(F,B,ht),(jt||Se.receiveShadow!==F.receiveShadow)&&(Se.receiveShadow=F.receiveShadow,Ge.setValue(L,"receiveShadow",F.receiveShadow)),(I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&w.environment!==null&&(ft.envMapIntensity.value=w.environmentIntensity),ft.dfgLUT!==void 0&&(ft.dfgLUT.value=ah()),jt){if(Ge.setValue(L,"toneMappingExposure",R.toneMappingExposure),Se.needsLights&&Os(ft,cn),oe&&I.fog===!0&&ne.refreshFogUniforms(ft,oe),ne.refreshMaterialUniforms(ft,I,he,be,_.state.transmissionRenderTarget[p.id]),Se.needsLights&&Se.numLightProbeGrids>0){const $e=b;let st=0;for(const Ht of _.state.lightProbeGridArray)Ht.texture!==null&&($e.textures[st]=Ht.texture,$e.min[st]=Ht.boundingBox.min,$e.max[st]=Ht.boundingBox.max,$e.resolution[st]=Ht.resolution,$e.intensity[st]=Ht.intensity,st++);for(const Ht in $e)$e[Ht].length=st;ft.probesSH.value=$e.textures,ft.probesMin.value=$e.min,ft.probesMax.value=$e.max,ft.probesResolution.value=$e.resolution,ft.probesIntensity.value=$e.intensity}Si.upload(L,za(Se),ft,Le)}if(I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(Si.upload(L,za(Se),ft,Le),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&Ge.setValue(L,"center",F.center),Ge.setValue(L,"modelViewMatrix",F.modelViewMatrix),Ge.setValue(L,"normalMatrix",F.normalMatrix),Ge.setValue(L,"modelMatrix",F.matrixWorld),I.uniformsGroups!==void 0){const $e=I.uniformsGroups;for(let st=0,Ht=$e.length;st<Ht;st++){const $a=$e[st];ce.update($a,ht),ce.bind($a,ht)}}return ht}function Os(p,w){p.ambientLightColor.needsUpdate=w,p.sunLights.needsUpdate=w,p.sunLightShadows.needsUpdate=w,p.directionalLights.needsUpdate=w,p.directionalLightShadows.needsUpdate=w,p.pointLights.needsUpdate=w,p.pointLightShadows.needsUpdate=w,p.spotLights.needsUpdate=w,p.spotLightShadows.needsUpdate=w,p.rectAreaLights.needsUpdate=w,p.hemisphereLights.needsUpdate=w}function Bs(p){return p.isMeshLambertMaterial||p.isMeshToonMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isShadowMaterial||p.isShaderMaterial&&p.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(p,w,B){const I=Ae.get(p);I.__autoAllocateDepthBuffer=p.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),Ae.get(p.texture).__webglTexture=w,Ae.get(p.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:B,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(p,w){const B=Ae.get(p);B.__webglFramebuffer=w,B.__useDefaultFramebuffer=w===void 0},this.setRenderTarget=function(p,w=0,B=0){Z=p,Y=w,V=B;let I=null,F=!1,oe=!1;if(p){const se=Ae.get(p);if(se.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(L.FRAMEBUFFER,se.__webglFramebuffer),_e.copy(p.viewport),Ee.copy(p.scissor),He=p.scissorTest,ae.viewport(_e),ae.scissor(Ee),ae.setScissorTest(He),$=-1;return}else if(se.__webglFramebuffer===void 0)Le.setupRenderTarget(p);else if(se.__hasExternalTextures)Le.rebindTextures(p,Ae.get(p.texture).__webglTexture,Ae.get(p.depthTexture).__webglTexture);else if(p.depthBuffer){const we=p.depthTexture;if(se.__boundDepthTexture!==we){if(we!==null&&Ae.has(we)&&(p.width!==we.image.width||p.height!==we.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(p)}}const pe=p.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(oe=!0);const Te=Ae.get(p).__webglFramebuffer;p.isWebGLCubeRenderTarget?(Array.isArray(Te[w])?I=Te[w][B]:I=Te[w],F=!0):p.samples>0&&Le.useMultisampledRTT(p)===!1?I=Ae.get(p).__webglMultisampledFramebuffer:Array.isArray(Te)?I=Te[B]:I=Te,_e.copy(p.viewport),Ee.copy(p.scissor),He=p.scissorTest}else _e.copy(Pe).multiplyScalar(he).round(),Ee.copy(qe).multiplyScalar(he).round(),He=Ke;if(B!==0&&(I=y),ae.bindFramebuffer(L.FRAMEBUFFER,I)&&ae.drawBuffers(p,I),ae.viewport(_e),ae.scissor(Ee),ae.setScissorTest(He),F){const se=Ae.get(p.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+w,se.__webglTexture,B)}else if(oe){const se=w;for(let pe=0;pe<p.textures.length;pe++){const Te=Ae.get(p.textures[pe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+pe,Te.__webglTexture,B,se)}}else if(p!==null&&B!==0){const se=Ae.get(p.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,se.__webglTexture,B)}$=-1};function qa(p){const w=Ae.get(p);return(w.__readFormat!==p.format||w.__readType!==p.type)&&(w.__readFormat=p.format,w.__readType=p.type,w.__formatReadable=je.textureFormatReadable(p.format),w.__typeReadable=je.textureTypeReadable(p.type)),w}this.readRenderTargetPixels=function(p,w,B,I,F,oe,ve,se=0){if(!(p&&p.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Ae.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&ve!==void 0&&(pe=pe[ve]),Array.isArray(pe)&&(pe=pe[0]),pe){const Te=ae.getBoundFramebuffer(L.READ_FRAMEBUFFER);ae.bindFramebuffer(L.READ_FRAMEBUFFER,pe);try{const we=p.textures[se],Oe=we.format,xe=we.type;p.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+se);const Ne=qa(we);if(Ne.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=p.width-I&&B>=0&&B<=p.height-F&&L.readPixels(w,B,I,F,te.convert(Oe),te.convert(xe),oe)}finally{ae.bindFramebuffer(L.READ_FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(p,w,B,I,F,oe,ve,se=0){if(!(p&&p.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Ae.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&ve!==void 0&&(pe=pe[ve]),Array.isArray(pe)&&(pe=pe[0]),pe)if(w>=0&&w<=p.width-I&&B>=0&&B<=p.height-F){const Te=ae.getBoundFramebuffer(L.READ_FRAMEBUFFER);ae.bindFramebuffer(L.READ_FRAMEBUFFER,pe);const we=p.textures[se],Oe=we.format,xe=we.type;p.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+se);const Ne=qa(we);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,nt),L.bufferData(L.PIXEL_PACK_BUFFER,oe.byteLength,L.STREAM_READ),L.readPixels(w,B,I,F,te.convert(Oe),te.convert(xe),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(L.READ_FRAMEBUFFER,Te);const ze=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await zs(L,ze,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,nt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,oe),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(nt),L.deleteSync(ze),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(p,w=null,B=0){const I=Math.pow(2,-B),F=Math.floor(p.image.width*I),oe=Math.floor(p.image.height*I),ve=w!==null?w.x:0,se=w!==null?w.y:0;Le.setTexture2D(p,0),ae.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,B,0,0,ve,se,F,oe),ae.unbindTexture()},this.copyTextureToTexture=function(p,w,B=null,I=null,F=0,oe=0){let ve,se,pe,Te,we,Oe,xe,Ne,nt;const ze=p.isCompressedTexture?p.mipmaps[oe]:p.image;if(B!==null)ve=B.max.x-B.min.x,se=B.max.y-B.min.y,pe=B.isBox3?B.max.z-B.min.z:1,Te=B.min.x,we=B.min.y,Oe=B.isBox3?B.min.z:0;else{const Ge=Math.pow(2,-F);ve=Math.floor(p.width*Ge),se=Math.floor(p.height*Ge),p.isDataArrayTexture?pe=ze.depth:p.isData3DTexture?pe=Math.floor(ze.depth*Ge):pe=1,Te=0,we=0,Oe=0}I!==null?(xe=I.x,Ne=I.y,nt=I.z):(xe=0,Ne=0,nt=0);const We=te.convert(w.format),pt=te.convert(w.type);let Se;w.isData3DTexture?(Le.setTexture3D(w,0),Se=L.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(Le.setTexture2DArray(w,0),Se=L.TEXTURE_2D_ARRAY):(Le.setTexture2D(w,0),Se=L.TEXTURE_2D),ae.activeTexture(L.TEXTURE0),ae.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,w.flipY),ae.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),ae.pixelStorei(L.UNPACK_ALIGNMENT,w.unpackAlignment);const gt=ae.getParameter(L.UNPACK_ROW_LENGTH),Ve=ae.getParameter(L.UNPACK_IMAGE_HEIGHT),ln=ae.getParameter(L.UNPACK_SKIP_PIXELS),ht=ae.getParameter(L.UNPACK_SKIP_ROWS),si=ae.getParameter(L.UNPACK_SKIP_IMAGES);ae.pixelStorei(L.UNPACK_ROW_LENGTH,ze.width),ae.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ze.height),ae.pixelStorei(L.UNPACK_SKIP_PIXELS,Te),ae.pixelStorei(L.UNPACK_SKIP_ROWS,we),ae.pixelStorei(L.UNPACK_SKIP_IMAGES,Oe);const jt=p.isDataArrayTexture||p.isData3DTexture,cn=w.isDataArrayTexture||w.isData3DTexture;if(p.isDepthTexture){const Ge=Ae.get(p),ft=Ae.get(w),Nt=Ae.get(Ge.__renderTarget),$e=Ae.get(ft.__renderTarget);ae.bindFramebuffer(L.READ_FRAMEBUFFER,Nt.__webglFramebuffer),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let st=0;st<pe;st++)jt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.get(p).__webglTexture,F,Oe+st),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.get(w).__webglTexture,oe,nt+st)),L.blitFramebuffer(Te,we,Te+ve,we+se,xe,Ne,xe+ve,Ne+se,L.DEPTH_BUFFER_BIT,L.NEAREST);ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(F!==0||p.isRenderTargetTexture||Ae.has(p)){const Ge=Ae.get(p),ft=Ae.get(w);ae.bindFramebuffer(L.READ_FRAMEBUFFER,G),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,q);for(let Nt=0;Nt<pe;Nt++)jt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ge.__webglTexture,F,Oe+Nt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ge.__webglTexture,F),cn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ft.__webglTexture,oe,nt+Nt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ft.__webglTexture,oe),F!==0?L.blitFramebuffer(Te,we,Te+ve,we+se,xe,Ne,xe+ve,Ne+se,L.COLOR_BUFFER_BIT,L.NEAREST):cn?L.copyTexSubImage3D(Se,oe,xe,Ne,nt+Nt,Te,we,ve,se):L.copyTexSubImage2D(Se,oe,xe,Ne,Te,we,ve,se);ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else cn?p.isDataTexture||p.isData3DTexture?L.texSubImage3D(Se,oe,xe,Ne,nt,ve,se,pe,We,pt,ze.data):w.isCompressedArrayTexture?L.compressedTexSubImage3D(Se,oe,xe,Ne,nt,ze.width,ze.height,pe,We,ze.data):L.texSubImage3D(Se,oe,xe,Ne,nt,ve,se,pe,We,pt,ze):p.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,oe,xe,Ne,ve,se,We,pt,ze.data):p.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,oe,xe,Ne,ze.width,ze.height,We,ze.data):L.texSubImage2D(L.TEXTURE_2D,oe,xe,Ne,ve,se,We,pt,ze);ae.pixelStorei(L.UNPACK_ROW_LENGTH,gt),ae.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ve),ae.pixelStorei(L.UNPACK_SKIP_PIXELS,ln),ae.pixelStorei(L.UNPACK_SKIP_ROWS,ht),ae.pixelStorei(L.UNPACK_SKIP_IMAGES,si),oe===0&&w.generateMipmaps===!0&&w.mipmapsAutoUpdate===!0&&L.generateMipmap(Se),ae.unbindTexture()},this.initRenderTarget=function(p){Ae.get(p).__webglFramebuffer===void 0&&Le.setupRenderTarget(p)},this.initTexture=function(p){p.isCubeTexture?Le.setTextureCube(p,0):p.isData3DTexture?Le.setTexture3D(p,0):p.isDataArrayTexture||p.isCompressedArrayTexture?Le.setTexture2DArray(p,0):Le.setTexture2D(p,0),ae.unbindTexture()},this.resetState=function(){Y=0,V=0,Z=null,ae.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Za}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(n),t.unpackColorSpace=et._getUnpackColorSpace()}}const pa=new WeakSet;function rh(e,n){n?pa.add(e):pa.delete(e)}const n_=e=>!e.visible||pa.has(e),oh=.08;class i_{spent=new WeakMap;rota=new lh;next(n,t,i){const a=(this.spent.get(n)??0)+t,r=this.rota.time(n,a,i?oh:0,t);return this.spent.set(n,r?0:a),r?Math.max(t,Math.min(.1,a)):null}}const ha=new Map;let Ai=100;function sh(){Ai++;for(const[e,n]of ha)n[Ai%e]=0}function ro(e,n){let t=ha.get(e),i=0;t||ha.set(e,t=new Array(e).fill(0));for(let a=1;a<e;a++)t[(n-a)%e]+1<t[(n-i)%e]&&(i=a);return t[(n-i)%e]++,i}class lh{less=new WeakMap;time(n,t,i,a){if(!i)return this.less.delete(n),!0;const r=Math.ceil(i/a-.001);if(!(r>1&&r<20))return t>=i;const o=this.less.get(n)??ro(r,Ai-1)*a,u=t>=i-o-1e-4;return this.less.set(n,u?ro(r,Ai)*a:o),u}}function a_(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),r={},o={},u=e[0].morphTargetsRelative,h=new Un;h.morphTargetsRelative=u;let g=0;for(let m=0;m<e.length;++m){const x=e[m];let f=0,v=0;if(t!==(x.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const E in x.attributes){if(!i.has(E))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have compatible attributes; make sure "'+E+'" attribute exists among all geometries, or in none of them.'),null;r[E]===void 0&&(r[E]=[]),r[E].push(x.attributes[E]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of attributes."),null;if(u!==x.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const E in x.morphAttributes){if(!a.has(E))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+".  .morphAttributes must be consistent throughout all geometries."),null;if(x.morphAttributes[E].length!==e[0].morphAttributes[E].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have the same number of morph targets for the "'+E+'" morph attribute.'),null;o[E]===void 0&&(o[E]=[]),o[E].push(x.morphAttributes[E]),v++}if(v!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of morph attributes."),null;if(n){let E;if(t)E=x.index.count;else if(x.attributes.position!==void 0)E=x.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". The geometry must have either an index or a position attribute"),null;h.addGroup(g,E,m),g+=E}}if(t){let m=0;const x=[];for(let f=0;f<e.length;++f){const v=e[f].index;for(let E=0;E<v.count;++E)x.push(v.getX(E)+m);m+=e[f].attributes.position.count}h.setIndex(x)}for(const m in r){const x=oo(r[m]);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" attribute."),null;h.setAttribute(m,x)}for(const m in o){const x=o[m][0].length;if(x!==0){h.morphAttributes=h.morphAttributes||{},h.morphAttributes[m]=[];for(let f=0;f<x;++f){const v=[];for(let P=0;P<o[m].length;++P)v.push(o[m][P][f]);const E=oo(v);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" morphAttribute."),null;h.morphAttributes[m].push(E)}}}return h}function oo(e){let n,t,i,a=-1,r=0;for(let g=0;g<e.length;++g){const m=e[g];if(n===void 0&&(n=m.array.constructor),n!==m.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=m.itemSize),t!==m.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=m.normalized),i!==m.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const x=m.isInterleavedBufferAttribute?Ft:m.gpuType;if(a===-1&&(a=x),a!==x)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=m.count*t}const o=new n(r),u=new an(o,t,i);let h=0;for(let g=0;g<e.length;++g){const m=e[g];if(m.isInterleavedBufferAttribute){const x=h/t;for(let f=0,v=m.count;f<v;f++)for(let E=0;E<t;E++){const P=m.getComponent(f,E);u.setComponent(f+x,E,P)}}else o.set(m.array,h);h+=m.count*t}return a!==void 0&&(u.gpuType=a),u}const ps=new Float64Array(1),so=new Int32Array(ps.buffer);function ch(e,n=1e-4){n=Math.max(n,Number.EPSILON);const t=e.getIndex(),i=Object.values(e.attributes);let a=0;for(const _ of i)a+=_.itemSize;const r=i.length>0?i[0].count:0,o=t?t.count:r,u=n*.5,h=Math.pow(10,Math.log10(1/n)),g=u*h,m=new Float64Array(r*a);let x=0;for(const _ of i){const s=_.itemSize;for(let S=0;S<r;S++)for(let O=0;O<s;O++){const R=Math.trunc(_.getComponent(S,O)*h+g)+0;m[S*a+x+O]=R===R?R:.5}x+=s}let f=1;for(;f<r*2;)f<<=1;const v=f-1,E=new Uint32Array(f).fill(4294967295),P=new Uint32Array(r).fill(4294967295),l=new Uint32Array(r),c=new Uint32Array(o);let T=0;for(let _=0;_<o;_++){const s=t?t.getX(_):_;let S=P[s];if(S===4294967295){const O=s*a;let R=-2128831035;for(let H=0;H<a;H++)ps[0]=m[O+H],R^=so[0]^so[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let U=R&v;for(;;){const H=E[U];if(H===4294967295){l[T]=s,S=T++,E[U]=s;break}const y=H*a;let G=!0;for(let q=0;q<a;q++)if(m[y+q]!==m[O+q]){G=!1;break}if(G){S=P[H];break}U=U+1&v}P[s]=S}c[_]=S}const D=l.subarray(0,T),b=new Map,C=e.clone();for(const _ in e.attributes)C.setAttribute(_,lo(e.attributes[_],D,b));for(const _ in e.morphAttributes)C.morphAttributes[_]=e.morphAttributes[_].map(s=>lo(s,D,b));return C.setIndex(T>65535?new zo(c.buffer,1):new Xo(c,1)),C}function r_(e,n){if(n===Ql)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===Or||n===Jl){let t=e.getIndex();if(t===null){const r=[],o=e.getAttribute("position");if(o!==void 0){for(let u=0;u<o.count;u++)r.push(u);e.setIndex(r),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,a=[];if(n===Or)for(let r=1;r<=i;r++)a.push(t.getX(0)),a.push(t.getX(r)),a.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(a.push(t.getX(r)),a.push(t.getX(r+1)),a.push(t.getX(r+2))):(a.push(t.getX(r+2)),a.push(t.getX(r+1)),a.push(t.getX(r)));return a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),e.setIndex(a),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}function lo(e,n,t=new Map){const i=e.isInterleavedBufferAttribute,a=i?e.data:e,r=i?a.stride:e.itemSize;let o=i?t.get(a):void 0;if(o===void 0){const h=new a.array.constructor(n.length*r);for(let g=0;g<n.length;g++)for(let m=0;m<r;m++)h[g*r+m]=a.array[n[g]*r+m];o=i?new a.constructor(h,r,a.meshPerAttribute):new e.constructor(h,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(a.usage),i&&t.set(a,o)}const u=i?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return u.name=e.name,i||(u.gpuType=e.gpuType),u}const hs=new Map([[Int8Array,127],[Uint8Array,255],[Uint8ClampedArray,255],[Int16Array,32767],[Uint16Array,65535],[Int32Array,2147483647],[Uint32Array,4294967295]]);function fh(e,n=e.itemSize){const{count:t,normalized:i}=e,{array:a}=e,r=e.isInterleavedBufferAttribute===!0,o=r?e.data.stride:e.itemSize,u=r?e.offset:0,h=new Float64Array(t*n),g=i?hs.get(a.constructor):void 0;for(let m=0,x=0;m<t;m++)for(let f=0,v=u+m*o;f<n;f++)h[x++]=g?Math.max(a[v+f]/g,-1):a[v+f];return h}function o_(e,n,t){const{array:i}=e,a=e.normalized?hs.get(i.constructor):void 0;for(let r=0,o=n*e.itemSize;r<t.length;r++,o++)i[o]=a?Math.round(Math.max(-1,Math.min(1,t[r]))*a):t[r]}const xi=7,fi=4*xi,dh=.8,uh=[-1,1,0,0],ph=[1,1,.6,.25],hh=7;class mh{constructor(n,t){this.solid=n,this.cloth=t}ends=new Float32Array(fi);next=0;blocked=0;get waiting(){return this.blocked>0}look(n,t,i,a){const r=t.x-n.x,o=t.z-n.z,u=Math.hypot(r,o);if(u<2*i)return this.blocked=0,!1;for(let h=this.blocked>=fi?hh:1;h>0;h--){const g=this.next,m=Math.floor(g/xi),x=g%xi/(xi-1)*2-1,f=uh[m],v=ph[m];if(!this.ended(g,n,r+(f*r-x*o)/u*i,t.y+v*a-n.y,o+(f*o+x*r)/u*i,(u-i)/(u+f*i)))return this.blocked=0,!1;this.next=(g+1)%fi,this.blocked++}return this.blocked>=fi}ended(n,{x:t,y:i,z:a},r,o,u,h){const{ends:g,solid:m}=this,x=dh/Math.hypot(r,u),f=g[n];if(this.cloth?.(t,i,a,t+r*h,i+o*h,a+u*h)||f&&f<h&&m(t+r*f,i+o*f,a+u*f))return!0;for(let v=2*x;v<h;v+=x)if(m(t+r*v,i+o*v,a+u*v))return g[n]=v,!0;return g[n]=0,!1}}let Yn=null,ma,Ri=new WeakMap;const co=5,fo=6;let _h=0;function s_(e,n){return Yn=e,ma=n,Ri=new WeakMap,()=>{Yn===e&&(Yn=null,ma=void 0,Ri=new WeakMap)}}function gh(e,n,t,i,a){if(!rt||!Yn||n.distanceToSquared(t)<co*co)return!1;let r=Ri.get(e);return r||Ri.set(e,r={behind:new mh(Yn,ma),hidden:!1,count:_h++%fo}),!r.hidden&&!r.behind.waiting&&++r.count%fo?!1:r.hidden=r.behind.look(n,t,i,a)}const Ki=.12,vh=.06,Sh=.3,xh=2500,Eh=.25,vn=new Ce,bi=new Ce,Mh=new At,uo=new At,Zn=new Nn,po=new WeakMap;function Th({geometry:e,skeleton:n,bindMatrix:t}){const i=po.get(e),{position:a,skinIndex:r,skinWeight:o}=e.attributes;if(i)return i;if(!a?.array?.length||!r||!o)return null;if(r.isInstancedBufferAttribute)return"loose";const u=n.boneInverses.map(g=>new Ce().setFromMatrixPosition(Mh.copy(g).invert())),h=new Float32Array(u.length);for(let g=0,m=Math.ceil(a.count/xh);g<a.count;g+=m){vn.fromBufferAttribute(a,g).applyMatrix4(t);for(let x=0;x<4;x++)if(o.getComponent(g,x)>=Eh){const f=r.getComponent(g,x);f<h.length&&(h[f]=Math.max(h[f],vn.distanceTo(u[f])))}}return po.set(e,h),h}const Ah=(e,n)=>{for(;n&&n!==e;)n=n.parent;return!!n};function Rh(e,n){const t=new Map,i=(u,h)=>{t.set(u,Math.max(t.get(u)??0,h))},a=e.matrixWorld.getMaxScaleOnAxis();let r=0,o=Ki;for(const u of n){if(u.isSkinnedMesh){const x=Th(u);if(!x)return null;if(x==="loose"){o=Math.max(o,Ki+vh);continue}r++,x.forEach((f,v)=>{const E=u.skeleton.bones[v];f&&Ah(e,E)&&i(E,f)});continue}const{parent:h,geometry:g}=u,m=h;if(h?.name!=="collar-tag"){if(!m?.isBone||!g.boundingSphere||g.isInstancedBufferGeometry){o=Ki+Sh;continue}bi.setFromMatrixPosition(m.matrixWorld),i(m,(Zn.copy(g.boundingSphere).applyMatrix4(u.matrixWorld).center.distanceTo(bi)+Zn.radius)/a)}}return r?{bones:[...t.keys()],radii:[...t.values()],over:o}:null}function bh({bones:e,radii:n,over:t},i,a,r,o){const u=a.getMaxScaleOnAxis();uo.copy(i).invert().premultiply(a),o.makeEmpty();let h=!1;for(let g=0;g<e.length;g++){const m=(n[g]+t)*u;vn.setFromMatrixPosition(e[g].matrixWorld).applyMatrix4(uo),o.min.min(bi.copy(vn).subScalar(m)),o.max.max(bi.copy(vn).addScalar(m)),h||(Zn.center.copy(vn),Zn.radius=m,h=r.intersectsSphere(Zn))}return h?o:null}const pn=512,ei=pn/4,en={value:Ua(ei*4)};function Ua(e){const n=Math.ceil(e*4/pn);return new La(new Float32Array(pn*n*4),pn,n,$t,Ft)}const ti=[];function wh(e,n){let t=0;for(let i=0;i<t+n;i++)ti[i]&&(t=i+1);if(t+n>pn)throw new Error("Too many rows of corners");for(let i=t;i<t+n;i++)ti[i]=e;return e.addEventListener("dispose",()=>ms(e)),t}function ms(e){ti.forEach((n,t)=>{n===e&&(ti[t]=null)})}let Sn=ei;function Ch(){Sn=ei}function Ph(e){const n=Sn,{value:t}=en;return Sn+=e,Sn*4>t.image.width*t.image.height&&(en.value=Ua(Math.ceil(Sn*1.5)),en.value.image.data.set(t.image.data),t.dispose()),en.value.needsUpdate=!0,n}const _s=()=>en.value.image.data;function Lh(e,n){_s()[e*4]=n*4}function yh(){en.value.dispose(),en.value=Ua(ei*4),ti.length=0,Sn=ei}const Dh=`
  uniform highp sampler2D tPlaces;
  vec4 placePart(int i) { return texelFetch(tPlaces, ivec2(i % ${pn}, i / ${pn}), 0); }
  mat4 placeOf(float row, int copy) { int i = int(placePart(int(row + 0.5)).x + 0.5) + copy * 4; return mat4(placePart(i), placePart(i + 1), placePart(i + 2), placePart(i + 3)); }`,on=30;let Tn=!0;const Uh=()=>Tn?"if (mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) < 0.5) discard;":"",Nh=.12,ho=new Map;function l_(e){const n=e?.polygonOffset?[e.polygonOffsetFactor,e.polygonOffsetUnits]:[0,0],t=n.join(),i=ho.get(t);if(i)return i;const a=new Pa({polygonOffset:n[1]>0,polygonOffsetFactor:n[0],polygonOffsetUnits:n[1]});return a.customProgramCacheKey=()=>`body depth ${a.polygonOffset}`,a.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float aThin; varying float vThin;`).replace("#include <project_vertex>",`#include <project_vertex>
vThin = aThin;${a.polygonOffset?"":` gl_Position.z -= aThin * ${Nh.toFixed(3)} * projectionMatrix[2].z;`}`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vThin;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vThin > 0.5) { ${Uh()} }`)},ho.set(t,a),a}function c_(e){return e.userData.thin=!0,e}function Ih(e){const n=(v,E)=>{const P=e.createShader(v);return e.shaderSource(P,`#version 300 es
precision highp float; precision highp sampler2DShadow; ${E}`),e.compileShader(P),P},t=e.createProgram(),i=n(e.VERTEX_SHADER,"void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0.0, 1.0); }"),a=n(e.FRAGMENT_SHADER,"uniform sampler2DShadow tFar; out vec4 seen; void main() { seen = vec4(texture(tFar, vec3(0.5, 0.5, 0.4)), texture(tFar, vec3(0.5, 0.5, 0.6)), 0.0, 1.0); }");e.attachShader(t,i),e.attachShader(t,a),e.linkProgram(t);const r=(v,E)=>{const P=e.createTexture();e.bindTexture(e.TEXTURE_2D,P);for(const l of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,l,E);return e.texStorage2D(e.TEXTURE_2D,1,v,4,4),P},o=(v,E)=>{const P=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,P),e.framebufferTexture2D(e.FRAMEBUFFER,v,e.TEXTURE_2D,E,0),P},u=r(e.DEPTH_COMPONENT16,e.LINEAR),h=r(e.RGBA8,e.NEAREST),g=e.createVertexArray(),m=o(e.DEPTH_ATTACHMENT,u),x=new Uint8Array(4);e.viewport(0,0,4,4),e.clearDepth(.5),e.clear(e.DEPTH_BUFFER_BIT);const f=o(e.COLOR_ATTACHMENT0,h);e.bindTexture(e.TEXTURE_2D,u),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL),e.useProgram(t),e.bindVertexArray(g),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.drawArrays(e.TRIANGLES,0,3),e.readPixels(1,1,1,1,e.RGBA,e.UNSIGNED_BYTE,x),e.clearDepth(1);for(const v of[m,f])e.deleteFramebuffer(v);for(const v of[u,h])e.deleteTexture(v);for(const v of[i,a])e.deleteShader(v);return e.deleteProgram(t),e.deleteVertexArray(g),x[0]>200&&x[1]<50}function f_(e){try{Tn=Ih(e.getContext())&&!(oc&&new URLSearchParams(location.search).has("nocompare"))}catch{Tn=!1}e.resetState(),e.shadowMap.type=Tn?Kn:ec}function d_(e){const{shadow:n}=e,{x:t,y:i}=n.mapSize,a=new Ln(t,i,Jn);a.compareFunction=Tn?Ca:null,a.minFilter=a.magFilter=Tn?Lt:Tt,n.map=new Gt(t,i,{depthTexture:a,format:Vo}),n.camera.layers.enable(on),n.camera.updateProjectionMatrix()}const Fh=5,Oh=.35,mo=14,Bh=1.5,Gh=8,_a=300,Hh=.3;let wi=new WeakMap,Ot=1,Vh=0,An=!0,gs=null,Rn=[],fn=[],Yi=0;const _o=new Ce(1/0,0,0),Vn=new Ce,kn=new Ce,vs=()=>({box:new Ui,query:null,asked:0,queued:!1,hidden:!1,wanted:0,next:0,late:!1});let Qt=vs();function kh(e){if(Ot++,!rt||!An)return;const n=e.distanceTo(_o)>Bh;if(_o.copy(e),n){fn=[],wi=new WeakMap;for(const i of Rn.flat())i.late=!0}const t=performance.now();Wh(),Yi+=performance.now()-t,Ot%_a===0&&(Yi>Hh*_a&&(An=!1),Yi=0),An||(Rn=[],fn=[],wi=new WeakMap)}function Wh(){for(;Rn.length;){const e=Rn[0],n=Ot-e[0].asked,t=gs;if(n<2)return;if(!t.getQueryParameter(e[e.length-1].query,t.QUERY_RESULT_AVAILABLE)){if(n>Gh)for(const i of e)i.hidden=!1,i.late=!0;return}Rn.shift();for(const i of e){const a=!!t.getQueryParameter(i.query,t.QUERY_RESULT);i.asked=0,i===Qt?a||(An=!1):i.late||(i.hidden=!a),i.late=!1}}}function zh(e,n,t){if(!rt||!An)return!1;let i=wi.get(e);return i||(wi.set(e,i=vs()),i.next=Ot+Vh++%mo),i.wanted<Ot-1&&(i.hidden=!1,i.late=i.asked>0),i.wanted=Ot,t.distanceToPoint(n)<Fh?i.hidden=!1:(!i.asked&&!i.queued&&(i.hidden||Ot>=i.next)&&(i.queued=!0,i.box.copy(t).expandByScalar(Oh),i.next=Ot+mo,fn.push(i)),i.hidden)}function u_(e){const n=new Di,t=new tc,i=new WeakMap;t.setAttribute("position",n.attributes.position).setIndex(n.index),t.instanceCount=0;const a=new yt(t,new nn({uniforms:{uMiddle:{value:new Ce},uSize:{value:new Ce}},colorWrite:!1,depthWrite:!1,side:It,vertexShader:"uniform vec3 uMiddle, uSize; void main() { gl_Position = projectionMatrix * viewMatrix * vec4(uMiddle + position * uSize, 1.0); }",fragmentShader:"void main() { gl_FragColor = vec4(0.0); }"}));return a.name="sight",a.frustumCulled=!1,a.raycast=()=>{},a.renderOrder=1e4,a.onAfterRender=(r,o,u)=>{if(u!==e||!fn.length||!An)return;const h=gs=r.getContext(),g=h.getParameter(h.CURRENT_PROGRAM);Ot>=Qt.next&&!Qt.asked&&(Qt.next=Ot+_a,Qt.box.setFromCenterAndSize(kn.set(0,0,-2*e.near).applyMatrix4(u.matrixWorld),Vn.setScalar(.7*e.near)),fn.push(Qt));let m=i.get(g);m||i.set(g,m=["uMiddle","uSize"].map(f=>h.getUniformLocation(g,f)));const x=[];for(const f of fn)f.queued=!1,f.query??=h.createQuery(),f.query&&(f.box.getCenter(kn),f.box.getSize(Vn),h.uniform3f(m[0],kn.x,kn.y,kn.z),h.uniform3f(m[1],Vn.x,Vn.y,Vn.z),f===Qt&&h.depthFunc(h.ALWAYS),h.beginQuery(h.ANY_SAMPLES_PASSED_CONSERVATIVE,f.query),h.drawElements(h.TRIANGLES,36,h.UNSIGNED_SHORT,0),h.endQuery(h.ANY_SAMPLES_PASSED_CONSERVATIVE),f===Qt&&h.depthFunc(h.LEQUAL),r.info.update(36,h.TRIANGLES,1),f.asked=Ot,x.push(f));x.length&&Rn.push(x),fn.length=0},a}const tn=1024,ga=new Map;let xn=0;const ni={value:Na(1)};function Na(e){const n=new La(new Uint32Array(tn*e*4),tn,e,ya,rn);return n.needsUpdate=!0,n}const Ci=e=>e.attributes.position?.array.length>0&&!e.isInstancedBufferGeometry&&!e.groups.length&&Object.keys(e.attributes).every(n=>n==="position"||n==="normal"||n==="aSkin")&&!!e.attributes.normal&&(!e.index||e.index.array.length>0),Bt=e=>e.index?.count??e.attributes.position.count,Ss=e=>!!e.attributes.aSkin,xs=(e,n)=>e.attributes.position.count===n.attributes.position.count&&!!e.index&&e.index.count===n.index?.count&&e.index.array.every((t,i)=>t===n.index.array[i]),Xh=e=>Ss(e)?Bt(e)>240?1.3:2.2:Bt(e)>240?1.4:5;function qh(e){const n=[];for(const t of[...new Set(e)].sort((i,a)=>Bt(a)-Bt(i))){const i=Ci(t)&&n.find(([a])=>Ci(a)&&(xs(a,t)||Bt(a)<500&&Bt(a)<Xh(a)*Bt(t)));i?i.push(t):n.push([t])}return n}function $h(e,n){const[t]=e,i=new Map,a=[],r=[];if(e.length<2)return{shape:t,rows:[{first:0,count:Bt(t),row:0}],ways:i.set(t,[0,1])};const o=new Un,u=qh(e),h=wh(o,u.length),g=[];for(const x of u){const[f]=x,v=x.every(c=>xs(f,c)),E=v?f.attributes.position.count:Math.max(...x.map(Bt)),P={first:r.length,count:v?Bt(f):E,row:h+a.length},l=g.length/2;for(const c of x)i.set(c,[a.length,Kh(c,v,E,n)]);for(let c=0;c<P.count;c++)r.push(l+(v&&f.index?f.index.getX(c):c));for(let c=0;c<E;c++)g.push(P.row,l);a.push(P)}const m=new an(new Float32Array(g),2);o.setAttribute("position",m),o.setAttribute("normal",m),o.setIndex(new an(m.count>65535?new Uint32Array(r):new Uint16Array(r),1)),o.boundingSphere=t.boundingSphere??new Nn;for(const x of e)x.dispose();return{shape:o,rows:a,ways:i}}function Kh(e,n,t,i){const{position:a,normal:r,aSkin:o}=e.attributes,u=i?2:1,h=`${e.uuid} ${n?0:t} ${u}`,g=ga.get(h);if(g!==void 0)return g;const m=xn;xn+=t*u;let{value:x}=ni;if(xn>x.image.height*tn){const E=x;x=ni.value=Na(Math.ceil(xn*1.5/tn)),x.image.data.set(E.image.data),E.dispose()}const f=x.image.data,v=new Float32Array(f.buffer);for(let E=0;E<t;E++){const P=(m+E*u)*4,l=n?E:Math.min(E,Bt(e)-1),c=n?E:e.index?e.index.getX(l):l,T=r.getX(c),D=r.getY(c),b=r.getZ(c),C=Math.abs(T)+Math.abs(D)+Math.abs(b)||1,_=T/C,s=b/C,S=D<0,O=S?(1-Math.abs(s))*(_<0?-1:1):_,R=S?(1-Math.abs(_))*(s<0?-1:1):s;v[P]=a.getX(c),v[P+1]=a.getY(c),v[P+2]=a.getZ(c),f[P+3]=Math.round(O*32767)&65535|Math.round(R*32767)<<16,i&&o&&(f[P+4]=[0,1,2,3].reduce((U,H)=>U|Math.round(o.getComponent(c,H)*255)<<H*8,0))}return x.needsUpdate=!0,ga.set(h,m+2),m+2}function Yh(){xn&&(ni.value.dispose(),ni.value=Na(1),ga.clear(),xn=0,yh())}const va="attribute vec4 aSkin;",Zh=`#define SKINNED
${va} vec4 shapeSkin;
`,jh=`
#ifdef SKINNED
  #define STEP 2
#else
  #define STEP 1
#endif
#ifdef USE_INSTANCING
  uniform highp usampler2D tShapes; vec3 shapePoint, shapeNormal; mat4 shapePlace;${Dh}
  // The last number of the place is 1 for a normal copy, and less than 0 when the place lies in a picture
  void shape() {
    #ifdef SKINNED
      shapeSkin = aSkin;
    #endif
    shapePlace = instanceMatrix; shapePoint = position; shapeNormal = normal;
    if (shapePlace[3].w < 0.0) shapePlace = placeOf(position.x, gl_InstanceID);
    if (shapePlace[3].w > 1.5) {
      int i = int(shapePlace[3].w + 0.5) - 2 + (gl_VertexID - int(position.y + 0.5)) * STEP; uvec4 t = texelFetch(tShapes, ivec2(i % ${tn}, i / ${tn}), 0); vec2 n = unpackSnorm2x16(t.w);
      shapePoint = uintBitsToFloat(t.xyz); shapeNormal = vec3(n.x, 1.0 - abs(n.x) - abs(n.y), n.y); shapePlace[3].w = 1.0;
      if (shapeNormal.y < 0.0) shapeNormal.xz = (1.0 - abs(shapeNormal.zx)) * vec2(shapeNormal.x < 0.0 ? -1.0 : 1.0, shapeNormal.z < 0.0 ? -1.0 : 1.0);
      shapeNormal = normalize(shapeNormal);
      #ifdef SKINNED
        i++; uint four = texelFetch(tShapes, ivec2(i % ${tn}, i / ${tn}), 0).x; shapeSkin = vec4(uvec4(four, four >> 8u, four >> 16u, four >> 24u) & 255u) / 255.0;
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
`,go=new WeakSet;function vo(e){if(go.has(e))return e;go.add(e);const n=e.onBeforeCompile,t=e.customProgramCacheKey();return e.onBeforeCompile=(i,a)=>{n.call(e,i,a),i.uniforms.tShapes=ni,i.uniforms.tPlaces=en;const r=i.vertexShader.includes(va);i.vertexShader=(r?Zh:"")+jh+i.vertexShader.replace(r?va:"","").replace(/void main\(\)\s*\{/,`$&
#ifdef USE_INSTANCING
shape();
#endif
`)},e.customProgramCacheKey=()=>`${t} shapes`,e.needsUpdate=!0,e}const qt=new Map,Kt=new Set,Zi=8,Sa=7;function Qh(e,n,t){const i=new Map,a=[];for(let m=0;m<n.length;m++){if(t(m)){a.push(m);continue}const x=e[m*4+3],f=`${Math.floor(e[m*4]/Zi)} ${Math.floor(e[m*4+1]/Zi)} ${Math.floor(e[m*4+2]/Zi)} ${x<.06?0:x<.15?1:x<.4?2:3}`,v=i.get(f);v?v.push(m):i.set(f,[m])}const r=[...a.length?[a]:[],...i.values()],o=new Int32Array(n.length),u=new Int32Array(r.length+1),h=new Float64Array(r.length*Sa);let g=0;return r.forEach((m,x)=>{u[x]=g;let f=0,v=0,E=0;for(const D of m)o[g++]=D,f+=e[D*4]/m.length,v+=e[D*4+1]/m.length,E+=e[D*4+2]/m.length;let P=0,l=0,c=0,T=0;for(const D of m){const b=Math.hypot(e[D*4]-f,e[D*4+1]-v,e[D*4+2]-E),C=e[D*4+3];P=Math.max(P,b),l=Math.max(l,b+C),c=Math.max(c,C),T=Math.max(T,n[D])}h.set(x||!a.length?[f,v,E,l+.01,P+.01,c*1.001,T*1.001]:[0,0,0,1/0,1/0,1/0,1/0],x*Sa)}),u[r.length]=g,{order:o,starts:u,balls:h}}const Jh=.075,em=.022,ji=.009,Pi=rt?.003:3e-4,tm=.014,nm=rt?.05:0,im=new Pa,En=new At,am=new At,it=new Nn,dn=new ri,$n=new ri,Ia=e=>[e.userData.far].flat()[0],xa=e=>e.userData.shade??Ia(e)??e,So=e=>{const n=[e,...[e.userData.far??[]].flat()];return[0,1,2,3].map(t=>n[Math.min(t,n.length-1)])},zt=5;function p_(e){e.updateWorldMatrix(!0,!0);const n=[...qt].filter(([_])=>{for(let s=_;s;s=s.parent)if(s===e)return!0;return!1}),t=new At().copy(e.matrixWorld).invert(),i=[],a=n.flatMap(([,_])=>_.greats);for(const[_,s]of n)s.open(),qt.delete(_);e.traverse(_=>{const s=_;s.isInstancedMesh?s.userData.still&&s.count&&i.push(s):s.isMesh&&Ia(s.geometry)&&s.geometry.userData.size&&!s.userData.still&&!a.some(S=>S.mesh===s)&&a.push(rm(s))});const r=new Map,o=_=>_.material,u=(_,s)=>{const S=s?`shadow ${o(_).shadowSide??o(_).side}`:`${o(_).uuid} ${_.receiveShadow}`;r.has(S)||r.set(S,{first:_,name:_.name,dark:s,copies:new Map,found:new Map});const O=r.get(S);return O.name!==_.name&&(O.name=""),O},h=(_,s,S)=>{_.copies.set(s,(_.copies.get(s)??0)+S)};for(const _ of i){for(const s of new Set(So(_.geometry)))h(u(_,!1),s,_.count);_.castShadow&&h(u(_,!0),xa(_.geometry),_.count)}const g=[],m=[],x=new Set;for(const{first:_,name:s,dark:S,copies:O,found:R}of r.values()){const U=[...O.keys()],H=U.filter(Ci),y=!S&&H.some(Ss)?H:[];for(const G of[H.filter(q=>!y.includes(q)),y,...U.filter(q=>!Ci(q)).map(q=>[q])]){if(!G.length)continue;const{shape:q,rows:Y,ways:V}=$h(G,G===y),Z=new da(q,_.material,G.reduce((ee,_e)=>ee+O.get(_e),0)),$={mesh:Z,rows:Y.map(ee=>({...ee,mesh:Z,copies:0,from:0,next:0})),far:!1};G.length>1&&(vo(_.material),x.add(q)),Z.instanceMatrix.setUsage(nc),Z.boundingSphere=new Nn,Z.frustumCulled=!1,Z.receiveShadow=_.receiveShadow,Z.name=s||(S?"shadows of copies":"copies"),Z.userData.chosen=!0,S&&(Z.castShadow=!0,Z.layers.set(on),Z.customDepthMaterial=vo(im)),$.rows.length>1&&(Z[S?"onAfterShadow":"onAfterRender"]=ee=>vm(ee,$)),e.add(Z);for(const[ee,[_e,Ee]]of V)R.set(ee,[m.length+_e,Ee]);g.push($),m.push(...$.rows)}}const f=i.reduce((_,s)=>_+s.count,0),v=new Float32Array(f*16),E=new Float32Array(f*4),P=new Float32Array(f),l=new Int16Array(f*zt).fill(-1),c=new Float32Array(f*zt).fill(1),T=[];let D=0;for(const _ of new Set(i.map(s=>s.geometry)))for(const s of i){if(s.geometry!==_)continue;_.boundingSphere||_.computeBoundingSphere();const S=D,O=[...So(_).map(U=>u(s,!1).found.get(U)),...s.castShadow?[u(s,!0).found.get(xa(_))]:[]],R=(_.userData.size??_.boundingSphere.radius)/_.boundingSphere.radius;for(let U=0;U<s.count;U++,D++)s.getMatrixAt(U,En),En.premultiply(am.multiplyMatrices(t,s.matrixWorld)).toArray(v,D*16),it.copy(_.boundingSphere).applyMatrix4(En.premultiply(e.matrixWorld)),E.set([...it.center,it.radius],D*4),P[D]=it.radius*R,O.forEach(([H,y],G)=>{(G<zt-1||it.radius>nm)&&(l[D*zt+G]=H,c[D*zt+G]=y)});T.push({shape:_,material:o(s),from:S,to:D,dark:s.castShadow,lit:s.receiveShadow,moves:s.userData.moves}),s.userData.moves?.((U,H)=>{H.toArray(v,(S+U)*16),it.copy(_.boundingSphere).applyMatrix4(En.multiplyMatrices(e.matrixWorld,H)),E.set([...it.center,it.radius],(S+U)*4),P[S+U]=it.radius*R}),s.removeFromParent(),s.dispose()}const b=()=>{for(const{mesh:_}of g)_.removeFromParent(),_.dispose(),x.has(_.geometry)&&_.geometry.dispose();for(const{shape:_,material:s,from:S,to:O,dark:R,lit:U,moves:H}of T){const y=new da(_,s,O-S);y.instanceMatrix.array.set(v.subarray(S*16,O*16)),y.castShadow=R,y.receiveShadow=U,y.userData.still=!0,y.userData.moves=H,e.add(y),y.updateWorldMatrix(!1,!1)}},C=new Uint8Array(f);for(const{from:_,to:s,material:S,moves:O}of T)(O||S.transparent)&&C.fill(1,_,s);return qt.set(e,{places:v,balls:E,sizes:P,runs:T,drawings:g,rows:m,which:l,start:c,picks:new Int32Array(f*2),heaps:Qh(E,P,_=>C[_]>0),greats:a,open:b}),()=>{qt.delete(e);for(const{mesh:_}of g)ms(_.geometry);for(const _ of a)_.near.dispose(),_.far.dispose();qt.size||Yh()}}function rm(e){const n=e.geometry,t=Ia(n);n.boundingBox||n.computeBoundingBox();let i=null;return e.castShadow&&(i=new yt(xa(n),e.material),i.castShadow=!0,i.customDepthMaterial=e.customDepthMaterial,i.layers.set(on),i.name=e.name,e.castShadow=!1,e.add(i),i.updateMatrixWorld()),{mesh:e,dark:i,near:n,far:t,box:n.boundingBox.clone().applyMatrix4(e.matrixWorld),size:n.userData.size}}function h_(e){return[...qt].flatMap(([n,{runs:t,places:i}])=>t.filter(a=>a.material===e).map(({shape:a,from:r,to:o})=>{const u=new da(a,e,0);return u.instanceMatrix=new Jo(i.subarray(r*16,o*16),16),u.count=o-r,u.matrixWorld.copy(n.matrixWorld),u}))}function m_(e,n,t){if(!rt)return[n,t];const i=[n,t].map(o=>new Jo(new Float32Array(o.array.length),4)),a=e.geometry,r={choose(o,u,h,g){const[m,x]=i.map(E=>E.array),f=[n.array,t.array];let v=0;for(let E=0;E<m.length;E+=4){const P=m[E+3];if(P&&(it.center.set(m[E],m[E+1]+P*.5,m[E+2]),it.radius=P*1.3,!(it.radius<it.center.distanceTo(h)*g*Pi||!o.intersectsSphere(it)))){for(let l=0;l<4;l++)f[0][v+l]=m[E+l],f[1][v+l]=x[E+l];v+=4}}a.instanceCount=v/4,e.visible=v>0;for(const E of[n,t])E.clearUpdateRanges(),E.addUpdateRange(0,v),E.needsUpdate=!0}};return Kt.add(r),a.addEventListener("dispose",()=>{Kt.delete(r)}),i}const ii=new Set;function __(e){ii.add(new WeakRef(e))}function g_(e){e.userData.joint?.whole();for(const{mesh:n,main:t,dark:i}of e.userData.parts??[])t&&!e.userData.joint?.has(n)&&n.layers.enable(0),i&&(n.castShadow=!0)}const om=[[/(Cometail|Eclipsowl|Frostruff|Icequill|Slipstreak|Solbark|Sunsqueak|Umbrapaw)_Claws/,.016],[/collar-band/,.025],[/Frostruff_Breath/,.014],[/(Cloudove|Coronix)_Feet/,.032],[/Sunsqueak_Seeds/,.05],[/Embergecko_(Soft|Crystals)/,.06],[/Cryolphin_Trail/,.075],[/^Parts$/,.016]],sm=2.6,lm=.004,Es=new Ce,Ms=new Ce,Ea=new Ce,cm=1.9;let fm=0;const Ts=new At,Qi=new Ui,dm=new Ce;function um(e,n,t){if(!bh(n,Ts,e.matrixWorld,dn,Qi))return!1;const{min:i,max:a}=Qi;return!gh(e,t,dm.set((i.x+a.x)/2,i.y,(i.z+a.z)/2),Math.max(a.x-i.x,a.z-i.z)/2,a.y-i.y)&&!zh(e,t,Qi)}function pm(e,n){for(const t of ii){const i=t.deref();if(!i){ii.delete(t);continue}if(!i.parent||!i.visible)continue;Ts.copy(i.matrixWorld),i.updateWorldMatrix(!0,!1);const{userData:a}=i,r=i.matrixWorld.getMaxScaleOnAxis();if(!a.parts||--a.fresh<0){const f=!a.parts;a.room=rt&&!f?Rh(i,a.parts.filter(v=>v.main).map(v=>v.mesh)):null,a.parts=mm(i,a.parts),a.fresh=f?fm++%8:40}it.center.setFromMatrixPosition(i.matrixWorld);const o=Math.max(.01,it.center.distanceTo(e))*n/r;it.center.y+=.5*r,it.radius=cm*r;const u=dn.intersectsSphere(it)&&(!a.room||um(i,a.room,e)),h=$n.intersectsSphere(it)&&Fi(e),g=u?hm(a.parts,e):1;rh(i,!u&&!h);const{elements:m}=i.matrixWorld,x=u?Ms.set(e.x-m[12],0,e.z-m[14]).normalize().dot(Ea.set(m[8],0,m[10]).normalize()):1;for(const f of a.parts){const{mesh:v,mesh:{layers:E}}=f;if(f.main){const P=u&&f.radius>=o*lm&&(f.trunk?x:g)>f.face&&!(rt&&(f.shut&&o>sm&&f.shut.value<.02||f.below?.value===1));f.joined?a.joint.want(v,P):P?E.enable(0):E.disable(0)}(v.castShadow?!h:f.dark&&h)&&(v.castShadow=h,f.dark=!h),f.main&&(v.castShadow&&!E.isEnabled(0)?E.enable(on):E.disable(on))}a.joint?.list()}}function hm(e,n){const{skeleton:t,geometry:i}=(e.find(o=>/Nose/.test(o.mesh.name))??e.find(o=>o.face>-1&&o.mesh.isSkinnedMesh))?.mesh??{};if(!t||!i?.attributes.skinIndex)return 1;const a=i.attributes.skinIndex.getX(0),r=t.bones[a];return r?(r.updateWorldMatrix(!0,!1),Ea.set(0,0,1).transformDirection(En.multiplyMatrices(r.matrixWorld,t.boneInverses[a])),Ea.dot(Ms.copy(n).sub(Es.setFromMatrixPosition(r.matrixWorld)).normalize())):1}function mm(e,n=[]){const t=[],i=new Map(n.map(r=>[r.mesh,r])),a=e.userData.joint;return e.traverse(r=>{const o=r,{geometry:u}=o;if(!o.isMesh||o===a?.mesh)return;if(i.has(o)){t.push(i.get(o));return}const h=!!a?.has(o),g=h||o.layers.isEnabled(0),m=u.isInstancedBufferGeometry;if(!g&&!o.layers.isEnabled(on))return;!u.boundingSphere&&!m&&u.computeBoundingSphere();const x=rt&&om.find(([v])=>v.test(o.name))?.[1],f=x||(m?1/0:u.userData.size??u.boundingSphere.radius);t.push({mesh:o,radius:f<.16?f:1/0,main:g,joined:h,dark:!1,face:/Claws/.test(o.name)?o.userData.allRound?-2:-.75:/Nose|Mouth/.test(o.name)||o.parent?.name==="collar-tag"?-.5:/Eyes|Lids/.test(o.name)&&_m.test(o.name)?-.86:-2,trunk:/Claws/.test(o.name)||o.parent?.name==="collar-tag",shut:/Lids/.test(o.name)&&o.material.userData?.shut||null,below:o.userData.underClothes})}),t}const _m=/Solbark|Frostruff|Umbrapaw|Nebuletta/,Ma=new Ce(0,-1,0),As=new Ce;let Rs=1;const v_=e=>e.radius>=As.distanceTo(e.center)*Rs*Pi&&dn.intersectsSphere(e),un=new Float64Array(24),Ji=new Float64Array(24),bs=new Float64Array(6);function xo({planes:e},n){e.forEach(({normal:t,constant:i},a)=>{n[a*4]=t.x,n[a*4+1]=t.y,n[a*4+2]=t.z,n[a*4+3]=i})}function di(e,n,t,i,a){for(let r=0;r<24;r+=4)if(e[r]*n+e[r+1]*t+e[r+2]*i+e[r+3]<-a)return!1;return!0}function Fi(e,{center:n,radius:t}=it){return ws(e.y,n.x,n.y,n.z,t)}function ws(e,n,t,i,a){const r=Math.max(0,Math.min(90,(t-e+12)/Math.max(.05,-Ma.y)));for(let o=0,u=0;u<6;o+=4,u++){const h=un[o]*n+un[o+1]*t+un[o+2]*i+un[o+3];if(!(Math.max(h,h+bs[u]*r)>-a))return!1}return!0}const gm=780,S_=e=>Math.min(2,Math.max(1,gm/e));function x_(e,n,t=1){if(sh(),!rt&&!ii.size&&!qt.size&&!Kt.size)return;e.updateMatrixWorld(),n.updateMatrixWorld(),n.target.updateMatrixWorld(),n.shadow.updateMatrices(n),$n.copy(n.shadow.getFrustum()),dn.setFromProjectionMatrix(En.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),kh(e.position);const i=e.position,a=Rs=Math.tan(e.fov*Math.PI/360)*t;As.copy(i),Ma.setFromMatrixPosition(n.target.matrixWorld).sub(Es.setFromMatrixPosition(n.matrixWorld)).normalize(),xo(dn,un),xo($n,Ji);for(let r=0;r<6;r++)bs[r]=dn.planes[r].normal.dot(Ma);ii.size&&pm(i,a);for(const r of Kt)r.choose(dn,$n,i,a);Ch();for(const[r,o]of qt){if(r.userData.away)continue;const{balls:u,sizes:h,rows:g,which:m,picks:x,greats:f,heaps:{order:v,starts:E,balls:P}}=o;let l=0;for(const b of g)b.copies=0;const{x:c,y:T,z:D}=i;for(let b=0,C=0;b<E.length-1;b++,C+=Sa){const _=P[C],s=P[C+1],S=P[C+2],O=P[C+3],R=P[C+5],U=Math.max(0,Math.sqrt((_-c)**2+(s-T)**2+(S-D)**2)-P[C+4])*a,H=O===1/0,y=H||(!rt||R>U*ji)&&di(Ji,_,s,S,O),G=H||R>=U*Pi&&di(un,_,s,S,O);if(!(!y&&!G))for(let q=E[b];q<E[b+1];q++){const Y=v[q],V=u[Y*4],Z=u[Y*4+1],$=u[Y*4+2],ee=u[Y*4+3],_e=h[Y],Ee=V-c,He=Z-T,X=$-D,ue=Math.max(.01,Math.sqrt(Ee*Ee+He*He+X*X))*a;let me=Y*zt+4;y&&m[me]>=0&&(!rt||ee>ue*ji)&&di(Ji,V,Z,$,ee)&&(!rt||ws(T,V,Z,$,ee))&&(g[m[me]].copies++,x[l++]=me),!(!G||ee<ue*Pi||!di(un,V,Z,$,ee))&&(me=Y*zt+(_e>=ue*Jh?0:_e>=ue*em?1:_e>=ue*ji?2:3),g[m[me]].copies++,x[l++]=me)}}Cs(o,l,!0);for(const b of f)b.mesh.geometry=b.size<Math.max(.01,b.box.distanceToPoint(i))*a*tm?b.far:b.near,b.dark&&(b.box.getBoundingSphere(it),b.dark.visible=$n.intersectsBox(b.box)&&Fi(i))}}function E_(){for(const e of Kt)e.drawAll?.();for(const e of qt.values()){const{rows:n,which:t,sizes:i,picks:a}=e;for(const r of n)r.mesh.castShadow||(r.copies=0);for(let r=0;r<i.length;r++)n[t[r*zt]].copies++,a[r]=r*zt;Cs(e,i.length,!1)}}function Cs({places:e,drawings:n,rows:t,which:i,start:a,picks:r},o,u){for(const g of n){const{mesh:m,rows:x}=g;if(m.castShadow&&!u)continue;let f=0;for(const E of x)E.from=E.next=f,f+=E.copies;if(m.visible=f>0,x.length>1&&Ei){if(g.far||(g.far=!0,m.instanceMatrix.array.fill(-1),m.instanceMatrix.clearUpdateRanges(),m.instanceMatrix.needsUpdate=!0),!f)continue;const E=Ph(f),P=x.filter(l=>l.copies);for(const l of P)Lh(l.row,l.from=l.next=E+l.from);m.geometry.setDrawRange(P[0].first,P[0].count),m.count=P.length>1?0:f;continue}const v=x.find(E=>E.copies)??x[0];x.length>1&&m.geometry.setDrawRange(v.first,v.count),m.count=v.copies,f&&(m.instanceMatrix.clearUpdateRanges(),m.instanceMatrix.addUpdateRange(0,f*16),m.instanceMatrix.needsUpdate=!0)}const h=_s();for(let g=0;g<o;g++){const m=r[g],x=t[i[m]];Sm(e,Math.floor(m/zt)*16,x.mesh.instanceMatrix.array[15]<0?h:x.mesh.instanceMatrix.array,x.next++,a[m])}}const Eo=new WeakMap;let Ei,Wn=new Int32Array(32),ui=new Int32Array(32),pi=new Int32Array(32);function vm(e,{mesh:n,rows:t,far:i}){Ei===void 0&&(Ei=e.extensions.has("WEBGL_multi_draw")?e.extensions.get("WEBGL_multi_draw"):null);const a=e.getContext(),r=t.findIndex(x=>x.copies),o=t.filter((x,f)=>x.copies&&f>r);if(!o.length)return;const u=n.geometry.index.array.BYTES_PER_ELEMENT;if(i){t.length>Wn.length&&([Wn,ui,pi]=[Wn,ui,pi].map(()=>new Int32Array(t.length)));let x=0,f=0;for(const v of t)v.copies&&(Wn[x]=v.count,ui[x]=v.first*u,pi[x++]=v.copies,f+=v.count*v.copies);Ei.multiDrawElementsInstancedWEBGL(a.TRIANGLES,Wn,0,u>2?a.UNSIGNED_INT:a.UNSIGNED_SHORT,ui,0,pi,0,x),e.info.update(f,a.TRIANGLES,1);return}const h=a.getParameter(a.CURRENT_PROGRAM);let g=Eo.get(h);if(g===void 0&&Eo.set(h,g=a.getAttribLocation(h,"instanceMatrix")),g<0)return;const m=x=>{for(let f=0;f<4;f++)a.vertexAttribPointer(g+f,4,a.FLOAT,!1,64,x*64+f*16)};a.bindBuffer(a.ARRAY_BUFFER,a.getVertexAttrib(g,a.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING));for(const x of o)m(x.from),a.drawElementsInstanced(a.TRIANGLES,x.count,u>2?a.UNSIGNED_INT:a.UNSIGNED_SHORT,x.first*u,x.copies),e.info.update(x.count,a.TRIANGLES,x.copies);m(0)}function Sm(e,n,t,i,a){for(let r=0;r<15;r++)t[i*16+r]=e[n+r];t[i*16+15]=a}const ea="#include <defaultnormal_vertex>",Mo="#include <normal_fragment_begin>",mn="void main() {",Ps=e=>e.transparent&&e.side===It&&!e.forceSinglePass;function M_(e){const{material:n,onBeforeRender:t,onAfterRender:i}=e;if(!Ps(n)||!n.isMeshStandardMaterial||e.geometry.isInstancedBufferGeometry)return e;const a={vertexShader:Pt.physical.vertexShader,fragmentShader:Pt.physical.fragmentShader,uniforms:{}};if(n.onBeforeCompile(a,void 0),![a.vertexShader.includes(ea),a.fragmentShader.includes(Mo),a.vertexShader.includes(mn),a.fragmentShader.includes(mn)].every(Boolean))return e;const r=n.onBeforeCompile,o=n.customProgramCacheKey();return n.forceSinglePass=!0,n.onBeforeCompile=(u,h)=>{r.call(n,u,h),u.vertexShader=u.vertexShader.replace(mn,`flat varying int vCopy;
${mn}
vCopy = gl_InstanceID;`).replace(ea,`${ea}
if (gl_InstanceID == 0) transformedNormal = - transformedNormal;`),u.fragmentShader=u.fragmentShader.replace(mn,`flat varying int vCopy;
${mn}
if ((vCopy == 0) == gl_FrontFacing) discard;`).replace(Mo,()=>ye.normal_fragment_begin.replace("gl_FrontFacing","true"))},n.customProgramCacheKey=()=>`${o} one pass`,e.onBeforeRender=(...u)=>{t.apply(e,u),Object.assign(u[3],{isInstancedBufferGeometry:!0,instanceCount:2})},e.onAfterRender=(...u)=>{const h=u[3];delete h.isInstancedBufferGeometry,delete h.instanceCount,i.apply(e,u)},e}function To(e){const n=Object.create(e,{_listeners:{value:void 0,writable:!0}});return e.addEventListener("dispose",()=>n.dispose()),n}function T_(e,n=0,t=!1){return rt&&(e.userData.still=!0,Object.assign(e.geometry.userData,{sway:n,fine:t})),e}function A_(e,n,t){const i=n.geometry,a=i.clone().setIndex([]);a.userData={far:i,size:t},n.geometry=a,e.geometry.userData.until=t}const xm=400,Em=240,Ta=.014,Mm=[.05,.12],Tm=.0025;class Aa{starts;counts;n=0;muted=null;constructor(n){this.starts=new Int32Array(n),this.counts=new Int32Array(n)}add(n,t){const{starts:i,counts:a}=this,r=this.n;for(const{ball:o,start:u,count:h}of n){if(!t(o))continue;const g=this.n-1;g>=r&&u-i[g]-a[g]<=Em*3?a[g]=u+h-i[g]:(i[this.n]=u,a[this.n++]=h)}}put(n,t){const{starts:i,counts:a,n:r}=this;r&&i[r-1]+a[r-1]===n?a[r-1]+=t:(i[r]=n,a[this.n++]=t)}}let gn;function Ls(e,n,t){e.setDrawRange(n.starts[0],n.counts[0]),gn&&n.n>1&&!Ps(t)&&(n.muted=Object.assign(e,{isInstancedBufferGeometry:!0,instanceCount:0}))}function Ra(e,n,t){const{starts:i,counts:a,n:r,muted:o}=n,u=o?0:1;if(o){const f=o;delete f.isInstancedBufferGeometry,delete f.instanceCount,n.muted=null}if(r<2)return;gn===void 0&&(gn=e.extensions.has("WEBGL_multi_draw")?e.extensions.get("WEBGL_multi_draw"):null);const h=e.getContext(),g=t?h.UNSIGNED_INT:h.UNSIGNED_SHORT,m=t?4:2;let x=0;for(let f=u;f<r;f++)x+=a[f],gn?i[f]*=m:h.drawElements(h.TRIANGLES,a[f],g,i[f]*m);if(gn?.multiDrawElementsWEBGL(h.TRIANGLES,a,u,g,i,u,r-u),gn)for(let f=u;f<r;f++)i[f]/=m;e.info.update(x,h.TRIANGLES,1)}function Am(e,n,t,i,a,r){const o=fh(e.attributes.position,3),u=n.length/3,h=new Float64Array(u),g=[],m=new Ui,x=new Ce,f=9;e.computeBoundingBox();const{min:v}=e.boundingBox,E=Math.max(...e.boundingBox.getSize(x).toArray(),1e-6)*1.0001;for(let l=0;l<u;l++){const c=n[l*3]*3,T=n[l*3+1]*3,D=n[l*3+2]*3;let b=0;const C=(o[c]/3+o[T]/3+o[D]/3-v.x)/E*2**f,_=(o[c+1]/3+o[T+1]/3+o[D+1]/3-v.y)/E*2**f,s=(o[c+2]/3+o[T+2]/3+o[D+2]/3-v.z)/E*2**f;for(let S=f-1;S>=0;S--)b=b*8+(C>>S&1)+(_>>S&1)*2+(s>>S&1)*4;h[l]=b*2**21+l}h.sort();const P=(l,c,T)=>{if(l>=c)return;if(c-l>xm&&T>0){const R=8**(T-1)*2097152;for(let U=l;U<c;){const H=Math.floor(h[U]/R);let y=U+1;for(;y<c&&Math.floor(h[y]/R)===H;)y++;P(U,y,T-1),U=y}return}let D=1/0,b=1/0,C=1/0,_=-1/0,s=-1/0,S=-1/0;for(let R=l;R<c;R++)for(let U=0,H=h[R]%2**21*3;U<3;U++){const y=n[H+U],G=o[y*3],q=o[y*3+1],Y=o[y*3+2];i[a+R*3+U]=t+y,G<D&&(D=G),G>_&&(_=G),q<b&&(b=q),q>s&&(s=q),Y<C&&(C=Y),Y>S&&(S=Y)}m.min.set(D,b,C),m.max.set(_,s,S);const O=m.getBoundingSphere(new Nn);O.radius+=r+.05,g.push({ball:O,start:a+l*3,count:(c-l)*3})};return P(0,u,f),g}function Rm(e,n,t){const{position:i,normal:a}=e.attributes,r=new Map,o=new Map,u=[],h=m=>m>.35?1:m<-.35?2:0,g=m=>{let x=o.get(m);if(x===void 0){const f=[Math.floor(i.getX(m)/t),Math.floor(i.getY(m)/t),Math.floor(i.getZ(m)/t),a?h(a.getX(m))+3*h(a.getY(m))+9*h(a.getZ(m)):0].join();(x=r.get(f))===void 0&&r.set(f,x=m),o.set(m,x)}return x};for(let m=0;m<n.length;m+=3){const x=g(n[m]),f=g(n[m+1]),v=g(n[m+2]);x!==f&&f!==v&&v!==x&&u.push(x,f,v)}return Uint32Array.from(u)}const bm=e=>[e.material.uuid,e.layers.mask,e.receiveShadow,e.customDepthMaterial?.uuid,e.renderOrder,...Object.entries(e.geometry.attributes).map(([n,t])=>`${n} ${t.itemSize} ${t.normalized} ${t.array.constructor.name}`).sort()].join();class wm{constructor(n,t=!1){this.below=t;const[i]=n,a=i.layers.isEnabled(0),r=l=>l.index?.array??Uint32Array.from({length:l.attributes.position.count},(c,T)=>T),o=n.map(({geometry:l})=>{const c=[l.userData.far].flat()[0],T=r(l),D=[{g:l,list:T,size:0}];if(c&&D.push({g:c,list:r(c),size:l.userData.size}),l.userData.until&&D.push({g:l,list:[],size:l.userData.until}),l.userData.fine&&a)for(const b of Mm)D.push({g:l,list:Rm(l,T,b),size:b*Ta/Tm});return D}),u=o.map(l=>[...new Set(l.map(c=>c.g))]),h=u.flat().reduce((l,c)=>l+c.attributes.position.count,0),g=new Un,m=new Uint32Array(o.flat().reduce((l,c)=>l+c.list.length,0));for(const[l,c]of Object.entries(i.geometry.attributes))g.setAttribute(l,new an(new c.array.constructor(h*c.itemSize),c.itemSize,c.normalized));let x=0,f=0;n.forEach((l,c)=>{const T=l.geometry.userData.sway,D=new Map;l.updateWorldMatrix(!0,!1);for(const C of u[c]){l.matrixWorld.equals(Lm)||C.applyMatrix4(l.matrixWorld);for(const[_,s]of Object.entries(C.attributes))g.attributes[_].array.set(s.array,x*s.itemSize);D.set(C,x),x+=C.attributes.position.count}const b=o[c].map(({g:C,list:_,size:s})=>{const S=Am(C,_,D.get(C),m,f,T);return f+=_.length,{size:s,pieces:S}});this.things.push({box:l.geometry.boundingBox.clone().expandByScalar(.1+T),levels:a?b:[],dark:l.castShadow?b[l.geometry.userData.far?1:0].pieces:[]})}),this.wide=h>65535,g.setIndex(new an(this.wide?m:new Uint16Array(m),1)),g.boundingBox=this.things.reduce((l,c)=>l.union(c.box),new Ui),g.boundingSphere=g.boundingBox.getBoundingSphere(new Nn);const v=this.things.reduce((l,c)=>l+Math.max(c.dark.length,...c.levels.map(T=>T.pieces.length)),0);this.main=new Aa(v),this.shade=new Aa(v),this.one=this.things.flatMap(l=>[...l.levels.flatMap(c=>c.pieces),...l.dark])[0];const E=To(i.material),P=()=>Object.assign(new yt(g,E),{frustumCulled:!1,name:n.length>1?"great things":i.name});this.mesh=P(),this.mesh.receiveShadow=i.receiveShadow,this.mesh.renderOrder=i.renderOrder,this.mesh.onBeforeRender=(l,c,T,D,b)=>this.begin(this.main,b),this.mesh.onAfterRender=l=>Ra(l,this.main,this.wide),n.some(l=>l.castShadow)&&(this.dark=P(),this.dark.castShadow=!0,this.dark.layers.set(on),i.customDepthMaterial&&(this.dark.customDepthMaterial=To(i.customDepthMaterial)),this.dark.onBeforeShadow=(l,c,T,D,b,C)=>this.begin(this.shade,C),this.dark.onAfterShadow=l=>Ra(l,this.shade,this.wide),this.mesh.add(this.dark))}mesh;dark=null;things=[];main;shade;wide;one;begin(n,t){const{geometry:i}=this.mesh;n.n?Ls(i,n,t):i.setDrawRange(this.one.start,this.one.count)}choose(n,t,i,a){const{main:r,shade:o,things:u,dark:h}=this;if(r.n=o.n=0,this.below){n=ym.copy(n);for(const{normal:g}of n.planes)g.y*=-1;i=Dm.set(i.x,-i.y,i.z)}for(const{box:g,levels:m,dark:x}of u){const f=Math.max(.01,g.distanceToPoint(i))*a*Ta;let v=m.length-1;for(;v>0&&m[v].size>f;)v--;m.length&&!m[v].pieces.length||(m.length&&n.intersectsBox(g)&&r.add(m[v].pieces,E=>n.intersectsSphere(E)),x.length&&t.intersectsBox(g)&&o.add(x,E=>t.intersectsSphere(E)&&Fi(i,E)))}r.n?this.mesh.layers.enable(0):this.mesh.layers.disable(0),h&&(h.visible=o.n>0)}drawAll(){this.main.n=0;for(const{levels:[n]}of this.things)n&&this.main.add(n.pieces,()=>!0);this.mesh.layers.enable(0)}}class Cm{mesh;things=[];rows;constructor(n){const t=[],i=[],[{dark:a}]=n;for(const u of n){const{attributes:{position:h},index:g}=u.mesh.geometry,m=new Map;for(const x of u.things)x.dark.length&&(this.things.push({...x,dark:x.dark.map(({ball:f,start:v,count:E})=>{const P=i.length;for(let l=v;l<v+E;l++){const c=g.getX(l);let T=m.get(c);T===void 0&&(m.set(c,T=t.length/3),t.push(h.getX(c),h.getY(c),h.getZ(c))),i.push(T)}return{ball:f,start:P,count:E}})}),x.dark=[]);u.dark.removeFromParent(),u.dark=null}const r=new Un,o=t.length/3>65535;r.setAttribute("position",new an(Float32Array.from(t),3)),r.setIndex(new an(o?Uint32Array.from(i):Uint16Array.from(i),1)),this.rows=new Aa(this.things.reduce((u,h)=>u+h.dark.length,0)),this.mesh=Object.assign(new yt(r,a.material),{name:"great shadows",castShadow:!0,frustumCulled:!1,onBeforeShadow:()=>{this.rows.n?Ls(r,this.rows,a.material):r.setDrawRange(0,0)},onAfterShadow:u=>Ra(u,this.rows,o)}),a.customDepthMaterial&&(this.mesh.customDepthMaterial=a.customDepthMaterial),this.mesh.layers.set(on)}choose(n,t,i,a){this.rows.n=0;for(const{box:r,levels:o,dark:u}of this.things){const h=o.at(-1);h&&!h.pieces.length&&h.size<=Math.max(.01,r.distanceToPoint(i))*a*Ta||t.intersectsBox(r)&&this.rows.add(u,g=>t.intersectsSphere(g)&&Fi(i,g))}this.mesh.visible=this.rows.n>0}}function Pm({dark:e}){if(!e)return null;const n=e.material,t=e.customDepthMaterial;return n.alphaTest||n.alphaMap||t&&(Object.hasOwn(t,"onBeforeCompile")||Object.hasOwn(t,"customProgramCacheKey"))?null:`${t?.uuid} ${n.shadowSide??n.side}`}const Lm=new At,ym=new ri,Dm=new Ce,ys=new WeakMap,R_=e=>ys.get(e)??e;function b_(e,n=!1){const t=new Map,i=[],a=[];e.updateWorldMatrix(!0,!0),e.traverse(u=>{const h=u;if(h.isMesh&&h.userData.still&&!Array.isArray(h.material)&&!h.isInstancedMesh){const g=bm(h);t.set(g,[...t.get(g)??[],h])}});for(const u of t.values()){const h=new wm(u,n);i.push(h),a.push(h),Kt.add(h);for(const{geometry:g}of u){g.dispose();for(const m of[g.userData.far].flat())m?.dispose()}for(const g of u)g.removeFromParent(),ys.set(g,h.mesh);e.add(h.mesh)}const r=i.map(u=>u.mesh),o=new Map;for(const u of i){const h=Pm(u);h!==null&&o.set(h,[...o.get(h)??[],u])}for(const u of o.values()){if(!rt||u.length<2)continue;const h=new Cm(u);Kt.add(h),a.push(h),e.add(h.mesh),r.push(h.mesh);for(const g of u)g.things.every(m=>!m.levels.length)&&(Kt.delete(g),g.mesh.geometry.dispose(),g.mesh.removeFromParent(),r.splice(r.indexOf(g.mesh),1))}return{meshes:r,end:()=>{for(const u of a)Kt.delete(u)}}}const ai=Math.PI/180,ba=(e,n)=>[+(Math.sin(e*ai)*n).toFixed(3),+(Math.cos(e*ai)*n).toFixed(3)],kt=(e,n,t,i,a=0)=>e.map((r,o)=>{const[u,h]=ba(r,n),[g,m]=ba(r,typeof t=="number"?t:t[o]);return[u,h+a,g,m+a,i]}),hi=(e,n,t,i=0)=>e.map((a,r)=>{const[o,u]=ba(a,typeof n=="number"?n:n[r]);return[o,u+i,t,t]}),Ao=[-92,-46,0,46,92],Um=[-58,-28,0,28,58],Nm=[-33,0,33],ta=[-34,0,34],Fa={gecko:{toes:kt(Ao,.2,1.15,.11),pads:[[0,-.05,.44,.4],...hi(Ao,1.28,.27)]},claws:{toes:kt(Um,.3,[1,1.25,1.35,1.25,1],.12,-.15),pads:[[0,-.28,.52,.44]]},bird:{toes:[...kt([-36,0,36],0,[1.35,1.6,1.35],.12),...kt([180],0,.95,.11)]},climber:{toes:[...kt([-24,22],0,[1.35,1.45],.15),...kt([-146,150],0,[.95,1.1],.15)]},web:{toes:kt(Nm,0,2.1,.13,-.95),webs:[[-.48,.42,.4,.95,-17],[.48,.42,.4,.95,17]]},hoof:{pads:[[0,0,.92,1.04]],hollow:[[0,-.22,.56,.68],[0,-.95,.34,.42]]},cloven:{pads:[[-.4,0,.29,1.02,7],[.4,0,.29,1.02,-7]]},round:{pads:[[0,-.12,1,1],...hi([-56,-20,20,56],1.1,.2,-.05)]},stego:{pads:[[0,-.24,.9,.86],...hi([-40,0,40],[.92,1,.92],.34,-.02)],toes:kt([-40,0,40],1.28,[1.36,1.46,1.36],.13,-.02)},hand:{toes:[[-.45,0,-.72,1,.15],[-.16,.1,-.24,1.32,.15],[.14,.1,.24,1.28,.15],[.38,0,.66,.98,.15],[.35,-.45,1.12,.1,.17]],pads:[[0,-.42,.6,.6]]},bear:{pads:[[0,-.36,.98,.52],[-.9,.36,.21,.24],[-.47,.66,.22,.26],[0,.76,.22,.27],[.47,.66,.22,.26],[.9,.36,.21,.24]],toes:[[-1.04,.8,-1.07,.88,.06],[-.53,1.16,-.55,1.26,.06],[0,1.27,0,1.38,.06],[.53,1.16,.55,1.26,.06],[1.04,.8,1.07,.88,.06]]},furry:{pads:[[0,0,.5,1.2],[-.24,.98,.17,.26],[.24,.98,.17,.26]]},trike:{pads:[[0,-.3,.82,.74],[-.6,.62,.27,.36,24],[0,.8,.3,.4],[.6,.62,.27,.36,-24]]},raptor:{toes:[...kt(ta,.1,[1.15,1.4,1.15],.2,-.3),...kt(ta,1.45,[1.62,1.88,1.62],.07,-.3)],pads:[[0,-.4,.4,.36],...hi(ta,[1.1,1.35,1.1],.28,-.3)]}},Li=Object.keys(Fa),Im={embergecko:["gecko",.85,.92],sunsqueak:["claws",.5,.58],icequill:["claws",.52,.6],slipstreak:["claws",.58,.62],acornet:["claws",.52,.7],coronix:["climber",.85,.85],eclipsowl:["climber",.95,.95],cloudove:["bird",.62,.62],voidraptor:["raptor",.8,.8],nightwaddle:["web",.85,.85],duskbill:["web",.72,.66],mistcroak:["web",.55,.9],lumilotl:["claws",.6,.6],hailmane:["hoof",1.05,1],pulsebra:["hoof",.95,.9],starfawn:["cloven",.75,.7],astraffe:["cloven",1.15,1.1],elevoid:["round",1.75,1.6],brontobloom:["round",1.6,1.55],gravitoise:["round",.95,.9],sunkey:["hand",.72,.8],koalune:["hand",.82,.86],pandaura:["bear",1,.98],cometail:["furry",.6,.95],stegoflare:["stego",1.22,1.12],purrseid:["paw",.85,.8],umbrapaw:["paw",.85,.8],ocelumen:["paw",.9,.84],flennec:["paw",.75,.7],frostruff:["paw",1.08,1],leonova:["paw",1.12,1.04],glacitops:["trike",1.3,1.22],eggnova:["bird",.8,.8],voinky:["cloven",.8,.76],lambula:["cloven",.66,.62],moomet:["cloven",1,.95]},w_=(e,n=!1)=>{const t=e&&Im[e];return t?{kind:t[0],size:t[n?2:1]}:{kind:"paw",size:n?.92:1}},Fm=(e,n=!1)=>e==="paw"?0:e==="hand"&&n?10+Li.length:10+Li.indexOf(e),mt=e=>e.toFixed(3),Om=([e,n,t,i,a])=>`line(q, vec2(${mt(e)}, ${mt(n)}), vec2(${mt(t-e)}, ${mt(i-n)}), ${mt(a)})`,na=([e,n,t,i,a=0])=>`oval(${a?`turned(q - vec2(${mt(e)}, ${mt(n)}), vec2(${mt(Math.cos(a*ai))}, ${mt(Math.sin(a*ai))}))`:`q - vec2(${mt(e)}, ${mt(n)})`}, vec2(${mt(t)}, ${mt(i)}))`,ia=e=>e.reduce((n,t)=>`min(${n}, ${t})`),Bm=`
      float dent(float d) { return smoothstep(0.10, -0.30, d) - 0.22 * smoothstep(0.62, 0.25, d) * smoothstep(0.02, 0.25, d); }
      float egg(vec2 q, vec2 r) { return (length(q / r) - 1.0) * min(r.x, r.y); }
      // The same as egg, but also right beyond the tips of a long one
      float oval(vec2 q, vec2 r) { float a = length(q / r); return a < 1.0 ? (a - 1.0) * min(r.x, r.y) : a * (a - 1.0) / length(q / (r * r)); }
      float line(vec2 q, vec2 a, vec2 way, float r) { q -= a; return length(q - way * clamp(dot(q, way) / dot(way, way), 0.0, 1.0)) - r; }
      vec2 turned(vec2 q, vec2 t) { return vec2(q.x * t.x - q.y * t.y, q.x * t.y + q.y * t.x); }
      float foot(vec2 q, float kind) {
        if (kind > ${mt(9.5+Li.length)}) { q.x = -q.x; kind = ${mt(Fm("hand"))}; }
        ${Li.map((e,n)=>{const{toes:t=[],pads:i=[],webs:a,hollow:r}=Fa[e],o=[...t.map(Om),...i.map(na)];return`${n?"else ":""}if (kind < ${mt(10.5+n)}) { float m = dent(${t.length?"1.9":"1.2"} * ${ia(o)}); ${a?`m = max(m, 0.5 * dent(${ia(a.map(na))})); `:""}${r?`m *= 1.0 - 0.62 * smoothstep(0.10, -0.12, ${ia(r.map(na))}); `:""}return m; }`}).join(`
        `)}
        return 0.0;
      }
`,Gm={pads:[[0,-.32,.62,.5],[-.75,.32,.27,.35],[-.25,.64,.27,.37],[.25,.64,.27,.37],[.75,.32,.27,.35]]};function C_(e,n,t,i=1){const{toes:a=[],pads:r=[],webs:o=[]}=n==="paw"?Gm:Fa[n],u=([h,g,m,x,f=0])=>{e.beginPath(),e.ellipse(h*t,-g*t,m*t*i,x*t*i,f*ai,0,7),e.fill()};e.globalAlpha=.45,o.forEach(u),e.globalAlpha=1,e.lineCap="round";for(const[h,g,m,x,f]of a)e.lineWidth=2*f*t*i,e.beginPath(),e.moveTo(h*t,-g*t),e.lineTo(m*t,-x*t),e.stroke();r.forEach(u)}const Ds=new Ce;ac(()=>{Ds.set(...rc.light.sun).normalize()});const aa=[.5,.5],P_=(e,n)=>(aa[0]=e,aa[1]=n,aa),Hm=232,Vm=`
  uniform float uWide; uniform highp sampler2D uSunMap; uniform sampler2D uGroundSun; uniform mat4 uSunMatrix;
  float farGround(vec3 p){ if (uWide < 0.5) return 1.0; vec2 q = p.xz / ${Hm.toFixed(1)}; return mix(texture2D(uGroundSun, vec2(q.x + 0.5, 0.5 - q.y)).r, 1.0, smoothstep(0.46, 0.49, max(abs(q.x), abs(q.y)))); }
  float farStone(vec3 p, vec3 n){ if (uWide < 0.5) return 1.0; vec3 q = (uSunMatrix * vec4(p + n * 0.22, 1.0)).xyz; float s = 0.0;
    ${rt?`// The picture is coarse here. Nine looks that fade into each other, or its dots are stairs along the shadow
    vec2 size = vec2(textureSize(uSunMap, 0)), g = q.xy * size - 0.5, f = fract(g); ivec2 at = ivec2(floor(g)), most = ivec2(size) - 1;
    for (int i = 0; i < 9; i++) { ivec2 o = ivec2(i % 3, i / 3) - 1; vec2 w = vec2(o.x < 0 ? 1.0 - f.x : o.x > 0 ? f.x : 1.0, o.y < 0 ? 1.0 - f.y : o.y > 0 ? f.y : 1.0); s += w.x * w.y * step(q.z - 0.0012, texelFetch(uSunMap, clamp(at + o, ivec2(0), most), 0).r); } return s / 4.0; }`:"for (int i = 0; i < 5; i++) { vec2 o = i == 0 ? vec2(0.0) : vec2(i < 3 ? 1.6 : -1.6, float(i % 2) * 3.2 - 1.6); s += step(q.z - 0.0012, texture2D(uSunMap, q.xy + o / float(textureSize(uSunMap, 0).x)).r); } return s / 5.0; }"}
`,km=e=>ye.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap[^;]*;/,n=>`{ vec3 sq = abs(vDirectionalShadowCoord[ i ].xyz / vDirectionalShadowCoord[ i ].w - 0.5) * 2.0; float close = smoothstep(1.0, 0.86, max(sq.x, sq.y)) * step(sq.z, 1.0);
    vec3 whole = directLight.color; ${n} float far = ${e};${rt&&e.startsWith("farGround")?" directLight.color *= smoothstep(0.0, 0.3, far);":""} directLight.color = mix(whole * far, directLight.color, uWide < 0.5 ? 1.0 : close); }`),L_=`
  float lower(float tall, vec2 root, float ground, vec3 pet){ vec2 from = root - cameraPosition.xz, line = pet.xz - cameraPosition.xz; float along = dot(from, line) / max(dot(line, line), 0.01), beside = length(from - line * along);
    return mix(tall, clamp(mix(cameraPosition.y, pet.y + 0.10, along) - ground, 0.22 * tall, tall), smoothstep(0.75, 0.38, beside) * step(0.0, along) * smoothstep(1.06, 0.98, along)); }`,bn=8,ra=4,wn=9,Us=bn*wn,Xt=5,yi=5,mi=1e4,Wm={paw:0,boot:2,sneaker:3,bunny:4},y_=(e,n)=>100*Wm[e]+n,D_=(e,n)=>100*e+n,U_=(e,n)=>100+Math.max(1,Math.round(e*10))+Math.min(.95,n),zm=e=>e<100?e:e<200?Math.floor(e-100)/10:e%100,Xm=e=>e>=100&&e<200?e%1:Math.max(0,zm(e)*.081-.1);class N_{uBlobs={value:Array.from({length:Xt*yi},()=>new _t(mi,0,0,.1))};uPrints={value:Array.from({length:Us},()=>new _t(0,0,0,0))};uNear={value:Array.from({length:wn},()=>new Ce(mi,0,0))};walkers=new WeakMap;next={own:0,others:0};addPrint(n,t,i,a,r=this){let o=this.walkers.get(r);(!o||o.used>=bn)&&this.walkers.set(r,o={group:r===this?this.next.own++%ra:ra+this.next.others++%(wn-ra),used:0});const u=this.uPrints.value.slice(o.group*bn,(o.group+1)*bn);u[o.used++].set(n,t,i,a);const h=u.filter(v=>v.w>0),g=h.map(v=>v.x),m=h.map(v=>v.y),x=(Math.min(...g)+Math.max(...g))/2,f=(Math.min(...m)+Math.max(...m))/2;this.uNear.value[o.group].set(x,f,.1+Math.max(...h.map(v=>Math.hypot(v.x-x,v.y-f)+Xm(v.w))))}follow(n){for(let t=0;t<yi;t++){const i=n[t],a=i?.bulk??1;for(let r=0;r<Xt-1;r++){const o=i?.paws[r],u=this.uBlobs.value[t*Xt+r].set(o?.x??mi,o?o.y-.037*a:0,o?.z??0,.066*a),h=i?.lies?.much?i.lies:null;h&&(o?u.lerp(h.at[r],h.much):u.copy(h.at[r]).setW(Math.max(.001,h.much*h.at[r].w)))}this.uBlobs.value[t*Xt+4].set(i?i.spot.x+i.shift.x:mi,i?i.spot.y+i.shift.y:0,i?i.spot.z+i.shift.z:0,.3*a)}}}const qm=`
      uniform vec4 uBlobs[${Xt*yi}]; uniform vec4 uPrints[${Us}]; uniform vec3 uNear[${wn}];
      float paw(vec2 p, vec4 pr) {
        vec2 q = p - pr.xy; float sz = 0.034 * pr.w; if (dot(q, q) > sz * sz * 5.0) return 0.0;
        float c = cos(pr.z), s = sin(pr.z); q = vec2(q.x * c - q.y * s, q.x * s + q.y * c) / sz;
        float m = smoothstep(0.85, 0.10, length((q - vec2(0.0, -0.32)) * vec2(1.0, 1.25)));
        for (int i = 0; i < 4; i++) { float f = float(i) - 1.5; m = max(m, smoothstep(0.46, 0.05, length((q - vec2(f * 0.50, 0.68 - 0.16 * f * f)) * vec2(1.15, 0.9)))); }
        float rim = smoothstep(1.7, 1.2, length(q)) * smoothstep(0.7, 1.2, length(q));
        return m - 0.22 * rim;
      }
${Bm}      // Prints of shoes and of all other feet. pr.w is 100 for each kind, and the size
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
      void lookForPrints(vec2 p, float dist) { gTrod = 0; if (dist < 14.0) { vec2 off; ${Ro(wn,e=>`off = p - uNear[${e}].xy; if (dot(off, off) < uNear[${e}].z * uNear[${e}].z) gTrod |= ${1<<e};`)} } }
      float pressed(vec2 p) {
        float m = 0.0;
        for (int g = 0; g < ${wn}; g++) {
          if ((gTrod >> g & 1) == 0) continue;
          for (int i = 0; i < ${bn}; i++) { vec4 pr = uPrints[g * ${bn} + i]; if (pr.w > 0.0) { float v = pr.w < 100.0 ? paw(p, pr) : shoe(p, pr); m = abs(v) > abs(m) ? v : m; } }
        }
        return m;
      }
`,$m=e=>`
        ${Ro(yi,n=>`{
          vec4 body = uBlobs[${n*Xt+4}]; vec3 off = ${e} - body.xyz; float wide = 1.0 / body.w, r2 = dot(off.xz, off.xz) * wide * wide; if (r2 <= 7.0) {
          vec4 a = uBlobs[${n*Xt}], b = uBlobs[${n*Xt+1}], c = uBlobs[${n*Xt+2}], d = uBlobs[${n*Xt+3}], ox = ${e}.x - vec4(a.x, b.x, c.x, d.x), oz = ${e}.z - vec4(a.z, b.z, c.z, d.z), up = max(vec4(a.y, b.y, c.y, d.y) - ${e}.y, 0.0); vec4 paw = 1.0 / vec4(a.w, b.w, c.w, d.w); float over = max(0.0, -off.y) * wide / 1.6;
          vec4 dark = 1.0 - 0.72 * exp(-paw * paw * (1.5 * (ox * ox + oz * oz) + 0.390625 * up * up));
          shade *= (1.0 - 0.50 * exp(-1.5 * r2 - over * over)) * dark.x * dark.y * dark.z * dark.w; } }`)}`,Km=e=>`if (gTrod != 0) { float e = max(0.0016, px * 0.9); gn = normalize(gn + keep * (${e}) * vec3(pressed(p + vec2(e, 0.0)) - gPress, 0.0, pressed(p + vec2(0.0, e)) - gPress) / e); }`,Ym=e=>`
          float h = keep > 0.0 ? ${e} : 0.0, few = 0.01 * px * px, xx = dx.x * dx.x + dy.x * dy.x + few, zz = dx.y * dx.y + dy.y * dy.y + few, xz = dx.x * dx.y + dy.x * dy.y;
          vec2 climbs = dx * dFdx(h) + dy * dFdy(h);
          gn = normalize(gn - keep * vec3(zz * climbs.x - xz * climbs.y, 0.0, xx * climbs.y - xz * climbs.x) / max(1e-20, xx * zz - xz * xz));`;function Zm(e,n){n=Math.max(1,Math.round(n*Ka.stones));const t=zn(e,n),i=Ka.stones>.6?4:3;if(!rt)return t;const a=zn(e,0),r=n>1?zn(e,1):t;return t.userData={far:[n>i?zn(e,i):n>1?r:t,r,a],shade:n>2?zn(e,2):t},t}function I_(e,n){const t=Zm(e,n);return rt&&(t.userData.size=2.4),t}function F_({position:{x:e,y:n,z:t},rotation:i,scale:a}){const r=.92*Math.min(a.x,a.z),o=.92*Math.max(a.x,a.z)-r,u=i.y+(a.x>a.z?0:-Math.PI/2),h=n+.9*a.y;return(o>.15*r?[-o,0,o]:[0]).map(g=>({x:e+Math.cos(u)*g,z:t-Math.sin(u)*g,r,top:h}))}function zn(e,n){const t=Gs(e*991+5),i=ch(new es(1,n).deleteAttribute("uv").deleteAttribute("normal"),1e-4),a=Array.from({length:13},()=>({n:new Ce(t()-.5,t()-.5,t()-.5).normalize(),d:.5+.36*t()})),r=i.attributes.position,o=new Ce;for(let u=0;u<r.count;u++){o.fromBufferAttribute(r,u);for(const x of a){const f=o.dot(x.n)-x.d;f>0&&o.addScaledVector(x.n,-f*.94)}const h=e*7.3,g=Bn(o.x*2.3+h,o.y*2.3)+Bn(o.y*2.3+h,o.z*2.3)+Bn(o.z*2.3+h,o.x*2.3),m=Bn(o.x*8+h,o.y*8+o.z*5)+Bn(o.z*8+h,o.x*8-o.y*5);o.multiplyScalar(1+g*.055+m*.018),r.setXYZ(u,o.x,o.y,o.z)}return i.computeVertexNormals(),i}function O_({uniforms:e,helpers:n="",color:t,relief:i,exact:a,deep:r},o,u,{uBlobs:h,uPrints:g,uNear:m}){const x=new ic({color:16777215,metalness:0});return x.onBeforeCompile=f=>{Object.assign(f.uniforms,{uTime:o,uBlobs:h,uPrints:g,uNear:m,...u,...e}),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aLand; varying vec2 vLand; varying vec3 vW; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position; vWN = normal; vLand = aLand;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
      ${bo} ${Vm}
      varying vec2 vLand; uniform float uTime; varying vec3 vW; varying vec3 vWN; float gPress, gRough; vec3 gGlow;
      ${qm} ${n}
      float relief(vec2 p, float own, float detail) { ${i} }`).replace("#include <color_fragment>",`
        vec3 gn = normalize(vWN); float dist = length(vViewPosition), own = vLand.y, shade = 1.0; gRough = 0.9; gGlow = vec3(0.0); lookForPrints(vW.xz, dist); gPress = gTrod != 0 ? pressed(vW.xz) : 0.0;
        ${t}
        ${$m("vW")}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += gGlow;").replace("#include <normal_fragment_maps>",`
        {
          vec2 p = vW.xz, dx = dFdx(p), dy = dFdy(p); float px = max(length(dx), length(dy)), detail = smoothstep(0.012, 0.002, px), keep = smoothstep(0.30, 0.02, px);
          ${rt&&!a?Ym("relief(p, own, detail)"):`float e = max(0.0016, px * 0.9), h0 = relief(p, own, detail);
          gn = normalize(gn - keep * vec3(relief(p + vec2(e, 0.0), own, detail) - h0, 0.0, relief(p + vec2(0.0, e), own, detail) - h0) / e);`}
          ${r?Km(r):""}
          normal = normalize((viewMatrix * vec4(gn, 0.0)).xyz);
        }`).replace("#include <lights_fragment_begin>",km("farGround(vW)")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        shade *= 1.0 - vLand.x; reflectedLight.indirectDiffuse *= shade; reflectedLight.directDiffuse *= mix(1.0, shade, 0.60 - 0.25 * shade);`)},x}function B_(e,n,t=""){const i=new yt(new es(1500,2),new nn({side:xt,depthWrite:!1,uniforms:{uSun:{value:Ds},uTime:n,uDisc:{value:1}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`${bo} uniform vec3 uSun; uniform float uTime, uDisc; varying vec3 vDir; ${t}
      void main(){ vec3 d = normalize(vDir); float up = max(d.y, 0.0), s = clamp(dot(d, uSun), 0.0, 1.0); vec3 c; ${e} gl_FragColor = vec4(c, 1.0); }`}));return i.name="sky",i.frustumCulled=!1,i.renderOrder=10,i}export{Ra as $,Vm as A,mh as B,km as C,T_ as D,P_ as E,Bm as F,F_ as G,R_ as H,B_ as I,O_ as J,I_ as K,oh as L,E_ as M,L_ as N,S_ as O,m_ as P,r_ as Q,lh as R,Ds as S,i_ as T,fh as U,v_ as V,Da as W,As as X,l_ as Y,Aa as Z,Ls as _,gh as a,Pt as a0,ye as a1,o_ as a2,M_ as a3,Rh as a4,bh as a5,Ti as a6,f_ as a7,u_ as a8,t_ as a9,x_ as aa,Uh as ab,c_ as ac,qm as ad,Ym as ae,Km as af,A_ as ag,zm as ah,To as ai,on as b,Kt as c,h_ as d,D_ as e,w_ as f,Fm as g,U_ as h,C_ as i,b_ as j,Hm as k,p_ as l,a_ as m,s_ as n,zh as o,y_ as p,oc as q,Zm as r,e_ as s,N_ as t,n_ as u,$m as v,__ as w,ch as x,d_ as y,g_ as z};
