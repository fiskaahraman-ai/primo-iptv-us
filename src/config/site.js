// Central site facts. Only confirmed facts live here (playbook section 4).
export const site = {
  name: 'Primo IPTV',
  url: 'https://www.primo-iptv.us',
  domain: 'primo-iptv.us',
  alternateNames: ['PrimoIPTV', 'Primo TV', 'PrimoTV', 'primo-iptv.us'],
  tagline: 'Your first IPTV night, planned minute by minute',
  whatsapp: '212753936672', // used only inside wa.me links, never shown as text
  published: '2026-12-22',
  updated: '2026-12-22',
  facts: { channels: '40,000+', vod: '200,000+', uptime: '99.9%', refundDays: 5, lowestMonthly: '$5.75' },
};

export const waLink = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const wa = {
  trial: 'Hello Primo IPTV, I would like a free trial. My device is: ; I watch on this many screens: ',
  help: 'Hello Primo IPTV, I need help with my subscription. The problem is: ',
  general: 'Hello Primo IPTV, I have a question before I order: ',
  reseller: 'Hello Primo IPTV, I would like to know more about the reseller credit packs: ',
};

export const nav = {
  main: [
    { href: '/pricing/', label: 'Plans' },
    { href: '/channels/', label: 'Channels' },
    { href: '/setup/', label: 'Setup guides' },
    { href: '/devices/', label: 'Devices' },
    { href: '/free-trial/', label: 'Free trial' },
    { href: '/support/', label: 'Support' },
  ],
  more: [
    { href: '/features/', label: 'Features' },
    { href: '/4k-iptv-subscription/', label: '4K IPTV' },
    { href: '/live-sports-iptv/', label: 'Live sports' },
    { href: '/reseller/', label: 'Reseller' },
    { href: '/faq/', label: 'FAQ' },
    { href: '/blog/', label: 'Blog' },
    { href: '/about/', label: 'About' },
    { href: '/contact/', label: 'Contact' },
  ],
  learn: [
    { href: '/iptv-vs-cable/', label: 'IPTV vs cable' },
    { href: '/iptv-buffering-fix/', label: 'Buffering fix' },
    { href: '/iptv-epg-guide/', label: 'EPG guide' },
    { href: '/iptv-player-apps/', label: 'Player apps' },
    { href: '/xtream-codes-vs-m3u/', label: 'Xtream or M3U' },
  ],
  policies: [
    { href: '/terms/', label: 'Terms of service' },
    { href: '/privacy/', label: 'Privacy policy' },
    { href: '/refund/', label: 'Refund policy' },
    { href: '/dmca/', label: 'DMCA' },
  ],
};
