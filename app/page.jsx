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

const title = 'Small Business Web Design & Automation | Flowzync';
const description = 'Flowzync builds WordPress websites and connects forms, bookings and GoHighLevel follow-ups for small businesses. See our work and request a tailored quote.';
export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/', languages: hreflangFor(site.url, '/') },
  openGraph: openGraph({ title, description, url: site.url }),
  twitter: twitterCard({ title, description }),
};

const offer = [
  ['custom-website-design', 'palette', 'Custom website design', 'Make it easy to compare services, see relevant projects and ask for a quote.'],
  ['wordpress-website-design', 'layers', 'WordPress & Elementor', 'Fast, editable WordPress sites with the forms, pages and plugins you actually need.'],
  ['woocommerce-development', 'cart', 'WooCommerce stores', 'Products, payments, shipping and tax set up end to end, ready for your first order.'],
  ['ghl-funnels', 'funnel', 'GoHighLevel funnels', 'Landing pages, booking journeys and pipelines that move a visitor to a booked call.'],
  ['automations', 'bolt', 'Business automation', 'Follow-ups, reminders and hand-offs across GoHighLevel, Zapier and Make.'],
  ['seo-optimization', 'search', 'Technical SEO', 'Clean structure, fast pages and on-page work that help search engines understand you.'],
];

const featuredWork = [
  ['roller-shutters-online', 'Choose dimensions, finishes and installation options before ordering made-to-measure shutters.'],
  ['business-coach-funnel', 'Read about the coaching programme, get answers and choose a time for a strategy call.'],
  ['elevate-assist-automation', 'Find the right support for a growing team, from CRM management to email campaigns.'],
];

const steps = [
  ['Discover', 'Tell us who you serve and where customers get stuck. We’ll agree the scope in writing.'],
  ['Design', 'Page structure and a design you review and approve before anything is built.'],
  ['Build & connect', 'We test forms, bookings and follow-ups on mobile and desktop.'],
  ['Launch & support', 'A clear handover, a support window, and care plans for what comes next.'],
];

const faqs = [
  ['What does Flowzync do?', 'Flowzync is a remote web design and GoHighLevel studio working with businesses worldwide. It designs and builds custom websites, WordPress and Elementor sites, WooCommerce stores, landing pages and GoHighLevel funnels, and sets up CRMs, follow-up automation, technical SEO and ongoing website care.'],
  ['How much does a website or automation project cost?', 'We send a private, itemised quote after reviewing your pages, features and integrations. You can review the scope and timeline before deciding.'],
  ['How long does a project take?', 'It depends on the scope. A single landing page is far quicker than a full website with a CRM behind it. Your quote includes a timeline, agreed in writing before work starts.'],
  ['What do you need from me to get started?', 'A short description of your business, who your customers are, the pages or features you think you need, and a few websites you like. Our free project brief template walks you through it.'],
  ['Can you improve my existing website?', 'Yes. We can review the design, content, technical SEO and performance of your current website. Depending on what you need, we can improve the existing site or plan a redesign while keeping important URLs and content in place.'],
  ['Do you work with clients in the USA and UK?', 'Yes. Flowzync is a remote studio working with clients across the USA, the UK and worldwide. Calls are arranged around your working hours, with progress and feedback shared throughout the build.'],
  ['Will I be able to edit my website after launch?', 'Yes. We plan the editing experience around your team and provide handover guidance. Ongoing care plans are available for updates, security, backups and content changes.'],
  ['Can you connect my website to GoHighLevel?', 'Yes. We connect forms, calendars, pipelines and follow-up workflows in GoHighLevel. We can also connect tools through Zapier and Make, depending on your current systems.'],
];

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

      <HomeHero />
      <section className="h-section" id="work" aria-labelledby="work-heading">
        <div className="h-wrap">
          <div className="h-head">
            <div>
              <Eyebrow>Selected work</Eyebrow>
              <h2 id="work-heading">What can your customers do?</h2>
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

      <section className="h-section h-tint" aria-labelledby="services-heading">
        <div className="h-wrap">
          <div className="h-head">
            <div>
              <Eyebrow>What we do</Eyebrow>
              <h2 id="services-heading">What does your business need next?</h2>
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
                <span className="h-service-more">Explore {name} <Arrow /></span>
              </Link>
            ))}
          </div>
          <p className="h-related">Already using GoHighLevel? <Link className="h-link" href="/services/ghl-crm-setup">Explore CRM setup <Arrow /></Link></p>
        </div>
      </section>

      <section className="h-section" aria-labelledby="process-heading">
        <div className="h-wrap">
          <div className="h-head">
            <div>
              <Eyebrow>How we work</Eyebrow>
              <h2 id="process-heading">From your first brief to a site you can manage.</h2>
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

      <section className="h-section h-tint" aria-labelledby="faq-heading">
        <div className="h-wrap h-faq">
          <div className="h-faq-intro">
            <Eyebrow>Questions</Eyebrow>
            <h2 id="faq-heading">Before we start</h2>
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
                <h2 className="h-h2-sm">Guides for your website and CRM</h2>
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

      <section className="h-enquire-wrap" id="enquire" aria-labelledby="enquire-heading">
        <div className="h-wrap">
          <div className="h-enquire">
            <div className="h-enquire-copy">
              <Eyebrow light>Start a project</Eyebrow>
              <h2 id="enquire-heading">What should your website do better?</h2>
              <p>Tell us what your customer needs to do and where they get stuck. We’ll reply with questions and prepare a private proposal.</p>
              <ol className="h-next">
                <li><span aria-hidden="true">1</span><div><strong>A personal review</strong>A member of our team reviews your goals and current setup.</div></li>
                <li><span aria-hidden="true">2</span><div><strong>You get questions first</strong>A short reply with two or three questions about your project.</div></li>
                <li><span aria-hidden="true">3</span><div><strong>Then an itemised quote</strong>The scope, timeline and quote are yours to review.</div></li>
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
