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

## 2. Vibe words [decide]

Pick 2–3 words. Each one should rule something out.

- _e.g. "lab notebook", "quiet", "tactile"_
- …

## 3. Reference anchors [decide]

Add 1–3 real references (URLs or images in `design/refs/`) and say what to take
from each one. Adjectives alone produce generic output.

| Reference | Take from it | Do not take |
|-----------|--------------|-------------|
| …         | …            | …           |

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
Color   (4–6 named values)
  --paper:   #……   page background
  --ink:     #……   body text
  --ink-2:   #……   secondary text
  --accent:  #……   the one accent, used sparingly
  --…

Type
  display: <family>, <weights>   role: name, section heads
  text:    <family>, <weights>   role: body, UI
  scale:   e.g. 1.333 (perfect fourth) or a hand-set list of steps
  measure: 60–72ch body

Space    4px base; steps 4, 8, 12, 16, 24, 32, 48, 72, 112, 160
Radius   at most 2 values, with a reason for each
Motion   one easing curve, one duration scale; honour prefers-reduced-motion
```

## 6. Layout concept [decide]

Write one sentence plus an ASCII wireframe for the hero and for one case study.

```
HERO
+---------------------------------------------+
|                                             |
+---------------------------------------------+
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
