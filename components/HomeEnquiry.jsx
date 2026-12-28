'use client';
import { useEffect, useRef } from 'react';
import { useEnquiry, ChallengeField } from '@/components/EnquiryTools';
import Link from 'next/link';

// A short enquiry form for the homepage, so a first-time visitor can
// ask for a quote without leaving the page. It posts to the same
// /api/leads endpoint as /contact, with the same server-signed spam
// check and honeypot, and is tagged with sourcePage "/".

const needs = [
  'A new website',
  'A website redesign',
  'WordPress / Elementor site',
  'WooCommerce store',
  'GoHighLevel funnel or CRM',
  'Business automation',
  'SEO',
  'Website care plan',
  'Not sure yet',
];

export default function HomeEnquiry({ email }) {
  const { sent, setSent, busy, err, invalid, submit, check } = useEnquiry('/', email);

  const service = useRef(null);
  const edited = useRef(false);
  useEffect(() => {
    if (sent) return;
    edited.current = false;
    function choose(event) {
      if (!edited.current && service.current && needs.includes(event.detail)) {
        service.current.value = event.detail;
      }
    }
    window.addEventListener('flowzync-service', choose);
    return () => window.removeEventListener('flowzync-service', choose);
  }, [sent]);

  if (sent) {
    return (
      <div className="h-form h-form-done" role="status" aria-live="polite">
        <span className="h-done-icon" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <h3>Thanks, that’s with us.</h3>
        <p>A person reads every enquiry. We’ll reply to the email you gave us with a few questions and a clear next step.</p>
        <button type="button" className="h-btn h-btn-ghost-dark" onClick={() => { setSent(false); }}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="h-form" onSubmit={submit} noValidate aria-labelledby="enquire-form-title">
      <h3 id="enquire-form-title">Request your free quote</h3>
      <div className="h-form-row">
        <div className="h-field">
          <label htmlFor="he-name">Your name</label>
          <input id="he-name" name="name" type="text" required autoComplete="name" maxLength={120} aria-invalid={invalid === "name" || undefined} aria-describedby={invalid === "name" ? "he-error" : undefined} />
        </div>
        <div className="h-field">
          <label htmlFor="he-email">Email</label>
          <input id="he-email" name="email" type="email" required autoComplete="email" inputMode="email" maxLength={160} aria-invalid={invalid === "email" || undefined} aria-describedby={invalid === "email" ? "he-error" : undefined} />
        </div>
      </div>
      <div className="h-field">
        <label htmlFor="he-service">What do you need?</label>
        <select id="he-service" name="service" ref={service} onChange={() => { edited.current = true; }} defaultValue="Not sure yet">
          {needs.map((n) => <option key={n}>{n}</option>)}
        </select>
      </div>
      <div className="h-field">
        <label htmlFor="he-msg">Tell us a little about it <span>(optional)</span></label>
        <textarea id="he-msg" name="msg" maxLength={4000} rows={3} placeholder="Your business, what you have now, and what you want it to do." />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp-field" defaultValue="" />
      <ChallengeField className="h-field h-captcha" id="he-captcha" check={check} email={email} invalid={invalid === "captcha"} errorId="he-error" />
      <button type="submit" className="h-btn h-btn-primary h-form-submit" disabled={busy || !check.captcha}>
        {busy ? 'Sending…' : 'Send enquiry'}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {err && (
        <p id="he-error" role="alert" className="h-form-error">
          {err}
        </p>
      )}
      <p className="h-form-note">
        We only use your details to reply. See our <Link href="/privacy">privacy policy</Link>.
      </p>
    </form>
  );
}
