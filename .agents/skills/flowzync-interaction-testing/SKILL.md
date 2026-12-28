---
name: flowzync-interaction-testing
description: Prototype and test Flowzync interactive UI, especially hero controls, mobile navigation and enquiry form states, on a local or isolated preview.
---

# Test a working interaction

Choose the uncertain behaviour and the smallest prototype that can answer it. Write the expected outcome before testing. Use synthetic content and stub external actions locally so testing cannot create leads, email clients or send analytics.

## Hero and navigation

Inspect `components/HomeHero.jsx` and `components/Nav.jsx` when relevant. Walk the page using keyboard alone and repeat at a narrow touch viewport. Verify focus stays visible, inactive slides stay out of the tab sequence, manual selection changes the visible offer and destination together, and users can pause movement. Check hover, focus, explicit pause and reduced motion separately. Verify that closing the mobile menu restores useful focus. Consult [W3C carousel guidance](https://www.w3.org/WAI/tutorials/carousels/).

## Enquiry

Trace `components/HomeEnquiry.jsx` and the contact route separately. Locally simulate challenge loading and failure, missing fields, invalid input, delayed responses, repeated activation, rejection, retry and success. Verify that input survives recoverable errors, each error identifies a fix, status updates reach assistive technology and one action produces one intended submission. Preserve server validation and spam controls. Follow [W3C form guidance](https://www.w3.org/WAI/tutorials/forms/notifications/).

Return the route, viewport, input method, starting state, steps, expected and observed outcome, and remaining gaps. Separate mocked behaviour from end-to-end evidence. A successful build alone does not verify interaction.

## Stress the first visit

Test first use, an empty result, maximum-length valid input, longer translated labels and a slow connection. Check that first activation produces immediate feedback, waiting has a useful explanation, and success stays perceivable long enough to understand. Include a recovery action for empty and failed states. Record the specific fixture that exposed each defect.
