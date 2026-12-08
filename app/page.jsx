export const revalidate = 300;

import Link from 'next/link';
import Image from 'next/image';
import { LogoMark } from '@/components/Logo';
import { Icon } from '@/components/Icons';
import { services } from '@/lib/services';
import { projects } from '@/lib/projects';
import { industries } from '@/lib/industries';
import { getAllPosts } from '@/lib/posts';
import { site } from '@/lib/site';
import { hreflangFor } from '@/lib/locales';
import { openGraph, twitterCard } from '@/lib/meta';
import './home.css';

// ─────────────────────────────────────────────────────────────
//  HOMEPAGE
//
//  Built with the ui-ux-pro-max skill's "Trust & Authority + Conversion"
//  pattern in its Minimalism & Swiss style: a credible hero, proof from
//  real work, what we do, how it runs, then one clear call to action.
//  Six short sections where there were ten long ones.
//
//  Deliberately not here:
//  · The auto-rotating hero carousel. The skill rates auto-advancing
//    content a high-severity UX issue; one static hero says it faster.
//  · Testimonials. None are verified, and the site does not publish
//    reviews it cannot stand behind. Proof is the real portfolio, and
//    every number below is counted from the site's own data.
//  · The sector and city link lines. Removed at the owner's request;
//    those pages stay reachable from Industries, Areas and the footer.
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

const faqs = [
  ['What does Flowzync do?', 'Flowzync is a remote web design and GoHighLevel studio working with businesses worldwide. It designs and builds custom websites, WordPress and Elementor sites, WooCommerce stores, landing pages and GoHighLevel funnels, and sets up CRMs, follow-up automation, technical SEO and ongoing website care.'],
  ['How much does a website or automation project cost?', 'Projects start from $100. The final cost depends on the pages, functionality and integrations you need. Tell us about your business and we will provide an itemised proposal with the scope agreed before work starts.'],
  ['Can you improve my existing website?', 'Yes. We can review the design, content, technical SEO and performance of your current website. Depending on what you need, we can improve the existing site or plan a redesign while keeping important URLs and content in place.'],
  ['Do you work with clients in the USA and UK?', 'Yes. Flowzync is a remote studio working with clients across the USA, the UK and worldwide. Calls are arranged around your working hours, with progress and feedback shared throughout the build.'],
  ['Will I be able to edit my website after launch?', 'Yes. We plan the editing experience around your team and provide handover guidance. Ongoing care plans are available for updates, security, backups and content changes.'],
  ['Can you connect my website to GoHighLevel?', 'Yes. We connect forms, calendars, pipelines and follow-up workflows in GoHighLevel. We can also connect tools through Zapier and Make, depending on your current systems.'],
];

const offer = [
  {
    icon: 'palette',
    label: 'Websites',
    title: 'Custom websites',
    text: 'Bespoke design on WordPress, Elementor or WooCommerce — built to be found and easy for your team to edit.',
    links: ['custom-website-design', 'wordpress-website-design', 'woocommerce-development'],
    href: 'custom-website-design',
  },
  {
    icon: 'funnel',
    label: 'Funnels & CRM',
    title: 'GoHighLevel funnels',
    text: 'Landing pages, booking journeys and a CRM pipeline, so every enquiry lands somewhere it gets answered.',
    links: ['ghl-funnels', 'landing-pages', 'ghl-crm-setup'],
    href: 'ghl-funnels',
  },
  {
    icon: 'bolt',
    label: 'Automation & growth',
    title: 'Automation & SEO',
    text: 'Instant follow-up, reminders and connected tools, with technical SEO and care that keep the site working.',
    links: ['automations', 'seo-optimization', 'maintenance-support'],
    href: 'automations',
  },
];

// The hero shows NF Living; these three are different projects so the
// page never shows the same screenshot twice.
const heroSlug = 'nf-living';
const featuredWork = [
  ['heaven-sent-sleep-baby-care-funnel', 'A GoHighLevel funnel built to reassure new parents.'],
  ['roller-shutters-online', 'A WooCommerce store with made-to-measure configuration.'],
  ['5-star-quality-hvac', 'A site for a family HVAC business, built around urgent calls.'],
];

const steps = [
  ['Discover', 'A short call or brief. We agree the scope and send an itemised quote.'],
  ['Design', 'Page structure and a design you review before anything is built.'],
  ['Build & connect', 'Website, forms and workflows built together and tested on every device.'],
  ['Launch & support', 'A clear handover, and care plans for whatever comes next.'],
];

const platforms = ['WordPress', 'GoHighLevel', 'WooCommerce', 'Elementor', 'Zapier', 'Make'];

