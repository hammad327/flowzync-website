export const dynamic = 'force-dynamic';

import Link from 'next/link';
import { pageFaqs, faqSchema } from '@/lib/pageFaqs';
import Image from 'next/image';
import CTABand from '@/components/CTABand';
import { getAllPosts } from '@/lib/posts';
import BlogGrid from '@/components/BlogGrid';
import { site } from '@/lib/site';
import { clampTitle, clampDescription, openGraph, twitterCard } from '@/lib/meta';
export const metadata = {
  title: 'Blog — Web Design, Funnels & Automation Insights',
  description: clampDescription('Practical articles from the Flowzync team on web design, GoHighLevel funnels, WordPress, WooCommerce, SEO and automation. New posts published regularly.'),
  alternates: {
    canonical: `${site.url}/blog`
  },
  twitter: twitterCard({
    title: 'Blog — Web Design, Funnels & Automation Insights',
    description: 'Practical articles from the Flowzync team on web design, GoHighLevel funnels, WordPress, WooCommerce, SEO and automation. New posts published regularly.'
  }),
  openGraph: openGraph({
    title: 'Blog — Web Design, Funnels & Automation Insights',
    description: 'Practical articles from the Flowzync team on web design, GoHighLevel funnels, WordPress, WooCommerce, SEO and automation. New posts published regularly.',
    url: '/blog'
  })
};
export default function BlogPage() {
  const posts = getAllPosts();

  // Blog + ItemList so the index is understood as a collection rather
  // than an unrelated page of links. It also gives AI assistants an
  // ordered, dated map of everything we have published, which is what
  // they use to decide whether a source is actively maintained.
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${site.url}/blog#blog`,
    name: `${site.name} Blog`,
    url: `${site.url}/blog`,
    description: 'Practical articles on web design, WordPress, WooCommerce, GoHighLevel funnels, SEO and business automation.',
    inLanguage: 'en',
    publisher: {
      '@id': `${site.url}/#organization`
    },
    blogPost: posts.map(p => ({
      '@type': 'BlogPosting',
      headline: p.title,
      description: p.description,
      url: `${site.url}/blog/${p.slug}`,
      datePublished: p.publishAt ? new Date(p.publishAt).toISOString() : p.date,
      dateModified: p.publishAt && p.updated === p.date ? new Date(p.publishAt).toISOString() : p.updated || p.date,
      author: {
        '@id': `${site.url}/#organization`
      }
    }))
  };
  return <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(faqSchema('blog'))
    }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(schema).replace(/</g, '\\u003c')
    }} />
      <div className="page-hero">
        <div className="orb orb1" data-plx="0.1" /><div className="orb orb2" data-plx="-0.07" /><div className="hero-grid-bg" />
        <div className="wrap" style={{
        position: 'relative',
        zIndex: 1,
        textAlign: 'center'
      }}>
          <div className="eyebrow"><span className="pulse" />Blog</div>
          <h1 style={{
          margin: '0 auto 18px'
        }}>Website and automation <span className="grad-txt">guides</span></h1>
          <p className="lede" style={{
          margin: '0 auto'
        }}>
            Find a walkthrough for your next WordPress update, store checkout test, GoHighLevel workflow or SEO review.
          </p>
        </div>
      </div>

      <section className="sec-tint" style={{
      paddingTop: 30
    }}>
        <div className="wrap">
          <div className="sec-head rv">
            <div className="eyebrow"><span className="pulse" />Latest articles</div>
            <h2>Straight answers on <span className="grad-txt">websites, funnels and search</span></h2>
            <p>
              Choose a topic to narrow the guides, or browse the latest articles below.
            </p>
          </div>
          {posts.length === 0 ? <p style={{
          textAlign: 'center',
          color: 'var(--muted)'
        }}>
              Our next guide is in progress.
            </p> : <BlogGrid posts={posts.map(({ slug, title, category, description, date, photo, cover, readTime }) =>
              ({ slug, title, category, description, date, photo, cover, readTime }))} />}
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
            {pageFaqs.blog.map(([q, a]) => <details className="faq-static" key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>)}
          </div>
        </div>
      </section>

      <section className="sec-soft">
        <div className="wrap">
          <CTABand title="Need help with a project?" text="Share the guide you read and the task you want your customers to complete." />
        </div>
      </section>
    </>;
}
