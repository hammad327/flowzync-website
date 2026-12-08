'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/Icons';

// ─────────────────────────────────────────────────────────────
//  HOMEPAGE HERO
//
//  The owner's preferred three-slide hero (Websites · Funnels & CRM ·
//  Automation, each with its own colour theme), redesigned with the
//  ui-ux-pro-max checklist:
//  · Each slide pairs its message with a structured panel in one
//    shared frame: what goes into every website, the funnel journey
//    from first click to booked call, and an example follow-up
//    workflow. Built in HTML and CSS: no screenshots, no client work
//    and no numbers.
//  · The price line sits under every call to action.
//  · Auto-advance is driven by a visible progress bar on the active tab.
//    It stops on hover, focus or the pause button, and never runs when
//    the visitor prefers reduced motion (the skill's carousel rules).
//  · Inactive slides are inert and hidden from assistive technology.
// ─────────────────────────────────────────────────────────────

const slides = [
  {
    label: 'Websites', theme: 'forest',
    kicker: 'Custom website design · WordPress · E\u2011commerce',
    first: 'Custom websites.', second: 'First impressions that last.',
    description: 'A distinctive website, a clear message, and an easy way for the right customers to find you and take the next step.',
    cta: 'Get a free quote', explore: 'Website design', service: '/services/custom-website-design', art: 'site',
  },
  {
    label: 'Funnels & CRM', theme: 'ivory',
    kicker: 'GoHighLevel · Landing pages · Booking journeys',
    first: 'Turn a little interest', second: 'into what’s next.',
    description: 'A focused landing page for every campaign, a place in your CRM for every enquiry, and a clear next step for every customer.',
    cta: 'Plan your funnel', explore: 'GoHighLevel funnels', service: '/services/ghl-funnels', art: 'journey',
  },
  {
    label: 'Automation', theme: 'teal',
    kicker: 'Business automation · Zapier · Make · Follow-up',
    first: 'Less chasing.', second: 'More moving forward.',
    description: 'Connect the tools behind your website. Instant replies, reminders and hand-offs, so fewer enquiries slip through the gaps.',
    cta: 'Automate your follow-up', explore: 'Business automation', service: '/services/automations', art: 'workflow',
  },
];

const DURATION = 9; // seconds per slide

function Tick() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

