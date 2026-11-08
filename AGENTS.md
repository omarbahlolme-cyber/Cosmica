# Cosmica project instructions

Homepage Mimi, 8 November 2026: reuse the original mint alien artwork beside the
homepage introduction. The character opens the existing Ask Mimi dialog, has no
speech overlay on the map, and does not cover galaxy targets. Use a compact phone
placement and disable its animation for reduced motion. Hide the character in
selected-galaxy views; preserve language interiors and the existing chat behavior.

Galaxy visual trial, 8 November 2026: the user requested a shiny, colorful vector
alternative matching subject-card hover animation. Map symbols now use layered
vector contours, soft gradient fills, shaded edges and sparse surrounding stars,
with the cards' gentle 3-second hover float. Preserve existing map positions,
names, direct selection and reduced-motion behavior. This trial supersedes the
star-contour artwork requirement while under review; course interiors are unchanged.

Language catalog artwork, 8 November 2026: use polished planet illustrations for
all twelve language subjects, with individual colors, atmospheric bands, shaded
spheres, occasional rings and readable language glyphs. This replaces the separate
writing-object illustrations only; preserve course interiors and stable links.

Universal header logo decision, 7 November 2026: use the clean static homepage-style
planet mark everywhere. No logo boxes, borders, glow, tilt, rotation, or animated
hover/active effects. Preserve visible keyboard focus on the home link.

## Read before working

- Read [the product vision](docs/COSMICA_VISION.md) before major design,
  educational, content-model, or architectural work. Read
  [the actual architecture](docs/ARCHITECTURE.md) and
  [the roadmap](docs/ROADMAP.md) before choosing implementation scope.
- Inspect the current source and working tree. Preserve unrelated edits. Documents
  describe intent or a dated inspection; source and relevant checks establish what
  actually works. Never present planned systems as implemented.
- The vision is the canonical product direction. Historical brainstorms are
  context, especially where they recommend points, streaks, unlocks, or excess UI.
  Follow the user's latest instructions when they change the direction or scope.

## Product and teaching

- Model **Universe → Galaxy → Star System → Planet**; laboratories provide
  practical work, and constellations connect disciplines. The four learning modes
  are **Explore, Learn, Laboratory, Research**, sharing relevant state.
- Preserve all 12 existing language worlds, their content, stable URLs, identifiers,
  functionality, entitlements, and user progress. Treat “world” as a legacy course
  label during the terminology migration; changing the metaphor must not erase data.
- Teach accurately: explicit outcomes, prerequisites, first-principles explanations,
  useful representations, meaningful interaction, diagnostic feedback, independent
  application, and delayed revision. Completion, XP, and confidence are not mastery.
- Give subjects appropriate tools and navigation. Learning activities must aid
  understanding, investigation, or creation. Restrained expressive interactions
  can add warmth; avoid decorative learning tasks and new default gamification.

## Design and performance

- Latest visual direction, 6 November 2026: use the existing language UI universally
  for borders, buttons, bars, headers, footers, and shared panels: dark surfaces,
  muted violet accents, and rounded controls. Preserve the language interiors.
  Keep the cinematic galaxies, original lighting, artwork, positions, animation,
  and direct selection unchanged. This supersedes the separate cyberpunk chrome.
- The homepage opens into a full universe of visible, distinct animated 2D galaxies.
  Each galaxy's star clusters form a recognizable subject symbol, surrounded by
  galactic dust and scattered stars. Keep the symbols readable and equally sized.
  Use a full-bleed space background with layered stars and subtle nebula clouds;
  background effects must keep subject symbols and labels clear.
  Galaxies are the primary navigation, with search and a complete list as alternatives.
  Reveal a galaxy's subject catalog after selection; do not reduce space to a small
  illustration beside a dashboard. Keep labels clear and hover targets stable.
  Do not show a separate galaxy text panel on hover.
  Beneath galaxy names, keep only the View subjects action; omit course counts and
  availability labels from the map.
  Subject search has no scope tabs or result-count text and lists every subject, including unavailable
  subjects; do not include galaxy categories as search results.
  Refresh restores the selected view directly, without placeholder artwork or
  replaying galaxy travel. Preserve motion during normal browsing.
  Do not show homepage motion or sound buttons. Motion follows the system's reduced
  motion preference. Short interaction sounds are enabled by default; no continuous homepage tone, with browser gesture
  restrictions respected and audio suspended in hidden tabs.
