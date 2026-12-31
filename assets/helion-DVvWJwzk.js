import{G as j,P as E,S as Y,s as be,r as ze}from"./noise-BT0C6XBG.js";import{Z as Se,_ as We,$ as ke,c as re,a as Me,t as _e,S as le,A as ce,ad as Ae,v as Fe,ae as Te,af as Le,C as de,r as J}from"./shared-CUHtaB8q.js";import{o as Ce,h as B,aq as Re,ar as V,cg as ve,ax as D,ch as oe,au as Ne,r as pe,at as De,ci as Ee}from"./index-DBSEP5Is.js";import{V as H,h as K,ao as Be,i as Q,o as ae,w as se,D as Pe,B as fe,O as we,k as he,G as qe,a as $e,am as Ie,ab as Ge,e as $,q as me,aC as Oe,I as ue,y as Ve,A as Ue,b as ee}from"./three.core-aAuVXntT.js";const ct=82;let ie,ne,je;const R=new Float64Array(512*3);Ce(()=>{ne=B.places,ie=ne[0],je=B.chests,R.fill(NaN)});const dt=t=>ne.find(s=>s.id===t),vt=(t,s)=>B.land(t,s);function O(t,s){const c=((Math.imul(t*256|0,73856093)^Math.imul(s*256|0,19349663))>>>23)*3;return(R[c]!==t||R[c+1]!==s)&&(R[c+2]=B.height(t,s),R[c]=t,R[c+1]=s),R[c+2]}const xe=(t,s,c=0)=>B.ways?.bridge?.(t,s,c)??null,pt=(t,s)=>B.ways?.side?.(t,s)??"",He=`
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
  }`,Ke="attribute vec3 aFlow; varying vec3 vFlow; varying vec3 vW; void main(){ vW = position; vFlow = aFlow; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",Xe=`${j} uniform float uTime; varying vec3 vW; varying vec3 vFlow; ${He}`;function Ze(t){const s=[],c=[],f=[],p=[];Re.forEach((d,z)=>{const F=Math.max(-128,d.from-1),I=Math.min(128,d.to+1),b=Math.ceil((I-F)/1.5),P=s.length/3;for(let h=0;h<=b;h++){h%te===0&&h<b&&p.push({box:new fe,start:f.length,count:6*Math.min(te,b-h),at:new H,wide:0});const M=F+(I-F)*h/b,q=V(z,M),T=.05,L=(V(z,M+T)-V(z,M-T))/(2*T),_=Math.hypot(1,L);for(const r of[-6,6]){const W=M-r*L/_,N=q+r/_;d.along==="x"?s.push(W,ve,N):s.push(N,ve,W);for(const G of[p[p.length-1],...h&&h<b&&h%te===0?[p[p.length-2]]:[]])G.box.expandByPoint(Ye.fromArray(s,s.length-3));d.along==="x"?c.push(d.flow/_,d.flow*L/_,z):c.push(d.flow*L/_,d.flow/_,z)}if(h<b){const r=P+h*2;d.along==="x"?f.push(r,r+1,r+2,r+2,r+1,r+3):f.push(r,r+2,r+1,r+2,r+3,r+1)}}});const u=new K,l=new Be(D.r+1.4,40).rotateX(-Math.PI/2).translate(D.x,D.level,D.z),i=s.length/3,S=f.length;for(let d=0;d<l.attributes.position.count;d++)c.push(0,0,3);s.push(...l.attributes.position.array);for(const d of l.index.array)f.push(i+d);u.setAttribute("position",new Q(s,3)),u.setAttribute("aFlow",new Q(c,3)),u.setIndex(f),u.setDrawRange(0,S);const x=X=new ae(u,new se({uniforms:{uTime:t},vertexShader:Ke,side:Pe,fragmentShader:`${Xe} ${oe}
      void main() {
        if (vFlow.z > 2.5) { vec2 c = vW.xz - vec2(${D.x.toFixed(1)}, ${D.z.toFixed(1)}); float far = length(c); gl_FragColor = vec4(lava(vW.xz, far, vec2(-c.y, c.x) / max(far, 0.5), 0.25), 1.0); return; }
        vec3 r = vec3(river0(vW.xz).x, river1(vW.xz).x, river2(vW.xz).x); float d = min(r.x, min(r.y, r.z));
        float own = vFlow.z < 0.5 ? r.x : vFlow.z < 1.5 ? r.y : r.z; if (own > 5.0 || own > d + 1e-4) discard;
        // Where two rivers meet the crust is torn open
        vec3 o = abs(r - own); float seam = vFlow.z < 0.5 ? min(o.y, o.z) : o.x;
        gl_FragColor = vec4(lava(vW.xz, d, vFlow.xy, 0.7 * smoothstep(0.7, 0.0, seam) * vnoise(vW.xz * 2.0 + uTime * 0.2)), 1.0);
      }`}));return x.name="lava",E&&Je(x,p,{box:new fe().setFromBufferAttribute(new Q(l.attributes.position.array,3)),start:S,count:f.length-S,at:new H,wide:0}),x}const te=8,Ye=new H;function Je(t,s,c){const f=[...s,c],p=new Se(f.length),{geometry:A}=t;for(const l of f)l.box.getCenter(l.at),l.wide=Math.max(l.box.max.x-l.box.min.x,l.box.max.z-l.box.min.z)/2,l.box.expandByScalar(.2);t.frustumCulled=!1;const u={choose(l,i,S){p.n=0;for(const x of X===t?s:f)l.intersectsBox(x.box)&&!Me(x,S,x.at,x.wide,.3)&&p.put(x.start,x.count);p.n?t.layers.enable(0):t.layers.disable(0)},drawAll(){p.n=0,t.layers.enable(0)}};t.onBeforeRender=()=>{p.n&&We(A,p,t.material)},t.onAfterRender=l=>ke(l,p,!1),re.add(u),t.add(Object.assign(new we,{dispose:()=>{re.delete(u)}}))}function ft(){X?.geometry.setDrawRange(0,1/0),X=null}let X=null;const Qe=`
const mat3 TURN_A = mat3(0.80, 0.36, -0.48, -0.60, 0.48, -0.64, 0.0, 0.80, 0.60), TURN_B = mat3(0.36, 0.48, -0.80, -0.80, 0.60, 0.0, 0.48, 0.64, 0.60);
/** The same number as vnoise3 in w, and in xyz how it climbs. After a turn, "slope * TURN" is the slope in the space from before. */
vec4 slope3(vec3 p){ vec3 i = floor(p), f = p - i, u = f*f*(3.0-2.0*f), d = 6.0*f*(1.0-f); ivec3 n = ivec3(i); ivec2 at = n.xy + n.z * ivec2(37, 17);
  highp vec4 a = texelFetch(uNoise, at & ${Y-1}, 0), e = texelFetch(uNoise, (at + ivec2(37, 17)) & ${Y-1}, 0) - a, h = a + e * u.z; vec2 g = mix(h.xz, h.yw, u.x), k = mix(e.xz, e.yw, u.x);
  return vec4(d.x * mix(h.y - h.x, h.w - h.z, u.y), d.y * (g.y - g.x), d.z * mix(k.x, k.y, u.y), mix(g.x, g.y, u.y)); }
/** One small thing in each cube of space, like a grain or a bubble: the way from its middle to this point, 1 long at its edge, and four numbers of its own. Only one look into the table. */
vec3 oneIn(vec3 p, float wide, out vec4 own){ vec3 i = floor(p); ivec3 n = ivec3(i); own = texelFetch(uNoise, (n.xy + n.z * ivec2(37, 17)) & ${Y-1}, 0); return (p - i - 0.5 - (0.5 - wide) * (2.0 * own.xyz - 1.0)) / wide; }
/** Leans a normal as the camera sees it. "slope" is in the space of the world: metres up for each metre on. */
vec3 dent(vec3 n, vec3 slope){ vec3 g = (viewMatrix * vec4(slope, 0.0)).xyz; return normalize(n - g + n * dot(n, g)); }
/** Metres between two dots of the picture. */
float dotAt(vec3 p){ return max(length(dFdx(p)), length(dFdy(p))); }
`,et={uTip:{value:new he},uCaps:{value:Array.from({length:4},()=>new he(0,1e4,0,0))}},tt="uniform vec4 uTip, uCaps[4];",ot=`
  if (uTip != vec4(0.0)) for (int i = 0; i < 4; i++) {
    vec3 d = position - uCaps[i].xyz; vec2 tip = (i == 0 || i == 2 ? uTip.xy : uTip.zw) * smoothstep(-0.30, 0.25, d.y) * step(length(d.xz), uCaps[i].w);
    transformed += vec3(-tip.y * d.y, tip.y * d.x - tip.x * d.z, tip.x * d.y);
  }`,at=38,ge=t=>V(0,t),st=`
  ${j}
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
  }`;function ht(){const t=new qe,s={value:0},c={value:new H},f=new _e,{uBlobs:p,uPrints:A,uNear:u}=f,l={uWide:{value:0},uSunMap:{value:null},uSunMatrix:{value:new $e},uGroundSun:{value:null}},i=ze(77),S=new ae(new Ie(1500,2),new se({side:Ge,depthWrite:!1,uniforms:{uSun:{value:le},uTime:s,uDisc:{value:1}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:st}));S.name="sky",S.frustumCulled=!1,S.renderOrder=10,t.add(S);const x=E?150:380,d=E?220:560,z=new Float32Array((x*d+1)*3),F=[];z[1]=O(0,0);const I=Math.log(900/.07+1)/x;for(let e=0;e<x;e++){const n=.07*(Math.exp(I*(e+1))-1);for(let o=0;o<d;o++){const v=(o+e%2*.5)/d*Math.PI*2,m=Math.sin(v)*n,g=Math.cos(v)*n,a=(1+e*d+o)*3;z[a]=m,z[a+1]=O(m,g),z[a+2]=g;const w=(o+1)%d,y=1+(e-1)*d,k=1+e*d;e===0?F.push(0,k+o,k+w):e%2?F.push(y+o,k+o,y+w,y+w,k+o,k+w):F.push(y+o,k+o,k+w,y+o,k+w,y+w)}}const b=new K;b.setAttribute("position",new $(z,3)),b.setIndex(F),b.computeVertexNormals();const P=new me({color:16777215,roughness:.95,metalness:0});P.onBeforeCompile=e=>{Object.assign(e.uniforms,{uTime:s,uBlobs:p,uPrints:A,uNear:u,...l}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aLand; varying vec2 vLand; varying vec3 vW; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position; vWN = normal; vLand = aLand;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
      ${j} ${oe} ${ce}
      varying vec2 vLand; uniform float uTime; varying vec3 vW; varying vec3 vWN;
      float gRock; float gPress;
      ${Ae}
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
        float shade = 1.0; ${Fe("vW")}`).replace("#include <normal_fragment_maps>",`
        {
          vec2 p = vW.xz, dx = dFdx(p), dy = dFdy(p), wave = waves(p); float px = max(length(dx), length(dy)), detail = smoothstep(0.012, 0.002, px), keep = smoothstep(0.30, 0.02, px);
          // The waves bend so slowly that their slope can be read from the pixels beside this one. Each pixel sees a strip of a wave that is a little wider than itself, so that none is left out
          float ax = dFdx(wave.x), ay = dFdy(wave.x), wide = dx.x * dy.y - dx.y * dy.x, strip = max(0.02, 1.5 * (abs(ax) + abs(ay)));
          if (abs(wide) > 1e-12) gn = normalize(gn - keep * tall(wave, gRock, gPress) * (ripple(wave.x + 0.5 * strip) - ripple(wave.x - 0.5 * strip)) / strip * vec3(ax * dy.y - ay * dx.y, 0.0, ay * dx.x - ax * dy.x) / wide);
          ${E?Te("grain(p, detail, gRock)")+" gn = normalize(vec3(gn.x, max(gn.y, 0.45 * vWN.y), gn.z)); // at the edge of a hill the dots beside each other are far apart, and the slope there is not real":"if (keep > 0.0) { float e = max(0.0016, px * 0.9), h0 = grain(p, detail, gRock); gn = normalize(gn - keep * vec3(grain(p + vec2(e, 0.0), detail, gRock) - h0, 0.0, grain(p + vec2(0.0, e), detail, gRock) - h0) / e); }"}
          ${Le("0.0060")}
          normal = normalize((viewMatrix * vec4(gn, 0.0)).xyz);
        }`).replace("#include <lights_fragment_begin>",de("farGround(vW)")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        shade *= 1.0 - vLand.x;
        reflectedLight.indirectDiffuse *= shade; reflectedLight.directDiffuse *= mix(1.0, shade, 0.60 - 0.25 * shade);
        reflectedLight.directDiffuse += diffuseColor.rgb * lavaLight(vW, gn, uTime) * nearLand;
        // A few grains face the camera and glitter
        if (nearFade > 0.0) { vec2 gc = floor(vW.xz * 520.0); vec3 gl = normalize(vec3(h22(gc) - 0.5, 0.45)); vec3 hv = normalize(normalize(vViewPosition) + directionalLights[0].direction);
          float glint = step(0.985, h21(gc + 3.0)) * pow(max(0.0, dot(normalize(normal + (viewMatrix * vec4(gl.x, 0.0, gl.y, 0.0)).xyz * 1.4), hv)), 60.0);
          reflectedLight.directSpecular += vec3(1.0, 0.82, 0.58) * glint * 5.0 * nearFade * (1.0 - gRock); }`)};const h=new ae(b,P);h.receiveShadow=!0,h.name="ground",t.add(h),t.add(Ze(s));const M=new me({color:16777215,roughness:.86,shadowSide:Oe});M.onBeforeCompile=e=>{Object.assign(e.uniforms,{uTime:s,...l,...et}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aShut; varying float vShut; varying vec3 vW; varying vec3 vWN;
`+tt).replace("#include <begin_vertex>",`#include <begin_vertex>
        vShut = aShut;
        #ifdef USE_INSTANCING
          vW = (instanceMatrix * vec4(position, 1.0)).xyz; vWN = normalize(mat3(instanceMatrix) * normal);
        #else
          vW = position; vWN = normal; ${ot}
        #endif`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${j} ${Qe} ${oe} ${ce}
uniform float uTime; varying float vShut; varying vec3 vW; varying vec3 vWN;`).replace("#include <lights_fragment_begin>",de("farStone(vW, normalize(vWN))")).replace("#include <color_fragment>",`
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
reflectedLight.directDiffuse += diffuseColor.rgb * lavaLight(vW, vWN, uTime) * 1.6 * (1.0 - wild * smoothstep(0.15, 0.7, vWN.y) * smoothstep(3.6, 2.2, riverDist(vW.xz)));`)};const q=[],T=[];for(let e=0;e<64;e++){const n=-46+92*i(),o=i()<.5?-1:1,v=3+2.6*i()*i();T.push({x:n,z:ge(n)+o*v,s:.16+.75*Math.pow(i(),2.4),sink:.35})}for(let e=0;e<34;e++){const n=i()*Math.PI*2,o=5.5+42*i();T.push({x:Math.sin(n)*o,z:Math.cos(n)*o,s:.1+.95*Math.pow(i(),3)*be(5,16,o),sink:.4})}for(const[e,n,o]of[[-3.6,5.1,.62],[-4.5,4.4,.36],[3.9,4.4,.42],[6.8,6.2,1.35],[8.3,5.2,.6],[-9.5,6.8,1.7]])T.push({x:e,z:n,s:o,sink:.3});const L=Array.from({length:6},(e,n)=>J(n,22)),_=Array.from({length:6},(e,n)=>J(n,10)),r=new we;L.forEach((e,n)=>{const o=T.filter((a,w)=>w%L.length===n&&Ne(0,a.x,a.z)>1.9),v=[],m=[],g=[];for(const a of o)r.position.set(a.x,O(a.x,a.z)-a.s*a.sink+a.s*.45,a.z),r.rotation.set(i()*.5,i()*6.28,i()*.5),r.scale.set(a.s*(.85+.5*i()),a.s*(.65+.5*i()),a.s*(.85+.4*i())),!(pe(a.x,a.z)<1.9||xe(a.x,a.z,-1.2)||Math.hypot(a.x-ie.x,a.z-ie.z)<9)&&(r.updateMatrix(),(Math.hypot(a.x,a.z)<19?v:a.x<0?m:g).push(r.matrix.clone()),a.s>.2&&q.push({x:a.x,z:a.z,r:a.s*1.05}));for(const[a,w]of[[e,v],[_[n],m],[_[n],g]]){if(!w.length)continue;const y=new ue(a,M,w.length);w.forEach((k,ye)=>y.setMatrixAt(ye,k)),y.castShadow=y.receiveShadow=y.userData.still=!0,y.computeBoundingSphere(),t.add(y)}});const W=new ue(J(11,E?2:5),M,900);for(let e=0;e<900;e++){const n=i()*Math.PI*2,o=.7+15*Math.pow(i(),.8);let v=Math.sin(n)*o,m=Math.cos(n)*o;e%3===0&&(v=-20+40*i(),m=ge(v)+(i()<.5?-1:1)*(3+3*i()));const g=.006+.036*Math.pow(i(),4);r.position.set(v,O(v,m)+g*.15,m),r.rotation.set(i()*3,i()*6,i()*3),r.scale.set(g,g*(.5+.4*i()),g*(.7+.5*i())),r.updateMatrix(),W.setMatrixAt(e,r.matrix)}W.castShadow=!E,W.receiveShadow=W.userData.still=!0,W.computeBoundingSphere(),t.add(W);const N=260,G=320,Z=Float32Array.from({length:(N+G)*3},i),C=new Ve(new K,new se({uniforms:{uTime:s,uFocus:c,uSun:{value:le}},transparent:!0,depthWrite:!1,blending:Ue,vertexShader:`attribute float aSeed; uniform float uTime; uniform vec3 uFocus; varying float vA; varying vec3 vColor;
      void main(){
        vec3 p; float ember = step(${N-.5}, float(gl_VertexID));
        if (gl_VertexID >= ${N+G}) {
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
        gl_PointSize = clamp(mix(9.0, 16.0, ember) / -m.z, 1.0, 9.0); }`,fragmentShader:"varying float vA; varying vec3 vColor; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.1, d) * vA; gl_FragColor = vec4(vColor * a, a); }"}));return C.geometry.setAttribute("position",new $(Z,3)),C.geometry.setAttribute("aSeed",new $(new Uint8Array(Z.length/3),1,!0)),U={specks:C,seeds:Z},C.frustumCulled=!1,C.renderOrder=20,C.name="dust and embers",t.add(C),{group:t,kit:{sand:P,stone:M,uTime:s,uFocus:c,far:l,solid:q},wide:null,update(e,n,o,v){this.wide&&h.parent&&(h.removeFromParent(),b.dispose()),W.visible=!this.wide||Math.hypot(o.x,o.z)<34,this.wide?.update(e,n,o),s.value=e,c.value.copy(o),f.follow(v)},addPrint(e,n,o,v,m){f.addPrint(e,n,o,v,m)},blocked(e,n){if(this.wide)return this.wide.blocked(e,n);if(pe(e,n)<De&&!xe(e,n,.3)){const{ax:v,az:m}=Ee(e,n);return new ee(v,m)}for(const v of q){const m=e-v.x,g=n-v.z,a=Math.hypot(m,g);if(a<v.r+.26)return new ee(m/a,g/a)}const o=Math.hypot(e,n);return o>at?new ee(-e/o,-n/o):null}}}let U=null;function mt(t){if(!U)return;const{specks:s,seeds:c}=U,{geometry:f}=s,p=c.length/3,A=t.length/3,u=new Float32Array((p+A)*3),l=new Float32Array(p+A);u.set(c),u.set(t,p*3);for(let i=0;i<A;i++)l[p+i]=Math.random();s.geometry=new K().setAttribute("position",new $(u,3)).setAttribute("aSeed",new $(l,1)),f.dispose(),U=null}export{je as C,ne as P,ct as S,pt as a,xe as b,ie as c,ht as d,mt as e,ft as f,Qe as g,O as h,vt as l,dt as p,et as w};
