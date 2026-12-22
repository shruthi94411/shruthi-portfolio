# Shruthi Arogyaswamy: portfolio

A static one-page site with no build step and no dependencies. It is deployed as-is.

- `index.html`: all content and the inline SVG icon sprite
- `style.css`: all styles, with design tokens in `:root` and print styles in `@media print`
- `script.js`: progressive enhancements only; the page must work without it
- `avatar.jpeg`: profile photo
- `DESIGN.md`: **the design brief and system. Read it before any visual change.**

## Design work: use the project skills

| Skill | When |
|-------|------|
| `portfolio-redesign` | Any redesign or restyle. Staged: brief, 3 directions, hero, Experience, scale |
| `portfolio-critique` | Polishing or reviewing an existing design without changing direction |
| `portfolio-verify` | After every visual change: screenshots plus a layout-bug report |
| `frontend-design` | Anthropic's general taste guidance; the other skills build on it |

Hard rules (details in `DESIGN.md` §4):
- No generic defaults: no Inter or Roboto, no cream plus terracotta, no identical
  card grids, no uniform shadows, no eyebrow labels, no middle-dot meta strings.
- Never invent facts about Shruthi (roles, schools, numbers, testimonials).
- Keep print and "Download as PDF" working.
- Look at the screenshots before you say a visual change is done.

## Preview

```bash
node .claude/skills/portfolio-verify/verify.mjs
```

The output goes to `.verify/`, which git ignores. To browse the site by hand, run
`python3 -m http.server` from the repo root.