- Keep the homepage header to the home logo, Search, Ask Mimi, and account access. Do not
  restore Saved, Recently opened, duplicate header galaxy actions, or the old search
  prompt. Phone navigation has Galaxies and Search; selected galaxies have one switcher.
- Preserve usability: readable type, keyboard and screen-reader access, touch targets,
  responsive layouts, reduced motion, optional sound, adaptive graphics, and a useful
  route to learning without WebGL. Keep essential navigation outside the renderer.
- Measure loading, input latency, frame time, and memory on stated devices and
  networks. Do not “fix” failures by weakening tests, refreshing baselines blindly,
  or expanding unused-selector exceptions without evidence.

## Engineering and data

- Cosmica is website-only. Do not restore installation prompts, PWA manifests,
  native wrappers, store distribution, or app-version reporting. Preserve website
  asset fingerprints and package/dependency versions. The old service-worker URL
  exists only to retire previous registrations without deleting visitor work.

- Prefer small, explicit domain modules over enlarging shared runtime files. Consult
  [the extraction boundaries](docs/ARCHITECTURE_BOUNDARIES.md). Architecture changes
  must have a concrete benefit and a migration/rollback plan; avoid premature platforms.
- Keep authentication, authorization, entitlements, account progress, and shared or
  account-owned durable records server-authoritative. Label browser-local guest work
  honestly. Validate inputs and ownership. Never execute untrusted learner code in the
  application server or describe a client-only check as a security boundary.
- Preserve stable content/progress IDs. Make schema changes versioned, recoverable,
  and tested against representative fixtures. Use isolated test stores; verify test
  scripts cannot target real accounts or production databases before running them.
- Never expose credentials, personal data, recovery codes, tokens, or private stores
  in output, documentation, fixtures, or client assets. Use `.env.example` for config
  discovery. Do not modify production data or external services without authorization.
- AI tutoring must be grounded in reviewed material, with traceable sources and
  honest limits. Scientific tools need stated assumptions, units, validation cases,
  and reproducible configurations. Mock endpoints are not a working backend.

## Delivery and verification

- Current redesign scope is UI only outside language course interiors: use existing
  subjects and course links to demonstrate navigation; preserve existing tools and
  defer new subject content, curricula, and learning tools.
- Future subjects need ordered topic paths from basics to advanced application,
  with prerequisites and clear next steps. Do not substitute random topic lists.
  Keep interface copy short and specific; avoid slogans and generic filler.
- Keep public interface copy free of project-development and release-stage wording.
  Outside galaxy menus, omit availability badges, numbered system labels,
  previous/next galaxy controls, and redundant subject instructions. Keep unlinked
  subjects non-interactive. Hide signed-in activity/level metadata on the account
  trigger while retaining details inside its menu. Preserve
  accurate tool limits and browser-local save notices.
- Deliver working changes within the authorized task. For documentation-only work,
  change the requested documents and check their consistency and links; do not use
  that task to rewrite the app, rebuild generated assets, or install dependencies.
- For application work, run relevant checks and inspect the rendered result. Existing
  commands and their limits are listed in [the architecture](docs/ARCHITECTURE.md).
  Check new modules explicitly: the legacy syntax command does not cover all UI code.
- Preserve static SEO, caching, and asset-version contracts. Run `npm run build:universe`
  after spatial/studio source or artwork changes, then `npm run build:universe -- --check`.
  Coordinate shared asset changes with `npm run assets:sync`. Use `verify:universe` for
  its isolated real-server preview; plain `npm start` can load local account data/config.
  Do not run broad generators or
  repository-wide formatting for a small change without reviewing their scope.
