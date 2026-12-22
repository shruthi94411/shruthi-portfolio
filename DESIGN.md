# DESIGN.md — Portfolio design system

The single source of truth for how this portfolio looks. Every design skill in
`.claude/skills/` reads this file first. Fill in or change the sections marked
**[decide]**. When a redesign locks a decision, write it here.

---

## 1. Subject and audience

- **Who:** Shruthi Arogyaswamy. Electronics & communication engineer who became a
  science & mathematics educator. B.Ed student and UX/UI designer. Bangalore, IN.
- **What the work is:** curiosity-driven, hands-on learning for children: drama and
  role-play, STEM, design thinking in education, differentiated instruction,
  socio-emotional support. Design work includes Thulam Foods and Footprints IEP.
- **Readers:** school hiring panels (IB and progressive schools), ed-tech and
  learning-design teams, and design collaborators.
- **What the page must do:** in under 30 seconds, show that she is a working
  educator with an engineer's rigour and a designer's eye, and make it easy to
  contact her or download the PDF.

## 2. Direction: "Exercise book"

The page is an Indian school ruled notebook: cool white paper, faint blue ruling,
a red margin rule, and royal-blue fountain-pen ink. The left margin holds real
information (dates, places, schools). Handwriting appears only as a few red-pen
annotations and her signature.

Vibe words:
- **Ruled.** Everything sits on a grid and a margin. Rules out free-floating
  blobs and stickers.
- **Legible.** The text face was designed for low-vision readers, which matches
  her inclusive-education work. Rules out decorative display type for body text.
- **Hand-marked.** At most three handwritten marks on the page. Rules out
  handwriting fonts used for whole headings.

## 3. Reference anchors [decide]

Add 1–3 real references (URLs or images in `design/refs/`) and say what to take
from each one. Adjectives alone produce generic output.

| Reference | Take from it | Do not take |
|-----------|--------------|-------------|
| Classmate / Camlin school exercise books | Red double margin rule, faint blue ruling, royal-blue ink | Cartoon covers and brand marks |
| A teacher's red-pen marking | Sparse margin notes, one underline that draws itself | Grades, crosses, corrections |
| Braille Institute's Atkinson Hyperlegible specimen | Strong weight contrast in one family, generous spacing | — |

## 4. Banned defaults (hard rules)

These are generic-AI tells. Use one only if a section here names it
as a deliberate choice.

**Type**
- No Inter, Roboto, Arial, Helvetica, Open Sans, Lato, Montserrat, Poppins, or
  system-ui as the main face.
- No Fraunces + DM Sans + JetBrains Mono, which is the stack the current site uses.
- Keep scale contrast sharp: display text at least 4× body size, and weights at the
  extremes (for example 300 against 800), not 400 against 600.
- No accenting of a single word in a headline (one word italic, coloured, or
  highlighted).
- No all-caps tracked eyebrow label above every heading.
- No monospace face for small metadata labels unless the content really is code
  or data.

