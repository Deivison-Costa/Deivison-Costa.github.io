/**
 * Olhos dos blobs: seguem o ponteiro (ou olham em volta quando ninguém mexe o
 * mouse) e piscam em intervalos aleatórios. Só processa os blobs visíveis.
 */
const MAX_OFFSET = 2.3; // px no viewBox 48
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

const visible = new Set<SVGSVGElement>();
let pointer: { x: number; y: number } | null = null;
let lastMove = 0;
let frame = 0;

function aim(blob: SVGSVGElement, tx: number, ty: number) {
  const rect = blob.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = tx - cx;
  const dy = ty - cy;
  const dist = Math.hypot(dx, dy) || 1;
  const reach = Math.min(1, dist / 260);
  blob.style.setProperty("--ex", `${((dx / dist) * MAX_OFFSET * reach).toFixed(2)}px`);
  blob.style.setProperty("--ey", `${((dy / dist) * MAX_OFFSET * reach * 0.8).toFixed(2)}px`);
}

function update() {
  frame = 0;
  if (!pointer) return;
  for (const blob of visible) aim(blob, pointer.x, pointer.y);
}

function wander() {
  // sem mouse por um tempo (ou toque): cada blob olha para um lado aleatório
  if (performance.now() - lastMove < 3500) return;
  for (const blob of visible) {
    if (Math.random() < 0.5) continue;
    const angle = Math.random() * Math.PI * 2;
    const k = Math.random() * MAX_OFFSET;
    blob.style.setProperty("--ex", `${(Math.cos(angle) * k).toFixed(2)}px`);
    blob.style.setProperty("--ey", `${(Math.sin(angle) * k * 0.7).toFixed(2)}px`);
  }
}

function scheduleBlink(blob: SVGSVGElement) {
  const wait = 1800 + Math.random() * 4200;
  window.setTimeout(() => {
    if (visible.has(blob) && !reduced.matches) {
      blob.setAttribute("data-blink", "");
      window.setTimeout(() => blob.removeAttribute("data-blink"), 140);
      // às vezes pisca duas vezes
      if (Math.random() < 0.2) {
        window.setTimeout(() => {
          blob.setAttribute("data-blink", "");
          window.setTimeout(() => blob.removeAttribute("data-blink"), 120);
        }, 260);
      }
    }
    scheduleBlink(blob);
  }, wait);
}

export function initBlobs(root: ParentNode = document) {
  const blobs = Array.from(root.querySelectorAll<SVGSVGElement>("svg[data-blob]:not([data-blob-ready])"));
  if (!blobs.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const blob = entry.target as SVGSVGElement;
        if (entry.isIntersecting) visible.add(blob);
        else visible.delete(blob);
      }
    },
    { rootMargin: "120px" },
  );

  for (const blob of blobs) {
    blob.setAttribute("data-blob-ready", "");
    io.observe(blob);
    scheduleBlink(blob);
  }
}

window.addEventListener(
  "pointermove",
  (event) => {
    if (event.pointerType === "touch") return;
    pointer = { x: event.clientX, y: event.clientY };
    lastMove = performance.now();
    if (!frame) frame = requestAnimationFrame(update);
  },
  { passive: true },
);

window.addEventListener(
  "scroll",
  () => {
    if (pointer && !frame) frame = requestAnimationFrame(update);
  },
  { passive: true },
);

window.setInterval(wander, 2200);
