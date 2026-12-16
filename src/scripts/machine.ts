/**
 * A "bancada": teclas trocam a stack; a tela de LED mostra uma carinha que olha
 * para o cursor (e escreve o nome da stack); o botão gira e muda a carga; a fila
 * imprime tarefas; os cabos se reconectam; o relógio flip mostra a hora local.
 */

type StackId = "node" | "react" | "java";

const STACKS: Record<StackId, { text: string; caption: string; tasks: string[]; cables: number[] }> = {
  node: {
    text: "NODE.JS",
    caption: "publica um evento com Node.js e NestJS.",
    tasks: ["Consumir orders.created", "Gravar no Postgres", "Notificar via MQTT"],
    cables: [1, 0, 2],
  },
  react: {
    text: "REACT",
    caption: "entrega um dashboard em React.",
    tasks: ["Renderizar o mapa da frota", "Rodar testes Playwright", "Deploy na Vercel"],
    cables: [0, 2, 1],
  },
  java: {
    text: "JAVA",
    caption: "sobe uma API em Java com Spring Boot.",
    tasks: ["Expor endpoints REST", "Rodar testes JUnit", "Publicar no RabbitMQ"],
    cables: [2, 1, 0],
  },
};

/* fonte bitmap 5×7 */
const FONT: Record<string, string> = {
  A: "01110100011000111111100011000110001",
  C: "01110100011000010000100001000101110",
  D: "11110100011000110001100011000111110",
  E: "11111100001000011110100001000011111",
  H: "10001100011000111111100011000110001",
  I: "01110001000010000100001000010001110",
  J: "00111000100001000010000101001001100",
  N: "10001100011100110101100111000110001",
  O: "01110100011000110001100011000101110",
  P: "11110100011000111110100001000010000",
  R: "11110100011000111110101001001010001",
  S: "01111100001000001110000010000111110",
  T: "11111001000010000100001000010000100",
  V: "10001100011000110001100010101000100",
  Y: "10001100010101000100001000010000100",
  ".": "00000000000000000000000000110001100",
  "!": "00100001000010000100001000000000100",
  " ": "000000000000000000000",
};

function textColumns(text: string): boolean[][] {
  const cols: boolean[][] = [];
  for (const ch of text) {
    const bits = FONT[ch] ?? FONT[" "];
    const w = bits.length / 7;
    for (let x = 0; x < w; x++) {
      const col: boolean[] = [];
      for (let y = 0; y < 7; y++) col.push(bits[y * w + x] === "1");
      cols.push(col);
    }
    cols.push(new Array(7).fill(false));
  }
  return cols;
}

