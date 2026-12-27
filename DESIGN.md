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

## 2. Direction: "Blackboard" (chosen by Shruthi from 10 variations, 2026-12-27)

The whole page is one long classroom blackboard in a wooden frame, with a chalk
ledge at the bottom. Headings are chalk lettering; a few paper things are pinned
to the board (polaroid, index cards, a class-rules poster). It is her
daily material as a teacher, and it invites play.

Vibe words:
- **Hands-on.** Visitors pick up chalk and draw on the board; the page answers.
- **Classroom.** Lesson, quiz, show your working, class rules, homework: the
  section names come from a school day, not from a portfolio template.
- **Legible.** Body text stays in Atkinson Hyperlegible Next; handwriting is for
  headings and short notes only.

Interactions (each one shows something):
1. **Draw on the board (hero).** Four chalk colours and a duster on the wooden
   ledge. On touch screens you pick up a chalk first, so the page still scrolls.
2. **Name written in chalk** on load: the one orchestrated motion moment.
3. **"Show your working"** expands each experience entry (`<details>`).
4. **Pop quiz** for strengths: reveal answers, with a running score.
5. **Copy email** with confirmation; **Download as PDF** prints a clean,
   light version.

## 3. Reference anchors

| Reference | Take from it | Do not take |
|-----------|--------------|-------------|
| A green school blackboard with a wooden frame and chalk ledge | Slate green, chalk dust, the ledge as a toolbar | Clip-art apples and ABC borders |
| Teacher's board work | Underlines, boxed answers, ticks, "show your working" | Grades and red crosses |
| Notice-board pins | A few paper items pinned at angles | Cluttered collage |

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
- No marquee ticker, magnetic buttons, confetti, custom cursors, or fade-up on
  every section. One orchestrated motion moment (the name written in chalk);
  every other motion answers a visitor's action (draw, open, reveal, copy).

## 5. Tokens

```
Color
  --slate:   #24382F   board
  --slate-2: #2C4438   board highlights, cards on the board
  --chalk:   #F2F0E6   main chalk / body text on the board
  --chalk-2: #C9D3CB   secondary chalk text
  --yellow:  #F7E27A   headings, key chalk marks
  --pink:    #F4A6B8   notes, dates
  --blue:    #9FD3F2   sub-headings, links
  --wood:    #7A4E2D   frame and ledge
  --paper:   #FFFDF7   pinned paper items (with --ink #2B2B2B text)

Type
  headings: "Cabin Sketch" 700 (chalk lettering), roughened by an SVG filter
  notes:    "Patrick Hand" (short chalk notes, captions, quiz)
  body:     "Atkinson Hyperlegible Next" 400/700
  scale:    16 · 18 (body) · 24 (notes) · 40–64 (h2) · 56–128 (name)

Radius   paper items 2–4px; buttons on the ledge 999px; nothing else rounded
Motion   name writes in once (1.6s); hover lifts pinned paper by 2px
```

## 6. Layout concept

```
+=========================== wood frame ===========================+
| Lesson 1: who is your new teacher?            [polaroid photo]   |
| SHRUTHI                                       "that's me!"       |
| AROGYASWAMY  (written in chalk)                                  |
| engineer + educator + designer                                   |
|  ~ doodles anyone can draw ~                                     |
|==== ledge: [white][yellow][pink][blue] chalk   [duster] =========|
| About ......... index cards pinned: B.Ed, B.Tech                 |
| Experience .... chalk timeline, [Show your working] per entry    |
| Pop quiz ...... 8 questions, reveal answers, score 0/8           |
| Philosophy .... chalk letter + pinned "Class rules" poster       |
| Homework ...... email (copy), phone, LinkedIn, PDF               |
+==================================================================+
```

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
| 2026-12-27 | Shruthi chose the Blackboard variation (03) out of 10; built it into the full site | The exercise book felt too basic; Shruthi asked for interactivity |
| 2026-12-27 | Sound: a typewriter key per letter of the name, chalk scratch that follows drawing speed, and a switch in the top bar | Requested by Shruthi. Synthesised with Web Audio; browsers mute it until the first click or tap |
| 2026-12-27 | Drawing works on the whole page, through a floating chalk tray | Requested by Shruthi. Text and buttons stay usable until a chalk is picked up |
| 2026-12-27 | Sound shows as on by default; the first click or tap retypes the name with sound | Requested by Shruthi. Browsers block audio before that first interaction |
