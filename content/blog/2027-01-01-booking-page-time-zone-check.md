---
title: "Test a Booking Page Across Two Time Zones"
seoTitle: "Test a Booking Page Across Two Time Zones"
description: "Compare a booking page, calendar event and reminder across two time zones, including the weeks when seasonal clock changes differ."
date: "2027-01-01"
publishAt: "2027-01-01T08:15:00+05:00"
category: "Automation"
cover: "/images/blog/gohighlevel-rescheduled-appointment-reminders.jpg"
tags: ["booking time zone test","Automation"]
faqs: [{"q":"Which time zone should the confirmation show?","a":"Name the zone beside the appointment. If the meeting is in person, make the venue’s local time clear too."},{"q":"Do I need to test a new booking after a reschedule?","a":"Test the existing appointment first. Its old invitations and queued reminders are often where a discrepancy becomes visible."}]
---

An adviser in London and a client in New York can both read “Tuesday at 10” and have completely different meetings in mind. A time on its own is an incomplete booking confirmation.

## Build a two-person test

Use a private test calendar and two controlled accounts. Set one calendar to London and the other to New York. Pick a date when both teams normally work. Note the meeting time in each city using a trusted calendar comparison.

Record four observations for each person. What did the booking page show? What did the confirmation say? Where did the event land in the calendar? When was the reminder scheduled? The displayed hours may differ, but they must describe one instant.

A useful test record fits on a single line. “London, Monday 23:30, 90 minutes, finishes Tuesday 01:00.” Write the equivalent start and finish for the other participant. This adds a date boundary to the exercise and can expose a reminder that names the wrong day.

## Include a seasonal boundary

Choose another appointment near a clock change and check the actual date in both cities rather than adding a fixed offset. Move that booking to the following week. Follow the [rescheduling checklist](/blog/gohighlevel-rescheduled-appointment-reminders) to catch reminders left on the original date.

Add both dates to the acceptance test for a [GoHighLevel booking funnel](/services/ghl-funnels). A screenshot of a single time picker cannot confirm the whole journey.
