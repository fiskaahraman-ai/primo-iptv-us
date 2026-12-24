import Link from '@/components/Link';

export const metadata = { title: 'Page not found | Primo IPTV', robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="pmo-sec">
      <div className="pmo-wrap pmo-narrow">
        <h1>That page is not here</h1>
        <p className="pmo-lead">The address may have changed or been mistyped. These are the usual places to start.</p>
        <p><Link className="pmo-btn" href="/">Back to Primo IPTV</Link> <Link className="pmo-btn pmo-btn--line" href="/pricing/">See the plans</Link></p>
      </div>
    </section>
  );
}
