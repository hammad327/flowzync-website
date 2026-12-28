'use client';

import { useEffect, useState } from 'react';
import './preferences.css';
import { usePathname } from 'next/navigation';

const MEASUREMENT_ID = 'G-3PHR76JS7C';
const CONSENT_KEY = 'flowzync-analytics-consent';

function startAnalytics() {
  window['ga-disable-' + MEASUREMENT_ID] = false;
  if (document.getElementById('flowzync-ga4')) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  const script = document.createElement('script');
  script.id = 'flowzync-ga4';
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
  document.head.appendChild(script);
}

export default function GoogleAnalytics() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Nothing renders until the saved choice has been read. The server cannot
  // know it, so it used to render the small "Analytics preferences" button,
  // which then grew into the full panel about a second after load — a layout
  // shift that alone pushed mobile CLS over 0.1 on the homepage and /portfolio.
  // A panel that simply appears at its final size is not a layout shift.
  const [ready, setReady] = useState(false);
  const isAdmin = pathname.startsWith('/admin') || pathname.startsWith('/api');

  useEffect(() => {
    if (isAdmin) {
      window['ga-disable-' + MEASUREMENT_ID] = true;
      return;
    }
    let choice;
    try { choice = localStorage.getItem(CONSENT_KEY); } catch {}
    window['ga-disable-' + MEASUREMENT_ID] = choice !== 'granted';
    setOpen(choice !== 'granted' && choice !== 'denied');
    setReady(true);
    if (choice === 'granted') startAnalytics();
  }, [isAdmin]);

  function saveChoice(choice) {
    try { localStorage.setItem(CONSENT_KEY, choice); } catch {
      // Honour the choice on this page even when storage is blocked.
    }
    if (choice === 'granted') startAnalytics();
    else {
      window['ga-disable-' + MEASUREMENT_ID] = true;
      for (const cookie of document.cookie.split(';')) {
        const name = cookie.trim().split('=')[0];
        if (name !== '_ga' && !name.startsWith('_ga_')) continue;
        for (const domain of ['', location.hostname, '.' + location.hostname]) {
          document.cookie = name + '=; Max-Age=0; path=/' + (domain ? '; domain=' + domain : '');
        }
      }
    }
    setOpen(false);
  }

  if (isAdmin || !ready) return null;
  return (
    <aside className="fz-preferences" aria-label="Analytics preferences">
      {open ? <>
        <div>Allow Google Analytics cookies to measure visits? <a href="/cookies">Details</a></div>
        <div className="fz-choices">
          <button type="button" onClick={() => saveChoice('granted')}>Accept analytics</button>
          <button type="button" onClick={() => saveChoice('denied')}>Decline analytics</button>
        </div>
      </> : <button type="button" onClick={() => setOpen(true)}>Analytics preferences</button>}
    </aside>
  );
}
