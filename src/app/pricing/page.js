import PricingCards from '@/components/PricingCards';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, SectionHead, CtaBand } from '@/components/Shell';
import { Faq } from '@/components/Blocks';
import { Fig } from '@/components/Img';
import { meta } from '@/data/meta';
import { buildMetadata, organization, website, webpage, breadcrumb, product, faqPage, graph } from '@/lib/seo';
import { activePlans, screenOptions, fmt, perMonth, planName } from '@/config/pricing';
import { rich, plain } from '@/lib/rich';

export const metadata = buildMetadata(meta.pricing);

const crumbs = [{ label: 'Home', href: '/' }, { label: 'Plans', href: '/pricing/' }];

const allPrices = activePlans.map((p) => [planName(p.months), ...screenOptions.map((s) => `${fmt(p.prices[s])} (${perMonth(p.prices[s], p.months)} a month)`)]);

const faq = [
  { q: 'Which plan should a first-time buyer pick?', a: 'Start with 3 months on the number of screens you use in the same evening. If the trial and the first weeks go well, the 12-month plan costs less per month. The [IPTV first week checklist guide](/blog/iptv-first-week-checklist/) shows what to test while the 5-day refund window is open.' },
  { q: 'Is the price per device or per screen?', a: 'Per screen that plays at the same time. A phone and a TV that never play together count as one screen. Read [how to choose an IPTV subscription, a guide](/blog/choose-iptv-subscription/) to count them.' },
  { q: 'What does the 10% off for two screens mean?', a: 'Two screens are billed at double the one-screen price, less 10%. On the 3-month plan that works out to $63, not $70.' },
];

export default function PricingPage() {
  const data = graph(
    organization(),
    website(),
    webpage({ path: '/pricing/', title: meta.pricing.title, description: meta.pricing.description, updated: meta.pricing.updated }),
    breadcrumb(crumbs),
    product(),
    faqPage(faq.map((f) => ({ q: f.q, a: plain(f.a) }))),
  );
  return (
    <>
      <JsonLd data={data} />
      <PageHead
        crumbs={crumbs}
        h1="IPTV subscription plans: start with 3 months, stay for 12"
        lead="Every one of these IPTV subscription plans carries the same lineup: 40,000+ live channels and 200,000+ movies and series, with 4K where a stream offers it. Choose 3, 6 or 12 months and then the screens that play together. You can start at $35 for 3 months on one screen, and the lowest monthly cost is $5.75 on the 12-month plan. Prices are in US dollars."
      />
      <Section>
        <SectionHead title="Pick the length, then the screens" intro="Move the screen switch over the plan cards and every price follows. Two screens cost twice one screen with 10% off; three screens cost three times one screen." />
        <PricingCards idPrefix="plans" />
        <Fig name="pricing-screens-rule" caption="One screen is one device playing at the same moment." />
      </Section>
      <Section alt>
        <div className="pmo-prose pmo-narrow">
          <h2>IPTV subscription plans with every price written out</h2>
          <p>The nine totals of the IPTV subscription plans, each with its price per month, listed by length so you can compare screen counts.</p>
          <div className="pmo-cards pmo-cards--3">
            {allPrices.map((r) => (
              <article className="pmo-card" key={r[0]}>
                <h3>IPTV plan for {r[0]}</h3>
                <ul className="pmo-list">
                  {screenOptions.map((s, i) => (
                    <li key={s}>{s} {s === 1 ? "screen" : "screens"}: {r[i + 1]}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <Fig name="pricing-plan-ladder" caption="The same prices drawn as a ladder: the longer the plan, the lower the month." />
          <h2>Before you pay</h2>
          <ul className="pmo-list">
            <li>{rich('Not sure about your device? Check the [list of IPTV supported devices](/devices/) and open its setup guide.')}</li>
            <li>{rich('Want to see it first? [Ask for the free trial](/free-trial/) and run the 8-point test.')}</li>
            <li>{rich('Comparing with a cable bill? The [IPTV vs cable worksheet](/iptv-vs-cable/) uses your own numbers.')}</li>
            <li>{rich('Unsure how many screens you need? Read [how to choose an IPTV subscription in nine checks](/blog/choose-iptv-subscription/).')}</li>
            <li>{rich('A fault in the first days? The [5-day refund window](/refund/) applies when a technical fault is not fixed.')}</li>
          </ul>
          <h2>Questions about the IPTV subscription plans</h2>
          <Faq items={faq} open />
          <p>{rich('Selling to your own clients? See the [IPTV reseller panel page](/reseller/). Back to [Primo IPTV](/).')}</p>
        </div>
      </Section>
      <CtaBand
        title="Ready to order your first plan?"
        text="Press Get started on one of the IPTV subscription plans and the order message is written for you. Support replies at any hour."
        waText="Hello Primo IPTV, I have a question about the plans: "
        waLabel="Ask before you order"
        href="/free-trial/"
        hrefLabel="try the trial first"
      />
    </>
  );
}
