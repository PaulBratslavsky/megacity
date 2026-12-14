var e=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],t=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],n=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],r=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],i=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],a=e=>n(e,1/(Math.hypot(...e)||1));function o(){let e=new Float32Array(16);return e[0]=e[5]=e[10]=e[15]=1,e}function s(e,t){let n=new Float32Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++){let a=0;for(let n=0;n<4;n++)a+=e[n*4+i]*t[r*4+n];n[r*4+i]=a}return n}function c(e,t,n,r){let i=1/Math.tan(e/2),a=1/(n-r),o=new Float32Array(16);return o[0]=i/t,o[5]=i,o[10]=(r+n)*a,o[11]=-1,o[14]=2*r*n*a,o}function l(t,n,s){let c=a(e(t,n)),l=a(i(s,c)),u=i(c,l),d=o();return d[0]=l[0],d[4]=l[1],d[8]=l[2],d[1]=u[0],d[5]=u[1],d[9]=u[2],d[2]=c[0],d[6]=c[1],d[10]=c[2],d[12]=-r(l,t),d[13]=-r(u,t),d[14]=-r(c,t),d}function u(e=[0,0,0],t=[0,0,0,1],n=[1,1,1]){let[r,i,a,s]=t,c=o();return c[0]=(1-2*(i*i+a*a))*n[0],c[1]=2*(r*i+s*a)*n[0],c[2]=2*(r*a-s*i)*n[0],c[4]=2*(r*i-s*a)*n[1],c[5]=(1-2*(r*r+a*a))*n[1],c[6]=2*(i*a+s*r)*n[1],c[8]=2*(r*a+s*i)*n[2],c[9]=2*(i*a-s*r)*n[2],c[10]=(1-2*(r*r+i*i))*n[2],c[12]=e[0],c[13]=e[1],c[14]=e[2],c}var d=(e,t)=>[e[0]*t[0]+e[4]*t[1]+e[8]*t[2]+e[12],e[1]*t[0]+e[5]*t[1]+e[9]*t[2]+e[13],e[2]*t[0]+e[6]*t[1]+e[10]*t[2]+e[14]];function f(e){let t=new DataView(e);if(e.byteLength<20||t.getUint32(0,!0)!==0x46546c67)throw Error(`not a .glb file`);let n=null,r=null;for(let i=12;i+8<=e.byteLength;){let a=t.getUint32(i,!0),o=t.getUint32(i+4,!0),s=new Uint8Array(e,i+8,a);o===0x4e4f534a?n=JSON.parse(new TextDecoder().decode(s)):o===5130562&&(r=s),i+=8+a}if(!n||!r)throw Error(`the .glb has no JSON or no binary chunk`);return{json:n,bin:r}}var p={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};function m(e,{json:t,bin:n}){let r=new Map,i=(i,a)=>{let o=`${a}:${i}`,s=r.get(o);if(!s){let c=t.bufferViews[i];s=e.createBuffer(),e.bindBuffer(a,s),e.bufferData(a,n.subarray(c.byteOffset??0,(c.byteOffset??0)+c.byteLength),e.STATIC_DRAW),r.set(o,s)}return s},a=[],c=[1/0,1/0,1/0],l=[-1/0,-1/0,-1/0],f=(n,r)=>{let o=t.nodes[n],m=s(r,o.matrix?new Float32Array(o.matrix):u(o.translation,o.rotation,o.scale)),h=o.mesh===void 0?null:t.meshes[o.mesh];for(let n of h?.primitives??[]){if((n.mode??4)!==4||n.attributes.POSITION===void 0)continue;let r=e.createVertexArray();e.bindVertexArray(r);let o=(n,r)=>{let a=t.accessors[r],o=t.bufferViews[a.bufferView];e.bindBuffer(e.ARRAY_BUFFER,i(a.bufferView,e.ARRAY_BUFFER)),e.enableVertexAttribArray(n),e.vertexAttribPointer(n,p[a.type],a.componentType,!!a.normalized,o.byteStride??0,a.byteOffset??0)};o(0,n.attributes.POSITION);let s=n.attributes.COLOR_0!==void 0;s&&o(1,n.attributes.COLOR_0);let u=t.accessors[n.attributes.POSITION],f=u.count,h=null,g=0;if(n.indices!==void 0){let r=t.accessors[n.indices];e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,i(r.bufferView,e.ELEMENT_ARRAY_BUFFER)),f=r.count,h=r.componentType,g=r.byteOffset??0}e.bindVertexArray(null);let _=t.materials?.[n.material]?.pbrMetallicRoughness?.baseColorFactor??[1,1,1,1];if(a.push({vao:r,count:f,indexType:h,offset:g,model:m,base:_,hasColor:s}),u.min&&u.max)for(let e of[u.min[0],u.max[0]])for(let t of[u.min[1],u.max[1]])for(let n of[u.min[2],u.max[2]]){let r=d(m,[e,t,n]);c=[Math.min(c[0],r[0]),Math.min(c[1],r[1]),Math.min(c[2],r[2])],l=[Math.max(l[0],r[0]),Math.max(l[1],r[1]),Math.max(l[2],r[2])]}}for(let e of o.children??[])f(e,m)},m=t.scenes?.[t.scene??0];for(let e of m?.nodes??t.nodes.map((e,t)=>t))f(e,o());if(!a.length||!isFinite(c[0]))throw Error(`the model has no triangles`);return{draws:a,min:c,max:l}}var h=`
uniform vec3 uLampPos, uLampColor, uEye, uSpotDir;
uniform float uLampPower, uConeOuter, uConeInner;
// one warm spot lamp aimed at the piece, falling off with distance; a little of its light comes back up off the floor
vec3 lamp(vec3 albedo, vec3 n, vec3 p, float shine) {
  vec3 L = uLampPos - p;
  float d2 = dot(L, L);
  L *= inversesqrt(d2);
  float cone = smoothstep(uConeOuter, uConeInner, dot(-L, uSpotDir));
  float att = cone * uLampPower / d2;
  float ndl = max(dot(n, L), 0.0);
  vec3 H = normalize(L + normalize(uEye - p));
  float spec = shine * pow(max(dot(n, H), 0.0), 24.0) * ndl;
  vec3 bounce = albedo * 0.06 * (0.5 - 0.5 * n.y);
  return uLampColor * att * (albedo * ndl + spec + bounce);
}
uniform float uExposure;
uniform vec3 uBg;
vec3 tone(vec3 c) { return pow(1.0 - exp(-c * uExposure), vec3(1.0 / 2.2)); }
`,g=`#version 300 es
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec4 aColor;
uniform mat4 uModel, uViewProj;
out vec3 vWorld;
out vec4 vColor;
void main() {
  vec4 w = uModel * vec4(aPos, 1.0);
  vWorld = w.xyz;
  vColor = aColor;
  gl_Position = uViewProj * w;
}`,_=`#version 300 es
precision highp float;
in vec3 vWorld;
in vec4 vColor;
uniform vec4 uBase;
${h}
out vec4 frag;
void main() {
  vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
  frag = vec4(tone(lamp(vColor.rgb * uBase.rgb, n, vWorld, 0.035)), 1.0);
}`,v=`#version 300 es
layout(location = 0) in vec2 aXZ;
uniform float uY, uSize;
uniform vec3 uCentre;
uniform mat4 uViewProj;
out vec3 vWorld;
void main() {
  vWorld = vec3(uCentre.x + aXZ.x * uSize, uY, uCentre.z + aXZ.y * uSize);
  gl_Position = uViewProj * vec4(vWorld, 1.0);
}`,y=`#version 300 es
precision highp float;
in vec3 vWorld;
uniform vec3 uCentre;
uniform float uFade;
${h}
out vec4 frag;
float grid(vec2 p, float spacing, float px) {
  vec2 g = p / spacing, w = fwidth(g);
  vec2 a = abs(fract(g - 0.5) - 0.5) / max(w, vec2(1e-6));
  float line = 1.0 - smoothstep(px - 0.5, px + 0.5, min(a.x, a.y));
  return line * (1.0 - smoothstep(0.12, 0.35, max(w.x, w.y)));   // lines a few pixels apart blend away
}
void main() {
  float l = max(grid(vWorld.xz, 1.0, 0.7) * 0.5, grid(vWorld.xz, 10.0, 1.0));
  vec3 albedo = mix(vec3(0.012), vec3(0.05), l);
  vec3 c = 1.0 - (1.0 - tone(lamp(albedo, vec3(0.0, 1.0, 0.0), vWorld, 0.0))) * (1.0 - uBg);   // unlit floor is the background
  float far = smoothstep(uFade * 0.35, uFade, length(vWorld.xz - uCentre.xz));
  frag = vec4(mix(c, uBg, far), 1.0);
}`;function b(e,t,n){let r=e.createProgram();for(let[i,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(i);if(e.shaderSource(t,a),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(t)??`shader error`);e.attachShader(r,t)}if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r)??`link error`);return{p:r,u:new Proxy({},{get:(t,n)=>n in t?t[n]:t[n]=e.getUniformLocation(r,n)})}}var x=[.02,.02,.02],ee=[1,.78,.56],S=35*Math.PI/180,C=38*Math.PI/180,w=24*Math.PI/180,T=e=>e<10?e.toFixed(1):Math.round(e).toString();async function E(o){let u=o.querySelector(`canvas`),d=o.querySelector(`.status`),p=o.querySelector(`.scale`);try{let d=u.getContext(`webgl2`,{antialias:!0});if(!d)throw Error(`this browser has no WebGL2`);let h=await fetch(o.dataset.model);if(!h.ok)throw Error(`the model answered ${h.status}`);let{draws:E,min:D,max:O}=m(d,f(await h.arrayBuffer())),k=b(d,g,_),A=b(d,v,y),j=d.createVertexArray();d.bindVertexArray(j),d.bindBuffer(d.ARRAY_BUFFER,d.createBuffer()),d.bufferData(d.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),d.STATIC_DRAW),d.enableVertexAttribArray(0),d.vertexAttribPointer(0,2,d.FLOAT,!1,0,0),d.bindVertexArray(null);let M=n(t(D,O),.5),N=e(O,D),P=Math.max(Math.hypot(...N)/2,.25),F=D[1]-P*1e-4,I=Math.max(P*14,40);p&&(p.textContent=`${T(N[0])} × ${T(N[2])} × ${T(N[1])} m · 1 m grid, 10 m lines`);let L={az:C,el:w,dist:1,target:M},R=1,z=.9,B=.95,V=()=>{let e=[Math.cos(L.el)*Math.sin(L.az),Math.sin(L.el),Math.cos(L.el)*Math.cos(L.az)],t=a(i([0,1,0],e));return{back:e,right:t,up:i(e,t)}},H=()=>u.width/Math.max(u.height,1),U=(e,r)=>{let{right:i,up:a}=V();return t(e,t(n(i,-.35*r),n(a,.45*r)))},W=()=>{L.az=C,L.el=w,L.target=M;let{back:i,right:a,up:o}=V(),s=Math.tan(S/2)*.92,c=s*H(),l=0;for(let t of[D[0],O[0]])for(let n of[D[1],O[1]])for(let u of[D[2],O[2]]){let d=e([t,n,u],M),f=-r(d,i);l=Math.max(l,f+Math.abs(r(d,a))/c,f+Math.abs(r(d,o))/s)}L.dist=l;let u=t(M,n(i,l)),d=e(U(u,l),M);R=r(d,d);let f=Math.sqrt(R);z=Math.cos(Math.atan(P*1.5/f)),B=Math.cos(Math.atan(P*.8/f)),K()},G=!1,K=()=>{G||(G=!0,requestAnimationFrame(te))},te=()=>{G=!1;let r=Math.min(window.devicePixelRatio||1,2),i=Math.round(u.clientWidth*r),o=Math.round(u.clientHeight*r);(u.width!==i||u.height!==o)&&(u.width=i,u.height=o),d.viewport(0,0,i,o),d.clearColor(x[0],x[1],x[2],1),d.clear(d.COLOR_BUFFER_BIT|d.DEPTH_BUFFER_BIT),d.enable(d.DEPTH_TEST);let{back:f}=V(),p=t(L.target,n(f,L.dist)),m=Math.max(L.dist*.01,P*.002),h=L.dist+I*2,g=s(c(S,H(),m,h),l(p,L.target,[0,1,0])),_=U(p,L.dist),v=t=>{d.uniformMatrix4fv(t.uViewProj,!1,g),d.uniform3fv(t.uLampPos,_),d.uniform3fv(t.uSpotDir,a(e(L.target,_))),d.uniform1f(t.uConeOuter,z),d.uniform1f(t.uConeInner,B),d.uniform3fv(t.uLampColor,ee),d.uniform3fv(t.uEye,p),d.uniform1f(t.uLampPower,R),d.uniform1f(t.uExposure,1.6),d.uniform3fv(t.uBg,x)};d.useProgram(k.p),v(k.u);for(let e of E)d.uniformMatrix4fv(k.u.uModel,!1,e.model),d.uniform4fv(k.u.uBase,e.base),d.bindVertexArray(e.vao),e.hasColor||d.vertexAttrib4f(1,1,1,1,1),e.indexType===null?d.drawArrays(d.TRIANGLES,0,e.count):d.drawElements(d.TRIANGLES,e.count,e.indexType,e.offset);d.useProgram(A.p),v(A.u),d.uniform1f(A.u.uY,F),d.uniform1f(A.u.uSize,I),d.uniform1f(A.u.uFade,I),d.uniform3fv(A.u.uCentre,M),d.bindVertexArray(j),d.drawArrays(d.TRIANGLE_STRIP,0,4),d.bindVertexArray(null)},q=(e,t)=>{L.az-=e*.008,L.el=Math.min(Math.max(L.el+t*.008,.02),1.53),K()},J=e=>{L.dist=Math.min(Math.max(L.dist*e,P*.05),P*30),K()},Y=(e,r)=>{let{right:i,up:a}=V(),o=2*L.dist*Math.tan(S/2)/Math.max(u.clientHeight,1);L.target=t(L.target,t(n(i,-e*o),n(a,r*o))),K()},X=new Map,Z=!1,Q=0;u.addEventListener(`pointerdown`,e=>{u.setPointerCapture(e.pointerId),X.set(e.pointerId,{x:e.clientX,y:e.clientY}),Z=e.button===1||e.button===2||e.shiftKey||e.ctrlKey||e.metaKey,e.pointerType===`touch`&&X.size===1&&(e.timeStamp-Q<300&&W(),Q=e.timeStamp)}),u.addEventListener(`pointermove`,e=>{let t=X.get(e.pointerId);if(t){if(X.size===1){let n=e.clientX-t.x,r=e.clientY-t.y;Z?Y(n,r):q(n,r)}else if(X.size===2){let[n,r]=[...X.values()],i=n===t?r:n,a=Math.hypot(t.x-i.x,t.y-i.y),o=Math.hypot(e.clientX-i.x,e.clientY-i.y);a>0&&o>0&&J(a/o),Y((e.clientX-t.x)/2,(e.clientY-t.y)/2)}t.x=e.clientX,t.y=e.clientY}});let $=e=>X.delete(e.pointerId);u.addEventListener(`pointerup`,$),u.addEventListener(`pointercancel`,$),u.addEventListener(`contextmenu`,e=>e.preventDefault()),u.addEventListener(`dblclick`,W),u.addEventListener(`wheel`,e=>{e.preventDefault(),J(Math.exp(e.deltaY*(e.deltaMode===1?.04:.0012)))},{passive:!1}),u.addEventListener(`keydown`,e=>{let t={ArrowLeft:()=>q(-12,0),ArrowRight:()=>q(12,0),ArrowUp:()=>q(0,-12),ArrowDown:()=>q(0,12),"+":()=>J(.9),"=":()=>J(.9),"-":()=>J(1/.9),0:W,Home:W};t[e.key]&&(e.preventDefault(),t[e.key]())}),new ResizeObserver(K).observe(u),W(),o.classList.add(`ready`)}catch(e){o.classList.add(`failed`),d&&(d.textContent=`No 3D view: ${e.message}`)}}for(let e of document.querySelectorAll(`.piece-viewer`))E(e);