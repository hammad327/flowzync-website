export const dynamic = 'force-dynamic';

import Link from 'next/link';
import Image from 'next/image';
import BlogCover from '@/components/BlogCover';
import { notFound } from 'next/navigation';
import CTABand from '@/components/CTABand';
import FAQ from '@/components/FAQ';
import { getPost, getRelatedPosts } from '@/lib/posts';
import { site } from '@/lib/site';
import { servicePosts } from '@/lib/related';
import { getService } from '@/lib/services';

// A guide can belong to several topics. Choose one useful next step.
const topicOverrides = {
  'google-business-profile-not-showing-in-maps': 'seo-optimization',
  'google-business-profile-optimization-checklist': 'seo-optimization',
  'how-care-agencies-get-found-on-google': 'seo-optimization',
  'does-my-business-need-a-blog': 'wordpress-website-design',
  'carer-recruitment-website-fill-shifts': 'ghl-funnels-for-care-agencies',
  'gohighlevel-stop-follow-up-after-booking': 'automations',
  'gohighlevel-lead-assignment-no-owner': 'ghl-crm-setup',
  'gohighlevel-duplicate-contacts-form-routing': 'ghl-crm-setup',
  'mobile-service-page-first-screen': 'landing-pages',
  'wordpress-form-thank-you-page': 'wordpress-website-design',
  'home-services-website-quote-form': 'custom-website-design',
  'woocommerce-staging-live-orders': 'woocommerce-development',
  'merchant-center-price-mismatch': 'woocommerce-development',
  'ai-search-service-page-comparison-questions': 'seo-optimization',
};

const projectExamples = {
  'woocommerce-development': ['roller-shutters-online', 'a made-to-measure shop'],
  'wordpress-website-design': ['crown-build-constructions', 'a WordPress site for multiple trades'],
  'ghl-funnels': ['business-coach-funnel', 'a coaching funnel with calendar booking'],
  'automations': ['bludo-lead-follow-up-automation', 'a lead follow-up workflow'],
  'custom-website-design': ['5-star-quality-hvac', 'a service website for urgent calls'],
};

