import Link from 'next/link';
import Logo from '@/components/Logo';
import { site, domainLabel } from '@/lib/site';
import { services } from '@/lib/services';
import { industries } from '@/lib/industries';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="ft-in">
        <div className="ft-grid">
          {/* Brand — larger logo as the anchor of the footer */}
          <div className="ft-brand">
            <Link href="/" aria-label="Flowzync home" className="ft-logo">
              <Logo variant="onDark" size={52} wordSize={28} showWord />
            </Link>
            <p>{site.tagline} Custom websites, funnels and automation — designed, built and cared for by one senior team.</p>
            <div className="ft-social">
              <a href={site.social.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><svg width="17" height="17" viewBox="0 0 24 24" fill="#fff"><path d="M4.98 3.5C4.98 4.9 3.9 6 2.5 6S0 4.9 0 3.5 1.1 1 2.5 1s2.48 1.1 2.48 2.5ZM.2 8h4.6v14H.2V8Zm7.6 0h4.4v1.9h.1c.6-1.1 2.1-2.3 4.3-2.3 4.6 0 5.4 3 5.4 6.9V22h-4.6v-6.6c0-1.6 0-3.6-2.2-3.6s-2.6 1.7-2.6 3.5V22H7.8V8Z"/></svg></a>
            </div>
          </div>

          {/* Services */}
          <nav aria-label="Services">
            <h2 className="ft-h">Services</h2>
            {services.slice(0, 6).map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.title}</Link>)}
            <Link href="/services" className="ft-all">All services →</Link>
          </nav>

          {/* Industries */}
          <nav aria-label="Industries">
            <h2 className="ft-h">Industries</h2>
            {industries.slice(0, 6).map((i) => <Link key={i.slug} href={`/industries/${i.slug}`}>{i.trade}</Link>)}
            <Link href="/industries" className="ft-all">All industries →</Link>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h2 className="ft-h">Company</h2>
            <Link href="/about">About us</Link>
            <Link href="/locations">Areas we serve</Link>
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/resources/website-project-brief">Free project brief</Link>
            <Link href="/contact">Contact</Link>
          </nav>

          {/* Contact Us */}
          <div className="ft-contact">
            <h2 className="ft-h">Contact us</h2>
            <a href={`mailto:${site.email}`} className="ft-mail">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="2"/><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              {site.email}
            </a>
            <span className="ft-note">Remote studio · {site.business.servingLabel}</span>
            <span className="ft-note">{site.business.hoursNote}</span>
            <Link href="/contact" className="btn ft-cta">
              <span>Get a free quote</span>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>
        </div>

        <nav className="footer-policy-links" aria-label="Languages" style={{ display: 'flex', gap: 18, flexWrap: 'wrap', paddingBlock: 18 }}>
          <Link href="/" lang="en">English</Link>
          <Link href="/es" lang="es">Español</Link>
          <Link href="/fr" lang="fr">Français</Link>
          <Link href="/de" lang="de">Deutsch</Link>
          <Link href="/ar" lang="ar" dir="rtl">العربية</Link>
        </nav>
        <div className="ft-bottom">
          <span>© {new Date().getFullYear()} {site.business.legalName}. All rights reserved.</span>
          <nav className="footer-policy-links" aria-label="Policies"><Link href="/privacy">Privacy</Link><Link href="/cookies">Cookies &amp; Analytics</Link><Link href="/editorial-policy">Editorial policy</Link></nav>
        </div>
      </div>
    </footer>
  );
}
