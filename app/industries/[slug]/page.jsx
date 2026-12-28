export const revalidate = 300;

import Link from 'next/link';
import { notFound } from 'next/navigation';
import FAQ from '@/components/FAQ';
import CTABand from '@/components/CTABand';
import { industries, getIndustry } from '@/lib/industries';
import { getService } from '@/lib/services';
import { site } from '@/lib/site';
import { clampTitle, clampDescription, openGraph, twitterCard } from '@/lib/meta';
import Photo from '@/components/Photo';
import { projects } from '@/lib/projects';
import { getAllPosts } from '@/lib/posts';
import { postsForIndustry, morePostsForIndustry } from '@/lib/related';

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({ params }) {
  const i = getIndustry(params.slug);
  if (!i) return {};
  return {
    title: { absolute: clampTitle(i.seoTitle) },
    description: clampDescription(i.seoDescription),
    keywords: i.keywords,
    alternates: { canonical: `${site.url}/industries/${i.slug}` },
    openGraph: openGraph({
      title: i.seoTitle,
      description: i.seoDescription,
      url: `${site.url}/industries/${i.slug}`,
    }),
    twitter: twitterCard({ title: i.seoTitle, description: i.seoDescription }),
  };
}

// Illustrative tasks only. Never assign a client to a different industry.
const sampleTasks = {
  'ecommerce-and-retail': 'Choose a variant, confirm delivery options and review the basket before payment.',
  'automotive-and-transport': 'Choose a workshop service, enter the vehicle details and request a suitable time.',
  'veterinary-practices': 'Separate emergency phone instructions from routine appointment requests.',
  'accountants-and-bookkeepers': 'Choose personal or business support and request an introductory call without sharing financial records.',
  'recruitment-and-staffing': 'Give employers a vacancy form and candidates a separate route to open roles.',
  'saas-and-technology': 'Choose a use case, see the relevant feature and book a tailored demonstration.',
  'charities-and-nonprofits': 'Keep volunteering, donating and requesting support on distinct paths.',
};

