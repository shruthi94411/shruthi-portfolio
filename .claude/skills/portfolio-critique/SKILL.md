---
name: portfolio-critique
description: Refine the existing portfolio design without starting over. Audits hierarchy, spacing, type scale, contrast, consistency and generic-AI tells against DESIGN.md, then applies targeted fixes. Use for "polish", "tighten", "review the design", "what's off about this page", or after a redesign stage.
---

# Portfolio critique and polish

Use this for refinement, not regeneration. Keep the chosen direction and make it
sharper.

## 1. Look before judging

Run the `portfolio-verify` skill to get fresh screenshots at desktop and mobile
sizes. Open and look at them. Read `DESIGN.md`.

## 2. Audit

Score each item **pass**, **weak**, or **fail**, and give the selector or line
for each weak or fail result.

**Hierarchy**
- Can you tell in 3 seconds who she is and what she does?
- Is there one clear entry point per section?
- Is the display-to-body size ratio at least 4×, and do weights sit at the
  extremes?

**Rhythm and spacing**
- Does every margin and padding value come from the space scale in `DESIGN.md` §5?
- Does vertical rhythm between sections follow a pattern, not ad hoc values?
- Is body text measure between 60 and 72ch?

**Type**
- Are only the declared families loaded and used? Check the Google Fonts URL
  against the `font-family` rules.
- Is any heading accenting a single word, or using an eyebrow label, or meta
  text with middle dots?

**Colour**
- Are all colours tokens, with no stray hex values in rules?
- Is the accent rare enough to mean something?
- Does body text meet AA contrast?

**Generic tells** (`DESIGN.md` §4): list every one that is still present.

**Craft**
- Do focus states, hover states, and the reduced-motion path all work?
- Does mobile lose meaning, not just shrink?
- Does print output look right?

## 3. Fix

Order fixes from most visible to least. Make the smallest edit that solves each
problem. Remove before you add: apply Chanel's rule from frontend-design and take
one accessory off. Do not change direction-level decisions such as palette or
typefaces without asking. Propose those instead.

## 4. Re-verify

Run `portfolio-verify` again. Report the before and after for each fix, and list
anything left as weak.
