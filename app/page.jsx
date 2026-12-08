export const revalidate = 300;

import Link from 'next/link';
import Image from 'next/image';
import HomeHero from '@/components/HomeHero';
import HomeEnquiry from '@/components/HomeEnquiry';
import { Icon } from '@/components/Icons';
import { LogoMark } from '@/components/Logo';
import { services } from '@/lib/services';
import { projects } from '@/lib/projects';
import { getAllPosts } from '@/lib/posts';
import { site } from '@/lib/site';
import { hreflangFor } from '@/lib/locales';
import { openGraph, twitterCard } from '@/lib/meta';
import './home.css';

// ─────────────────────────────────────────────────────────────
//  HOMEPAGE
//
//  Designed with the ui-ux-pro-max skill. Its recommendation for a
//  service business that wants enquiries was a funnel (problem →
//  solution → action) on a Trust & Authority base: real proof,
//  transparent pricing and a low-friction form. Style: Minimalism &
//  Swiss, in the Flowzync brand colours and Manrope.
//
//    1. Hero: the owner's three-slide hero, redesigned (HomeHero)
//       with an illustration per service instead of project screenshots
//    2. Built with: the platforms we work in
//    3. Sound familiar?: three common problems, each set against
//       what we do about it (a before / after comparison)
//    4. Services: six core services
//    5. Selected work: six real projects
//    6. What you can count on: commitments, not claims
//    7. How we work: four steps
//    8. FAQ, with a help card and the free project brief beside it,
//       then the latest articles
//    9. Enquiry: a short form, right on the page
//
//  The separate pricing section was removed at the owner's request;
//  the $100 starting price stays in the hero, the FAQ and the form.
//
//  Deliberately not here: testimonials (none are verified yet; see
//  lib/testimonials.js), invented stats, and the sector and city link
//  lines, which the owner asked to remove. Those pages stay reachable
//  from the navigation and footer.
// ─────────────────────────────────────────────────────────────

const title = 'Custom Website Design & Business Automation | Flowzync';
const description = 'Custom website design, WordPress development, GoHighLevel funnels and business automation. Connect your website to a better customer journey with Flowzync.';
export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/', languages: hreflangFor(site.url, '/') },
  openGraph: openGraph({ title, description, url: site.url }),
  twitter: twitterCard({ title, description }),
};

const problems = [
  {
    icon: 'target',
    problem: 'The website looks fine, but the phone doesn’t ring.',
    detail: 'Visitors arrive, look around and leave without calling, booking or asking a question.',
    fix: 'Pages built around one next step',
    how: 'Every page leads to a single action (call, book or enquire), easy to find on every screen size.',
  },
  {
    icon: 'funnel',
    problem: 'Enquiries come in, then go quiet.',
    detail: 'A form lands in an inbox, nobody replies for a day, and the lead has moved on.',
    fix: 'An instant reply to every enquiry',
    how: 'Forms feed a GoHighLevel pipeline with an automatic reply and reminders, so no lead is forgotten.',
  },
  {
    icon: 'pen',
    problem: 'Every small change needs a developer.',
    detail: 'Updating a price, a photo or an opening time means an email, a wait and an invoice.',
    fix: 'A website your team can edit',
    how: 'Built on WordPress, Elementor or GoHighLevel with an editor set up for your team, plus a handover.',
  },
];

const offer = [
  ['custom-website-design', 'palette', 'Custom website design', 'A site designed around your business and customers, not a template with your logo on it.'],
  ['wordpress-website-design', 'layers', 'WordPress & Elementor', 'Fast, editable WordPress sites with the forms, pages and plugins you actually need.'],
  ['woocommerce-development', 'cart', 'WooCommerce stores', 'Products, payments, shipping and tax set up end to end, ready for your first order.'],
  ['ghl-funnels', 'funnel', 'GoHighLevel funnels', 'Landing pages, booking journeys and pipelines that move a visitor to a booked call.'],
  ['automations', 'bolt', 'Business automation', 'Follow-ups, reminders and hand-offs across GoHighLevel, Zapier and Make.'],
  ['seo-optimization', 'search', 'Technical SEO', 'Clean structure, fast pages and on-page work that help search engines understand you.'],
];

