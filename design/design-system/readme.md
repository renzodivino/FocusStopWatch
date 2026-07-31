# Focus — Design System

**Focus** is an academic productivity product: **a Pomodoro clock for students**. The system
covers two surfaces — the app itself (timer, study queue, statistics, settings) and the product
website that explains the method and signs people up.

The look is **editorial, photo-led, quietly premium**: photography inside a rounded page shell,
frosted-glass panels floating over it, near-black pill buttons, calm warm-grey surfaces, and a
single muted violet that means *focus session in progress*.

**The product principle everything else follows:** while a session is running, nothing on screen
competes with the dial. No badges, no counters ticking, no colour except the depleting ring.
The design system exists to keep that promise.

## Sources used

The only materials provided were five UI reference images (no codebase, no Figma file, no logo,
no font files, no copy). They are preserved verbatim in `assets/reference/`:

| File | What it contributed |
| --- | --- |
| `ref-hero-glass.jeg` (Sunrock-style hero) | Glass pill nav, centred display headline, glass CTA with arrow badge, frosted overlay cards on photography |
| `ref-hero-architecture.png` / `ref-fullpage-architecture.jpeg` (Apex Arc-style page) | Rounded page shell, About + 2×2 stat block, logo strip, numbered service cards, portfolio mosaic with captions inside images |
| `ref-services-portfolio.png` | Service card grid geometry, "See more projects" pill, mixed-ratio portfolio grid |
| `ref-cards-travel.png` | Sunken grey section wells, glass price badges, meta rows, 1-2-3 step strip, carousel arrow pair |

Everything in this system is derived from those references plus the brand name "focus".
**No logo mark was supplied, so none was drawn** — the brand is set as the word *focus* in the
display face (see `guidelines/wordmark.html`). Copy is written by us in the brand's voice, not
lifted from the references (which belong to other studios).

---

## Content fundamentals

**Voice: a small studio talking to a business owner, not a marketing department.**

- **You, not we-first.** Lead with the reader's outcome: "Websites that make your business
  impossible to miss." We only appears when describing what the studio does: "We host, monitor
  and keep improving it."
- **Short declaratives.** One idea per sentence, 8–18 words. "Fixed scope, fixed price, no
  surprises." Long paragraphs are broken into a headline and one supporting line.
- **Sentence case everywhere.** Headlines, buttons, nav, card titles. The only uppercase is the
  11px overline label ("OUR PROCESS"), tracked +14%.
- **Concrete over aspirational.** Numbers, places and timeframes beat adjectives: "four weeks
  start to finish", "12 cities", "2.4× more enquiries". Avoid "innovative", "cutting-edge",
  "solutions" as a noun.
- **Buttons are verbs the user would say.** "Start a project", "See our work", "Send enquiry",
  "Book a free consultation". Never "Learn more" as a primary CTA, never "Submit".
- **Card titles are nouns, 1–3 words.** "Arch Design", "Care Plans", "Casa Verde Restaurant".
  The supporting line under a card is one sentence, max ~12 words, in muted grey.
- **Section headings are plain-spoken, occasionally warm.** "Work we're proud to put our name
  on." "Launching is as easy as 1-2-3."
- **No emoji. Ever.** Not in UI, not in marketing copy. Icons carry that job.
- **Punctuation:** curly quotes, en-dashes for ranges, no exclamation marks, no ALL-CAPS
  emphasis. Periods on body sentences; no period on card titles, stat labels or buttons.
- **Portuguese/Spanish-market copy** keeps the same rules; prices use local formatting
  ("R$ 14.900", "Sob consulta").

---

## Visual foundations

**Colour.** A warm-tinted neutral ramp (`--gray-0` → `--gray-950`, `#0b0b0a` is the true black)
does 90% of the work: white cards on an off-white page, near-black actions and footer. One
accent — muted violet (`--violet-600 #6f5aa3`) — used for links, the accent CTA, and above all
for the **focus session**: the timer ring, the active task's dots and border, the streak grid.
Violet in this product means *time being spent on purpose*, so it is never decoration and never
a background wash. Breaks are deliberately colourless (grey for short, black for long) —
resting shouldn't look like working. The palette is deliberately four things only: violet, white, grey, black. A sand secondary (`--sand-*`) remains for print surfaces but is off-palette for the site. Semantic colours are status-only. **No
purple-blue gradients.** The only gradients in the system are photo scrims and the
photo-placeholder fills.

