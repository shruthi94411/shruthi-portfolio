---
name: portfolio-redesign
description: Redesign this portfolio site (index.html, style.css, script.js) in stages: brief, three directions, the hero only, one case study, tokens, then scale to the rest. Use when asked to redesign, restyle, re-theme, or "make the portfolio look less generic / more original", or to start over on the visual direction.
---

# Portfolio redesign

This is a static site with no build step: `index.html`, `style.css`, `script.js`,
`avatar.jpeg`. Design rules live in `DESIGN.md` at the repo root. Read it first, every time.

Also apply the `frontend-design` skill (vendored in `.claude/skills/frontend-design`).
This skill adds this project's process on top of it. Where they conflict,
`DESIGN.md` wins.

## Stage 0: Load the brief

1. Read `DESIGN.md`. Note which **[decide]** sections are still empty.
2. Skim `index.html` for the real content: sections, headings, copy, and links.
   Never invent credentials, numbers, schools, or testimonials. Copy can be
   rewritten for clarity, but facts come only from the existing page or from the
   user.
3. If vibe words or references are empty, ask the user for 2–3 vibe words and
   1–2 references. Offer to proceed with your own proposals if they would rather
   choose from options.

## Stage 1: Three directions, on paper

Propose **three** clearly different directions. Each one gets:
- a name and one sentence on the idea, drawn from her world (classrooms, lab
  notebooks, circuit boards, chalk, field journals, picture books, IEP plans, and so on)
- 4–6 named hex values
- two typefaces with their roles, none of them on the banned list
- an ASCII wireframe of the hero
- the one bold move: the single memorable element

Then run the frontend-design self-check on each one: "Would I produce this for
any portfolio?" Revise any part that would, and say what you changed.
Ask the user to choose one (or mix). **Do not write CSS before a direction is
chosen.** Record the choice in `DESIGN.md` §2, §3, §5, §6 and the decision log.

## Stage 2: Hero only

- Put the tokens in `:root` at the top of `style.css`. Remove the old palette
  variables that the new design no longer uses.
- Build only the nav and hero. Leave the other sections as they are, even if they
  clash for now.
- Run the `portfolio-verify` skill. Look at the desktop and mobile screenshots
  yourself, critique them against `DESIGN.md` §4, fix, and run it again. Show the
  screenshots to the user.
- Stop for approval. Hero type, palette, and rhythm are locked only when the user
  says so.

## Stage 3: One deep section

Redesign **Experience**, the closest thing to a case study, using the locked tokens.
This proves that the system works for dense content, not just a hero. Verify, show
the user, and get approval.

## Stage 4: Scale

Apply the system to About, Skills, Approach (philosophy), Contact, footer, and
print styles. Then:
- Delete dead CSS and JS left over from the old design: blobs, marquee, magnetic
  buttons, counters, floating tags, and any that no longer have markup.
- Run `portfolio-verify` once more, including the print check.
- Run the `portfolio-critique` skill for a final polish pass.

## Working rules

- Small commits, one per stage, with messages that say what changed visually.
- Keep the text in the HTML (no content in CSS `content:` or JS strings), so
  the page still reads correctly with CSS off.
- Keep the PDF download button and print styles working at every stage.
- If a stage reveals that a `DESIGN.md` decision was wrong, update `DESIGN.md`
  first, then the code.
