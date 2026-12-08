'use client';
import { useEffect, useRef, useState } from 'react';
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
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [captcha, setCaptcha] = useState(null);
  const [answer, setAnswer] = useState('');
  const startedAt = useRef(Date.now());

  const loadCaptcha = () =>
    fetch('/api/challenge')
      .then((r) => r.json())
      .then(setCaptcha)
      .catch(() => setCaptcha(null));

  useEffect(() => { loadCaptcha(); startedAt.current = Date.now(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    const f = e.target;
    if (!f.name.value.trim() || !f.email.value.trim()) { setErr('field'); return; }
    setBusy(true);
    setErr('');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: f.name.value, email: f.email.value,
          service: f.service.value, message: f.msg.value,
          source: 'form', sourcePage: '/',
          captchaToken: captcha?.token, captchaAnswer: answer,
          website: f.website?.value || '',
          startedAt: startedAt.current,
        }),
      });
      const data = await res.json();
      if (data.ok) { setSent(true); f.reset(); setAnswer(''); }
      else { setErr(data.error || `Something went wrong. Please email ${email}.`); setAnswer(''); loadCaptcha(); }
    } catch {
      setErr(`Could not send that. Please try again, or email ${email}.`);
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <div className="h-form h-form-done" role="status" aria-live="polite">
        <span className="h-done-icon" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <h3>Thanks, that’s with us.</h3>
        <p>A person reads every enquiry. We’ll reply to the email you gave us with a few questions and a clear next step.</p>
        <button type="button" className="h-btn h-btn-ghost-dark" onClick={() => { setSent(false); loadCaptcha(); startedAt.current = Date.now(); }}>
          Send another message
        </button>
      </div>
    );
  }

  const invalid = err === 'field' || undefined;
  return (
    <form className="h-form" onSubmit={submit} noValidate aria-labelledby="enquire-form-title">
      <h3 id="enquire-form-title">Request your free quote</h3>
      <div className="h-form-row">
        <div className="h-field">
          <label htmlFor="he-name">Your name</label>
          <input id="he-name" name="name" type="text" required autoComplete="name" aria-invalid={invalid} aria-describedby={err ? 'he-error' : undefined} />
        </div>
        <div className="h-field">
          <label htmlFor="he-email">Email</label>
          <input id="he-email" name="email" type="email" required autoComplete="email" inputMode="email" aria-invalid={invalid} aria-describedby={err ? 'he-error' : undefined} />
        </div>
      </div>
      <div className="h-field">
        <label htmlFor="he-service">What do you need?</label>
        <select id="he-service" name="service" defaultValue="A new website">
          {needs.map((n) => <option key={n}>{n}</option>)}
        </select>
      </div>
      <div className="h-field">
        <label htmlFor="he-msg">Tell us a little about it <span>(optional)</span></label>
        <textarea id="he-msg" name="msg" rows={3} placeholder="Your business, what you have now, and what you want it to do." />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp-field" defaultValue="" />
      <div className="h-field h-captcha">
        <label htmlFor="he-captcha">
          {captcha ? captcha.question : 'Loading spam check…'}
          <span>Quick check that you’re human</span>
        </label>
        <input id="he-captcha" name="captcha" inputMode="numeric" autoComplete="off" value={answer} onChange={(e) => setAnswer(e.target.value)} required />
      </div>
      <button type="submit" className="h-btn h-btn-primary h-form-submit" disabled={busy}>
        {busy ? 'Sending…' : 'Send enquiry'}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {err && (
        <p id="he-error" role="alert" className="h-form-error">
          {err === 'field' ? 'Please add your name and email so we can reply.' : err}
        </p>
      )}
      <p className="h-form-note">
        We only use your details to reply. See our <Link href="/privacy">privacy policy</Link>.
      </p>
    </form>
  );
}
