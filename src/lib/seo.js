import { site } from '@/config/site';
import { activePlans, screenOptions, planName } from '@/config/pricing';

export const slugOf = (path) => (path === '/' ? 'home' : path.replace(/^\/|\/$/g, '').replace(/\//g, '-'));

export function buildMetadata({ path, title, description, noindex }) {
  const url = site.url + path;
  const og = `${site.url}/og/primo-${slugOf(path)}.png`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: { type: 'website', siteName: site.name, title, description, url, locale: 'en_US', images: [{ url: og, width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: [og] },
  };
}

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

export const organization = () => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: site.name,
  alternateName: [...site.alternateNames],
  url: site.url + '/',
  logo: `${site.url}/icon.svg`,
  description: 'Primo IPTV sells IPTV subscriptions for US households, with guides for ten devices and a free trial on request.',
  areaServed: ['US', 'CA', 'Europe'],
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: site.url + '/',
  name: site.name,
  alternateName: site.alternateNames,
  publisher: { '@id': ORG_ID },
  inLanguage: 'en-US',
});

export const webpage = ({ path, title, description, updated }, type = 'WebPage') => ({
  '@type': type,
  '@id': `${site.url}${path}#webpage`,
  url: site.url + path,
  name: title,
  description,
  isPartOf: { '@id': SITE_ID },
  inLanguage: 'en-US',
  dateModified: updated || site.updated,
});

export const breadcrumb = (crumbs) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: site.url + c.href })),
});

// Product with one Offer per plan and screen count. Every price is also printed on the pricing page (table).
export const product = () => ({
  '@type': 'Product',
  '@id': `${site.url}/#product`,
  name: 'Primo IPTV subscription',
  description: 'IPTV subscription for 3, 6 or 12 months on 1, 2 or 3 screens.',
  brand: { '@type': 'Brand', name: site.name },
  image: `${site.url}/img/primo-iptv-first-night-planner.webp`,
  offers: activePlans.flatMap((p) =>
    screenOptions.map((s) => ({
      '@type': 'Offer',
      name: `${planName(p.months)}, ${s} ${s === 1 ? 'screen' : 'screens'}`,
      price: String(p.prices[s]),
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: `${site.url}/pricing/`,
    })),
  ),
});

export const faqPage = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.plain || i.a } })),
});

export const howTo = ({ name, description, steps, image }) => ({
  '@type': 'HowTo',
  name,
  description,
  image,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.plain || s.body })),
});

export const itemList = (name, items) => ({
  '@type': 'ItemList',
  name,
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it })),
});

export const article = (post, path, imageUrl, type = 'BlogPosting') => ({
  '@type': type,
  '@id': `${site.url}${path}#article`,
  headline: post.h1,
  description: post.description,
  datePublished: post.published,
  dateModified: post.updated,
  mainEntityOfPage: { '@id': `${site.url}${path}#webpage` },
  author: { '@type': 'Organization', name: 'Primo IPTV support team', url: `${site.url}/about/` },
  publisher: { '@id': ORG_ID },
  image: imageUrl,
  inLanguage: 'en-US',
});

export const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) });
