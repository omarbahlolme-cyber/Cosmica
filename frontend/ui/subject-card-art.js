/* Lightweight vector scenes for subject catalogs, independent of the galaxy map. */
const NS = "http://www.w3.org/2000/svg";
const node = (tag, attrs, text) => {
  const result = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([key, value]) => result.setAttribute(key, value));
  if (text) result.textContent = text;
  return result;
};
const PALETTES = [["#b49aff", "#79e5d0", "#ffd482"], ["#7bcfff", "#bda2ff", "#ffbd8c"], ["#ffab9d", "#ffe49a", "#90dfdc"], ["#8ee0b6", "#8bbcff", "#ffdb91"]];
const shapes = {
  paint: '<path d="M-47 6C-58-30-25-52 10-44C49-38 58-5 38 13C22 28 6 4-4 20C-17 45-39 31-47 6Z" fill="A"/><circle cx="-24" cy="-12" r="8" fill="B"/><circle cx="-4" cy="-26" r="8" fill="C"/><circle cx="19" cy="-20" r="8" fill="#ff8ca8"/><path d="M3 38L39-5L48 2L15 46Z" fill="B"/><path d="M3 38L15 46L-4 52Z" fill="C"/>',
  music: '<path d="M-23 25V-27L35-40V11" fill="none" stroke="A" stroke-width="9" stroke-linejoin="round"/><path d="M-22-14L35-27" stroke="C" stroke-width="8"/><ellipse cx="-35" cy="28" rx="18" ry="13" fill="B" transform="rotate(-18 -35 28)"/><ellipse cx="23" cy="15" rx="18" ry="13" fill="C" transform="rotate(-18 23 15)"/>',
  design: '<path d="M0-49L38 20L0 50L-38 20Z" fill="A"/><path d="M0-49V11M-38 20H38" fill="none" stroke="C" stroke-width="4"/><circle cy="13" r="9" fill="#17213c"/><circle cx="-47" cy="-28" r="7" fill="B"/><rect x="35" y="-39" width="15" height="15" rx="3" fill="C"/>',
  film: '<rect x="-49" y="-24" width="98" height="67" rx="9" fill="A"/><path d="M-52-38L42-51L47-28L-48-15Z" fill="B"/><path d="M-31-40L-16-20M0-45L15-25M29-49L43-30" stroke="#26314c" stroke-width="10"/><path d="M-9-10L21 8L-9 26Z" fill="C"/>',
  graph: '<path d="M-45-42V41H51" stroke="B" stroke-width="5" fill="none"/><path d="M-35 25L-9-4L13 8L43-32" stroke="C" stroke-width="7" stroke-linejoin="round" fill="none"/><circle cx="-9" cy="-4" r="6" fill="A"/><circle cx="43" cy="-32" r="7" fill="A"/>',
  atom: '<g fill="none" stroke-width="4"><ellipse rx="52" ry="19" stroke="A"/><ellipse rx="52" ry="19" transform="rotate(60)" stroke="B"/><ellipse rx="52" ry="19" transform="rotate(-60)" stroke="C"/></g><circle r="11" fill="C"/><circle cx="45" cy="10" r="6" fill="B"/>',
  flask: '<path d="M-14-48V-18L-43 29Q-51 45-30 45H30Q51 45 43 29L14-18V-48Z" fill="A"/><path d="M-35 12Q-13 23 8 13Q23 5 34 12L43 29Q51 45 30 45H-30Q-51 45-43 29Z" fill="B"/><path d="M-21-48H21" stroke="C" stroke-width="7" stroke-linecap="round"/><circle cx="-10" cy="25" r="5" fill="C"/><circle cx="13" cy="-4" r="5" fill="C"/>',
  leaf: '<path d="M0 47V-23" stroke="C" stroke-width="6" stroke-linecap="round"/><path d="M0 10Q-54 12-43-32Q-3-34 0 10Z" fill="A"/><path d="M0-6Q2-48 46-44Q48-7 0-6Z" fill="B"/><path d="M-28-17L0 10L27-29" stroke="#1c3850" stroke-width="3" fill="none"/>',
  planet: '<ellipse rx="62" ry="16" transform="rotate(-24)" fill="none" stroke="C" stroke-width="7"/><circle r="36" fill="A"/><path d="M0-36C43-16 43 20 0 36A36 36 0 0 0 0-36Z" fill="B"/><circle cx="-13" cy="-13" r="8" fill="C" opacity=".5"/><path d="M-62 0A62 16 0 0 0 62 0" transform="rotate(-24)" fill="none" stroke="C" stroke-width="7"/>',
  code: '<rect x="-54" y="-40" width="108" height="80" rx="10" fill="A"/><rect x="-47" y="-23" width="94" height="55" rx="4" fill="#17213c"/><circle cx="-38" cy="-31" r="3" fill="C"/><circle cx="-27" cy="-31" r="3" fill="B"/><path d="M-24-10L-39 4L-24 18M23-10L38 4L23 18M8-13L-7 22" stroke="B" stroke-width="4" stroke-linecap="round" fill="none"/>',
  network: '<path d="M-39-23L2-40L39-9L29 35L-25 39L-39-23L29 35M-25 39L2-40L39-9L-39-23" stroke="A" stroke-width="3" fill="none"/><g fill="B"><circle cx="-39" cy="-23" r="10"/><circle cx="2" cy="-40" r="9"/><circle cx="39" cy="-9" r="10"/><circle cx="29" cy="35" r="9"/><circle cx="-25" cy="39" r="10"/></g><circle r="12" fill="C"/>',
  shield: '<path d="M0-48L43-31V1Q41 31 0 50Q-41 31-43 1V-31Z" fill="A"/><path d="M0-37L32-24V1Q30 23 0 38Z" fill="B"/><path d="M-18-1L-4 13L22-15" stroke="C" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  rocket: '<path d="M-13 28L0 58L13 28" fill="C"/><path d="M-19 8L-41 35L-13 28M19 8L41 35L13 28" fill="B"/><path d="M0-54Q-29-31-22 18L-13 32H13L22 18Q29-31 0-54Z" fill="A"/><circle cy="-17" r="12" fill="#17213c"/><circle cx="-3" cy="-20" r="5" fill="B"/>',
  book: '<path d="M0-30Q-24-48-49-35V34Q-21 22 0 42Q21 22 49 34V-35Q24-48 0-30Z" fill="A"/><path d="M0-30V42M-36-16L-13-11M-36-1L-13 4M13-11L36-16M13 4L36-1" fill="none" stroke="C" stroke-width="4" stroke-linecap="round"/>',
  anatomy: '<path d="M-9-35H9V-24L31-18Q44-14 47 1L51 26Q52 34 44 35Q38 36 36 28L31 10L26 50H-26L-31 10L-36 28Q-38 36-44 35Q-52 34-51 26L-47 1Q-44-14-31-18L-9-24Z" fill="#6a9fc8"/><path d="M9-35V-24L31-18Q44-14 47 1L51 26Q52 34 44 35Q38 36 36 28L31 10L26 50H10L14 6Q18-13 9-24Z" fill="#4474a7"/><circle cy="-48" r="13" fill="#b4dded"/><path d="M3-61A13 13 0 0 1 3-35Q12-48 3-61Z" fill="#82b4d2"/><path d="M-24-9Q-31 0-28 14Q-26 22-8 18V-11Q-14-21-24-9Z" fill="#ffb8ae"/><path d="M24-9Q31 0 28 14Q26 22 8 18V-11Q14-21 24-9Z" fill="#f19194"/><path d="M0-23V-8M0-8L-15 1M0-8L15 1M-15 1L-20 8M15 1L20 8" fill="none" stroke="#fff0ce" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 10V41" stroke="#d8edee" stroke-width="4" stroke-linecap="round"/><path d="M-17 29Q0 36 17 29M-17 39Q0 46 17 39" fill="none" stroke="#b1d6e4" stroke-width="3" stroke-linecap="round"/><circle cx="4" cy="10" r="5" fill="#e76b86"/>',
  mountain: '<path d="M-60 40L-13-45L16 4L34-24L67 40Z" fill="A"/><path d="M-13-45L-33-8L-12-15L2-4L16 4Z" fill="C"/><path d="M-13-45L16 40H67L34-24L16 4Z" fill="B"/>',
  waves: '<circle cx="27" cy="-28" r="17" fill="C"/><path d="M-61 3Q-38-23-14 3T33 3T80 3V48H-61Z" fill="A"/><path d="M-61 24Q-38-2-14 24T33 24T80 24V48H-61Z" fill="B"/>',
  bolt: '<path d="M4-53L-39 9H-4L-15 52L43-17H8L24-53Z" fill="C"/><path d="M4-53L-39 9H-4L-15 52L6 0H-19Z" fill="A"/>',
  building: '<path d="M-55-19L0-49L55-19Z" fill="C"/><path d="M-48-9H48M-55 42H55" stroke="B" stroke-width="9"/><path d="M-35-7V37M-12-7V37M12-7V37M35-7V37" stroke="A" stroke-width="11"/>',
  robot: '<path d="M0-40V-54" stroke="C" stroke-width="5"/><circle cy="-56" r="6" fill="C"/><rect x="-46" y="-34" width="92" height="72" rx="23" fill="A"/><rect x="-35" y="-20" width="70" height="35" rx="13" fill="#1b2949"/><g fill="B"><circle cx="-16" cy="-3" r="7"/><circle cx="16" cy="-3" r="7"/></g><path d="M-13 27H13" stroke="C" stroke-width="5" stroke-linecap="round"/><path d="M-46-7H-55V14H-46M46-7H55V14H46" fill="B"/>',
  gears: '<g fill="A"><path d="M-48-21L-37-35L-28-29L-17-31L-14-42H3L7-30L16-24L27-27L36-13L28-4L28 7L37 15L28 29L17 26L6 32L2 44H-14L-18 33L-29 29L-39 35L-49 22L-42 12L-43 1L-53-5Z"/></g><circle cx="-9" cy="2" r="21" fill="#1b2949"/><circle cx="-9" cy="2" r="10" fill="C"/><circle cx="42" cy="-31" r="21" fill="B"/><circle cx="42" cy="-31" r="9" fill="#1b2949"/>',
  bridge: '<path d="M-63 29H63" stroke="C" stroke-width="8"/><path d="M-38 43V-42M38 43V-42" stroke="A" stroke-width="9"/><path d="M-62 21Q-38 18-38-35Q0 27 38-35Q38 18 62 21M-23-13V25M-8 4V25M8 4V25M23-13V25" stroke="B" stroke-width="3" fill="none"/><path d="M-63 48Q-43 37-23 48T17 48T57 48" stroke="#81cfff" stroke-width="3" fill="none"/>',
  hourglass: '<path d="M-36-43H36V-29Q36-13 8 0Q36 15 36 29V43H-36V29Q-36 15-8 0Q-36-13-36-29Z" fill="A"/><path d="M-28-26H28L0-6ZM-28 35L0 9L28 35Z" fill="C"/><path d="M-43-49H43M-43 49H43" stroke="B" stroke-width="8" stroke-linecap="round"/><path d="M0-4V10" stroke="C" stroke-width="3"/>',
  thought: '<path d="M-36-44L-16-33Q0-40 16-33L36-44L34-17Q48 10 30 34Q18 46 0 44Q-18 46-30 34Q-48 10-34-17Z" fill="A"/><path d="M-32-10Q-39 17-25 30L-14 16Z M32-10Q39 17 25 30L14 16Z" fill="B"/><circle cx="-16" cy="-9" r="18" fill="C"/><circle cx="16" cy="-9" r="18" fill="C"/><circle cx="-16" cy="-9" r="10" fill="#17213c"/><circle cx="16" cy="-9" r="10" fill="#17213c"/><circle cx="-19" cy="-13" r="3" fill="#f4f6ff"/><circle cx="13" cy="-13" r="3" fill="#f4f6ff"/><path d="M-6 6H6L0 17Z" fill="C"/><path d="M-12 24L-6 29L0 24L6 29L12 24" fill="none" stroke="C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M-40 47Q-20 40 0 47Q20 40 40 47V57Q20 50 0 57Q-20 50-40 57Z" fill="B"/><path d="M0 47V57M-12 40V47M12 40V47" stroke="C" stroke-width="4" stroke-linecap="round"/>',
  microscope: '<path d="M-22-39L-1-52L27-10L6 3Z" fill="A"/><path d="M19-20Q62 23 15 40H-22" stroke="B" stroke-width="12" fill="none"/><path d="M-30 10H12M-41 47H41M0 25V44" stroke="C" stroke-width="7" stroke-linecap="round"/><circle cx="29" cy="4" r="10" fill="C"/><circle cx="29" cy="4" r="4" fill="#1b2949"/>',
  hospital: '<path d="M-51 43V-18H-25V-45H25V-18H51V43Z" fill="A"/><path d="M-9-35H9V-24H20V-6H9V5H-9V-6H-20V-24H-9Z" fill="C"/><path d="M-10 43V18H10V43" fill="#1b2949"/><path d="M-38-6V5M38-6V5M-38 17V28M38 17V28" stroke="B" stroke-width="9"/>',
  apple: '<path d="M0-20Q-31-47-47-18Q-57 7-29 43Q-13 55 0 43Q13 55 29 43Q57 7 47-18Q31-47 0-20Z" fill="A"/><path d="M0-19V-45" stroke="C" stroke-width="6" stroke-linecap="round"/><path d="M0-35Q4-64 32-51Q30-31 0-35Z" fill="B"/><path d="M-29-11Q-38 3-27 18" fill="none" stroke="#fff5cd" stroke-width="6" stroke-linecap="round"/>',
  climate: '<circle cx="-26" cy="-23" r="28" fill="C"/><g stroke="C" stroke-width="4"><path d="M-26-60V-65M-61-25H-67M-52-49L-57-54"/></g><path d="M-32 22C-61 18-55-11-34-13Q-24-42 3-23Q30-31 38-8C65-7 64 22 40 22Z" fill="B"/><path d="M-25 35L-31 47M0 35L-6 47M25 35L19 47" stroke="A" stroke-width="6" stroke-linecap="round"/>',
  tree: '<path d="M-7 8H7V48H-7Z" fill="C"/><path d="M0 19L-22 2M0 7L18-12" stroke="C" stroke-width="5"/><path d="M0-51C23-58 32-33 24-28C61-29 63 9 35 15C37 40-4 35-4 22C-26 41-48 22-39 6C-68-12-43-42-24-29Q-24-53 0-51Z" fill="A"/><path d="M0-51Q32-52 24-28Q64-28 35 15Q34 35-4 22Z" fill="B"/><path d="M-9 44H12" stroke="C" stroke-width="6"/>',
  scales: '<path d="M0-48V42M-22 46H22M-45-23H45" stroke="C" stroke-width="6" stroke-linecap="round"/><path d="M-43-21L-59 10H-27ZM43-21L27 10H59Z" fill="none" stroke="A" stroke-width="3"/><path d="M-60 10H-26Q-28 30-43 30Q-58 30-60 10Z" fill="A"/><path d="M26 10H60Q58 30 43 30Q28 30 26 10Z" fill="B"/><circle cy="-30" r="8" fill="B"/>',
  coins: '<rect x="-53" y="-20" width="86" height="63" rx="8" fill="A"/><path d="M-44-10H24V33H-44Z" fill="B"/><circle cx="-10" cy="11" r="15" fill="A"/><circle cx="29" cy="-17" r="26" fill="C"/><circle cx="29" cy="-17" r="18" fill="none" stroke="#a67c45" stroke-width="3"/><path d="M24-26H34M24-17H34M29-31V-3" stroke="#a67c45" stroke-width="3" stroke-linecap="round"/>',
  idea: '<path d="M-15 23C-17 10-22 5-29-4C-47-28-29-52 0-52C29-52 47-28 29-4C22 5 17 10 15 23Z" fill="#ffdc87"/><path d="M0-52C29-52 47-28 29-4C22 5 17 10 15 23H5C8 8 15-2 20-13C28-32 17-47 0-52Z" fill="#edaf56"/><path d="M-23-16C-29-29-19-42-7-43" fill="none" stroke="#fff4cd" stroke-width="6" stroke-linecap="round"/><path d="M-7 24V2L-15-9M7 24V2L15-9M-15-9Q-7-16 0-9Q7-2 15-9" fill="none" stroke="#bf7c36" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="-17" y="23" width="34" height="20" rx="5" fill="#7196b6"/><path d="M-13 29H13M-13 36H13" fill="none" stroke="#b9d7e6" stroke-width="3" stroke-linecap="round"/><path d="M-8 43H8Q6 50 0 50Q-6 50-8 43Z" fill="#385170"/><path d="M-47-25H-55M47-25H55M-35-53L-41-59M35-53L41-59M0-63V-70" fill="none" stroke="#ffe5a1" stroke-width="3" stroke-linecap="round"/>',
  team: '<circle cy="-24" r="16" fill="C"/><circle cx="-39" cy="-9" r="13" fill="B"/><circle cx="39" cy="-9" r="13" fill="A"/><path d="M-26 46V20Q-25-2 0-2Q25-2 26 20V46Z" fill="A"/><path d="M-28 15Q-59 1-60 29V40H-30M28 15Q59 1 60 29V40H30" fill="B"/><path d="M-4 2L-9 22L0 33L9 22L4 2Z" fill="C"/>',
};
const TYPES = {
  "Visual Arts": "paint", Music: "music", Design: "design", "Film & Media": "film",
  Mathematics: "graph", Physics: "atom", Chemistry: "flask", Biology: "leaf", Astronomy: "planet",
  Programming: "code", "Computer Science": "network", "Artificial Intelligence": "robot", Cybersecurity: "shield",
  Mechanical: "gears", Electrical: "bolt", Civil: "bridge", Aerospace: "rocket",
  History: "hourglass", Philosophy: "thought", "Society & Civics": "building", Literature: "book",
  "Anatomy & Physiology": "anatomy", "Medical Science": "microscope", "Public Health": "hospital", Nutrition: "apple",
  "Climate & Atmosphere": "climate", Geology: "mountain", Ecology: "tree", "Oceans & Water": "waves",
  Economics: "scales", "Financial Literacy": "coins", Entrepreneurship: "idea", Management: "team",
};
// Language worlds share a planet silhouette, with individual atmospheres.
let planetSequence = 0;
const PLANET_COLORS = [
  ["#93d9ff", "#2863b6", "#b7b4ff"], ["#f6b8e6", "#8c43a2", "#c7c0ff"],
  ["#ffdb9a", "#cc603c", "#ffe5b5"], ["#93ead3", "#16776e", "#c7f8e5"],
  ["#ffb7aa", "#ab435d", "#ffdf9b"], ["#c8b6ff", "#6154b6", "#f6d7ff"],
  ["#a8e5f0", "#307e9f", "#d6e7ff"], ["#ffd38f", "#b76c2c", "#ffe9bd"],
  ["#adceff", "#485ba0", "#d6b7f5"], ["#b7ebac", "#397f75", "#e3fac0"],
  ["#ffbd94", "#b65b73", "#ffdeb8"], ["#b6edee", "#477ca9", "#c6d8ff"],
];
function languagePlanet(svg, index, glyph) {
  const [light, deep, atmosphere] = PLANET_COLORS[index % PLANET_COLORS.length];
  const id = "language-planet-" + ++planetSequence;
  const defs = node("defs", {});
  const surface = node("radialGradient", { id, cx: "29%", cy: "24%", r: "78%" });
  for (const [offset, color] of [["0%", light], ["48%", deep], ["100%", "#101b3b"]]) surface.append(node("stop", { offset, "stop-color": color }));
  const shade = node("radialGradient", { id: id + "-shade", cx: "26%", cy: "23%", r: "85%" });
  shade.append(node("stop", { offset: "35%", "stop-color": "#050c24", "stop-opacity": 0 }), node("stop", { offset: "100%", "stop-color": "#050c24", "stop-opacity": .85 }));
  const clip = node("clipPath", { id: id + "-clip" });
  clip.append(node("circle", { r: 45 }));
  defs.append(surface, shade, clip);svg.append(defs);
  const group = node("g", { "data-language-planet": "true" });
  group.append(node("ellipse", { rx: 65, ry: 22, transform: "rotate(-24)", fill: "none", stroke: atmosphere, "stroke-width": 5, opacity: .35 }));
  group.append(node("circle", { r: 48, fill: "none", stroke: atmosphere, "stroke-width": 3, opacity: .25 }), node("circle", { r: 45, fill: "url(#" + id + ")" }));
  const clouds = node("g", { "clip-path": "url(#" + id + "-clip)", transform: "rotate(" + (index % 2 ? 18 : -16) + ")" });
  for (let band = 0; band < 4; band++) {
    const y = -34 + band * 22;
    clouds.append(node("path", { d: "M-55 " + y + "Q-15 " + (y - 13) + " 10 " + (y + 1) + "T55 " + (y - 4), fill: "none", stroke: light, "stroke-width": band % 2 ? 5 : 9, opacity: .13 + (index % 3) * .025 }));
  }
  group.append(clouds, node("circle", { r: 45, fill: "url(#" + id + "-shade)" }));
  group.append(node("path", { d: "M-65 0A65 22 0 0 0 65 0", transform: "rotate(-24)", fill: "none", stroke: atmosphere, "stroke-width": 4, opacity: .8 }));
  group.append(node("text", { x: 0, y: 7, "text-anchor": "middle", "font-size": 24, "font-family": "system-ui, sans-serif", "font-weight": 650, fill: "#f0f5ff", stroke: "#14203c", "stroke-width": .7, "paint-order": "stroke" }, glyph));
  return group;
}
export function createSubjectCardArt(galaxyId, name, glyph, index = 0) {
  const [accent, secondary, warm] = PALETTES[index % PALETTES.length];
  const svg = node("svg", { viewBox: "0 0 320 170", "aria-hidden": "true", focusable: "false", class: "subject-card-scene", "data-illustration": galaxyId === "languages" ? `language-${name.toLowerCase().replaceAll(" ", "-")}` : TYPES[name] || "planet" });
  svg.append(node("rect", { width: 320, height: 170, fill: "#151d38" }), node("circle", { cx: 270, cy: 18, r: 74, fill: accent, opacity: .12 }));
  for (let i = 0; i < 17; i++) svg.append(node("circle", { cx: (i * 71 + index * 23) % 310 + 5, cy: (i * 37 + index * 11) % 122 + 8, r: i % 5 ? 1 : 2, fill: i % 3 ? "#c6d9f3" : warm, opacity: .35 + (i % 3) * .15 }));
  svg.append(node("path", { d: "M0 162Q100 114 214 143Q275 154 320 138V170H0Z", fill: "#263150" }), node("path", { d: "M0 170Q112 138 230 166L320 152V170Z", fill: "#1c2745" }));
  const artwork = node("g", { transform: "translate(160 77)", class: "subject-card-object" });
  artwork.append(node("circle", { r: 61, fill: accent, opacity: .10 }));
  const picture = node("g", {});
  const drawing = shapes[TYPES[name]] || shapes.planet;
  if (galaxyId === "languages") {
    picture.append(languagePlanet(svg, index, glyph));
  } else {
    picture.innerHTML = drawing.replace(/\bA\b/g, accent).replace(/\bB\b/g, secondary).replace(/\bC\b/g, warm);
  }
  artwork.append(picture);
  svg.append(artwork);
  return svg;
}
