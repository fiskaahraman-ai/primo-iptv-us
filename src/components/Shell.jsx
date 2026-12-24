import Link from '@/components/Link';
import Breadcrumbs from './Breadcrumbs';
import { IconArrow } from './Icons';
import { waLink } from '@/config/site';
import { rich } from '@/lib/rich';

export function PageHead({ crumbs, h1, lead, updated, children }) {
  return (
    <div className="pmo-pagehead">
      <div className="pmo-wrap pmo-narrow">
        <Breadcrumbs crumbs={crumbs} />
        <h1>{h1}</h1>
        {lead && <p className="pmo-lead">{rich(lead)}</p>}
        {updated && <p className="pmo-updated">Last updated <time {...{ datetime: updated.iso }}>{updated.label}</time></p>}
        {children}
      </div>
    </div>
  );
}

export function Section({ alt = false, narrow = false, children, className = '', id }) {
  return (
    <section id={id} className={`pmo-sec${alt ? ' pmo-sec--alt' : ''} ${className}`}>
      <div className={`pmo-wrap${narrow ? ' pmo-narrow pmo-prose' : ''}`}>{children}</div>
    </section>
  );
}

export function SectionHead({ title, intro, id }) {
  return (
    <div className="pmo-sechead">
      <h2 id={id}>{rich(title)}</h2>
      {intro && <p>{rich(intro)}</p>}
    </div>
  );
}

// Closing band: heading, one line, a solid action button (opens WhatsApp with a prefilled message) and an internal link.
export function CtaBand({ title, text, waText, waLabel = 'Get started', href, hrefLabel }) {
  return (
    <section className="pmo-sec pmo-cta">
      <div className="pmo-wrap pmo-cta-row">
        <div>
          <h2>{title}</h2>
          <p>{rich(text)}</p>
        </div>
        <div className="pmo-cta-actions">
          <a className="pmo-btn" href={waLink(waText)} target="_blank" rel="noopener noreferrer">{waLabel}</a>
          {href && <Link className="pmo-btn pmo-btn--line" href={href}>{hrefLabel} <IconArrow width={18} height={18} /></Link>}
        </div>
      </div>
    </section>
  );
}
