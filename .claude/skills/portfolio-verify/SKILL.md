---
name: portfolio-verify
description: Open the portfolio in a real headless browser, take desktop/mobile/print screenshots, and report layout bugs (horizontal overflow, console errors, missing alt, broken images, off-brief fonts and colours). Use after any visual change to index.html or style.css, before committing, or when asked to "check", "screenshot", or "see what it looks like".
---

# Verify the portfolio in a browser

```bash
node .claude/skills/portfolio-verify/verify.mjs
```

Options: `--out <dir>` (default `.verify/`, which git ignores), `--only desktop|mobile|print`.

The script serves the repo root on a local port with no dependencies besides
Playwright, then writes:
- `desktop.png` (1440 wide, full page), `mobile.png` (390 wide, full page),
  `hero-desktop.png` (first viewport only), `print.pdf` (print media)
- `report.json`, which it also prints to the console:
  - `consoleErrors`, `pageErrors`, `failedRequests`
  - `overflow`: per width, `horizontalScroll` (true is a bug) plus the unclipped
    elements that stick out. If `horizontalScroll` is true but the list is empty,
    the cause is a `::before`/`::after` pseudo-element or a transform. Search
    `style.css` for wide or translated pseudo-elements.
  - `imagesMissingAlt`, `brokenImages`
  - `fontsUsed`: the computed `font-family` values in use, with counts
  - `bannedFonts`: any computed family on the DESIGN.md §4 ban list
  - `colorsUsed`: the most frequent text and background colours

## How to use the result

1. **Open the PNGs with the Read tool and look at them.** The JSON catches bugs
   but not taste. Critique against `DESIGN.md`.
2. Treat any non-empty `consoleErrors`, `pageErrors`, `overflow`, `brokenImages`,
   or `bannedFonts` as a bug to fix before showing the user.
   Note that `bannedFonts` will flag Fraunces and DM Sans until the redesign
   replaces them. That is expected before Stage 2 of `portfolio-redesign`.
3. Send the user `hero-desktop.png` and `mobile.png` (SendUserFile, or attach
   them) when asking for approval of a stage.

If Chromium fails to launch, do not run `playwright install`. The environment
already provides the browser. Use `executablePath: '/opt/pw-browsers/chromium'`
if a project-pinned Playwright cannot find it.