**Colour**
- No warm cream (#F4F1EA to #FBF6EC) with terracotta or clay accent. That is the
  current palette and the most common AI default.
- No near-black background with a single acid-green or vermilion accent.
- No rainbow of six "soft" tints used as decoration.

**Layout and components**
- No identical rounded card grids. No single border-radius applied to everything.
- No uniform soft drop shadow under every block. Let spacing and type create the
  hierarchy.
- No gradient blobs, spotlight glows, or decorative grid overlays in the hero.
- No numbered nav or section markers (01 / 02 / 03) unless the content is a
  sequence.
- No middle-dot meta strings ("Designer · Engineer · Educator").
- No "→" at the end of every link or button.
- No big-number stat row ("1+ year", "100% child-first") unless the numbers are
  meaningful.
- No marquee ticker, floating tilted tags, magnetic buttons, or fade-up on every
  section. Allow one orchestrated motion moment at most.

## 5. Tokens [decide → lock after the hero is approved]

Put these in `:root` at the top of `style.css`. Use named, semantic tokens only.
No raw hex values in rules.

```
Color
  --paper:   #F6F8FB   cool exercise-book white
  --rule:    #DCE4F0   faint blue ruling, hairlines
  --ink:     #161E33   blue-black body text
  --pencil:  #4F5870   secondary text, margin facts
  --blue:    #1F33A6   royal fountain-pen ink: display type, links
  --red:     #C42A37   margin rule and red-pen notes only (contrast 5.1:1)

Type
  text + display: "Atkinson Hyperlegible Next", 200–800. Display is 800 with
                  tight tracking; lede text is 300.
  hand:           "Kalam" 400/700 (Indian Type Foundry). Red-pen notes and the
                  signature only.
  scale:          16 · 18 (body) · 22 · 28 · 40 · 64 · 104–160 (name)
  measure:        62ch body

Space    8px base; ruling pitch 32px (= body line-height 2rem)
Radius   0 everywhere (it is paper), except the photo: none either
Motion   one moment: the red-pen underline under the name draws once on load.
         Everything else is static. Reduced motion shows it already drawn.
```

## 6. Layout concept [decide]

Write one sentence plus an ASCII wireframe for the hero and for one case study.

Two columns on every section: a 200px margin on the left of a red double rule,
and the page column on the right. Content is left-aligned and ragged-right.

```
HERO (desktop)
+------------+|+-------------------------------------------------+
| Shruthi A. ||  About  Experience  Skills  Approach   Contact   |
|            ||                                                 |
| Bangalore  ||  Shruthi                              +-------+ |
|            ||  Arogyaswamy                          | photo | |
| (red pen:  ||  ~~~~~~~~~~~~ (red underline draws)   |       | |
|  "science  ||                                       +-------+ |
|  & maths") ||  Engineer, then teacher. Now designing how      |
|            ||  children learn science and mathematics.        |
| 2019–23    ||  B.Tech ECE, BVRIT Hyderabad                    |
| 1 year     ||  Pre-primary teacher, Footprints                |
| now        ||  B.Ed, CHRIST University                        |
+------------+|+-------------------------------------------------+

EXPERIENCE ENTRY
| Phase 1    ||  B.Ed teaching internship                       |
| Grades 6–9 ||  Pre-service educator, science & maths          |
| Bengaluru  ||  paragraph … bullets …                          |
|            ||  Focus: Differentiated instruction, …           |
```

On mobile the margin collapses to a narrow red rule on the left, and margin
facts move above each entry as a small pencil-grey line.

## 7. Quality floor (always)

- Responsive from 360px to 1600px wide, with no horizontal scroll.
- Visible keyboard focus. Skip link. Semantic headings in order.
- WCAG AA contrast for body text. Large display text at least 3:1.
- `prefers-reduced-motion` respected.
- Print / "Download as PDF" still works (see `@media print` in `style.css`).
- No console errors. Images have `alt` and explicit dimensions.

## 8. Decision log

| Date | Decision | Why |
|------|----------|-----|
| 2026-12-22 | Design skills and this brief added; the old storybook look is retired as a default | It matched the generated-page clichés listed in §4 |
| 2026-12-22 | Direction "Exercise book" chosen over "Schematic" and "Chalkboard" | Schematic was a gimmick about her past; chalkboard is the default teacher look; the notebook is her daily material and puts the margin to real use |
| 2026-12-22 | Removed marquee, counters, floating tags, confetti, custom cursor, tilt, magnetic buttons | Banned in §4; none of them carried information |
| 2026-12-22 | Tag pills replaced by one "Focus:" line per entry | Up to ten pills per entry read as noise |
| 2026-12-22 | Each `.row` carries its own ruling; every line-height is a multiple of `--line` per breakpoint | Text must sit on the ruled lines, and per-row ruling stops small drifts from adding up |
| 2026-12-22 | Name sizes are fixed per breakpoint (2.75 / 3.75 / 5.5 / 7.25rem), not fluid; the photo sits beside the name from 1100px up | Fluid sizes broke the line grid; checked to fit at 360–1600px |
| 2026-12-22 | Below 720px the margin collapses to a rule at the left edge, and margin facts become a line above each entry | No room for a margin column on phones |
