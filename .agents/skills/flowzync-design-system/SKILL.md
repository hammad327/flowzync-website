---
name: flowzync-design-system
description: Specify or extend Flowzync tokens, reusable React components and states when implementing consistent site UI or preparing a design brief for a coding agent.
---

# Extend the existing design system

Inspect the current checkout first. Trace the target route to its component, styles, content source and sibling uses. Check `app/globals.css` for shared tokens, `app/home.css` for homepage rules and `lib/brand.js` for the approved mark and asset colours.

- Map each visual role to a token and each interaction to an existing component where suitable. The mint fill token `--accent` and the text token `--accent-text` have different roles. Measure each actual colour pair, including hover and focus on dark sections.
- Specify inputs, semantics, content length limits, layout changes and relevant states. For a service card include its linked heading, wrapping behaviour, keyboard focus, optional artwork and missing-image fallback. Preserve one clear destination.
- Prefer a local variant when one page needs a different treatment. Before changing a global token or selector, identify other consumers and preview representative routes. Keep browser-only interaction in the smallest practical client component.
- Give a coding agent a bounded brief containing the files, tokens, allowed variations, example real content, states, invariants and acceptance checks. Include what should stay unchanged. Review generated output against this brief.

Report new tokens or variants with the reuse case, affected routes and verification evidence. If a change has only been specified, distinguish the proposal from completed implementation.
