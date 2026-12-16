/**
 * Ícones de interface animados. A geometria vem do Lucide (ISC); cada ícone é
 * quebrado em partes e cada parte recebe um "gesto" (data-m) que roda no hover
 * do botão/link que o contém. Ver src/styles/icons.css.
 *
 * Gestos: nod, tilt, trace, lid, up, down, left, right, turn, spark, launch,
 * hop, buzz, blink, wave, dot, zoom, flip, swing.
 */

type Attrs = Record<string, string | number>;
export interface IconPart {
  tag: "path" | "circle" | "rect" | "line" | "ellipse" | "polyline";
  attrs: Attrs;
  m?: string;
  delay?: number;
}

const p = (d: string, m?: string, delay?: number): IconPart => ({ tag: "path", attrs: { d }, m, delay });
const c = (cx: number, cy: number, r: number, m?: string, delay?: number): IconPart => ({
  tag: "circle",
  attrs: { cx, cy, r },
  m,
  delay,
});
const r = (attrs: Attrs, m?: string): IconPart => ({ tag: "rect", attrs, m });

const iconDefs = {
  user: [p("M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"), c(12, 7, 4, "nod")],
  message: [
    p(
      "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
      "tilt",
    ),
    c(8, 11, 0.6, "dot", 0),
    c(12, 11, 0.6, "dot", 1),
    c(16, 11, 0.6, "dot", 2),
  ],
  activity: [
    p(
      "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      "trace",
    ),
  ],
  folder: [
    p("M2 9V5a2 2 0 0 1 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H20a2 2 0 0 1 2 2v2"),
    p("M2 9h20v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z", "lid"),
  ],
  briefcase: [p("M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2", "up"), r({ width: 20, height: 14, x: 2, y: 6, rx: 2 }), p("M2 12h20", "flip")],
  mail: [r({ x: 2, y: 4, width: 20, height: 16, rx: 2 }), p("m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", "flip")],
  terminal: [p("m7 11 2-2-2-2", "right"), p("M11 13h4", "blink"), r({ width: 18, height: 18, x: 3, y: 3, rx: 2 })],
  settings: [
    {
      tag: "path",
      attrs: {
        d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
      },
      m: "turn",
    },
    c(12, 12, 3),
  ],
  sparkles: [
    p(
      "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
      "spark",
    ),
    p("M20 2v4", "zoom"),
    p("M22 4h-4", "zoom"),
    c(4, 20, 2, "zoom", 1),
  ],
  help: [c(12, 12, 10), p("M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5", "swing"), p("M12 17h.01", "hop")],
  download: [p("M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"), p("M12 15V3", "down"), p("m7 10 5 5 5-5", "down")],
  "arrow-right": [p("M5 12h14", "right"), p("m12 5 7 7-7 7", "right")],
  "arrow-up-right": [p("M7 7h10v10", "launch"), p("M7 17 17 7", "launch")],
  "arrow-up": [p("m5 12 7-7 7 7", "up"), p("M12 19V5", "up")],
  code: [p("m16 18 6-6-6-6", "right"), p("m8 6-6 6 6 6", "left")],
  layers: [
    p("M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z", "up"),
    p("M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"),
    p("M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17", "down"),
  ],
  send: [
    p("M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z", "launch"),
    p("M20.7 3.3 9.34 14.66", "launch"),
  ],
  search: [p("m21 21-4.34-4.34", "zoom"), c(11, 11, 8, "nod")],
  plus: [p("M5 12h14", "turn"), p("M12 5v14", "turn")],
  phone: [
    p(
      "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      "buzz",
    ),
  ],
  pin: [
    p("M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0", "hop"),
    c(12, 10, 3, "hop"),
  ],
  file: [
    p("M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"),
    p("M14 2v5a1 1 0 0 0 1 1h5"),
    p("M10 9H8", "trace", 0),
    p("M16 13H8", "trace", 1),
    p("M16 17H8", "trace", 2),
  ],
  check: [p("M20 6 9 17l-5-5", "trace")],
  "chevron-down": [p("m6 9 6 6 6-6", "down")],
  "chevron-left": [p("m15 18-6-6 6-6", "left")],
  "chevron-right": [p("m9 18 6-6-6-6", "right")],
  panel: [r({ width: 18, height: 18, x: 3, y: 3, rx: 2 }), p("M9 3v18", "left")],
  mic: [p("M12 19v3"), p("M19 10v2a7 7 0 0 1-14 0v-2"), r({ x: 9, y: 2, width: 6, height: 13, rx: 3 }, "up")],
  audio: [
    p("M2 10v3", "wave", 0),
    p("M6 6v11", "wave", 1),
    p("M10 3v18", "wave", 2),
    p("M14 8v7", "wave", 3),
    p("M18 5v13", "wave", 4),
    p("M22 10v3", "wave", 5),
  ],
  pause: [r({ x: 14, y: 3, width: 5, height: 18, rx: 1 }, "up"), r({ x: 5, y: 3, width: 5, height: 18, rx: 1 }, "down")],
  play: [p("M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z", "right")],
  lock: [r({ width: 18, height: 11, x: 3, y: 11, rx: 2 }), p("M7 11V7a5 5 0 0 1 10 0v4", "up")],
  cloud: [p("M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9", "right")],
  copy: [r({ width: 14, height: 14, x: 8, y: 8, rx: 2 }, "launch"), p("M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2")],
  expand: [p("M15 3h6v6", "launch"), p("m21 3-7 7", "launch"), p("m3 21 7-7", "land"), p("M9 21H3v-6", "land")],
  hash: [
    { tag: "line", attrs: { x1: 4, x2: 20, y1: 9, y2: 9 }, m: "right" },
    { tag: "line", attrs: { x1: 4, x2: 20, y1: 15, y2: 15 }, m: "left" },
    { tag: "line", attrs: { x1: 10, x2: 8, y1: 3, y2: 21 } },
    { tag: "line", attrs: { x1: 16, x2: 14, y1: 3, y2: 21 } },
  ],
  "user-plus": [
    p("M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"),
    c(9, 7, 4, "nod"),
    { tag: "line", attrs: { x1: 19, x2: 19, y1: 8, y2: 14 }, m: "turn" },
    { tag: "line", attrs: { x1: 22, x2: 16, y1: 11, y2: 11 }, m: "turn" },
  ],
  zap: [
    p(
      "M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z",
      "buzz",
    ),
  ],
  branch: [p("M15 6a9 9 0 0 0-9 9V3", "trace"), c(18, 6, 3, "zoom"), c(6, 18, 3)],
  rocket: [
    p("M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"),
    p("M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09", "land"),
    p("M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z", "launch"),
    p("M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"),
  ],
  database: [
    { tag: "ellipse", attrs: { cx: 12, cy: 5, rx: 9, ry: 3 }, m: "up" },
    p("M3 5v14a9 3 0 0 0 18 0V5"),
    p("M3 12a9 3 0 0 0 18 0", "down"),
  ],
  heart: [
    p(
      "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
      "zoom",
    ),
  ],
  more: [c(12, 12, 1, "dot", 1), c(19, 12, 1, "dot", 2), c(5, 12, 1, "dot", 0)],
  globe: [c(12, 12, 10), p("M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", "flip"), p("M2 12h20")],
  inbox: [
    { tag: "polyline", attrs: { points: "22 12 16 12 14 15 10 15 8 12 2 12" }, m: "down" },
    p("M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11"),
  ],
  menu: [p("M4 6h16", "right"), p("M4 12h16", "left"), p("M4 18h16", "right")],
  close: [p("M18 6 6 18", "turn"), p("m6 6 12 12", "turn")],
  graduation: [
    p(
      "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
      "hop",
    ),
    p("M22 10v6", "swing"),
    p("M6 12.5V16a6 3 0 0 0 12 0v-3.5"),
  ],
  github: [
    p(
      "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
      "nod",
    ),
    p("M9 18c-4.51 2-5-2-7-2", "swing"),
  ],
  linkedin: [
    p("M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z", "up"),
    r({ width: 4, height: 12, x: 2, y: 9 }),
    c(4, 4, 2, "hop"),
  ],
  whatsapp: [
    p("M7.9 20A9 9 0 1 0 4 16.1L2 22Z", "tilt"),
    c(8, 12, 0.6, "dot", 0),
    c(12, 12, 0.6, "dot", 1),
    c(16, 12, 0.6, "dot", 2),
  ],
  scan: [
    p("M3 7V5a2 2 0 0 1 2-2h2", "land"),
    p("M17 3h2a2 2 0 0 1 2 2v2", "launch"),
    p("M21 17v2a2 2 0 0 1-2 2h-2", "launch"),
    p("M7 21H5a2 2 0 0 1-2-2v-2", "land"),
    p("M8 14s1.5 2 4 2 4-2 4-2", "nod"),
    p("M9 9h.01", "blink"),
    p("M15 9h.01", "blink"),
  ],
  container: [
    p("M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z"),
    p("M10 21.9V14L2.1 9.1", "trace"),
    p("m10 14 11.9-6.9", "trace"),
    p("M14 19.8v-8.1", "wave", 1),
    p("M18 17.5V9.4", "wave", 2),
  ],
  card: [r({ width: 20, height: 14, x: 2, y: 5, rx: 2 }, "tilt"), { tag: "line", attrs: { x1: 2, x2: 22, y1: 10, y2: 10 } }, p("M6 14h2", "right")],
  bag: [p("M16 10a4 4 0 0 1-8 0", "nod"), p("M3.103 6.034h17.794"), p("M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z")],
  dna: [
    p("M2 15c6.667-6 13.333 0 20-6", "trace"),
    p("M9 22c1.798-1.998 2.518-3.995 2.807-5.993", "trace", 1),
    p("M15 2c-1.798 1.998-2.518 3.995-2.807 5.993", "trace", 1),
    p("m17 6-2.891-2.891", "zoom", 2),
    p("m7 18 2.891 2.891", "zoom", 2),
    p("m14 8-1.5-1.5", "zoom", 3),
    p("m10 16 1.5 1.5", "zoom", 3),
  ],
  radio: [
    p("M4.9 16.1C1 12.2 1 5.8 4.9 1.9", "left"),
    p("M7.8 4.7a6.14 6.14 0 0 0-.8 7.5", "left", 1),
    c(12, 9, 2, "zoom"),
    p("M16.2 4.8c2 2 2.26 5.11.8 7.47", "right", 1),
    p("M19.1 1.9a9.96 9.96 0 0 1 0 14.1", "right"),
    p("M9.5 18h5"),
    p("m8 22 4-11 4 11"),
  ],
  route: [p("M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15", "trace"), c(18, 19, 3, "zoom", 2), c(6, 5, 3, "zoom")],
  "panel-right": [r({ width: 18, height: 18, x: 3, y: 3, rx: 2 }), p("M15 3v18", "right")],
  pin2: [
    p("M12 17v5", "down"),
    p("M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z", "tilt"),
  ],
  filter: [p("M2 5h20", "left"), p("M6 12h12", "right"), p("M9 19h6", "left")],
  "circle-check": [c(12, 12, 10), p("m16 9-5.5 5.5L8 12", "trace")],
  clock: [c(12, 12, 10), p("M12 6v6l4 2", "turn")],
  eye: [p("M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0", "flip"), c(12, 12, 3, "right")],
  gauge: [p("m12 14 4-4", "swing"), p("M3.34 19a10 10 0 1 1 17.32 0")],
  smartphone: [r({ x: 6, y: 2, width: 12, height: 20, rx: 2 }, "buzz"), p("M12 18h.01")],
  server: [
    r({ width: 20, height: 8, x: 2, y: 2, rx: 2 }, "right"),
    r({ width: 20, height: 8, x: 2, y: 14, rx: 2 }, "left"),
    { tag: "line", attrs: { x1: 6, x2: 6.01, y1: 6, y2: 6 }, m: "blink" },
    { tag: "line", attrs: { x1: 6, x2: 6.01, y1: 18, y2: 18 }, m: "blink" },
  ],
  chart: [p("M3 3v16a2 2 0 0 0 2 2h16"), p("M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7", "trace")],
  workflow: [r({ width: 8, height: 8, x: 3, y: 3, rx: 2 }, "land"), p("M7 11v4a2 2 0 0 0 2 2h4", "trace"), r({ width: 8, height: 8, x: 13, y: 13, rx: 2 }, "launch")],
  signal: [p("M2 20h.01"), p("M7 20v-4", "wave", 0), p("M12 20v-8", "wave", 1), p("M17 20V8", "wave", 2), p("M22 4v16", "wave", 3)],
  wifi: [p("M12 20h.01", "hop"), p("M8.5 16.429a5 5 0 0 1 7 0", "zoom", 0), p("M5 12.859a10 10 0 0 1 14 0", "zoom", 1), p("M2 8.82a15 15 0 0 1 20 0", "zoom", 2)],
} satisfies Record<string, IconPart[]>;

export type IconName = keyof typeof iconDefs;
export const icons: Record<IconName, IconPart[]> = iconDefs;