// One frame for all three slides: a header, the content, and the
// platforms it is built on, so the hero reads as one consistent system.
function Panel({ icon, title, sub, badge, tools, children }) {
  return (
    <div className="hs-art">
      <div className="hs-card">
        <div className="hs-card-top">
          <span className="hs-card-icon"><Icon name={icon} color="currentColor" size={20} /></span>
          <div className="hs-card-title">
            <p>{title}</p>
            <small>{sub}</small>
          </div>
          {badge && <span className="hs-live">{badge}</span>}
        </div>
        <div className="hs-card-body">{children}</div>
        <div className="hs-card-foot">
          <small>Built with</small>
          <ul>{tools.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}

// Websites: what goes into the build, so the first screen says
// something useful rather than showing a picture of a page.
const included = [
  ['Designed for your brand', 'Layouts planned around your customers'],
  ['Mobile-first build', 'Checked on phone, tablet and desktop'],
  ['SEO foundations', 'Titles, schema, sitemap and fast pages'],
  ['Connected forms', 'Enquiries go to your inbox or CRM'],
  ['Easy to edit', 'An editor set up for your team'],
  ['Support after launch', 'Help once the site is live'],
];
function SiteArt() {
  return (
    <Panel icon="palette" title="What goes into every website" sub="Planned in from the first call" tools={['WordPress', 'Elementor', 'WooCommerce']}>
      <ul className="hs-included">
        {included.map(([t, d]) => (
          <li key={t}>
            <span className="hs-tick"><Tick /></span>
            <span><b>{t}</b><small>{d}</small></span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

// Funnels & CRM: the path from a first visit to a booked call.
const journey = [
  ['A visitor arrives', 'From an ad, search or social post'],
  ['Focused landing page', 'One offer, one clear action'],
  ['Booking form', 'Details go straight to your CRM'],
  ['Pipeline stage: New lead', 'Your team sees it at once'],
];
function JourneyArt() {
  return (
    <Panel icon="funnel" title="From first click to booked call" sub="A GoHighLevel funnel, end to end" tools={['GoHighLevel', 'Calendars', 'Pipelines']}>
      <ol className="hs-flow">
        {journey.map(([t, d], i) => (
          <li key={t}><span className="hs-flow-dot">{i + 1}</span><div><b>{t}</b><small>{d}</small></div></li>
        ))}
        <li className="hs-flow-end"><span className="hs-flow-dot"><Tick /></span><div><b>Call booked</b><small>The next step is on the calendar</small></div></li>
      </ol>
    </Panel>
  );
}

// Automation: a simple follow-up workflow.
const workflow = [
  ['When', 'A form is submitted'],
  ['Then', 'Send an instant reply by email and SMS'],
  ['Then', 'Add the lead to the pipeline'],
  ['Wait', 'One day'],
  ['If no reply', 'Send a reminder and notify the team'],
];
function WorkflowArt() {
  return (
    <Panel icon="bolt" title="New enquiry follow-up" sub="Runs on its own, every time" badge="Example" tools={['GoHighLevel', 'Zapier', 'Make']}>
      <ol className="hs-steps">
        {workflow.map(([k, t]) => (
          <li key={t}><small>{k}</small><b>{t}</b></li>
        ))}
      </ol>
    </Panel>
  );
}

const ART = { site: SiteArt, journey: JourneyArt, workflow: WorkflowArt };

function Arrow({ back = false }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={back ? 'M20 12H4m6-6-6 6 6 6' : 'M4 12h16m-6-6 6 6-6 6'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HomeHero({ priceLabel }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [manual, setManual] = useState(false);
  const tabs = useRef([]);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const autoplay = !reduced && !paused;
  const running = autoplay && !engaged;

  const choose = (index, focus = false) => {
    const next = (index + slides.length) % slides.length;
    setActive(next);
    setManual(true);
    setPaused(true);
    if (focus) tabs.current[next]?.focus();
  };

  const onKeys = (event) => {
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      choose(
        event.key === 'Home' ? 0
          : event.key === 'End' ? slides.length - 1
            : active + (event.key === 'ArrowRight' ? 1 : -1),
        true,
      );
    }
  };

  return (
    <section
      className="hs"
      data-theme={slides[active].theme}
      aria-roledescription="carousel"
      aria-label="Website design, funnels and automation"
      onMouseEnter={() => setEngaged(true)}
      onMouseLeave={() => setEngaged(false)}
      onFocusCapture={() => setEngaged(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setEngaged(false); }}
    >
      <div className="hs-decoration" aria-hidden="true"><span /><span /><span /></div>

      <div className="hs-viewport">
        <div className="hs-track" style={{ transform: `translateX(-${active * 100}%)` }} aria-live={manual ? 'polite' : 'off'}>
          {slides.map((slide, index) => {
            const Art = ART[slide.art];
            const current = active === index;
            return (
              <div
                className="hs-slide" key={slide.label} id={`hero-panel-${index}`}
                role="tabpanel" aria-labelledby={`hero-tab-${index}`}
                aria-hidden={!current} inert={!current ? '' : undefined}
              >
                <div className="h-wrap hs-grid">
                  <div className="hs-copy">
                    <p className="hs-kicker"><span aria-hidden="true" />{slide.kicker}</p>
                    {index === 0
                      ? <h1 className="hs-title" id="home-heading"><span>{slide.first}</span>{' '}<em>{slide.second}</em></h1>
                      : <h2 className="hs-title"><span>{slide.first}</span>{' '}<em>{slide.second}</em></h2>}
                    <p className="hs-description">{slide.description}</p>
                    <div className="hs-actions">
                      <Link className="hs-primary" href="#enquire" tabIndex={current ? undefined : -1}>{slide.cta}<Arrow /></Link>
                      <Link className="hs-secondary" href={slide.service} tabIndex={current ? undefined : -1}>{slide.explore}<Arrow /></Link>
                    </div>
                    <ul className="hs-assure" aria-label="How pricing works">
                      <li><strong>{priceLabel}</strong></li>
                      <li>Itemised quote first</li>
                      <li>No hourly billing</li>
                    </ul>
                  </div>

                  <div className="hs-visual">{Art && <Art />}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="h-wrap hs-controls">
        <div className="hs-tabs" role="tablist" aria-label="Choose a service" onKeyDown={onKeys}>
          {slides.map((slide, index) => (
            <button
              key={slide.label} type="button" ref={(el) => { tabs.current[index] = el; }}
              role="tab" id={`hero-tab-${index}`} aria-controls={`hero-panel-${index}`}
              aria-selected={active === index} tabIndex={active === index ? 0 : -1}
              onClick={() => choose(index)}
            >
              <span>0{index + 1}</span>{slide.label}
              {active === index && autoplay && (
                <i
                  key={active} aria-hidden="true"
                  style={{ animationDuration: `${DURATION}s`, animationPlayState: running ? 'running' : 'paused' }}
                  onAnimationEnd={() => { setManual(false); setActive((v) => (v + 1) % slides.length); }}
                />
              )}
            </button>
          ))}
        </div>
        <div className="hs-buttons">
          <span className="hs-count" aria-hidden="true">0{active + 1} / 0{slides.length}</span>
          <button
            type="button" onClick={() => setPaused((v) => !v)}
            aria-label={autoplay ? 'Pause slideshow' : 'Play slideshow'} aria-pressed={!autoplay}
            disabled={reduced} title={reduced ? 'Automatic motion is off because reduced motion is enabled' : undefined}
          >
            {autoplay
              ? <svg width="14" height="14" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4v12m8-12v12" stroke="currentColor" strokeWidth="2" /></svg>
              : <svg width="14" height="14" viewBox="0 0 20 20" aria-hidden="true"><path d="m6 4 9 6-9 6Z" fill="currentColor" /></svg>}
          </button>
          <button type="button" onClick={() => choose(active - 1)} aria-label="Previous slide"><Arrow back /></button>
          <button type="button" onClick={() => choose(active + 1)} aria-label="Next slide"><Arrow /></button>
        </div>
      </div>
    </section>
  );
}