**Type.** Two families. Display = geometric grotesk (Manrope) at 500–600 weight, −3% tracking,
1.06 leading for the hero; it sets every heading, stat number and button label. Body = neutral
grotesk (Hanken Grotesk) at 400, 1.55 leading, 15px default, muted grey. Mono (JetBrains Mono)
appears only in specs. Type scale: 76 / 56 / 40 / 30 / 24 / 19 / 17 / 15 / 13.5 / 12 / 11.

**Layout.** A 16px inset shell: the whole page floats inside the viewport with 32px rounded
corners at the top (hero) and bottom (footer). Container 1180px, side padding 28px, section
rhythm 96px (64px tight). Card grids use a tight 14px gutter — deliberately tighter than the
32px it sits inside, so grids read as one object. Fixed elements: the pill header is sticky and
translucent; nothing else is pinned.

**Backgrounds.** Photographic and full-bleed at the top of a page; flat off-white for reading
sections; a rounded grey well (`--surface-sunken`) to group card grids; one dark slab per page
maximum (process block or footer). No patterns, no textures, no hand-drawn illustration.

**Imagery placeholders.** No photography ships with this system: every `Photo` without a `src`
renders its `alt` as a label. Behind text (heroes, CTA bands) always pass `placeholder="corner"`
— the centred variant collides with the headline. Slot labels are written as briefs
("FOTO 1 — estudante na mesa, luz natural, laptop e caderno") so whoever sources the image knows
what to look for.

**Imagery.** Warm, natural-light, high-contrast architectural and landscape photography —
greens and greys, no heavy filters, no grain, no duotone. Images always live inside a 16px (card)
or 32px (shell) radius, never square-cornered, never with a border. Captions sit *inside* the
image over a bottom scrim, underlined on hover.

**Transparency & blur.** Blur is reserved for surfaces sitting on photography or video:
`--surface-glass` (white 14% + 28px blur) for overlay cards and the header,
`--surface-glass-strong` (white 72%) when text needs full legibility, `--surface-glass-dark`
(black 42%) over bright imagery. Never blur over a flat background. Text over photography always
gets a scrim (`--scrim-bottom` for captions, `--scrim-full` for hero copy) — never raw text on
an image.

**Corners.** 6 (checkbox) · 10 (small) · 16 (image/card interior) · 22 (card) · 28 · 36 ·
32 (page shell) · pill (all buttons, nav, badges, inputs). Pills and 16–22px rectangles are the
brand's two shapes.

**Cards.** White, 22px radius, 1px hairline border (`#e0e0dd`), `--shadow-xs` — essentially flat.
Elevation is used for *state*, not decoration: an interactive card lifts −2px into
`--shadow-l` on hover. Sunken wells have no border at all. Dark cards use a 14%-white border
instead of a shadow.

**Shadows.** Soft, neutral, never coloured: `hairline → xs → s → m → l`, plus `--shadow-glass`
(inset white top highlight + soft drop) which is what makes frosted panels read as glass, and
`--shadow-shell` for the floating page container.

**Scroll behaviour (landing pages only).** Three devices, all restrained on purpose: `Reveal`
(18px rise + fade, 700ms, once, staggered at most 3 deep), `Parallax` (4–12% of scroll, capped
at 60px, imagery and glass panels only — never text), and `ScrollProgress` (3px hairline at the
top edge). All three respect `prefers-reduced-motion`. The app itself has **none** of them: the
only thing that should be moving while someone studies is the ring.

**Motion.** Short and eased, never bouncy. 140ms for control colour changes, 220ms for card
lift, 420ms for image zoom (1.04×), 700ms for scroll reveals. Easing is
`cubic-bezier(.22,.61,.36,1)` for controls and `cubic-bezier(.16,1,.3,1)` for anything that
travels. No spring, no overshoot, no parallax.

**Hover states.** Primary button darkens (`gray-950 → gray-800`); secondary fills to `gray-50`
and its border darkens; ghost picks up `gray-100`; glass goes white 14% → 24%. Photos zoom 1.04×
and their titles underline (3px offset). Cards lift 2px. Links shift violet-600 → violet-700.

**Press states.** Everything clickable scales to 0.985 for 140ms. No colour change on press —
the shrink is the feedback.

**Focus states.** 1px `--focus-ring` (violet-500) border plus a 3px `--violet-50` halo. Never
removed, never a browser default outline.

**Borders.** One hairline weight (1px, `--border-hairline`) for everything on light surfaces;
`--border-strong` for controls that must read as interactive (secondary button, select, step
circles); `--border-glass` (white 30%) on frosted surfaces; `--border-inverse` (white 14%) on
dark. Never a coloured left-border accent.

---

## Iconography

