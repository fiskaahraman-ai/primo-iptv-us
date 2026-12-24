'use client';
import Link from '@/components/Link';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { IconMenu, IconClose } from './Icons';
import { nav } from '@/config/site';

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`pmo-header${open ? ' menu-open' : ''}`}>
      <div className="pmo-wrap pmo-header-row">
        <Link href="/" className="pmo-logo-link" aria-label="Primo IPTV home" onClick={close}>
          <Logo />
        </Link>
        <nav className="pmo-nav" aria-label="Main">
          {nav.main.map((l) => (<Link key={l.href} href={l.href}>{l.label}</Link>))}
        </nav>
        <div className="pmo-header-cta">
          <Link href="/#planner" className="pmo-btn pmo-btn--sm">Plan my first night</Link>
        </div>
        <button type="button" className="pmo-burger" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>
      <div id="mobile-menu" className={`pmo-mobile-menu${open ? ' pmo-open' : ''}`}>
        <nav aria-label="Mobile">
          <Link href="/" onClick={close}>Home</Link>
          {nav.main.map((l) => (<Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>))}
          {nav.more.map((l) => (<Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>))}
        </nav>
      </div>
    </header>
  );
}