function Arrow({ diagonal = false }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={diagonal ? 'M7 17 17 7M8 7h9v9' : 'M5 12h14m-6-6 6 6-6 6'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Eyebrow({ children }) {
  return <p className="h-eyebrow"><span aria-hidden="true" />{children}</p>;
}

export default function Home() {
  const posts = getAllPosts().slice(0, 3);
  const work = featuredWork
    .map(([slug, line]) => {
      const project = projects.find((p) => p.slug === slug);
      return project && { ...project, line };
    })
    .filter(Boolean);
  const heroShot = projects.find((p) => p.slug === heroSlug);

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
      <section className="h-hero" aria-labelledby="home-heading">
        <div className="h-wrap h-hero-grid">
          <div className="h-hero-copy">
            <p className="h-hero-kicker">Web design · GoHighLevel · Automation</p>
            <h1 id="home-heading">
              Custom websites that turn visitors into <em>enquiries.</em>
            </h1>
            <p className="h-hero-lede">
              We design and build websites, GoHighLevel funnels and automation for
              small businesses in the USA, the UK and worldwide — planned as one
              system, so every enquiry has somewhere to go.
            </p>
            <div className="h-actions">
              <Link href="/contact" className="h-btn h-btn-primary">Start a project <Arrow /></Link>
              <Link href="/portfolio" className="h-btn h-btn-ghost">See our work</Link>
            </div>
            <ul className="h-assurances" aria-label="How pricing works">
              <li><strong>{site.pricing.label}</strong></li>
              <li>Itemised quote</li>
              <li>No hourly billing</li>
            </ul>
          </div>

          {heroShot && (
            <Link href={`/portfolio/${heroShot.slug}`} className="h-hero-visual" aria-label={`View the ${heroShot.title.split(' — ')[0]} project`}>
              <div className="h-browser">
                <div className="h-browser-bar" aria-hidden="true"><i /><i /><i /></div>
                <div className="h-browser-shot">
                  <Image src={heroShot.img} alt="" width={heroShot.shot.w} height={heroShot.shot.h} sizes="(max-width: 1000px) 90vw, 520px" priority />
                </div>
              </div>
              <span className="h-hero-tag">
                <small>Recent build</small>
                {heroShot.title.split(' — ')[0]}
              </span>
            </Link>
          )}
        </div>

        <div className="h-wrap">
          <div className="h-platforms">
            <span>Built with</span>
            <ul>{platforms.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* ── 2. PROOF: SELECTED WORK ─────────────────────────── */}
      <section className="h-section" aria-labelledby="work-heading">
        <div className="h-wrap">
          <div className="h-head">
            <div>
              <Eyebrow>Selected work</Eyebrow>
              <h2 id="work-heading">Real projects for real businesses.</h2>
            </div>
            <p className="h-head-aside">
              {projects.length} projects across {industries.length} sectors.{' '}
              <Link href="/portfolio" className="h-link">View all work <Arrow diagonal /></Link>
            </p>
          </div>
          <div className="h-work">
            {work.map((project) => (
              <article key={project.slug} className="h-card h-work-card">
                <Link href={`/portfolio/${project.slug}`} className="h-work-shot" tabIndex={-1} aria-hidden="true">
                  <Image src={project.img} alt="" width={project.shot.w} height={project.shot.h} sizes="(max-width: 760px) 92vw, 380px" />
                </Link>
                <div className="h-work-body">
                  <span className="h-chip">{project.badge}</span>
                  <h3><Link href={`/portfolio/${project.slug}`}>{project.title.split(' — ')[0]}</Link></h3>
                  <p>{project.line}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. WHAT WE DO ───────────────────────────────────── */}
      <section className="h-section h-tint" aria-labelledby="services-heading">
        <div className="h-wrap">
          <div className="h-head">
            <div>
              <Eyebrow>What we do</Eyebrow>
              <h2 id="services-heading">One team for your website and everything behind it.</h2>
            </div>
            <p className="h-head-aside">
              <Link href="/services" className="h-link">All {services.length} services <Arrow diagonal /></Link>
            </p>
          </div>
          <div className="h-offer">
            {offer.map((o) => (
              <article key={o.label} className="h-card h-offer-card">
                <span className="h-icon"><Icon name={o.icon} color="currentColor" size={22} /></span>
                <p className="h-offer-label">{o.label}</p>
                <h3>{o.title}</h3>
                <p className="h-offer-text">{o.text}</p>
                <ul>
                  {o.links.map((slug) => {
                    const s = services.find((x) => x.slug === slug);
                    return s && <li key={slug}><Link href={`/services/${slug}`}>{s.title}<Arrow diagonal /></Link></li>;
                  })}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. HOW WE WORK ──────────────────────────────────── */}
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

      {/* ── 5. FAQ + LATEST ─────────────────────────────────── */}
      <section className="h-section h-tint" aria-labelledby="faq-heading">
        <div className="h-wrap h-faq">
          <div className="h-faq-intro">
            <Eyebrow>Questions</Eyebrow>
            <h2 id="faq-heading">Good questions, clear answers.</h2>
            <p>Something else in mind? Email <a href={`mailto:${site.email}`} className="h-link">{site.email}</a></p>
            {posts.length > 0 && (
              <div className="h-latest">
                <p className="h-latest-title">Latest from the journal</p>
                <ul>
                  {posts.map((post) => (
                    <li key={post.slug}><Link href={`/blog/${post.slug}`}>{post.title}</Link></li>
                  ))}
                </ul>
                <Link href="/blog" className="h-link">All articles <Arrow diagonal /></Link>
              </div>
            )}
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
      </section>

      {/* ── 6. CALL TO ACTION ───────────────────────────────── */}
      <section className="h-cta-wrap" aria-labelledby="cta-heading">
        <div className="h-wrap">
          <div className="h-cta">
            <div className="h-cta-mark" aria-hidden="true"><LogoMark variant="mono" size={260} /></div>
            <div className="h-cta-copy">
              <h2 id="cta-heading">Ready to build something that works?</h2>
              <p>Tell us what you need. You get an itemised quote before any work starts — {site.pricing.label.toLowerCase()}.</p>
            </div>
            <div className="h-actions">
              <Link href="/contact" className="h-btn h-btn-primary">Start a project <Arrow /></Link>
              <Link href="/services" className="h-btn h-btn-ghost">Explore services</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
