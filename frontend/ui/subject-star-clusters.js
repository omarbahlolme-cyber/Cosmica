/* Shared subject contours with layered vector map artwork and deterministic stardust. */
const NS = "http://www.w3.org/2000/svg", TAU = Math.PI * 2;
export const GALAXY_PALETTES = {
  languages: ["#ffad68", "#a73513", "#fff0d0"], science: ["#81dcf3", "#176c92", "#e8faff"], computing: ["#79b7ff", "#254fb6", "#d3edff"],
  engineering: ["#ff8d79", "#942a34", "#ffe0c5"], humanities: ["#e5bd70", "#97702b", "#fff3d2"], health: ["#c3b9ff", "#5f4cb4", "#f1eaff"],
  earth: ["#75e3c6", "#147569", "#d2fff1"], business: ["#edc38b", "#825325", "#fff0d5"], arts: ["#ecadfa", "#8c3c9a", "#ffe1fb"],
};
const point = (value) => Number(value.toFixed(2));
const polygon = (points, close = true) => points.map(([x, y], i) => `${i ? "L" : "M"}${point(x)} ${point(y)}`).join("") + (close ? "Z" : "");
const oval = (rx, ry, rotation = 0, cx = 0, cy = 0) => polygon(Array.from({ length: 90 }, (_, i) => {
  const t = i / 90 * TAU, x = Math.cos(t) * rx, y = Math.sin(t) * ry;
  return [cx + x * Math.cos(rotation) - y * Math.sin(rotation), cy + x * Math.sin(rotation) + y * Math.cos(rotation)];
}));
const gear = polygon(Array.from({ length: 48 }, (_, i) => {
  const angle = i / 48 * TAU - Math.PI / 2, radius = [53, 53, 68, 68, 53, 53][i % 6];
  return [Math.cos(angle) * radius, Math.sin(angle) * radius];
}));
const SYMBOLS = {
  languages: { name: "translation-bubbles", paths: [
    "M-70-49H9Q21-49 21-37V7Q21 19 9 19H-31L-52 37V19H-70Q-82 19-82 7V-37Q-82-49-70-49Z",
    "M32-23H66Q79-23 79-10V35Q79 47 66 47H56V62L36 47H1Q-11 47-11 35V30",
    "M-60 5L-43-33L-26 5M-54-7H-32",
    "M32-7H62M47-16V-7M36-3Q41 17 64 30M59-3Q52 18 28 31",
  ] },
  science: { name: "atom", paths: [oval(76, 25), oval(76, 25, Math.PI / 3), oval(76, 25, -Math.PI / 3), oval(8, 8)] },
  computing: { name: "code-brackets", paths: ["M-34-43L-77 0L-34 43", "M34-43L77 0L34 43", "M19-54L-18 54"] },
  engineering: { name: "gear", paths: [gear, oval(24, 24)] },
  humanities: { name: "open-book", paths: [
    "M0-38C-23-55-48-58-75-46V39C-48 28-22 35 0 53C22 35 48 28 75 39V-46C48-58 23-55 0-38V53",
    "M-59-25Q-35-28-15-16M-59-5Q-35-8-15 4M-59 15Q-35 12-15 24",
    "M15-16Q35-28 59-25M15 4Q35-8 59-5M15 24Q35 12 59 15",
  ] },
  health: { name: "heart-pulse", paths: [
    "M0 58C-14 44-73 9-73-22C-73-60-23-69 0-35C23-69 73-60 73-22C73 9 14 44 0 58Z",
    "M-58-2H-30L-15-25L4 24L21-12H58",
  ] },
  earth: { name: "earth-globe", paths: [
    oval(63, 63),
    "M-47-40L-28-45L-12-35L-19-22L-8-9L-21 2L-40-5L-48-20L-60-19",
    "M-21 2L-6 12L-12 31L-26 52L-34 31L-31 13Z",
    "M3-52L15-40L33-44L48-28L59-13L42-4L25-12L15-4L18 13L2 27L-4 8L2-7L-7-17L6-32Z",
    "M37 28L54 24L51 34L42 45L32 39Z",
  ] },
  business: { name: "growth-chart", paths: [
    "M-72 50H78M-62 47V16H-37V47M-12 47V-7H13V47M38 47V-32H63V47",
    "M-71-9L64-68M39.84-68.37L64-68L47.85-50.04",
  ] },
  arts: { name: "artist-palette", paths: [
    "M77-8C78-47 34-66-10-62C-57-59-82-23-77 13C-71 51-28 65 3 52C22 43-3 31 11 18C24 6 38 24 53 18C68 13 78 6 77-8Z",
    oval(10, 10, 0, -47, -7), oval(10, 10, 0, -27, -35), oval(10, 10, 0, 10, -43), oval(10, 10, 0, 44, -25),
  ] },
};
function element(tag, attributes = {}) {
  const node = document.createElementNS(NS, tag);
  Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, String(value)));
  return node;
}
const dot = (x, y, radius) => {
  const r = point(radius);
  return `M${point(x - r)} ${point(y)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;
};
function randomSource(seed) {
  let value = seed | 0;
  return () => { value = (Math.imul(value, 1664525) + 1013904223) | 0; return (value >>> 0) / 4294967296; };
}
const normal = (random) => Math.sqrt(-2 * Math.log(Math.max(.0001, random()))) * Math.cos(TAU * random());
function radial(id, color, stops) {
  const gradient = element("radialGradient", { id });
  stops.forEach(([offset, opacity]) => gradient.append(element("stop", { offset, "stop-color": color, "stop-opacity": opacity })));
  return gradient;
}
/* Menus share the map illustration builder, including its gradients and depth. */
let menuIconSequence = 0;
export function createSubjectIcon(id) {
  if (SYMBOLS[id]) {
    const { svg } = createSubjectGalaxy(id, { seed: 12 }, "menu-icon-" + ++menuIconSequence);
    svg.classList.remove("cs-galaxy-art");
    svg.setAttribute("viewBox", "-110 -90 220 180");
    svg.querySelector(".cs-vector-emblem").classList.add("menu-symbol-art");
    return svg;
  }
  if (id !== "all") return null;
  const svg = element("svg", { viewBox: "-90 -75 180 150", "aria-hidden": "true", focusable: "false", "data-subject-symbol": "galaxy-map" });
  const prefix = "menu-universe-" + ++menuIconSequence;
  const defs = element("defs");
  const spiralLight = element("radialGradient", { id: prefix + "-arms", r: "65%" });
  [["0%", "#fff0d6"], ["28%", "#e2cbff"], ["65%", "#b09af1"], ["100%", "#62568f"]].forEach(([offset, color]) => spiralLight.append(element("stop", { offset, "stop-color": color })));
  defs.append(spiralLight, radial(prefix + "-glow", "#b5a0ff", [[0,.35],[.45,.15],[1,0]]));
  svg.append(defs);
  const group = element("g", { class: "menu-symbol-art" });
  group.append(element("ellipse", { rx: 79, ry: 53, fill: "url(#" + prefix + "-glow)" }));
  const spiral = element("g", { transform: "rotate(-22)" });
  for (let arm = 0; arm < 2; arm++) {
    const points = Array.from({ length: 90 }, (_, i) => {
      const t = i / 89 * 6.2, radius = 8 + t * 9;
      const angle = t + arm * Math.PI;
      return [Math.cos(angle) * radius, Math.sin(angle) * radius * .62];
    });
    const d = polygon(points, false);
    spiral.append(element("path", { d, fill: "none", stroke: "#463f70", "stroke-width": 11, "stroke-linecap": "round", transform: "translate(0 3)" }), element("path", { d, fill: "none", stroke: "url(#" + prefix + "-arms)", "stroke-width": 8, "stroke-linecap": "round" }));
  }
  group.append(spiral, element("circle", { r: 15, fill: "#ffcf86", opacity: .16 }), element("circle", { r: 9, fill: "#ffda9c" }), element("circle", { cx: -2, cy: -2, r: 4, fill: "#fff7df" }));
  [[-64,-37,2],[61,32,2.5],[42,-48,1.5]].forEach(([cx,cy,r]) => group.append(element("circle", { cx, cy, r, fill: "#e2d7ff", opacity: .8 })));
  svg.append(group);
  return svg;
}

export function createSubjectGalaxy(id, metadata, prefix) {
  const symbol = SYMBOLS[id];
  if (!symbol) throw new Error("Unknown subject galaxy: " + id);
  const [accent, shadow, coreColor] = GALAXY_PALETTES[id], random = randomSource(metadata.seed || 12);
  const svg = element("svg", { class: "cs-galaxy-art", viewBox: "-130 -90 260 180", "aria-hidden": "true", focusable: "false", preserveAspectRatio: "xMidYMid meet", "data-subject-symbol": symbol.name, xmlns: NS });
  const defs = element("defs"), haloId = `${prefix}-${id}-halo`, cloudId = `${prefix}-${id}-cloud`, mistId = `${prefix}-${id}-mist`;
  const mistColor = { languages: "#f78cab", science: "#a18cff", computing: "#65eadb", engineering: "#ffca7a", humanities: "#e799d2", health: "#77cfff", earth: "#75a8ff", business: "#ff987e", arts: "#82baff" }[id];
  defs.append(radial(haloId, accent, [[0,.32],[.4,.12],[1,0]]), radial(cloudId, shadow, [[0,.36],[.5,.12],[1,0]]), radial(mistId, mistColor, [[0,.28],[.4,.1],[1,0]])); svg.append(defs);
  const approach = element("g", { class: "cs-galaxy-approach" });
  const halo = element("ellipse", { cx: 0, cy: 0, rx: 125, ry: 84, fill: `url(#${haloId})` });
  const rotor = element("g", { class: "cs-galaxy-rotor" });
  rotor.append(element("ellipse", { cx: -17, cy: 9, rx: 110, ry: 61, fill: `url(#${cloudId})`, transform: "rotate(-23)" }));
  rotor.append(
    element("ellipse", { cx: -22, cy: -13, rx: 66, ry: 29, fill: `url(#${haloId})`, transform: "rotate(-24)" }),
    element("ellipse", { cx: 24, cy: 17, rx: 75, ry: 34, fill: `url(#${mistId})`, opacity: .45, transform: "rotate(-24)" }),
  );
  let field = "", arms = "";
  for (let i = 0; i < 280; i++) {
    const angle = random() * TAU, radius = 30 + Math.sqrt(random()) * 94;
    field += dot(Math.cos(angle) * radius, Math.sin(angle) * radius * .61, .18 + random() * .4);
  }
  for (let i = 0; i < 200; i++) {
    const t = random(), arm = i % 2 ? Math.PI : 0, angle = arm + t * 2.5 + .6, radius = 68 + t * 48;
    arms += dot(Math.cos(angle) * radius + normal(random) * 4, Math.sin(angle) * radius * .56 + normal(random) * 3, .2 + random() * .45);
  }
  rotor.append(element("path", { d: field, fill: accent, opacity: .34 }), element("path", { d: arms, fill: accent, opacity: .38 }));
  const enamelId = prefix + "-" + id + "-enamel";
  const enamel = element("linearGradient", { id: enamelId, x1: "15%", y1: "0%", x2: "85%", y2: "100%" });
  [[0, coreColor], [.3, accent], [1, mistColor]].forEach(([offset, color]) => enamel.append(element("stop", { offset, "stop-color": color })));
  defs.append(enamel);
  const cluster = element("g", { class: "cs-subject-cluster cs-vector-emblem", "data-art-style": "layered-vector" });
  const filled = ["languages", "engineering", "humanities", "health", "earth", "arts"].includes(id);
  symbol.paths.forEach((original, index) => {
    let d = original;
    if (id === "languages" && index === 1) d = "M8-23H66Q79-23 79-10V35Q79 47 66 47H56V62L36 47H1Q-11 47-11 35V-10Q-11-23 8-23Z";
    let fill = index === 0 && filled ? "url(#" + enamelId + ")" : "none";
    let stroke = filled && index === 0 ? accent : coreColor;
    let width = filled && index === 0 ? 3 : 7;
    if (id === "languages" && index === 1) { fill = mistColor; stroke = coreColor; width = 3; }
    if (id === "languages" && index > 1) { stroke = "#242642"; width = 5; }
    if (id === "earth" && index > 0) { fill = "#b7f4c4"; stroke = "#7ad8b3"; width = 2; }
    if (id === "engineering" && index === 1) { fill = "#151d38"; stroke = coreColor; }
    if (id === "science") { stroke = [accent, "#b6a0ff", "#ffcf86", coreColor][index]; if (index === 3) fill = "#ffcf86"; }
    if (id === "computing") { stroke = [accent, "#b6a0ff", "#ffcf86"][index]; width = 12; }
    if (id === "arts" && index > 0) { fill = ["#ffb78c", "#ffe49c", "#8aead0", "#9dc9ff"][index - 1]; stroke = "#77568d"; width = 2; }
    if (id === "business") { stroke = index ? "#91e9d6" : accent; width = index ? 7 : 8; }
    cluster.append(element("path", { d, fill: fill === "none" ? "none" : shadow, stroke: shadow, "stroke-width": width + 3, "stroke-linecap": "round", "stroke-linejoin": "round", transform: "translate(0 5)", opacity: .8, class: "cs-emblem-depth" }));
    cluster.append(element("path", { d, fill, stroke, "stroke-width": width, "stroke-linecap": "round", "stroke-linejoin": "round", class: "cs-emblem-face" }));
  });
  const shimmer = element("g", { class: "cs-cluster-shimmer" });
  for (let i = 0; i < 12; i++) {
    const angle = i / 12 * TAU + .2, radius = 85 + random() * 19;
    shimmer.append(element("circle", { cx: Math.cos(angle) * radius, cy: Math.sin(angle) * radius * .65, r: i % 3 ? .9 : 1.8, fill: i % 2 ? accent : coreColor, opacity: .7 }));
  }
  cluster.append(shimmer);
  approach.append(halo, rotor, cluster); svg.append(approach);
  return { id, form: symbol.name, svg, approach, rotor, halo, shimmer, angle: (random() - .5) * 12 };
}
