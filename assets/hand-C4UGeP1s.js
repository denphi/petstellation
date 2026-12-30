import{G as T}from"./noise-ByEOYh2i.js";import{L as y,J as p,T as _,h as $}from"./company-rest-Ca6AGFu3.js";import{a as G,$ as V,a0 as E,w as F,_ as R,G as L,V as d,Q as N,M as A,E as I,h as O,e as m}from"./three.core-BsX6khay.js";const P={open:{bend:[[.1,.22,.18],[.04,.18,.15],[.02,.16,.14]],spread:.16,thumb:[.05,.05,.1]},stroke:{bend:[[.3,.34,.24],[.26,.32,.24],[.26,.34,.24]],spread:.13,thumb:[.3,.1,.25]},point:{bend:[[1.15,1.25,.7],[1.05,1.3,.8],[.06,.1,.08]],spread:.03,thumb:[.55,.55,.45]},scratch:{bend:[[.45,.7,.5],[.42,.68,.5],[.4,.66,.48]],spread:.12,thumb:[.45,.2,.3]},hold:{bend:[[.75,.7,.4],[.7,.7,.4],[.7,.72,.4]],spread:.06,thumb:[.7,.45,.35]}},q=.115,h=a=>a.toFixed(3),B=y.map(a=>a.slice(1).map(([s,t],e)=>`near = min(near, toLine(p, vec2(${h(a[e][0])}, ${h(a[e][1])}), vec2(${h(s)}, ${h(t)})));`).join(" ")+a.map(([s,t],e)=>` stars += star(p - vec2(${h(s-(e===a.length-1?.03:0))}, ${h(t)}), ${e===a.length-1?"1.5":"1.0"});`).join("")).join(`
  `),w=new d,f=new d,c=new d,z=new G,b=new N,x=new I;let C;function g(a){const s=$(a),t=new O;return t.setAttribute("position",new m(s.position,3)),t.setAttribute("normal",new m(s.normal,3)),t.setAttribute("skinIndex",new m(s.bones,4)),t.setAttribute("skinWeight",new m(s.weights,4)),t.setIndex(new m(s.index,1)),t}class W{constructor(s=!1){this.simple=s;const t=s?C??=g(.092):g();this.bones=p.map(e=>{const o=new V;return o.name=e.name,o}),p.forEach((e,o)=>{const n=e.parent<0?[0,0,0]:p[e.parent].at;this.bones[o].position.set(e.at[0]-n[0],e.at[1]-n[1],e.at[2]-n[2]),e.parent>=0&&this.bones[e.parent].add(this.bones[o])}),this.mesh=new E(t,new F({uniforms:this.u,transparent:!0,vertexShader:`
        #include <common>
        #include <skinning_pars_vertex>
        varying vec3 vRest, vN, vV;
        void main() {
          vRest = position;
          #include <beginnormal_vertex>
          #include <skinbase_vertex>
          #include <skinnormal_vertex>
          #include <defaultnormal_vertex>
          #include <begin_vertex>
          #include <skinning_vertex>
          #include <project_vertex>
          vN = transformedNormal; vV = -mvPosition.xyz;
        }`,fragmentShader:`${T}
        uniform float uTime, uShow, uGlow, uFirm; varying vec3 vRest, vN, vV;
        float toLine(vec2 p, vec2 a, vec2 b) { vec2 d = b - a; return length(p - a - d * clamp(dot(p - a, d) / dot(d, d), 0.0, 1.0)); }
        float star(vec2 p, float k) { p = abs(p) / k; return k * (exp(-dot(p, p) * 900.0) * 1.6 + exp(-p.x * 16.0 - p.y * 90.0) * 0.8 + exp(-p.y * 16.0 - p.x * 90.0) * 0.8); }
        void main() {
          float face = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0), rim = pow(1.0 - face, 2.3);
          float gas = fbm3(vRest * 1.9 + vec3(uTime * 0.05, -uTime * 0.03, uTime * 0.04)), warm = fbm3(vRest * 1.3 + vec3(9.0 - uTime * 0.03, 2.0, uTime * 0.05));
          vec3 c = mix(vec3(0.030, 0.014, 0.130), vec3(0.300, 0.055, 0.560), smoothstep(0.32, 0.68, gas));
          c = mix(c, vec3(1.15, 0.36, 0.34), smoothstep(0.54, 0.80, warm) * 0.75);
          c *= 0.75 + 0.55 * face;
          // Little stars that twinkle inside
          vec3 g = vRest * 17.0, cell = floor(g); float h = fract(sin(dot(cell, vec3(12.99, 78.23, 37.72))) * 43758.55);
          c += vec3(1.5, 1.35, 1.1) * step(0.93, h) * smoothstep(0.34, 0.05, length(fract(g) - 0.5)) * (0.6 + 0.4 * sin(uTime * (1.0 + 3.0 * h) + h * 90.0));
          vec2 p = vRest.xz; float near = 9.0, stars = 0.0;
          ${B}
          c += vec3(1.7, 1.45, 1.05) * (smoothstep(0.016, 0.004, near) * 0.55 + stars * (0.85 + 0.15 * sin(uTime * 2.1 + p.x * 9.0))) * (1.0 + uGlow);
          c += vec3(1.9, 1.35, 0.85) * rim * (0.85 + 1.1 * uGlow);
          // The arm falls apart into stardust
          float arm = smoothstep(${h(-1.42)}, ${h(-.3)}, vRest.x + 0.22 * (vnoise(p * 9.0 + uTime * 0.2) - 0.5));
          float a = mix(0.74 + 0.26 * rim, 1.0, uFirm) * arm * smoothstep(0.0, 0.25, uShow - 0.75 * (1.0 - uShow) * vnoise(p * 14.0));
          if (a < 0.01) discard;
          gl_FragColor = vec4(c, a);
        }`})),this.mesh.add(this.bones[0]),this.mesh.bind(new R(this.bones)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=30,this.root.add(this.mesh),this.u.uFirm.value=s?.75:0,this.root.scale.setScalar(q),this.root.visible=!1,this.now=this.wanted("open")}root=new L;pose="open";show=0;glow=0;lively=0;bones;now;u={uTime:{value:0},uShow:{value:0},uGlow:{value:0},uFirm:{value:0}};mesh;wanted(s){const{bend:t,spread:e,thumb:o}=P[s];return[...t.flat(),e,...o]}go(s,t,e,o,n,u=14){c.copy(e).addScaledVector(t,-e.dot(t)).normalize(),f.crossVectors(c,t),b.setFromRotationMatrix(z.makeBasis(c,t,f));const l=this.root.visible?1-Math.exp(-u*n):1;this.root.quaternion.slerp(b,Math.min(1,l*.75)),this.root.scale.setScalar(A.lerp(this.root.scale.x,o,l)),w.copy(s).addScaledVector(c,-1.42*o).addScaledVector(t,.2*o),this.root.position.lerp(w,l)}get shown(){return this.u.uShow.value}arrive(){this.show=this.u.uShow.value=1,this.root.visible=!1}update(s,t){const{u:e,now:o,bones:n}=this;if(e.uTime.value=t,e.uShow.value+=(this.show-e.uShow.value)*Math.min(1,7*s),e.uGlow.value+=(this.glow-e.uGlow.value)*Math.min(1,5*s),this.root.visible=e.uShow.value>.01,!this.root.visible)return;const u=this.wanted(this.pose),l=1-Math.exp(-11*s);u.forEach((r,i)=>{o[i]+=(r-o[i])*l});for(let r=0;r<3;r++)for(let i=0;i<3;i++){const M=Math.sin(t*1.3+r*.8+i*.5)*.035+Math.sin(t*9-r*1.1-i*.6)*.14*this.lively;n[1+r*3+i].rotation.set(0,i?0:(r-1)*-o[9],-(o[r*3+i]+M))}const[S,k,v]=o.slice(10);n[10].quaternion.setFromEuler(x.set(0,-k,-S+.03*Math.sin(t*1.1))),n[11].quaternion.setFromEuler(x.set(0,-v,-v*.5))}tip(s,t){const{bone:e,at:o}=_[s%4];return t.set(...o).applyMatrix4(this.bones[e].matrixWorld)}dispose(){this.simple||this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.skeleton.dispose()}}export{W as H,q as P};
