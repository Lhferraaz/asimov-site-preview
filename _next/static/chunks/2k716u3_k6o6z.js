(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,81160,e=>{e.v({axis:"GHp6vW_axis",bar:"GHp6vW_bar",chart:"GHp6vW_chart",charts:"GHp6vW_charts",figures:"GHp6vW_figures",fill:"GHp6vW_fill",grid:"GHp6vW_grid",hit:"GHp6vW_hit",panel:"GHp6vW_panel",readout:"GHp6vW_readout",tick:"GHp6vW_tick",val:"GHp6vW_val",year:"GHp6vW_year",yearTick:"GHp6vW_yearTick",years:"GHp6vW_years"})},22316,e=>{"use strict";var t=e.i(43476),r=e.i(71645);let a=[{ano:2019,membros:6,projetos:1},{ano:2020,membros:12,projetos:15},{ano:2021,membros:28,projetos:46},{ano:2022,membros:23,projetos:80},{ano:2023,membros:27,projetos:100,projetosMais:!0},{ano:2024,membros:30,projetos:140,projetosMais:!0},{ano:2025,membros:48,projetos:160,projetosMais:!0}];var i=e.i(42295),o=e.i(73195),n=e.i(2085);function s({title:e,lead:r,aside:a,tone:i="light",as:l="h2",id:c}){return(0,t.jsxs)("div",{className:n.default.head,"data-tone":i,children:[(0,t.jsx)(o.Reveal,{children:(0,t.jsx)(l,{id:c,className:n.default.title,children:e})}),r||a?(0,t.jsxs)(o.Reveal,{className:n.default.side,delay:120,children:[r?(0,t.jsx)("p",{className:n.default.lead,children:r}):null,a]}):null]})}var l=e.i(84654),c=e.i(81160);let d=a.length-1;function h(e){let[t,a]=(0,r.useState)(e),o=(0,r.useRef)(e);return(0,r.useEffect)(()=>{let t=(0,i.d)()||(0,i.R)()?0:450,r=performance.now(),n=o.current,s=0,l=i=>{let c=t?Math.min(1,(i-r)/t):1;a(Math.round(n+(e-n)*(1-Math.pow(1-c,3)))),c<1?s=requestAnimationFrame(l):o.current=e};return s=requestAnimationFrame(l),()=>cancelAnimationFrame(s)},[e]),t}function u({titulo:e,valor:r,max:i,ticks:o,sel:n,onPick:s,formata:l}){let d=464/a.length,h=Math.min(36,.56*d),f=e=>226-e/i*196;return(0,t.jsxs)("figure",{className:c.default.chart,children:[(0,t.jsx)("figcaption",{children:e}),(0,t.jsxs)("svg",{viewBox:"0 0 520 260","aria-hidden":"true",children:[o.map(e=>(0,t.jsxs)("g",{children:[(0,t.jsx)("line",{x1:44,x2:508,y1:f(e),y2:f(e),className:0===e?c.default.axis:c.default.grid}),(0,t.jsx)("text",{x:34,y:f(e)+4,textAnchor:"end",className:c.default.tick,children:e})]},e)),a.map((e,a)=>{let i=44+d*a+d/2,o=f(r(a));return(0,t.jsxs)("g",{className:c.default.bar,"data-on":a===n||void 0,style:{"--i":a},onMouseEnter:()=>s(a),onClick:()=>s(a),children:[(0,t.jsx)("rect",{x:i-d/2,y:6,width:d,height:244,className:c.default.hit}),(0,t.jsx)("path",{d:function(e,t,r,a=4){let i=Math.min(a,(226-t)/2);return`M${e} ${226}V${t+i}a${i} ${i} 0 0 1 ${i}-${i}h${r-2*i}a${i} ${i} 0 0 1 ${i} ${i}V${226}z`}(i-h/2,o,h),className:c.default.fill}),(0,t.jsx)("text",{x:i,y:o-9,textAnchor:"middle",className:c.default.val,children:l(a)}),(0,t.jsx)("text",{x:i,y:246,textAnchor:"middle",className:c.default.yearTick,children:e.ano})]},e.ano)})]})]})}e.s(["Crescimento",0,function(){let e=(0,r.useRef)(null),[o,n]=(0,r.useState)(d),f=(0,r.useRef)(null);(0,r.useEffect)(()=>{if((0,i.d)()||(0,i.R)())return;let t=e.current;t.dataset.armed="";let r=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;r.disconnect(),delete t.dataset.armed;let a=0;n(0),f.current=window.setInterval(()=>{n(a+=1),a>=d&&f.current&&(window.clearInterval(f.current),f.current=null)},520)},{threshold:.35});return r.observe(t),()=>{r.disconnect(),f.current&&window.clearInterval(f.current)}},[]);let m=e=>{f.current&&(window.clearInterval(f.current),f.current=null),n(e)},p=a[o],v=h(p.membros),g=h(p.projetos);return(0,t.jsx)("section",{ref:e,className:`${l.default.section} ${l.default.paper}`,"aria-labelledby":"crescimento-titulo",children:(0,t.jsxs)("div",{className:l.default.inner,children:[(0,t.jsx)(s,{id:"crescimento-titulo",title:"Como a Asimov cresceu",lead:"Escolha um ano e veja o tamanho do time e quantos projetos já tinham saído do papel."}),(0,t.jsxs)("div",{className:c.default.panel,children:[(0,t.jsxs)("div",{className:c.default.readout,"aria-live":"polite",children:[(0,t.jsxs)("p",{className:c.default.year,children:[(0,t.jsx)("span",{children:"Em"})," ",p.ano]}),(0,t.jsxs)("dl",{className:c.default.figures,children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("dt",{children:"Membros no time"}),(0,t.jsx)("dd",{children:v})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("dt",{children:"Projetos realizados, no total"}),(0,t.jsxs)("dd",{children:[p.projetosMais?"+":"",g]})]})]}),(0,t.jsx)("div",{className:c.default.years,role:"group","aria-label":"Escolha o ano",children:a.map((e,r)=>(0,t.jsx)("button",{type:"button","aria-pressed":r===o,onClick:()=>m(r),children:e.ano},e.ano))})]}),(0,t.jsxs)("div",{className:c.default.charts,children:[(0,t.jsx)(u,{titulo:"Membros no time",valor:e=>a[e].membros,max:50,ticks:[0,25,50],sel:o,onPick:m,formata:e=>String(a[e].membros)}),(0,t.jsx)(u,{titulo:"Projetos realizados, no total",valor:e=>a[e].projetos,max:175,ticks:[0,75,150],sel:o,onPick:m,formata:e=>`${a[e].projetosMais?"+":""}${a[e].projetos}`})]})]}),(0,t.jsxs)("table",{className:"visually-hidden",children:[(0,t.jsx)("caption",{children:"Membros e projetos da Asimov por ano"}),(0,t.jsx)("thead",{children:(0,t.jsxs)("tr",{children:[(0,t.jsx)("th",{scope:"col",children:"Ano"}),(0,t.jsx)("th",{scope:"col",children:"Membros"}),(0,t.jsx)("th",{scope:"col",children:"Projetos realizados, no total"})]})}),(0,t.jsx)("tbody",{children:a.map(e=>(0,t.jsxs)("tr",{children:[(0,t.jsx)("th",{scope:"row",children:e.ano}),(0,t.jsx)("td",{children:e.membros}),(0,t.jsx)("td",{children:e.projetosMais?`mais de ${e.projetos}`:e.projetos})]},e.ano))})]})]})})}],22316)},73788,86673,e=>{"use strict";var t=e.i(43476),r=e.i(71645);let a=`#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,i=`#version 300 es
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
`,o=["M544.24,715l-28.87,50l336.58,0c0,0,57.83,0.19,28.86-50S712.53,423.52,712.53,423.52l-28.86,49.99L811.54,695c0,0,11.83,20-11.57,20C776.56,715,544.24,715,544.24,715z","M488.85,715l-28.87,50l-208.25,0h-23.12c0,0-58.27,0.08-29.35-50s311.91-540.24,311.91-540.24s28.77-50.15,57.73,0c28.95,50.15,28.95,50.15,28.95,50.15l86.97,150.65l-28.86,49.99L551.85,245.2c0,0-11.47-20.16-23.12,0c-11.64,20.17-82.65,143.15-82.65,143.15L269.04,695c0,0-11.52,20,11.57,20c23.08,0,23.08,0,23.08,0H488.85z"],n=e=>Math.min(1,Math.max(0,e)),s=(e,t,r)=>{let a=n((r-e)/(t-e));return a*a*(3-2*a)};function l(e){let t=n(e);return{progress:t,headlineOpacity:1-s(.15,.4,t),whiteout:s(.55,1,t)}}e.s(["f",0,l],86673);var c=e.i(42295);function d(e,t,r){let a=e.createShader(t);if(e.shaderSource(a,r),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(a)??"shader");return a}e.s(["f",0,function({progressRef:e,onUnsupported:n,maskRef:s,centerX:h=0,gain:u=1,maskStrength:f=.85}){let m=(0,r.useRef)(null);return(0,r.useEffect)(()=>{let t,r=m.current,p=(0,c.R)()||(0,c.d)(),v=r.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!v)return void n();try{if(t=v.createProgram(),v.attachShader(t,d(v,v.VERTEX_SHADER,a)),v.attachShader(t,d(v,v.FRAGMENT_SHADER,i)),v.linkProgram(t),!v.getProgramParameter(t,v.LINK_STATUS))throw Error("link")}catch(e){console.error(e),n();return}v.useProgram(t);let g=v.createBuffer();v.bindBuffer(v.ARRAY_BUFFER,g),v.bufferData(v.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),v.STATIC_DRAW);let x=v.getAttribLocation(t,"aPos");v.enableVertexAttribArray(x),v.vertexAttribPointer(x,2,v.FLOAT,!1,0,0);let y=v.createTexture();v.bindTexture(v.TEXTURE_2D,y),v.texImage2D(v.TEXTURE_2D,0,v.RGBA,v.RGBA,v.UNSIGNED_BYTE,function(e=1024){let t=document.createElement("canvas");t.width=t.height=e;let r=t.getContext("2d");r.fillStyle="#000",r.fillRect(0,0,e,e);let a=.8*e/1080;r.translate(.1*e,.9*e),r.scale(a,-a);let i=[...o.map(e=>new Path2D(e)),new Path2D("M540,0C241.77,0,0,241.77,0,540s241.77,540,540,540s540-241.77,540-540S838.23,0,540,0z M540,1030c-270.62,0-490-219.38-490-490S269.38,50,540,50s490,219.38,490,490S810.62,1030,540,1030z")];return r.globalCompositeOperation="lighter",r.fillStyle="rgb(0,255,0)",i.forEach((e,t)=>r.fill(e,t===i.length-1?"evenodd":"nonzero")),r.strokeStyle="rgb(255,0,0)",r.lineWidth=7,r.lineJoin="round",i.forEach(e=>r.stroke(e)),t}(2048)),v.generateMipmap(v.TEXTURE_2D),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_MIN_FILTER,v.LINEAR_MIPMAP_LINEAR),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_MAG_FILTER,v.LINEAR),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_WRAP_S,v.CLAMP_TO_EDGE),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_WRAP_T,v.CLAMP_TO_EDGE);let j=v.getExtension("EXT_texture_filter_anisotropic");j&&v.texParameterf(v.TEXTURE_2D,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,v.getParameter(j.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));let _=v.getUniformLocation(t,"uCenter"),w=v.getUniformLocation(t,"uMask"),b=v.getUniformLocation(t,"uCopy");v.uniform1f(v.getUniformLocation(t,"uGain"),u),v.uniform1f(v.getUniformLocation(t,"uMaskStrength"),f);let E=v.getUniformLocation(t,"uRes"),R=v.getUniformLocation(t,"uTime"),T=v.getUniformLocation(t,"uProgress"),A=v.getUniformLocation(t,"uPointer");v.uniform1i(v.getUniformLocation(t,"uSym"),0);let N={x:0,y:0,tx:0,ty:0},P=e=>{N.tx=(e.clientX/window.innerWidth-.5)*2,N.ty=-(2*(e.clientY/window.innerHeight-.5))},M=!0,G=new IntersectionObserver(([e])=>M=e.isIntersecting);G.observe(r);let k=0,S=3,U=performance.now(),C=t=>{if(k=requestAnimationFrame(C),!M||"visible"!==document.visibilityState||p&&S--<=0)return;let a=l(e?.current??0);a.whiteout>=1||((()=>{let e=Math.min(window.devicePixelRatio||1,window.innerWidth<768?1.5:2),t=Math.round(r.clientWidth*e),a=Math.round(r.clientHeight*e);(r.width!==t||r.height!==a)&&(r.width=t,r.height=a),v.viewport(0,0,t,a),v.uniform2f(E,t,a);let i=r.clientWidth,o=r.clientHeight||1;v.uniform2f(_,h*i/o,0);let n=r.getBoundingClientRect(),l=s?.current?.getBoundingClientRect();if(l&&l.width){let e=(l.left+l.width/2-n.left-i/2)/o,t=-(l.top+l.height/2-n.top-o/2)/o;v.uniform4f(w,e,t,l.width/2/o+.04,l.height/2/o+.05)}else v.uniform4f(w,0,0,.001,.001)})(),N.x+=(N.tx-N.x)*.05,N.y+=(N.ty-N.y)*.05,v.uniform1f(R,p?4:(t-U)/1e3),v.uniform1f(T,a.progress),v.uniform1f(b,a.headlineOpacity),v.uniform2f(A,N.x,N.y),v.drawArrays(v.TRIANGLES,0,3))};p||window.addEventListener("pointermove",P),k=requestAnimationFrame(C);let L=()=>S=2;window.addEventListener("resize",L),document.fonts?.ready.then(L);let X=new ResizeObserver(L);return s?.current&&X.observe(s.current),()=>{cancelAnimationFrame(k),G.disconnect(),window.removeEventListener("pointermove",P),window.removeEventListener("resize",L),X.disconnect(),v.deleteTexture(y),v.deleteBuffer(g),v.deleteProgram(t)}},[n,e,s,h,u,f]),(0,t.jsx)("canvas",{ref:m,"aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%"}})}],73788)},85154,e=>{e.v({actions:"gp0rpq_actions",copy:"gp0rpq_copy",header:"gp0rpq_header",inner:"gp0rpq_inner",intro:"gp0rpq_intro",meta:"gp0rpq_meta",ring:"gp0rpq_ring",rings:"gp0rpq_rings",title:"gp0rpq_title"})},95696,e=>{"use strict";var t=e.i(43476),r=e.i(71645),a=e.i(56475),i=e.i(76525),o=e.i(47659),n=e.i(73788),s=e.i(85154);e.s(["PageHeader",0,function({trail:e,title:l,intro:c,cta:d=!0,children:h}){let u=(0,r.useRef)(null),[f,m]=(0,r.useState)(!0),p=(0,r.useCallback)(()=>m(!1),[]);return(0,t.jsxs)("header",{className:s.default.header,"data-grain":!0,children:[f?(0,t.jsx)(n.f,{onUnsupported:p,maskRef:u,centerX:.3,gain:.8,maskStrength:.92}):(0,t.jsx)("div",{className:s.default.rings,"aria-hidden":"true",children:[0,1,2,3].map(e=>(0,t.jsx)(o.f,{size:200,className:s.default.ring},e))}),(0,t.jsx)("div",{className:s.default.inner,children:(0,t.jsxs)("div",{ref:u,className:s.default.copy,children:[(0,t.jsx)("h1",{className:s.default.title,children:l}),c?(0,t.jsx)("p",{className:s.default.intro,children:c}):null,d?(0,t.jsx)("div",{className:s.default.actions,children:(0,t.jsx)(i.K,{href:a.f.cta.href,children:a.f.cta.label})}):null,h]})}),(0,t.jsxs)("div",{className:s.default.meta,children:[(0,t.jsxs)("span",{children:["Asimov Jr. / ",e]}),(0,t.jsx)("span",{children:"Itajubá, MG"})]})]})}])},73195,e=>{"use strict";var t=e.i(43476),r=e.i(71645),a=e.i(42295);let i="cubic-bezier(.16,1,.3,1)";e.s(["Reveal",0,function({children:e,className:o,delay:n=0,mode:s="rise"}){let l=(0,r.useRef)(null),c=(0,r.useRef)(null);return(0,r.useEffect)(()=>{let e=l.current,t="portal"===s?c.current:e;if("portal"!==s||!e||!t||(0,a.d)()||(0,a.R)()||e.getBoundingClientRect().top<.85*window.innerHeight)return;"portal"===s?t.style.clipPath="circle(0% at 50% 50%)":(t.style.opacity="0",t.style.transform="translateY(28px)");let r=new IntersectionObserver(([e])=>{e.isIntersecting&&(r.disconnect(),"portal"===s?(t.style.transition=`clip-path 1.1s ${i} ${n}ms`,t.style.clipPath="circle(75% at 50% 50%)",t.addEventListener("transitionend",()=>t.style.removeProperty("clip-path"),{once:!0})):(t.style.transition=`opacity .8s ${i} ${n}ms, transform .8s ${i} ${n}ms`,t.style.opacity="1",t.style.transform="none"))},{threshold:.2});return r.observe(e),()=>r.disconnect()},[n,s]),(0,t.jsx)("div",{ref:l,className:o,children:"portal"===s?(0,t.jsx)("div",{ref:c,children:e}):e})}])},84654,e=>{e.v({blue:"ZXevnG_blue",h2:"ZXevnG_h2",head:"ZXevnG_head",ink:"ZXevnG_ink",inner:"ZXevnG_inner",lead:"ZXevnG_lead",link:"ZXevnG_link",navy:"ZXevnG_navy",paper:"ZXevnG_paper",section:"ZXevnG_section",white:"ZXevnG_white"})},2085,e=>{e.v({head:"qNmqbG_head",lead:"qNmqbG_lead",rule:"qNmqbG_rule",side:"qNmqbG_side",title:"qNmqbG_title"})}]);