- Report what changed, why, what was actually verified, and remaining failures or
  limits. Keep user-facing writing concise and professional; avoid hype and claims
  of scientific, pedagogical, security, or production readiness without evidence.
- Update these instructions and the linked documents when accepted product or
  architectural decisions change. Keep current facts, proposals, and open decisions
  visibly separate.

Background audio decision, 7 November 2026: the continuous soundtrack and its Sound control are limited to existing language pages (`world-page`). Other pages do not start that engine, including when a saved sound-on preference exists. Homepage short interaction tones remain enabled.

Footer decision, 7 November 2026: use the existing language footer universally: Cosmica Academy on the left, the existing language sentence and Privacy / Terms / License links on the right, with responsive wrapping. Keep all existing footer actions, including homepage About, Ask Mimi and Feedback. Every footer link/action uses the same sky-blue color; surrounding text stays muted. Preserve mathematics browser-local save notices near its controls.

Ask Mimi placement, 7 November 2026: the homepage/galaxy header has a turquoise, softly glowing Ask Mimi button opening the existing chat dialog. Remove its footer duplicate; keep other footer actions sky blue.

Profile UI decision, 7 November 2026: reuse the language profile trigger and account menu everywhere, including their native palette, light sheen/swoosh, hover and open/close interactions. The shared runtime and style.css own account UI; discovery/flight skins no longer override it. Preserve the universal plan label beneath active days, responsive geometry, reduced motion and account behavior.

Shared button finish, 7 November 2026: all pages load `ui/button-effects.css` and `ui/button-effects.js` through the shared content fingerprint. A decorative, aria-hidden layer adds glass highlights and a 0.4-second hover/focus sweep without replacing native colors, icons, actions or existing pseudo-elements. Dynamic buttons are decorated once after insertion or content replacement. Galaxy artwork targets and invisible backdrop buttons are excluded; native profile/menu sheen is retained without a duplicate sweep. Disabled buttons suppress the layer; reduced motion suppresses its sweep. Rollback consists of removing the two page references and their shared fingerprint/sync entries; underlying button behavior is unchanged.

Galaxy menu illustration decision, 7 November 2026: menu cards use subject-colored dark surfaces and bold layered vector illustrations derived from the existing galaxy contours, with small orbital details and gentle hover/focus movement. This applies to the index/switcher only; cinematic map artwork is unchanged. Reduced motion disables the illustration movement.

Galaxy artwork refinement, 7 November 2026 (user requested): map symbols retain their subject contours, sizes and positions, with richer two-color nebula clouds, fine rotating dust filaments and brighter colored star fields. Existing motion/reduced-motion behavior and selection targets remain unchanged. This supersedes the earlier artwork-freeze only for these authorized visual refinements.

Galaxy revision, 7 November 2026: the user rejected the added orbital-ring/solid-outline treatment. Those additions are removed. Subject contours now carry variable-density star clusters, scattered outer stars and localized two-color dust knots; original map positions and selection are preserved. Existing subtle dust rotation and twinkling continue with reduced-motion support.

Latest galaxy direction, 7 November 2026: restore the original clean star contours and particle density. Add only restrained directional starlight, a slight rear particle layer and softly offset dust lighting for depth. The dense-cluster revision and orbital rings are rejected. Preserve map positions and interactions. The account panel outer frame is restored independently of its attached single-border circular close control.

Subject catalog illustration update, 7 November 2026: all 45 discovery subject cards use original colorful SVG space scenes from `ui/subject-card-art.js`, with subject-specific objects and language glyph planets. The module is bundled into the existing renderer and tracked as a focused build input. Existing course URLs, unlinked subjects, language interiors and galaxy-map artwork are preserved. Catalog cards are scoped in language-chrome.css; the missing-renderer glyph fallback remains. Linked cards have gentle hover/focus movement unless reduced motion is requested. Local checks cover all nine catalogs at 390px and 1440px, text overflow and link invariants.

Subject artwork refinement, 7 November 2026: all 45 subjects now have distinct illustration recipes and silhouettes, including twelve separate writing/communication objects for language cards. Repeated generic objects are replaced with relevant tools or scenes. Decorative plus signs beside card illustrations are removed. Course interiors and routes remain unchanged. All nine catalogs were checked at 390px/1440px and illustration uniqueness was verified.

