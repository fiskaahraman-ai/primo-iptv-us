import { notFound } from 'next/navigation';
import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import { Section, CtaBand } from '@/components/Shell';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Blocks } from '@/components/Blocks';
import { posts, postBySlug } from '@/data/posts';
import { site } from '@/config/site';
import { buildMetadata, organization, website, webpage, breadcrumb, article, faqPage, graph } from '@/lib/seo';
import { rich, plain } from '@/lib/rich';

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  const m = buildMetadata({ path: `/blog/${p.slug}/`, title: p.title, description: p.description });
  m.openGraph.type = 'article';
  return m;
}

const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default async function Post({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}/`;
  const crumbs = [{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog/' }, { label: p.crumb, href: path }];
  const faqItems = p.blocks.filter((b) => b.t === 'faq').flatMap((b) => b.items.map((i) => ({ q: i.q, a: plain(i.a) })));
  const data = graph(
    organization(), website(),
    webpage({ path, title: p.title, description: p.description, updated: p.updated }),
    breadcrumb(crumbs),
    article(p, path, `${site.url}/img/${p.image}.webp`),
    faqItems.length ? faqPage(faqItems) : null,
  );
  return (
    <>
      <JsonLd data={data} />
      <div className="pmo-pagehead">
        <div className="pmo-wrap pmo-narrow">
          <Breadcrumbs crumbs={crumbs} />
          <h1>{p.h1}</h1>
          <p className="pmo-lead">{rich(p.lead)}</p>
          <p className="pmo-post-meta">
            <span>By the <Link href="/about/">Support team</Link></span>
            <span>Published <time {...{ datetime: p.published }}>{fmtDate(p.published)}</time></span>
            <span>Updated <time {...{ datetime: p.updated }}>{fmtDate(p.updated)}</time></span>
          </p>
        </div>
      </div>
      <Section>
        <div className="pmo-post-body pmo-prose pmo-narrow">
          <Blocks blocks={p.blocks} />
        </div>
      </Section>
      <CtaBand
        title={p.ctaTitle}
        text={p.ctaText}
        waText="Hello Primo IPTV, I would like a free trial. My device is: "
        waLabel="Get my free trial"
        href="/blog/"
        hrefLabel="more IPTV guides"
      />
    </>
  );
}
