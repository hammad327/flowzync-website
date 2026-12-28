---
name: flowzync-visual-review
description: Critique Flowzync page layouts, compare design directions or review AI-generated mockups for visual hierarchy, brand fit and accessibility.
---

# Review a Flowzync layout

Start with the visitor's question and the action the page should make easy. Inspect the current page and candidate at matched mobile and desktop widths, with the same content. If only code is available, label visual conclusions as hypotheses.

- Trace the first three things that attract attention. Look for an offer, credible evidence and a next step. Flag a decorative panel, badge or repeated call to action when it competes with one of these.
- Compare typography, whitespace, alignment and imagery against a shipped sibling page. Explain which difference helps the visitor. For the homepage, check each of the three service themes in `components/HomeHero.jsx`, including its longest heading and pricing line.
- Test the actual foreground and background combinations, text resizing and narrow reflow against [WCAG 2.2](https://www.w3.org/TR/WCAG22/). Record the affected element, state and measured result. Check clipping even when global horizontal overflow is hidden.
- When choosing between directions, compare them against the same visitor task, visual clarity, brand fit and accessibility criteria. Separate aesthetic preferences from failures a reviewer can reproduce.

Return the strongest direction, what to preserve and the highest-impact correction with its location and a visual acceptance check. Never infer conversion gains from a screenshot.

## Isolate the cause

Write one sentence naming the mismatch between the brief and the screen. Change one variable in a proposed comparison and keep the rest fixed. If using references, first state the question they should answer. Consider a reference outside web design, such as a timetable for comparing availability. Record why its hierarchy helps here and where it would fail.
