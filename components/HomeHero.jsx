'use client';

import { useState } from 'react';
import Link from 'next/link';

const journeys = [
  {
    label: 'Websites', need: 'A new website', slug: 'custom-website-design',
    title: 'From a search to a quote request',
    steps: [['Find the right service', 'A clear page explains what you do.'], ['Share the details', 'A short form captures the job and location.'], ['Reach the right person', 'Your team gets the brief in their inbox.']],
    link: 'Explore custom web design',
  },
  {
    label: 'Funnels & CRM', need: 'GoHighLevel funnel or CRM', slug: 'ghl-funnels',
    title: 'From a campaign to a booked call',
    steps: [['Follow a campaign link', 'A landing page answers the buyer’s question.'], ['Choose a time', 'Your calendar shows available appointments.'], ['Confirm the booking', 'GoHighLevel updates the contact record.']],
    link: 'Explore GoHighLevel funnels',
  },
  {
    label: 'Automation', need: 'Business automation', slug: 'automations',
    title: 'From an enquiry to a follow-up',
    steps: [['Assign the enquiry', 'A new request goes to its owner.'], ['Check for a reply', 'A reminder runs only if the lead is waiting.'], ['Stop when booked', 'The booking cancels the next reminder.']],
    link: 'Explore business automation',
  },
];

export default function HomeHero() {
  const [current, setCurrent] = useState(0);
  const example = journeys[current];
  function choose(i) {
    setCurrent(i);
    window.dispatchEvent(new CustomEvent('flowzync-service', { detail: journeys[i].need }));
  }
  return (
    <section className="journey" aria-labelledby="home-heading">
      <div className="h-wrap journey-layout">
        <div>
          <p className="h-eyebrow h-eyebrow-light"><span aria-hidden="true" />WordPress &amp; GoHighLevel studio</p>
          <h1 id="home-heading">Web design for <span>small businesses.</span></h1>
          <p className="journey-intro">We build WordPress websites that make it easy to call, book or request a quote. We can also connect your forms to GoHighLevel so your team knows who needs a reply.</p>
          <div className="journey-actions">
            <Link href="#enquire" className="h-btn h-btn-primary">Get a free quote <span aria-hidden="true">↗</span></Link>
            <a href="#work">See our work <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="journey-board">
          <div role="group" aria-label="Choose a customer journey" className="journey-switch">
            {journeys.map((j,i) => <button key={j.label} type="button" aria-pressed={current === i} aria-controls="journey-preview" onClick={() => choose(i)}>{j.label}</button>)}
          </div>
          <div className="journey-preview" id="journey-preview" data-tone={current} aria-live="polite" aria-atomic="true">
            <p className="journey-caption">Example journey <span aria-hidden="true">0{current + 1} / 03</span></p>
            <h2>{example.title}</h2>
            <ol>
              {example.steps.map(([action, outcome], i) => (
                <li key={action}><span aria-hidden="true">{['↗','↓','✓'][i]}</span><div><strong>{action}</strong><p>{outcome}</p></div></li>
              ))}
            </ol>
            <Link className="h-link" href={'/services/' + example.slug}>{example.link} <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