export function initMachine() {
  const root = document.querySelector<HTMLElement>("[data-machine]");
  if (!root) return;

  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let paused = reducedQuery.matches;
  let visible = false;
  let current: StackId = "node";

  /* ───── tela de LED ───── */
  const led = root.querySelector<HTMLCanvasElement>("[data-led]")!;
  const ctx = led.getContext("2d")!;
  const COLS = 30;
  const ROWS = 20;
  let gaze = { x: 0, y: 0 };
  let blinkUntil = 0;
  let nextBlink = performance.now() + 2500;
  let scroll: { cols: boolean[][]; start: number } | null = null;
  const sparkles = Array.from({ length: 5 }, () => ({ x: Math.random() * COLS, y: Math.random() * ROWS, p: Math.random() * 6 }));

  const sizeCanvas = (canvas: HTMLCanvasElement) => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
  };

  function drawLed(now: number) {
    const w = led.width;
    const h = led.height;
    const pitch = Math.min(w / COLS, h / ROWS);
    const ox = (w - pitch * COLS) / 2;
    const oy = (h - pitch * ROWS) / 2;
    const lit = new Map<string, string>();
    const on = (x: number, y: number, color = "#d6adf2") => {
      if (x >= 0 && y >= 0 && x < COLS && y < ROWS) lit.set(`${x},${y}`, color);
    };

    if (scroll) {
      const speed = 0.018; // colunas por ms
      const offset = Math.floor((now - scroll.start) * speed);
      const total = scroll.cols.length + COLS;
      if (offset > total) scroll = null;
      else {
        for (let x = 0; x < COLS; x++) {
          const col = scroll.cols[x - COLS + offset];
          if (!col) continue;
          for (let y = 0; y < 7; y++) if (col[y]) on(x, 7 + y);
        }
      }
    }

    if (!scroll) {
      if (now > nextBlink) {
        blinkUntil = now + 150;
        nextBlink = now + 2200 + Math.random() * 3500;
      }
      const blinking = now < blinkUntil;
      const gx = Math.round(gaze.x);
      const gy = Math.round(gaze.y);
      const eye = (cx: number) => {
        if (blinking) {
          for (let x = 0; x < 4; x++) on(cx + x + gx, 9 + gy);
          return;
        }
        for (let y = 0; y < 5; y++) for (let x = 0; x < 4; x++) {
          const corner = (y === 0 || y === 4) && (x === 0 || x === 3);
          if (!corner) on(cx + x + gx, 6 + y + gy);
        }
      };
      eye(8);
      eye(18);
      // boca
      for (let x = 13; x <= 16; x++) on(x + gx, 14 + gy, "#d6adf2");
      on(12 + gx, 13 + gy);
      on(17 + gx, 13 + gy);
      // bochechas
      for (let x = 0; x < 3; x++) {
        on(5 + x + gx, 13 + gy, "#ff8a7a");
        on(22 + x + gx, 13 + gy, "#ff8a7a");
      }
      // brilhinhos
      for (const s of sparkles) {
        const a = Math.sin(now / 600 + s.p);
        if (a > 0.6) on(Math.floor(s.x), Math.floor(s.y), "#8a6aa8");
      }
    }

    ctx.clearRect(0, 0, w, h);
    const r = pitch * 0.36;
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        const color = lit.get(`${x},${y}`);
        const cx = ox + x * pitch + pitch / 2;
        const cy = oy + y * pitch + pitch / 2;
        ctx.beginPath();
        ctx.arc(cx, cy, color ? r * 1.15 : r * 0.8, 0, Math.PI * 2);
        if (color) {
          ctx.fillStyle = color;
          ctx.shadowColor = color;
          ctx.shadowBlur = pitch * 0.9;
        } else {
          ctx.fillStyle = "rgba(255,255,255,0.045)";
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      }
    }
    ctx.shadowBlur = 0;
  }

  window.addEventListener(
    "pointermove",
    (e) => {
      const r = led.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      gaze = { x: Math.max(-2, Math.min(2, dx / 160)), y: Math.max(-1.5, Math.min(1.5, dy / 160)) };
    },
    { passive: true },
  );

  /* ───── grade do alto-falante + botão ───── */
  const grill = root.querySelector<HTMLCanvasElement>("[data-grill]")!;
  const gctx = grill.getContext("2d")!;
  const knob = root.querySelector<HTMLElement>("[data-knob]")!;
  const loadLabel = root.querySelector<HTMLElement>("[data-load]")!;
  let load = 0.55;

  const setLoad = (value: number) => {
    load = Math.max(0, Math.min(1, value));
    knob.style.setProperty("--angle", `${-135 + load * 270}deg`);
    knob.setAttribute("aria-valuenow", String(Math.round(load * 100)));
    const rps = 200 + load * 1800;
    loadLabel.textContent = rps >= 1000 ? `${(rps / 1000).toFixed(1)}k` : String(Math.round(rps));
  };
  setLoad(load);

  let dragging = false;
  const angleFromEvent = (e: PointerEvent) => {
    const r = knob.getBoundingClientRect();
    const a = (Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180) / Math.PI;
    return Math.max(-135, Math.min(135, a));
  };
  knob.addEventListener("pointerdown", (e) => {
    dragging = true;
    knob.setPointerCapture(e.pointerId);
    setLoad((angleFromEvent(e) + 135) / 270);
  });
  knob.addEventListener("pointermove", (e) => {
    if (dragging) setLoad((angleFromEvent(e) + 135) / 270);
  });
  knob.addEventListener("pointerup", () => (dragging = false));
  knob.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      setLoad(load - Math.sign(e.deltaY) * 0.05);
    },
    { passive: false },
  );
  knob.addEventListener("keydown", (e) => {
    if (["ArrowUp", "ArrowRight"].includes(e.key)) setLoad(load + 0.05);
    else if (["ArrowDown", "ArrowLeft"].includes(e.key)) setLoad(load - 0.05);
    else return;
    e.preventDefault();
  });

  function drawGrill(now: number) {
    const w = grill.width;
    const h = grill.height;
    gctx.clearRect(0, 0, w, h);
    const pitch = Math.max(6, h / 9);
    const rows = Math.floor(h / pitch);
    const cols = Math.floor(w / pitch);
    const cxm = cols / 2;
    const cym = rows / 2;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const px = (w - cols * pitch) / 2 + x * pitch + pitch / 2 + (y % 2 ? pitch / 2 : 0);
        if (px > w - pitch / 3) continue;
        const py = (h - rows * pitch) / 2 + y * pitch + pitch / 2;
        const d = Math.hypot((x - cxm) / cxm, (y - cym) / cym);
        if (d > 1.05) continue;
        const wave = 0.5 + 0.5 * Math.sin(now / (260 - load * 140) - d * 6);
        const level = load * 0.9 + 0.1;
        const litOn = wave * level > d * 0.55;
        gctx.beginPath();
        gctx.arc(px, py, pitch * 0.3, 0, Math.PI * 2);
        gctx.fillStyle = litOn ? `rgba(255, 236, 170, ${0.55 + wave * 0.45})` : "rgba(60, 22, 4, 0.55)";
        gctx.fill();
      }
    }
  }

  /* ───── fila de jobs ───── */
  const receipt = root.querySelector<HTMLElement>("[data-receipt]")!;
  const list = root.querySelector<HTMLUListElement>("[data-tasks]")!;
  let taskTimers: number[] = [];

  const printTasks = (id: StackId) => {
    taskTimers.forEach((t) => window.clearTimeout(t));
    taskTimers = [];
    list.innerHTML = STACKS[id].tasks.map((t) => `<li><span>${t}</span><span class="box"></span></li>`).join("");
    if (paused) {
      list.querySelectorAll("li").forEach((li) => li.setAttribute("data-done", ""));
      receipt.style.setProperty("--print", "0%");
      return;
    }
    receipt.animate([{ transform: "translateY(-100%)" }, { transform: "translateY(0)" }], {
      duration: 700,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    });
    list.querySelectorAll("li").forEach((li, i) => {
      taskTimers.push(window.setTimeout(() => li.setAttribute("data-done", ""), 900 + i * 550));
    });
  };

  /* ───── cabos ───── */
  const cablePaths = Array.from(root.querySelectorAll<SVGPathElement>("[data-cable-paths] .cable"));
  const shadowPaths = Array.from(root.querySelectorAll<SVGPathElement>("[data-cable-paths] .cable-shadow"));
  const XS = [44, 120, 196];
  let cableFrom = [...STACKS.node.cables];
  let cableAnim = 0;

  const drawCables = (targets: number[], t: number) => {
    targets.forEach((to, i) => {
      // índice fracionário do conector de destino → posição x (conectores igualmente espaçados)
      const index = cableFrom[i] + (to - cableFrom[i]) * t;
      const x1 = XS[i];
      const x2 = XS[0] + (XS[2] - XS[0]) * (index / 2);
      const sag = (i - 1) * 14;
      const d = `M${x1} 20 C${x1} ${70 + sag} ${x2} ${54 - sag} ${x2} 104`;
      cablePaths[i].setAttribute("d", d);
      shadowPaths[i].setAttribute("d", d);
    });
  };

  const rewire = (id: StackId) => {
    const targets = STACKS[id].cables;
    cancelAnimationFrame(cableAnim);
    if (paused) {
      cableFrom = [...targets];
      drawCables(targets, 1);
      return;
    }
    const start = performance.now();
    const from = [...cableFrom];
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / 650);
      const e = 1 - Math.pow(1 - p, 3);
      cableFrom = from;
      drawCables(targets, e);
      if (p < 1) cableAnim = requestAnimationFrame(step);
      else cableFrom = [...targets];
    };
    cableAnim = requestAnimationFrame(step);
  };
  drawCables(cableFrom, 1);

  /* ───── teclas ───── */
  const keys = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-key]"));
  const caption = root.querySelector<HTMLElement>("[data-caption]")!;

  const select = (id: StackId) => {
    current = id;
    keys.forEach((k) => k.setAttribute("aria-pressed", String(k.dataset.key === id)));
    caption.innerHTML = `<b>Deivison</b> ${STACKS[id].caption}`;
    scroll = { cols: textColumns(STACKS[id].text), start: performance.now() };
    printTasks(id);
    rewire(id);
  };

  keys.forEach((k) => k.addEventListener("click", () => select(k.dataset.key as StackId)));
  document.addEventListener("keydown", (e) => {
    if (!visible || e.metaKey || e.ctrlKey || e.altKey) return;
    const target = e.target as HTMLElement;
    if (target.closest("input, textarea, [contenteditable]")) return;
    const map: Record<string, StackId> = { "1": "node", "2": "react", "3": "java" };
    const id = map[e.key];
    if (id) select(id);
  });

  /* ───── relógio flip ───── */
  const digits = Array.from(root.querySelectorAll<HTMLElement>("[data-clock] .flip-digit"));
  const fmt = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit", hour12: false });
  const tick = () => {
    const value = fmt.format(new Date()).replace(/\D/g, "").padStart(4, "0");
    digits.forEach((d, i) => {
      if (d.textContent !== value[i]) {
        d.textContent = value[i];
        if (!paused) {
          d.removeAttribute("data-flip");
          void d.offsetWidth;
          d.setAttribute("data-flip", "");
        }
      }
    });
  };
  tick();
  window.setInterval(tick, 5000);

  /* ───── pausa ───── */
  const toggle = root.querySelector<HTMLButtonElement>("[data-motion-toggle]")!;
  const pauseButton = root.querySelector<HTMLButtonElement>("[data-motion-button]")!;
  const setPaused = (value: boolean) => {
    paused = value;
    root.toggleAttribute("data-paused", value);
    toggle.setAttribute("aria-pressed", String(!value));
    toggle.setAttribute("aria-label", value ? "Animações pausadas" : "Animações ligadas");
    pauseButton.setAttribute("aria-label", value ? "Retomar animações" : "Pausar animações");
    if (!value) loop();
  };
  toggle.addEventListener("click", () => setPaused(!paused));
  pauseButton.addEventListener("click", () => setPaused(!paused));

  /* ───── loop ───── */
  let raf = 0;
  const frame = (now: number) => {
    raf = 0;
    drawLed(now);
    drawGrill(now);
    if (visible && !paused && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const loop = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };

  const resize = () => {
    sizeCanvas(led);
    sizeCanvas(grill);
    drawLed(performance.now());
    drawGrill(performance.now());
  };
  new ResizeObserver(resize).observe(root);
  resize();

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) loop();
  }).observe(root);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) loop();
  });

  // estado inicial (sem animar o texto)
  printTasks(current);
  if (paused) setPaused(true);
}
