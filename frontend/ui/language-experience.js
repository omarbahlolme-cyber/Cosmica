/* Presentation and route navigation only. Learning/progress remain in their existing runtimes. */
(() => {
  "use strict";
  if (!document.body.classList.contains("world-page")) return;
  const definitions = [
    ["english", "English", "Aa"], ["french", "French", "É"],
    ["spanish", "Spanish", "Ñ"], ["arabic", "Arabic", "ع"],
    ["japanese", "Japanese", "あ"], ["chinese", "Chinese", "文"],
    ["korean", "Korean", "한"], ["german", "German", "ß"],
    ["portuguese", "Brazilian Portuguese", "Ã"], ["hindi", "Hindi", "अ"],
    ["dutch", "Dutch", "IJ"], ["swedish", "Swedish", "Å"],
  ];
  const sections = ["letters", "words", "phrases", "grammar"];
  const file = location.pathname.split("/").pop();
  const courses = definitions.map(([id, name, glyph], index) => ({
    id, name, glyph, index,
    home: id === "english" ? "english-world.html" : `world-${id}.html`,
    pages: sections.map((section) => id === "english" ? `english-${section}.html` : `${section}-${id}.html`),
  }));
  const course = courses.find((entry) => entry.home === file || entry.pages.includes(file));
  const main = document.getElementById("main-content");
  if (!course || !main) return;
  const palette = ["#96ceff", "#efb4e3", "#ffd190", "#8ce6cd", "#f5b7ab", "#bfaaff", "#a3e7ed", "#ffcba0", "#adc5ff", "#b3e8af", "#ffbb9d", "#a9e3ef"];
  document.body.style.setProperty("--course-accent", palette[course.index]);
  const node = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };
  const link = (label, href) => {
    const el = node("a", "", label);el.href = href;return el;
  };
  const context = node("nav", "course-context");
  context.setAttribute("aria-label", "Course location");
  context.append(link("Languages", "index.html#galaxy-languages"), node("span", "", "/"), link(course.name, course.home));
  const navigation = node("nav", "course-path");
  navigation.setAttribute("aria-label", `${course.name} course sections`);
  const labels = ["Overview", "Letters", "Words", "Phrases", "Grammar"];
  [course.home, ...course.pages].forEach((href, index) => {
    const item = link(labels[index], href);
    if (href === file) item.setAttribute("aria-current", "page");
    navigation.append(item);
  });
  const shell = node("div", "course-navigation");shell.append(context, navigation);main.prepend(shell);
  const ns = "http://www.w3.org/2000/svg";
  let artSequence = 0;
  const planet = (glyph, variant = 0) => {
    const el = document.createElementNS(ns, "svg");
    el.setAttribute("viewBox", "0 0 280 220");el.setAttribute("aria-hidden", "true");el.setAttribute("focusable", "false");
    const id = `course-planet-${++artSequence}`;
    const accent = palette[(course.index + variant) % palette.length];
    el.innerHTML = `<defs><radialGradient id="${id}" cx="29%" cy="23%" r="78%"><stop stop-color="${accent}"/><stop offset=".55" stop-color="#6765ab"/><stop offset="1" stop-color="#152039"/></radialGradient></defs><g transform="translate(140 108)"><circle r="85" fill="${accent}" opacity=".04"/><ellipse rx="105" ry="28" transform="rotate(-25)" fill="none" stroke="${accent}" stroke-width="5" opacity=".45"/><circle r="67" fill="url(#${id})"/><path d="M-60-26Q-20-42 13-22T65-18M-65 3Q-20-13 14 6T64 13M-50 36Q-9 19 27 39" fill="none" stroke="${accent}" stroke-width="8" opacity=".14"/><path d="M-105 0A105 28 0 0 0 105 0" transform="rotate(-25)" fill="none" stroke="${accent}" stroke-width="5" opacity=".85"/><text x="0" y="12" text-anchor="middle" font-size="38" font-family="system-ui,sans-serif" font-weight="650" fill="#f4f2ff"></text></g><circle cx="38" cy="38" r="2" fill="#fff2d8"/><circle cx="242" cy="170" r="3" fill="${accent}"/></svg>`;
    el.querySelector("text").textContent = glyph;
    return el;
  };
  const hero = document.querySelector("#world.world-hero");
  if (hero) {
    const heading = hero.querySelector("h2");if (heading) heading.textContent = course.name;
    const title = hero.querySelector(".eyebrow");if (title) title.textContent = "Language course";
    const artwork = node("div", "course-hero-art");artwork.append(planet(course.glyph));hero.append(artwork);
    const mapHeading = document.querySelector("#maps h2");if (mapHeading) mapHeading.textContent = "Choose what to practice";
    const details = ["Characters and their sounds", "Vocabulary with audio and translations", "Expressions for everyday conversations", "Sentence patterns and explanations"];
    document.querySelectorAll("#maps .map-card").forEach((card, index) => {
      const art = node("span", "course-section-art");art.append(planet(["Aa", "ab", "…", "{} "][index]?.trim() || course.glyph, index));
      const name = card.querySelector("h3");
      const copy = node("span", "course-section-copy");
      if (name) copy.append(name);
      copy.append(node("span", "course-section-description", details[index] || "Explore this section"));
      card.append(art, copy);
    });
  }
})();
