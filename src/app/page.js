import Link from '@/components/Link';
import Img from '@/components/Img';
import { Fig } from '@/components/Img';
import PricingCards from '@/components/PricingCards';
import Planner from '@/components/Planner';
import HeroVideo from '@/components/HeroVideo';
import JsonLd from '@/components/JsonLd';
import { Section, SectionHead, CtaBand } from '@/components/Shell';
import { Cards, Faq, Steps, Table } from '@/components/Blocks';
import { IconCheck } from '@/components/Icons';
import { meta } from '@/data/meta';
import { posts } from '@/data/posts';
import { site, waLink, wa } from '@/config/site';
import { buildMetadata, organization, website, webpage, faqPage, graph } from '@/lib/seo';
import { plain, rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.home);

const faq = [
  { q: 'How much does a plan cost, and what is the lowest monthly price?', a: 'You can start at $35 for 3 months on one screen. The lowest monthly cost is $5.75, reached on the 12-month plan at $69. [All plans and screen counts](/pricing/) sit in one table.' },
  { q: 'Can I test it before I pay?', a: 'Yes, on request through WhatsApp. Tell us your device, receive a login and put it through the [8-point trial test](/free-trial/) at home.' },
  { q: 'Is it written PrimoIPTV, PrimoTV or with a space?', a: 'We write the name with a space. People also type PrimoIPTV, Primo TV and PrimoTV, and every one of them reaches this site, primo-iptv.us. Primo means first, which is also how we write our guides: first move, then next.' },
  { q: 'Are you connected to the Primo TV network?', a: 'Primo IPTV is an independent IPTV service and is not connected to the Primo TV television network. It has no connection with any TV network or channel that uses a similar name, and it does not carry that network\'s brand.' },
  { q: 'What if it stops working on my device?', a: 'Write to support on WhatsApp, day or night. A 5-day refund window applies when a technical fault stays. The [symptom table](/support/) covers the usual faults first.' },
];

const steps = [
  { title: 'Send the plan message', body: 'Pick 3, 6 or 12 months and one to three screens, then press Get started. The order message is already written for you.', min: 2 },
  { title: 'Receive your login', body: 'The login comes back in the chat: server URL, username and password for most players, an M3U link for VLC, or a portal address for a MAG box.', min: 3 },
  { title: 'Install a player on the TV', body: 'Use the store of your device and follow the [step-by-step IPTV setup guide](/setup/) with its menu names.', min: 6 },
  { title: 'Open channel one', body: 'Live channels appear before the films and series, and the TV guide follows. Open the group your household uses most.', min: 4 },
];

const devices = [
  ['Fire TV Stick', '15 min', '/setup/iptv-firestick/', 'Downloader, then a player app'],
  ['Android TV and Google TV', '10 min', '/setup/iptv-android-tv/', 'A player from Google Play'],
  ['Samsung TV', '15 min', '/setup/iptv-samsung-tv/', 'A player from the Apps panel'],
  ['LG TV', '15 min', '/setup/iptv-lg-tv/', 'A player from the LG Content Store'],
  ['Apple TV', '10 min', '/setup/iptv-apple-tv/', 'A player from the App Store'],
  ['MAG box', '10 min', '/setup/iptv-mag-box/', 'A portal URL tied to the MAC address'],
];

const kinds = [
  ['4K stream', 'A feed sent in 3840 x 2160 pixels. Needs a 4K TV and a stable line.', 'Look for 4K in the channel or title name'],
  ['Full HD stream', '1920 x 1080. Most live channels and most films.', 'Plays on any HD TV or phone'],
  ['HD or SD stream', 'Smaller feeds from some regional and older channels.', 'Plays everywhere; softer on a big TV'],
];

