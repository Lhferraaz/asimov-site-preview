(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,73788,86673,e=>{"use strict";var t=e.i(43476),o=e.i(71645);let i=`#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,r=`#version 300 es
precision highp float;
uniform sampler2D uSym;
uniform vec2 uRes;
uniform float uTime;
uniform float uProgress;
uniform vec2 uPointer;
uniform vec2 uCenter;      // vanishing point offset, in height units
uniform vec4 uMask;        // text area to keep calm: center xy, radius zw (height units)
uniform float uMaskStrength;
uniform float uGain;
uniform float uCopy;        // headline opacity: the calm zone fades with it
out vec4 outColor;

const int N = 15;
const float K = 0.06;          // screen radius of a layer at depth 1
const float TAU = 6.28318530718;
const vec3 BLUE = vec3(0.0, 0.498, 1.0);
const vec3 DEEP = vec3(0.02, 0.027, 0.059);
const vec3 NAVY = vec3(0.059, 0.078, 0.172);

float hash(float n) { return fract(sin(n * 91.3458) * 47453.5453); }
vec2 rot(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }

vec2 symAt(vec2 p, float scale, float bias) {
  vec2 t = p * scale * 0.4 + 0.5;
  if (t.x < 0.0 || t.y < 0.0 || t.x > 1.0 || t.y > 1.0) return vec2(0.0);
  return texture(uSym, t, bias).rg; // r = outline, g = body
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec2 c = uv - uCenter - uPointer * 0.035;
  float r = length(c);

  vec3 ground = mix(NAVY * 1.15, DEEP, smoothstep(0.0, 0.85, r));
  vec3 col = vec3(0.0);

  // clean tunnel: thin procedural rings, the triangle on every third ring, all aligned with one slow twist
  float px = 1.0 / uRes.y;                 // one device pixel, in height units
  float offset = uTime * 0.08 + uProgress * 6.0;
  vec3 acc = vec3(0.0);
  for (int i = 0; i < N; i++) {
    float fi = float(i);
    float z = 1.0 - fract((fi + offset) / float(N));
    z = max(z, 0.0005);
    float vis = smoothstep(1.0, 0.55, z) * smoothstep(0.015, 0.12, z);
    if (vis < 0.002) continue;
    float layerId = floor((fi + offset) / float(N)) * float(N) + fi;
    float radius = K / z;
    float nearness = smoothstep(0.35, 0.03, z);
    vec3 lineCol = mix(vec3(0.16, 0.5, 1.0), vec3(0.85, 0.93, 1.0), nearness);

    // the ring: one crisp line, a touch wider and softer as it nears the camera
    float w = mix(1.1, 3.5, nearness) * px;
    float d = abs(r - radius);
    float ring = smoothstep(w, 0.0, d) + 0.18 * exp(-d / (w * 7.0));
    acc += lineCol * ring * 1.35 * vis;

    // the triangle, only on every third ring, inside it and aligned with the others
    if (mod(layerId, 3.0) < 0.5) {
      vec2 p = rot(c, layerId * 0.035);
      float scale = z / K;
      float blur = mix(-1.0, 2.0, smoothstep(0.1, 0.02, z));
      float body = symAt(p, scale, blur).g * (1.0 - smoothstep(0.84, 0.88, length(p) * scale));
      acc += lineCol * body * 0.75 * vis;
    }
  }
  // keep the center deep and dark behind the headline; once the copy leaves, the depth lights up
  acc *= mix(1.0, 0.2 + 0.8 * smoothstep(0.04, 0.42, r), uCopy);
  // light at the end of the tunnel, so the far distance never reads as empty
  acc += BLUE * 0.4 * exp(-r * r / 0.006) * (1.0 - 0.75 * uCopy);
  // without the copy the middle carries no calm zone: hold it a little darker so the rings stay lines, not glare
  acc *= mix(0.72, 1.0, uCopy);
  col += acc * 0.85;

  // radial light streaks
  float a = atan(c.y, c.x) / TAU + 0.5;
  float cells = 56.0;
  float id = floor(a * cells);
  float h = hash(id + 11.0);
  if (h > 0.72) {
    float fa = fract(a * cells);
    float w = 0.04 + 0.05 * hash(id + 2.0);
    float line = smoothstep(0.5 - w, 0.5, fa) * smoothstep(0.5 + w, 0.5, fa);
    float speed = 0.35 + 0.6 * hash(id + 5.0);
    float along = fract(log(r + 0.001) * 0.85 - uTime * speed * 0.35 - uProgress * 2.5 + h * 7.0);
    float seg = smoothstep(0.0, 0.04, along) * (1.0 - smoothstep(0.06, 0.4, along));
    float edge = smoothstep(0.12, 0.85, r);
    vec3 sc = mix(BLUE, vec3(0.8, 0.9, 1.0), hash(id + 9.0) * 0.7);
    col += sc * line * seg * edge * 0.3;
  }


  // calm the light where the copy sits, so the text always reads
  float e = length((uv - uMask.xy) / max(uMask.zw, vec2(0.001)));
  float calm = 1.0 - uMaskStrength * uCopy * (1.0 - smoothstep(0.55, 1.15, e));
  col = ground + col * uGain * calm;

  // vignette
  col *= 1.0 - 0.45 * smoothstep(0.45, 1.25, r);

  // soft shoulder: bright overlaps roll off instead of clipping to flat white
  float peak = max(col.r, max(col.g, col.b));
  col *= 1.0 / (1.0 + max(peak - 0.85, 0.0) * 1.6); // by brightness, so the blue keeps its hue

  // the symbol at the vanishing point: small while the copy is up, then the camera flies into it
  float fly = smoothstep(0.08, 0.9, uProgress);
  float logoR = mix(0.085, 0.75, fly * fly);
  vec2 lp = rot(c, -uProgress * 0.6);
  vec2 lg = symAt(lp, 1.0 / logoR, -0.5);
  float glow = symAt(lp, 1.0 / logoR, 3.5).g;
  float logoA = mix(0.28, 1.0, 1.0 - uCopy);
  col += BLUE * glow * 0.55 * logoA;                      // blue halo around the white mark
  col = mix(col, vec3(1.0), clamp(lg.g, 0.0, 1.0) * logoA * 0.96); // the mark itself, white

  outColor = vec4(col, 1.0);
}
`,a=["M544.24,715l-28.87,50l336.58,0c0,0,57.83,0.19,28.86-50S712.53,423.52,712.53,423.52l-28.86,49.99L811.54,695c0,0,11.83,20-11.57,20C776.56,715,544.24,715,544.24,715z","M488.85,715l-28.87,50l-208.25,0h-23.12c0,0-58.27,0.08-29.35-50s311.91-540.24,311.91-540.24s28.77-50.15,57.73,0c28.95,50.15,28.95,50.15,28.95,50.15l86.97,150.65l-28.86,49.99L551.85,245.2c0,0-11.47-20.16-23.12,0c-11.64,20.17-82.65,143.15-82.65,143.15L269.04,695c0,0-11.52,20,11.57,20c23.08,0,23.08,0,23.08,0H488.85z"],n=e=>Math.min(1,Math.max(0,e)),l=(e,t,o)=>{let i=n((o-e)/(t-e));return i*i*(3-2*i)};function s(e){let t=n(e);return{progress:t,headlineOpacity:1-l(.15,.4,t),whiteout:l(.55,1,t)}}e.s(["f",0,s],86673);var c=e.i(42295);function f(e,t,o){let i=e.createShader(t);if(e.shaderSource(i,o),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(i)??"shader");return i}e.s(["f",0,function({progressRef:e,onUnsupported:n,maskRef:l,centerX:h=0,gain:u=1,maskStrength:d=.85}){let m=(0,o.useRef)(null);return(0,o.useEffect)(()=>{let t,o=m.current,g=(0,c.R)()||(0,c.d)(),p=o.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!p)return void n();try{if(t=p.createProgram(),p.attachShader(t,f(p,p.VERTEX_SHADER,i)),p.attachShader(t,f(p,p.FRAGMENT_SHADER,r)),p.linkProgram(t),!p.getProgramParameter(t,p.LINK_STATUS))throw Error("link")}catch(e){console.error(e),n();return}p.useProgram(t);let v=p.createBuffer();p.bindBuffer(p.ARRAY_BUFFER,v),p.bufferData(p.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),p.STATIC_DRAW);let y=p.getAttribLocation(t,"aPos");p.enableVertexAttribArray(y),p.vertexAttribPointer(y,2,p.FLOAT,!1,0,0);let E=p.createTexture();p.bindTexture(p.TEXTURE_2D,E),p.texImage2D(p.TEXTURE_2D,0,p.RGBA,p.RGBA,p.UNSIGNED_BYTE,function(e=1024){let t=document.createElement("canvas");t.width=t.height=e;let o=t.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,e,e);let i=.8*e/1080;o.translate(.1*e,.9*e),o.scale(i,-i);let r=[...a.map(e=>new Path2D(e)),new Path2D("M540,0C241.77,0,0,241.77,0,540s241.77,540,540,540s540-241.77,540-540S838.23,0,540,0z M540,1030c-270.62,0-490-219.38-490-490S269.38,50,540,50s490,219.38,490,490S810.62,1030,540,1030z")];return o.globalCompositeOperation="lighter",o.fillStyle="rgb(0,255,0)",r.forEach((e,t)=>o.fill(e,t===r.length-1?"evenodd":"nonzero")),o.strokeStyle="rgb(255,0,0)",o.lineWidth=7,o.lineJoin="round",r.forEach(e=>o.stroke(e)),t}(2048)),p.generateMipmap(p.TEXTURE_2D),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MIN_FILTER,p.LINEAR_MIPMAP_LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MAG_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_S,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_T,p.CLAMP_TO_EDGE);let x=p.getExtension("EXT_texture_filter_anisotropic");x&&p.texParameterf(p.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,p.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));let T=p.getUniformLocation(t,"uCenter"),w=p.getUniformLocation(t,"uMask"),R=p.getUniformLocation(t,"uCopy");p.uniform1f(p.getUniformLocation(t,"uGain"),u),p.uniform1f(p.getUniformLocation(t,"uMaskStrength"),d);let A=p.getUniformLocation(t,"uRes"),_=p.getUniformLocation(t,"uTime"),P=p.getUniformLocation(t,"uProgress"),b=p.getUniformLocation(t,"uPointer");p.uniform1i(p.getUniformLocation(t,"uSym"),0);let U={x:0,y:0,tx:0,ty:0},S=e=>{U.tx=(e.clientX/window.innerWidth-.5)*2,U.ty=-(2*(e.clientY/window.innerHeight-.5))},L=!0,C=new IntersectionObserver(([e])=>L=e.isIntersecting);C.observe(o);let M=0,N=3,k=performance.now(),X=t=>{if(M=requestAnimationFrame(X),!L||"visible"!==document.visibilityState||g&&N--<=0)return;let i=s(e?.current??0);i.whiteout>=1||((()=>{let e=Math.min(window.devicePixelRatio||1,window.innerWidth<768?1.5:2),t=Math.round(o.clientWidth*e),i=Math.round(o.clientHeight*e);(o.width!==t||o.height!==i)&&(o.width=t,o.height=i),p.viewport(0,0,t,i),p.uniform2f(A,t,i);let r=o.clientWidth,a=o.clientHeight||1;p.uniform2f(T,h*r/a,0);let n=o.getBoundingClientRect(),s=l?.current?.getBoundingClientRect();if(s&&s.width){let e=(s.left+s.width/2-n.left-r/2)/a,t=-(s.top+s.height/2-n.top-a/2)/a;p.uniform4f(w,e,t,s.width/2/a+.04,s.height/2/a+.05)}else p.uniform4f(w,0,0,.001,.001)})(),U.x+=(U.tx-U.x)*.05,U.y+=(U.ty-U.y)*.05,p.uniform1f(_,g?4:(t-k)/1e3),p.uniform1f(P,i.progress),p.uniform1f(R,i.headlineOpacity),p.uniform2f(b,U.x,U.y),p.drawArrays(p.TRIANGLES,0,3))};g||window.addEventListener("pointermove",S),M=requestAnimationFrame(X);let z=()=>N=2;window.addEventListener("resize",z),document.fonts?.ready.then(z);let I=new ResizeObserver(z);return l?.current&&I.observe(l.current),()=>{cancelAnimationFrame(M),C.disconnect(),window.removeEventListener("pointermove",S),window.removeEventListener("resize",z),I.disconnect(),p.deleteTexture(E),p.deleteBuffer(v),p.deleteProgram(t)}},[n,e,l,h,u,d]),(0,t.jsx)("canvas",{ref:m,"aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%"}})}],73788)},85154,e=>{e.v({actions:"gp0rpq_actions",copy:"gp0rpq_copy",header:"gp0rpq_header",inner:"gp0rpq_inner",intro:"gp0rpq_intro",meta:"gp0rpq_meta",ring:"gp0rpq_ring",rings:"gp0rpq_rings",title:"gp0rpq_title"})},95696,e=>{"use strict";var t=e.i(43476),o=e.i(71645),i=e.i(56475),r=e.i(76525),a=e.i(47659),n=e.i(73788),l=e.i(85154);e.s(["PageHeader",0,function({trail:e,title:s,intro:c,cta:f=!0,children:h}){let u=(0,o.useRef)(null),[d,m]=(0,o.useState)(!0),g=(0,o.useCallback)(()=>m(!1),[]);return(0,t.jsxs)("header",{className:l.default.header,"data-grain":!0,children:[d?(0,t.jsx)(n.f,{onUnsupported:g,maskRef:u,centerX:.3,gain:.8,maskStrength:.92}):(0,t.jsx)("div",{className:l.default.rings,"aria-hidden":"true",children:[0,1,2,3].map(e=>(0,t.jsx)(a.f,{size:200,className:l.default.ring},e))}),(0,t.jsx)("div",{className:l.default.inner,children:(0,t.jsxs)("div",{ref:u,className:l.default.copy,children:[(0,t.jsx)("h1",{className:l.default.title,children:s}),c?(0,t.jsx)("p",{className:l.default.intro,children:c}):null,f?(0,t.jsx)("div",{className:l.default.actions,children:(0,t.jsx)(r.K,{href:i.f.cta.href,children:i.f.cta.label})}):null,h]})}),(0,t.jsxs)("div",{className:l.default.meta,children:[(0,t.jsxs)("span",{children:["Asimov Jr. / ",e]}),(0,t.jsx)("span",{children:"Itajubá, MG"})]})]})}])}]);