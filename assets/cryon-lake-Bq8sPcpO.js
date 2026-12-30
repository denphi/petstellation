import{a1 as L,a2 as F,I as C}from"./helion-Bd5uXcaW.js";import{G as U,e as $}from"./noise-ByEOYh2i.js";import{a as h}from"./stage-CFhPk35L.js";import{O as T,a6 as x,ar as u,ac as p,o as S,g as W,w as G,aG as I,V as E,a5 as P,aH as R}from"./three.core-BsX6khay.js";class _ extends T{constructor(e){super(),this.it=e}dispose(){this.it.dispose()}}const l=15,m=512;function K(){const{renderer:s}=h,e=new x(m,m,{depthBuffer:!1,generateMipmaps:!0,minFilter:p,wrapS:u,wrapT:u,anisotropy:8}),i=new S(new W(2,2),new G({vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 vUv; ${U}
      float soft(vec2 p, float n){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(mod(i, n)), h21(mod(i + vec2(1, 0), n)), f.x), mix(h21(mod(i + vec2(0, 1), n)), h21(mod(i + vec2(1, 1), n)), f.x), f.y); }
      float cloud(vec2 u, float n){ float s = 0.0, a = 0.5; for (int i = 0; i < 6; i++) { s += a * soft(u * n, n); n *= 2.0; a *= 0.5; } return s; }
      // The ice breaks into cells, and this is the way to the nearest edge, in cells
      float edge(vec2 p, float n){ vec2 g = floor(p), f = fract(p), near = vec2(0.0), at = vec2(0.0); float d = 9.0;
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(x, y), r = o + 0.1 + 0.8 * h22(mod(g + o, n)) - f; if (dot(r, r) < d) { d = dot(r, r); near = r; at = o; } }
        d = 9.0;
        for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { vec2 o = at + vec2(x, y), r = o + 0.1 + 0.8 * h22(mod(g + o, n)) - f; if (dot(r - near, r - near) > 1e-5) d = min(d, dot(0.5 * (near + r), normalize(r - near))); }
        return d; }
      void main(){ vec2 bend = vec2(cloud(vUv, 5.0), cloud(vUv + 0.37, 5.0)) - 0.5, fine = vec2(cloud(vUv + 0.7, 24.0), cloud(vUv + 0.1, 24.0)) - 0.5;
        float big = edge((vUv + 0.13 * bend + 0.012 * fine) * 4.0, 4.0) * ${(l/4).toFixed(3)}, small = edge((vUv + 0.10 * bend.yx + 0.010 * fine) * 11.0, 11.0) * ${(l/11).toFixed(3)};
        small += 0.25 * smoothstep(0.42, 0.34, cloud(vUv + 0.23, 4.0));
        vec2 b = vUv * 36.0, g = floor(b), c = fract(b) - 0.5; float k = h21(g + 11.0), bubble = smoothstep(0.05, -0.05, length(c - 0.5 * (h22(g + 3.0) - 0.5)) - 0.26 * k * k) * step(0.55, k) * smoothstep(0.54, 0.64, cloud(vUv + 0.61, 6.0));
        gl_FragColor = vec4(big * 4.0, small * 4.0, cloud(vUv, 5.0), bubble); }`}));return g(()=>{s.setRenderTarget(e),s.render(i,new R)}),i.geometry.dispose(),i.material.dispose(),e}function g(s){const{renderer:e}=h,i=e.getRenderTarget();s(),e.setRenderTarget(i)}const D=new E(-12,.8,-38),a={left:-20,right:44,low:-.6,high:15.4};class N{sky=new L(512,{generateMipmaps:!0,minFilter:p});wall=new x(1024,256,{generateMipmaps:!0,minFilter:p});uniforms={uMirror:{value:null},uWall:{value:null},uMirrored:{value:0}};take(e,i){if(this.uniforms.uMirrored.value)return;F();const{scene:t,renderer:r,world:v,sun:w}=h,b=r.shadowMap.autoUpdate,y=t.background,k=t.fog,z=r.getClearAlpha(),f=e[0].parent,M=[...t.children,...v.group.children,...f.children].filter(o=>o.visible&&o!==v.group&&o!==f&&!o.isLight&&o!==w.target),d=o=>{for(const c of M)c.visible=o(c)};r.shadowMap.autoUpdate=!1,g(()=>{d(n=>n.parent!==t&&!n.isPoints&&!e.includes(n)&&!i.includes(n));const o=new I(.5,2e3,this.sky);o.position.copy(D),o.update(r,t),d(n=>e.includes(n));const c=new P(a.left,a.right,a.high,a.low,0,60);c.position.z=-30,t.background=t.fog=null,r.setClearAlpha(0),r.setRenderTarget(this.wall),r.clear(),r.render(t,c),d(()=>!0)}),t.background=y,t.fog=k,r.setClearAlpha(z),r.shadowMap.autoUpdate=b,this.uniforms.uMirror.value=this.sky.texture,this.uniforms.uWall.value=this.wall.texture,this.uniforms.uMirrored.value=1}dispose(){this.sky.dispose(),this.wall.dispose()}}const V=`
  uniform sampler2D uCracks, uWall; uniform samplerCube uMirror; uniform float uMirrored;
  vec3 mirrored(vec3 p, vec3 r){
    vec3 c = textureLod(uMirror, r, 0.5).rgb;
    if (r.z < -0.02) {
      // Where the line of sight meets the front of the glacier. Its curve is front() in src/planets/cryon.ts
      float t = (-57.0 - p.z) / r.z, x = clamp(p.x + r.x * t + 5.0, 0.0, 32.0); t = (-57.0 + 0.012 * x * x - p.z) / r.z;
      vec2 q = ((p + r * t).xy - vec2(${a.left.toFixed(1)}, ${a.low.toFixed(1)})) / vec2(${(a.right-a.left).toFixed(1)}, ${(a.high-a.low).toFixed(1)}); vec4 w = textureLod(uWall, q, 0.4); if (t > 0.0 && q.x > 0.0 && q.x < 1.0 && q.y < 1.0) c = mix(c, w.rgb / max(w.a, 0.01), w.a);
    }
    // The yard behind the cave has walls of ice all around
    float yard = smoothstep(11.0, 9.0, length(p.xz - vec2(5.0, -76.0)));
    return yard > 0.0 ? mix(c, vec3(0.02, 0.17, 0.30) * (0.6 + 0.8 * vnoise(r.xy * vec2(9.0, 3.0))), yard * smoothstep(0.95, 0.65, r.y / length(r.xz))) : c;
  }
  vec3 clearIce(vec3 p, float roof, float snow, vec3 sun){
    vec3 see = normalize(cameraPosition - p), down = refract(-see, vec3(0.0, 1.0, 0.0), 0.76); vec2 go = down.xz / -down.y; float px = max(length(dFdx(p.xz)), length(dFdy(p.xz))), away = length(cameraPosition - p);
    vec4 top = texture2D(uCracks, p.xz / ${l.toFixed(1)}), wide = texture2D(uCracks, p.zx / ${(l*3.3).toFixed(1)} + 0.3);
    // Every crack goes deep down, like a curtain. Between them are clouds and stacks of bubbles
    float light = 0.0, white = 0.0;
    for (int i = 1; i < 6; i++) { float deep = 0.055 * float(i * i); vec4 c = texture2D(uCracks, (p.xz + go * deep) / ${l.toFixed(1)}); float keep = exp(-deep * 1.5), w = 0.012 + 0.06 * deep + px;
      light += keep * (smoothstep(w, 0.0, c.r * 0.25) + 0.5 * smoothstep(w, 0.0, c.g * 0.25)); white += keep * texture2D(uCracks, (p.xz + go * deep) / 6.0).a; }
    vec3 c = mix(vec3(0.002, 0.024, 0.052), vec3(0.010, 0.135, 0.205), smoothstep(0.36, 0.66, 0.5 * (top.b + wide.b))) + vec3(0.10, 0.42, 0.56) * min(1.0, light * 0.30) + vec3(0.40, 0.62, 0.72) * min(1.0, white * 0.16) * smoothstep(9.0, 3.0, away);
    // White lines where they reach the top, thick ones and thin ones
    float w = 0.001 + 0.008 * smoothstep(0.42, 0.62, wide.b) + 0.35 * px, thin = 0.02 / (0.02 + px);
    float cracks = smoothstep(w + 0.007 + px, w, top.r * 0.25) * mix(0.45, 1.0, thin) + 0.16 * smoothstep(0.12, 0.0, top.r * 0.25) * wide.g + 0.75 * smoothstep(0.006 + px, 0.0, top.g * 0.25) * thin;
    // The mirror on top, with slow waves in it
    vec3 n = normalize(vec3((vnoise(p.xz * 1.6) - 0.5) * 0.004 + (top.b - 0.5) * 0.003, 1.0, (vnoise(p.xz * 1.6 + 7.0) - 0.5) * 0.004 + (wide.b - 0.5) * 0.003)), r = reflect(-see, n); r.y = abs(r.y) + 0.004;
    float skin = 0.040 + 0.74 * pow(1.0 - clamp(dot(see, n), 0.0, 1.0), 5.0);
    vec3 m = uMirrored > 0.5 ? mirrored(p, r) : vec3(0.10, 0.18, 0.34);
    m = mix(m, vec3(0.03, 0.34, 0.52) * (0.55 + 0.7 * wide.b), roof);
    // Pets are in the mirror, too: soft, and they stand on their own feet. Legs are thinner than bodies
    ${$(5,s=>`{ vec4 b = uBlobs[${s*5+4}]; vec2 o = b.xz - p.xz; float t = dot(o, r.xz) / max(1e-4, dot(r.xz, r.xz)), h = (p.y + r.y * t - b.y) / b.w; m = mix(m, m * vec3(0.30, 0.30, 0.34) + vec3(0.006, 0.008, 0.012), 0.80 * smoothstep(1.0, 0.45, length(o - r.xz * t) / (b.w * mix(0.62, 0.95, smoothstep(0.35, 0.90, h)))) * smoothstep(2.3, 1.5, h) * step(0.0, t)); }`)}
    m += sun * vec3(1.0, 0.82, 0.62) * min(1.3, 2.4 * pow(max(0.0, dot(r, uSun)), 900.0)) * (1.0 - roof);
    c = mix(c, m, skin * (1.0 - 0.7 * snow)) + vec3(0.62, 0.78, 0.88) * cracks * mix(0.75, 0.35, skin);
    float shade = 1.0; ${C("p")}
    return c * mix(1.0, shade, 0.7);
  }`;export{V as I,_ as K,N as M,K as c};
