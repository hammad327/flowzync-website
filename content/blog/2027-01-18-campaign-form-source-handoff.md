---
title: "Keep the Campaign Context With a Website Enquiry"
seoTitle: "Keep the Campaign Context With a Website Enquiry"
description: "Trace a campaign enquiry from landing page to CRM without confusing a visitor’s original source with the service they need today."
date: "2027-01-18"
publishAt: "2027-01-18T08:15:00+05:00"
category: "Automation"
cover: "/images/blog/ga4-generate-lead-form-tracking.jpg"
tags: ["campaign lead attribution","Automation"]
faqs: [{"q":"Can a campaign name decide which service a visitor needs?","a":"Use it as context. Route by the current request when the visitor has explicitly chosen a service."},{"q":"What if the source is unavailable?","a":"Keep an unknown value and accept the enquiry. Missing attribution should not prevent a genuine customer from contacting you."}]
---

A visitor follows a maintenance campaign, reads about a redesign and requests a new website. If the CRM labels the enquiry “maintenance” just because of the first page, the wrong person may call back.

## Separate three pieces of information

Keep the original campaign, the page where the form was completed and the service the visitor selected in distinct fields. Record attribution only where permitted. Keep personal information out of campaign URLs and analytics labels.

Prepare a synthetic example with an initial source of “winter maintenance”, a final page of “contact” and a requested service of “redesign”. Ask the team which queue should receive it and why.

## Test a second visit

Return directly through a bookmark and submit a different fictional request. Confirm that the first record still describes its original enquiry. Check what happens with tracking declined too.

An example acceptance record might read “First campaign retained, current request redesign, assigned to the website team, one enquiry created.” If the visitor declines tracking, the expected record instead leaves campaign information blank while keeping the chosen service.

Review the [form measurement checklist](/blog/ga4-generate-lead-form-tracking) alongside your [CRM setup](/services/ghl-crm-setup). A counted submission and a correctly routed enquiry are separate checks.
