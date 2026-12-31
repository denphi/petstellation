import{u as fs,a1 as At,m as Dt,Z as hs,_ as ds,$ as ms,a7 as ps,S as We,y as gs,a8 as vs,a6 as xs,a9 as ws,l as bs,aa as ys,O as ks}from"./shared-CUHtaB8q.js";import{O as Ss,a0 as St,bf as Tt,E as Ts,V as x,a as G,v as Ue,aA as H,bg as fi,aB as hi,aE as di,x as Ms,bh as Es,a4 as Q,C as we,bi as Rs,a8 as mi,Y as zs,o as be,a5 as Fs,h as ye,i as Bt,w as U,bj as Ne,b as z,a6 as X,az as _s,bk as Ls,bl as Cs,b5 as Os,bm as Ps,bn as As,bo as Ds,bp as Bs,bq as pi,br as Ws,bs as Us,bt as Ns,A as Is,d as gi,a7 as rt,a2 as at,k as $,g as vi,M as B,ba as qs,aS as Hs,ay as Gs,e as xi,q as $s,D as js,p as Ks,as as Vs,bu as Xs,aj as Qs,_ as Ys,F as Zs,S as Js,Q as eo,P as to,aO as io,bv as so,l as oo,ao as ro}from"./three.core-aAuVXntT.js";import{R as wi,T as ao,U as no,V as re,E as bi,g as lo,b as co,W as uo,d as fo,B as ho,X as mo,r as po,Y as go,Z as vo,_ as xo,$ as Wt,a0 as wo,a1 as nt,a2 as bo,n as le,a3 as Ut,H as ie,I as yi,a4 as yo,a5 as ki,F as Mt,a6 as ko,k as So,O as To,a7 as Mo,J as Eo}from"./index-DcbOrZrv.js";import{P as k,i as Le,t as D,j as Nt,k as Ro,m as zo,o as Fo,p as _o,u as Lo,v as Co,x as Oo,y as Po}from"./noise-BT0C6XBG.js";import{G as Ao,h as je}from"./index-DBSEP5Is.js";import{l as Do,o as Bo,s as It}from"./settings-CnvhxIQ2.js";import{d as Wo}from"./helion-DVvWJwzk.js";class Uo{constructor(e){this.o=e,this.p=e.position,this.q=e.quaternion,this.s=e.scale,this.m=e.matrix,this.w=e.matrixWorld,this.skin=e.isSkinnedMesh===!0}p;q;s;m;w;px=NaN;py=0;pz=0;qx=0;qy=0;qz=0;qw=0;sx=0;sy=0;sz=0;now=0;seen=-1;back=-1;up=null;parts=null;own=!1;bare=!1;skin}let No=0;const te=t=>t.note??=new Uo(t),{prototype:W}=Ss,Se=St.prototype,Si=W.updateMatrix;function Ti(t){const{p:e,q:i,s}=t,{x:o,y:r,z:a}=e,n=i.x,l=i.y,c=i.z,u=i.w,h=s.x,f=s.y,d=s.z;return o===t.px&&r===t.py&&a===t.pz&&n===t.qx&&l===t.qy&&c===t.qz&&u===t.qw&&h===t.sx&&f===t.sy&&d===t.sz?!1:(t.px=o,t.py=r,t.pz=a,t.qx=n,t.qy=l,t.qz=c,t.qw=u,t.sx=h,t.sy=f,t.sz=d,t.m.compose(e,i,s),!0)}W.updateMatrix=function(){if(this.pivot)return Si.call(this);Ti(te(this))&&(this.matrixWorldNeedsUpdate=!0)};function Ie(t,e,i){const{o:s}=t,o=s.matrixAutoUpdate,r=s.matrixWorldAutoUpdate;let a=o&&(s.pivot?(Si.call(s),!0):Ti(t));s.matrixWorldNeedsUpdate&&(a=!0,s.matrixWorldNeedsUpdate=!1);const n=e?e.now:0;(a||t.seen!==n||!r||i&&!o)&&(r&&(e?t.w.multiplyMatrices(e.w,t.m):t.w.copy(t.m)),t.seen=n,t.now=++No),t.skin&&t.back!==t.now&&s.bindMode===Tt&&(t.back=t.now,s.bindMatrixInverse.copy(t.w).invert())}function Io(t){const e=[],i=s=>{let o=!0;for(const r of s.o.children){const a=te(r),n=r.updateMatrixWorld;a.up=s,a.own=n!==W.updateMatrixWorld&&n!==Se.updateMatrixWorld||a.skin&&r.bindMode!==Tt,e.push(a),!a.own&&i(a)&&!a.bare&&r.visible&&r.isBone&&(a.bare=!0,r.visible=!1),o&&=a.bare}return o};return i(t),t.parts=e}const qo=Se.updateMatrixWorld;W.updateMatrixWorld=function(t=!1){const e=te(this),i=this.parent;if(Ie(e,i&&te(i),t),this.isScene){for(const o of this.children)(t||!fs(o))&&o.updateMatrixWorld(t);return}const s=e.parts??Io(e);for(let o=0;o<s.length;o++){const r=s[o];r.own?r.o.updateMatrixWorld(t):Ie(r,r.up,t)}};Se.updateMatrixWorld=function(t=!1){this.bindMode===Tt?W.updateMatrixWorld.call(this,t):qo.call(this,t)};function Mi(t){const e=te(t),{parent:i}=t;return Ie(e,i&&Mi(i),!0),e}W.updateWorldMatrix=function(t,e){const i=te(this),s=i.now,o=this.parent;if(Ie(i,o&&(t?Mi(o):te(o)),!0),e)for(const r of this.children)r.updateWorldMatrix(!1,!0);return i.now!==s};function Ke(t){for(let e=t;e;e=e.parent)e.note&&(e.note.parts=null,e.note.bare&&(e.note.bare=!1,e.visible=!0))}const{add:Ho,remove:Go,attach:$o,copy:jo}=W,{bind:Ko}=Se;W.add=function(...t){return Ke(this),Ho.apply(this,t)};W.remove=function(...t){return Ke(this),Go.apply(this,t)};W.attach=function(t){return Ke(this),$o.call(this,t)};W.copy=function(...t){return Ke(this),jo.apply(this,t),this.note&&(this.note.px=NaN,this.note.seen=this.note.back=-1,this.note.parts=null),t[0].note?.bare&&(this.visible=!0),this};Se.bind=function(...t){Ko.apply(this,t),this.note&&(this.note.seen=this.note.back=-1)};const Ve=Ts.prototype,Ei=Ve.setFromQuaternion;Ve.late=null;for(const t of["_x","_y","_z","_order"]){const e=`own${t}`;Object.defineProperty(Ve,t,{configurable:!0,get(){return this.late&&qt(this),this[e]},set(i){this.late&&qt(this),this[e]=i}})}function qt(t){const e=t.late;t.late=null,Ei.call(t,e,void 0,!1)}Ve.setFromQuaternion=function(t,e,i){return i===!1&&e===void 0&&this.own_x!==void 0?(this.late=t,this):(this.late=null,Ei.call(this,t,e,i))};const{prototype:Ri}=x;Ri.setFromMatrixColumn=function(t,e){const i=t.elements,s=e*4;return this.x=i[s],this.y=i[s+1],this.z=i[s+2],this};Ri.setFromMatrix3Column=function(t,e){const i=t.elements,s=e*3;return this.x=i[s],this.y=i[s+1],this.z=i[s+2],this};G.prototype.clone=function(){return new G().copy(this)};Ue.prototype.clone=function(){return new Ue().copy(this)};function zi(t){const e=new Uint32Array(256),i=t.length>>2;let s=0,o=255;for(let r=0;r<t.length;r+=4){const a=Math.round(.2126*t[r]+.7152*t[r+1]+.0722*t[r+2]);e[a]++,s+=a}for(let r=e[255];r*20<i&&o>0;)r+=e[--o];return{mean:i?s/i:0,bright:i?o:0}}const Ht=({mean:t,bright:e})=>t<30&&e<90;async function Vo({look:t,full:e,lower:i,tell:s}){return!Ht(await t())&&!e()?"fine":(await i(),Ht(await t())?(s(),"dark"):"lower")}const S={half:!0,slim:!0,small:!0,simpler:[]},me=()=>S.slim?{type:fi,format:Es}:{type:H,format:di};function Ye(t,e=!1,i=!1){if(!t.getExtension("EXT_color_buffer_float")&&!t.getExtension("EXT_color_buffer_half_float"))return!1;const s=(u,h=1)=>{const f=t.createTexture(),d=t.createFramebuffer();return t.bindTexture(t.TEXTURE_2D,f),t.texStorage2D(t.TEXTURE_2D,h,u,4,4),t.bindFramebuffer(t.FRAMEBUFFER,d),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,f,0),[f,d]},o=e?t.R11F_G11F_B10F:t.RGBA16F,r=s(t.RGBA8),a=s(o,i?2:1),n=e?t.createRenderbuffer():null,l=e?t.createFramebuffer():null,c=new Uint8Array(4);t.disable(t.SCISSOR_TEST),e&&(t.bindRenderbuffer(t.RENDERBUFFER,n),t.renderbufferStorageMultisample(t.RENDERBUFFER,4,o,4,4),t.bindFramebuffer(t.FRAMEBUFFER,l),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,n)),t.clearColor(.5,4,0,1),t.clear(t.COLOR_BUFFER_BIT);for(const u of e?[a[1],r[1]]:[r[1]]){let h=4;i&&u===r[1]&&(t.bindTexture(t.TEXTURE_2D,a[0]),t.generateMipmap(t.TEXTURE_2D),t.bindFramebuffer(t.FRAMEBUFFER,a[1]),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,a[0],1),h=2),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,u),t.blitFramebuffer(0,0,h,h,0,0,4,4,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,u)}t.bindFramebuffer(t.FRAMEBUFFER,r[1]),t.readPixels(1,1,1,1,t.RGBA,t.UNSIGNED_BYTE,c),t.clearColor(0,0,0,0);for(const[u,h]of[r,a])t.deleteFramebuffer(h),t.deleteTexture(u);return t.deleteFramebuffer(l),t.deleteRenderbuffer(n),Math.abs(c[0]-128)<4&&c[1]>250&&c[2]<4}function Et(t){if(!S.half)return;S.half=S.slim=!1;const e=t.setRenderTarget.bind(t);t.setRenderTarget=(i,...s)=>{for(const o of i?[i.texture].flat():[])(o.type===H||o.type===fi)&&(o.type=hi,o.format=di,o.colorSpace=Ms);e(i,...s)}}function Xo(t){let e=!1;const i=t.getContext();try{e=Ye(i)}catch{}try{S.slim=e&&Ye(i,!0)}catch{S.slim=!1}try{S.small=e&&Ye(i,S.slim,!0)}catch{S.small=!1}t.resetState(),e||(Et(t),S.simpler.push("8 bits"))}function Fi(t,e){const i=t.getContext();return Object.keys(e).filter(s=>{const{currentProgram:o}=t.properties.get(e[s]);return o&&!i.getProgramParameter(o.program,i.LINK_STATUS)})}const Ze=.5,Gt=[70,230];async function _i(t,e,i){const s=new Q,{magic:o}=e,r=[];s.background=new we(Ze,Ze,Ze),o.visible=!1;try{for(;!t.getContext().isContextLost();){e.render(s,i,0);const{mean:a}=zi(await wi(t));if(a>Gt[0]&&a<Gt[1])break;const n=e.simplify();if(!n){r.push("nothing helps");break}r.push(n)}}finally{o.visible=!0}return S.simpler.push(...r),r.length&&console.warn("The camera takes a simpler way:",r.join(", ")),r.length>0}const Qo=t=>typeof t?.dispose=="function",Yo=(t,e)=>e?.properties.get(t)?.uniforms??{};function Rt(t,e){const i=[t.uniforms??{},Yo(t,e)].flatMap(s=>Object.entries(s)).flatMap(([s,o])=>s==="dfgLUT"?[]:o?.value);return[...Object.values(t),...i].filter(s=>{const o=s;return o?.isTexture===!0&&!o.isRenderTargetTexture&&!o.isDepthTexture})}function Zo(t,e){const i=new Set;return t.traverse(s=>{for(const o of[s.material,s.customDepthMaterial].flat())if(o)for(const r of Rt(o,e))i.add(r)}),i}const $t=new WeakSet;function Jo(t,e){const i=e.properties.get(t).programs?.values()??[],s=[...i].filter(r=>!$t.has(r)),o=t.isShaderMaterial===!0;for(const r of s)$t.add(r),o||r.usedTimes++;return o&&s.length>0}function zt(t,e,i=!1,s=[]){const o=new Set,r=new Set(s.flatMap(a=>[...Zo(a,e)]));t.traverse(a=>{ao(a),a.userData.gone?.();const{geometry:n,material:l,skeleton:c}=a;n&&o.add(n);for(const u of[l,a.customDepthMaterial,a.customDistanceMaterial].flat())if(u){i&&e&&Jo(u,e)||o.add(u);for(const h of Rt(u,e))!no(h)&&!r.has(h)&&o.add(h)}c&&o.add(c),Qo(a)&&o.add(a)}),t.removeFromParent(),e?.resetState?.();for(const a of o)a.dispose()}const er=new Float32Array(0);function tr(t,e){t.traverse(i=>{const{geometry:s,material:o}=i;if(!(!s||e&&(i.userData.still||o===e&&i.isInstancedMesh))){s.boundingSphere||(s.computeBoundingSphere(),k&&!s.boundingBox&&s.computeBoundingBox());for(const r of[...Object.values(s.attributes),s.index])r&&!r.isInterleavedBufferAttribute&&r.usage===Rs&&r.onUpload(ir)}})}function ir(){this.array=er}function pn(t,e){const i=new Set;let s=0;return t.traverse(o=>{const{geometry:r,material:a}=o;for(const n of r?[...Object.values(r.attributes),r.index]:[]){const l=n?.data??n;l&&!i.has(l)&&(i.add(l),s+=2*l.array.byteLength)}for(const n of[a].flat())if(n)for(const l of Rt(n,e)){if(i.has(l.source))continue;i.add(l.source);const{width:c=0,height:u=0}=l.image??{};s+=c*u*(l.format===mi?1:4)*(l.generateMipmaps?4/3:1)}}),s}const Te=3;class sr{all=new Set;spare=Array.from({length:Te},()=>new zs(0,0));at=new x;constructor(e){const i=(s,o)=>s.traverse(r=>{r.isPointLight&&o(r)});e.addEventListener("childadded",s=>i(s.child,o=>this.all.add(o))),e.addEventListener("childremoved",s=>i(s.child,o=>this.all.delete(o))),e.add(...this.spare);for(const s of this.spare)this.all.delete(s);e.onBeforeRender=(s,o,r)=>this.even(r)}even(e){const i=[...this.all].filter(or);if(i.length>Te){const s=new Map(i.map(o=>[o,o.intensity/(1+.04*o.getWorldPosition(this.at).distanceToSquared(e.position))]));i.sort((o,r)=>s.get(r)-s.get(o))}i.forEach((s,o)=>o<Te?s.layers.enable(0):s.layers.disable(0)),this.spare.forEach((s,o)=>{s.visible=o<Te-i.length})}}function or(t){for(;t;t=t.parent)if(!t.visible)return!1;return!0}const rr={small:18e4,middle:38e4,large:1/0};class ar{by=1;see(e,i){const s=e/rr[i];s>1?this.by=Math.min(1.9,this.by+.012*Math.min(2,1+4*(s-1))):s<.85&&(this.by=Math.max(1,this.by-.004))}}class he{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const nr=new Fs(-1,1,1,-1,0,1);class lr extends ye{constructor(){super(),this.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Bt([0,2,0,0,2,0],2))}}const cr=new lr;class Xe{constructor(e){this._mesh=new be(cr,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,nr)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const Ce={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Oe extends he{constructor(e,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,e instanceof U?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ne.clone(e.uniforms),this.material=new U({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Xe(this.material)}render(e,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class jt extends he{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,s){const o=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,n;this.inverse?(a=0,n=1):(a=1,n=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),r.buffers.stencil.setFunc(o.ALWAYS,a,4294967295),r.buffers.stencil.setClear(n),r.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(o.EQUAL,1,4294967295),r.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),r.buffers.stencil.setLocked(!0)}}class ur extends he{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class fr{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const s=e.getSize(new z);this._width=s.width,this._height=s.height,i=new X(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:H}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Oe(Ce),this.copyPass.material.blending=_s,this.timer=new Ls}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let o=0,r=this.passes.length;o<r;o++){const a=this.passes[o];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),a.needsSwap){if(s){const n=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}jt!==void 0&&(a instanceof jt?s=!0:a instanceof ur&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const s=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(s,o),this.renderTarget2.setSize(s,o);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(s,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Me={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class hr extends he{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ne.clone(Me.uniforms),this.material=new Cs({name:Me.name,uniforms:this.uniforms,vertexShader:Me.vertexShader,fragmentShader:Me.fragmentShader}),this._fsQuad=new Xe(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Os.getTransfer(this._outputColorSpace)===Ps&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===As?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ds?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Bs?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ws?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Us?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ns&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const dr={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new we(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ce extends he{constructor(e,i=1,s,o){super(),this.strength=i,this.radius=s,this.threshold=o,this.resolution=e!==void 0?new z(e.x,e.y):new z(256,256),this.clearColor=new we(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new X(r,a,{type:H,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new X(r,a,{type:H,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new X(r,a,{type:H,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const n=dr;this.highPassUniforms=Ne.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new U({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new z(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new x(1,1,1),new x(1,1,1),new x(1,1,1),new x(1,1,1),new x(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ne.clone(Ce.uniforms),this.blendMaterial=new U({uniforms:this.copyUniforms,vertexShader:Ce.vertexShader,fragmentShader:Ce.fragmentShader,premultipliedAlpha:!0,blending:Is,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new we,this._oldClearAlpha=1,this._basic=new gi,this._fsQuad=new Xe(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,i){let s=Math.round(e/2),o=Math.round(i/2);this.renderTargetBright.setSize(s,o);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(s,o),this.renderTargetsVertical[r].setSize(s,o),this.separableBlurMaterials[r].uniforms.invSize.value=new z(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2)}render(e,i,s,o,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let n=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[l].uniforms.direction.value=ce.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ce.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),n=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const i=[],s=e/3;for(let a=0;a<e;a++)i.push(.39894*Math.exp(-.5*a*a/(s*s))/s);const o=[],r=[];for(let a=1;a<e;a+=2){const n=i[a],l=a+1<e?i[a+1]:0,c=n+l;o.push((a*n+(a+1)*l)/c),r.push(c)}return new U({defines:{KERNEL_PAIRS:o.length},uniforms:{colorTexture:{value:null},invSize:{value:new z(.5,.5)},direction:{value:new z(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:o},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new U({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}ce.BlurDirectionX=new z(1,0);ce.BlurDirectionY=new z(0,1);function lt(t,e,i){const s=t.depthTexture;t.setSize(e,i),s&&(s.image.width!==e||s.image.height!==i)&&(s.image.width=e,s.image.height=i,s.needsUpdate=!0)}const Je="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Kt=`uniform sampler2D tDepth; uniform float uNear, uFar; varying vec2 vUv;
  float viewDepth(vec2 uv){ float z = texture2D(tDepth, uv).r; return uNear * uFar / (uFar - z * (uFar - uNear)); }`,Li=`uniform float uWideness; uniform vec4 uBentHole, uBentWave;
  vec2 bend(vec2 uv){
    vec2 wide = vec2(uWideness, 1.0);
    if (uBentHole.w > 0.0) { vec2 q = (uv - uBentHole.xy) * wide; float d = max(length(q), 1e-4), R = uBentHole.z; uv -= q / d / wide * uBentHole.w * R * R / max(d, R * 0.55) * exp(-d / (R * 5.0)) * smoothstep(0.7, 1.05, d / R); }
    if (uBentWave.w > 0.0) { vec2 q = (uv - uBentWave.xy) * wide; float d = max(length(q), 1e-4), w = 0.05 + uBentWave.z * 0.16, k = (d - uBentWave.z) / w; uv -= q / d / wide * uBentWave.w * k * exp(-k * k * 2.0); }
    return clamp(uv, 0.001, 0.999);
  }`;class mr extends he{constructor(e){super(),this.scene=e,this.needsSwap=!1}camera;render(e,i,s){if(!this.camera||!this.scene.children.some(r=>r.visible))return;const o=e.autoClear;e.autoClear=!1,e.setRenderTarget(s),e.render(this.scene,this.camera),e.autoClear=o}}class pr{constructor(e,i){this.renderer=e,this.sun=i;const s=new rt(1,1,at);this.scene=new X(1,1,{type:H,samples:4,depthTexture:s}),this.composer=new fr(e,new X(1,1,{type:H})),this.air=new Oe(new U({uniforms:{tScene:{value:this.scene.texture},tDepth:{value:s},uNear:{value:.1},uFar:{value:2e3},uInvProj:{value:new G},uCamWorld:{value:new G},uSun:{value:i},uSunScreen:{value:new x},uDark:{value:0},uHaze:{value:new x},uGlow:{value:new x},uShafts:{value:new x},uThick:{value:0}},vertexShader:Je,fragmentShader:`${Kt} uniform sampler2D tScene; uniform mat4 uInvProj, uCamWorld; uniform vec3 uSun, uSunScreen, uHaze, uGlow, uShafts; uniform float uDark, uThick;
        void main() {
          vec3 c = texture2D(tScene, vUv).rgb; if (!(dot(c, c) < 1e8)) c = vec3(0.0); float z = texture2D(tDepth, vUv).r;
          vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); v /= v.w;
          vec3 cam = uCamWorld[3].xyz, dir = normalize(mat3(uCamWorld) * v.xyz); float d = length(v.xyz);
          float s = clamp(dot(dir, uSun), 0.0, 1.0);
          if (z < 1.0) {
            // Thicker near the ground, brighter towards the sun
            float drop = 0.055; float y0 = max(cam.y + 0.5, 0.0), dy = dir.y * d;
            float thick = abs(dy) < 0.01 ? exp(-y0 * drop) : exp(-y0 * drop) * (1.0 - exp(-dy * drop)) / (dy * drop);
            float fog = 1.0 - exp(-d * uThick * max(thick, 0.0));
            vec3 haze = mix(uHaze, uGlow, pow(s, 3.0) * 0.8 + 0.2 * s);
            c = mix(c, haze, fog);
          }
          // Shafts of light: walk towards the sun and count the open sky
          if (uSunScreen.z > 0.0) {
            vec2 stepUv = (uSunScreen.xy - vUv) / 22.0 * 0.85; vec2 p = vUv + stepUv * fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))); float open = 0.0;
            for (int i = 0; i < 22; i++) { p += stepUv; if (p.x > 0.0 && p.x < 1.0 && p.y > 0.0 && p.y < 1.0) open += step(0.99999, texture2D(tDepth, p).r) * (1.0 - float(i) / 30.0); else open += 0.35; }
            c += uShafts * open / 22.0 * pow(s, 5.0) * 0.26 * uSunScreen.z;
          }
          // Daylight drains away, towards a cold violet
          float grey = dot(c, vec3(0.25, 0.6, 0.15)); c = mix(c, mix(vec3(grey), c, 0.45) * vec3(0.17, 0.13, 0.30), uDark);
          gl_FragColor = vec4(min(c, vec3(40.0)), 1.0);
        }`})),this.lens=new Oe(new U({uniforms:{tDiffuse:{value:null},tDepth:{value:s},uNear:{value:.1},uFar:{value:2e3},uFocus:{value:2},uBlur:{value:1},uSharp:{value:.3},uPixel:{value:new z},uWideness:{value:1},uBentHole:{value:new $},uBentWave:{value:new $}},vertexShader:Je,fragmentShader:`${Kt} uniform sampler2D tDiffuse; uniform float uFocus, uBlur, uSharp; uniform vec2 uPixel;
        ${Li}
        float coc(float d){ float off = max(0.0, abs(d - uFocus) - uSharp); return clamp(off / d * uBlur * 30.0, 0.0, 15.0); }
        void main() {
          vec2 at = bend(vUv); float d0 = viewDepth(at), c0 = coc(d0);
          // A pixel on the outline belongs to the sharp side, or the edge turns into steps
          float soft = 1.0; for (int i = 0; i < 4; i++) { vec2 o = i < 2 ? vec2(float(i) * 2.0 - 1.0, 0.0) : vec2(0.0, float(i) * 2.0 - 5.0); float dn = viewDepth(at + o / vec2(textureSize(tDepth, 0))); if (dn < d0 - 0.06 && coc(dn) < c0 * 0.6) { soft = 0.0; } } vec3 sum = texture2D(tDiffuse, at).rgb; float total = 1.0;
          float a = 6.2832 * fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))); float r = 0.9;
          for (int i = 0; i < 64; i++) {
            if (r > 15.0) break;
            vec2 uv = at + vec2(cos(a), sin(a)) * uPixel * r; vec3 s = min(texture2D(tDiffuse, uv).rgb, vec3(9.0)); float d = viewDepth(uv), c = coc(d);
            if (d > d0) c = min(c, c0 * 2.0);
            float m = smoothstep(r - 0.9, r + 0.9, c);
            sum += mix(sum / total, s, m); total += 1.0; a += 2.39996; r += 1.75 / r;
          }
          gl_FragColor = vec4(soft > 0.5 ? sum / total : mix(sum / total, texture2D(tDiffuse, at).rgb, 0.6), 1.0);
        }`})),this.film=new Oe({uniforms:{tDiffuse:{value:null},uTime:{value:0}},vertexShader:Je,fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
        void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; vec2 q = vUv - 0.5; c *= 1.0 - 0.55 * dot(q, q);
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, 1.04); c = mix(c, c * c * (3.0 - 2.0 * c), 0.28);
          vec2 p = gl_FragCoord.xy + fract(uTime * 7.13) * 311.0; float n = fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
          gl_FragColor = vec4(c + n * 0.016 * (1.0 - l * 0.6), 1.0); }`}),this.composer.addPass(this.air),this.composer.addPass(this.lens),this.composer.addPass(this.magicPass);const{uWideness:o,uBentHole:r,uBentWave:a}=this.lens.uniforms;this.shared={tDepth:{value:s},uNear:{value:.1},uFar:{value:2e3},uScreen:{value:new z(1,1)},uTime:{value:0},uWideness:o,uBentHole:r,uBentWave:a};const n=new ce(new z(256,256),.26,.7,1.7);this.composer.addPass(n);const l=new hr;this.composer.addPass(l),this.composer.addPass(this.film);const c=new vi(2,2).deleteAttribute("normal"),u=(...h)=>new Q().add(...h.map(f=>new be(c,f)));this.passes={air:[this.air,this.air.material],lens:[this.lens,this.lens.material],glow:[n,n.materialHighPassFilter,...n.separableBlurMaterials,n.compositeMaterial,n.blendMaterial],output:[l,l.material],film:[this.film,this.film.material]},this.steps={inside:u(this.air.material,this.lens.material,n.materialHighPassFilter,...n.separableBlurMaterials,n.compositeMaterial,n.blendMaterial),last:u(this.film.material)}}focus=2;blur=1;sharp=.3;dark=0;hole={at:new x,size:.1,power:0};wave={at:new x,radius:0,power:0};magic=new Q;shared;scene;composer;air;lens;film;magicPass=new mr(this.magic);steps;passes;get bytes(){return this.scene.width*this.scene.height*(84+16/3)}get size(){return this.shared.uScreen.value}zoom(e){}photo(e,i){this.resize(e,i,1)}resize(e,i,s){lt(this.scene,Math.floor(e*s),Math.floor(i*s)),this.composer.setPixelRatio(s),this.composer.setSize(e,i),this.lens.uniforms.uWideness.value=e/i,this.shared.uScreen.value.set(Math.floor(e*s),Math.floor(i*s));const o=Math.max(1,i*s/1e3);this.lens.uniforms.uPixel.value.set(o/(e*s),o/(i*s))}breathe({haze:e,glow:i,shafts:s,thick:o}){const{uHaze:r,uGlow:a,uShafts:n,uThick:l}=this.air.uniforms;r.value.set(...e),a.value.set(...i),n.value.set(...s),l.value=o}simplify(){const{scene:e,renderer:i,passes:s,composer:o}=this,r=Object.keys(s).filter(n=>{const[l,...c]=s[n];return l.enabled&&Fi(i,Object.fromEntries(c.entries())).length});if(r.length){for(const n of r)s[n][0].enabled=!1;return`without ${r.join(" ")}`}if(e.samples)return e.samples=0,e.dispose(),"no smooth edges";if(!S.half)return null;Et(i);const a=s.glow[0];for(const n of[e,o.renderTarget1,o.renderTarget2,a.renderTargetBright,...a.renderTargetsHorizontal,...a.renderTargetsVertical])n.dispose();return"8 bits"}prepare(e,i,s,o=!1,r=1,a){return re(this.renderer,[{scene:this.steps.inside,target:this.composer.renderTarget1,shadersOnly:!0},{scene:this.steps.last,target:null,shadersOnly:!0},{scene:e,target:this.scene},{scene:this.magic,target:this.composer.renderTarget1,shownOnly:o}],i,s,r,a)}prepareLate(e,i,s,o,r=1,a){return re(this.renderer,[{scene:e,target:this.scene,only:s}],i,a,r,o)}prepareMagic(e,i){return re(this.renderer,[{scene:this.magic,target:this.composer.renderTarget1}],e,void 0,1,i)}like(e){return bi(this.scene,e)}render(e,i,s){const o=this.air.uniforms,r=this.lens.uniforms;this.magicPass.camera=i,this.shared.uTime.value=s,o.uDark.value=this.dark,qe(r.uBentHole.value,this.hole.at,this.hole.size,this.hole.power,i),qe(r.uBentWave.value,this.wave.at,this.wave.radius,this.wave.power,i);for(const l of[o,r,this.shared])l.uNear.value=i.near,l.uFar.value=i.far;o.uInvProj.value.copy(i.projectionMatrixInverse),o.uCamWorld.value.copy(i.matrixWorld);const a=i.getWorldDirection(new x).dot(this.sun),n=this.sun.clone().multiplyScalar(1e3).add(i.position).project(i);o.uSunScreen.value.set(n.x*.5+.5,n.y*.5+.5,B.smoothstep(a,.35,.8)),r.uFocus.value=this.focus,r.uBlur.value=this.blur,r.uSharp.value=this.sharp,this.film.uniforms.uTime.value=s%10,this.renderer.setRenderTarget(this.scene),this.renderer.render(e,i),this.renderer.setRenderTarget(null),this.composer.render()}}function qe(t,e,i,s,o){const r=e.clone().applyMatrix4(o.matrixWorldInverse),a=-r.z;if(s<=0||a<o.near){t.w=0;return}r.applyMatrix4(o.projectionMatrix),t.set(r.x*.5+.5,r.y*.5+.5,i*o.projectionMatrix.elements[5]/a/2,s)}const Vt="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Xt=`
  uniform sampler2D tScene; uniform highp sampler2D tDepth; uniform vec2 uPart, uScreen; uniform float uNear, uFar, uFocus, uBlur, uSharp, uThick; uniform mat3 uRays; uniform vec3 uFrom, uSun, uHaze, uGlow;
  vec3 picture(vec2 uv) { vec3 c = texture2D(tScene, min(uv * uPart, uPart - 0.5 / vec2(textureSize(tScene, 0)))).rgb; return dot(c, c) < 1e8 ? c : vec3(0.0); }
  float depthAt(ivec2 p) { return texelFetch(tDepth, clamp(p, ivec2(0), ivec2(uScreen) - 1), 0).r; }
  float metres(float z) { return uNear * uFar / (uFar - z * (uFar - uNear)); }
  // How far a point is out of focus, in thousandths of the height of the picture. Below zero in front of the focus
  float circle(float d) { float off = d - uFocus; return clamp(sign(off) * max(0.0, abs(off) - uSharp) / d * uBlur * 30.0, -15.0, 15.0); }
  vec3 air(vec3 c, vec3 ray, float z, float s) {
    if (z >= 1.0) return c;
    // Thicker near the ground, brighter towards the sun
    float m = metres(z), d = length(ray) * m, y0 = max(uFrom.y + 0.5, 0.0) * 0.055, dy = ray.y * m * 0.055;
    float thick = abs(dy) < 0.0006 ? exp(-y0) : exp(-y0) * (1.0 - exp(-dy)) / dy;
    return mix(c, mix(uHaze, uGlow, s * s * s * 0.8 + 0.2 * s), 1.0 - exp(-d * uThick * max(thick, 0.0)));
  }`;class gr{constructor(e,i){this.renderer=e,this.sun=i,this.scene=K(!0,me()),this.scene.samples=4;const s=this.scene.depthTexture=new rt(1,1,at);this.shared={tDepth:{value:s},uNear:{value:.1},uFar:{value:2e3},uScreen:{value:this.size},uTime:{value:0},uWideness:{value:1},uBentHole:{value:new $},uBentWave:{value:new $}};const o=this.deep={...this.shared,tScene:{value:this.scene.texture},uPart:{value:new z(1,1)},uFocus:{value:2},uBlur:{value:1},uSharp:{value:.3},uThick:{value:0},uRays:{value:new Ue},uFrom:{value:new x},uSun:{value:i},uHaze:{value:new x},uGlow:{value:new x}},r=(l,c)=>new U({uniforms:l,vertexShader:Vt,fragmentShader:`varying vec2 vUv; ${c}`,depthTest:!1,depthWrite:!1,toneMapped:!1}),[a,n]=this.half;this.steps={soften:r(o,`${Xt}
        void main() {
          ivec2 p = ivec2(gl_FragCoord.xy) * 2; float z = depthAt(p), c = circle(metres(z));
          for (int i = 1; i < 4; i++) { float zn = depthAt(p + ivec2(i & 1, i >> 1)), cn = circle(metres(zn)); if (abs(cn) < abs(c)) { c = cn; z = zn; } }
          vec3 ray = uRays * vec3(vUv, 1.0); float s = clamp(dot(normalize(ray), uSun), 0.0, 1.0);
          gl_FragColor = vec4(min(air(picture(vUv), ray, z, s), vec3(9.0)), c);
        }`),spread:r({tHalf:{value:a.texture},uPart:o.uPart,uWideness:o.uWideness,uMost:{value:15}},`uniform sampler2D tHalf; uniform vec2 uPart; uniform float uWideness, uMost;
        void main() {
          vec2 edge = uPart - 0.5 / vec2(textureSize(tHalf, 0)); vec4 own = texture2D(tHalf, min(vUv * uPart, edge)); float c0 = abs(own.a);
          vec3 sum = own.rgb; float total = 1.0, over = 0.0, k = max(0.9, uMost * uMost / 36.0), a = 6.2832 * fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))), r = sqrt(k);
          for (int i = 0; i < 24; i++) {
            if (r > uMost) break;
            vec4 s = texture2D(tHalf, min((vUv + vec2(cos(a) / uWideness, sin(a)) * r * 0.001) * uPart, edge)); float c = abs(s.a);
            if (s.a > own.a) c = min(c, c0 * 2.0);
            float m = smoothstep(r - k / r, r + k / r, c);
            sum += mix(sum / total, s.rgb, m); if (s.a < own.a - 0.5) over += m; total += 1.0; a += 2.39996; r += k / r;
          }
          float w = max(smoothstep(0.35, 1.6, c0), min(1.0, over / total * 1.6));
          gl_FragColor = vec4(sum / total * w, w);
        }`),shine:r({...this.shared,uSunScreen:{value:new x}},`uniform highp sampler2D tDepth; uniform vec2 uScreen; uniform vec3 uSunScreen;
        void main() {
          vec2 by = (uSunScreen.xy - vUv) / 12.0 * 0.85, p = vUv + by * fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))); float open = 0.0;
          for (int i = 0; i < 12; i++) { p += by; if (p.x > 0.0 && p.x < 1.0 && p.y > 0.0 && p.y < 1.0) open += step(0.99999, texelFetch(tDepth, ivec2(p * uScreen), 0).r) * (1.0 - float(i) / 16.4); else open += 0.35; }
          gl_FragColor = vec4(open / 12.0);
        }`),join:r({...o,tSoft:{value:n.texture},tBeams:{value:this.beams.texture},uShafts:{value:new x},uShine:{value:0},uDark:{value:0},uFine:{value:0}},`${Xt}
        uniform sampler2D tSoft, tBeams; uniform float uFine; uniform vec3 uShafts; uniform float uDark, uShine; ${Li}
        void main() {
          vec2 at = bend(vUv); ivec2 p = ivec2(at * uScreen); float z = depthAt(p), d = metres(z), c0 = abs(circle(d));
          vec3 ray = uRays * vec3(at, 1.0); float s = clamp(dot(normalize(ray), uSun), 0.0, 1.0);
          vec3 c = picture(at);
          if (uFine > 0.0 && c0 > 0.35) {
            // Only a little out of focus: a few looks at the whole picture, or half the size would make it softer than it is. The air comes once, after them: they are at most three dots away
            float a = 6.2832 * fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))), r = 0.9, total = 1.0, edge = 1.0; vec3 sum = c;
            for (int i = 0; i < 4; i++) { float dn = metres(depthAt(p + (i < 2 ? ivec2(i * 2 - 1, 0) : ivec2(0, i * 2 - 5)))), cn = abs(circle(dn)); if (dn < d - 0.06 && cn < c0 * 0.6) edge = min(edge, mix(0.4, 1.0, smoothstep(0.3, 1.2, cn))); }
            for (int i = 0; i < 5; i++) {
              vec2 q = at + vec2(cos(a) / uWideness, sin(a)) * r * 0.001; float dn = metres(depthAt(ivec2(q * uScreen))), cn = abs(circle(dn)); if (dn > d) cn = min(cn, c0 * 2.0);
              sum += mix(sum / total, min(picture(q), vec3(9.0)), smoothstep(r - 0.9, r + 0.9, cn)); total += 1.0; a += 2.39996; r += 1.75 / r;
            }
            c = mix(c, sum / total, edge);
          }
          c = air(c, ray, z, s);
          if (uBlur > 0.0 && uFine == 0.0) {
            vec2 size = vec2(textureSize(tSoft, 0)), edge = uPart - 0.5 / size, q = at * uPart, o = clamp(c0 * 0.25, 0.25, 0.8) / size;
            // Four looks, so that the grain of the few points disappears
            vec4 b = 0.25 * (texture2D(tSoft, min(q + o, edge)) + texture2D(tSoft, min(q - o, edge)) + texture2D(tSoft, min(q + vec2(o.x, -o.y), edge)) + texture2D(tSoft, min(q + vec2(-o.x, o.y), edge))); float k = max(smoothstep(0.7, 2.4, c0), texelFetch(tSoft, min(p / 2, ivec2(uPart * size) - 1), 0).a);
            // A pixel on a sharp outline belongs to the sharp side, or the edge turns into steps. Beside something soft it would be a thin dark line
            if (c0 > 0.35) for (int i = 0; i < 4; i++) { float dn = metres(depthAt(p + (i < 2 ? ivec2(i * 2 - 1, 0) : ivec2(0, i * 2 - 5)))), cn = abs(circle(dn)); if (dn < d - 0.06 && cn < c0 * 0.6) { k *= mix(0.1, 1.0, smoothstep(0.3, 1.2, cn)); break; } }
            c = mix(c, b.rgb / max(b.a, 0.001), k * smoothstep(0.02, 0.15, b.a));
          }
          if (uShine > 0.0) c += uShafts * uShine * texture2D(tBeams, at).r * pow(s, 5.0);
          // Daylight drains away, towards a cold violet
          float grey = dot(c, vec3(0.25, 0.6, 0.15)); c = mix(c, mix(vec3(grey), c, 0.45) * vec3(0.17, 0.13, 0.30), uDark);
          gl_FragColor = vec4(min(c, vec3(40.0)), 1.0);
        }`),bright:r({tMid:{value:this.mid.texture},uPart:o.uPart},`uniform sampler2D tMid; uniform vec2 uPart;
        void main() {
          vec2 t = 2.0 / vec2(textureSize(tMid, 0)), edge = uPart - 0.25 * t; vec3 sum = vec3(0.0);
          for (int i = 0; i < 4; i++) { vec3 c = texture2D(tMid, clamp(vUv * uPart + (vec2(i & 1, i >> 1) * 2.0 - 1.0) * t, vec2(0.0), edge)).rgb; if (dot(c, c) < 1e8) sum += c * smoothstep(1.7, 1.71, dot(c, vec3(0.2126, 0.7152, 0.0722))); }
          gl_FragColor = vec4(sum / 4.0, 1.0);
        }`),halo:r({tBright:{value:this.glow[0].texture}},`uniform sampler2D tBright;
        const float WIDE[4] = float[4](${wr.map(l=>l.toFixed(2)).join(", ")}), SHARE[4] = float[4](${xr.map(l=>l.toFixed(3)).join(", ")});
        void main() {
          vec3 sum = 0.44 * textureLod(tBright, vUv, 0.0).rgb;
          // Looks that lie further apart use a softer picture, or the sun would have eight copies of itself around it
          for (int k = 0; k < 3; k++) {
            float level = float(k + 1); vec2 t = WIDE[k] * exp2(level) / vec2(textureSize(tBright, 0)); vec3 soft = 0.16 * textureLod(tBright, vUv, level).rgb;
            for (int i = 0; i < 8; i++) { float a = float(i) * 0.7854 + 0.39 * float(k & 1); soft += (i % 2 == 0 ? 0.13 : 0.08) * textureLod(tBright, vUv + vec2(cos(a), sin(a)) * t * (i % 2 == 0 ? 1.0 : 1.75), level + float(i & 1)).rgb; }
            sum += SHARE[k] * soft;
          }
          // The softest picture has no softer one, so it needs two closed rings around the middle
          vec2 t = WIDE[3] * 16.0 / vec2(textureSize(tBright, 0)); vec3 soft = 0.106 * textureLod(tBright, vUv, 4.0).rgb;
          for (int i = 0; i < 18; i++) { float a = i < 6 ? float(i) * 1.0472 : (float(i) - 5.5) * 0.5236; soft += (i < 6 ? 0.080 : 0.0345) * textureLod(tBright, vUv + vec2(cos(a), sin(a)) * t * (i < 6 ? 1.0 : 2.0), 4.0).rgb; }
          gl_FragColor = vec4(sum + SHARE[3] * soft, 1.0);
        }`),film:r({tMid:{value:this.mid.texture},tGlow:{value:this.glow[1].texture},uPart:o.uPart,uTime:{value:0},toneMappingExposure:{value:1}},`uniform sampler2D tMid, tGlow; uniform vec2 uPart; uniform float uTime;
        #include <tonemapping_pars_fragment>
        vec2 size, edge;
        // Very bright points must not leave dark rings around them, so they count less
        vec4 spot(vec2 at, float w) { vec3 c = texture2D(tMid, min(at / size, edge)).rgb; w /= 1.0 + max(c.r, max(c.g, c.b)); return vec4(c * w, w); }
        void main() {
          // The picture is smaller than the canvas. This keeps edges and hairs crisp while it grows (Catmull and Rom, five looks instead of sixteen)
          size = vec2(textureSize(tMid, 0)); edge = uPart - 0.5 / size;
          vec2 p = vUv * uPart * size, o = floor(p - 0.5) + 0.5, f = p - o, w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f), w12 = w1 + w2, m = o + w2 / w12;
          vec4 sum = spot(m, w12.x * w12.y) + spot(vec2(m.x, o.y - 1.0), w12.x * w0.y) + spot(vec2(m.x, o.y + 2.0), w12.x * w3.y) + spot(vec2(o.x - 1.0, m.y), w0.x * w12.y) + spot(vec2(o.x + 2.0, m.y), w3.x * w12.y);
          vec3 c = ACESFilmicToneMapping(max(sum.rgb / sum.a, vec3(0.0)) + 0.78 * texture2D(tGlow, vUv).rgb);
          c = mix(12.92 * c, 1.055 * pow(c, vec3(0.41666)) - 0.055, step(0.0031308, c));
          vec2 q = vUv - 0.5; c *= 1.0 - 0.55 * dot(q, q);
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, 1.04); c = mix(c, c * c * (3.0 - 2.0 * c), 0.28);
          vec2 g = gl_FragCoord.xy + fract(uTime * 7.13) * 311.0; float n = fract(52.9829 * fract(dot(floor(g), vec2(0.06711056, 0.00583715))) + 7.31 * fract(dot(floor(g.yx), vec2(0.7548777, 0.5698403)))) - 0.5;
          gl_FragColor = vec4(c + n * 0.016 * (1.0 - l * 0.6), 1.0);
        }`)}}focus=2;blur=1;sharp=.3;dark=0;hole={at:new x,size:.1,power:0};wave={at:new x,radius:0,power:0};magic=new Q;shared;size=new z(1,1);get bytes(){const{width:e,height:i}=this.scene,s=e*i,o=S.slim?4:8;return s*(4*(o+4)*(this.strip?0:1)+o+4+8+(this.mid.depthBuffer?4:0))+(this.strip?this.strip.width*this.strip.height*5*(o+4):0)+s/4*8*2+s/16+this.glow.reduce((r,a)=>r+a.width*a.height*o,0)*7/6}scene;mid=K();half=[K(),K()];beams=K(!1,{type:hi,format:mi});glow=[K(!1,{...me(),generateMipmaps:S.small,minFilter:S.small?Hs:Gs}),K(!1,me())];quad=new Xe;plane=new vi(2,2).deleteAttribute("normal");steps;deep;without=new Set;warm=!1;strip=null;photo(e,i){const{scene:s}=this,{samples:o}=s,r=s.width*s.height/4;o&&(this.strip=K(!0,me()),this.strip.samples=o,this.strip.depthTexture=new rt(1,1,at),lt(this.strip,e,Math.max(16,Math.min(i,Math.floor(r/e)))),s.samples=0,s.dispose()),this.fill(e,i,e/i)}resize(e,i,s){const{strip:o,scene:r}=this;o&&(r.samples=o.samples,r.dispose(),o.depthTexture.dispose(),o.dispose(),this.strip=null),this.fill(Math.floor(e*s),Math.floor(i*s),e/i)}fill(e,i,s){const o=r=>[Math.max(1,Math.ceil(e/r)),Math.max(1,Math.ceil(i/r))];lt(this.scene,e,i),this.mid.setSize(e,i);for(const r of this.half)r.setSize(...o(2));this.beams.setSize(...o(4));for(const r of this.glow)r.setSize(16*Math.ceil(e/64),16*Math.ceil(i/64));this.shared.uWideness.value=s,this.zoom(1)}zoom(e){const{width:i,height:s}=this.scene;this.size.set(Math.max(2,2*Math.round(i*e/2)),Math.max(2,2*Math.round(s*e/2))).min(new z(i,s)),this.deep.uPart.value.set(this.size.x/i,this.size.y/s);const o=(r,a,n)=>{r.viewport.set(0,0,a,n),r.scissor.set(0,0,a,n),r.scissorTest=!0};o(this.scene,this.size.x,this.size.y),o(this.mid,this.size.x,this.size.y);for(const r of this.half)o(r,Math.ceil(this.size.x/2),Math.ceil(this.size.y/2))}breathe({haze:e,glow:i,shafts:s,thick:o}){const{uHaze:r,uGlow:a,uThick:n}=this.deep;r.value.set(...e),a.value.set(...i),n.value=o,this.steps.join.uniforms.uShafts.value.set(...s).multiplyScalar(.26)}simplify(){const{steps:e,scene:i,renderer:s,without:o}=this,r=l=>{for(const c of l){const{uniforms:u}=e[c];o.add(c),(c==="join"||c==="film")&&(e[c]=new U({uniforms:u,vertexShader:Vt,fragmentShader:vr[c],depthTest:!1,depthWrite:!1,toneMapped:!1}))}},a=Fi(s,e).filter(l=>!o.has(l)),n=Object.keys(e).filter(l=>!o.has(l));if(a.length)return r(a),`without ${a.join(" ")}`;if(S.slim){S.slim=!1;for(const l of[i,...this.glow])Object.assign(l.texture,me()),l.dispose();return"16 bits"}if(i.samples)return i.samples=0,i.dispose(),"no smooth edges";if(n.length)return r(n),"only the plain picture";if(!S.half)return null;Et(s);for(const l of[i,this.mid,...this.half,...this.glow])l.dispose();return"8 bits"}async prepare(e,i,s,o=!1,r=1,a=()=>!0){const{film:n,...l}=this.steps,c=(...f)=>new Q().add(...f.map(d=>new be(this.plane,d)));if(await re(this.renderer,[{scene:c(...Object.values(l)),target:this.mid,shadersOnly:!0},{scene:c(n),target:null,shadersOnly:!0},{scene:e,target:this.scene},{scene:this.magic,target:this.mid,shownOnly:o}],i,s,r,a),this.warm||!a())return;this.warm=!0;const u=this.renderer.getRenderTarget(),h={soften:this.half[0],spread:this.half[1],shine:this.beams};for(const f of["soften","spread","shine"])this.run(f,h[f]);this.renderer.setRenderTarget(u)}prepareLate(e,i,s,o,r=1,a){return re(this.renderer,[{scene:e,target:this.scene,only:s}],i,a,r,o)}prepareMagic(e,i){return re(this.renderer,[{scene:this.magic,target:this.mid}],e,void 0,1,i)}like(e){return bi(this.scene,e)}render(e,i,s){const{renderer:o,steps:r,deep:a,shared:n,sun:l}=this,[c,u]=this.half,h=i.projectionMatrix.elements;n.uTime.value=s,n.uNear.value=i.near,n.uFar.value=i.far,qe(n.uBentHole.value,this.hole.at,this.hole.size,this.hole.power,i),qe(n.uBentWave.value,this.wave.at,this.wave.radius,this.wave.power,i);const f=1/h[0],d=1/h[5];a.uRays.value.set(2*f,0,(h[8]-1)*f,0,2*d,(h[9]-1)*d,0,0,-1).premultiply(br.setFromMatrix4(i.matrixWorld)),a.uFrom.value.setFromMatrixPosition(i.matrixWorld),a.uFocus.value=this.focus,a.uSharp.value=this.sharp;const m=S.half&&!this.without.has("soften")&&!this.without.has("spread"),p=Math.min(m?15:et,this.blur*30);a.uBlur.value=p<=.8?0:m?this.blur:Math.min(this.blur,et/30),r.spread.uniforms.uMost.value=p,r.join.uniforms.uDark.value=this.dark,r.film.uniforms.uTime.value=s%10,r.film.uniforms.toneMappingExposure.value=o.toneMappingExposure,this.strip?this.inStrips(this.strip,e,i):(o.setRenderTarget(this.scene),o.render(e,i));const g=p<=et;r.join.uniforms.uFine.value=g&&p>.8?1:0,g||(this.run("soften",c),this.run("spread",u));const E=yr.copy(l).multiplyScalar(1e3).add(i.position).project(i),v=i.getWorldDirection(kr).dot(l),b=this.without.has("shine")?0:B.smoothstep(v,.35,.8);r.shine.uniforms.uSunScreen.value.set(E.x*.5+.5,E.y*.5+.5,b),r.join.uniforms.uShine.value=b,b>0&&this.run("shine",this.beams),this.hollow(),this.run("join",this.mid),this.magic.children.some(O=>O.visible)&&(o.autoClear=!1,o.render(this.magic,i),o.autoClear=!0);const{glow:A}=this;this.run("bright",A[0]),this.run("halo",A[1]),this.run("film",null)}inStrips(e,i,s){const{renderer:o,scene:r}=this,{width:a,height:n}=r,{shadowMap:l}=o,c=l.autoUpdate,u=e.height,h=new qs(new z),f=new z;o.initRenderTarget(r);for(let d=0;d<n;d+=u)e.viewport.set(0,-d,a,n),o.setRenderTarget(e),o.render(i,s),l.autoUpdate=!1,h.max.set(a,Math.min(u,n-d)),f.set(0,d),o.copyTextureToTexture(e.texture,r.texture,h,f),o.copyTextureToTexture(e.depthTexture,r.depthTexture,h,f);l.autoUpdate=c}hollow(){const e=this.magic.children.some(i=>{const s=i.material;return i.visible&&!!s?.depthTest&&s.depthWrite});this.calm=e?0:this.calm+1,!(e===this.mid.depthBuffer||!e&&this.calm<600)&&(this.mid.depthBuffer=e,this.mid.dispose())}calm=0;run(e,i){e!=="join"&&e!=="film"&&this.without.has(e)||(this.quad.material=this.steps[e],this.renderer.setRenderTarget(i),this.quad.render(this.renderer))}}const vr={join:"varying vec2 vUv; uniform sampler2D tScene; uniform vec2 uPart; void main() { gl_FragColor = vec4(texture2D(tScene, vUv * uPart).rgb, 1.0); }",film:"varying vec2 vUv; uniform sampler2D tMid; uniform vec2 uPart; uniform float toneMappingExposure; void main() { vec3 c = max(texture2D(tMid, vUv * uPart).rgb, vec3(0.0)) * toneMappingExposure; c = c * (2.51 * c + 0.03) / (c * (2.43 * c + 0.59) + 0.14); gl_FragColor = vec4(pow(clamp(c, 0.0, 1.0), vec3(0.4545)), 1.0); }"},et=3.6,xr=[.532,.522,.587,.875],wr=[1.1,1.5,1.5,1.35],br=new Ue,yr=new x,kr=new x;function K(t=!1,e={type:H}){return new X(1,1,{depthBuffer:t,...e})}function ct(t,e,i){const s=At[t],o=s.replace(e,i);if(o===s)throw new Error(`three has changed: look at ${t}`);At[t]=o}ct("shadowmap_pars_fragment",/float depth = textureLod\( shadowMap, shadowCoord\.xy, 0\.0 \)\.r;[\s\S]*?#endif/,`
				ivec2 last = textureSize( shadowMap, 0 ) - 1; float sum = 0.0;
				for ( int n = 0; n < 3; n ++ ) {
					vec2 p = shadowCoord.xy * vec2( last + 1 ) - 0.5 + shadowRadius * ( n == 0 ? vec2( 0.0, 0.62 ) : n == 1 ? vec2( 0.54, - 0.31 ) : vec2( - 0.54, - 0.31 ) ), part = fract( p ); ivec2 at = ivec2( floor( p ) );
					vec4 lit = step( vec4( shadowCoord.z ), vec4( texelFetch( shadowMap, clamp( at, ivec2( 0 ), last ), 0 ).r, texelFetch( shadowMap, clamp( at + ivec2( 1, 0 ), ivec2( 0 ), last ), 0 ).r,
						texelFetch( shadowMap, clamp( at + ivec2( 0, 1 ), ivec2( 0 ), last ), 0 ).r, texelFetch( shadowMap, clamp( at + ivec2( 1, 1 ), ivec2( 0 ), last ), 0 ).r ) );
					sum += mix( mix( lit.x, lit.y, part.x ), mix( lit.z, lit.w, part.x ), part.y );
				}
				shadow = sum * 0.333333;`);k&&(ct("shadowmap_pars_fragment",/float phi = interleavedGradientNoise\( gl_FragCoord\.xy \) \* PI2;\s*shadow = \([\s\S]*?\) \* 0\.2;/,`
				vec2 dots = shadowCoord.xy * shadowMapSize, mid = floor( dots + 0.5 ), part = dots + 0.5 - mid, w0 = 3.0 - 2.0 * part, w1 = 1.0 + 2.0 * part;
				vec2 a = ( mid - 1.5 + ( 2.0 - part ) / w0 ) * texelSize, b = ( mid + 0.5 + part / w1 ) * texelSize;
				shadow = ( w0.y * ( w0.x * texture( shadowMap, vec3( a, shadowCoord.z ) ) + w1.x * texture( shadowMap, vec3( b.x, a.y, shadowCoord.z ) ) )
					+ w1.y * ( w0.x * texture( shadowMap, vec3( a.x, b.y, shadowCoord.z ) ) + w1.x * texture( shadowMap, vec3( b, shadowCoord.z ) ) ) ) * 0.0625;`),ct("lights_fragment_begin",/(getPointLightInfo\( pointLight, geometryPosition, directLight \);[\s\S]*?)RE_Direct\( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight \);/,`$1
		#ifdef STANDARD
			#ifdef CLOSE_LAMP
			directLight.color *= min( 1.0, 0.9 / max( max( directLight.color.r, directLight.color.g ), max( directLight.color.b, 0.001 ) ) );
			#endif
			reflectedLight.directDiffuse += directLight.color * saturate( dot( geometryNormal, directLight.direction ) ) * RECIPROCAL_PI * material.diffuseContribution;
		#else
			RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
		#endif`));const Qt=.94,Sr=.6,Yt=30;class Tr{constructor(e){this.zoom=e}share=1;pace=Le();last=0;spent=0;count=0;late=0;calm=0;patience=6;since=1/0;before=null;get least(){return Math.sqrt(D.pixels[1]/D.pixels[0])}due(e){return e-this.last<1e3/this.pace-6?!1:(this.last=e,!0)}see(e){if(e>.25){this.spent=this.count=this.late=0;return}if(this.spent+=e,this.since+=e,this.count++,e>1.4/this.pace&&this.late++,this.spent<Sr)return;const i=this.spent/this.count,s=this.late/this.count>.2;this.spent=this.count=this.late=0,s?this.slower(i):++this.calm>=this.patience&&this.better()}slower(e){if(this.since<Yt&&(this.patience=Math.min(120,this.patience*2)),this.since=1/0,this.calm=0,this.before??={share:this.share,each:e,steps:0},++this.before.steps>3&&e>this.before.each*.92){this.set(this.before.share),this.before=null,this.pace===60?(this.pace=30,Nt()):(this.calm=-20,this.patience=60);return}this.share>this.least?this.set(Math.max(this.least,this.share*Qt)):this.pace===60?(this.pace=30,Nt(),this.before=null,this.set(Math.min(1,this.share*1.2)),this.calm=-4):Ro()}better(){this.before=null,this.calm=-4,this.share<1?(this.since>=Yt&&this.since<1/0&&this.pace===Le()&&(this.patience=Math.max(6,this.patience/2)),this.since=0,this.set(Math.min(1,this.share/Qt))):this.pace<Le()&&this.patience<120?(this.since=0,this.pace=60,this.patience=Math.min(120,Math.max(30,this.patience*2))):this.calm=0}set(e){this.share=e,this.zoom(e)}}const Mr={kinds:`
  #define PETAL 19
  #define RAIN 20
  #define MOSS 21
  #define MUSH 22`,soft:" || int(vKind) == PETAL || int(vKind) == MOSS",relief:`
    else if (kind == PETAL) {
      if (extra < 0.9) { // fine ribs run from the root to the tip
        float tone = grain(p * vec2(17.0, 5.0)).r - 0.47, rib = (0.5 + 0.5 * cos(2600.0 * p.x + 9.0 * tone)) * smoothstep(0.0013, 0.0005, px), fold = exp(-abs(p.x) / 0.0016);
        h += 0.00009 * rib + 0.0013 * tone - 0.0007 * fold; look.z += 0.09 * (rib - 0.5) + 0.8 * tone - 0.10 * fold;
      } else { // two families of spirals, as in a real sunflower
        float a = atan(p.y, p.x) * 5.4113, l = 5.4113 * log(max(length(p), 0.0015)); vec2 c = fract(vec2(a + l, a - l)) - 0.5;
        look.y = clamp(1.0 - 3.6 * dot(c, c), 0.0, 1.0) * smoothstep(0.0040, 0.0015, px); h += 0.0019 * sqrt(look.y); look.z = grain(rest * 30.0).r;
      }
    } else if (kind == RAIN) {
      vec2 q = p / 0.0115, i = floor(q); float a = h21(i + 2.3), b = h21(i + 11.7), wide = mix(0.0009, 0.0034, a * a); vec2 o = (fract(q) - 0.5 - 0.44 * (vec2(b, a) - 0.5)) * 0.0115;
      float drop = clamp(1.0 - dot(o, o) / (wide * wide), 0.0, 1.0) * step(0.30, b) * smoothstep(0.0024, 0.0009, px); vec4 g = grain(p * vec2(6.0, 11.0));
      h += 0.60 * wide * sqrt(drop) + (extra > 0.03 ? 0.0013 : 0.0004) * (g.r - 0.47); look.y = drop; look.z += 0.4 * (g.r - 0.47);
    } else if (kind == MOSS) {
      // Cushions of moss, tufts on them, and very fine tips
      float big = grain(rest * 7.5).r, tuft = grain(rest * 27.0 + 0.4).r, fine = grain(rest * 78.0 + 0.7).r, near = smoothstep(0.0026, 0.0008, px);
      h += 0.0062 * big + 0.0040 * tuft + 0.0017 * fine * near; look.z = 0.50 + 0.75 * (big - 0.47) + 1.15 * (tuft - 0.47) + 0.95 * near * (fine - 0.47); look.y = big;
    } else if (kind == MUSH) {
      look.y = 0.0; look.z = grain(rest * 12.0 + 0.2).r;
      if (extra < 0.45 || extra > 0.9) { // pale spots that stand up a little
        float size = extra > 0.9 ? 0.0105 : extra > 0.3 ? 0.0190 : 0.0310; vec2 q = p / size, i = floor(q); float a = h21(i + 5.1), b = h21(i + 23.9); vec2 o = fract(q) - 0.5 - 0.36 * (vec2(a, b) - 0.5);
        float wide = 0.17 + 0.17 * a, blur = max(px / size, 0.02); look.y = smoothstep(wide + blur, wide - blur, length(o * vec2(1.0, 0.86 + 0.28 * b))) * step(0.16, b);
        h += 0.045 * size * look.y + 0.0004 * look.z;
      } else if (extra < 0.65) { look.y = abs(sin(3.14159 * p.x)); h += 0.0016 * look.y * smoothstep(0.0030, 0.0012, px); }
      else h += 0.0006 * grain(vec2(p.x * 80.0, p.y * 9.0)).r;
    }`,color:`
          else if (kind == PETAL) {
            if (gExtra < 0.9) { c *= 0.70 + 0.60 * gLook.z; c = mix(c, c * 1.30 + 0.02, 0.6 * smoothstep(0.0040, 0.0, edge)); if (!gl_FrontFacing) c *= 0.80; }
            else { float ring = length(vFlat); c *= 0.30 + 0.95 * gLook.y; c = mix(c, vec3(0.78, 0.34, 0.04) * (0.35 + 0.85 * gLook.y), 0.75 * smoothstep(0.55, 0.80, gLook.z + 0.22 * sin(ring * 95.0))); }
          }
          else if (kind == RAIN) { if (!gl_FrontFacing) c = vec3(0.80, 0.43, 0.035); c *= (0.84 + 0.32 * gLook.z) * (1.0 - 0.22 * gLook.y); }
          else if (kind == MOSS) { c *= max(0.12, 0.10 + 1.45 * gLook.z); c = mix(c, vec3(0.36, 0.44, 0.07), 0.55 * smoothstep(0.62, 1.05, gLook.z)); c = mix(c, vec3(0.10, 0.07, 0.025), 0.35 * smoothstep(0.40, 0.18, gLook.z)); }
          else if (kind == MUSH) {
            if (gExtra < 0.45 || gExtra > 0.9) { c *= 0.72 + 0.55 * gLook.z; c = mix(c, vec3(0.86, 0.90, 0.80), 0.90 * gLook.y); }
            else if (gExtra < 0.65) c *= 0.45 + 0.65 * gLook.y; else c *= 0.75 + 0.45 * gLook.z;
          }`,rough:" if (kind >= PETAL && kind <= MUSH) roughnessFactor = kind == PETAL ? 0.58 : kind == RAIN ? mix(gExtra > 0.03 ? 0.42 : 0.24, 0.07, gLook.y) : kind == MOSS ? 0.95 : gExtra < 0.45 || gExtra > 0.9 ? mix(0.30, 0.62, gLook.y) : 0.72;",metal:"",normal:"",light:`
        if (kind >= PETAL && kind <= MUSH) {
          vec3 v = normalize(vViewPosition); float face = saturate(dot(normal, v)), rim = pow(1.0 - face, 3.0);
          if (kind == PETAL) {
            #if NUM_DIR_LIGHTS > 0
              if (gExtra < 0.9) totalEmissiveRadiance += diffuseColor.rgb * directionalLights[0].color * 0.085 * saturate(-dot(normal, directionalLights[0].direction) + 0.15) * gOpen; // the sun shines through
            #endif
            totalEmissiveRadiance += diffuseColor.rgb * (0.10 * rim + 0.30 * uGlow) * gOpen;
          } else if (kind == RAIN) {
            reflectedLight.indirectDiffuse *= 1.0 + 0.5 * rim;
            if (gExtra > 0.03 && gl_FrontFacing) { // lightning runs down the cloth, slowly brighter and darker
              // Each bolt fills a cell of 24 by 13 cm. It is a line through random points, and a smaller one leaves it on the way
              float lane = floor(vFlat.y / 0.13), x = vFlat.x + 0.24 * h21(vec2(lane, 7.7)), cell = floor(x / 0.24), t = fract(x / 0.24), a = h21(vec2(lane, cell)), y = (fract(vFlat.y / 0.13) - 0.5) * 0.13;
              #define NODE(s, g) mix(h21(vec2(floor((s) / (g)), a * 91.0)), h21(vec2(floor((s) / (g)) + 1.0, a * 91.0)), fract((s) / (g))) - 0.5
              float wave = 0.050 * (NODE(x, 0.027)) + 0.013 * (NODE(x + 3.0, 0.0085)), side = a > 0.5 ? 1.0 : -1.0, d = abs(y - wave), off = max(0.0, t - 0.30) * 0.10 * side;
              float arm = t < 0.30 || t > 0.72 ? 1.0 : abs(y - mix(wave, 0.050 * (NODE(0.072 + 0.24 * cell, 0.027)), smoothstep(0.30, 0.45, t)) - off - 0.016 * (NODE(x + 9.0, 0.014)) * smoothstep(0.30, 0.36, t)), blur = max(gPixel, 0.0003);
              float thin = smoothstep(0.02, 0.10, t) * (1.0 - smoothstep(0.55, 0.98, t)), beat = 0.50 + 0.50 * pow(0.5 + 0.5 * sin(uTime * 0.9 + 6.28318 * a - 4.0 * t), 2.0);
              float hot = thin * (smoothstep(0.0015 * thin + blur, 0.0002, d) + 0.18 * exp(-d / 0.0065)) + 0.8 * smoothstep(0.72, 0.45, t) * (smoothstep(0.0008 + blur, 0.0001, arm) + 0.12 * exp(-arm / 0.0045));
              totalEmissiveRadiance += mix(vec3(0.25, 0.58, 1.0), vec3(0.86, 0.95, 1.0), saturate(hot)) * hot * step(0.22, a) * beat * (1.0 + 1.3 * uGlow) * gOpen;
            }
          } else if (kind == MOSS) {
            reflectedLight.indirectDiffuse *= 1.0 + 1.1 * rim; totalEmissiveRadiance += diffuseColor.rgb * 0.45 * rim * gOpen;
            vec2 q = vFlat / 0.027, i = floor(q); float a = h21(i + 1.9), b = h21(i + 13.3); vec2 o = (fract(q) - 0.5 - 0.6 * (vec2(a, b) - 0.5)) * 0.027; float d = length(o), blur = max(gPixel, 0.0003);
            if (gExtra > 0.03) totalEmissiveRadiance += mix(vec3(0.15, 0.95, 0.80), vec3(0.62, 0.45, 1.0), step(0.72, b)) * step(0.50, a) * (smoothstep(0.0014 + blur, 0.0006, d) + 0.16 * exp(-d / 0.0032)) * (0.55 + 0.45 * sin(uTime * (0.7 + b) + 40.0 * a)) * (0.9 + 1.4 * uGlow) * gOpen;
          } else {
            float beat = 0.80 + 0.20 * sin(uTime * 1.1 + 5.0 * vRest.x), power = beat * (1.0 + 1.2 * uGlow);
            if (gExtra > 0.9) totalEmissiveRadiance += diffuseColor.rgb * (0.55 + 0.55 * gLook.y + 0.6 * rim) * power;
            else if (gExtra < 0.45) totalEmissiveRadiance += (vec3(0.20, 0.75, 0.68) * 0.34 * gLook.y + diffuseColor.rgb * (0.10 + 0.75 * rim)) * power * (0.35 + 0.65 * gOpen);
            else if (gExtra < 0.65) totalEmissiveRadiance += mix(vec3(0.16, 0.10, 0.42), vec3(0.18, 0.86, 0.80), 0.35 + 0.65 * gLook.y) * 0.55 * power;
            else totalEmissiveRadiance += (vec3(0.20, 0.52, 0.48) * 0.16 + diffuseColor.rgb * 0.16) * power;
          }
        }`,wind:`
        if (vKind >= 19.0 && vKind < 19.86) transformed += normal * vSize * 0.0045 * ((fract(vKind) - 0.05) / 0.9) * (1.0 + sin(uTime * 2.1 - 21.0 * vRest.z + 15.0 * vRest.x));
        if (vKind >= 20.0 && vKind < 22.0) { float gust = 0.5 + 0.5 * sin(uTime * 0.6), loose = clamp((fract(vKind) - 0.05) / 0.9, 0.0, 1.0); transformed += normal * vSize * calm * loose * (vKind < 21.0 ? 0.013 : 0.004) * (1.0 + 0.7 * sin(uTime * (vKind < 21.0 ? 3.4 : 1.8) - 22.0 * vRest.z + 13.0 * vRest.x) + 0.3 * gust * sin(uTime * 5.1 + 29.0 * vRest.x)); }`},Er={kinds:`
  #define WHEEL 16
  #define GLOW 17
  #define FUR 18
  #define BOOT 24
  #define SPARK 25
  uniform vec2 uWay; uniform vec4 uFoot[4];`,soft:" || int(vKind) == FUR",relief:`
    else if (kind == WHEEL) { look.y = length(p); h -= 0.0009 * exp(-pow((look.y - 0.50) / 0.05, 2.0)) * step(er.x, 0.25); }
    else if (kind == GLOW) h += 0.0006 * abs(sin(3.14159 * 40.0 * p.x)) * smoothstep(0.0020, 0.0008, px) * step(er.x, 0.8);
    else if (kind == FUR) {
      // Soft tufts, and fine hairs on them
      float tuft = grain(rest * 17.0).r, hair = grain(rest * vec3(70.0, 26.0, 70.0) + 0.4 * tuft).r;
      h += 0.0042 * tuft + 0.0015 * hair * fine; look.z = 0.5 + 1.1 * (tuft - 0.47) + 0.7 * (hair - 0.47) * fine;
    } else if (kind == BOOT) {
      vec4 g = grain(rest * 78.0); float crease = smoothstep(0.0, 0.32, g.a), old = grain(rest * 15.0).r + 0.03, u = p.x, v = p.y, sew = 9.0; look.y = 0.0;
      h += 0.00014 * crease * fine + 0.0008 * (old - 0.5); look.z += 0.20 * (crease - 0.7) * fine + (extra < 0.3 ? 0.8 : 0.35) * (old - 0.5);
      if (extra < 0.3) { // three rows of thread like flames on four sides of the shaft, and waves across the toes
        float t = (u - 0.44) / 0.46, c = abs(fract(2.0 * v + 0.5) - 0.5), join = u - 0.36 - 0.07 * cos(12.566 * v); look.y = step(join, 0.0);
        if (t > 0.0 && t < 1.0) {
          float w = 0.43 * pow(sin(3.14159 * pow(t, 0.80)), 0.75) * (0.80 - 0.20 * cos(12.566 * t)), bend = 1.0 / (1.0 + 1.3 * abs(cos(3.14159 * t)));
          sew = min(min(abs(c - w), abs(c - 0.70 * w)), abs(c - 0.38 * w)) * bend * 0.048;
        }
        sew = min(sew, min(abs(join - 0.018), abs(join - 0.045)) * 0.080);
        if (v < 0.30 && join < 0.0) { float row = u + 0.75 * v - 0.13; sew = min(sew, abs(fract(row / 0.055 + 0.5) - 0.5) * 0.055 * 0.075 + (row < -0.03 || row > 0.14 ? 9.0 : 0.0)); }
      } else if (extra < 0.55) { // two stripes along the side, and a cap around the heel
        float d = u - 0.10 - 0.95 * (v - 0.24); if (v > 0.24 && u < 0.93) look.y = d > 0.0 && d < 0.13 ? 1.0 : d > 0.19 && d < 0.30 ? 2.0 : 0.0;
        if (v > 0.24 && u < 0.93) sew = min(min(abs(d + 0.012), abs(d - 0.142)), min(abs(d - 0.178), abs(d - 0.312))) * 0.075;
        float heel = v - 0.83 - 0.16 * u; if (heel > 0.0) { look.y = 1.0; sew = abs(heel - 0.018) * 0.095; } else sew = min(sew, 9.0);
      } else if (extra < 0.8) { // a flash of lightning on the side, and a cap around the heel
        float x = (v - 0.50) / 0.17, y = (u - 0.53) / 0.36, edge = 0.06;
        for (int i = 0; i < 2; i++) {
          float g0 = i == 0 ? 0.0 : edge; bool up = y > -0.10 - g0 && y < 1.0 + g0 && x > mix(-0.60, -0.15, (y + 0.10) / 1.10) - g0 * 2.0 && x < mix(0.10, 0.55, (y - 0.15) / 0.85) + g0 * 2.0;
          bool down = y < 0.15 + g0 && y > -1.0 - g0 * 3.0 && x > mix(-0.35, -0.05, (y + 1.0) / 0.90) - g0 * 2.0 && x < mix(-0.35, 0.65, (y + 1.0) / 1.15) + g0 * 2.0;
          if (up || down) look.y = i == 0 ? 1.0 : max(look.y, 2.0); if (look.y == 1.0) break;
        }
        float heel = v - 0.84 - 0.12 * u; if (heel > 0.0) { look.y = 3.0; sew = abs(heel - 0.018) * 0.095; }
        sew = min(sew, abs(u - 0.90) * 0.075);
      }
      float wide = max(0.00060, 0.6 * px); look.x = smoothstep(wide * 1.6, wide * 0.6, sew) * min(1.0, 0.0011 / wide); h += 0.00055 * look.x;
    }`,color:`
          else if (kind == WHEEL) {
            float turn = uWay.x / (0.0140 * vSize); vec2 q = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * vFlat; float a = atan(q.y, q.x), r = gLook.y, blur = clamp(gPixel / 0.014, 0.01, 0.5);
            if (vWear.y < 0.25) {
              float swirl = smoothstep(0.35, 0.65, 0.5 + 0.5 * sin(3.0 * a + 5.0 * r)); c *= mix(0.80, 1.25, swirl); c = mix(c, vec3(0.95), 0.30 * swirl);
              float hub = smoothstep(0.46 + blur, 0.46 - blur, r), hole = smoothstep(0.34, 0.60, 0.5 + 0.5 * cos(5.0 * a)) * smoothstep(0.09 + blur, 0.09 - blur, abs(r - 0.29));
              c = mix(c, mix(vec3(0.72, 0.75, 0.80), vec3(0.06), hole), hub); c = mix(c, vec3(0.92, 0.70, 0.25), smoothstep(0.13 + blur, 0.13 - blur, r));
            } else c *= 0.72 + 0.40 * smoothstep(0.35, 0.65, 0.5 + 0.5 * sin(6.0 * a));
          } else if (kind == GLOW) c = mix(c * (0.35 + 0.65 * (0.5 + 0.5 * cos(6.28318 * (vFlat.x + 0.10 * uTime + vec3(0.0, 0.33, 0.67))))), vec3(0.92), smoothstep(0.40, 0.10, edge)); // milky, in all colours of the rainbow, with a white border above
          else if (kind == FUR) c *= 0.62 + 0.76 * gLook.z;
          else if (kind == BOOT) {
            vec3 thread = vec3(0.86, 0.66, 0.36);
            if (gExtra < 0.3) { c = mix(c, c * vec3(0.52, 0.46, 0.44), gLook.y); c = mix(c, c * vec3(1.35, 0.72, 0.60), (1.0 - gLook.y) * smoothstep(0.62, 0.30, abs(fract(2.0 * vFlat.y + 0.5) - 0.5) * 2.0) * 0.6); }
            else if (gExtra < 0.55) { c = gLook.y > 1.5 ? vec3(0.02, 0.30, 0.42) : gLook.y > 0.5 ? vec3(0.56, 0.030, 0.026) : c; thread = vec3(0.80, 0.74, 0.62); }
            else if (gExtra < 0.8) { c = gLook.y > 2.5 ? vec3(0.95, 0.20, 0.045) : gLook.y > 1.5 ? vec3(0.90, 0.88, 0.80) : gLook.y > 0.5 ? vec3(1.0, 0.62, 0.03) : c; thread = vec3(0.90, 0.88, 0.80); }
            c *= 0.62 + 0.76 * gLook.z; c = mix(c, thread, 0.92 * gLook.x);
          } else if (kind == SPARK) c = vec3(0.0);`,rough:`
        if (kind == WHEEL) roughnessFactor = 0.30; else if (kind == GLOW) roughnessFactor = 0.34; else if (kind == FUR) roughnessFactor = 0.96; else if (kind == BOOT) roughnessFactor = mix(0.62, 0.40, gLook.z) + 0.25 * gLook.x;`,metal:" if (kind == WHEEL && vWear.y < 0.25 && gLook.y < 0.44) metalnessFactor = 0.5;",normal:"",light:`
        if (kind == FUR) { // light shines through the tips of the hairs
          vec3 v = normalize(vViewPosition); float rim = pow(1.0 - saturate(dot(normal, v)), 2.2);
          reflectedLight.indirectDiffuse *= 1.0 + 1.2 * rim; totalEmissiveRadiance += diffuseColor.rgb * (0.05 + 0.40 * rim) * gOpen;
        } else if (kind == GLOW) {
          // A rainbow around the foot. A step starts a wave of light at the heel
          float step_ = uFoot[int(vWear.z + 0.5)].x; vec3 hue = 0.5 + 0.5 * cos(6.28318 * (vFlat.x + 0.10 * uTime + vec3(0.0, 0.33, 0.67)));
          float low = smoothstep(0.0, 0.45, vWear.y), spot = 0.65 + 0.35 * cos(6.28318 * (8.0 * vFlat.x - 0.9 * uTime));
          totalEmissiveRadiance += (hue * hue * hue * (0.16 + 3.2 * step_ * spot) + vec3(0.25) * step_ * step_) * (0.10 + 0.90 * low);
        } else if (kind == SPARK) totalEmissiveRadiance = mix(vec3(1.0, 0.62, 0.16), mix(vec3(0.25, 0.95, 1.0), vec3(1.0, 0.35, 0.75), step(0.66, gExtra)), step(0.33, gExtra)) * 2.4;`,wind:`
        if (vKind > 18.5 && vKind < 19.0) transformed += (uFoot[int(_gear.w + 0.5)].yzw + vec3(0.0030 * sin(uTime * 1.7 + 2.1 * _gear.w + 60.0 * position.x), 0.0, 0.0024 * sin(uTime * 1.3 + 1.7 * _gear.w))) * _gear.z * _gear.z * vSize;`},Rr=`
        if (vKind >= 25.0 && vKind < 26.0) {
          float age = fract(uTime * 2.1 + _gear.z), high = age * (1.0 - age), size = 0.0100 * vSize * smoothstep(0.30, 1.2, uWay.y) * (1.0 - age) * (0.7 + 0.3 * sin(50.0 * age + 9.0 * _gear.z));
          transformed = position + vec3(0.035 * sin(_gear.z * 40.0) * age * vSize, 0.10 * (0.5 + 0.5 * sin(_gear.z * 25.0)) * high * vSize, -min(uWay.y, 4.0) * 0.19 * age);
          transformed += (normalize(vec3(modelViewMatrix[0][0], modelViewMatrix[1][0], modelViewMatrix[2][0])) * uv.x + normalize(vec3(modelViewMatrix[0][1], modelViewMatrix[1][1], modelViewMatrix[2][1])) * uv.y) * size;
        }`,zr=()=>({uWay:{value:new z},uFoot:{value:[0,1,2,3].map(()=>new $(0,0,0,0))}}),Fr=new x,Ee=new x,pe=new x,Re=new x,Zt=new x;class _r{constructor(e,i,s){this.mesh=e,this.to=i,this.clock=s,e.onBeforeRender=()=>{this.feet.length&&this.look()}}feet=[];time=NaN;last=new x;rest=0;fit(e){this.feet=[],this.time=NaN;const i=e?.attributes._gear,s=e?.attributes.skinIndex,o=e?.attributes.skinWeight;if(!(!i||!s||!o))for(let r=0;r<i.count&&this.feet.length<4;r++){const a=Math.floor(i.getX(r))%32,n=Math.round(i.getW(r));if(a<16||a>18||this.feet.some(u=>u.n===n))continue;const l=[0,1,2,3].reduce((u,h)=>o.getComponent(r,h)>o.getComponent(r,u)?h:u),c=this.mesh.skeleton.bones[s.getComponent(r,l)];c&&this.feet.push({n,bone:c,y:0,z:0,vy:0,vz:0,ear:{y:0,z:0,vy:0,vz:0}})}}look(){const{uWay:e,uFoot:i}=this.to,s=this.clock.value,o=s-this.time;if(o===0)return;const r=this.mesh.matrixWorld,a=!(o>0&&o<.25);r.extractBasis(Fr,Ee,pe),Re.setFromMatrixPosition(r),Ee.divideScalar(Ee.lengthSq()),pe.divideScalar(pe.lengthSq()),this.time=s;const n=Zt.copy(Re).sub(this.last),l=a||n.lengthSq()>.5?0:n.dot(pe);this.last.copy(Re),e.value.x=(e.value.x+l)%1e3,a||(e.value.y+=(Math.max(0,l/o)-e.value.y)*Math.min(1,6*o)),this.rest=e.value.y>.1?0:this.rest+(a?0:o);for(const c of this.feet){const u=Zt.setFromMatrixPosition(c.bone.matrixWorld).sub(Re),h=u.dot(Ee),f=u.dot(pe),d=i.value[c.n];if(a){Object.assign(c,{y:h,z:f,vy:0,vz:0});continue}const m=(h-c.y)/o,p=(f-c.z)/o;c.vy<-.05&&m>c.vy*.4?(d.x=Math.min(1,Math.max(d.x,.45-2*c.vy)),c.vy=0):c.vy=Math.min(m,c.vy*.8+m*.2);const g=(this.rest*.55-c.n*.16)%1;this.rest>1.5&&g>0&&g<.06&&(d.x=Math.max(d.x,.45)),d.x*=Math.exp(-3.4*o),Object.assign(c,{y:h,z:f,vz:p});const E=c.ear,v=Math.min(o,.04);for(const[b,A]of[["y",m],["z",p]]){const O=B.clamp(-.022*A,-.026,.026),L=b==="y"?"vy":"vz";E[L]+=((O-E[b])*260-E[L]*7)*v,E[b]=B.clamp(E[b]+E[L]*v,-.034,.034)}d.set(d.x,0,E.y,E.z)}}}const Lr={kinds:`
  #define CORAL 26
  #define MIRROR 27
  #define DAWN 28
  #define PONCHO 29
  #define SAFE 30
  #define SPORT 31`,soft:" || int(vKind) == PONCHO || int(vKind) == SPORT || int(vKind) == DAWN",relief:` else if (kind == PONCHO) {
      float near = smoothstep(0.0030, 0.0009, px), a = sin(6.28318 * p.x / 0.0052), b = sin(6.28318 * p.y / 0.0040); // threads go over and under
      float knot = 0.5 + 0.5 * a * b; look.z = mix(0.5, knot, near); look.y = grain(p * vec2(34.0, 3.0)).r; h += 0.0009 * knot * near + 0.0010 * (look.y - 0.47);
    } else if (kind == SAFE) {
      if (extra < 0.5) { // a net: small holes in rows
        vec2 q = p / 0.0052; q.x += 0.5 * mod(floor(q.y), 2.0); float d = length(fract(q) - 0.5), near = smoothstep(0.0026, 0.0009, px); look.x = smoothstep(0.34, 0.20, d) * near; h -= 0.0012 * look.x; look.z = 0.5;
      } else { // glass beads in small diamonds
        look.x = smoothstep(0.0088, 0.0082, abs(p.y)); vec2 q = vec2(p.x + p.y, p.x - p.y) / 0.0050; vec2 c = abs(fract(q) - 0.5); float line = smoothstep(0.40, 0.47, max(c.x, c.y)), near = smoothstep(0.0026, 0.0009, px);
        look.y = line * near * look.x; look.z = grain(p * 26.0).r; h += 0.0009 * look.x - 0.0004 * look.y;
      }
    } else if (kind == SPORT) {
      float near = smoothstep(0.0028, 0.0009, px);
      if (extra > 0.8) { vec4 g = grain(vec2(p.y * 40.0 + 0.3, p.x * 3.0)); look.z = g.r; h += 0.0004 * g.r; } // wood
      else if (extra > 0.6) { vec2 q = abs(fract(p / 0.0170) - 0.5) * 0.0170, on; float blur = max(px, 0.0002); on = smoothstep(0.00425 + blur, 0.00425 - blur, q); look.x = on.x; look.y = on.y; look.z = mix(0.5, 0.5 + 0.5 * sin(6.28318 * (p.x + p.y) / 0.0024), near); h += 0.0003 * look.z * near; }
      else if (extra > 0.35) { // thin lines, always the same way apart
        float at = abs(fract(p.y / 0.0190 + 0.5) - 0.5) * 0.0190, blur = max(px, 0.0002); look.x = smoothstep(0.0010 + blur, 0.0010 - blur, at) * min(1.0, 0.0016 / blur) * smoothstep(0.40, 0.48, extra);
        vec2 q = p / 0.0042; q.x += 0.5 * mod(floor(q.y), 2.0); look.z = mix(0.5, smoothstep(0.10, 0.42, length(fract(q) - 0.5)), near); h += 0.0004 * look.z * near;
      } else { look.z = 0.5 + 0.5 * sin(6.28318 * p.x / 0.0050) * near; h += 0.0009 * look.z * near; float blur = max(px, 0.0002); look.x = smoothstep(0.0016 + blur, 0.0016 - blur, abs(abs(p.y) - 0.0018)); }
    } else if (kind == CORAL) {
      vec4 g = grain(rest * 27.0); look.z = 0.5 + 0.9 * (g.r - 0.47); look.y = 0.0;
      vec2 q = p / (extra > 0.8 ? 0.0052 : 0.0066); q.x += 0.5 * mod(floor(q.y), 2.0); vec2 i = floor(q), c = fract(q) - 0.5 - 0.30 * (vec2(h21(i), h21(i + 9.1)) - 0.5); float d = length(c), near = smoothstep(0.0032, 0.0012, px);
      if (extra > 0.8) { look.y = smoothstep(0.30, 0.12, d); h += 0.0011 * look.y * near; }                      // the bumps of a starfish
      else { look.y = smoothstep(0.24, 0.10, d); h += (0.0010 * smoothstep(0.46, 0.26, d) - 0.0016 * look.y) * near; } // cups
      h += 0.0016 * g.r;
      if (extra > 0.3 && extra < 0.8) { float grow = 0.5 + 0.5 * cos(6.28318 * (length(p) / 0.0150 + 0.8 * g.b)); look.x = grow; h += 0.0010 * grow; }
    } else if (kind == MIRROR) { look.x = 0.0;
    } else if (kind == DAWN) { vec4 g = grain(p * vec2(5.0, 13.0)); h += 0.0012 * (g.r - 0.47); look.z += 0.45 * (g.r - 0.47); }`,color:`
          else if (kind == PONCHO) {
            // From the hem up: wine red, gold, orange, a band of teal with a zigzag and diamonds, orange, pink, and again
            if (vFlat.x > -0.001) {
              float blur = max(gPixel, 0.0003), y = vFlat.x + 0.0008 * (gLook.y - 0.5), t = mod(y, 0.118);
              vec3 wine = vec3(0.26, 0.013, 0.035), gold = vec3(0.78, 0.44, 0.075), fire = vec3(0.80, 0.185, 0.028), cream = vec3(0.86, 0.74, 0.54), teal = vec3(0.014, 0.33, 0.30), rose = vec3(0.68, 0.055, 0.17);
              #define ROW(a, b) (smoothstep(a - blur, a + blur, t) * smoothstep(b + blur, b - blur, t))
              vec3 w = mix(wine, gold, ROW(0.013, 0.017)); w = mix(w, fire, ROW(0.020, 0.032)); w = mix(w, cream, ROW(0.0335, 0.0365));
              float on = ROW(0.0365, 0.0665), x = vFlat.y / 0.0260, zig = abs(fract(x) - 0.5) * 2.0, up = (t - 0.0515) / 0.0150; // up: -1 to 1 across the band
              w = mix(w, teal, on); w = mix(w, gold, on * smoothstep(0.17 + 40.0 * blur, 0.17 - 40.0 * blur, abs(abs(up) - 0.86 * zig - 0.06))); 
              float gem = abs(fract(x + 0.5) - 0.5) * 2.0 + abs(up); w = mix(w, rose, on * smoothstep(0.52 + 50.0 * blur, 0.52 - 50.0 * blur, gem)); w = mix(w, cream, on * smoothstep(0.24 + 50.0 * blur, 0.24 - 50.0 * blur, gem));
              w = mix(w, cream, ROW(0.0665, 0.0695)); w = mix(w, fire, ROW(0.0710, 0.0830)); w = mix(w, gold, ROW(0.0845, 0.0885)); w = mix(w, rose, ROW(0.0930, 0.1030)); w = mix(w, gold, ROW(0.1060, 0.1085));
              c *= w;
            }
            c *= (0.62 + 0.42 * gLook.z + 0.30 * gLook.y) * (gl_FrontFacing ? 1.0 : 0.60);
          }
          else if (kind == SAFE) c = gExtra < 0.5 ? c * (1.0 - 0.62 * gLook.x) : mix(c, vec3(0.60, 0.63, 0.66) * (1.0 - 0.30 * gLook.y), gLook.x);
          else if (kind == SPORT) {
            if (gExtra > 0.8) c *= 0.62 + 0.75 * gLook.z; else if (gExtra > 0.6) c = mix(c, vec3(0.62, 0.035, 0.022), 0.44 * (gLook.x + gLook.y)) * (0.90 + 0.14 * gLook.z); else if (gExtra > 0.35) c = mix(c * (0.90 + 0.14 * gLook.z), vec3(0.030, 0.105, 0.36), 0.88 * gLook.x);
            else c = mix(c, vec3(0.90, 0.85, 0.76), gLook.x) * (0.72 + 0.36 * gLook.z);
          }
          else if (kind == CORAL) {
            c *= 0.55 + 0.85 * gLook.z; c = mix(c, gExtra > 0.8 ? c * 0.3 + vec3(0.72, 0.52, 0.30) : c * c * 0.55, (gExtra > 0.8 ? 0.75 : 0.62) * gLook.y);
            if (gExtra > 0.3 && gExtra < 0.8) c = mix(c * (0.80 + 0.20 * gLook.x), vec3(1.0, 0.80, 0.66), 0.75 * smoothstep(0.0095, 0.0010, edge)); // it grows at its border
          }
          else if (kind == DAWN) c *= (0.76 + 0.48 * gLook.z) * (gl_FrontFacing ? 1.0 : 0.62);`,rough:`
        if (kind == PONCHO) roughnessFactor = 0.92; else if (kind == SAFE) roughnessFactor = gExtra < 0.5 ? 0.72 : mix(0.75, 0.36, gLook.x); else if (kind == SPORT) roughnessFactor = gExtra > 0.8 ? 0.58 : 0.84;
        if (kind == CORAL) roughnessFactor = 0.62; else if (kind == MIRROR) roughnessFactor = 0.06; else if (kind == DAWN) roughnessFactor = 0.50;`,metal:" if (kind == SAFE && gExtra > 0.5) metalnessFactor = 0.55 * gLook.x; if (kind == MIRROR) metalnessFactor = 1.0;",normal:"",light:`
        if (kind == SAFE) {
          vec3 v = normalize(vViewPosition); float face = saturate(dot(normal, v));
          if (gExtra < 0.5) totalEmissiveRadiance += diffuseColor.rgb * (0.20 + 0.25 * uGlow) * gOpen; // colours for bad weather shine a little more than the light allows
          else {
            // Glass beads throw the light back to where it came from
            float back = 0.0;
            #if NUM_DIR_LIGHTS > 0
              back = saturate(dot(normal, directionalLights[0].direction) * 1.4) * pow(saturate(0.5 + 0.5 * dot(v, directionalLights[0].direction)), 2.0) * saturate(directionalLights[0].color.g);
            #endif
            float bead = 0.70 + 0.60 * step(0.80, h21(floor(vFlat / 0.0012))) * smoothstep(0.0012, 0.0004, gPixel);
            totalEmissiveRadiance += mix(diffuseColor.rgb * 0.24, vec3(0.86, 0.93, 1.0) * (0.10 + 0.75 * back + 0.9 * uGlow) * bead * (1.0 - 0.55 * gLook.y) * (0.45 + 0.55 * face), gLook.x) * gOpen;
          }
        }
        if (kind >= CORAL && kind <= DAWN) {
          vec3 v = normalize(vViewPosition); float face = saturate(dot(normal, v)), rim = pow(1.0 - face, 3.0);
          if (kind == CORAL) { // light of the waves above runs over it, and its tips shine a little by themselves
            float a = grain(vRest * 6.5 + vec3(0.02, 0.05, 0.03) * uTime).r, b = grain(vRest * 6.5 + vec3(0.41, 0.17, 0.73) - vec3(0.03, 0.04, 0.02) * uTime).r, net = smoothstep(0.050, 0.0, abs(a - b));
            totalEmissiveRadiance += (diffuseColor.rgb * (0.16 + 0.55 * rim) + vec3(0.16, 0.62, 0.66) * 0.34 * net * net * (0.35 + 0.65 * face)) * gOpen + mix(diffuseColor.rgb, vec3(0.10, 0.75, 0.80), 0.4) * 0.55 * uGlow * gOpen;
          } else if (kind == MIRROR) {
            // A clear sky over dark hills, in the direction the metal looks. Each plate counts as a little domed, so the horizon runs over it, and slides when the pet or the eye moves
            vec3 m = inverseTransformDirection(reflect(-v, normal), viewMatrix); m = normalize(m + vec3(8.0 * vFlat.x, 13.0 * vFlat.y, 5.0 * vFlat.x));
            float around = atan(m.z, m.x), up = m.y - 0.02 - 0.034 * sin(around * 3.0 + 1.0) - 0.013 * sin(around * 8.0), sharp = max(0.006, fwidth(m.y));
            vec3 sky = mix(vec3(1.20, 0.90, 0.82), vec3(0.34, 0.56, 1.10), smoothstep(0.0, 0.24, up)); sky = mix(sky, vec3(0.040, 0.085, 0.40), smoothstep(0.20, 0.85, up));
            sky += vec3(0.55, 0.46, 0.52) * smoothstep(0.50, 0.70, grain(m.xz / (0.30 + max(up, 0.0)) * vec2(0.55, 1.4)).r) * smoothstep(0.03, 0.16, up);
            sky = mix(mix(vec3(0.018, 0.009, 0.038), vec3(0.085, 0.045, 0.15), smoothstep(-0.05, -0.90, up)), sky, smoothstep(-sharp, sharp, up));
            #if NUM_DIR_LIGHTS > 0
              float sun = dot(m, inverseTransformDirection(directionalLights[0].direction, viewMatrix)); sky += vec3(1.0, 0.90, 0.74) * (2.2 * smoothstep(0.980, 0.992, sun) + 0.45 * pow(saturate(sun), 28.0));
            #endif
            totalEmissiveRadiance += (sky * (0.80 + 0.5 * uGlow) + vec3(1.0, 0.92, 1.0) * 1.1 * smoothstep(0.0024, 0.0008, vWear.y) + vec3(0.55, 0.62, 0.95) * 0.25 * rim) * (0.35 + 0.65 * gOpen);
          } else if (gExtra > 0.93) { // a small sun
            float boil = grain(vRest * 34.0 + vec3(0.0, uTime * 0.05, 0.0)).r; totalEmissiveRadiance += mix(vec3(1.0, 0.24, 0.02), vec3(1.0, 0.70, 0.22), smoothstep(0.34, 0.70, boil)) * (0.62 + 0.8 * uGlow) * (0.45 + 0.6 * face);
          } else {
            float night = smoothstep(0.16, 0.04, diffuseColor.r), day = 1.0 - night; vec2 q = vFlat / 0.019, i = floor(q); float a = h21(i), b = h21(i + 17.3), d = length((fract(q) - 0.5 - 0.56 * (vec2(b, h21(i + 41.7)) - 0.5)) * 0.019);
            float wide = mix(0.0006, 0.0016, a * a), blur = max(gPixel, 0.0002), star = smoothstep(wide + blur, wide - blur, d) * min(1.0, wide * wide / (blur * blur) + 0.25) * step(0.45, b) * (0.6 + 0.4 * sin(uTime * (0.8 + 1.7 * b) + 40.0 * a));
            float beam = smoothstep(0.50, 0.72, grain(vRest * 3.2 + vec3(0.0, 0.03, 0.05) * uTime).r); // the first light walks over the cloth
            totalEmissiveRadiance += (vec3(0.80, 0.86, 1.0) * 0.9 * star * night + diffuseColor.rgb * day * (0.20 + 0.75 * beam + 0.5 * uGlow) + mix(vec3(0.30, 0.14, 0.60), vec3(1.0, 0.55, 0.25), day) * 0.30 * rim) * (gl_FrontFacing ? gOpen : 0.35 * gOpen);
          }
        }`,wind:`
        if (vKind >= 29.0 && vKind < 30.0) { float loose = clamp((fract(vKind) - 0.05) / 0.9, 0.0, 1.0); transformed += normal * vSize * 0.0065 * loose * (1.0 + 0.7 * sin(uTime * 1.7 - 19.0 * vRest.z + 13.0 * vRest.x) + 0.3 * sin(uTime * 2.9 + 24.0 * vRest.x)); }
        if (vKind >= 28.0 && vKind < 28.90) transformed += normal * vSize * 0.009 * calm * clamp((fract(vKind) - 0.05) / 0.9, 0.0, 1.0) * (1.0 + sin(uTime * 2.0 - 22.0 * vRest.z + 15.0 * vRest.x) * 0.7 + 0.3 * sin(uTime * 3.3 + 29.0 * vRest.x));`},j=t=>[Lr,Mr,Er].map(e=>e[t]).join(""),Cr=j("soft"),Or=`
  #define PUFF 9
  #define SILK 10
  #define STARS 11
  #define ICE 12
  #define SHELL 13
  #define HORIZON 14
  #define HAT 15${j("kinds")}`,Pr=`
    else if (kind == PUFF) {
      float ring = p.x / 0.050, seam = abs(fract(ring + 0.5) - 0.5) * 0.050; vec4 g = grain(p * vec2(14.0, 9.0));
      if (extra > 0.5) {
        // Down pushes the cloth out between two seams, and the seams pull it into creases
        float crease = grain(vec2(p.y * 46.0, floor(ring + 0.5) * 0.71)).r - 0.47;
        h += 0.0050 * sqrt(abs(sin(3.14159 * ring))) + 0.0021 * crease * exp(-seam / 0.0075) + 0.0010 * (g.r - 0.47);
        look.y = smoothstep(0.0, 0.0060, seam); look.x = dash(p.y, 0.0050, 0.0036) * smoothstep(0.0010, 0.0004, seam) * smoothstep(0.0022, 0.0009, px);
      } else h += 0.0016 * (g.r - 0.47);
      look.z += 0.5 * (g.r - 0.47);
    } else if (kind == SILK || kind == STARS) {
      vec4 g = grain(p * vec2(5.0, 13.0)); h += 0.0012 * (g.r - 0.47); look.z += 0.45 * (g.r - 0.47);
    } else if (kind == ICE) {
      vec4 g = grain(rest * 26.0); h += 0.0010 * g.r * smoothstep(0.0024, 0.0009, px); look.z = grain(rest * 9.0 + 0.2).r; look.y = g.r;
    } else if (kind == SHELL) {
      // Ribs like a fan (p.x counts them, p.y is the way from their root), and fine lines from summer to summer across
      look.z = grain(rest * 15.0 + 0.4).r; look.y = 1.0;
      if (extra < 0.8) {
        float rib = abs(sin(3.14159 * p.x)), grow = 0.5 + 0.5 * cos(6.28318 * (p.y / 0.0110 + 1.5 * look.z)); look.y = sqrt(rib);
        h += 0.0020 * look.y * smoothstep(0.004, 0.030, p.y) + 0.00020 * grow * smoothstep(0.0026, 0.0010, px); look.x = smoothstep(0.075, 0.015, p.y) + 0.08 * grow;
      }
    } else if (kind == HORIZON) {
      vec2 q = p / vec2(0.0105, 0.0090); q.y += 0.5 * mod(floor(q.x), 2.0); vec2 c = fract(q) - 0.5; float scale = clamp(1.0 - dot(c * vec2(1.7, 1.9), c * vec2(1.7, 1.9)), 0.0, 1.0);
      if (extra > 0.2 && extra < 0.8) h += 0.0011 * sqrt(scale) * smoothstep(0.0030, 0.0012, px);
      look.y = scale; look.z = grain(rest * 12.0).r;
    } else if (kind == HAT) {
      if (extra < 0.45) { float nap = grain(rest * 34.0).r; h += 0.0005 * nap + 0.0016 * grain(rest * 9.0).r; look.z = 0.5 + 0.7 * (nap - 0.47); }
      else if (extra < 0.70) {
        // Embroidery. p.x counts the pictures around the hat, p.y goes from the head (0) to the border (1). look.x: golden thread, look.y: 0 or which flower
        float nap = grain(rest * 40.0).r, blur = max(px / 0.075, 0.004), s = fract(p.x), t = p.y, gold = 0.0; look.z = 0.5 + 0.5 * (nap - 0.47); look.y = 0.0;
        if (t > 0.0 && t < 1.0) {
          float wave = 0.5 + 0.19 * sin(6.28318 * s), vine = abs(t - wave) / sqrt(1.0 + 1.42 * pow(cos(6.28318 * s), 2.0));
          gold = smoothstep(0.022 + blur, 0.022 - blur, vine);
          vec2 leaf = vec2(fract(s * 6.0) - 0.5, (t - wave) * 6.0); leaf.x += 0.5 * abs(leaf.y) - 0.1; gold = max(gold, smoothstep(0.13 + 5.0 * blur, 0.13 - 3.0 * blur, length(vec2(leaf.x, max(0.0, abs(leaf.y) - 0.42) * 0.9))));
          float lines = min(abs(t - 0.055), abs(t - 0.905)), arcs = abs(length(vec2(fract(s * 8.0) - 0.5, (t - 0.895) * 6.0)) - 0.46); gold = max(gold, smoothstep(0.013 + blur, 0.013 - blur, lines)); if (t < 0.895) gold = max(gold, smoothstep(0.10 + 5.0 * blur, 0.10 - 3.0 * blur, arcs));
          vec2 c = s < 0.5 ? vec2(s - 0.25, t - 0.40) : vec2(s - 0.75, t - 0.60); float r = length(c), a = atan(c.y, c.x), wide = 0.150 * (0.80 + 0.20 * cos(5.0 * a + 0.6)), on = smoothstep(wide + blur, wide - blur, r), heart = smoothstep(0.052 + blur, 0.052 - blur, r);
          gold = max(gold * (1.0 - smoothstep(wide + 0.030 + blur, wide + 0.030 - blur, r)), smoothstep(0.012 + blur, 0.012 - blur, abs(r - wide - 0.008))); gold = max(gold, heart);
          if (on > 0.5 && heart < 0.5) { look.y = 1.0 + mod(floor(p.x) * 2.0 + step(0.5, s), 4.0); gold = min(gold, 1.0 - on); }
          // Satin stitches lie side by side and shine in rows
          float row = 0.5 + 0.5 * sin(look.y > 0.5 ? 60.0 * a : 210.0 * (s + 0.7 * t)); row = mix(0.6, row, smoothstep(0.0022, 0.0007, px)); look.z = mix(look.z, 0.35 + 0.5 * row, max(gold, step(0.5, look.y)));
          h += 0.0011 * max(gold, on) + 0.0003 * row * max(gold, on);
        }
        look.x = gold; h += 0.0004 * nap;
      } else if (extra < 0.90) {
        // Fine scratches in all directions, and dust where nobody wipes
        vec2 a = mat2(0.8, 0.6, -0.6, 0.8) * p, b = mat2(0.3, 0.954, -0.954, 0.3) * p; float line = smoothstep(0.70, 0.86, max(grain(vec2(a.x * 3.0, a.y * 95.0)).r, grain(vec2(b.x * 4.0, b.y * 110.0) + 0.5).r));
        look.x = line * smoothstep(0.42, 0.62, grain(rest * 6.0).r) * smoothstep(0.0030, 0.0010, px); look.z = grain(rest * 11.0 + 0.3).r; h -= 0.00016 * look.x;
      }
    }${j("relief")}`,Ar=`
          else if (kind == PUFF) { c *= (0.80 + 0.40 * gLook.z) * mix(0.62, 1.0, gLook.y); c = mix(c, vec3(0.90), 0.6 * gLook.x); }
          else if (kind == SILK) {
            if (gExtra > 0.03) { // small flowers printed on the loose cloth, denser towards the hem
              vec2 q = vFlat / 0.034, i = floor(q); float a = h21(i + 3.7), b = h21(i + 21.1), turn = 6.28318 * h21(i + 9.3); vec2 off = (fract(q) - 0.5 - 0.34 * (vec2(a, b) - 0.5)) * 0.034;
              float d = length(off), wide = (0.0050 + 0.0032 * b) * (0.80 + 0.20 * cos(5.0 * (atan(off.y, off.x) + turn))), blur = max(gPixel, 0.0003), on = step(a, 0.25 + 0.9 * gExtra);
              c = mix(c, mix(vec3(0.62, 0.16, 0.42), vec3(0.42, 0.20, 0.66), step(0.5, b)), 0.72 * on * smoothstep(wide + blur, wide - blur, d));
              c = mix(c, vec3(0.95, 0.62, 0.16), on * smoothstep(0.0017 + blur, 0.0017 - blur, d));
            }
            c *= (0.78 + 0.44 * gLook.z) * (gl_FrontFacing ? 1.0 : 0.72);
          }
          else if (kind == STARS) c *= (0.70 + 0.60 * gLook.z) * (gl_FrontFacing ? 1.0 : 0.55);
          else if (kind == ICE) { c *= 0.55 + 0.75 * gLook.z; c = mix(c, vec3(0.80, 0.92, 1.0), 0.75 * smoothstep(0.0060, 0.0005, edge + 0.0040 * (gLook.y - 0.45))); } // frost on the edges
          else if (kind == SHELL) { c = mix(c, vec3(0.80, 0.30, 0.48), 0.62 * gLook.x) * (0.62 + 0.38 * gLook.y); if (gExtra < 0.8) c = mix(c, vec3(0.42, 0.16, 0.46), 0.55 * smoothstep(0.0075, 0.0005, edge)); } // the edge is lilac
          else if (kind == HORIZON) c *= 0.45 + 0.75 * gLook.y;
          else if (kind == HAT) {
            if (gExtra < 0.45) c *= 0.55 + 0.9 * gLook.z;
            else if (gExtra < 0.70) {
              c *= 0.60 + 0.8 * gLook.z; if (gLook.y > 0.5) c = (gLook.y < 1.5 ? vec3(0.86, 0.10, 0.28) : gLook.y < 2.5 ? vec3(0.95, 0.90, 0.80) : gLook.y < 3.5 ? vec3(0.03, 0.42, 0.42) : vec3(0.95, 0.42, 0.04)) * (0.45 + 0.8 * gLook.z);
              c = mix(c, vec3(0.92, 0.58, 0.16) * (0.35 + 1.0 * gLook.z), gLook.x);
            } else if (gExtra < 0.90) c = mix(c * (0.90 + 0.16 * gLook.z), c * 0.55 + 0.22, 0.65 * gLook.x);
          }${j("color")}`,Dr=`
        if (kind >= PUFF) roughnessFactor = kind == PUFF ? 0.50 : kind == SILK ? 0.42 : kind == STARS ? 0.86 : kind == ICE ? mix(0.20, 0.55, smoothstep(0.30, 0.75, gLook.y)) : kind == SHELL ? (gExtra > 0.8 ? 0.16 : 0.36) : kind == HAT ? (gExtra < 0.45 ? 0.92 : gExtra < 0.70 ? mix(0.88, 0.36, gLook.x) : gExtra < 0.90 ? 0.20 + 0.30 * gLook.x + 0.14 * smoothstep(0.45, 0.70, gLook.z) : 0.10) : 0.42;${j("rough")}`,Br=" if (kind == HAT && gExtra > 0.45 && gExtra < 0.70) metalnessFactor = 0.55 * gLook.x;"+j("metal"),Wr=`
        if (kind == ICE) { vec3 flatly = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))); normal = normalize(mix(normal, flatly * sign(dot(flatly, normal) + 1e-5), 0.70)); }${j("normal")}`,Ur=`
        if (kind >= PUFF && kind <= HAT) {
          vec3 v = normalize(vViewPosition); float face = saturate(dot(normal, v)), rim = pow(1.0 - face, 3.0);
          if (kind == PUFF) reflectedLight.indirectDiffuse *= 1.0 + 0.5 * rim;
          else if (kind == SILK) { // shines softly where it turns away, in the colours of the nebula
            vec3 hue = mix(vec3(1.0, 0.62, 0.72), vec3(0.62, 0.66, 1.0), 0.5 + 0.5 * sin(vFlat.y * 26.0 + vFlat.x * 9.0));
            reflectedLight.indirectDiffuse *= 1.0 + 0.6 * rim; totalEmissiveRadiance += hue * (0.10 * rim + 0.035 * pow(face, 6.0)) * gOpen;
          } else if (kind == STARS) {
            vec2 q = vFlat / 0.020, i = floor(q); float a = h21(i), b = h21(i + 17.3), c = h21(i + 41.7); vec2 off = (fract(q) - 0.5 - 0.56 * (vec2(b, c) - 0.5)) * 0.020;
            float wide = mix(0.0007, 0.0019, a * a * a) , d = length(off), blur = max(gPixel, 0.0002), star = smoothstep(wide + blur, wide - blur, d) * min(1.0, wide * wide / (blur * blur) + 0.25);
            float ray = a > 0.80 ? exp(-abs(off.x) / 0.0004 - abs(off.y) / 0.0026) + exp(-abs(off.y) / 0.0004 - abs(off.x) / 0.0026) : 0.0;
            float blink = 0.62 + 0.38 * sin(uTime * (0.8 + 1.7 * b) + 40.0 * c), cloud = grain(vFlat * 5.0 + 0.3).r;
            totalEmissiveRadiance += (mix(vec3(0.70, 0.80, 1.0), vec3(1.0, 0.86, 0.62), c) * (star + 0.8 * ray) * step(0.42, b) * blink * (1.0 + 1.6 * uGlow)
              + vec3(0.16, 0.06, 0.34) * smoothstep(0.42, 0.75, cloud) * (0.35 + uGlow) + vec3(0.10, 0.06, 0.26) * rim) * (gl_FrontFacing ? gOpen : 0.25 * gOpen);
          } else if (kind == ICE) {
            vec2 line = cracks(vRest * 0.8 + 3.0); float deep = grain(vRest * 13.0 + 0.030 * (vNormal - v)).r; // the inside moves a little against the outside
            float flash = smoothstep(0.88, 0.99, grain(vRest * 60.0 + 0.5 * v).r);
            totalEmissiveRadiance += (vec3(0.02, 0.13, 0.24) * smoothstep(0.30, 0.70, deep) + vec3(0.30, 0.55, 0.70) * 0.5 * line.x * smoothstep(0.0016, 0.0002, line.y) * (0.4 + 0.6 * face)
              + vec3(0.16, 0.30, 0.38) * rim + vec3(0.9, 1.0, 1.0) * 0.7 * flash) * gOpen + vec3(0.05, 0.42, 0.75) * 0.8 * uGlow * (0.25 + deep) * gOpen;
          } else if (kind == SHELL) {
            float film = 0.9 * face + 0.45 * gLook.z; vec3 hue = 0.5 + 0.5 * cos(6.28318 * (film + vec3(0.0, 0.33, 0.62)));
            reflectedLight.directDiffuse *= 0.86 + 0.28 * hue; reflectedLight.indirectDiffuse *= 0.80 + 0.40 * hue;
            totalEmissiveRadiance += (hue * (0.05 + 0.22 * rim) + (gExtra > 0.8 ? vec3(0.10, 0.075, 0.085) : vec3(0.0))) * gOpen + vec3(0.75, 0.40, 0.85) * 0.35 * uGlow * hue * gOpen;
          } else if (kind == HAT) {
            if (gExtra < 0.45) { reflectedLight.indirectDiffuse *= 1.0 + 1.6 * rim; totalEmissiveRadiance += diffuseColor.rgb * 0.5 * rim * gOpen; } // velvet is brightest where it turns away
            else if (gExtra > 0.90) totalEmissiveRadiance += vec3(1.0, 0.82, 0.50) * (0.55 + 0.9 * pow(face, 3.0));
          } else {
            vec3 gold = vec3(1.0, 0.46, 0.10), white = vec3(1.0, 0.88, 0.62), violet = vec3(0.34, 0.10, 0.85); float power = 0.75 + 0.9 * uGlow;
            if (gExtra > 0.8) { // vWear.y runs from 0 at the border to 0.02 in the middle
              float t = clamp(vWear.y / 0.02, 0.0, 1.0), turn = atan(vFlat.y, vFlat.x), swirl = grain(vec3(cos(turn - 0.5 * uTime + 5.0 * t), sin(turn - 0.5 * uTime + 5.0 * t), t * 2.0) * 0.55).r;
              float disc = smoothstep(0.0, 0.16, t) * smoothstep(0.56, 0.46, t), edge = exp(-pow((t - 0.52) / 0.045, 2.0)), side = 0.65 + 0.35 * sin(turn + 0.7);
              totalEmissiveRadiance += (mix(violet, gold, smoothstep(0.05, 0.40, t)) * disc * (0.35 + 1.9 * smoothstep(0.35, 0.65, swirl)) * side + white * 1.7 * edge) * power;
            } else {
              float flow = 0.55 + 0.9 * smoothstep(0.30, 0.68, grain(vRest * 7.0 + vec3(0.0, 0.05, 0.04) * uTime).r);
              float hot = gExtra < 0.2 ? 0.10 + 0.95 * exp(-pow(vFlat.y / 0.0021, 2.0)) : exp(-pow((vWear.y - 0.0030) / 0.0013, 2.0)) + 0.16 * exp(-vWear.y / 0.0070);
              totalEmissiveRadiance += (mix(gold, white, saturate(hot * flow - 0.55)) * hot * flow + violet * (gExtra < 0.2 ? 0.0 : 0.30 * rim + 0.05 * gLook.y)) * power * (gExtra < 0.2 ? 1.0 : gOpen);
            }
          }
        }${j("light")}`,Nr=`
        float calm = smoothstep(0.0, 0.035, _gear.z);
        if (vKind >= 10.0 && vKind < 12.0) transformed += normal * vSize * 0.009 * calm * clamp((fract(vKind) - 0.05) / 0.9, 0.0, 1.0) * (1.0 + sin(uTime * 2.3 - 24.0 * vRest.z + 17.0 * vRest.x) * 0.7 + 0.3 * sin(uTime * 3.7 + 31.0 * vRest.x));
        if (vKind >= 15.0 && vKind < 15.45) { float loose = (vKind - 15.05) / 0.36; transformed += vec3(sin(uTime * 1.9), 0.35 * sin(uTime * 3.1 + 1.0), cos(uTime * 1.4)) * vSize * 0.014 * loose * loose; } // the tip of a hat${j("wind")}`,y=["solbark","umbrapaw","frostruff","cometail","nebuletta","mistcroak","embergecko","lumilotl","eclipsowl","coronix","cloudove","sunsqueak","icequill","gravitoise","slipstreak","hailmane","blackcoil","cryolphin","sunkey","pulsebra","astraffe","nightwaddle","leonova","starfawn","ocelumen","purrseid","pandaura","flennec","elevoid","koalune","acornet","duskbill","brontobloom","voidraptor","glacitops","stegoflare","lambula","eggnova","voinky","moomet"],Ir={explorer:y,lavaPlate:y,blossom:y,storm:y,glowcap:y,pearl:y,eventHorizon:y,aurora:y,wizardHat:y,sombrero:y,baseballCap:y,hardHat:y,reef:y,mirror:y,firstLight:y,chefApron:y,poncho:y,baseballJersey:y,safetyVest:y,glacier:y,drifter:y,shadow:y,rollerSkates:y,cowboyBoots:y,lightSneakers:y,bunnySlippers:y};function Ci(t,e){const i={};for(const[s,o]of Object.entries(e??{})){const r=Ao[o?.id],a=r&&(r.set??r.id);a&&Ir[a]?.includes(t)&&(i[s]=a)}return i}async function gn({species:t,gear:e}){await Promise.all([...new Set(Object.values(Ci(t,e)))].map(i=>Di(t,i))).catch(console.warn)}const ut=new WeakMap;async function vn(t,e,i=0,s=!1){i!=="same"&&(co(t,uo(i),s),fo(t,ho(i)));const o=Hr(t.body),r=Ci(o,e);let a=ut.get(t);if(!a){if(!Object.keys(r).length)return;ut.set(t,a=new jr(t.body,o,t.magic))}await a.wear(r).catch(console.warn),mo(t.body,a.wearing.feet==="rollerSkates")}const xn=t=>ut.get(t)?.shoes,I=["body","feet","head"],Oi=t=>t.parent?.children.find(e=>/^[A-Z][a-z]+_Body/.test(e.name))??t,Pi=t=>t.parent?.children.find(e=>e.name.includes("_Feathers"))?.geometry,qr=t=>t.parent?.children.find(e=>e.name.endsWith("_Quills"))?.geometry,Hr=t=>Oi(t).name.split("_")[0].toLowerCase(),Gr=.007,$r=["position","_fur","skinIndex","skinWeight"];class jr{constructor(e,i,s={uTime:{value:0},uGlow:{value:.1},uTint:{value:new $(0,0,0,0)}}){this.species=i,this.magic=s,this.skin=Oi(e);const o=this.skin.geometry.attributes.position.count,r=this.skin.parent?.children;this.feathers=Pi(this.skin),this.quills=qr(this.skin),this.coat=r?.find(({geometry:a})=>a?.isInstancedBufferGeometry&&a.attributes.position?.count===o)??this.skin}worn={};mesh;suit;steps;wish={};skin;coat;bare;pressed;feathers;full;plucked;quills;long;get wearing(){return Object.fromEntries(Object.entries(this.worn).map(([e,i])=>[e,i.set]))}get shoes(){const{feet:e}=this.worn;return e&&{look:e.set,size:e.garment.size,species:this.species}}async wear(e){this.wish=e;const i=[...new Set(Object.values(e))];if(!i.every(c=>Qr(`${this.species}-${c}`))&&(await Promise.all(i.map(c=>Di(this.species,c))),this.wish!==e))return;const s={},o=this.coat===this.skin?this.bare?.attributes.get("position"):void 0;for(const c of I){const u=e[c],h=u&&Yr(this.skin,`${this.species}-${u}`,o)[c];h&&(s[c]={set:u,garment:h})}if(I.every(c=>s[c]?.set===this.worn[c]?.set))return;const r=this.mesh??=this.hanger(),{uDye:a,uSize:n}=r.material.userData,l=this.suit;I.forEach((c,u)=>{s[c]?.set!==this.worn[c]?.set&&a.value[u].set(0,0,0,0),n.value[u]=s[c]?.garment.size??1}),this.worn=s,this.suit=Vr(this.species,I.map(c=>s[c]?.set??""),I.flatMap(c=>s[c]?.garment.geometry??[])),this.suit?(r.geometry=this.suit.geometry,go(r),this.skin.parent.add(r)):r.removeFromParent(),this.steps?.fit(s.feet?.garment.geometry),ei(l),this.press(),this.pluck(),this.shear(),vo(this.skin)}hanger(){const e=new St(new ye,Ft(this.magic));e.name="gear",e.bind(this.skin.skeleton,this.skin.bindMatrix),this.steps=new _r(e,e.material.userData,this.magic.uTime);const i=this.skin.parent?.userData.swallows;if(i){const{uTuck:s}=e.material.userData,{onBeforeRender:o}=e,r=new x,a=()=>{const n=i(r),{x:l,y:c,z:u}=e.worldToLocal(r);s.value.set(l,c,u,n)};e.onBeforeRender=(...n)=>{o.apply(e,n),a()},k||(e.customDepthMaterial=aa(s),e.onBeforeShadow=a)}return xo(e),la(e),e.frustumCulled=!1,e.castShadow=e.receiveShadow=!0,e.userData.gone=()=>{const{suit:s}=this;this.suit=void 0,ei(s)},e}dye(e,i){const s=new we(i??0);this.worn[e]&&this.mesh?.material.userData.uDye.value[I.indexOf(e)].set(s.r,s.g,s.b,i===null?0:1)}pluck(){const e=this.feathers,i=I.flatMap(r=>this.worn[r]?.garment.plumes??[]);if(!e||!i.length&&!this.full)return;const{index:s,parts:o}=this.full??={index:e.index,parts:Wt(e)};i.length?(e.setIndex(this.plucked??=s.clone()),wo(e,s,i.length>1?i[0].map((r,a)=>r||i[1][a]):i[0],o)):(e.setIndex(s),nt(e,o),this.full=void 0)}shear(){const e=this.quills?.attributes.aOwn,i=Object.values(this.worn).map(n=>n.garment.cover.fur);if(!e||!i.length&&!this.long)return;const s=this.long??=Float32Array.from({length:e.count},(n,l)=>e.getX(l)),o=i.length?sa(this.quills,this.skin):void 0,r=this.worn.head?.garment.cover.fur,a=this.worn.body?.garment.cover.fur;for(let n=0;n<e.count;n++){const l=o?Math.min(...i.map(c=>c[o[n]])):1;e.setX(n,l<.3?-s[n]-(r&&r[o[n]]<.3?a&&a[o[n]]<.3?2:1:0):s[n]*Math.min(1,.4+1.2*(l-.3)))}e.needsUpdate=!0,i.length||(this.long=void 0)}press(){const e=this.coat.geometry,i=Object.values(this.worn).map(v=>v.garment.cover),s=this.skin.parent;for(const v of s.children)/_(Claws|Feet)/.test(v.name)&&(v.userData.uShod?v.userData.uShod.value=this.worn.feet?1:0:v.visible=!this.worn.feet);if(s.userData.gear={feet:this.worn.feet?.set,head:this.worn.head?.set},s.userData.clothes=this.worn.body?Gr*this.worn.body.garment.size:0,s.userData.hat=!this.worn.head||this.worn.head.set==="explorer"?0:this.worn.head.set==="shadow"?2:1,!i.length){this.bare&&Jt(e,this.bare),this.bare=void 0;return}if(!this.bare){const v=new Map($r.filter(b=>e.attributes[b]).map(b=>[b,e.attributes[b]]));this.bare={attributes:v,index:e.index,parts:Wt(e)},Jt(e,this.pressed??={attributes:new Map([...v].map(([b,A])=>[b,A.clone()])),index:e.index.clone(),parts:this.bare.parts})}const{attributes:o,index:r}=this.bare,a=o.get("position"),n=o.get("_fur"),l=o.get("skinIndex"),c=o.get("skinWeight"),{position:u,_fur:h,skinIndex:f,skinWeight:d}=e.attributes,m=new Uint8Array(u.count).fill(1);for(let v=0;v<u.count;v++){let b=1,A=a.getX(v),O=a.getY(v),L=a.getZ(v);for(const{fur:C,move:Y}of i)b=Math.min(b,C[v]),A+=Y[v*3],O+=Y[v*3+1],L+=Y[v*3+2];u.setXYZ(v,A,O,L),b<0?m[v]=0:b>.15&&(m[v]=2),n&&h.setX(v,n.getX(v)*Math.max(0,b));const P=i.find(C=>C.like[v]);for(let C=0;C<4;C++)f.setComponent(v,C,P?P.bones[v*4+C]:l.getComponent(v,C)),d.setComponent(v,C,P?P.share[v*4+C]:c.getComponent(v,C))}u.needsUpdate=f.needsUpdate=d.needsUpdate=!0,h&&(h.needsUpdate=!0);const p=e.index;let g=0;const E=this.bare.parts.map(({start:v,count:b})=>{const A=g;for(let O=v,L=Math.min(v+b,r.count);O<L;O+=3){const P=r.getX(O),C=r.getX(O+1),Y=r.getX(O+2);(m[P]&&m[C]&&m[Y]||Math.max(m[P],m[C],m[Y])===2)&&(p.setX(g++,P),p.setX(g++,C),p.setX(g++,Y))}return{start:A,count:g-A}});p.needsUpdate=!0,nt(e,E)}}function Jt(t,{attributes:e,index:i,parts:s}){for(const[o,r]of e)t.setAttribute(o,r);t.setIndex(i),nt(t,s)}function Ai(t){const e=s=>`${s.array.constructor.name} ${s.normalized}`,i=Object.keys(t[0].attributes).filter(s=>new Set(t.map(o=>e(o.attributes[s]))).size>1);return i.length?Dt(t.map(s=>{const o=new ye().setIndex(s.index);for(const[r,a]of Object.entries(s.attributes))o.setAttribute(r,i.includes(r)?new xi(Float32Array.from({length:a.count*a.itemSize},(n,l)=>a.getComponent(Math.floor(l/a.itemSize),l%a.itemSize)),a.itemSize):a);return o})):Dt(t)}const ge=new Map,Kr=6;function Vr(t,e,i){if(!i.length)return;const s=`${t} ${e.join(" ")}`;let o=ge.get(s);return o||ge.set(s,o={key:s,geometry:Ai(i),users:0}),o.users++,o}function ei(t){if(t){t.users--;for(const{key:e,geometry:i,users:s}of ge.values()){if(ge.size<=Kr)return;s||(i.dispose(),ge.delete(e))}}}const Xr=k?12:40,Pe=new Map,He=new Map,V=new Map,Qr=t=>He.has(t)||V.has(t);function Di(t,e){const i=`${t}-${e}`,s=V.get(i);s&&Bi(i,s);let o=Pe.get(i);return o||(Pe.set(i,o=po(`./models/gear/${i}.glb?v=9396b109`).then(({scene:r})=>{He.set(i,r)})),o.catch(()=>Pe.delete(i))),o}function Bi(t,e){V.delete(t),V.set(t,e);for(const i of V.keys()){if(V.size<=Xr)return;V.delete(i),Pe.delete(i)}}function Yr(t,e,i){let s=V.get(e);if(!s){s={};const o=He.get(e),r=t.skeleton.bones.map(n=>n.name),a=i??t.geometry.attributes.position;for(const[n,l]of I.entries()){const c=o.getObjectByName(l),u=o.getObjectByName(`${l}_cover`);if(!c)continue;const{geometry:h}=c,f=h.attributes.skinIndex,d=c.skeleton.bones.map(g=>r.indexOf(g.name.replace("bone_","")));for(let g=0;g<f.array.length;g++)f.array[g]=Math.max(0,d[f.array[g]]);l==="body"&&Zr.test(e)&&ta(h,t);const m=h.attributes._gear;for(let g=0;g<m.count;g++)m.setX(g,m.getX(g)+32*n);let p;s[l]={geometry:h,size:c.userData.size??1,get cover(){return p??=oa(u?.geometry,a,d)},plumes:ia(o.getObjectByName(`${l}_plumes`)?.geometry,Pi(t))}}He.delete(e)}return Bi(e,s),s}const Zr=/^blackcoil-(storm|firstLight|shadow|poncho)$/,Jr=["head","neck2","neck1","coil3","coil4","coil5","coil6","coil7","coil8","coil9","coil10"],ea=.3;function ta({attributes:{position:t}},e){const{bones:i,boneInverses:s}=e.skeleton,o=Jr.map(f=>i.findIndex(d=>d.name.replace("bone_","")===f)).filter(f=>f>=0).map(f=>new x().setFromMatrixPosition(s[f].clone().invert()));if(o.length<3)return;const r=new x,a=new x,n=new x,l=new Xs,c=()=>{let f=0,d=1/0;for(let m=0;m<o.length-1;m++){const p=l.set(o[m],o[m+1]).closestPointToPointParameter(r,!0),g=l.at(p,a).distanceTo(r);g<d&&(d=g,f=m+p,n.copy(a))}return[f,d]},u=o.map(()=>0),h=e.geometry.attributes.position;for(let f=0;f<h.count;f++){const[d,m]=(r.fromBufferAttribute(h,f),c()),p=Math.round(d);m<.05&&m>u[p]&&d>0&&d<o.length-1&&(u[p]=m)}for(let f=0;f<t.count;f++){r.fromBufferAttribute(t,f);const[d,m]=c(),p=Math.min(o.length-2,Math.floor(d)),g=B.lerp(u[p],u[p+1],d-p)+.003;m<=g||(r.sub(n).multiplyScalar((g+(m-g)*B.lerp(1,ea,B.smoothstep(d,1.6,4)))/m).add(n),t.setXYZ(f,r.x,r.y,r.z))}t.needsUpdate=!0}function ia(t,e){if(!t||!e)return;const i=(a,n)=>`${Math.round(a.getX(n)*32767)} ${Math.round(a.getY(n)*32767)} ${Math.round(a.getZ(n)*32767)}`,s=t.attributes.position,o=e.attributes.position,r=new Set(Array.from({length:s.count},(a,n)=>i(s,n)));return Uint8Array.from({length:o.count},(a,n)=>r.has(i(o,n))?1:0)}const ti=new WeakMap;function sa(t,e){let i=ti.get(t);if(!i){const s=t.attributes.aRoot,o=Wi(e.geometry.attributes.position,.01);ti.set(t,i=Int32Array.from({length:s.count},(r,a)=>Math.max(0,o(s.getX(a),s.getY(a),s.getZ(a)))))}return i}function Wi(t,e){const i=new Map,s=(n,l,c,u=e)=>(Math.floor(n/u)+512)*1048576+(Math.floor(l/u)+512)*1024+Math.floor(c/u)+512,o=8*e,r=new Set,a=1.01*e;for(let n=0;n<t.count;n++){const l=s(t.getX(n),t.getY(n),t.getZ(n)),c=i.get(l);c?c.push(n):i.set(l,[n]);for(let u=0;u<8;u++)r.add(s(t.getX(n)+(u&1?a:-a),t.getY(n)+(u&2?a:-a),t.getZ(n)+(u&4?a:-a),o))}return(n,l,c)=>{if(!r.has(s(n,l,c,o)))return-1;let u=e*e,h=-1;for(let f=0;f<27&&u>1e-10;f++){const d=(f+13)%27,m=i.get(s(n+(d%3-1)*e,l+(Math.floor(d/3)%3-1)*e,c+(Math.floor(d/9)-1)*e));if(m)for(const p of m){const g=(t.getX(p)-n)**2+(t.getY(p)-l)**2+(t.getZ(p)-c)**2;g<u&&(u=g,h=p)}}return h}}function oa(t,e,i){const s=new Float32Array(e.count).fill(1),o=new Float32Array(e.count*3),r=new Uint8Array(e.count),a=new Uint8Array(e.count*4),n=new Float32Array(e.count*4);if(!t)return{fur:s,move:o,like:r,bones:a,share:n};const l=t.attributes._cover,c=t.attributes._bones,u=t.attributes._share,h=t.attributes.position,f=m=>{const p=Wi(h,m);return Int32Array.from({length:e.count},(g,E)=>p(e.getX(E),e.getY(E),e.getZ(E)))};let d=f(2e-4);d.reduce((m,p)=>m+ +(p>=0),0)<.9*h.count&&(d=f(.01));for(let m=0;m<e.count;m++){const p=d[m];if(!(p<0)){s[m]=l.getX(p),o.set([l.getY(p),l.getZ(p),l.getW(p)],m*3),r[m]=1;for(let g=0;g<4;g++)a[m*4+g]=Math.max(0,i[c.getComponent(p,g)]),n[m*4+g]=u.getComponent(p,g)}}return{fur:s,move:o,like:r,bones:a,share:n}}const ra=`
  #define CLOTH 0
  #define LEATHER 1
  #define RUBBER 2
  #define METAL 3
  #define GLASS 4
  #define CORD 5
  #define ROCK 6
  #define WEAVE 7
  #define FLEECE 8${Or}
  // The shared block of noise, see grain.ts. It is turned, so the body never runs along it and nothing seems to repeat
  const mat3 TURN = mat3(0.36, 0.48, -0.80, -0.80, 0.60, 0.0, 0.48, 0.64, 0.60);
  vec4 grain(vec3 p) { return texture(uGrain, TURN * p); }
  vec4 grain(vec2 p) { return texture(uGrain, TURN * vec3(p, 0.37)); }
  float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float dash(float x, float every, float filled) { float f = abs(fract(x / every) - 0.5) * every; return smoothstep(0.0002, -0.0002, f - filled * 0.5); }
  // Thread that dips into the cloth and comes up again. Gives its height, 0..1
  float thread(float off, float x, float px) {
    float wide = 0.00062, on = dash(x, 0.0050, 0.0036), s = clamp(1.0 - off * off / (wide * wide), 0.0, 1.0);
    return on * sqrt(s) * smoothstep(0.0022, 0.0009, px);
  }
  // Returns height in metres. look: x = thread, y = cushion (0 in a seam, 1 on top), z = tone
  float relief(vec2 p, vec2 er, vec3 rest, float px, out vec3 look) {
    int kind = int(vKind); float extra = (fract(vKind) - 0.05) / 0.9, h = 0.0; look = vec3(0.0, 1.0, 0.5);
    float fine = smoothstep(0.0011, 0.0004, px);
    if (kind == CLOTH) {
      if (extra > 0.5) {
        const float SIZE = 0.036;
        vec2 q = vec2(p.x + p.y, p.x - p.y) / SIZE; vec2 off = abs(fract(q + 0.5) - 0.5) * SIZE * 0.7071; // metres to both seams
        float puff = sqrt(abs(sin(3.14159 * q.x) * sin(3.14159 * q.y)));
        // Cloth gathers into small creases where a seam pulls it
        float side = min(off.x, off.y), alongSeam = off.x < off.y ? p.x - p.y : p.x + p.y;
        float gather = 1.5 * (grain(vec2(alongSeam * 78.0, floor(q.x + 0.5) * 0.7 + floor(q.y + 0.5) * 0.3)).r - 0.47) * exp(-side / 0.0042);
        h += 0.0036 * puff + 0.0012 * gather;
        look.y = smoothstep(0.0, 0.0045, side); float t = thread(side, alongSeam * 0.7071, px); look.x = t; h += 0.00055 * t;
        look.z += 0.8 * gather;
      } else h += 0.0009 * (grain(p * 11.5).r - 0.47);
      vec2 w = p / 0.00125; float over = step(0.5, fract((floor(w.x) + floor(w.y)) * 0.5)); vec2 c = abs(fract(w) - 0.5) * 2.0;
      float yarn = mix(sqrt(max(0.0, 1.0 - c.y * c.y)) * (1.0 - 0.45 * c.x * c.x), sqrt(max(0.0, 1.0 - c.x * c.x)) * (1.0 - 0.45 * c.y * c.y), over);
      h += 0.00017 * yarn * fine; look.z += (0.34 * (yarn - 0.6) + 0.22 * (h21(floor(w.yy) + over) - 0.5)) * fine;
      look.z += 0.55 * (grain(p * 6.0).r - 0.47);
    } else if (kind == LEATHER) {
      vec4 g = grain(p * 78.0); float crease = smoothstep(0.0, 0.32, g.a), old = grain(p * 15.0).r + 0.03;
      h += 0.00018 * crease * fine + 0.0011 * (old - 0.5);
      look.z += 0.26 * (crease - 0.7) * fine + 0.9 * (old - 0.5) + 0.12 * (g.r - 0.47) * fine;
    } else if (kind == RUBBER) {
      vec4 g = grain(p * 22.0); h += 0.0007 * g.r; look.z += 0.6 * (g.r - 0.47);
    } else if (kind == METAL) {
      vec4 g = grain(rest * 43.0); h += 0.00030 * g.r; look.z = g.r;
    } else if (kind == CORD) {
      float a = fract((er.y + p.y * 0.8) / 0.0030); h += 0.00045 * sqrt(max(0.0, 1.0 - (a * 2.0 - 1.0) * (a * 2.0 - 1.0))); look.z = 0.3 + 0.5 * sqrt(max(0.0, 1.0 - (a * 2.0 - 1.0) * (a * 2.0 - 1.0)));
    } else if (kind == FLEECE) {
      // Small soft curls
      vec4 c = grain(rest * 28.75); float curl = 1.0 - smoothstep(0.0, 0.95, c.g);
      h += 0.0017 * curl; look.z = 0.44 + 0.20 * curl + 0.12 * (c.r - 0.47);
    } else if (kind == WEAVE) {
      vec2 q = p / 0.0072; q.x += 0.5 * mod(floor(q.y), 2.0); vec2 c = fract(q) - 0.5; float link = sqrt(max(0.0, 1.0 - dot(c * vec2(1.9, 2.3), c * vec2(1.9, 2.3))));
      h += 0.0011 * link; look.z = 0.25 + 0.6 * link; look.y = link;
    } else if (kind == ROCK) {
      float big = grain(rest * 9.5).r; vec4 g = grain(rest * 28.75 + 0.3); float small = g.r, hole = g.b;
      h += 0.0042 * big + (0.0013 * small - 0.0009 * hole) * smoothstep(0.0024, 0.0009, px); look.z = 0.25 + 0.9 * (0.5 * big + 0.5 * small) - 0.35 * hole;
    }${Pr}
    // Two rows of thread along the border of leather and canvas pieces
    if (kind == LEATHER || kind == CLOTH) {
      float t = thread(abs(er.x - 0.0034), er.y, px); look.x = max(look.x, t); h += 0.00050 * t - 0.0005 * exp(-(er.x - 0.0034) * (er.x - 0.0034) / 0.0000012) * smoothstep(0.0022, 0.0009, px);
    }
    return h;
  }
  // Glowing cracks: x = how hot (0..1), y = distance to the crack in metres
  vec2 cracks(vec3 rest) {
    vec4 g = textureLod(uGrain, TURN * rest * 11.0, 2.0); vec3 q = (rest + 0.016 * (g.rga - 0.4)) / 0.040, i = floor(q); float a = 9.0, b = 9.0;
    for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec3 c = i + vec3(x, y, z), r = fract(c.zxy * vec3(0.1031, 0.1030, 0.0973)); r += dot(r, r.yxz + 33.33); r = c + 0.1 + 0.8 * fract((r.xxy + r.yzz) * r.zyx) - q; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d;
    }
    float d = (sqrt(b) - sqrt(a)) * 0.020, on = smoothstep(0.36, 0.60, textureLod(uGrain, TURN * rest * 5.5 + 0.7, 2.0).r); return vec2(on, d);
  }`,Ui=`
        if (vPlace > 0) transformed = mix(transformed, uTuck.xyz, uTuck.w);`;function aa(t){const e=new Ks({depthPacking:Vs});return e.onBeforeCompile=i=>{i.uniforms.uTuck=t,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 _gear; uniform vec4 uTuck;`).replace("#include <skinning_vertex>","#include <skinning_vertex>"+Ui.replace("vPlace > 0","_gear.x >= 32.0"))},e.customProgramCacheKey=()=>"gear-tucked",e}function Ft(t){const e=new $s({vertexColors:!0,roughness:1,metalness:1,side:js}),{uDye:i,uSize:s}=e.userData={magic:t,uDye:{value:I.map(()=>new $(0,0,0,0))},uSize:{value:[1,1,1]},uTuck:{value:new $(0,0,0,0)},...zr()};return e.customProgramCacheKey=()=>"gear",e.onBeforeCompile=o=>{Object.assign(o.uniforms,{uTime:t.uTime,uGlow:t.uGlow,uTint:t.uTint,uDye:i,uSize:s,uTuck:e.userData.uTuck,uWay:e.userData.uWay,uFoot:e.userData.uFoot,uGrain:{value:lo()}}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 _gear; varying vec3 vWear; varying vec2 vFlat; varying vec3 vRest; flat varying float vKind; flat varying int vPlace; flat varying float vSize; uniform float uSize[3], uTime; uniform vec2 uWay; uniform vec4 uTuck; uniform vec4 uFoot[4];`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlace = int(_gear.x / 32.0); vKind = _gear.x - 32.0 * float(vPlace); vSize = uSize[vPlace]; vWear = _gear.yzw; vFlat = uv; vRest = position / vSize;`+Nr).replace("#include <skinning_vertex>","#include <skinning_vertex>"+Rr+Ui),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        #define CLOSE_LAMP // see pocket/chunks.ts
        precision mediump sampler3D; uniform sampler3D uGrain; uniform float uTime, uGlow; uniform vec4 uTint, uDye[3]; flat varying int vPlace; flat varying float vSize; varying vec3 vWear; varying vec2 vFlat; varying vec3 vRest; flat varying float vKind;
        ${ra}
        vec3 gLook; float gOpen, gPixel, gExtra; vec2 gSlope, gHot; float gCore;`).replace("#include <color_fragment>",`#include <color_fragment>
        int kind = int(vKind);
        {
          gOpen = clamp(vWear.x, 0.0, 1.0); gExtra = clamp((fract(vKind) - 0.05) / 0.9, 0.0, 1.0);
          vec2 px = dFdx(vFlat), py = dFdy(vFlat); vec2 ex = dFdx(vWear.yz), ey = dFdy(vWear.yz); vec3 rx = dFdx(vRest), ry = dFdy(vRest), none;
          gPixel = max(length(rx), length(ry));
          float h = relief(vFlat, vWear.yz, vRest, gPixel, gLook);
          gSlope = (vec2(relief(vFlat + px, vWear.yz + ex, vRest + rx, gPixel, none), relief(vFlat + py, vWear.yz + ey, vRest + ry, gPixel, none)) - h) * vSize;
          vec3 c = diffuseColor.rgb; vec4 dye = uDye[vPlace]; if (kind == CLOTH && dye.a > 0.0) c = dye.rgb * (0.3 + 0.7 * dot(c, vec3(0.33)) / 0.11);
          float edge = vWear.y;
          if (kind == CLOTH) {
            c *= 0.72 + 0.56 * gLook.z; c *= mix(0.55, 1.0, gLook.y);
            c = mix(c, vec3(0.62, 0.55, 0.38), 0.80 * gLook.x);                                  // waxed thread
            c = mix(c, c * 1.5 + 0.02, 0.35 * smoothstep(0.0022, 0.0, edge));                    // rubbed borders
          } else if (kind == LEATHER) {
            c *= 0.55 + 0.90 * gLook.z;
            float rub = smoothstep(0.0030, 0.0004, edge + 0.0030 * (grain(vFlat * 100.0).r - 0.47)); c = mix(c, c * 1.9 + vec3(0.05, 0.03, 0.015), 0.45 * rub);
            c = mix(c, vec3(0.72, 0.62, 0.44), 0.88 * gLook.x);
          } else if (kind == RUBBER) c *= 0.7 + 0.6 * gLook.z;
          else if (kind == METAL) c *= mix(vec3(1.0), vec3(0.50, 0.40, 0.30), 0.40 * smoothstep(0.52, 0.32, gLook.z) + 0.7 * smoothstep(0.75, 0.35, gOpen)); // old metal is dark in its corners
          else if (kind == ROCK || kind == WEAVE || kind == CORD || kind == FLEECE) c *= 0.35 + 1.1 * gLook.z;${Ar}
          gHot = kind == ROCK ? cracks(vRest + 2.0 * (fract(vKind) - 0.5)) : vec2(0.0, 1.0); gCore = kind == ROCK && fract(vKind) > 0.8 ? 1.0 : 0.0;
          if (kind == ROCK) {
            c = mix(c, c * 1.9 + 0.035, 0.75 * smoothstep(0.0042, 0.0004, edge + 0.0030 * (grain(vRest * 52.0).r - 0.45))); // chipped, paler edges
            c *= mix(1.0, mix(0.30, 1.0, smoothstep(0.0004, 0.0035, gHot.y)), max(0.25, gHot.x)) * (1.0 - 0.8 * gCore);
          }
          diffuseColor.rgb = max(c, vec3(0.0));
        }`).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor = kind == CLOTH ? 0.93 : kind == LEATHER ? mix(0.76, 0.54, gLook.z) + 0.2 * gLook.x : kind == RUBBER ? 0.78 : kind == METAL ? mix(0.46, 0.16, gLook.z) : kind == GLASS ? 0.05 : kind == ROCK ? 0.88 : 0.9;${Dr}`).replace("#include <metalnessmap_fragment>","float metalnessFactor = kind == METAL ? 1.0 : 0.0;"+Br).replace("#include <normal_fragment_maps>",`
        {
          vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1) * faceDirection;
          if (abs(det) > 1e-14) normal = normalize(abs(det) * normal - sign(det) * (gSlope.x * r1 + gSlope.y * r2));${Wr}
        }`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
        if (kind == CLOTH || kind == LEATHER || kind >= PUFF && !(kind == HAT && gExtra > 0.75)) material.specularF90 = 0.30; // no white flash when the sun is low`).replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
        void RE_Direct_Gear(const in IncidentLight lamp, const in vec3 at, const in vec3 n, const in vec3 v, const in vec3 ccn, const in PhysicalMaterial m, inout ReflectedLight r) {
          IncidentLight light = lamp;
          #if NUM_DIR_LIGHTS > 0
            // A pet's own magic light is very close and must not burn out what it wears
            if (dot(light.direction, directionalLights[0].direction) < 0.9999) light.color *= min(1.0, 0.9 / max(max(light.color.r, light.color.g), max(light.color.b, 0.001))); // the same colour, only weaker
          #endif
          light.color *= mix(0.55, 1.0, gOpen);
          RE_Direct_Physical(light, at, n, v, ccn, m, r);
          // Cloth is a little see-through and fuzzy: its shadow edge is soft
          if (int(vKind) == CLOTH || int(vKind) == FLEECE || int(vKind) == SILK || int(vKind) == STARS${Cr}) { float d = dot(n, light.direction), soft = saturate((d + 0.3) / 1.3); r.directDiffuse += light.color * RECIPROCAL_PI * m.diffuseColor * max(0.0, soft * soft - saturate(d)) * 0.7; }
        }
        #undef RE_Direct
        #define RE_Direct RE_Direct_Gear`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse *= gOpen * gOpen; reflectedLight.indirectSpecular *= gOpen;
        if (kind == CLOTH) { float rim = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 3.0); reflectedLight.indirectDiffuse *= 1.0 + 0.9 * rim; }
        if (kind == GLASS) {
          // Coated lenses: sea blue above, amber below, and a soft window of light like in the eyes
          vec3 v = normalize(vViewPosition), n = normalize(vNormal), mirror = reflect(-v, n); float up = 0.5 + 0.5 * dot(mirror, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz)), rim = pow(1.0 - saturate(dot(n, v)), 2.0);
          totalEmissiveRadiance += mix(vec3(0.42, 0.13, 0.02), vec3(0.03, 0.20, 0.30), smoothstep(0.35, 0.95, up)) * (0.35 + 0.9 * rim) * gOpen;
          float shine = smoothstep(0.900, 0.925, dot(mirror, normalize(vec3(-0.42, 0.62, 0.66)))); totalEmissiveRadiance += vec3(1.0, 0.95, 0.88) * 0.55 * shine;
        }
        if (kind == ROCK || kind == WEAVE) {
          float power = 0.24 + 0.95 * uGlow, flow = 0.75 + 0.5 * grain(vRest * 10.5 + vec3(0.0, uTime * 0.06, uTime * 0.03)).r;
          float hot = kind == ROCK ? gHot.x * (1.5 * smoothstep(0.0015, 0.0003, gHot.y) + 0.30 * exp(-gHot.y / 0.0035)) : 0.9 * (1.0 - gOpen) * (1.0 - 0.6 * gLook.y);
          if (gCore > 0.5) { // living lava with drifting crust, and a slow heartbeat
            float crust = smoothstep(0.42, 0.62, grain(vRest * 30.0 + vec3(0.0, uTime * 0.025, 0.0)).r); hot = mix(2.6, 0.9, crust) * (0.88 + 0.12 * sin(uTime * 2.1));
          }
          float heat = hot * power * flow;
          vec3 low = vec3(1.0, 0.13, 0.015), high = vec3(1.0, 0.50, 0.11);
          if (kind == WEAVE && gExtra < 0.4) { low = gExtra < 0.1 ? vec3(0.0) : vec3(0.02, 0.30, 0.75); high = gExtra < 0.1 ? vec3(0.0) : vec3(0.35, 0.80, 1.0); } // or cold light, or none
          if (kind == WEAVE && gExtra > 0.6) { low = vec3(0.26, 0.05, 0.75); high = vec3(0.60, 0.30, 1.0); }
          totalEmissiveRadiance += mix(low, high, saturate(heat * 0.8)) * min(heat, 1.7) * 2.4;
        }${Ur}`).replace("#include <opaque_fragment>",`
        if (kind == HORIZON && gExtra > 0.8) outgoingLight = totalEmissiveRadiance; // nothing comes back out of a black hole
        outgoingLight = mix(outgoingLight, uTint.rgb * (0.55 + 0.45 * abs(dot(normalize(vNormal), normalize(vViewPosition)))), uTint.a);
        #include <opaque_fragment>`)},e}const ve=4,na=600,ft=new Set;function la(t){D.name==="small"&&ft.add(new WeakRef(t))}class ca{suit=null;none=Ft(Ni);get own(){return this.suit?.material??this.none}get time(){return this.own.userData.magic.uTime.value}get glow(){return this.own.userData.magic.uGlow.value}get tint(){return this.own.userData.magic.uTint.value}get dye(){return this.own.userData.uDye.value}get size(){return this.own.userData.uSize.value}get tuck(){return this.own.userData.uTuck.value}get way(){return this.own.userData.uWay.value}get foot(){return this.own.userData.uFoot.value}get at(){return this.suit?.matrixWorld??ua}}const Ni={uTime:{value:0},uGlow:{value:0},uTint:{value:new $}},ua=new G,ii={uTime:"time",uGlow:"glow",uTint:"tint",uDye:"dye",uSize:"size",uTuck:"tuck",uWay:"way",uFoot:"foot"},fa=`struct Wearer { float time, glow; vec4 tint, tuck, dye[3]; float size[3]; vec2 way; vec4 foot[4]; mat4 at; }; uniform Wearer uWearer[${ve}]; flat varying int vWho;`;function si(t){const e=Object.keys(ii).join("|");return t.replace(/uniform (?:float|vec2|vec4) ([^;]*);/g,(s,o)=>o.split(/,\s*/).every(r=>new RegExp(`^(?:${e})(?:\\[\\d\\])?$`).test(r))?"":s).replace(new RegExp(`\\b(${e})\\b`,"g"),(s,o)=>`uWearer[vWho].${ii[o]}`).replace("#include <common>",`#include <common>
${fa}`)}function ha(t){const e=Ft(Ni),{onBeforeCompile:i}=e;return e.onBeforeCompile=(s,o)=>{i.call(e,s,o),s.uniforms.uWearer={value:t},s.vertexShader=si(s.vertexShader).replace("flat varying int vWho;","flat varying int vWho; attribute float aWho;").replace("#include <begin_vertex>",`#include <begin_vertex>
vWho = int(aWho + 0.5);`).replace(/transformed = (position \+ vec3\(0\.035[^;]*);/,"transformed = (uWearer[vWho].at * vec4($1, 1.0)).xyz;").replace("* uv.y) * size;","* uv.y) * size * length(uWearer[vWho].at[0].xyz);").replace("uWearer[vWho].tuck.xyz","(uWearer[vWho].at * vec4(uWearer[vWho].tuck.xyz, 1.0)).xyz"),s.fragmentShader=si(s.fragmentShader)},e.customProgramCacheKey=()=>"gear for many",e}const da=new G;class ma extends Ys{constructor(e){const i=e.flatMap(s=>s.suit.skeleton.bones);super(i,i.map(()=>new G)),this.places=e}update(){for(const{suit:{skeleton:e,bindMatrix:i},bones:s,now:o}of this.places)if(o){e.update();for(let r=0;r<e.bones.length;r++)da.fromArray(e.boneMatrices,r*16).multiply(i).toArray(this.boneMatrices,(s+r)*16)}this.boneTexture&&(this.boneTexture.needsUpdate=!0)}}class pa{mesh;places=[];rows=new hs(ve);wearers=Array.from({length:ve},()=>new ca);wide=!1;odd="";constructor(){const e=this.mesh=new St(new ye,ha(this.wearers));e.name="all clothes",e.frustumCulled=!1,e.receiveShadow=!0,e.raycast=()=>{},e.onBeforeRender=(i,s,o,r,a,n)=>{const{rows:l}=this;l.n=0;for(const{suit:c,shape:u,start:h,now:f}of this.places){if(!f)continue;c.onBeforeRender(i,s,o,u,a,n);const{start:d,count:m}=u.drawRange;l.put(h+d,Math.min(m,u.index.count-d))}ds(e.geometry,l,a)},e.onAfterRender=i=>ms(i,this.rows,this.wide)}show(e){for(const s of this.places)s.now=!1,s.idle++;let i=!1;for(const s of e){const o=this.places.find(r=>r.suit===s&&r.shape===s.geometry&&r.order===s.geometry.index);o?(o.now=!0,o.idle=0):i=!0}return!i||this.fill(e)}fill(e){const i=e.map(f=>`${f.geometry.uuid} ${f.geometry.index.count}`).join();if(i===this.odd)return!1;const s=[...new Set([...e,...this.places.filter(f=>f.idle<na&&f.shape===f.suit.geometry&&f.suit.parent).map(f=>f.suit)])].slice(0,ve),o=Object.keys(s[0].geometry.attributes).sort().join();if(s.some(f=>Object.keys(f.geometry.attributes).sort().join()!==o))return this.odd=i,!1;let r=0,a=0;const n=[],l=s.map((f,d)=>{const{geometry:m,skeleton:p}=f,{attributes:g,index:E}=m,v=new ye().setIndex(E),b=g.position.count,A=g.skinIndex,O=new Uint16Array(b*4);for(let L=0;L<b;L++)for(let P=0;P<4;P++)O[L*4+P]=A.getComponent(L,P)+a;for(const[L,P]of Object.entries(g))v.setAttribute(L,L==="skinIndex"?new Qs(O,4):P);return v.setAttribute("aWho",new xi(new Float32Array(b).fill(d),1)),n.push({suit:f,shape:m,order:E,start:r,bones:a,idle:0,now:e.includes(f)}),r+=E.count,a+=p.bones.length,v}),{mesh:c}=this,u=c.geometry,h=Ai(l);return h?(this.places=n,this.wearers.forEach((f,d)=>{f.suit=s[d]??null}),this.wide=h.index.array instanceof Uint32Array,c.geometry=h,u.dispose(),c.skeleton?.dispose(),c.bind(new ma(n),new G),!0):(this.odd=i,!1)}}let ze=null;function ga(t,e){for(let i=t;i;i=i.parent){if(i===e)return!0;if(!i.visible)return!1}return!1}const va=({castShadow:t,material:e})=>!t&&e.customProgramCacheKey()==="gear"&&!e.transparent&&e.opacity===1&&e.visible&&e.envMapIntensity===1&&!e.clippingPlanes;function xa(t,e){const i=[];for(const o of ft){const r=o.deref();r?i.length<ve&&r.layers.isEnabled(0)&&va(r)&&r.geometry.index&&ga(r,t)&&i.push(r):ft.delete(o)}if(ze&&(ze.mesh.visible=!1),i.length<2)return()=>{};const{mesh:s}=ze??=new pa;if(!ze.show(i))return()=>{};if(s.parent!==t&&t.add(s),!e(s))return()=>{};s.visible=!0;for(const o of i)o.layers.disable(0);return()=>{for(const o of i)o.layers.enable(0)}}const ke=new Map;function wn(t,e,i=wa){const s={parts:t,at:e,near:i,free:[]};for(const o of t)ke.set(o,s)}const bn=t=>t.some(e=>!!ke.get(e)?.free.length);function yn(t){for(const e of t){const i=ke.get(e);ke.delete(e),i&&_t(i)}}const wa=7,Ii=45;let ue=[],Ae=0;const _t=t=>{ue=ue.filter(e=>e!==t);for(const e of t.free.splice(0))e()},qi=new Zs,oi=new Js(new x,1.4),ba=new G,Hi=({at:t},e)=>{const{x:i,z:s}=t();return Math.hypot(i-e.position.x,s-e.position.z)};function ht(t,e){const{x:i,z:s}=t.at(),o=Hi(t,e);return oi.center.set(i,e.position.y-1,s),o<t.near?o:o+(qi.intersectsSphere(oi)?0:1e3)}function Gi(t){t.updateMatrixWorld(),qi.setFromProjectionMatrix(ba.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse))}function ya(t,e,i=()=>!1){$i(),Gi(e);for(const s of new Set(ke.values()))s.parts[0].parent!==t||ht(s,e)<Ii&&s.parts[0].visible||s.parts.every(i)||(s.free=s.parts.map(bo),ue.push(s))}function $i(){Ae++;for(const t of[...ue])_t(t)}const ka=1500;function Sa(t){const e=new x(1/0),i=new eo;let s=0;return()=>{const o=performance.now();return e.distanceTo(t.position)<.03&&i.angleTo(t.quaternion)<.01||(e.copy(t.position),i.copy(t.quaternion),s=o),o-s>ka}}async function Ta(t,e,i,s,o){const r=Ae,a=Sa(e),n=async(l,c)=>{let u=!0;const h=()=>((r!==Ae||i()||Ut()>1||!c())&&(u=!1),u);try{await l(h)}catch(f){return console.error(f),!0}return u};for(const l=performance.now();performance.now()-l<1500;)await le();for(let l=!1;r===Ae&&!l;await le()){const c=a();if(i()||Ut())continue;Gi(e);const[u]=ue.filter(h=>c||Hi(h,e)<Ii).sort((h,f)=>ht(h,e)-ht(f,e));u?(u.parts[0].parent!==t||await n(h=>s(u.parts,h),()=>u.parts[0].parent===t))&&_t(u):c&&(l=await n(o,a)&&!ue.length)}}function Ma(t,e,i){return t>=e*.93?"keeps up":i>.7*1e3/t?"processor too slow":"graphics chip too slow"}const oe=document.createElement("output");oe.className="speed";oe.setAttribute("aria-hidden","true");class Ea{constructor(e){this.facts=e}times=[];work=[];next=0;bytes=0;scan=0;begin(){const{info:e}=this.facts().renderer;e.autoReset=!1,e.reset()}end(e,i,s,o){this.times.push(e),this.work.push([s,o]);let r=this.times.reduce((m,p)=>m+p,0);for(;r>2&&this.times.length>1;)r-=this.times.shift(),this.work.shift();if(i<this.next)return;this.next=i+500;const a=this.facts(),{calls:n,triangles:l}=a.renderer.info.render;this.scan--<=0&&(this.scan=6,this.bytes=Ra(a));const c=[...this.times].sort((m,p)=>p-m)[Math.floor(this.times.length/20)],u=this.times.length/r,h=m=>this.work.reduce((p,g)=>p+g[m],0)/this.work.length,f=h(0),d=h(1);oe.innerHTML=`<b>${Math.round(u)}</b> of ${a.goal} pictures a second, slowest ${Math.round(1/c)}
${a.tier}, ${a.size.x} x ${a.size.y}, ${Math.round(a.share*100)}%
game ${f.toFixed(1)} ms, drawing ${d.toFixed(1)} ms
${Ma(u,a.goal,f+d)}
${Math.round(l/1e3)}k triangles, ${n} draws
about ${Math.round((a.bytes+this.bytes)/1048576)} MB`,oe.isConnected||document.body.append(oe)}stop(){this.facts().renderer.info.autoReset=!0,this.times.length=this.work.length=this.next=this.scan=0,oe.remove()}}function Ra({renderer:t,scenes:e}){const i=new Set;let s=0;const o=a=>{const n=a&&("data"in a?a.data.array:a.array);n&&!i.has(n)&&(i.add(n),s+=n.byteLength)},r=a=>{const{source:n}=a;if(a.isRenderTargetTexture||a.isDepthTexture||i.has(n))return;i.add(n);const l=n.data;s+=(l?.data?.byteLength??(l?.width??0)*(l?.height??0)*4)*(a.generateMipmaps?4/3:1)};for(const a of e)a.traverse(n=>{const{geometry:l,material:c,instanceMatrix:u}=n;if(l){for(const h of Object.values(l.attributes))o(h);o(l.index),o(u??null);for(const h of[c].flat()){const f=t.properties.get(h).uniforms??{};for(const d of[...Object.values(h),...Object.values(f).map(m=>m?.value)])d?.isTexture&&r(d)}}});return s}const ri=new Map;function se(t,e,i){const s=ri.get(t)??new Set;s.has(e)!==i&&(i?s.add(e):s.delete(e),ri.set(t,s),globalThis.document?.body?.classList.toggle(`on-${t}`,s.size>0))}const za=["Follow the little light. It knows the way.","Stroke your pet now and then. It loves that.","Your pet gets one star every round.","Pets never get hurt for good. A worn-out pet only needs a rest.","A red collar shows that a pet is on your team.","Sometimes an attack opens a spell. Draw it well, and it hits harder.","A tired pet follows a Bond Beacon more easily.","The light at the camp heals your whole team.","Walk softly. Shy pets run away from a running one."],Fa=[[8,"Nova beats Comet. Comet beats Nebula. Nebula beats Void. Void beats Nova."],[8,"The faster pet acts first."],[8,"Gear makes spells come more often."],[8,"Pets that wait their turn also learn from a battle."],[12,"A signature move needs five stars. It is worth the wait."],[12,"Umbrapaw is quick: its signature move needs only four stars."]],_a=t=>[...za,...Fa.filter(([e])=>t>=e).map(([,e])=>e)];function La(){try{const{team:t}=JSON.parse(localStorage.getItem(Ca));return Math.max(1,...t.map(e=>e.level))}catch{return 1}}const Ca="pets-fighting/save",Oa=()=>{const t=_a(La());return t[Math.floor(Math.random()*t.length)]},Pa=2200,Aa=1300,Da=650,Ba=260,Wa=450,Ua={magic:"Lighting the stars",last:"Almost there"},Na=t=>{for(const[e,{share:i}]of t)if(i<1)return Ua[e]??"Waking the pets";return"Here we go!"},dt=()=>`${(performance.now()/1e3).toFixed(1)} s`,mt=[`code ${dt()}`];ie("Start",()=>mt.join(" · "));const De=t=>new Promise(e=>setTimeout(e,Math.max(0,t))),Ia=()=>{const t=document.querySelector(".studio .rays")?.getAnimations?.()[0]?.currentTime;return typeof t=="number"?t:performance.now()};async function ai(t){for(const e=performance.now()+t;;){const i=Math.min(t-Ia(),e-performance.now());if(i<=0)return;await De(Math.min(i,60))}}const ji=document.querySelector(".studio-logo").cloneNode(!0);for(const t of ji.querySelectorAll(".impact"))t.remove();const kn=()=>ji.outerHTML,qa=t=>"The pets could not be loaded. Check your connection.";function Ki(t,e,i=""){t.innerHTML=`${e} <button>Try again</button>${i}`,t.querySelector("button").addEventListener("click",()=>location.reload())}function Ha(t){const e=document.querySelector("#loader");e&&(e.dataset.stage="title",e.querySelector(".doing")?.remove(),Ki(e.querySelector(".tip"),t))}class Sn{box=document.querySelector("#loader");parts=new Map;studio;calm;skip=()=>{};since=1/0;failed=!1;constructor(){se("curtain",this.box,!0);const e=new Promise(s=>{this.skip=s}),i=()=>this.skip();addEventListener("pointerdown",i,{once:!0}),addEventListener("keydown",i,{once:!0}),this.calm=Promise.race([ai(Aa),e]),this.studio=Promise.race([ai(Pa),e])}expect(e,i){this.parts.set(e,{weight:i,share:0}),this.say()}say(){const e=this.box.querySelector(".doing span"),i=Na(this.parts);e&&e.textContent!==i&&(e.textContent=i)}progress(e,i){this.parts.get(e).share=i;const s=[...this.parts.values()],o=s.reduce((r,a)=>r+a.weight*a.share,0)/s.reduce((r,a)=>r+a.weight,0);this.box.style.setProperty("--full",o.toFixed(3)),this.say(),this.box.querySelector("[role=progressbar]").setAttribute("aria-valuenow",String(Math.round(o*100))),this.box.querySelectorAll(".marks path").forEach((r,a)=>r.classList.toggle("on",o>=(a+1)/4-.001))}async watch(e,i){const s=await i;return this.progress(e,1),s}show(e,i){if(this.failed)return;if(mt.push(`page ${dt()}`),se("curtain",this.box,!1),!Do.matches)for(const o of e)o.animate({opacity:[0,1]},{duration:320,delay:80,fill:"backwards"});if(i)return;this.box.querySelector(".tip").textContent=Oa(),this.box.dataset.stage="home";const s=this.box.querySelector(".doing");s&&this.box.querySelector(".tip").before(s),se("night",this.box,!0),this.box.dataset.ball="",this.since=performance.now()}async open(){this.since<1/0&&(await De(Da-(performance.now()-this.since)),this.box.dataset.stage="full",await De(Ba)),this.box.dataset.stage="gone",mt.push(`pets ${dt()}`),await De(Wa),this.remove()}fail(e){this.failed=!0,se("night",this.box,!1),se("curtain",this.box,!0),this.box.dataset.stage="title",this.box.querySelector(".doing")?.remove(),Ki(this.box.querySelector(".tip"),qa(),"<small></small>");const i=["models/solbark.glb","models/light/solbark.bin","sounds/solbark/bark-1.wav","denphi.webp","index.html"],s=o=>(o.body?.cancel(),o.status);Promise.all(i.map(o=>fetch("./"+o).then(s,()=>0))).then(o=>{this.box.querySelector(".tip small").textContent=`Code ${o.join(" ")}`})}remove(){this.box.remove();for(const e of["curtain","night"])se(e,this.box,!1)}}const Lt=document.querySelector("#view");zo(Lt);function Ga(){try{return new ws({canvas:Lt,antialias:!1,powerPreference:"high-performance"})}catch(t){throw Ha("This game needs 3D graphics, and your browser does not give any right now. It helps to close other pages."),t}}const w=Ga();w.debug.checkShaderErrors=!1;w.toneMapping=pi;const Vi=.86;w.toneMappingExposure=Vi;w.shadowMap.enabled=!0;ps(w);Xo(w);Fo(w.getContext());const F=new Q;new sr(F);const R=new to(30,1,.08,2400),T=k?new gr(w,We):new pr(w,We),_=new io;_.castShadow=!0;_.shadow.mapSize.setScalar(D.shadow);Object.assign(_.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:90});_.shadow.normalBias=.012;_.shadow.bias=-4e-4;_.shadow.radius=2.5;gs(_);F.add(_,_.target);k&&F.add(vs(R));let Xi=()=>{};const ni=new xs(w),Qi=new gi;let Z=null,pt=new Q;function Yi(t){const e=t.group.getObjectByName("sky"),i=new be(new oo(50,48,32),e.material.clone());return i.material.uniforms.uDisc.value=0,i.material.uniforms.uSun.value=We,new Q().add(i,new be(new ro(49,48).rotateX(-Math.PI/2).translate(0,-1.2,0),Qi))}let tt=null,ae=null;async function Ct(t){const e=Yi(t),i=new X(1,1);ae&&zt(ae.sky.children[0],w),ae={world:t,sky:e},await So(w,R,[{scene:e,target:i,pairs:e.children.map(s=>[s,s.material])}]),i.dispose()}function Zi(t,e=je.light){const i=ae?.world===t?ae.sky:Yi(t),s=pt,o=i.children[1];ae=null,Qi.color.setRGB(...e.floor);const r=ni.fromScene(i,.01,.1,100);ni._sourceTarget?.dispose(),o.removeFromParent(),o.geometry.dispose(),pt=i;for(const a of[...s.children])zt(a,w);return r}function Ji(t,e=je.light){const i=Z;Z=t,F.environment=Z.texture,F.environmentIntensity=e.around,i?.dispose()}const fe=t=>Ji(Zi(t));function li(t,e=!1){const{light:i}=je;M.world=t,F.add(t.group),Xi=bs(t.group),tr(t.group,t.kit.stone),_.color.setRGB(...i.color),_.intensity=i.strength,Eo.value=i.silk??0,T.breathe(i),e||fe(t)}function $a(){M.world.wide?.dispose(),Xi();for(const t of[M.world.group,pt])zt(t,w)}const es=B.clamp(devicePixelRatio,1.5,2),ja=Math.min(1,devicePixelRatio);let q=1,ne=es,ts=!1,J=0;function gt(t,e=!1){if(ts||=e,q=B.clamp(t,0,1),k)return N.set(B.lerp(N.least,1,q));const i=B.lerp(ja,es,q);i!==ne&&(ne=i,de())}let ci=390,Ge=780;function de(){innerWidth&&innerHeight&&(ci=innerWidth,Ge=innerHeight);const t=ci,e=Ge;J=0,k&&(ne=Math.min(devicePixelRatio,2,Math.sqrt(D.pixels[0]*1e6/(t*e)))),w.setPixelRatio(k?Math.min(devicePixelRatio,2):ne),w.setSize(t,e,!1),T.resize(t,e,ne),k&&T.zoom(N.share),R.aspect!==t/e&&(R.aspect=t/e,R.fov=t<e?44:30,R.updateProjectionMatrix())}async function Ka(){if(!(innerWidth&&innerHeight)){for(;!innerWidth||!innerHeight;)await le();de()}}const N=new Tr(t=>T.zoom(t));addEventListener("resize",de);de();_o(()=>{_.shadow.mapSize.setScalar(D.shadow),N.pace=Le(),de()});function is(t){if(k)return Co(D,Oo(D,t,Math.tan(R.fov*Math.PI/360),Ge*ne*N.share));const e=B.smoothstep(t,1.4,5);return 4*Math.round(B.lerp(48,20,e)*(.7+.3*q)/4)}const Va=t=>is(t*rs.by);function Xa(t){_.target.position.copy(t),_.position.copy(t).addScaledVector(We,40)}let Fe=0,it=0,_e=0,st=30;function ss(t){if(ts||document.visibilityState!=="visible"||t>.25)return;if(k)return N.see(t);if(Fe+=t,it++,Fe<1)return;const e=it/Fe;Fe=it=0,e<45?(_e<0&&(st=st>30?1/0:120),_e=0,q>0&&gt(q-.25)):q<1&&++_e>=st&&(gt(q+.25),_e=-3)}const vt=new Ea(()=>{const{x:t,y:e}=_.shadow.mapSize,{drawingBufferWidth:i,drawingBufferHeight:s}=w.getContext();return{renderer:w,scenes:[F,T.magic],tier:D.name,size:T.size,share:k?N.share:q,goal:k?N.pace:60,bytes:T.bytes+t*e*(k?3:8)+(M.world.wide?D.farShadow**2/2*(k?5:8)+D.groundSun**2*(k?1.4:5.4):0)+i*s*12}});Bo(t=>{t.speed||vt.stop()});let Be=null,xt=0,wt=0,ee=0;function Qa(t){try{Be?.leave()}catch(i){console.error(i)}finally{Be=null,as(),$i()}const e=t();return Be=e,e}function os(t){const e=Math.max(0,t);xt+=e,J=0,Be?.step(e,xt)}const rs=new ar,Qe=()=>{Z||fe(M.world),ys(R,_,k?ks(Ge):1);const t=yo(F),e=xa(F,Ya),{info:i}=w,s=i.autoReset,o=s?0:i.render.triangles;s&&i.reset(),i.autoReset=!1,T.render(F,R,xt),i.autoReset=s,rs.see(i.render.triangles-o,k?D.name:"large"),e(),t(),bt?.()},ot=new WeakSet;function Ya(t){return ki(w,t)?!0:(ot.has(t)||(ot.add(t),T.prepareLate(F,R,[t],()=>!0).catch(console.error).finally(()=>ot.delete(t))),!1)}let bt=null;function as(){T.dark=T.hole.power=T.wave.power=0}async function Ot(){return Qe(),zi(await wi(w))}const yt=new Set;let Pt=!1;function ns(){const t=w.getContext();for(let e=t.getError(),i=0;e&&e!==t.CONTEXT_LOST_WEBGL&&i<9;e=t.getError(),i++)yt.has(e)||yi(`graphics error ${e}`),yt.add(e),Pt||=e===t.OUT_OF_MEMORY}async function Za(){yi("one tier lower, for more light"),ee++;try{as(),w.toneMappingExposure=Vi,_.intensity=je.light.strength,Pt=!1,Po(),await _i(w,T,R),fe(M.world)}finally{ee--,J=0}}let kt=!0;const ls=[];async function Ja(){const t=await Ot().catch(e=>(console.error(e),{mean:0,bright:0}));if(w.getContext().isContextLost())throw new Error("The graphics are gone");return ls.push(t),t}async function en(){if(M.covered=!1,await Promise.race([new Promise(t=>{bt=t}),new Promise(t=>setTimeout(t,3e3))]),bt=null,await le(),await le(),!!kt){kt=!1;try{await Vo({look:Ja,full:()=>(ns(),Pt),lower:Za,tell:()=>M.tooDark()})}catch(t){console.error(t)}}}let ui=!1;async function tn(){const t=w.getContext(),e=new Uint8Array(4);let i=1/0;for(let s=0;s<8;s++){const o=performance.now();Qe(),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,e),i=Math.min(i,performance.now()-o),await le()}return i}let xe=null,$e=cs;function cs(){}function sn(){M.covered&&Z&&(xe=T.prepareLate(F,R,[M.world.group],void 0,Mt,t=>$e(t)).catch(console.error))}async function on(t){const{world:e}=M;Z||(await Ct(e).catch(console.error),!(!t()||M.world!==e)&&(fe(e),xe=T.prepareLate(F,R,[e.group],t,Mt,i=>$e(i)).catch(console.error)))}async function rn(t,e=!1,i=()=>!0){if(ee++,xe){const s=t,o=.3;$e=r=>s?.(o*r),await xe,xe=null,$e=cs,t=r=>s?.(o+(1-o)*r)}if(ya(F,R,s=>ki(w,s)),!Z){const{world:s}=M;await Ct(s).catch(console.error),i()&&M.world===s&&fe(s)}try{await T.prepare(F,R,t,e,Mt,i),!ui&&i()&&(ui=!0,await _i(w,T,R)&&!S.half&&fe(M.world),k&&Lo(await tn()))}catch(s){console.error(s)}finally{ee--,J=0}i()&&Ta(F,R,()=>M.covered||ee>0,(s,o)=>T.prepareLate(F,R,s,o),s=>T.prepareMagic(R,s))}function us(t){if(requestAnimationFrame(us),k&&!N.due(t))return;const e=(t-wt)/1e3;if(wt=t,ee||To())return;const i=performance.now();try{M.paused||os(Math.min(e,.05))}finally{if(J=M.paused?J+1:0,!M.covered&&!((k||M.quiet)&&J>3)){ss(e);const s=performance.now();It.speed&&vt.begin(),Qe(),It.speed&&vt.end(e,t,s-i,performance.now()-s),Mo()}}}async function an(){if(M.covered||ee)return"behind a curtain";const{mean:t,bright:e}=await Ot();return`${t.toFixed(0)} of 255, brightest ${e}, exposure ${w.toneMappingExposure}, night ${T.dark.toFixed(2)}, sun ${_.intensity}, sky ${F.environmentIntensity}, checked ${ls.map(i=>i.mean.toFixed(0)).join(" ")||"never"}`}ie("Tier",()=>{const{shadow:t,pixels:e}=D;return`${D.name}${k?` ${e[0]}`:""}, picture ${T.size.x} x ${T.size.y}, shadow ${t}`});ie("Chip",()=>{const t=w.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");return String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER))});ie("Pictures",()=>`${S.slim&&k?"11 bits":S.half?"half float":"8 bits"}, ${w.shadowMap.type===so?"soft shadows":"hard shadows"}, simpler: ${S.simpler.join(", ")||"nothing"}`);ie("Light",an);ie("Shaders",()=>{const t=w.getContext(),e=w.info.programs??[],i=e.filter(s=>s.isReady()&&!t.getProgramParameter(s.program,t.LINK_STATUS));return`${e.length}, broken ${i.length} ${i.map(s=>s.name).join(" ")}`});ie("Errors",()=>(ns(),[...yt].join(" ")||"none"));function nn(){wt=performance.now(),ko(()=>M.covered&&!M.guest()),requestAnimationFrame(us)}const M={canvas:Lt,renderer:w,scene:F,camera:R,post:T,sun:_,readySky:Ct,enter:li,clear:$a,setQuality:gt,resize:de,keepUp:ss,pace:N,layersAt:is,othersAt:Va,lightAround:Xa,bakeSky:Zi,relight:Ji,setMode:Qa,step:os,draw:Qe,start:nn,prepare:rn,prepareGround:sn,prepareLand:on,uncover:en,sized:Ka,glance:Ot,lookAgain:()=>{kt=!0},tooDark:()=>{},get world(){return tt||li(Wo(),!0),tt},set world(t){tt=t},guest:()=>!1,paused:!1,quiet:!1,covered:!1};export{Li as B,Sn as L,hr as O,xn as a,se as b,Zo as c,kn as d,pn as e,zt as f,yn as g,sr as h,S as i,Ci as j,gn as l,wn as m,tr as o,vn as p,M as s,Oa as t,bn as w};
