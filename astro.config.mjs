// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  // URL pública (GitHub Pages). Gera canonical/OG corretos; troque se usar domínio próprio.
  site: "https://deivison-costa.github.io",
  compressHTML: true,
  build: {
    inlineStylesheets: "auto",
  },
});
