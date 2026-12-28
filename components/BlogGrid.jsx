'use client';

import { useState } from 'react';
import Link from 'next/link';
import BlogCover from '@/components/BlogCover';

export default function BlogGrid({ posts }) {
  const [topic, setTopic] = useState('');
  const categories = [...new Set(posts.map((p) => p.category))].sort();
  const shown = topic ? posts.filter((p) => p.category === topic) : posts;

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 26 }}>
        <label htmlFor="article-topic"><strong>Filter by topic</strong></label>
        <select id="article-topic" value={topic} onChange={(e) => setTopic(e.target.value)}
          style={{ font: 'inherit', color: 'var(--ink)', maxWidth: '100%', padding: '10px 16px', border: '1px solid #617971', borderRadius: 8 }}>
          <option value="">All topics</option>
          {categories.map((category) => <option key={category} value={category}>{category}</option>)}
        </select>
        <span role="status">{shown.length} {shown.length === 1 ? 'article' : 'articles'}</span>
      </div>
      {shown.length === 0 ? (
        <p style={{ textAlign: 'center', color: 'var(--muted)' }}>
          No posts yet.
        </p>
      ) : (
        <div className="blog-grid">
          {shown.map((p, i) => (
            <Link href={`/blog/${p.slug}`} className={`post-card rv in ${i % 3 === 1 ? 'rv-d1' : i % 3 === 2 ? 'rv-d2' : ''}`} key={p.slug}>
              <div className="post-thumb">
                <BlogCover
                  photo={p.photo}
                  fallback={p.cover}
                  alt={p.title}
                  width={600}
                  height={380}
                  sizes="(max-width:680px) 100vw, (max-width:1080px) 50vw, 33vw"
                  // The first row is visible on load; lazy-loading it delays the largest paint.
                  priority={i < 3}
                />
              </div>
              <div className="post-body">
                <div className="post-meta">
                  <span>{new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</span>
                  <span>{p.category} · {p.readTime} min read</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <span className="post-more">
                  Read article
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