export default function Home() {
  const data = graph(
    organization(),
    website(),
    webpage({ path: '/', title: meta.home.title, description: meta.home.description, updated: meta.home.updated }),
    faqPage(faq.map((f) => ({ q: f.q, a: plain(f.a) }))),
  );
  return (
    <>
      <JsonLd data={data} />

      <section className="pmo-hero">
        <div className="pmo-wrap pmo-hero-grid">
          <div className="pmo-hero-copy">
            <p className="pmo-eyebrow">Plans from $35 for 3 months</p>
            <h1>Primo IPTV, set up for your first night on your own TV</h1>
            <p className="pmo-hero-lead">
              Primo IPTV is an IPTV subscription for US homes that starts with a plan, not a pile of apps: tell us your device, get a login, and see your first channel in about fifteen minutes.
              The lineup is 40,000+ live channels plus 200,000+ movies and series, in 4K where the stream allows, and the 12-month plan works out at $5.75 a month.
              See the <Link href="/channels/">live channels by group</Link> or the <a href="#planner">first-night planner</a>.
            </p>
            <div className="pmo-hero-actions">
              <a className="pmo-btn" href="#planner">Plan my first night</a>
              <a className="pmo-btn pmo-btn--line" href={waLink(wa.trial)} target="_blank" rel="noopener noreferrer">Try it free first</a>
            </div>
            <ul className="pmo-facts">
              <li>Up to 4K</li>
              <li>1, 2 or 3 screens</li>
              <li>Support 24/7</li>
            </ul>
          </div>
          <div className="pmo-panel">
            <Img name="primo-iptv-fireside-evening-hero" priority sizes="(max-width: 960px) 90vw, 460px" />
            <HeroVideo src="/media/fireside-evening-loop.mp4" />
            <p className="pmo-chip-cap"><strong>Tonight:</strong> choose a plan, install one app, open channel one.</p>
          </div>
        </div>
      </section>

      <Section alt id="planner">
        <SectionHead
          title="Plan your first night in two taps"
          intro="Choose the device you will start on and the screens that play together. The planner prices your first step and lists what the next fifteen minutes look like, step by step."
        />
        <Planner />
        <p className="pmo-after-cards">
          {rich('Not sure how to count screens? Read [how to choose an IPTV subscription in nine checks](/blog/choose-iptv-subscription/), or check the [IPTV supported devices by login](/devices/) first.')}
        </p>
      </Section>

      <Section>
        <SectionHead
          title="Plans from $35 for your first 3 months"
          intro="All plans carry one lineup. What changes is the length and the number of screens in use together. Prices are in US dollars."
        />
        <PricingCards idPrefix="home-plans" />
        <Fig name="first-step-price-card" caption="The first step in four lines, for a quick read after the cards." />
        <p className="pmo-plan-foot">
          {rich('Every plan has a 5-day refund window if a fault cannot be fixed, and [what every plan includes](/features/) lists the rest. Comparing sellers? The [IPTV subscription plans page](/pricing/) shows all nine prices in one table.')}
        </p>
      </Section>

      <Section alt>
        <SectionHead
          title="Pick the screen you will start on"
          intro="Each guide names the menus you will see and counts the minutes per step, so you know what the next quarter of an hour holds."
        />
        <div className="pmo-guide-grid">
          {devices.map(([name, time, href, how]) => (
            <Link key={href} href={href} className="pmo-guide-link">
              <strong>{name}</strong>
              <span>{how}. About {time}.</span>
            </Link>
          ))}
        </div>
        <Fig name="primo-iptv-device-lineup" caption="Ten supported devices, from a Fire TV Stick to a Mac, each with its own guide." />
        <p className="pmo-after-cards">
          {rich('Phones, a Windows PC and a Mac are covered too. The [IPTV setup guide for ten devices](/setup/) lists all ten, and [the IPTV player apps compared](/iptv-player-apps/) shows what to look for in a store listing.')}
        </p>
      </Section>

      <Section>
        <SectionHead
          title="What is on the 40,000+ channels"
          intro="Live channels sit in six groups inside the player, and 200,000+ movies and series wait on demand. The channel page explains where each group starts."
        />
        <Cards
          cols={3}
          items={[
            { icon: 'ball', title: 'Sports on match days', body: 'Live games from North America and Europe, in Full HD and in 4K where a stream offers it. Test one on a real match with the [live sports IPTV match-night checks](/live-sports-iptv/).' },
            { icon: 'film', title: 'Movies and series', body: 'Film channels all day plus an on-demand library you can start at any time.' },
            { icon: 'kids', title: 'Kids channels in one list', body: 'One group holds the children\'s channels, so a child can be sent straight to it.' },
            { icon: 'news', title: 'News for morning and evening', body: 'Local and world news for breakfast and for the evening bulletin.' },
            { icon: 'globe', title: 'International channels', body: 'Channels in several languages for households that switch between them.' },
            { icon: 'tv', title: 'TV guide', body: 'A programme grid for live channels. If it looks blank, the [IPTV EPG guide steps](/iptv-epg-guide/) fix it.' },
          ]}
        />
        <Fig name="lineup-numbers-at-a-glance" caption="The four numbers we state about the lineup, and nothing beyond them." />
        <p className="pmo-after-cards">
          {rich('The [IPTV channel list by group](/channels/) shows how to find each one, and [IPTV vs cable costs](/iptv-vs-cable/) sets the cost next to a cable bill.')}
        </p>
      </Section>

      <Section alt>
        <SectionHead
          title="What the first 15 minutes look like"
          intro="It is a quiet evening. You have the remote, one device and this page. Here is the order that works."
        />
        <Steps items={steps} minutes />
        <Fig name="primo-iptv-first-night-planner" caption="The first night: order, login, install, then the first live channel on the big screen." />
        <p className="pmo-after-cards">
          {rich('When something stalls, the [IPTV buffering fix tests](/iptv-buffering-fix/) has three tests, and the [IPTV first week checklist, day by day](/blog/iptv-first-week-checklist/) shows what to try while the refund window is open.')}
        </p>
      </Section>

      <Section>
        <div className="pmo-split">
          <div>
            <h2>Primo TV 4K and Primo IPTV 4K: what the 4K label covers</h2>
            <p>
              {rich('Searches for Primo TV 4K usually come from someone with a new 4K screen. A 4K label is only true for the streams that are sent in 4K; the rest play at Full HD. The table shows the three kinds you will meet. The [4K IPTV subscription page](/4k-iptv-subscription/) adds the TV and speed checks.')}
            </p>
            <Table caption="Stream kinds and what each needs" head={['Kind', 'What it is', 'What to expect']} rows={kinds} />
          </div>
          <div>
            <h2>Why a first-time buyer starts here</h2>
            <ul className="pmo-checks">
              {[
                'One plan, one login, started on the screen you already own.',
                'Two login types, Xtream Codes and M3U, which fit nearly every player.',
                'Guides with menu names and minutes, not a generic page.',
                'A person on WhatsApp at any hour.',
                'A free trial on request and a 5-day refund window if a fault cannot be fixed.',
              ].map((t) => (<li key={t}><IconCheck width={20} height={20} /><span>{t}</span></li>))}
            </ul>
          </div>
        </div>
      </Section>

      <Section alt>
        <SectionHead title="Questions people ask before a first plan" />
        <Faq items={faq} open />
        <p className="pmo-after-cards">{rich('More answers are in the [IPTV FAQ for first-time buyers](/faq/).')}</p>
      </Section>

      <Section>
        <SectionHead title="Three guides for the first week" intro="Each one has a table or checklist you can use on your own line and TV." />
        <div className="pmo-cards pmo-cards--3">
          {posts.map((p) => (
            <article key={p.slug} className="pmo-card">
              <h3>{p.cardTitle}</h3>
              <p>{p.card}</p>
              <Link className="pmo-card-link" href={`/blog/${p.slug}/`}>{p.link}</Link>
            </article>
          ))}
        </div>
        <p className="pmo-after-cards">{rich('All of them are collected in the [IPTV guides for first-time buyers](/blog/).')}</p>
      </Section>

      <CtaBand
        title="Start your first night with Primo IPTV"
        text="Request a trial on WhatsApp, or learn [who answers the messages](/about/) at Primo and how the [IPTV reseller panel credit math](/reseller/) works. A fault? See [what to do when a stream stops](/support/)."
        waText={wa.trial}
        waLabel="Get my free trial"
      />
    </>
  );
}