- **No icon assets were supplied.** The system uses **[Lucide](https://lucide.dev) via CDN**
  (`https://unpkg.com/lucide@0.462.0`) as the substitution — closest match to the thin, rounded,
  uniform-stroke marks in the references. **⚠️ Flagged: this is our choice, not the brand's.**
  Send real icon SVGs and we'll swap them in.
- Settings: `stroke-width: 1.5`, size 20px inline / 22–24px standalone, `currentColor`, never
  filled, never two-tone, never in a coloured circle.
- The references use exactly four icon ideas: the **arrow** family (`arrow-up-right` in the CTA
  badge, `arrow-left`/`arrow-right` in carousel controls), a **map-pin** for location meta, a
  **star** for ratings, and a **zap/bolt** as a feature glyph. Keep the set that small.
- The signature "icon" is not an icon at all: the circular arrow badge inside the primary CTA,
  which rotates 45° on hover.
- **Unicode arrows (↗ ← →) are used inside `Button`/`IconButton`** so components stay dependency
  free; swap to Lucide glyphs in production pages that already load it.
- **Emoji are never used.**
- Third-party client logos are rendered as flat uppercase type by `LogoRow` — no third-party
  marks are bundled.

---

## Font substitution ⚠️

No font files were provided. Nearest Google Fonts matches are loaded in `tokens/fonts.css`:

| Role | Reference impression | Substitute |
| --- | --- | --- |
| Display | Geometric grotesk, tight, single-storey feel (Nohemi / Neue Montreal family) | **Manrope** |
| Body | Neutral humanist grotesk | **Hanken Grotesk** |
| Mono | — | **JetBrains Mono** |

**Please send the real font files** (or confirm these) and we'll replace the `@import` with
proper `@font-face` rules.

---

## Index

**Root**
- `styles.css` — the single entry point consumers link (imports only)
- `thumbnail.html` — homepage tile
- `SKILL.md` — Agent-Skill wrapper
- `readme.md` — this file

**`tokens/`** — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `radius.css`,
`elevation.css`, `motion.css`, `effects.css`

**`guidelines/`** — 18 specimen cards: colours (neutrals, accent, sand, semantic, roles), type
(display, headings, body, utility), spacing (scale, layout rhythm, radii, elevation), brand
(glass, scrims, motion, wordmark, iconography)

**`assets/reference/`** — the five source images

**Components** (`components/<group>/`)

| Group | Components |
| --- | --- |
| `core/` | **Button**, **IconButton**, **Badge**, **Stat** |
| `surfaces/` | **Card**, **Photo**, **GlassPanel**, **SectionHeading** |
| `content/` | **FeatureCard**, **MediaCard**, **StepList**, **LogoRow** |
| `navigation/` | **PillNav**, **CarouselNav**, **Footer** |
| `forms/` | **Input**, **Select**, **Checkbox** |
| `timer/` | **TimerDial**, **SessionTabs**, **TimerControls**, **TaskRow**, **StreakGrid**, **PresetCard** |
| `motion/` | **Reveal**, **Parallax**, **ScrollProgress** |
| `layout/` | **Hero**, **Section** |

Each has a `.jsx`, a `.d.ts` props contract, a `.prompt.md` usage note, and a group card HTML.

**Intentional additions.** No source defined a component inventory (references were flat images),
so this is an authored set sized to what the references actually show. `Photo` was added because
the system ships no photography and every image needs a consistent placeholder;
`LogoRow` renders client names as type because no third-party logo assets exist.

**UI kits**
- `ui_kits/focus-app/` — **the product**: Timer (live countdown), Tasks, Stats, Settings
- `ui_kits/focus-website/` — the product site: Home, Method, Pricing, Get started

**Pomodoro conventions** (follow these in any new screen)
- Session lengths are 25 / 5 / 15 minutes over four rounds — that's the default and the copy
  never apologises for it.
- Progress is always **countable units**, never percentages: dots for a task's pomodoro budget,
  squares for days, whole numbers for totals. No progress bars on the timer.
- Time is set in the display face with `font-variant-numeric: tabular-nums` so digits don't
  jitter; paused digits drop to 62% opacity rather than changing colour.
- One dial per screen. A second countdown anywhere on the page is a bug.
- "Quiet mode" darkens the entire app during a focus session (`--gray-950` shell, inverse
  components) — it is a mode, not a theme, and it ends when the session does.

**Known gaps**
- No logo mark, no photography, no icon assets, no real font files (all flagged above)
- The academic/Pomodoro product direction came from the brief, not from the reference images —
  the images supplied the visual language only
- No slide template was provided, so no sample slides were created
