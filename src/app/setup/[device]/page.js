import { notFound } from 'next/navigation';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { Steps, Table, Checklist } from '@/components/Blocks';
import { Fig } from '@/components/Img';
import JsonLd from '@/components/JsonLd';
import { guides, guideByKey } from '@/data/guides';
import { guideMeta } from '@/data/meta';
import { site } from '@/config/site';
import { buildMetadata, organization, website, webpage, breadcrumb, howTo, graph } from '@/lib/seo';
import { rich, plain } from '@/lib/rich';

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ device: `iptv-${g.key}` }));

const LABEL = { firestick: 'Firestick', 'android-tv': 'Android TV', 'samsung-tv': 'Samsung TV', 'lg-tv': 'LG TV', 'apple-tv': 'Apple TV', 'mag-box': 'MAG box', iphone: 'iPhone', 'android-phone': 'Android phone', 'windows-pc': 'Windows PC', mac: 'Mac' };
const keyOf = (device) => device.replace(/^iptv-/, '');

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = guideByKey(keyOf(device));
  if (!g) return {};
  return buildMetadata({ path: `/setup/iptv-${g.key}/`, ...guideMeta[g.key] });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = guideByKey(keyOf(device));
  if (!g) notFound();
  const path = `/setup/iptv-${g.key}/`;
  const crumbs = [{ label: 'Home', href: '/' }, { label: 'Setup guides', href: '/setup/' }, { label: g.device, href: path }];
  const data = graph(
    organization(),
    website(),
    webpage({ path, ...guideMeta[g.key], updated: g.updated }),
    breadcrumb(crumbs),
    howTo({
      name: g.h1,
      description: plain(g.lead),
      image: `${site.url}/img/${g.imgs[0]}.webp`,
      steps: g.steps.map((s) => ({ title: s.title, plain: plain(s.body) })),
    }),
    {
      '@type': 'Article',
      '@id': `${site.url}${path}#article`,
      headline: g.h1,
      description: guideMeta[g.key].description,
      datePublished: g.published,
      dateModified: g.updated,
      image: `${site.url}/img/${g.imgs[0]}.webp`,
      mainEntityOfPage: { '@id': `${site.url}${path}#webpage` },
      author: { '@type': 'Organization', name: 'Primo IPTV support team', url: `${site.url}/about/` },
      publisher: { '@id': `${site.url}/#organization` },
      inLanguage: 'en-US',
    },
  );
  const total = g.steps.reduce((n, s) => n + (s.min || 0), 0);
  return (
    <>
      <JsonLd data={data} />
      <PageHead crumbs={crumbs} h1={g.h1} lead={g.lead} updated={{ iso: g.updated, label: 'December 22, 2026' }} />
      <Section narrow>
        <Fig name={g.imgs[0]} />
        <h2>{g.hNeed}</h2>
        <Checklist items={g.need} />
        <p className="pmo-timebox"><strong>Time budget:</strong> about {total} minutes of your own time, counted step by step below.</p>
        <Fig name={g.imgs[1]} />
      </Section>
      <Section alt narrow>
        <h2>{g.hSteps}</h2>
        <Steps items={g.steps} minutes />
        <Fig name={g.imgs[2]} />
      </Section>
      <Section narrow>
        <h2>If a step fails</h2>
        <p>Match the step you are on to a row. Each row pairs what you see with the change that clears it most often.</p>
        <Table head={['Step', 'What you see', 'What to do']} rows={g.fails} caption={`Fixes for ${g.device}`} />
        <h2>Where to go next</h2>
        <p>{rich(g.related)}</p>
      </Section>
      <CtaBand
        title={g.ctaTitle}
        text={`Send us the model and the step you reached in your IPTV ${LABEL[g.key]} setup. We answer on WhatsApp around the clock.`}
        waText={`Hello Primo IPTV, I need help with setup on ${g.device}. I am at step: `}
        waLabel="Get setup help"
        href="/setup/"
        hrefLabel="all setup guides"
      />
    </>
  );
}
