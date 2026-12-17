/**
 * Feixe de laser do hero (WebGL). Sai do botão "Contato" do header, desce até a
 * borda superior da janela do app e, no impacto, espalha um clarão que "acende"
 * a prévia. Renderiza só enquanto o hero está visível.
 */

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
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
`;

const easeIn = (x: number) => x * x * x;
const easeOutBack = (x: number) => {
  const c1 = 1.4;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(shader));
    return null;
  }
  return shader;
}

export function initBeam() {
  const host = document.querySelector<HTMLElement>("[data-beam]");
  const canvas = host?.querySelector("canvas");
  const wrap = document.querySelector<HTMLElement>("[data-preview-wrap]");
  const preview = wrap?.querySelector<HTMLElement>("[data-preview]");
  const source = document.querySelector<HTMLElement>("[data-beam-source]");
  if (!host || !canvas || !wrap || !preview) return;

  const light = () => {
    if (wrap.hasAttribute("data-lit")) return;
    wrap.setAttribute("data-lit", "");
    wrap.dispatchEvent(new CustomEvent("preview:lit"));
  };

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) {
    light();
    return;
  }

  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) {
    light();
    return;
  }
  const program = gl.createProgram()!;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    light();
    return;
  }
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const u = (name: string) => gl.getUniformLocation(program, name);
  const uRes = u("uRes");
  const uScale = u("uScale");
  const uTime = u("uTime");
  const uSource = u("uSource");
  const uHead = u("uHead");
  const uImpact = u("uImpact");
  const uFlare = u("uFlare");
  const uColor = u("uColor");
  const uAvoid = u("uAvoid");
  const avoid = Array.from(document.querySelectorAll<HTMLElement>("[data-beam-avoid]")).slice(0, 3);
  const avoidRects = new Float32Array(12);
  const range = document.createRange();
  gl.uniform3f(uColor, 164 / 255, 108 / 255, 245 / 255);

  let scale = 1;
  const resize = () => {
    scale = Math.min(window.devicePixelRatio || 1, 1.25);
    const rect = host.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(rect.width * scale));
    canvas.height = Math.max(1, Math.round(rect.height * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  new ResizeObserver(resize).observe(host);

  // geometria em px CSS relativa ao canvas
  const geometry = () => {
    const c = host.getBoundingClientRect();
    const p = preview.getBoundingClientRect();
    let sx = c.width * 0.78;
    let sy = 0;
    if (source && source.offsetParent !== null) {
      const s = source.getBoundingClientRect();
      sx = s.left + s.width / 2 - c.left;
      sy = s.bottom - c.top - 2;
    }
    // o feixe precisa cair sobre a janela
    sx = Math.min(Math.max(sx, p.left - c.left + 40), p.right - c.left - 40);
    avoidRects.fill(0);
    avoid.forEach((el, i) => {
      // caixa do texto em si (não do bloco inteiro), para não apagar o feixe à toa
      range.selectNodeContents(el);
      const r = range.getBoundingClientRect();
      avoidRects.set([r.left - c.left, r.top - c.top, r.right - c.left, r.bottom - c.top], i * 4);
    });
    return { sx, sy, impact: p.top - c.top };
  };

  const DELAY = 700;
  const TRAVEL = 620;
  const FLARE = 1300;
  let start = performance.now();
  let impacted = false;
  let running = false;
  let visible = true;

  const render = (now: number) => {
    const { sx, sy, impact } = geometry();
    const elapsed = reduced ? DELAY + TRAVEL + FLARE : now - start;
    const travel = Math.min(1, Math.max(0, (elapsed - DELAY) / TRAVEL));
    const head = travel <= 0 ? sy : sy + (impact - sy) * easeIn(travel);
    const flareT = Math.min(1, Math.max(0, (elapsed - DELAY - TRAVEL) / FLARE));
    const flare = flareT <= 0 ? 0 : easeOutBack(flareT);

    if (travel > 0 && source) source.setAttribute("data-beam-struck", "");
    if (travel >= 1 && !impacted) {
      impacted = true;
      light();
    }

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uScale, scale);
    gl.uniform1f(uTime, reduced ? 3.0 : now / 1000);
    gl.uniform2f(uSource, sx, sy);
    gl.uniform1f(uHead, Math.max(head, sy));
    gl.uniform1f(uImpact, impact);
    gl.uniform1f(uFlare, flare);
    gl.uniform4fv(uAvoid, avoidRects);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    if (!reduced && visible && !document.hidden) requestAnimationFrame(render);
    else running = false;
  };

  const play = () => {
    if (running) return;
    running = true;
    requestAnimationFrame(render);
  };

  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
    },
    { threshold: 0 },
  ).observe(host);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && visible) play();
  });
  window.addEventListener("resize", () => {
    if (reduced) render(performance.now());
  });

  if (reduced) {
    light();
    render(performance.now());
    return;
  }

  start = performance.now();
  play();
  // segurança: se algo travar, a janela acende mesmo assim
  window.setTimeout(light, DELAY + TRAVEL + 1500);
}
