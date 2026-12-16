/**
 * Lente de vidro sobre o número grande: o texto é desenhado numa textura e um
 * shader aplica refração esférica, aberração cromática, reflexo e borda.
 * A lente segue o cursor com mola; sem cursor, passeia sozinha.
 */

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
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
`;

export function initLens() {
  const stage = document.querySelector<HTMLElement>("[data-lens-stage]");
  const canvas = stage?.querySelector<HTMLCanvasElement>("[data-lens]");
  const amount = stage?.querySelector<HTMLElement>(".amount");
  if (!stage || !canvas || !amount) return;
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true });
  if (!gl) return;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return;
  const program = gl.createProgram()!;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, "uRes");
  const uLens = gl.getUniformLocation(program, "uLens");
  const uR = gl.getUniformLocation(program, "uR");

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

  const text = document.createElement("canvas");
  const tctx = text.getContext("2d")!;
  let dpr = 1;
  let radius = 100;

  const paintText = () => {
    const rect = stage.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    canvas.width = text.width = w;
    canvas.height = text.height = h;
    gl.viewport(0, 0, w, h);

    const cs = getComputedStyle(amount);
    const size = parseFloat(cs.fontSize) * dpr;
    const label = amount.dataset.amount ?? "7+";
    tctx.clearRect(0, 0, w, h);
    tctx.fillStyle = "#fff";
    tctx.textAlign = "center";
    tctx.textBaseline = "middle";
    tctx.font = `800 ${size}px ${cs.fontFamily}`;
    (tctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${-0.055 * size}px`;
    const a = amount.getBoundingClientRect();
    const cx = (a.left - rect.left + a.width / 2) * dpr;
    const cy = (a.top - rect.top + a.height / 2) * dpr;
    tctx.fillText(label, cx, cy + size * 0.04);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, text);
    radius = Math.max(60, size * 0.36);
  };

  // posição da lente (px CSS dentro do palco)
  const pos = { x: 0, y: 0, vx: 0, vy: 0 };
  let target: { x: number; y: number } | null = null;
  let lastPointer = 0;
  let visible = false;
  let raf = 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const draw = () => {
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uLens, pos.x * dpr, canvas.height - pos.y * dpr);
    gl.uniform1f(uR, radius);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  };

  const frame = (now: number) => {
    raf = 0;
    const rect = stage.getBoundingClientRect();
    let tx: number;
    let ty: number;
    if (target && now - lastPointer < 2500) {
      tx = target.x;
      ty = target.y;
    } else {
      const t = now / 1000;
      tx = rect.width / 2 + Math.sin(t * 0.55) * rect.width * 0.16;
      ty = rect.height / 2 + Math.sin(t * 0.9) * rect.height * 0.12;
    }
    // mola
    const k = 0.07;
    const damp = 0.78;
    pos.vx = (pos.vx + (tx - pos.x) * k) * damp;
    pos.vy = (pos.vy + (ty - pos.y) * k) * damp;
    pos.x += pos.vx;
    pos.y += pos.vy;
    draw();
    if (visible && !document.hidden) raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (!raf && !reduced) raf = requestAnimationFrame(frame);
  };

  stage.addEventListener("pointermove", (e) => {
    const rect = stage.getBoundingClientRect();
    target = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    lastPointer = performance.now();
  });
  stage.addEventListener("pointerleave", () => {
    lastPointer = 0;
  });

  const setup = () => {
    paintText();
    const rect = stage.getBoundingClientRect();
    if (!pos.x) {
      pos.x = rect.width * 0.58;
      pos.y = rect.height * 0.5;
    }
    draw();
    stage.setAttribute("data-glass", "");
  };

  document.fonts.ready.then(() => {
    setup();
    new ResizeObserver(() => {
      paintText();
      draw();
    }).observe(stage);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    }).observe(stage);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && visible) start();
    });
  });
}
