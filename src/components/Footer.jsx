import Link from '@/components/Link';
import Logo from './Logo';
import { nav, site } from '@/config/site';

export default function Footer() {
  return (
    <footer className="pmo-footer">
      <div className="pmo-wrap pmo-footer-grid">
        <div className="pmo-footer-brand">
          <Link href="/" className="pmo-logo-link" aria-label="Primo IPTV home"><Logo /></Link>
          <p>Primo IPTV: {site.tagline.toLowerCase()}. Plans for one, two or three screens, with a person on WhatsApp at any hour.</p>
        </div>
        <nav aria-label="Explore" className="pmo-footer-col">
          <p className="pmo-footer-title">Explore</p>
          {nav.main.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          {nav.more.slice(0, 3).map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <nav aria-label="Learn" className="pmo-footer-col">
          <p className="pmo-footer-title">Learn</p>
          {nav.learn.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          <Link href="/blog/">Blog</Link>
        </nav>
        <nav aria-label="Company" className="pmo-footer-col">
          <p className="pmo-footer-title">Company</p>
          {nav.more.slice(3).filter((l) => l.href !== '/blog/').map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          {nav.policies.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
      </div>
      <div className="pmo-wrap pmo-footer-base">
        <p>&copy; {new Date().getFullYear()} Primo IPTV. All rights reserved. Last reviewed December 2026.</p>
      </div>
    </footer>
  );
}