export default function IndustryPage({ params }) {
  const i = getIndustry(params.slug);
  if (!i) notFound();

  const related = (i.related || []).map(getService).filter(Boolean);

  // Work and reading for this sector. Industry pages are well linked;
  // the project and blog pages they point at were not, which is what
  // put those URLs in "Discovered – currently not indexed".
  const work = projects.filter((x) => x.industry === i.slug).slice(0, 6);
  const reading = postsForIndustry(i.slug, getAllPosts(), 4);
  // The rest of the mapped articles, as plain links under the cards.
  const moreReading = morePostsForIndustry(i.slug, getAllPosts());

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
        { '@type': 'ListItem', position: 2, name: 'Industries', item: `${site.url}/industries` },
        { '@type': 'ListItem', position: 3, name: i.title, item: `${site.url}/industries/${i.slug}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: i.title,
      description: clampDescription(i.seoDescription),
      serviceType: `Website design for ${i.trade.toLowerCase()}`,
      ...(i.covers?.length ? { hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${i.trade} we build for`,
        itemListElement: i.covers.map((c) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: `Website design: ${c}` },
        })),
      } } : {}),
      provider: { '@type': 'Organization', '@id': `${site.url}/#organization`, name: site.name, url: site.url },
      audience: { '@type': 'BusinessAudience', name: i.trade },
      url: `${site.url}/industries/${i.slug}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: i.faqs.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* HERO */}
      <div className="page-hero" style={{ paddingBottom: 50 }}>
        <div className="orb orb1" data-plx="0.1" /><div className="orb orb2" data-plx="-0.07" /><div className="hero-grid-bg" />
        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/industries">Industries</Link> <span>›</span>{' '}
            <span style={{ color: 'var(--ink)' }}>{i.title}</span>
          </nav>
          <div className="sd-hero">
            <div className="rv rv-l in">
              <div className="eyebrow"><span className="pulse" />{i.trade}</div>
              {i.slug === 'local-and-small-business' ? (
                <h1>Local business websites for <span className="grad-txt">calls and bookings</span></h1>
              ) : (
                <h1>Websites for <span className="grad-txt">{i.trade.toLowerCase()}</span></h1>
              )}
              <p className="lede" style={{ marginBottom: 22 }}>{i.intro}</p>
              {work[0] ? (
                <p style={{ marginBottom: 22 }}><strong>Project example · </strong>{work[0].desc}</p>
              ) : sampleTasks[i.slug] && (
                <p style={{ marginBottom: 22 }}><strong>Example journey · </strong>{sampleTasks[i.slug]}</p>
              )}
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <Link href="/contact" className="btn btn-p">
                  <span>Get a quote</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Link>
                <Link href={work[0] ? '/portfolio/' + work[0].slug : '/portfolio'} className="btn btn-o">
                  <span>{work[0] ? 'View ' + work[0].title.split('—')[0].trim() : 'Browse the portfolio'}</span>
                </Link>
              </div>
            </div>
            <div className="sd-media rv rv-s in" data-tilt>
              <Photo photo={i.photo} fallback={i.img} alt={`${i.trade} — websites built by Flowzync`} width={1200} height={800} priority sizes="(max-width:900px) 100vw, 560px" />
              <div className="sd-media-chip"><b>{i.trade}</b></div>
            </div>
          </div>
        </div>
      </div>

      {/* WHO THIS COVERS — the long-tail terms live here */}
      {i.covers?.length > 0 && (
        <section style={{ paddingTop: 26, paddingBottom: 0 }}>
          <div className="wrap">
            <div className="cov rv">
              <h2 className="ind-who-h">Who this covers</h2>
              <p>
                We build for every business in this sector. If yours isn&apos;t named below,
                it almost certainly still fits — ask us.
              </p>
              <div className="cov-tags">
                {i.covers.map((c) => <span key={c}>{c}</span>)}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* THE PROBLEMS THIS TRADE ACTUALLY HAS */}
      <section style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="sec-head rv">
            <div className="eyebrow"><span className="pulse" />What goes wrong</div>
            <h2>The problems we <span className="grad-txt">fix first</span></h2>
            <p>The problems that most often hold back websites in this sector, and the ones we fix first.</p>
          </div>
          <div className="pain-list">
            {i.pains.map(([t, x], n) => (
              <div className={`pain rv ${n % 2 ? 'rv-d1' : ''}`} key={t}>
                <div className="pain-x">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"/></svg>
                </div>
                <div>
                  <h3>{t}</h3>
                  <p>{x}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE BUILD FOR THIS TRADE */}
      <section style={{ background: '#fff', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="wrap">
          <div className="sec-head rv">
            <div className="eyebrow"><span className="pulse" />What we build</div>
            <h2>Built specifically for <span className="grad-txt">{i.trade.toLowerCase()}</span></h2>
          </div>
          <div className="feat-grid">
            {i.sections.map(([t, x], n) => (
              <div className={`feat rv ${n % 3 === 1 ? 'rv-d1' : n % 3 === 2 ? 'rv-d2' : ''}`} key={t}>
                <div className="num">{String(n + 1).padStart(2, '0')}</div>
                <h3>{t}</h3>
                <p>{x}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED SERVICES — internal linking */}
      {related.length > 0 && (
        <section>
          <div className="wrap">
            <div className="sec-head rv">
              <div className="eyebrow"><span className="pulse" />Services involved</div>
              <h2>What this build <span className="grad-txt">draws on</span></h2>
            </div>
            <div className="svc-grid">
              {related.map((s, n) => (
                <Link href={`/services/${s.slug}`} key={s.slug} className={`svc-card rv ${n === 1 ? 'rv-d1' : n === 2 ? 'rv-d2' : ''}`} data-tilt>
                  <h3>{s.title}</h3>
                  <p>{s.short}</p>
                  <span className="svc-link">
                    Explore service
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ — the block AI assistants quote from */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head center rv">
            <div className="eyebrow"><span className="pulse" />FAQ</div>
            <h2>{i.trade} <span className="grad-txt">ask us this</span></h2>
          </div>
          <FAQ items={i.faqs} />
        </div>
      </section>

      {work.length > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sec-head rv"><h2 style={{ fontSize: 26 }}>Work we have done in this sector</h2></div>
            <div className="proj-related">
              {work.map((x) => (
                <Link href={`/portfolio/${x.slug}`} className="loc-card" key={x.slug}>
                  <span className="ind-tag">{x.badge}</span>
                  <h3>{x.title.split('\u2014')[0].trim()}</h3>
                  <p>{x.desc}</p>
                  <span className="svc-link">
                    View project
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* OTHER INDUSTRIES */}
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head rv">
            <div className="eyebrow"><span className="pulse" />Other trades</div>
            <h2>We also build for <span className="grad-txt">these</span></h2>
          </div>
          <div className="ind-mini">
            {industries.filter((o) => o.slug !== i.slug).map((o) => (
              <Link href={`/industries/${o.slug}`} key={o.slug} className="ind-minicard rv">
                <b>{o.title}</b>
                <span>{o.trade}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {reading.length > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sec-head rv"><h2 style={{ fontSize: 26 }}>Reading for {i.trade.toLowerCase()}</h2></div>
            <div className="proj-related">
              {reading.map((x) => (
                <Link href={`/blog/${x.slug}`} className="loc-card" key={x.slug}>
                  <span className="ind-tag">{x.category}</span>
                  <h3>{x.title}</h3>
                  <p>{x.description}</p>
                  <span className="svc-link">
                    Read article
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                </Link>
              ))}
            </div>
            {moreReading.length > 0 && (
              <ul className="more-reading" aria-label="More articles on this topic">
                {moreReading.map((x) => (
                  <li key={x.slug}><Link href={`/blog/${x.slug}`}>{x.title}</Link></li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <CTABand
            title={`Ready for a website built for ${i.trade.toLowerCase()}?`}
            text="Tell us the areas you serve and the services you offer — we'll map the pages you need and send an itemised quote."
          />
        </div>
      </section>
    </>
  );
}