function guideTitle(post) {
  return post.slug === 'gohighlevel-for-care-agencies'
    ? 'Is GoHighLevel Right for Your Care Agency? | Flowzync'
    : clampTitle(post.seoTitle);
}
import { images } from '@/lib/images';
import { clampTitle, clampDescription, openGraph, twitterCard } from '@/lib/meta';
// The image Google's article rich results and every social card want:
// an absolute, raster URL. Preference order is the stock photograph,
// then a raster cover, then the OG image — the illustrated SVG covers
// are never eligible, because neither Google nor LinkedIn will render
// an SVG preview.
function articleImage(p) {
  const abs = u => u.startsWith('http') ? u : `${site.url}${u}`;
  if (p.photo) return abs(p.photo);
  if (p.cover && !p.cover.endsWith('.svg')) return abs(p.cover);
  return abs(images.og);
}
export function generateMetadata({
  params
}) {
  const p = getPost(params.slug);
  if (!p) return {};
  return {
    title: {
      absolute: guideTitle(p)
    },
    description: clampDescription(p.description),
    alternates: {
      canonical: `${site.url}/blog/${p.slug}`
    },
    // Social cards need a raster image — LinkedIn, Slack and WhatsApp
    // will not render an SVG preview — so an SVG cover falls back to
    // the OG image, exactly as the Article schema below does.
    openGraph: openGraph({
      type: 'article',
      title: guideTitle(p),
      description: p.description,
      url: `${site.url}/blog/${p.slug}`,
      image: articleImage(p),
      publishedTime: p.publishAt ? new Date(p.publishAt).toISOString() : p.date,
      modifiedTime: p.updated || p.date
    }),
    twitter: twitterCard({
      title: guideTitle(p),
      description: p.description,
      image: articleImage(p)
    })
  };
}
export default function BlogPost({
  params
}) {
  const p = getPost(params.slug);
  if (!p) notFound();
  const schema = [{
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: clampDescription(p.description),
    // Absolute URL — a relative path in schema resolves against nothing
    // and is simply dropped. Google's Article rich results also require
    // a raster image (jpg/png/gif), so an SVG cover falls back to the
    // OG image rather than publishing an ineligible one.
    image: articleImage(p),
    datePublished: p.publishAt ? new Date(p.publishAt).toISOString() : p.date,
    dateModified: p.publishAt && p.updated === p.date ? new Date(p.publishAt).toISOString() : p.updated || p.date,
    inLanguage: 'en',
    wordCount: p.wordCount,
    ...(p.tags.length ? {
      keywords: p.tags.join(', ')
    } : {}),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${site.url}/blog/${p.slug}`
    },
    // The Organization, not a named person. Posts are published under
    // the company rather than a byline, and structured data has to
    // describe what is actually visible on the page — Person markup
    // for an author who appears nowhere would be markup about nothing.
    author: {
      '@type': 'Organization',
      '@id': `${site.url}/#organization`,
      name: site.name,
      url: site.url
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: {
        '@type': 'ImageObject',
        url: `${site.url}/logo.png`
      }
    }
  }, {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: site.url
    }, {
      '@type': 'ListItem',
      position: 2,
      name: 'Blog',
      item: `${site.url}/blog`
    }, {
      '@type': 'ListItem',
      position: 3,
      name: p.title,
      item: `${site.url}/blog/${p.slug}`
    }]
  }, ...(p.faqs.length ? [{
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: p.faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: a
      }
    }))
  }] : [])];

  // Same-category posts first — a more useful link than 'most recent'.
  const others = getRelatedPosts(p.slug, 3);
  const serviceSlug = topicOverrides[p.slug] ||
    Object.keys(servicePosts).find((slug) => servicePosts[slug].includes(p.slug));
  const service = getService(serviceSlug);
  const example = projectExamples[serviceSlug];
  const needsServiceLink = service && !p.html.includes('/services/' + service.slug);
  const careGuide = ['should-home-care-agencies-publish-prices', 'care-agency-website-cqc-requirements', 'care-agency-website-what-families-look-for'].includes(p.slug);
  return <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(schema).replace(/</g, '\\u003c')
    }} />
      <div className="page-hero" style={{
      paddingBottom: 10
    }}>
        <div className="orb orb1" /><div className="hero-grid-bg" />
        <div className="wrap article" style={{
        position: 'relative',
        zIndex: 1
      }}>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/blog">Blog</Link> <span>›</span> <span style={{
            color: 'var(--ink)'
          }}>{p.title}</span>
          </nav>
          <div className="eyebrow"><span className="pulse" />{p.category}</div>
          <h1 style={{
          fontSize: 'clamp(30px,4.4vw,48px)'
        }}>{p.title}</h1>
          <div className="post-meta" style={{
          marginTop: 16
        }}>
            <time dateTime={p.date}>{new Date(p.date).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric'
            })}</time>
            <span>{p.readTime} min read</span>
            {p.updated && p.updated !== p.date && <span>Updated {new Date(p.updated).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric'
            })}</span>}
          </div>
        </div>
      </div>

      <section style={{
      paddingTop: 10
    }}>
        <div className="wrap article">
          {p.cover && <div className="article-cover">
              <BlogCover photo={p.photo} fallback={p.cover} alt={p.title} width={1400} height={700} priority sizes="(max-width:900px) 100vw, 900px" />
            </div>}
          <div className="article-byline"><span>Published by <Link href="/about">Flowzync</Link></span><Link href="/editorial-policy">Editorial policy &amp; corrections</Link><a href={`mailto:${site.email}?subject=${encodeURIComponent(`Correction: ${p.title}`)}`}>Report an error</a></div>
          {p.headings.length > 2 && <nav className="article-toc" aria-label="Article contents"><h2>In this guide</h2><ol>{p.headings.map(h => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol></nav>}
          <div className="prose" dangerouslySetInnerHTML={{
          __html: p.html
        }} />

          {careGuide ? (
            <aside className="prose" style={{ marginTop: 30 }}>
              <p>Planning your pages for families? Review our <Link href="/industries/care-homes-and-home-care">care provider website guidance</Link> and <Link href="/services/custom-website-design">custom website design service</Link>.</p>
            </aside>
          ) : needsServiceLink && (
            <aside className="prose" style={{ marginTop: 30 }}>
              <p>Need help implementing this? Explore <Link href={'/services/' + service.slug}>{service.title}</Link>
                {example && <> or see how we built <Link href={'/portfolio/' + example[0]}>{example[1]}</Link></>}.
              </p>
            </aside>
          )}

          {p.faqs.length > 0 && <div className="post-faqs">
              <h2>Frequently asked</h2>
              <FAQ items={p.faqs} />
            </div>}

        </div>
      </section>

      {others.length > 0 && <section style={{
      paddingTop: 0
    }}>
          <div className="wrap">
            <div className="sec-head"><h2 style={{
            fontSize: 26
          }}>Keep reading</h2></div>
            <div className="blog-grid">
              {others.map(o => <Link href={`/blog/${o.slug}`} className="post-card" key={o.slug}>
                  <div className="post-thumb">
                    <BlogCover photo={o.photo} fallback={o.cover} alt={o.title} width={600} height={380} sizes="(max-width:680px) 100vw, 33vw" />
                  </div>
                  <div className="post-body">
                    <div className="post-meta"><span>{new Date(o.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric'
                  })}</span><span>{o.readTime} min</span></div>
                    <h3>{o.title}</h3>
                    <p>{o.description}</p>
                  </div>
                </Link>)}
            </div>
          </div>
        </section>}

      <section style={{
      paddingTop: 0
    }}>
        <div className="wrap">
          <CTABand title="What would you like to improve?" text="Tell us what you tried, where you got stuck and how the finished experience should work." cta="Ask about your project" />
        </div>
      </section>
    </>;
}
