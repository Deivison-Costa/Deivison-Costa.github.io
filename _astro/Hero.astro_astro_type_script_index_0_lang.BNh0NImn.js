var e=e=>e*e*e,t=e=>1+2.4*(e-1)**3+1.4*(e-1)**2;function n(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.warn(e.getShaderInfoLog(r)),null)}function r(){let r=document.querySelector(`[data-beam]`),i=r?.querySelector(`canvas`),a=document.querySelector(`[data-preview-wrap]`),o=a?.querySelector(`[data-preview]`),s=document.querySelector(`[data-beam-source]`);if(!r||!i||!a||!o)return;let c=()=>{a.hasAttribute(`data-lit`)||(a.setAttribute(`data-lit`,``),a.dispatchEvent(new CustomEvent(`preview:lit`)))},l=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,u=i.getContext(`webgl`,{premultipliedAlpha:!0,alpha:!0,antialias:!1});if(!u){c();return}let d=n(u,u.VERTEX_SHADER,`
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`),f=n(u,u.FRAGMENT_SHADER,`
precision highp float;
uniform vec2 uRes;
uniform float uScale;
uniform float uTime;
uniform vec2 uSource;
uniform float uHead;
uniform float uImpact;
uniform float uFlare;
uniform vec3 uColor;
// retângulos do texto do hero (x0, y0, x1, y1 em px CSS): o feixe enfraquece atrás deles
uniform vec4 uAvoid[3];

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.02 + vec2(3.1, 1.7); a *= 0.5; }
  return v;
}

float boxDist(vec2 p, vec4 r) {
  vec2 c = (r.xy + r.zw) * 0.5;
  vec2 h = (r.zw - r.xy) * 0.5;
  vec2 d = abs(p - c) - h;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uScale;
  float dx = px.x - uSource.x;
  float y = px.y;
  float t = uTime;
  float width = uRes.x / uScale;

  // feixe vertical entre a origem e a "cabeça"
  float seg = smoothstep(uSource.y - 2.0, uSource.y + 26.0, y) * (1.0 - smoothstep(uHead - 6.0, uHead + 1.0, y));
  float n = fbm(vec2(dx * 0.05, y * 0.012 - t * 2.4));
  float n2 = fbm(vec2(dx * 0.012 + 7.0, y * 0.004 - t * 0.7));
  float core = exp(-abs(dx) / (0.9 + 0.9 * n));
  float inner = exp(-abs(dx) / (5.0 + 9.0 * n)) * 0.55;
  float outer = exp(-abs(dx) / (36.0 + 60.0 * n2)) * 0.2;
  float beam = (core * 1.5 + inner + outer) * seg;

  // atrás do texto o feixe vira só um fio, para não atrapalhar a leitura
  float clear = 1.0;
  for (int i = 0; i < 3; i++) {
    if (uAvoid[i].z > uAvoid[i].x) clear = min(clear, smoothstep(-6.0, 28.0, boxDist(px, uAvoid[i])));
  }
  beam *= mix(0.16, 1.0, clear);

  // brilho na ponta enquanto desce
  float travelling = step(0.5, uHead - uSource.y) * (1.0 - uFlare);
  float headGlow = exp(-length(vec2(dx, (y - uHead) * 0.55)) / 16.0) * travelling;

  // impacto na borda da janela
  float dyI = y - uImpact;
  float above = 1.0 - smoothstep(-1.0, 3.0, dyI);
  float spread = mix(24.0, width * 0.5, uFlare);
  float along = exp(-abs(dx) / spread);
  float edge = exp(-abs(dyI) / (1.0 + 1.6 * n)) * along;
  float bloom = exp(-length(vec2(dx / 2.8, dyI)) / 70.0);
  float rays = fbm(vec2(dx * 0.008, dyI * 0.025 + t * 0.5));
  float wash = exp(-max(-dyI, 0.0) / 150.0) * exp(-abs(dx) / (spread * 0.85)) * 0.32 * above;
  float impact = (edge * 1.25 + bloom * 0.85 + wash * (0.6 + 0.8 * rays)) * uFlare;

  float intensity = beam + headGlow + impact;
  vec3 col = uColor * intensity;
  col += vec3(1.0) * (pow(core * seg, 2.0) * 0.9 + pow(edge * uFlare, 2.0) * 0.45 + pow(bloom * uFlare, 3.0) * 0.5 + headGlow * 0.6);
  col = 1.0 - exp(-col * 1.35);
  float a = clamp(max(col.r, max(col.g, col.b)), 0.0, 1.0);
  gl_FragColor = vec4(col, a);
}
`);if(!d||!f){c();return}let p=u.createProgram();if(u.attachShader(p,d),u.attachShader(p,f),u.linkProgram(p),!u.getProgramParameter(p,u.LINK_STATUS)){c();return}u.useProgram(p);let m=u.createBuffer();u.bindBuffer(u.ARRAY_BUFFER,m),u.bufferData(u.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),u.STATIC_DRAW);let h=u.getAttribLocation(p,`aPos`);u.enableVertexAttribArray(h),u.vertexAttribPointer(h,2,u.FLOAT,!1,0,0);let g=e=>u.getUniformLocation(p,e),_=g(`uRes`),v=g(`uScale`),y=g(`uTime`),b=g(`uSource`),x=g(`uHead`),S=g(`uImpact`),C=g(`uFlare`),w=g(`uColor`),T=g(`uAvoid`),E=Array.from(document.querySelectorAll(`[data-beam-avoid]`)).slice(0,3),D=new Float32Array(12),O=document.createRange();u.uniform3f(w,164/255,108/255,245/255);let k=1,A=()=>{k=Math.min(window.devicePixelRatio||1,1.25);let e=r.getBoundingClientRect();i.width=Math.max(1,Math.round(e.width*k)),i.height=Math.max(1,Math.round(e.height*k)),u.viewport(0,0,i.width,i.height)};A(),new ResizeObserver(A).observe(r);let j=()=>{let e=r.getBoundingClientRect(),t=o.getBoundingClientRect(),n=e.width*.78,i=0;if(s&&s.offsetParent!==null){let t=s.getBoundingClientRect();n=t.left+t.width/2-e.left,i=t.bottom-e.top-2}return n=Math.min(Math.max(n,t.left-e.left+40),t.right-e.left-40),D.fill(0),E.forEach((t,n)=>{O.selectNodeContents(t);let r=O.getBoundingClientRect();D.set([r.left-e.left,r.top-e.top,r.right-e.left,r.bottom-e.top],n*4)}),{sx:n,sy:i,impact:t.top-e.top}},M=performance.now(),N=!1,P=!1,F=!0,I=n=>{let{sx:r,sy:a,impact:o}=j(),d=l?2620:n-M,f=Math.min(1,Math.max(0,(d-700)/620)),p=f<=0?a:a+(o-a)*e(f),m=Math.min(1,Math.max(0,(d-700-620)/1300)),h=m<=0?0:t(m);f>0&&s&&s.setAttribute(`data-beam-struck`,``),f>=1&&!N&&(N=!0,c()),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.uniform2f(_,i.width,i.height),u.uniform1f(v,k),u.uniform1f(y,l?3:n/1e3),u.uniform2f(b,r,a),u.uniform1f(x,Math.max(p,a)),u.uniform1f(S,o),u.uniform1f(C,h),u.uniform4fv(T,D),u.drawArrays(u.TRIANGLES,0,6),!l&&F&&!document.hidden?requestAnimationFrame(I):P=!1},L=()=>{P||(P=!0,requestAnimationFrame(I))};new IntersectionObserver(([e])=>{F=e.isIntersecting,F&&L()},{threshold:0}).observe(r),document.addEventListener(`visibilitychange`,()=>{!document.hidden&&F&&L()}),window.addEventListener(`resize`,()=>{l&&I(performance.now())}),l?(c(),I(performance.now())):(M=performance.now(),L(),window.setTimeout(c,2820))}var i=document.querySelector(`[data-split]`),a=i?.querySelector(`[data-split-trigger]`),o=i?.querySelector(`[data-split-menu]`);if(i&&a&&o){let e=e=>{a.setAttribute(`aria-expanded`,String(e)),o.hidden=!e,e&&o.querySelector(`[role=menuitem]`)?.focus({preventScroll:!0})};a.addEventListener(`click`,()=>e(o.hidden!==!1)),document.addEventListener(`click`,t=>{i.contains(t.target)||e(!1)}),i.addEventListener(`keydown`,t=>{if(t.key===`Escape`&&(e(!1),a.focus()),t.key===`ArrowDown`||t.key===`ArrowUp`){let e=Array.from(o.querySelectorAll(`[role=menuitem]`));e[(e.indexOf(document.activeElement)+(t.key===`ArrowDown`?1:-1)+e.length)%e.length]?.focus(),t.preventDefault()}})}r();