/** Revela elementos [data-reveal] (blur + translate) quando entram na tela. */
export function initReveal() {
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    for (const item of items) item.setAttribute("data-revealed", "");
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-revealed", "");
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0 },
  );
  for (const item of items) io.observe(item);
}