Galaxy catalog background, 7 November 2026: space continues behind subject catalogs with a restrained static star field and nebula tint that darkens downward. The hero background fades through a mask into this shared lower layer instead of ending against a flat strip. Decorative layers do not intercept input.

Catalog background correction, 7 November 2026: the added tiled lower starfield and nebula tint are rejected and removed. Restore the previously accepted soft hero-to-dark-catalog fade; keep subject artwork unchanged.

Latest catalog transition, 7 November 2026: extend the actual generated sky behind the selected galaxy and its catalog, with a gradual downward darkening over the whole page. Do not replace it with a separate tiled star pattern or an early empty band. The renderer shares its generated background image via a main-element CSS property; overview rendering stays native.

Header/footer glass, 7 November 2026: shared shells use translucent midnight-blue glass with restrained violet/teal highlights and background blur. Preserve existing navigation geometry, readable text and sky-blue footer links.

Panel dismissal correction, 7 November 2026: rapid double-clicks on panel openers must not immediately dismiss the window. Repeated presses in the opener bounds are ignored briefly during activation; a distinct press-and-release outside still closes it. Account trigger double-clicks are treated as one activation. Movement, hover and drags alone do not dismiss windows. Header/footer opening regressions are included in the browser verifier.

Backdrop click-through fix, 7 November 2026: dialogs validate an outside pointer press/release but dismiss only during the subsequent click, consuming that click. Do not close dialogs on pointerup, which can let the click select a galaxy behind them. Respect already-handled Escape keys. Closing footer dialogs must preserve the current route.

Universal shell decision, 7 November 2026: `frontend/ui/site-shell.css` owns the homepage glass finish for shared headers and footers, including language pages and lessons. The shared content fingerprint versions this stylesheet on every HTML page. It preserves page-specific navigation and course interiors; footers share compact spacing, responsive wrapping, and sky-blue actions. Earlier duplicated glass overrides in `style.css` and `language-chrome.css` are removed.

Entrepreneurship artwork refinement, 8 November 2026: replace the asymmetric turquoise bulb with a balanced warm-gold glass silhouette, shaded edge, soft highlight, compact filament and blue screw base. Other catalog illustrations and navigation remain unchanged. Verified at 390px and 1440px; renderer build check passes.

Anatomy catalog artwork, 8 November 2026: Anatomy & Physiology uses a layered human torso with visible lungs and airway instead of repeating the Health galaxy heart contour. Galaxy artwork, course links and other subject illustrations are preserved.

Language planet halo refinement, 8 November 2026: all twelve language planets have the tilted orbital halo. A slightly wider orbit and subtly smaller centered glyph leave a tiny clear gap between lettering and the foreground halo; colors, atmospheric bands, shading and course links remain unchanged. This supersedes the earlier occasional-ring choice.

Language card motion refinement, 8 November 2026: retain the existing six-unit planet float on a persistent paused animation, resuming on hover or keyboard focus instead of recreating it and snapping back at every card exit. A transform layer hint and translate3d keep motion isolated from layout. Reduced motion removes the animation; other subject and galaxy animations remain unchanged.

Language card animation correction, 8 November 2026: move planet artwork into a separate transparent SVG inside an animated HTML layer, leaving the card sky fixed. The gentle float runs continuously instead of pausing at hover boundaries; reduced motion removes it. This supersedes the paused SVG-transform approach. Planet definitions move with their artwork to preserve unique gradient IDs and links remain unchanged.

Language card hover correction, 8 November 2026: animate the separate planet layer only during hover or keyboard focus. Pause on exit and resume from the same phase; continuous idle motion is removed. Reduced motion remains static.

Language hover timing, 8 November 2026: shorten the planet float cycle to 2.4 seconds and begin at the midpoint with immediate velocity. Matched quarter-cycle easing keeps smooth reversals and a seamless loop; hover/focus-only activation and reduced motion are preserved.
