// Content pages, part B: topic pages and legal pages.
const home = { label: 'Home', href: '/' };

export const pagesB = {
  'xtream-codes-vs-m3u': {
    meta: 'xtream',
    h1: 'Xtream Codes vs M3U: three fields against one long link',
    lead: 'Xtream Codes vs M3U is the first question after you receive a login. Xtream Codes is a login in three parts: server URL, username, password. Most players use it to fill the guide and the on-demand tabs. M3U is one long link that holds a playlist. Most players take either; the table says which to choose.',
    dated: true,
    crumbs: [home, { label: 'Xtream Codes vs M3U', href: '/xtream-codes-vs-m3u/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'Xtream Codes vs M3U, side by side' },
          { t: 'img', n: 'xtream-m3u-fields-compared', c: 'Three fields on one side, a single link on the other.' },
          { t: 'table', caption: 'What each login holds and where it fits', head: ['', 'Xtream Codes', 'M3U link'], rows: [
            ['What you type', 'Server URL, username, password', 'One link'],
            ['TV guide (EPG)', 'Loaded for you by most players', 'Often needs a separate guide address'],
            ['Movies and series sections', 'Shown as their own tabs', 'Usually mixed into one long list'],
            ['Best for', 'TV boxes, Fire TV, phones, Apple TV', 'VLC on a computer, some smart TVs'],
            ['Hardest part', 'Three fields typed without a typo', 'Pasting a very long link completely'],
          ] },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'Which one each device usually takes' },
          { t: 'img', n: 'xtream-where-each-goes', c: 'Where the three fields and the link are entered in a typical player.' },
          { t: 'p', x: 'Xtream Codes vs M3U is a choice per player, not per plan: the same plan gives you both logins, so you pick whichever your app handles best.' },
          { t: 'ul', items: [
            '[IPTV Firestick setup steps](/setup/iptv-firestick/), [IPTV Android TV setup guide](/setup/iptv-android-tv/) and [IPTV Apple TV setup steps](/setup/iptv-apple-tv/): choose Xtream Codes for the guide.',
            '[IPTV Samsung TV setup steps](/setup/iptv-samsung-tv/) and [IPTV LG TV setup steps](/setup/iptv-lg-tv/) players: often the M3U link, because typing three fields on a TV remote is slow.',
            '[IPTV Windows PC setup steps](/setup/iptv-windows-pc/) and [IPTV Mac setup steps](/setup/iptv-mac/): the M3U link in VLC is the quickest.',
            '[IPTV MAG box setup walkthrough](/setup/iptv-mag-box/): neither; a portal URL tied to the MAC address.',
          ] },
        ],
      },
      {
        blocks: [
          { t: 'h2', x: 'Typing it without errors' },
          { t: 'check', items: [
            'Copy the login from the chat instead of retyping it where you can.',
            'No space before or after any field.',
            'The server URL starts with http and keeps every slash and number.',
            'Capital letters in the password count.',
          ] },
          { t: 'p', x: 'Xtream Codes vs M3U also changes where a typo hides: three fields hide it in one box, one long link hides it at the end. If the player still says invalid, the [IPTV support symptom table](/support/) names the next check. The [player apps compared](/iptv-player-apps/) page shows which apps take which login.' },
        ],
      },
    ],
    cta: { title: 'Ask which login fits your player', text: 'Tell us the player and we send the matching login.', waText: 'Hello Primo IPTV, which login should I use for this player: ', waLabel: 'Ask about my login' },
  },

  '4k-iptv-subscription': {
    meta: 'fourK',
    h1: 'A 4K IPTV subscription: what you actually see in 4K',
    lead: 'A 4K IPTV subscription gives you 4K only where the source is sent in 4K; every other stream plays at Full HD or lower. That is true for every seller, so the useful question is not whether a plan says 4K but whether your TV, your cable and your line can show it. This page gives the checks, in order.',
    dated: true,
    crumbs: [home, { label: '4K IPTV', href: '/4k-iptv-subscription/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'Primo IPTV 4K: which streams are 4K' },
          { t: 'img', n: '4k-stream-ladder', c: 'Streams come in 4K, Full HD and HD; only the first needs a 4K TV.' },
          { t: 'p', x: 'People searching for Primo IPTV 4K usually want to know how many channels are in 4K. We state 4K and Full HD streams on every plan and make no count of 4K channels, because the number depends on the source and moves. The test is simple: open a title marked 4K on a 4K TV during the [IPTV free trial test](/free-trial/).' },
          { t: 'table', caption: 'What each stream kind needs', head: ['Kind', 'Needs', 'If it stutters'], rows: [
            ['4K', 'A 4K TV, a 4K-capable player and a steady line', 'Wired connection first; then the [buffering tests](/iptv-buffering-fix/)'],
            ['Full HD', 'Any HD screen', 'Check Wi-Fi at the TV'],
            ['HD or SD', 'Anything', 'Softness is the source, not your setup'],
          ] },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'Primo TV 4K: settings to check on the TV' },
          { t: 'img', n: '4k-line-and-tv-checks', c: 'Four places a 4K picture can be lost: port, cable, player and line.' },
          { t: 'p', x: 'Owners who search for Primo TV 4K are often on a new screen that is not yet set up for 4K. Check these in order.' },
          { t: 'ol', items: [
            'Use an HDMI port that supports 4K on the TV; on some sets one port is labelled 4K or HDR.',
            'Turn on the extended HDMI mode for that port: Samsung calls it Input Signal Plus, LG calls it HDMI Ultra HD Deep Colour. Menu names vary by model year.',
            'Use a high-speed HDMI cable; an old cable can cap the picture below 4K.',
            'In the player, choose the highest output resolution and, if offered, switch on automatic frame-rate matching.',
          ] },
        ],
      },
      {
        blocks: [
          { t: 'h2', x: 'Is your line ready for a 4K IPTV subscription?' },
          { t: 'p', x: 'Test your speed at the hour you watch, on the device you watch on. Speeds on broadband labels are wired measurements and Wi-Fi is typically slower, according to the FCC label glossary and an ISP label page, both checked December 22, 2026. The [IPTV internet speed requirements guide](/blog/iptv-internet-speed-requirements/) turns your result into a verdict, and the [plans](/pricing/) all include 4K streams.' },
        ],
      },
    ],
    cta: { title: 'Test a 4K IPTV subscription on your own TV', text: 'Ask for a trial of the 4K IPTV subscription, open a 4K title and run the four checks.', waText: 'Hello Primo IPTV, I would like a free trial to test 4K. My TV model is: ', waLabel: 'Get my free trial' },
  },

  'iptv-vs-cable': {
    meta: 'vsCable',
    h1: 'IPTV vs cable: a bill-by-bill cost check for a US home',
    lead: 'IPTV vs cable is a money question first, so this page gives you a worksheet instead of a made-up cable bill. Fill in your own lines, add them up for a year and set the total beside the price of a Primo IPTV plan: from $5.75 a month on the 12-month plan, one screen. What the two do differently comes after.',
    dated: true,
    crumbs: [home, { label: 'IPTV vs cable', href: '/iptv-vs-cable/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'IPTV vs cable: your own bill, line by line' },
          { t: 'img', n: 'cable-vs-iptv-worksheet-card', c: 'Fill in the left column from your bill; the right column is ours.' },
          { t: 'table', caption: 'Copy this into a note and fill in the first column', head: ['Line on your bill', 'Your monthly figure', 'Yearly (x 12)'], rows: [
            ['TV package', 'write it here', 'x 12'],
            ['Extra boxes or rental fees', 'write it here', 'x 12'],
            ['Sports or broadcast fees', 'write it here', 'x 12'],
            ['Premium channels you add', 'write it here', 'x 12'],
            ['Your total', 'add the lines', 'x 12'],
          ] },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'The IPTV side, in the same units' },
          { t: 'img', n: 'cable-iptv-yearly-bars', c: 'The three plan lengths as a cost per month, one screen.' },
          { t: 'table', caption: 'Primo IPTV on one screen', head: ['Plan', 'Total', 'Per month'], rows: [
            ['3 months', '$35', '$11.67'],
            ['6 months', '$49', '$8.17'],
            ['12 months', '$69', '$5.75'],
          ] },
          { t: 'p', x: 'For two screens, double the one-screen price and take off 10%; for three, triple it. The [plans page](/pricing/) shows all nine prices.' },
        ],
      },
      {
        blocks: [
          { t: 'h2', x: 'What changes besides the price' },
          { t: 'ul', items: [
            'No box rental: you use a device you already own, from the [list of IPTV supported devices](/devices/).',
            'No contract: plans run for 3, 6 or 12 months and do not renew by themselves.',
            'Your internet line becomes part of the picture, so read the [IPTV buffering fix tests](/iptv-buffering-fix/) before you cut anything.',
            'Local channels and live events depend on the source; test them in the [IPTV free trial page](/free-trial/) before you cancel cable.',
          ] },
        ],
      },
    ],
    cta: { title: 'Run the IPTV vs cable check with a trial', text: 'Keep your cable until the trial passes the eight checks.', waText: 'Hello Primo IPTV, I would like a free trial before I decide between IPTV and cable. My device is: ', waLabel: 'Get my free trial' },
  },

  'iptv-buffering-fix': {
    meta: 'buffering',
    h1: 'An IPTV buffering fix in three tests',
    lead: 'An IPTV buffering fix starts with finding the cause, not with changing the plan. Three tests take about 15 minutes and split the problem cleanly: wired against Wi-Fi, one device against all devices, and one channel against every channel. The result tells you whether to look at your router, your line or the source.',
    dated: true,
    crumbs: [home, { label: 'Buffering fix', href: '/iptv-buffering-fix/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'The three tests of an IPTV buffering fix' },
          { t: 'img', n: 'buffering-three-tests', c: 'Three yes-or-no tests that point to the router, the line or the source.' },
          { t: 'steps', minutes: true, items: [
            { title: 'Wired against Wi-Fi', min: 5, body: 'Connect the TV or box by cable and play the same channel for five minutes. If the cable is smooth and Wi-Fi is not, the fault is Wi-Fi.' },
            { title: 'One device against all', min: 5, body: 'Pause every other device on the network, then play. If it clears up, the household load is the cause.' },
            { title: 'One channel against all', min: 5, body: 'Open channels from three groups. If only one channel stalls, report that channel with the time; the source of that channel is the cause.' },
          ] },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'Read the result' },
          { t: 'img', n: 'buffering-wired-vs-wifi', c: 'A cable keeps the stream steady where Wi-Fi drops it.' },
          { t: 'table', caption: 'Test result and the next move', head: ['Result', 'Cause', 'Do this'], rows: [
            ['Cable smooth, Wi-Fi not', 'Wi-Fi range or interference', 'Move the router, use 5 GHz, or run a cable'],
            ['Smooth when others pause', 'Too many devices at once', 'Check the [IPTV internet speed requirements](/blog/iptv-internet-speed-requirements/)'],
            ['Only one channel stalls', 'That channel\'s source', 'Message us the channel and the time'],
            ['Everything stalls on a cable', 'The line or a throttled hour', 'Test the speed at that hour; call your provider'],
          ] },
        ],
      },
      {
        blocks: [
          { t: 'h2', x: 'Still stuck after the three tests?' },
          { t: 'p', x: 'Send us the results of the three tests with the device, the player and the time. The [IPTV support fix table](/support/) lists the details we need. Then follow the [IPTV first week checklist, day by day](/blog/iptv-first-week-checklist/); a technical fault that stays unresolved falls under the 5-day [refund policy](/refund/).' },
        ],
      },
    ],
    cta: { title: 'Send us the results of your IPTV buffering fix tests', text: 'Tell us which test of the IPTV buffering fix changed the picture.', waText: 'Hello Primo IPTV, I ran the buffering tests. Results: wired: ; others paused: ; one channel: ', waLabel: 'Send my results' },
  },

  'iptv-epg-guide': {
    meta: 'epg',
    h1: 'The IPTV EPG guide: fix a blank or shifted TV guide',
    lead: 'The IPTV EPG guide is the programme grid that lists what is on each live channel. When it is blank or off by a few hours, the cause is almost always one of four settings: the first download is still running, the refresh did not start, the time zone is wrong or the player points at the wrong guide address. This page checks them in order.',
    dated: true,
    crumbs: [home, { label: 'EPG guide', href: '/iptv-epg-guide/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'How the IPTV EPG guide loads' },
          { t: 'img', n: 'epg-guide-grid-example', c: 'A working guide: channels down the left, times across the top.' },
          { t: 'p', x: 'The player downloads the guide data after it loads your channels. On the first start that can take several minutes. A guide never loads for channels that have no guide data at all; a few channels in any list show none.' },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'The four checks, in order' },
          { t: 'img', n: 'epg-refresh-path', c: 'The path to the refresh option in most players.' },
          { t: 'steps', minutes: true, items: [
            { title: 'Wait and refresh', min: 5, body: 'Give the first download five minutes. Then open the player settings, find EPG or Guide, and choose refresh.' },
            { title: 'Check the time zone', min: 2, body: 'If programmes are shifted by whole hours, set the time zone in the player and on the device to your own.' },
            { title: 'Check the guide address', min: 3, body: 'With an M3U link the guide address may be separate. Ask us for it; with Xtream Codes most players fill it in themselves.' },
            { title: 'Restart the player', min: 1, body: 'Close the app fully, open it and look at one channel tomorrow evening.' },
          ] },
        ],
      },
      {
        blocks: [
          { t: 'h2', x: 'Which logins load the guide on their own' },
          { t: 'p', x: 'Xtream Codes usually loads the guide by itself, which is one reason to prefer it; see [Xtream Codes vs M3U, side by side](/xtream-codes-vs-m3u/). If the guide still fails, send us the player name and a screenshot through the [IPTV support table](/support/), or open your device guide in the [IPTV setup guide for ten devices](/setup/).' },
        ],
      },
    ],
    cta: { title: 'Get your IPTV EPG guide loading', text: 'Send the player name and a screenshot of the empty IPTV EPG guide.', waText: 'Hello Primo IPTV, my TV guide is blank or wrong. The player is: ', waLabel: 'Fix my guide' },
  },

  'iptv-player-apps': {
    meta: 'players',
    h1: 'IPTV player apps compared: which one for which TV',
    lead: 'IPTV player apps do not carry channels; they show the channels from your login. So the right app is the one your device offers and that accepts your login type. The table compares what to look for in a store listing on each platform, and it never names an app as required, because the list of available apps changes.',
    dated: true,
    crumbs: [home, { label: 'Player apps', href: '/iptv-player-apps/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'What to read in a store listing' },
          { t: 'img', n: 'player-apps-compare-card', c: 'Five lines of a store listing tell you whether the app will work.' },
          { t: 'table', caption: 'Listing line and why it matters', head: ['Listing line', 'What to look for', 'Why'], rows: [
            ['Login types', 'Xtream Codes and M3U', 'Both work with your login'],
            ['Your device', 'Named in the compatibility list', 'An app for phones may not run on a TV'],
            ['Last update', 'A recent date', 'Old apps break with system updates'],
            ['Developer name', 'The same as on the app\'s own website', 'Several apps use near-identical names'],
            ['Price', 'Free, or a clear one-time or yearly cost', 'Some players charge for full features'],
          ] },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'Which IPTV player apps suit which device' },
          { t: 'img', n: 'store-listing-checklist', c: 'Where to look for the store on each device.' },
          { t: 'ul', items: [
            'Fire TV: the Amazon Appstore, or Downloader for a developer\'s own page; see the [IPTV Firestick setup guide](/setup/iptv-firestick/).',
            'Android TV and Android phones: Google Play.',
            'Apple TV, iPhone and iPad: the App Store.',
            'Samsung and LG: the TV\'s own store, which shows only what your model supports.',
            'Windows and Mac: VLC for an M3U link, or a desktop player for Xtream Codes.',
          ] },
          { t: 'p', x: 'A search for a Primo IPTV app finds nothing to download from us, and that is by design: you do not need one of ours. We do not state version numbers for third-party players, because they change faster than this page.' },
        ],
      },
      {
        blocks: [
          { t: 'h2', x: 'After you pick an IPTV player app' },
          { t: 'p', x: 'Enter the login as in your [IPTV setup guide hub](/setup/), and use [Xtream Codes vs M3U table](/xtream-codes-vs-m3u/) if you are unsure which to type. If the app asks for something we have not mentioned, [ask us](/contact/). Whichever of the IPTV player apps you choose, keep it updated from the store.' },
        ],
      },
    ],
    cta: { title: 'Choose an IPTV player app with us', text: 'Tell us your device and we say what to search for.', waText: 'Hello Primo IPTV, which player app should I look for on this device: ', waLabel: 'Ask which app' },
  },

  'live-sports-iptv': {
    meta: 'sports',
    h1: 'Live sports IPTV: test match night before you buy',
    lead: 'Live sports IPTV is the hardest thing to judge in a quiet hour, because the strain comes during the match. This page gives you a plan for a real match night: which channel groups to open, what to watch for in the first ten minutes, and how to use the free trial so the test happens at the busiest hour.',
    dated: true,
    crumbs: [home, { label: 'Live sports', href: '/live-sports-iptv/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'A match-night plan for live sports IPTV' },
          { t: 'img', n: 'match-night-checklist-card', c: 'Before kick-off, at kick-off and at half-time: three checkpoints.' },
          { t: 'table', caption: 'Three checkpoints on a real match', head: ['When', 'Do', 'A pass looks like'], rows: [
            ['30 minutes before', 'Open the channel, check sound and picture', 'Stable, no freeze'],
            ['At kick-off', 'Watch the first ten minutes with other devices on', 'No stall on a fast camera pan'],
            ['At half-time', 'Switch to a second channel and back', 'Both load within seconds'],
          ] },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'Where sport sits in the channel groups' },
          { t: 'img', n: 'sports-channel-groups-card', c: 'Sports channels sit in the sports group; the guide shows what is live.' },
          { t: 'p', x: 'Sports channels sit in the Sports group of the [IPTV channel list by group](/channels/), with live games from North America and Europe in Full HD, and in 4K when the source sends it. We do not publish a list of leagues or fixtures, because rights and schedules change; use the TV guide in your player to see what is on today, and fix a blank grid with the [IPTV EPG guide steps](/iptv-epg-guide/).' },
        ],
      },
      {
        blocks: [
          { t: 'h2', x: 'Make the IPTV free trial count on match night' },
          { t: 'p', x: 'Ask for the [IPTV free trial checks](/free-trial/) a day ahead, so the login is ready. Run it on the match, not on a quiet afternoon. If the picture stalls, run the three tests in the [IPTV buffering fix in 15 minutes](/iptv-buffering-fix/) before you judge the service, and use the [plans](/pricing/) only when the match night went well.' },
        ],
      },
    ],
    cta: { title: 'Test live sports IPTV on the next match', text: 'Ask for the trial a day before the game.', waText: 'Hello Primo IPTV, I would like a free trial for a match this week. My device is: ', waLabel: 'Get my free trial' },
  },

  terms: {
    meta: 'terms',
    h1: 'Primo IPTV terms of service',
    lead: 'These terms describe what a Primo IPTV subscription covers, how screens are counted, how payment and renewal work and what we expect from you. They are short on purpose. Ask us before you order if anything is unclear.',
    crumbs: [home, { label: 'Terms of service', href: '/terms/' }],
    sections: [{ narrow: true, blocks: [
      { t: 'h2', x: 'The service' },
      { t: 'p', x: 'A plan gives you access to the IPTV lineup described on the [features page](/features/) for 3, 6 or 12 months, on one to three screens playing at the same time. Channel lists change as sources change; we state totals, not fixed lists.' },
      { t: 'h2', x: 'Screens and fair use' },
      { t: 'p', x: 'The number of screens is the number of devices playing at once. A login is for your household; sharing it publicly or reselling it without a reseller agreement ends the service. The [IPTV reseller panel page](/reseller/) is the route for resale.' },
      { t: 'h2', x: 'Payment and renewal' },
      { t: 'p', x: 'Plans are paid in advance for the length you choose and do not renew by themselves. Prices are in US dollars as shown on the [plans page](/pricing/).' },
      { t: 'h2', x: 'Refunds, changes and contact' },
      { t: 'p', x: 'The [refund policy](/refund/) applies when a technical fault is not fixed. These terms can change, and each revision carries the date of its last review. Questions go through the [contact page](/contact/).' },
    ] }],
  },

  privacy: {
    meta: 'privacy',
    h1: 'Primo IPTV privacy policy',
    lead: 'This page says what we keep when you use this site and message us on WhatsApp, and why. We keep little, and we do not sell it.',
    crumbs: [home, { label: 'Privacy policy', href: '/privacy/' }],
    sections: [{ narrow: true, blocks: [
      { t: 'h2', x: 'What we keep' },
      { t: 'p', x: 'A message to us shows your WhatsApp number, the profile name you use there and the text you send. We keep the order details, your device and your login so we can support you.' },
      { t: 'h2', x: 'This website' },
      { t: 'p', x: 'The site itself sets no tracking cookies. The floating chat button opens WhatsApp, which has its own privacy rules. One small flag in your browser remembers that you closed the chat tip.' },
      { t: 'h2', x: 'How long and who sees it' },
      { t: 'p', x: 'We keep support chats while your plan is active and for a reasonable period after. Only the support team sees them. We do not sell or rent personal data.' },
      { t: 'h2', x: 'Your choices' },
      { t: 'p', x: 'Ask us on the [contact page](/contact/) to see or delete what we hold about you. For the rules of the service itself, read the [terms](/terms/).' },
    ] }],
  },

  refund: {
    meta: 'refund',
    h1: 'Primo IPTV refund policy: the 5-day window',
    lead: 'Every plan has a 5-day refund window for a fault that support cannot fix. This page says how to claim it and what the window does not cover, so you can use it without guessing.',
    crumbs: [home, { label: 'Refund policy', href: '/refund/' }],
    sections: [{ narrow: true, blocks: [
      { t: 'h2', x: 'What the 5 days cover' },
      { t: 'p', x: 'If a technical problem stops you watching and support cannot fix it within the first 5 days of the plan, you can ask for a refund. Support tries to fix it first; the [IPTV support symptom table](/support/) shows how to send the details.' },
      { t: 'h2', x: 'How to claim' },
      { t: 'ol', items: ['Message us within the 5 days, with the device, the player and what you see.', 'Follow the steps support gives, such as the [three buffering tests](/iptv-buffering-fix/).', 'If the fault stays, say so in the same chat and we process the refund.'] },
      { t: 'h2', x: 'What it does not cover' },
      { t: 'p', x: 'A change of mind after the window, a device the [list of IPTV supported devices](/devices/) does not name, or a problem caused by your own network that you chose not to test. Try the [IPTV free trial test](/free-trial/) first so there is little to refund.' },
    ] }],
  },

  dmca: {
    meta: 'dmca',
    h1: 'Primo IPTV DMCA and copyright notices',
    lead: 'This page is for rights holders who believe content reachable through our service infringes their copyright. It says what a notice must contain and what happens next.',
    crumbs: [home, { label: 'DMCA', href: '/dmca/' }],
    sections: [{ narrow: true, blocks: [
      { t: 'h2', x: 'What a notice must contain' },
      { t: 'ul', items: ['Your name and contact details.', 'What the work is and the exact place where it appears.', 'A statement that you hold the rights or act for the holder, and that the facts in the notice are correct.', 'A signature, typed or handwritten.'] },
      { t: 'h2', x: 'Where to send it' },
      { t: 'p', x: 'Use the [contact page](/contact/) to start the message. We review each notice and act on valid ones. Questions about the service itself are in the [terms](/terms/).' },
    ] }],
  },
};
