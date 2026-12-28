'use client';
import { useEnquiry, ChallengeField } from '@/components/EnquiryTools';
import Link from 'next/link';
import { services } from '@/lib/services';
import FAQ from '@/components/FAQ';
import { CONTACT_FAQS } from '@/lib/contactFaqs';
import { site } from '@/lib/site';

export default function ContactPage() {
  const { sent, setSent, busy, err, invalid, submit, check } = useEnquiry('/contact', site.email);

  return (
    <>
      <div className="page-hero">
        <div className="orb orb1" data-plx="0.1" /><div className="orb orb2" data-plx="-0.07" /><div className="hero-grid-bg" />
        <div className="wrap" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div className="eyebrow"><span className="pulse" />Contact</div>
          <h1 style={{ margin: '0 auto 18px' }}>Tell us about <span className="grad-txt">your project</span></h1>
          <p className="lede" style={{ margin: '0 auto' }}>
            Need a website, a booking funnel or help with follow-up? Tell us what you want to improve and a member of our team will reply.
          </p>
        </div>
      </div>

      <section className="sec-tint" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="ct-grid">
            <div>
              <div className="ct-info-card rv in">
                <div className="ct-ic ic-lav"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="3" stroke="#087F78" strokeWidth="2"/><path d="m4 7 8 6 8-6" stroke="#087F78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
                <div><b>Email us</b><a href={"mailto:" + site.email}>{site.email}</a></div>
              </div>
              <div className="ct-info-card rv in rv-d1">
                <div className="ct-ic ic-mint"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="4" y="5" width="16" height="15" rx="3" stroke="#299D85" strokeWidth="2"/><path d="M8 3v4m8-4v4M4 11h16" stroke="#299D85" strokeWidth="2" strokeLinecap="round"/></svg></div>
                <div><b>Free quote review</b><span>Tell us about the project — a person reads every one</span></div>
              </div>
              <div className="ct-info-card rv in rv-d2">
                <div className="ct-ic ic-peach"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M20 10.5c0 6-8 11.5-8 11.5S4 16.5 4 10.5a8 8 0 1 1 16 0Z" stroke="#FF7A3D" strokeWidth="2"/><circle cx="12" cy="10.5" r="3" stroke="#FF7A3D" strokeWidth="2"/></svg></div>
                <div><b>Remote studio</b><span>{site.business.servingLabel}</span></div>
              </div>
              <div className="ct-info-card rv in rv-d3">
                <div className="ct-ic ic-lav"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#087F78" strokeWidth="2"/><path d="M12 7v5l3 3" stroke="#087F78" strokeWidth="2" strokeLinecap="round"/></svg></div>
                <div><b>Working days</b><span>Monday to Saturday</span></div>
              </div>
            </div>

            {sent ? (
              <div className="ct-done" role="status" aria-live="polite">
                <div className="ct-done-ring">
                  <svg viewBox="0 0 52 52" width="72" height="72" aria-hidden="true">
                    <circle className="cd-circle" cx="26" cy="26" r="23" fill="none" stroke="#299D85" strokeWidth="2.5" />
                    <path className="cd-check" d="M15 27l8 8 15-16" fill="none" stroke="#299D85" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="cd-pulse" />
                </div>
                <h2 className="ct-form-h">Thanks — that&apos;s with us</h2>
                <p>
                  A person reads every enquiry, and we&apos;ll come back to you at the email
                  you gave us with a clear next step. No autoresponder, no sales sequence.
                </p>
                <div className="ct-done-next">
                  <span>While you wait</span>
                  <div>
                    <Link href="/portfolio" className="btn btn-o"><span>See our work</span></Link>
                    <Link href="/blog" className="btn btn-o"><span>Read the blog</span></Link>
                  </div>
                </div>
                <button
                  type="button" className="ct-done-again"
                  onClick={() => { setSent(false); }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="ct-form rv in rv-d1" onSubmit={submit} noValidate>
                <h2 className="ct-form-h">Start your project</h2>
                <p>Share what you need. We’ll reply with questions and next steps.</p>
                <div className="f-row">
                  <div className="f-field">
                    <label htmlFor="name">Full name</label>
                    <input id="name" name="name" type="text" placeholder="Jane Cooper" required autoComplete="name" maxLength={120} aria-invalid={invalid === "name" || undefined} aria-describedby={invalid === "name" ? "form-error" : undefined} />
                  </div>
                  <div className="f-field">
                    <label htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" placeholder="jane@company.com" required autoComplete="email" maxLength={160} aria-invalid={invalid === "email" || undefined} aria-describedby={invalid === "email" ? "form-error" : undefined} />
                  </div>
                </div>
                <div className="f-row">
                  <div className="f-field">
                    <label htmlFor="service">Service needed</label>
                    <select id="service" name="service" defaultValue="Not sure yet">
                      {services.map((s) => <option key={s.slug}>{s.title}</option>)}
                      <option>Multiple / full stack</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                  <div className="f-field">
                    <label htmlFor="timeline">Ideal timeline</label>
                    <select id="timeline" name="timeline" defaultValue="Flexible">
                      <option>Flexible</option>
                      <option>As soon as possible</option>
                      <option>Within a month</option>
                      <option>1–3 months</option>
                      <option>Just exploring</option>
                    </select>
                  </div>
                </div>
                <div className="f-field">
                  <label htmlFor="msg">Tell us about the project</label>
                  <textarea id="msg" name="msg" maxLength={4000} placeholder="What do customers need to do? Where are they getting stuck?" />
                </div>
                {/* Honeypot — hidden from people, irresistible to bots. */}
                <input
                  type="text" name="website" tabIndex={-1} autoComplete="off"
                  aria-hidden="true" className="hp-field" defaultValue=""
                />

                <ChallengeField className="ct-captcha" id="captcha" check={check} email={site.email} invalid={invalid === "captcha"} errorId="form-error" />

                <p className="privacy-notice">We use your details to respond to your enquiry. Please avoid sending sensitive information. Read our <Link href="/privacy">Privacy Policy</Link>.</p>
                <button type="submit" className="btn btn-p" disabled={busy || !check.captcha} style={{ width: '100%', justifyContent: 'center', opacity: busy ? 0.7 : 1 }}>
                  <span>{busy ? 'Sending…' : 'Send message'}</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="m22 2-11 11M22 2l-7 20-4-9-9-4 20-7Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>
                </button>
                {/* A written error, announced to screen readers. The empty-field
                    case used to be a red border for 2.5 seconds and nothing
                    else, which neither a screen reader nor an agent can see. */}
                {err && (
                  <div id="form-error" role="alert" className="form-ok" style={{ background: '#FFEBEB', color: '#B33' }}>
                    {err}
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      {/* The page was 146 words with no internal links — the thinnest on
          the site, and one of the few people actually search for by
          name ("flowzync contact"). These two sections give it
          something to rank with and somewhere to send people. */}
      <section className="sec-soft">
        <div className="wrap">
          <div className="sec-head center rv">
            <div className="eyebrow"><span className="pulse" />Before you write</div>
            <h2>What happens after you <span className="grad-txt">hit send</span></h2>
          </div>
          <div className="ct-steps rv">
            {[
              ['We read it properly', 'A member of our team reads your enquiry and checks your goals, any existing website and the tools you use.'],
              ['You get questions first', 'We ask about the features you need, who will use them and any deadlines before we propose a scope.'],
              ['Then an itemised quote', 'You receive a private proposal covering deliverables, timing and costs. We agree on the scope in writing before work starts.'],
              ['No pressure either way', 'Review the proposal with your team. You can ask questions, adjust the scope or decide to wait.'],
            ].map(([t, d], n) => (
              <div className="ct-step" key={t}>
                <span className="ct-step-n">{n + 1}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-tint">
        <div className="wrap">
          <div className="sec-head center rv">
            <div className="eyebrow"><span className="pulse" />Common questions</div>
            <h2>Asked before <span className="grad-txt">almost every project</span></h2>
          </div>
          <FAQ items={CONTACT_FAQS} />
          <p className="ct-explore rv">
            Still deciding what you need? Browse{' '}
            <Link href="/services">everything we do</Link>, the{' '}
            <Link href="/industries">industries we build for</Link>, the{' '}
            <Link href="/locations">areas we cover</Link>, or some{' '}
            <Link href="/portfolio">recent work</Link>. The{' '}
            <Link href="/blog">blog</Link> covers planning and
            implementation questions in more depth.
          </p>
        </div>
      </section>
    </>
  );
}
