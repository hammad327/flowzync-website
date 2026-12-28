'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { validReplyEmail } from '@/lib/replyEmail';
import './enquiries.css';

// Do not send contact details, field contents or lead identifiers.
export function recordEnquiry(channel) {
  if (window['ga-disable-G-3PHR76JS7C'] !== false || !window.gtag) return;
  try { window.gtag('event', 'generate_lead', { form_location: channel }); }
  catch { /* Tracking failures must never block confirmation. */ }
}

export function useChallenge(active = true) {
  const [captcha, setCaptcha] = useState(null);
  const [status, setStatus] = useState('loading');
  const [revision, setRevision] = useState(0);
  const [answer, setAnswer] = useState('');
  const loadCaptcha = useCallback(() => {
    setStatus('loading');
    setCaptcha(null);
    setAnswer('');
    setRevision(n => n + 1);
  }, []);

  useEffect(() => {
    if (!active) return;
    let current = true;
    let expiry;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    setCaptcha(null);
    setStatus('loading');
    setAnswer('');
    fetch('/api/challenge', { cache: 'no-store', signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(value => {
        if (!current) return;
        if (!value.question || !value.token) throw new Error();
        setCaptcha(value);
        setStatus('ready');
        // Leave a little time for the request before the server's 30 minute limit.
        expiry = setTimeout(() => {
          setCaptcha(null);
          setStatus('expired');
          setAnswer('');
        }, 29 * 60 * 1000);
      })
      .catch(() => { if (current) setStatus('error'); })
      .finally(() => clearTimeout(timeout));
    return () => {
      current = false;
      clearTimeout(timeout);
      clearTimeout(expiry);
      controller.abort();
    };
  }, [active, revision]);

  return { captcha, status, loadCaptcha, answer, setAnswer };
}

export function ChallengeField({ check, id, className, email, invalid, errorId }) {
  const { captcha, status, loadCaptcha, answer, setAnswer } = check;
  return (
    <div className={className} aria-live="polite">
      {captcha ? <>
        <label htmlFor={id}>{captcha.question} <span>Quick spam check</span></label>
        <input id={id} name="captcha" inputMode="numeric" autoComplete="off" required
          value={answer} onChange={e => setAnswer(e.target.value)}
          aria-invalid={invalid || undefined} aria-describedby={invalid ? errorId : undefined} />
      </> : status === 'loading' ? <span>Loading spam check…</span> : (
        <div className="challenge-recovery">
          <span>{status === 'expired' ? 'The spam check expired.' : 'The spam check could not load.'}</span>
          <button type="button" onClick={loadCaptcha}>Retry</button>
          <a href={'mailto:' + email}>Email us instead</a>
        </div>
      )}
    </div>
  );
}

// Keep one id per unchanged draft when the connection drops after saving.
export function useSubmissionId() {
  const draft = useRef({});
  return fields => {
    const key = JSON.stringify(fields);
    if (draft.current.key !== key) draft.current = { key, id: window.crypto?.randomUUID?.() };
    return draft.current.id;
  };
}

export function useEnquiry(sourcePage, email) {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [invalid, setInvalid] = useState('');
  const startedAt = useRef(Date.now());
  const pending = useRef(false);
  const check = useChallenge(!sent);
  const getId = useSubmissionId();
  useEffect(() => { if (!sent) startedAt.current = Date.now(); }, [sent]);

  async function submit(e) {
    e.preventDefault();
    if (pending.current || !check.captcha) return;
    const f = e.currentTarget.elements;
    function fail(field, message) {
      setInvalid(field);
      setErr(message);
      f.namedItem(field)?.focus();
    }
    if (!f.name.value.trim()) return fail('name', 'Please enter your name.');
    if (!validReplyEmail(f.email.value)) return fail('email', 'Enter a valid reply email, such as jane@example.com.');
    if (!check.answer.trim()) return fail('captcha', 'Enter the answer to the spam check.');
    pending.current = true;
    setBusy(true);
    setErr('');
    setInvalid('');
    const draft = {
      name: f.name.value, email: f.email.value, service: f.service.value,
      timeline: f.timeline?.value, message: f.msg.value, source: 'form', sourcePage,
    };
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST', signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...draft, submissionId: getId({ ...draft, startedAt: startedAt.current }),
          captchaToken: check.captcha.token, captchaAnswer: check.answer,
          website: f.website?.value || '', startedAt: startedAt.current,
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setSent(true);
        recordEnquiry(sourcePage === '/' ? 'homepage' : 'contact');
      }
      else {
        setErr(data.error || 'Please try again or email ' + email + '.');
        check.loadCaptcha();
      }
    } catch {
      setErr('We could not confirm delivery. Please try again or email ' + email + '.');
      check.loadCaptcha();
    } finally {
      pending.current = false;
      clearTimeout(timeout);
      setBusy(false);
    }
  }
  return { submit, sent, setSent, busy, check, invalid, err };
}
