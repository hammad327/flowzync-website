---
name: flowzync-design-rationale
description: Present Flowzync design decisions in a review, PR or portfolio case study with traceable evidence, tradeoffs and a clear validation plan.
---

# Present a design decision

Identify the reader. For a client, explain the visitor's difficulty and the decision they need to make. For an implementation reviewer, include the route, shared components and regression risks. For a public case study, check what the client has approved for publication.

1. State the visitor task and the observed obstacle. Anchor the observation to a screenshot, reproducible walkthrough, approved brief or aggregate measurement. Label assumptions.
2. Show the decision in context. Use matched before and after views when available, or describe the exact UI state when evidence is textual. Explain the strongest competing option and the tradeoff that determined the choice.
3. Separate delivered work, verified behaviour and business impact. For example, demonstrating that keyboard users can pause the hero proves a control works. It says nothing about lead volume. Cite the comparison window and source for any numerical result.
4. For portfolio work, compare claims with `lib/projects.js` and the approved assets referenced by `lib/projectShots.js`. Remove private details, unpublished customer information and unsupported testimonials.

Close with the outstanding decision or next validation step, naming the evidence that would change the recommendation. A draft stays a draft until publication is requested.

## Tailor the handoff

Lead with the recipient’s problem. Pick the closest one or two approved projects, state a supported outcome for each, then show how the decision produced it or explain where causality is uncertain. Link the wider portfolio last. When launch materials are requested, reuse the verified before-and-after views in one accessible format such as a captioned walkthrough. Check permissions and remove personal data before sharing.
