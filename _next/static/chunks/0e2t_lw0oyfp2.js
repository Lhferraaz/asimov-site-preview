(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,73788,86673,e=>{"use strict";var t=e.i(43476),a=e.i(71645);let r=`#version 300 es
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
`,n=["M544.24,715l-28.87,50l336.58,0c0,0,57.83,0.19,28.86-50S712.53,423.52,712.53,423.52l-28.86,49.99L811.54,695c0,0,11.83,20-11.57,20C776.56,715,544.24,715,544.24,715z","M488.85,715l-28.87,50l-208.25,0h-23.12c0,0-58.27,0.08-29.35-50s311.91-540.24,311.91-540.24s28.77-50.15,57.73,0c28.95,50.15,28.95,50.15,28.95,50.15l86.97,150.65l-28.86,49.99L551.85,245.2c0,0-11.47-20.16-23.12,0c-11.64,20.17-82.65,143.15-82.65,143.15L269.04,695c0,0-11.52,20,11.57,20c23.08,0,23.08,0,23.08,0H488.85z"],o=e=>Math.min(1,Math.max(0,e)),l=(e,t,a)=>{let r=o((a-e)/(t-e));return r*r*(3-2*r)};function s(e){let t=o(e);return{progress:t,headlineOpacity:1-l(.15,.4,t),whiteout:l(.55,1,t)}}e.s(["f",0,s],86673);var c=e.i(42295);function d(e,t,a){let r=e.createShader(t);if(e.shaderSource(r,a),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r)??"shader");return r}e.s(["f",0,function({progressRef:e,onUnsupported:o,maskRef:l,centerX:f=0,gain:h=1,maskStrength:u=.85}){let m=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let t,a=m.current,p=(0,c.R)()||(0,c.d)(),g=a.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!g)return void o();try{if(t=g.createProgram(),g.attachShader(t,d(g,g.VERTEX_SHADER,r)),g.attachShader(t,d(g,g.FRAGMENT_SHADER,i)),g.linkProgram(t),!g.getProgramParameter(t,g.LINK_STATUS))throw Error("link")}catch(e){console.error(e),o();return}g.useProgram(t);let v=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,v),g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);let x=g.getAttribLocation(t,"aPos");g.enableVertexAttribArray(x),g.vertexAttribPointer(x,2,g.FLOAT,!1,0,0);let y=g.createTexture();g.bindTexture(g.TEXTURE_2D,y),g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,function(e=1024){let t=document.createElement("canvas");t.width=t.height=e;let a=t.getContext("2d");a.fillStyle="#000",a.fillRect(0,0,e,e);let r=.8*e/1080;a.translate(.1*e,.9*e),a.scale(r,-r);let i=[...n.map(e=>new Path2D(e)),new Path2D("M540,0C241.77,0,0,241.77,0,540s241.77,540,540,540s540-241.77,540-540S838.23,0,540,0z M540,1030c-270.62,0-490-219.38-490-490S269.38,50,540,50s490,219.38,490,490S810.62,1030,540,1030z")];return a.globalCompositeOperation="lighter",a.fillStyle="rgb(0,255,0)",i.forEach((e,t)=>a.fill(e,t===i.length-1?"evenodd":"nonzero")),a.strokeStyle="rgb(255,0,0)",a.lineWidth=7,a.lineJoin="round",i.forEach(e=>a.stroke(e)),t}(2048)),g.generateMipmap(g.TEXTURE_2D),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);let R=g.getExtension("EXT_texture_filter_anisotropic");R&&g.texParameterf(g.TEXTURE_2D,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,g.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));let E=g.getUniformLocation(t,"uCenter"),b=g.getUniformLocation(t,"uMask"),w=g.getUniformLocation(t,"uCopy");g.uniform1f(g.getUniformLocation(t,"uGain"),h),g.uniform1f(g.getUniformLocation(t,"uMaskStrength"),u);let _=g.getUniformLocation(t,"uRes"),T=g.getUniformLocation(t,"uTime"),A=g.getUniformLocation(t,"uProgress"),N=g.getUniformLocation(t,"uPointer");g.uniform1i(g.getUniformLocation(t,"uSym"),0);let j={x:0,y:0,tx:0,ty:0},P=e=>{j.tx=(e.clientX/window.innerWidth-.5)*2,j.ty=-(2*(e.clientY/window.innerHeight-.5))},z=!0,C=new IntersectionObserver(([e])=>z=e.isIntersecting);C.observe(a);let L=0,U=3,k=performance.now(),S=t=>{if(L=requestAnimationFrame(S),!z||"visible"!==document.visibilityState||p&&U--<=0)return;let r=s(e?.current??0);r.whiteout>=1||((()=>{let e=Math.min(window.devicePixelRatio||1,window.innerWidth<768?1.5:2),t=Math.round(a.clientWidth*e),r=Math.round(a.clientHeight*e);(a.width!==t||a.height!==r)&&(a.width=t,a.height=r),g.viewport(0,0,t,r),g.uniform2f(_,t,r);let i=a.clientWidth,n=a.clientHeight||1;g.uniform2f(E,f*i/n,0);let o=a.getBoundingClientRect(),s=l?.current?.getBoundingClientRect();if(s&&s.width){let e=(s.left+s.width/2-o.left-i/2)/n,t=-(s.top+s.height/2-o.top-n/2)/n;g.uniform4f(b,e,t,s.width/2/n+.04,s.height/2/n+.05)}else g.uniform4f(b,0,0,.001,.001)})(),j.x+=(j.tx-j.x)*.05,j.y+=(j.ty-j.y)*.05,g.uniform1f(T,p?4:(t-k)/1e3),g.uniform1f(A,r.progress),g.uniform1f(w,r.headlineOpacity),g.uniform2f(N,j.x,j.y),g.drawArrays(g.TRIANGLES,0,3))};p||window.addEventListener("pointermove",P),L=requestAnimationFrame(S);let q=()=>U=2;window.addEventListener("resize",q),document.fonts?.ready.then(q);let M=new ResizeObserver(q);return l?.current&&M.observe(l.current),()=>{cancelAnimationFrame(L),C.disconnect(),window.removeEventListener("pointermove",P),window.removeEventListener("resize",q),M.disconnect(),g.deleteTexture(y),g.deleteBuffer(v),g.deleteProgram(t)}},[o,e,l,f,h,u]),(0,t.jsx)("canvas",{ref:m,"aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%"}})}],73788)},6021,e=>{e.v({actions:"J6zR1q_actions",avatar:"J6zR1q_avatar",band:"J6zR1q_band",contacts:"J6zR1q_contacts",fade:"J6zR1q_fade",inner:"J6zR1q_inner",links:"J6zR1q_links",mark:"J6zR1q_mark",name:"J6zR1q_name",panel:"J6zR1q_panel",panelIn:"J6zR1q_panelIn",pending:"J6zR1q_pending",person:"J6zR1q_person",reserved:"J6zR1q_reserved",role:"J6zR1q_role",tab:"J6zR1q_tab",tabs:"J6zR1q_tabs",team:"J6zR1q_team",text:"J6zR1q_text",title:"J6zR1q_title"})},17064,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(56475);let i=[{nome:"Nome do vendedor",cargo:"Consultor de negócios",placeholder:!0},{nome:"Nome do vendedor",cargo:"Consultor de negócios",placeholder:!0},{nome:"Nome do vendedor",cargo:"Consultor de negócios",placeholder:!0}];var n=e.i(76525),o=e.i(47659),l=e.i(6021);e.s(["CtaBand",0,function({title:e="Tudo começa com uma conversa.",tone:s="dark"}){let[c,d]=(0,a.useState)("diagnostico"),f=(0,a.useId)(),h=[["diagnostico","Diagnóstico gratuito"],["vendas","Equipe de vendas"]],u=(0,a.useRef)([]);return(0,t.jsxs)("section",{className:l.default.band,"data-grain":!0,"data-dots":!0,"data-tone":s,"aria-labelledby":`${f}-title`,children:[(0,t.jsx)(o.f,{className:l.default.mark,size:520}),(0,t.jsx)("span",{className:l.default.fade,"aria-hidden":"true"}),(0,t.jsxs)("div",{className:l.default.inner,children:[(0,t.jsx)("h2",{id:`${f}-title`,className:l.default.title,children:e}),(0,t.jsx)("div",{className:l.default.tabs,role:"tablist","aria-label":"Como você prefere falar com a Asimov",children:h.map(([e,a],r)=>(0,t.jsx)("button",{ref:e=>{u.current[r]=e},type:"button",role:"tab",id:`${f}-tab-${e}`,"aria-selected":c===e,"aria-controls":`${f}-panel-${e}`,tabIndex:c===e?0:-1,className:l.default.tab,onClick:()=>d(e),onKeyDown:e=>((e,t)=>{if("ArrowRight"!==e.key&&"ArrowLeft"!==e.key)return;let a=(t+("ArrowRight"===e.key?1:-1)+h.length)%h.length;d(h[a][0]),u.current[a]?.focus()})(e,r),children:a},e))}),(0,t.jsxs)("div",{role:"tabpanel",id:`${f}-panel-diagnostico`,"aria-labelledby":`${f}-tab-diagnostico`,hidden:"diagnostico"!==c,className:l.default.panel,children:[(0,t.jsx)("p",{className:l.default.text,children:"No diagnóstico gratuito, a gente ouve como a sua empresa funciona hoje e aponta o que a tecnologia pode resolver."}),(0,t.jsxs)("div",{className:l.default.actions,children:[(0,t.jsx)(n.K,{href:r.f.cta.href,variant:"blue"===s?"white":"blue",children:r.f.cta.label}),(0,t.jsxs)("ul",{className:l.default.contacts,children:[(0,t.jsx)("li",{children:(0,t.jsxs)("a",{href:`https://wa.me/${r.f.contact.whatsappNumber}`,target:"_blank",rel:"noopener noreferrer",children:["WhatsApp ",r.f.contact.phoneDisplay]})}),(0,t.jsx)("li",{children:(0,t.jsx)("a",{href:`mailto:${r.f.contact.email}`,children:r.f.contact.email})})]})]})]}),(0,t.jsxs)("div",{role:"tabpanel",id:`${f}-panel-vendas`,"aria-labelledby":`${f}-tab-vendas`,hidden:"vendas"!==c,className:l.default.panel,children:[(0,t.jsx)("p",{className:l.default.text,children:"Prefere falar direto com alguém? Escolha uma pessoa do time comercial."}),(0,t.jsx)("ul",{className:l.default.team,children:i.map((e,a)=>(0,t.jsxs)("li",{className:l.default.person,"data-placeholder":e.placeholder||void 0,"data-crop":!0,children:[e.placeholder?(0,t.jsx)("span",{className:l.default.reserved,children:"Espaço reservado"}):null,(0,t.jsx)("span",{className:l.default.avatar,"aria-hidden":"true",children:(0,t.jsx)(o.f,{size:28})}),(0,t.jsx)("strong",{className:l.default.name,children:e.nome}),(0,t.jsx)("span",{className:l.default.role,children:e.cargo}),e.placeholder?(0,t.jsx)("span",{className:l.default.pending,children:"Contato a confirmar"}):(0,t.jsxs)("div",{className:l.default.links,children:[e.whatsapp?(0,t.jsxs)("a",{href:`https://wa.me/${e.whatsapp}`,target:"_blank",rel:"noopener noreferrer",children:["WhatsApp ",e.whatsappDisplay," ",(0,t.jsx)(n.j,{})]}):null,e.email?(0,t.jsxs)("a",{href:`mailto:${e.email}`,children:[e.email," ",(0,t.jsx)(n.j,{})]}):null]})]},a))})]})]})]})}],17064)},85154,e=>{e.v({actions:"gp0rpq_actions",copy:"gp0rpq_copy",header:"gp0rpq_header",inner:"gp0rpq_inner",intro:"gp0rpq_intro",meta:"gp0rpq_meta",ring:"gp0rpq_ring",rings:"gp0rpq_rings",title:"gp0rpq_title"})},95696,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(56475),i=e.i(76525),n=e.i(47659),o=e.i(73788),l=e.i(85154);e.s(["PageHeader",0,function({trail:e,title:s,intro:c,cta:d=!0,children:f}){let h=(0,a.useRef)(null),[u,m]=(0,a.useState)(!0),p=(0,a.useCallback)(()=>m(!1),[]);return(0,t.jsxs)("header",{className:l.default.header,"data-grain":!0,children:[u?(0,t.jsx)(o.f,{onUnsupported:p,maskRef:h,centerX:.3,gain:.8,maskStrength:.92}):(0,t.jsx)("div",{className:l.default.rings,"aria-hidden":"true",children:[0,1,2,3].map(e=>(0,t.jsx)(n.f,{size:200,className:l.default.ring},e))}),(0,t.jsx)("div",{className:l.default.inner,children:(0,t.jsxs)("div",{ref:h,className:l.default.copy,children:[(0,t.jsx)("h1",{className:l.default.title,children:s}),c?(0,t.jsx)("p",{className:l.default.intro,children:c}):null,d?(0,t.jsx)("div",{className:l.default.actions,children:(0,t.jsx)(i.K,{href:r.f.cta.href,children:r.f.cta.label})}):null,f]})}),(0,t.jsxs)("div",{className:l.default.meta,children:[(0,t.jsxs)("span",{children:["Asimov Jr. / ",e]}),(0,t.jsx)("span",{children:"Itajubá, MG"})]})]})}])},73195,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(42295);let i="cubic-bezier(.16,1,.3,1)";e.s(["Reveal",0,function({children:e,className:n,delay:o=0,mode:l="rise"}){let s=(0,a.useRef)(null),c=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let e=s.current,t="portal"===l?c.current:e;if("portal"!==l||!e||!t||(0,r.d)()||(0,r.R)()||e.getBoundingClientRect().top<.85*window.innerHeight)return;"portal"===l?t.style.clipPath="circle(0% at 50% 50%)":(t.style.opacity="0",t.style.transform="translateY(28px)");let a=new IntersectionObserver(([e])=>{e.isIntersecting&&(a.disconnect(),"portal"===l?(t.style.transition=`clip-path 1.1s ${i} ${o}ms`,t.style.clipPath="circle(75% at 50% 50%)",t.addEventListener("transitionend",()=>t.style.removeProperty("clip-path"),{once:!0})):(t.style.transition=`opacity .8s ${i} ${o}ms, transform .8s ${i} ${o}ms`,t.style.opacity="1",t.style.transform="none"))},{threshold:.2});return a.observe(e),()=>a.disconnect()},[o,l]),(0,t.jsx)("div",{ref:s,className:n,children:"portal"===l?(0,t.jsx)("div",{ref:c,children:e}):e})}])},34017,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(42295);e.s(["Tilt",0,function({children:e,className:i,max:n=7}){let o=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let e=o.current;if((0,r.d)()||!window.matchMedia("(pointer: fine)").matches)return;let t=e.firstElementChild;if(!t)return;t.style.transition="transform .5s cubic-bezier(.16,1,.3,1)";let a=a=>{let r=e.getBoundingClientRect(),i=(a.clientX-r.left)/r.width-.5,o=(a.clientY-r.top)/r.height-.5;t.style.transform=`perspective(1100px) rotateY(${(i*n).toFixed(2)}deg) rotateX(${(-o*n).toFixed(2)}deg)`,e.style.setProperty("--gx",`${((i+.5)*100).toFixed(1)}%`),e.style.setProperty("--gy",`${((o+.5)*100).toFixed(1)}%`)},i=()=>t.style.transform="";return e.addEventListener("pointermove",a),e.addEventListener("pointerleave",i),()=>{e.removeEventListener("pointermove",a),e.removeEventListener("pointerleave",i)}},[n]),(0,t.jsx)("div",{ref:o,className:i,children:e})}])}]);