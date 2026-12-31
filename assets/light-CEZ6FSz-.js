import{m as y,a as b}from"./material-BdAngtjT.js";import{l as M}from"./settings-CnvhxIQ2.js";import{s as w}from"./stage-DdTJs9P3.js";import"./noise-BT0C6XBG.js";import"./shared-CUHtaB8q.js";import{h as k}from"./helion-DVvWJwzk.js";import{M as A,h as T,i as d}from"./three.core-aAuVXntT.js";import"./index-DcbOrZrv.js";import"./preload-helper-Du-ZIQLl.js";import"./index-DBSEP5Is.js";const l=72,x=10,m=.2,c=.19,K=`
  attribute vec2 aKind; varying vec2 vAt; varying vec2 vKind;
  void main() { vAt = uv; vKind = aKind; vec4 p = modelViewMatrix * vec4(position, 1.0); vDepth = -p.z; gl_Position = projectionMatrix * p; }`,L=`
  uniform float uPower, uLit, uSky, uTurn; varying vec2 vAt; varying vec2 vKind;
  const vec3 GOLD = vec3(1.0, 0.70, 0.26), PINK = vec3(1.0, 0.38, 0.80), BLUE = vec3(0.32, 0.62, 1.0);
  void main() {
    float gap = room(); if (gap < 0.0) discard;
    // Right before the camera it is thin, or one star would cover the picture
    float soft = smoothstep(0.0, 0.10, gap) * smoothstep(0.7, 2.2, vDepth); vec3 c = vec3(0.0); float cover = 0.0;
    if (vKind.x < 0.5) {
      // The band: a bright line, with light that flows along it
      float a = vAt.x * 6.28318, v = vAt.y * 2.0 - 1.0, edge = 1.0 - abs(v);
      float n = vnoise3(vec3(cos(a) * 3.0, sin(a) * 3.0, uTurn * 0.5 + v * 1.2)), run = pow(0.5 + 0.5 * sin(a * 3.0 - uTurn * 1.3), 10.0);
      vec3 hue = mix(PINK, BLUE, 0.5 + 0.5 * sin(a + uTurn * 0.3));
      c = mix(hue, GOLD, 0.45) * exp(-v * v * 260.0) * (1.5 + 1.6 * run) + vec3(1.0, 0.93, 0.8) * exp(-v * v * 900.0) * (0.7 + run) + hue * exp(-abs(v) * 5.5) * edge * (0.18 + 0.55 * n * n + 0.35 * run);
      // On a bright sky light alone would not be seen, so it lies in its own small shade
      cover = 0.55 * exp(-v * v * 34.0) * edge;
    } else if (vKind.x < 1.5) {
      vec2 p = vAt * 2.0 - 1.0; float lit = step(vKind.y + 0.5, uLit), r = dot(p, p);
      float s = smoothstep(1.02, 0.80, sqrt(abs(p.x)) + sqrt(abs(p.y))), breath = 0.85 + 0.15 * sin(uTurn * 2.0 + vKind.y * 1.9);
      float glow = exp(-r * 7.0) * (1.0 - smoothstep(0.6, 1.0, r));
      float heart = exp(-r * 16.0);
      c = mix(vec3(0.34, 0.29, 0.56) * s, (mix(vec3(1.0, 0.70, 0.20), vec3(1.0, 0.95, 0.80), heart) * s * 1.35 + GOLD * glow * 0.9) * breath, lit);
      cover = max(s, glow * 0.35);
    } else {
      // A piece of night sky that turns slowly
      vec2 p = vAt * 2.0 - 1.0; float r = length(p), a = atan(p.y, p.x) + 1.4 * r - uTurn * 0.16;
      vec2 q = vec2(cos(a), sin(a)) * r; float n = fbm3(vec3(q * 2.1, uTurn * 0.06)), arm = 0.5 + 0.5 * sin(a * 2.0 + r * 5.0 + n * 3.0);
      vec2 cell = q * 9.0, id = floor(cell); float h = h21(id); vec2 off = fract(cell) - 0.5 - 0.6 * (vec2(h, fract(h * 57.0)) - 0.5);
      float spark = step(0.62, h) * exp(-dot(off, off) * 160.0) * (0.6 + 0.4 * sin(uTurn * (1.0 + 2.0 * h) + h * 40.0));
      float inside = smoothstep(1.0, 0.72, r);
      c = (mix(vec3(0.16, 0.07, 0.42), vec3(0.62, 0.20, 0.62), arm * n * 1.4) * (0.35 + 0.9 * n) + BLUE * exp(-r * r * 7.0) * 0.30 + vec3(1.0, 0.92, 0.8) * spark * 1.6) * inside * uSky;
      cover = 0.90 * inside * uSky;
    }
    gl_FragColor = vec4(c, cover) * uPower * soft;
  }`;function P(){const p=[],h=[],r=[],v=[],n=(t,i,s,o,e,g,f)=>(p.push(t,i,s),h.push(o,e),r.push(g,f),p.length/3-1),u=n(0,0,-.01,.5,.5,2,0);for(let t=0;t<=l;t++){const i=t/l*2*Math.PI,s=Math.sin(i),o=Math.cos(i),e=n(s,o,-.01,.5+s/2,.5+o/2,2,0);t&&v.push(u,e,e-1)}for(let t=0;t<=l;t++){const i=t/l*2*Math.PI,s=Math.sin(i),o=Math.cos(i),e=n(s*(1-m),o*(1-m),0,t/l,0,0,0);n(s*(1+m),o*(1+m),0,t/l,1,0,0),t&&v.push(e-2,e-1,e,e,e-1,e+1)}for(let t=0;t<x;t++){const i=(t-(x-1)/2)/(x-1)*1.36*Math.PI,s=Math.sin(i),o=Math.cos(i),e=n(s-c,o-c,.02,0,0,1,t);n(s+c,o-c,.02,1,0,1,t),n(s+c,o+c,.02,1,1,1,t),n(s-c,o+c,.02,0,1,1,t),v.push(e,e+1,e+2,e,e+2,e+3)}const a=new T;return a.setAttribute("position",new d(p,3)),a.setAttribute("uv",new d(h,2)),a.setAttribute("aKind",new d(r,2)),a.setIndex(v),a}class S{mesh=y(P(),b(K,L,{uPower:{value:1},uLit:{value:0},uSky:{value:1},uTurn:{value:0}}),1);spot={x:0,z:0};began=-1;sky=1;stand(h,r,v,n,u,a){const{mesh:t}=this,{uLit:i,uSky:s}=t.material.uniforms;Object.assign(this.spot,{x:h,z:r}),t.position.set(h,k(h,r)+n*.9,r),t.rotation.set(0,v,0),t.scale.setScalar(n),i.value=u,this.sky=s.value=a,this.began=-1,t.visible=!0}update(h,r){if(!this.mesh.visible)return;this.began<0&&(this.began=h);const{uTurn:v,uPower:n,uSky:u}=this.mesh.material.uniforms;if(r){const{position:a,rotation:t,scale:{x:i}}=this.mesh,{position:s}=w.camera,o=f=>(f.x-a.x)*Math.sin(t.y)+(f.z-a.z)*Math.cos(t.y),e=o(s)*o(r)<0&&Math.hypot(r.x-a.x,r.z-a.z)<i+1.5,g=A.smoothstep(Math.hypot(s.x-a.x,s.z-a.z),.9*i,2*i);u.value+=(this.sky*(e?.12:g)-u.value)*.15}v.value=M.matches?1:h,n.value=Math.min(1,.2+(h-this.began)/.8)}hide(){this.mesh.visible=!1}}let D=null;const F=()=>D??=new S;export{S as RingLight,F as ringLight};
