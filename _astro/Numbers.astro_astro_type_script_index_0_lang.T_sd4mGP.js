function e(){let e=document.querySelector(`[data-lens-stage]`),t=e?.querySelector(`[data-lens]`),n=e?.querySelector(`.amount`);if(!e||!t||!n)return;let r=t.getContext(`webgl`,{premultipliedAlpha:!0,alpha:!0});if(!r)return;let i=(e,t)=>{let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),r.getShaderParameter(n,r.COMPILE_STATUS)?n:null},a=i(r.VERTEX_SHADER,`
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`),o=i(r.FRAGMENT_SHADER,`
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec2 uLens;
uniform float uR;

float ink(vec2 p) { return texture2D(uTex, p / uRes).a; }

void main() {
  vec2 p = gl_FragCoord.xy;
  vec2 d = p - uLens;
  float r = length(d) / uR;
  float a = ink(p);
  vec3 col = vec3(a);

  if (r < 1.0) {
    vec2 n = d / max(length(d), 0.0001);
    float k = mix(0.58, 1.02, pow(r, 2.4));
    vec2 q = uLens + d * k;
    float ca = 0.045 * pow(r, 2.5) * uR;
    float R = ink(q + n * ca);
    float G = ink(q);
    float B = ink(q - n * ca);
    vec3 text = vec3(R, G, B);

    vec3 glass = mix(vec3(0.16, 0.16, 0.19), vec3(0.07, 0.07, 0.09), r);
    vec3 c = mix(glass, vec3(1.0), text);

    float rim = smoothstep(0.8, 1.0, r);
    c += vec3(0.78, 0.84, 1.0) * rim * 0.32;
    float ang = atan(d.y, d.x);
    c += vec3(0.55, 0.75, 1.0) * smoothstep(0.92, 1.0, r) * max(0.0, sin(ang + 0.6)) * 0.35;
    c += vec3(1.0, 0.72, 0.5) * smoothstep(0.92, 1.0, r) * max(0.0, -sin(ang + 0.6)) * 0.3;

    vec2 h = d / uR - vec2(-0.34, 0.42);
    c += exp(-dot(h, h) * 22.0) * 0.55;
    vec2 h2 = d / uR - vec2(0.42, -0.46);
    c += exp(-dot(h2, h2) * 60.0) * 0.18;

    float line = smoothstep(0.955, 0.98, r) * (1.0 - smoothstep(0.985, 1.0, r));
    c += line * 0.55;

    float inside = 1.0 - smoothstep(0.993, 1.0, r);
    col = mix(col, c, inside);
    a = mix(a, 1.0, inside);
  } else {
    float sh = exp(-(r - 1.0) * 7.0) * 0.45;
    col *= 1.0 - sh;
    a = max(a, sh);
  }
  gl_FragColor = vec4(col, a);
}
`);if(!a||!o)return;let s=r.createProgram();if(r.attachShader(s,a),r.attachShader(s,o),r.linkProgram(s),!r.getProgramParameter(s,r.LINK_STATUS))return;r.useProgram(s);let c=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,c),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),r.STATIC_DRAW);let l=r.getAttribLocation(s,`aPos`);r.enableVertexAttribArray(l),r.vertexAttribPointer(l,2,r.FLOAT,!1,0,0);let u=r.getUniformLocation(s,`uRes`),d=r.getUniformLocation(s,`uLens`),f=r.getUniformLocation(s,`uR`),p=r.createTexture();r.bindTexture(r.TEXTURE_2D,p),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let m=document.createElement(`canvas`),h=m.getContext(`2d`),g=1,_=100,v=()=>{let i=e.getBoundingClientRect();g=Math.min(window.devicePixelRatio||1,2);let a=Math.max(1,Math.round(i.width*g)),o=Math.max(1,Math.round(i.height*g));t.width=m.width=a,t.height=m.height=o,r.viewport(0,0,a,o);let s=getComputedStyle(n),c=parseFloat(s.fontSize)*g,l=n.dataset.amount??`7+`;h.clearRect(0,0,a,o),h.fillStyle=`#fff`,h.textAlign=`center`,h.textBaseline=`middle`,h.font=`800 ${c}px ${s.fontFamily}`,h.letterSpacing=`${-.055*c}px`;let u=n.getBoundingClientRect(),d=(u.left-i.left+u.width/2)*g,f=(u.top-i.top+u.height/2)*g;h.fillText(l,d,f+c*.04),r.bindTexture(r.TEXTURE_2D,p),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,m),_=Math.max(60,c*.36)},y={x:0,y:0,vx:0,vy:0},b=null,x=0,S=!1,C=0,w=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,T=()=>{r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.uniform2f(u,t.width,t.height),r.uniform2f(d,y.x*g,t.height-y.y*g),r.uniform1f(f,_),r.drawArrays(r.TRIANGLES,0,6)},E=t=>{C=0;let n=e.getBoundingClientRect(),r,i;if(b&&t-x<2500)r=b.x,i=b.y;else{let e=t/1e3;r=n.width/2+Math.sin(e*.55)*n.width*.16,i=n.height/2+Math.sin(e*.9)*n.height*.12}let a=.07,o=.78;y.vx=(y.vx+(r-y.x)*a)*o,y.vy=(y.vy+(i-y.y)*a)*o,y.x+=y.vx,y.y+=y.vy,T(),S&&!document.hidden&&(C=requestAnimationFrame(E))},D=()=>{!C&&!w&&(C=requestAnimationFrame(E))};e.addEventListener(`pointermove`,t=>{let n=e.getBoundingClientRect();b={x:t.clientX-n.left,y:t.clientY-n.top},x=performance.now()}),e.addEventListener(`pointerleave`,()=>{x=0});let O=()=>{v();let t=e.getBoundingClientRect();y.x||(y.x=t.width*.58,y.y=t.height*.5),T(),e.setAttribute(`data-glass`,``)};document.fonts.ready.then(()=>{O(),new ResizeObserver(()=>{v(),T()}).observe(e),new IntersectionObserver(([e])=>{S=e.isIntersecting,S&&D()}).observe(e),document.addEventListener(`visibilitychange`,()=>{!document.hidden&&S&&D()})})}e();