const featuredWork = [
  ['roller-shutters-online', 'A WooCommerce store with made-to-measure product options.'],
  ['5-star-quality-hvac', 'A home-services site built around urgent calls.'],
  ['crown-build-constructions', 'A corporate WordPress site for a construction company.'],
  ['das-care-services', 'A WordPress website for a home care provider.'],
  ['business-coach-funnel', 'A GoHighLevel coaching funnel from opt-in to booked call.'],
  ['medway-drain-services', 'An emergency drainage site where the number is never far away.'],
];

const commitments = [
  ['shield', 'The price is agreed first', 'You get an itemised quote and a written scope before any work starts. No hourly billing.'],
  ['layers', 'One team, the whole journey', 'Website, CRM and automation planned together, so nothing is lost between suppliers.'],
  ['pen', 'Talk to the people building it', 'No account managers in the middle. Your questions go straight to the person doing the work.'],
  ['grid', 'Built for your team to edit', 'Editing is planned around the people who will use it, with handover guidance at launch.'],
  ['code', 'You own what we make', 'The finished site and its design files are yours outright on final payment.'],
  ['target', 'Support after launch', 'Every project includes a support window, and care plans cover updates, security and backups.'],
];

const steps = [
  ['Discover', 'A short call or written brief. We agree the scope and send an itemised quote.'],
  ['Design', 'Page structure and a design you review and approve before anything is built.'],
  ['Build & connect', 'Website, forms and workflows built together and tested on every device.'],
  ['Launch & support', 'A clear handover, a support window, and care plans for what comes next.'],
];

const faqs = [
  ['What does Flowzync do?', 'Flowzync is a remote web design and GoHighLevel studio working with businesses worldwide. It designs and builds custom websites, WordPress and Elementor sites, WooCommerce stores, landing pages and GoHighLevel funnels, and sets up CRMs, follow-up automation, technical SEO and ongoing website care.'],
  ['How much does a website or automation project cost?', 'Projects start from $100. The final cost depends on the pages, functionality and integrations you need. Tell us about your business and we will provide an itemised proposal with the scope agreed before work starts.'],
  ['How long does a project take?', 'It depends on the scope. A single landing page is far quicker than a full website with a CRM behind it. Your quote includes a timeline, agreed in writing before work starts.'],
  ['What do you need from me to get started?', 'A short description of your business, who your customers are, the pages or features you think you need, and a few websites you like. Our free project brief template walks you through it.'],
  ['Can you improve my existing website?', 'Yes. We can review the design, content, technical SEO and performance of your current website. Depending on what you need, we can improve the existing site or plan a redesign while keeping important URLs and content in place.'],
  ['Do you work with clients in the USA and UK?', 'Yes. Flowzync is a remote studio working with clients across the USA, the UK and worldwide. Calls are arranged around your working hours, with progress and feedback shared throughout the build.'],
  ['Will I be able to edit my website after launch?', 'Yes. We plan the editing experience around your team and provide handover guidance. Ongoing care plans are available for updates, security, backups and content changes.'],
  ['Can you connect my website to GoHighLevel?', 'Yes. We connect forms, calendars, pipelines and follow-up workflows in GoHighLevel. We can also connect tools through Zapier and Make, depending on your current systems.'],
];

const platforms = ['WordPress', 'Elementor', 'WooCommerce', 'GoHighLevel', 'Zapier', 'Make'];

const projectName = (p) => p.title.split(' — ')[0];

