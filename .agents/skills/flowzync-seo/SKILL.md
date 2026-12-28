---
name: flowzync-seo
description: Audit Flowzync's Next.js website, prioritize organic enquiries, plan search content and internal links, or validate metadata, indexing, international SEO, structured data and AI search visibility. Use with seo-audit when available.
---

# Flowzync search review

Default to a read-only report. Implement only requested changes. Keep customer records, analytics exports, credentials and unpublished work out of public files. Use aggregate data. Access to the repository does not imply access to Search Console, analytics or paid research services.

## Establish evidence

1. Read repository instructions, `lib/site.js`, `lib/meta.js`, `app/layout.jsx`, `app/sitemap.js`, `app/robots.js`, and the relevant page and data modules. Confirm the live host and locale conventions. Check current source against production before declaring a live issue.
2. Identify the buyer, intended country, preferred language, service, decision stage and useful next action. Prioritize qualified enquiries. Record the evidence source, date range, country, device, page and query grouping where available. Flag missing data. Never fabricate metrics or equate a built page with an indexed page.
3. Inspect representative URLs from home, service, industry, location, project, blog, resource and localized routes. Include changed templates and high-value pages. State sample size and exclusions. Keep private routes such as `/admin` and API endpoints out of public discovery and audit data. Robots directives cannot secure a private route.

## Decide which pages to improve

- Compare Search Console clicks, impressions, CTR and average position over comparable periods. Account for seasonality, device, geography, query mix, branded traffic and SERP features. Check aggregate organic conversions separately. Find relevant queries with weak clicks, declining useful pages and several URLs answering the same need. Diagnose tracking and indexing first.
- Map each distinct buyer intent to a preferred URL, supporting evidence, internal links and a measurable next step. Check live result formats and recurring questions if accessible. Label competitor traffic as estimated. Learn from useful formats without borrowing text, assets, claims or brand demand.
- Prefer a refresh when an existing URL can satisfy the need. For a new URL, identify a distinct task and original value. Compare overlapping pages before proposing consolidation. Preserve established URLs or provide an explicit redirect and internal link migration plan.
- For example, a buyer comparing WooCommerce refund workflows may need a worked example in a guide, a link to a relevant implementation, then a route to `/services/woocommerce-development`. Check the actual pages before proposing changes. Avoid adding a second article if the current guide already answers the question.

## Review the page and its discovery path

- Answer the question early. Add practical examples, limitations, original evidence and relevant sources. Verify client permissions, author expertise, case studies, prices and claims. Do not invent experience, reviews, addresses, metrics or update dates. Require distinct local usefulness for each area served. Do not imply a physical office without evidence.
- Check coherent titles, concise descriptions, visible main heading, semantic subheads, useful image alternatives and a clear next step. Preserve Flowzync's one-H1 test as a project convention. Avoid keyword quotas, automatic truncation and unnecessary slug changes.
- Check crawlable contextual links in both directions between service hubs, industry examples, projects, articles and useful tools. Compare inbound links against inventory to catch orphans. Use descriptive anchors. Propose editorial partnerships based on genuine utility. Avoid link purchases, link exchanges, fake endorsements and unsolicited outreach.
- Inspect HTTP responses, rendered content, redirects, canonical URLs, robots meta and headers, crawler access, sitemap membership and accurate last-modified dates. Verify intentional exclusions. For a missed URL, inspect Search Console's reported reason and selected canonical when available. Fix the underlying cause before recommending recrawl.
- Review `lib/locales.js` and `app/[locale]`. For translated equivalents check self-canonicals, language declarations, reciprocal hreflang, valid destination status and appropriate x-default. Do not collapse localized pages into a different language.
- Compare JSON-LD entities with visible facts and consistent IDs. Test supported rich results and validate other schema separately. Do not promise FAQ results, AI inclusion, or rankings. Keep important facts in crawlable text. Treat sampled AI mentions, linked citations, referral visits and qualified enquiries as separate observations. Record prompt, date, market, system and actual citation for any sample. Do not change crawler or training permissions without a specific request.
- Evaluate mobile usability and field Core Web Vitals at the 75th percentile where available. Target LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1. Use lab traces to diagnose image loading, font shifts and script costs. Check quote forms, navigation and chat accessibility without submitting real enquiries or changing consent.

## Validate and report

For authorized changes, use a clean development checkout and the lockfile. Build with `npm run build` after dependencies are available. Inspect `scripts/check-site-seo.mjs` for generated report writes, then run `node scripts/check-site-seo.mjs` and `node scripts/check-homepage.mjs` against the build. Prefer a POSIX environment for the SEO script because it constructs URL paths from filesystem paths. Review generated diffs. Preserve `docs/seo-url-baseline-2026-10-27.json` and investigate failures before changing tests. Verify changed URLs in rendered HTML and separately list production checks still pending.

Output a prioritized table with affected URL or template, observed evidence, cause or hypothesis, impact, confidence, remedy, owner and verification. Separate crawl blockers from content opportunities and experiments. Include a measurement window, baseline, success measure and rollback trigger. Report untested conditions explicitly.

## Research references

For intent mapping, content refreshes, AI visibility and the limits of the video evidence, read [video decisions](references/videos.md). For crawl triage, query analysis and evaluating location pages, apply the [channel checklist](references/channel.md). Use current first-party documentation when advice conflicts. Never publish a location claim based only on keyword demand.

## Checks that change the recommendation

- For query research, reuse a dated brief with buyer, offer boundaries, market, language, proof and next action. Separate observed demand from inferred questions. Assess organic competition from relevant results. Paid advertiser competition cannot substitute for this assessment.
- For indexing, compare intended public URLs with the reachable link graph. Record click depth, parent hub, contextual inbound links and template links separately. Investigate excluded URLs before recommending a fix. A crawled but unindexed status alone cannot diagnose poor quality. For each proposed link specify source, placement, anchor, destination and reader benefit.
- For a template issue, compare the initial response with the rendered page and a sibling URL. Check breadcrumb destinations, preview image availability and redirects. Recommend a permanent redirect only for a genuine replacement. Otherwise consider a proper 404 or 410 for removed content.
- For measurement, verify that a successful test enquiry counts once and a failed attempt counts zero times in an isolated, consent-aware test. Do not transmit test leads or personal data to production. For AI comparisons, hold queries, locale and platform constant, report the denominator and separate missing observations from zero citations.
