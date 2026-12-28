import Link from 'next/link';
import { pageFaqs, faqSchema } from '@/lib/pageFaqs';
import CTABand from '@/components/CTABand';
import { getService } from '@/lib/services';
import { Icon, colorHex } from '@/components/Icons';
import { site } from '@/lib/site';
import { clampTitle, clampDescription, openGraph, twitterCard } from '@/lib/meta';

export const metadata = {
  title: 'Web Design, Funnels, WordPress & Automation',
  description: clampDescription(
    'Flowzync services: custom website design, landing pages, GoHighLevel funnels and CRM, automation, WordPress and WooCommerce, SEO, UI/UX and website care.'
    ),
  alternates: { canonical: '/services' },
  twitter: twitterCard({ title: 'Web Design, Funnels, WordPress & Automation', description: 'Flowzync services: custom website design, landing pages, GoHighLevel funnels and CRM, automation, WordPress and WooCommerce, SEO, UI/UX and website care.' }),
  openGraph: openGraph({
    title: 'Web Design, Funnels, WordPress & Automation',
    description: 'Flowzync services: custom website design, landing pages, GoHighLevel funnels and CRM, automation, WordPress and WooCommerce, SEO, UI/UX and website care.',
    url: '/services',
  }),
};

const groups = [
  ['Build or redesign a website', 'Choose custom design for a tailored layout, WordPress for everyday editing, Elementor for visual page building or WooCommerce for an online shop.', ['custom-website-design', 'wordpress-website-design', 'elementor-design', 'woocommerce-development']],
  ['Turn enquiries into bookings', 'Start with a landing page for one campaign, a funnel for a sequence of steps or CRM setup to track the enquiries you already receive.', ['landing-pages', 'ghl-funnels', 'ghl-crm-setup', 'automations', 'ghl-funnels-for-care-agencies']],
  ['Improve an existing site or brand', 'Choose an SEO review for search visibility, a UX review for difficult customer tasks, graphic design for visual assets or a care plan for upkeep.', ['seo-optimization', 'ui-ux-design', 'graphic-design', 'maintenance-support']],
];

const listSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Flowzync Services',
  itemListElement: groups.flatMap(([, , slugs]) => slugs).map(getService).filter(Boolean).map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: s.title,
    url: `${site.url}/services/${s.slug}`,
  })),
};

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema('services')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
      <div className="page-hero">
        <div className="orb orb1" data-plx="0.1" /><div className="orb orb2" data-plx="-0.07" /><div className="hero-grid-bg" />
        <div className="wrap" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div className="eyebrow"><span className="pulse" />Services</div>
          <h1 style={{ margin: '0 auto 18px' }}>Website design, funnels and <span className="grad-txt">automation services</span></h1>
          <p className="lede" style={{ margin: '0 auto' }}>
            Start with the task your customers need to complete. We can help with one step or connect the whole journey.
          </p>
        </div>
      </div>

      <section className="sec-tint">
        <div className="wrap">
          {groups.map(([label, description, slugs]) => (
            <div key={label} style={{ marginBottom: 54 }}>
              <div className="sec-head">
                <h2>{label}</h2>
                <p>{description}</p>
              </div>
              <div className="svc-grid">
                {slugs.map(getService).filter(Boolean).map((s, i) => (
                  <Link href={`/services/${s.slug}`} className={`svc-card rv ${i % 3 === 1 ? 'rv-d1' : i % 3 === 2 ? 'rv-d2' : ''}`} data-tilt key={s.slug}>
                    <div className={`svc-ic ic-${s.color}`}><Icon name={s.icon} color={colorHex[s.color]} /></div>
                    <h3>{s.title}</h3>
                    <p>{s.short}</p>
                    <span className="svc-link">
                      View details
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hub-page FAQs. These pages are where broad searches land and
          what an AI assistant reads when asked a general question, so
          they carry question-and-answer content too. Static <details>
          keeps the answers in the HTML without a client component. */}
      <section className="sec-soft">
        <div className="wrap">
          <div className="sec-head center rv">
            <div className="eyebrow"><span className="pulse" />Common questions</div>
            <h2>Asked <span className="grad-txt">most often</span></h2>
          </div>
          <div className="faq-list">
            {pageFaqs.services.map(([q, a]) => (
              <details className="faq-static" key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-soft">
        <div className="wrap">
          <CTABand
            title="Not sure which service fits?"
            text="Tell us your goal — we'll recommend the leanest path to get there. Or ask Zync, our AI assistant, right now."
            cta="Talk to a strategist"
          />
        </div>
      </section>
    </>
  );
}