function Arrow({ diagonal = false }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={diagonal ? 'M7 17 17 7M8 7h9v9' : 'M5 12h14m-6-6 6 6-6 6'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Eyebrow({ children, light = false }) {
  return <p className={`h-eyebrow${light ? ' h-eyebrow-light' : ''}`}><span aria-hidden="true" />{children}</p>;
}

const dateFmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export default function Home() {
  const posts = getAllPosts().slice(0, 3);
  const bySlug = (slug) => projects.find((p) => p.slug === slug);

  const work = featuredWork
    .map(([slug, line]) => { const p = bySlug(slug); return p && { ...p, line }; })
    .filter(Boolean);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${site.url}/#webpage`,
        url: site.url,
        name: title,
        description,
        isPartOf: { '@id': `${site.url}/#website` },
        about: { '@id': `${site.url}/#organization` },
        inLanguage: 'en',
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  };

  return (
    <div className="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />

      {/* ── 1. HERO ─────────────────────────────────────────── */}
      <HomeHero priceLabel={site.pricing.label} />

      {/* ── 2. BUILT WITH ───────────────────────────────────── */}
      <div className="h-platforms">
        <div className="h-wrap h-platforms-inner">
          <p>Built with the platforms<br /> your business already uses</p>
          <ul>{platforms.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      </div>

      {/* ── 3. SOUND FAMILIAR? ──────────────────────────────── */}
      <section className="h-section" aria-labelledby="problems-heading">
        <div className="h-wrap">
          <div className="h-head">
            <div>
              <Eyebrow>Sound familiar?</Eyebrow>
              <h2 id="problems-heading">Most small-business websites have the same three problems.</h2>
            </div>
            <p className="h-head-aside">Each one costs you enquiries. Here is what we change, and why it works.</p>
          </div>
          <div className="h-pf">
            <div className="h-pf-labels" aria-hidden="true">
              <span>The problem</span>
              <span>What we do about it</span>
            </div>
            <ol className="h-pf-list">
            {problems.map((p, i) => (
              <li key={p.fix} className="h-pf-row">
                <div className="h-pf-problem">
                  <span className="h-pf-no" aria-hidden="true">0{i + 1}</span>
                  <div>
                    <h3>{p.problem}</h3>
                    <p>{p.detail}</p>
                  </div>
                </div>
                <span className="h-pf-arrow" aria-hidden="true"><Arrow /></span>
                <div className="h-pf-fix">
                  <span className="h-icon"><Icon name={p.icon} color="currentColor" size={20} /></span>
                  <div>
                    <p className="h-pf-fix-title"><span className="h-visually-hidden">What we do: </span>{p.fix}</p>
                    <p>{p.how}</p>
                  </div>
                </div>
              </li>
            ))}
            </ol>
          </div>
          <p className="h-pf-cta">
            Recognise one of these? <Link href="#enquire" className="h-link">Tell us about it <Arrow /></Link>
          </p>
        </div>
      </section>

      {/* ── 4. SERVICES ─────────────────────────────────────── */}
      <section className="h-section h-tint" aria-labelledby="services-heading">
        <div className="h-wrap">
          <div className="h-head">
            <div>
              <Eyebrow>What we do</Eyebrow>
              <h2 id="services-heading">Your website and everything behind it, from one team.</h2>
            </div>
            <p className="h-head-aside">
              <Link href="/services" className="h-link">All {services.length} services <Arrow diagonal /></Link>
            </p>
          </div>
          <div className="h-services">
            {offer.map(([slug, icon, name, text]) => (
              <Link key={slug} href={`/services/${slug}`} className="h-card h-service">
                <span className="h-icon"><Icon name={icon} color="currentColor" size={22} /></span>
                <h3>{name}</h3>
                <p>{text}</p>
                <span className="h-service-more">Learn more <Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. SELECTED WORK ────────────────────────────────── */}
      <section className="h-section" aria-labelledby="work-heading">
        <div className="h-wrap">
          <div className="h-head">
            <div>
              <Eyebrow>Selected work</Eyebrow>
              <h2 id="work-heading">Real projects for real businesses.</h2>
            </div>
            <p className="h-head-aside">
              <Link href="/portfolio" className="h-link">View all {projects.length} projects <Arrow diagonal /></Link>
            </p>
          </div>
          <div className="h-work">
            {work.map((project) => (
              <article key={project.slug} className="h-card h-work-card">
                <Link href={`/portfolio/${project.slug}`} className="h-work-shot" tabIndex={-1} aria-hidden="true">
                  <Image src={project.img} alt="" width={project.shot.w} height={project.shot.h} sizes="(max-width: 760px) 92vw, (max-width: 1000px) 46vw, 380px" />
                </Link>
                <div className="h-work-body">
                  <span className="h-chip">{project.badge}</span>
                  <h3><Link href={`/portfolio/${project.slug}`}>{projectName(project)}</Link></h3>
                  <p>{project.line}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. WHAT YOU CAN COUNT ON ────────────────────────── */}
      <section className="h-section h-dark" aria-labelledby="why-heading">
        <div className="h-wrap">
          <div className="h-head">
            <div>
              <Eyebrow light>Why Flowzync</Eyebrow>
              <h2 id="why-heading">What you can count on.</h2>
            </div>
            <p className="h-head-aside">Plain commitments about how we work, not promises about results nobody can guarantee.</p>
          </div>
          <ul className="h-why">
            {commitments.map(([icon, t, d]) => (
              <li key={t}>
                <span className="h-icon h-icon-dark"><Icon name={icon} color="currentColor" size={20} /></span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 7. HOW WE WORK ──────────────────────────────────── */}
      <section className="h-section" aria-labelledby="process-heading">
        <div className="h-wrap">
          <div className="h-head">
            <div>
              <Eyebrow>How we work</Eyebrow>
              <h2 id="process-heading">A clear process, from first call to launch.</h2>
            </div>
          </div>
          <ol className="h-steps">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="h-step-no" aria-hidden="true">0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 8. FAQ + LATEST ─────────────────────────────────── */}
      <section className="h-section h-tint" aria-labelledby="faq-heading">
        <div className="h-wrap h-faq">
          <div className="h-faq-intro">
            <Eyebrow>Questions</Eyebrow>
            <h2 id="faq-heading">Good questions, clear answers.</h2>
            <p>The questions we hear most before a project starts. Something else in mind? Ask us directly.</p>

            <div className="h-help">
              <span className="h-help-mark" aria-hidden="true"><LogoMark variant="mono" size={150} /></span>
              <p className="h-help-kicker">Still deciding?</p>
              <h3>Talk it through with the person who’d build it.</h3>
              <p>Send a few lines about your project. You get a reply with a few questions and a clear next step, never a sales sequence.</p>
              <div className="h-help-actions">
                <Link href="#enquire" className="h-btn h-btn-primary">Ask a question <Arrow /></Link>
                <a href={`mailto:${site.email}`} className="h-help-mail">{site.email}</a>
              </div>
              <p className="h-help-meta">Replies Monday to Saturday</p>
            </div>

            <Link href="/resources/website-project-brief" className="h-brief">
              <span className="h-icon"><Icon name="grid" color="currentColor" size={20} /></span>
              <span>
                <strong>Free website project brief</strong>
                <span>Plan your pages, features and goals in six short sections. Copy or download it, no signup.</span>
              </span>
              <Arrow diagonal />
            </Link>
          </div>
          <div className="h-faq-list">
            {faqs.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}<span aria-hidden="true" /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>

        {posts.length > 0 && (
          <div className="h-wrap h-latest">
            <div className="h-head">
              <div>
                <Eyebrow>From the journal</Eyebrow>
                <h2 className="h-h2-sm">Practical advice for planning your website.</h2>
              </div>
              <p className="h-head-aside"><Link href="/blog" className="h-link">All articles <Arrow diagonal /></Link></p>
            </div>
            <div className="h-posts">
              {posts.map((post) => (
                <article key={post.slug} className="h-card h-post">
                  <p className="h-post-meta"><span>{post.category}</span><time dateTime={post.date}>{dateFmt.format(new Date(post.date))}</time></p>
                  <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                  <p>{post.description}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ── 9. ENQUIRY ─────────────────────────────────────── */}
      <section className="h-enquire-wrap" id="enquire" aria-labelledby="enquire-heading">
        <div className="h-wrap">
          <div className="h-enquire">
            <div className="h-enquire-copy">
              <Eyebrow light>Start a project</Eyebrow>
              <h2 id="enquire-heading">Tell us what you need. Get an itemised quote.</h2>
              <p>{site.pricing.label}. A person reads every message, and you’ll know the price before any work starts.</p>
              <ol className="h-next">
                <li><span aria-hidden="true">1</span><div><strong>We read it properly</strong>A person reads your message, not an auto-responder.</div></li>
                <li><span aria-hidden="true">2</span><div><strong>You get questions first</strong>A short reply with two or three questions about your project.</div></li>
                <li><span aria-hidden="true">3</span><div><strong>Then an itemised quote</strong>Scope and price in writing. No pressure either way.</div></li>
              </ol>
              <p className="h-enquire-alt">Prefer email? <a href={`mailto:${site.email}`}>{site.email}</a></p>
            </div>
            <HomeEnquiry email={site.email} />
          </div>
        </div>
      </section>
    </div>
  );
}
