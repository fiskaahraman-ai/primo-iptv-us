import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { meta } from '@/data/meta';
import { posts } from '@/data/posts';
import { buildMetadata, organization, website, webpage, breadcrumb, itemList, graph } from '@/lib/seo';
import { rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.blog);

const crumbs = [{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog/' }];
const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default function BlogIndex() {
  const data = graph(
    organization(), website(),
    webpage({ path: '/blog/', title: meta.blog.title, description: meta.blog.description, updated: meta.blog.updated }, 'CollectionPage'),
    breadcrumb(crumbs),
    itemList('Primo IPTV guides', posts.map((p) => p.h1)),
  );
  return (
    <>
      <JsonLd data={data} />
      <PageHead
        crumbs={crumbs}
        h1="IPTV guides for first-time buyers: three deep reads"
        lead="These IPTV guides cover the three decisions a first-time buyer makes: which plan to trust, how much internet speed the stream needs, and what to test in the first week. Each one has a table or checklist you can use on your own line and your own TV."
      />
      <Section>
        <h2 className="pmo-list-head">Three IPTV guides, each with a table you can use</h2>
        <div className="pmo-post-list">
          {posts.map((p) => (
            <article key={p.slug} className="pmo-card pmo-post-card">
              <h3 className="pmo-post-title">{p.h1}</h3>
              <p>{rich(p.teaser)}</p>
              <p className="pmo-post-meta">
                <span>By the Support team</span>
                <span>Published <time {...{ datetime: p.published }}>{fmtDate(p.published)}</time></span>
                <span>Updated <time {...{ datetime: p.updated }}>{fmtDate(p.updated)}</time></span>
              </p>
              <Link className="pmo-card-link" href={`/blog/${p.slug}/`}>{p.link}</Link>
            </article>
          ))}
        </div>
        <p className="pmo-after-cards">{rich('Looking for a device walkthrough instead? Open the [IPTV setup guide by device](/setup/) or ask on [the support page](/support/). These IPTV guides are dated and written by the support team.')}</p>
      </Section>
      <CtaBand
        title="A question the IPTV guides do not answer?"
        text="Ask us, or read the setup steps for your device."
        waText="Hello Primo IPTV, I have a question: "
        waLabel="Ask the support team"
        href="/setup/"
        hrefLabel="browse the setup guides"
      />
    </>
  );
}
