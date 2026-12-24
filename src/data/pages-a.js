// Content pages, part A. Blocks use the markup of src/lib/rich.jsx. Facts: only the confirmed ones (playbook section 4).
const home = { label: 'Home', href: '/' };

export const pagesA = {
  channels: {
    meta: 'channels',
    h1: 'The IPTV channel list, sorted into six groups',
    lead: 'This IPTV channel list explains how more than 40,000 live channels are sorted inside the player, so you can find sport, films, news, kids and international TV in a few taps. We describe the lineup by group rather than by channel name, since names come and go and a printed list ages fast. On demand there are 200,000+ movies and series, and a TV guide covers the live side.',
    dated: true,
    crumbs: [home, { label: 'Channels', href: '/channels/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'The IPTV channel list, group by group' },
          { t: 'p', x: 'Every channel sits in one group inside the player. The total spans many languages, so only part of it concerns your household. Browse by group and skip the rest.' },
          { t: 'img', n: 'channel-groups-map', c: 'The groups you see in the player, from sports to the TV guide.' },
          {
            t: 'cards', cols: 3, items: [
              { icon: 'ball', title: 'Sports on match days', body: 'Live games from North America and Europe, in Full HD and in 4K where a stream offers it. See the [live sports IPTV checks](/live-sports-iptv/) before a big game.' },
              { icon: 'film', title: 'Movies on demand', body: 'Film channels run all day. The on-demand library holds 200,000+ movies and series.' },
              { icon: 'kids', title: 'Kids channels in one list', body: 'One group holds the children\'s channels, so a child can be sent straight to it.' },
              { icon: 'news', title: 'News for morning and evening', body: 'Local and world news for breakfast and for the evening bulletin.' },
              { icon: 'globe', title: 'International channels', body: 'Channels in several languages for households that switch between them.' },
              { icon: 'tv', title: 'TV guide for live channels', body: 'A programme grid for live channels. If it is blank, see the [IPTV EPG guide steps](/iptv-epg-guide/).' },
            ],
          },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'How to find a channel in under a minute' },
          { t: 'img', n: 'channel-finder-steps', c: 'Group, search, favorite: three moves with the remote find any channel.' },
          {
            t: 'steps', minutes: true, items: [
              { title: 'Open the group first', min: 1, body: 'Open the live TV tab and choose a group. A group has far fewer entries than the whole list.' },
              { title: 'Search by name', min: 1, body: 'Use the search field inside the group. Type the first letters of the channel name, not the whole name.' },
              { title: 'Mark favorites', min: 2, body: 'Long-press or press the options button on a channel and add it to favorites. Your own short list loads first next time.' },
            ],
          },
          { t: 'note', x: 'Channel names and counts change as sources change. We state only the totals we can stand behind: 40,000+ live channels and 200,000+ on-demand titles, with 4K and Full HD streams where the source offers them.' },
        ],
      },
      {
        blocks: [
          { t: 'h2', x: 'What to check on your own screen' },
          { t: 'check', items: [
            'Open one channel from each group you care about and leave it on for five minutes.',
            'Open the TV guide and look at one programme tomorrow evening.',
            'Start one film from the on-demand library and skip forward to test seeking.',
            'Note the picture quality on a 4K channel against a Full HD one; the [4K IPTV subscription page](/4k-iptv-subscription/) explains the difference.',
          ] },
          { t: 'p', x: 'The easiest way to do all four is the free trial: [ask for a login](wa:trial) and follow the [IPTV free trial test](/free-trial/). The [plans](/pricing/) start at $35 for 3 months, and every one carries the same [IPTV features on every plan](/features/).' },
        ],
      },
    ],
    cta: { title: 'Browse the IPTV channel list on your own TV', text: 'Ask for a free trial, then open each group of the IPTV channel list. For the cost, see [IPTV vs cable, line by line](/iptv-vs-cable/).', waText: 'Hello Primo IPTV, I would like a free trial to browse the channel groups. My device is: ', waLabel: 'Get my free trial' },
  },

  features: {
    meta: 'features',
    h1: 'IPTV features that come with every plan',
    lead: 'Every plan carries the same IPTV features, so you pick a length and a screen count, not a feature tier. That means 40,000+ live channels, 200,000+ movies and series on demand, 4K and Full HD streams, a TV guide and two login types. The table says what each one does for you, in plain words.',
    dated: true,
    crumbs: [home, { label: 'Features', href: '/features/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'What each IPTV feature does for you' },
          { t: 'table', caption: 'Included in every plan', head: ['Feature', 'What it means for you', 'Where to read more'], rows: [
            ['40,000+ live channels', 'Sport, news, kids, films and international TV in six groups', '[the complete IPTV channel list](/channels/)'],
            ['200,000+ on-demand titles', 'Start a film or a series episode at any hour', '[IPTV channel list explained](/channels/)'],
            ['4K and Full HD streams', 'The sharpest picture the source sends, on a screen that can show it', '[4K stream checks](/4k-iptv-subscription/)'],
            ['TV guide (EPG)', 'A programme grid for live channels', '[IPTV EPG guide fixes](/iptv-epg-guide/)'],
            ['Xtream Codes and M3U logins', 'Works in almost any player app', '[Which login to use](/xtream-codes-vs-m3u/)'],
            ['99.9% server uptime', 'The source side is rarely the reason a stream stops', '[Find the real cause](/iptv-buffering-fix/)'],
            ['24/7 WhatsApp support', 'A person answers at any hour', '[IPTV support symptom table](/support/)'],
            ['Free trial on request', 'Test on your own TV before paying', '[The 8-point test](/free-trial/)'],
            ['5-day refund window', 'For a fault that support cannot fix', '[Refund policy](/refund/)'],
          ] },
          { t: 'img', n: 'features-overview-card', c: 'The nine features of every plan on one card.' },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'What is not a feature, and why we say so' },
          { t: 'p', x: 'A feature list is only useful if it leaves things out. We do not list a player app, because you choose one that fits your TV; the [IPTV player apps compared](/iptv-player-apps/) helps with that. We do not promise a stream will never stop, because your own network is part of every stream. We do show the test that tells you which side a problem is on.' },
          { t: 'img', n: 'features-quality-ladder', c: 'From Full HD to 4K: what the line and the TV must handle at each step.' },
          { t: 'ul', items: [
            'Screens are counted by the number that play at the same time, one to three per plan.',
            'No add-ons: the lineup does not change with the plan length.',
            'No contract: plans run for 3, 6 or 12 months and do not renew by themselves, so you decide each time.',
          ] },
        ],
      },
      {
        blocks: [
          { t: 'h2', x: 'Where the IPTV features meet your day' },
          { t: 'p', x: 'Pick a device and the setup guide shows each feature in action: the [IPTV setup guide for ten devices](/setup/) has ten of them. When you are ready to compare prices, the [plan table](/pricing/) lists all nine.' },
        ],
      },
    ],
    cta: { title: 'See the IPTV features on your own screen', text: 'Ask for a trial and check each row of the table yourself.', waText: 'Hello Primo IPTV, I would like a free trial to check the features. My device is: ', waLabel: 'Get my free trial' },
  },

  devices: {
    meta: 'devices',
    h1: 'IPTV supported devices, and the login each one uses',
    lead: 'Most screens in a US home appear among the IPTV supported devices: Apple TV, Samsung and LG sets, Fire TV, Android TV, MAG boxes, phones, tablets and computers. For each one the table gives the login it takes and a link to its setup guide, so your own screen can be checked before payment.',
    dated: true,
    crumbs: [home, { label: 'Devices', href: '/devices/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'IPTV supported devices and the login each one uses' },
          { t: 'img', n: 'devices-login-types', c: 'Three login types cover every device in the table.' },
          { t: 'table', caption: 'Device, login type and guide', head: ['Device', 'Login you use', 'Guide'], rows: [
            ['Fire TV Stick, Cube and Fire OS TVs', 'Xtream Codes, typed into a player app', '[IPTV Firestick setup guide](/setup/iptv-firestick/)'],
            ['Android TV, Google TV, Nvidia Shield', 'Xtream Codes or an M3U link, typed into a player app', '[IPTV Android TV setup walkthrough](/setup/iptv-android-tv/)'],
            ['Samsung Smart TV (Tizen)', 'M3U link or Xtream, by app', '[IPTV Samsung TV setup guide](/setup/iptv-samsung-tv/)'],
            ['LG Smart TV (webOS)', 'M3U link or the player\'s upload page', '[IPTV LG TV setup guide](/setup/iptv-lg-tv/)'],
            ['Apple TV HD and 4K', 'Xtream Codes, typed into a player app', '[IPTV Apple TV setup guide](/setup/iptv-apple-tv/)'],
            ['MAG box', 'Portal URL tied to the MAC address', '[IPTV MAG box setup steps](/setup/iptv-mag-box/)'],
            ['iPhone and iPad', 'Xtream Codes or an M3U link, typed into a player app', '[IPTV iPhone setup walkthrough](/setup/iptv-iphone/)'],
            ['Android phone and tablet', 'Xtream Codes or an M3U link, typed into a player app', '[IPTV Android phone setup walkthrough](/setup/iptv-android-phone/)'],
            ['Windows PC', 'M3U link in VLC, or a desktop player', '[IPTV Windows PC setup guide](/setup/iptv-windows-pc/)'],
            ['Mac', 'M3U link in VLC, or a macOS player', '[IPTV Mac setup guide](/setup/iptv-mac/)'],
          ] },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'A note on the newest Fire TV stick' },
          { t: 'p', x: 'The Fire TV Stick 4K Select, released in 2025, runs Amazon\'s Vega OS instead of Fire OS. It installs apps only from the Amazon Appstore and does not support Downloader or sideloading, according to AFTVnews reporting checked on December 22, 2026. Amazon has said future Fire TV sticks will follow. If you own one, plan to play on another device or check the Appstore for a player first.' },
          { t: 'img', n: 'devices-compatibility-chart', c: 'Fire OS sticks sideload; the Vega OS stick installs from the Appstore only.' },
        ],
      },
      {
        blocks: [
          { t: 'h2', x: 'How to count devices against screens' },
          { t: 'p', x: 'A plan counts the screens that play at the same time, not the devices that have the app. A phone and a TV that never play together are one screen. The guide on [how to choose an IPTV subscription in nine checks](/blog/choose-iptv-subscription/) works through three homes, and the [plans](/pricing/) show the price for one, two and three screens. The [IPTV features included in each plan](/features/) are the same on every device.' },
        ],
      },
    ],
    cta: { title: 'Check IPTV supported devices with us', text: 'Send us the model of your TV or box and we tell you which guide to follow.', waText: 'Hello Primo IPTV, I would like to check my device before I order. The model is: ', waLabel: 'Check my device' },
  },

  setup: {
    meta: 'setup',
    h1: 'The IPTV setup guide for ten devices, from order to first channel',
    lead: 'This IPTV setup guide puts the whole first night in order: send the plan message, receive your login, install a player, enter the login, open channel one. Ten device guides follow, each with real menu names, minutes per step and a fix table. Pick the device you will start on.',
    dated: true,
    crumbs: [home, { label: 'Setup guides', href: '/setup/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'Pick your device in the IPTV setup guide' },
          { t: 'img', n: 'setup-ten-devices-grid', c: 'Ten devices, ten guides, one login type per device.' },
          { t: 'table', caption: 'Time you should plan for each device', head: ['Device', 'Plan on', 'First step'], rows: [
            ['[IPTV Firestick setup walkthrough](/setup/iptv-firestick/)', '15 minutes', 'Add Downloader'],
            ['[IPTV Android TV setup steps](/setup/iptv-android-tv/)', '10 minutes', 'Open Google Play'],
            ['[IPTV Samsung TV setup walkthrough](/setup/iptv-samsung-tv/)', '15 minutes', 'Open the Apps panel'],
            ['[IPTV LG TV setup walkthrough](/setup/iptv-lg-tv/)', '15 minutes', 'Open the LG Content Store'],
            ['[IPTV Apple TV setup walkthrough](/setup/iptv-apple-tv/)', '10 minutes', 'Search the App Store'],
            ['[IPTV MAG box setup guide](/setup/iptv-mag-box/)', '10 minutes', 'Read the MAC address'],
            ['[IPTV iPhone setup steps](/setup/iptv-iphone/)', '10 minutes', 'Search the App Store'],
            ['[IPTV Android phone setup steps](/setup/iptv-android-phone/)', '10 minutes', 'Open Google Play'],
            ['[IPTV Windows PC setup walkthrough](/setup/iptv-windows-pc/)', '5 minutes', 'Install VLC'],
            ['[IPTV Mac setup walkthrough](/setup/iptv-mac/)', '5 minutes', 'Install VLC'],
          ] },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'The same five moves on every device' },
          { t: 'img', n: 'setup-time-per-device', c: 'Time per device: a stick takes longest, a computer the least.' },
          { t: 'steps', items: [
            { title: 'Order a plan', body: 'Press Get started on a [plan](/pricing/) or ask for the trial. The message is written for you.' },
            { title: 'Receive the login', body: 'We reply with the login that matches your device: Xtream details, an M3U link or a portal URL.' },
            { title: 'Install a player', body: 'Use the store of the device. The [player apps compared](/iptv-player-apps/) says what to read in a listing.' },
            { title: 'Enter the login', body: 'Type it carefully; [Xtream Codes vs M3U table](/xtream-codes-vs-m3u/) explains the fields.' },
            { title: 'Check three things', body: 'A live channel, the TV guide and one film. If one fails, the fix table in your device guide covers it.' },
          ] },
          { t: 'p', x: 'Searching for a Primo IPTV login does not need a separate app: any player that accepts Xtream Codes or an M3U link works, so you choose the one that suits your TV.' },
        ],
      },
      {
        blocks: [
          { t: 'h2', x: 'When the setup guide does not match your screen' },
          { t: 'p', x: 'Models differ and menus move between software versions, so any IPTV setup guide can lag behind a new model. If a menu name is missing, send us the model and a photo of the screen. The [IPTV support fix table](/support/) lists what to include, and the [IPTV supported devices, checked](/devices/) page shows which devices work.' },
        ],
      },
    ],
    cta: { title: 'Start your IPTV setup guide with a login', text: 'Ask for a free trial login and open the guide for your device.', waText: 'Hello Primo IPTV, I would like a login to start the setup. My device is: ', waLabel: 'Get my login' },
  },

  'free-trial': {
    meta: 'freeTrial',
    h1: 'Eight checks for your IPTV free trial, run on your own TV',
    lead: 'An IPTV free trial is only useful if you know what to test. Primo IPTV gives a free trial on request through WhatsApp: send your device and the number of screens, receive a login, then run the eight checks below on your own TV and your own line. The trial is meant for that decision, nothing else.',
    dated: true,
    crumbs: [home, { label: 'Free trial', href: '/free-trial/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'The 8-point test to run during an IPTV free trial' },
          { t: 'img', n: 'trial-eight-point-test', c: 'The eight checks, in the order that wastes the least time.' },
          { t: 'table', caption: 'Check, how to run it and what a pass looks like', head: ['Check', 'How to run it', 'A pass looks like'], rows: [
            ['1. Login', 'Enter the details in your player', 'Channels appear within a minute or two'],
            ['2. Live channel', 'Leave a news channel on for ten minutes', 'No freeze, sound in step with picture'],
            ['3. Sport', 'Open a live sports channel at a busy hour', 'Smooth motion on a fast pan'],
            ['4. TV guide', 'Open the guide, look at tomorrow evening', 'Rows filled, times correct'],
            ['5. On demand', 'Start a film, skip forward twice', 'It resumes within a few seconds'],
            ['6. 4K', 'Open a 4K title on a 4K TV', 'Sharp picture, no stutter'],
            ['7. Busy hour', 'Repeat checks 2 and 3 between 7 and 10 pm', 'Same result as in the afternoon'],
            ['8. Support', 'Send one question and note the reply time', 'A person answers and helps'],
          ] },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'How to ask for the trial, in one message' },
          { t: 'img', n: 'trial-message-example', c: 'The message that gets a login back fastest: device and screens.' },
          { t: 'ol', items: [
            'Press the button below. WhatsApp opens with a message already written.',
            'Add your device model and how many screens play together at home.',
            'We reply with the login for that device. Then follow its [IPTV setup guide hub](/setup/).',
          ] },
          { t: 'p', x: 'Trial length and availability are given in the chat. It is not an unlimited free plan, and we do not ask for payment details to start it.' },
        ],
      },
      {
        blocks: [
          { t: 'h2', x: 'After the trial: pay, fix or walk away' },
          { t: 'p', x: 'If every check passes in the IPTV free trial, the first step is $35 for 3 months on one screen; the [plans](/pricing/) show 6 and 12 months too. If one fails, tell us which: the fix is often one setting, as in the [IPTV buffering fix in 15 minutes](/iptv-buffering-fix/). A paid plan also has a [5-day refund window](/refund/) for a fault that support cannot fix, and the [IPTV first week checklist for day one](/blog/iptv-first-week-checklist/) shows what to test inside it.' },
        ],
      },
    ],
    cta: { title: 'Ask for your IPTV free trial now', text: 'One message with your device is enough to start.', waText: 'Hello Primo IPTV, I would like the free trial. My device is: ; I watch on this many screens: ', waLabel: 'Get my free trial' },
  },

  reseller: {
    meta: 'reseller',
    h1: 'IPTV reseller panel: credit packs and the math behind them',
    lead: 'The IPTV reseller panel sells credit packs of 120 to 600 credits for $399 to $1,999. One credit covers one month for one client connection, so a pack is a stock of client-months you hand out as you sell. This page shows the math and the first-client flow before you commit.',
    dated: true,
    crumbs: [home, { label: 'Reseller', href: '/reseller/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'What the IPTV reseller panel credits buy' },
          { t: 'img', n: 'reseller-credit-math', c: 'One credit is one client for one month; a 12-month client uses 12.' },
          { t: 'table', caption: 'Examples of how credits are spent', head: ['Client buys', 'Screens', 'Credits used'], rows: [
            ['3 months', '1 connection', '3 credits'],
            ['6 months', '1 connection', '6 credits'],
            ['12 months', '1 connection', '12 credits'],
            ['12 months', '2 connections', '24 credits'],
          ] },
          { t: 'p', x: 'Ask us on WhatsApp for the exact price of each pack in the range; the range is $399 to $1,999 for 120 to 600 credits.' },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'Your first client, step by step' },
          { t: 'img', n: 'reseller-first-client-flow', c: 'From a client message to a working login in four moves.' },
          { t: 'steps', items: [
            { title: 'Buy a pack', body: 'Choose the size that matches the clients you already have waiting.' },
            { title: 'Create the client', body: 'Set the length and the connections, and send the login to the client.' },
            { title: 'Send the guide', body: 'Point the client to the right [IPTV setup guide by device](/setup/) for their device.' },
            { title: 'Check in once', body: 'Ask the client to run the [IPTV free trial checks](/free-trial/) on day one.' },
          ] },
        ],
      },
      {
        blocks: [
          { t: 'h2', x: 'Before you resell' },
          { t: 'ul', items: [
            'Know your costs: a client on the [plans page](/pricing/) pays $35 for 3 months on one screen, so your price must leave you a margin.',
            'You answer your clients first; our support answers you. The [IPTV support table](/support/) saves time on common faults.',
            'Follow the [terms](/terms/) and the [refund policy](/refund/) when you set your own.',
          ] },
        ],
      },
    ],
    cta: { title: 'Ask about the IPTV reseller panel', text: 'Tell us how many clients you have waiting and we suggest a pack size for your IPTV reseller panel.', waText: 'Hello Primo IPTV, I am interested in the reseller credit packs. I expect about this many clients: ', waLabel: 'Ask about credits' },
  },

  support: {
    meta: 'support',
    h1: 'IPTV support: check the symptom, then message us',
    lead: 'IPTV support answers on WhatsApp 24/7, and most faults take one check to find. Match what you see to the symptom table first, try the fix, and if it does not help, send us the details listed below. That order gets you a real answer in the fewest messages.',
    dated: true,
    crumbs: [home, { label: 'Support', href: '/support/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'Symptom, likely cause and what to do' },
          { t: 'img', n: 'support-symptom-flow', c: 'Start from what you see on screen, not from what you think is wrong.' },
          { t: 'table', caption: 'The six most common IPTV faults', head: ['What you see', 'Likely cause', 'What to do first'], rows: [
            ['Black screen after login', 'Wrong login type or a blocked URL', 'Retype the server URL by hand; check [Xtream Codes vs M3U logins](/xtream-codes-vs-m3u/)'],
            ['Invalid credentials', 'A typo, a space or capital letters', 'Retype username and password; no space at the end'],
            ['Empty channel list', 'The playlist did not refresh', 'Refresh the playlist in the player settings, then restart it'],
            ['Freezes in the evening', 'Wi-Fi or the line, not the source', 'Run the three tests in the [IPTV buffering fix steps](/iptv-buffering-fix/)'],
            ['Guide is blank or shifted', 'EPG not loaded or wrong time zone', 'Follow the [IPTV EPG guide for a blank grid](/iptv-epg-guide/)'],
            ['App closes at start', 'Cache or battery limits', 'Clear cache and data; remove battery limits for the app'],
          ] },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'What to put in your first message' },
          { t: 'img', n: 'support-first-message-card', c: 'Five details in your first message let us answer in one reply.' },
          { t: 'check', items: [
            'Your device and its model.',
            'The player app you use.',
            'What you see, in words or as a screenshot.',
            'The time it started and the channel, if it is one channel.',
            'Whether it is Wi-Fi or a cable.',
          ] },
          { t: 'p', x: 'Never send your password in a public place. In the chat, send the username only; we will not ask for the password.' },
        ],
      },
      {
        blocks: [
          { t: 'h2', x: 'When IPTV support cannot fix it' },
          { t: 'p', x: 'A technical problem that stays unresolved falls under the 5-day refund window; the [refund policy](/refund/) explains how to claim it. For device-specific steps go back to the [step-by-step IPTV setup guide](/setup/), and for questions before you buy, read the [IPTV FAQ for first-time buyers](/faq/).' },
        ],
      },
    ],
    cta: { title: 'Message IPTV support with the details above', text: 'We answer at any hour. Start with your device and what you see.', waText: 'Hello Primo IPTV, I need help. My device is: ; what I see on screen is: ', waLabel: 'Message support' },
  },

  faq: {
    meta: 'faq',
    h1: 'IPTV FAQ for first-time buyers, in plain answers',
    lead: 'This IPTV FAQ answers what first-time buyers ask before a first plan: how the trial works, what a screen is, which devices play, what the refund covers and how the logins differ. Short answers come first, with a link when a longer page exists.',
    dated: true,
    crumbs: [home, { label: 'FAQ', href: '/faq/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'The IPTV FAQ on buying and trying' },
          { t: 'faq', items: [
            { q: 'How do I try Primo IPTV before paying?', a: 'Ask for the free trial on WhatsApp with your device and screens. Then follow the [8-point trial test](/free-trial/).' },
            { q: 'What does a screen mean?', a: 'A screen is one device playing at the same moment. Plans cover one, two or three. The guide on [how to choose an IPTV subscription in nine checks](/blog/choose-iptv-subscription/) counts three homes.' },
            { q: 'Which plan should I start with?', a: 'The 3-month plan at $35 for one screen is the low-risk first step. The [plans](/pricing/) show 6 and 12 months too.' },
            { q: 'Does a plan renew by itself?', a: 'No. Plans run for 3, 6 or 12 months and you decide whether to buy again.' },
          ] },
          { t: 'img', n: 'faq-three-answers-card', c: 'The three answers asked most: trial, screens and refund.' },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'Devices and logins' },
          { t: 'faq', items: [
            { q: 'Which devices work?', a: 'Fire TV, Android TV, Samsung, LG, Apple TV, MAG, phones, tablets, Windows and Mac. See [IPTV supported devices by login](/devices/).' },
            { q: 'Do I need a special Primo IPTV app?', a: 'No. Any player that accepts Xtream Codes or an M3U link works. The [player apps compared](/iptv-player-apps/) shows how to choose.' },
            { q: 'What is the difference between Xtream Codes and M3U?', a: 'Xtream Codes is three fields that open the guide and on-demand sections in most players; M3U is one link. [Xtream Codes vs M3U explained](/xtream-codes-vs-m3u/) has the table.' },
            { q: 'Does the newest Fire TV stick work?', a: 'The Fire TV Stick 4K Select runs Vega OS and cannot use Downloader. Use another device on that TV, or check the Amazon Appstore for a player.' },
          ] },
        ],
      },
      {
        blocks: [
          { t: 'h2', x: 'The name, support and refund' },
          { t: 'faq', items: [
            { q: 'Is it Primo IPTV or Primo TV?', a: 'We write Primo IPTV. PrimoIPTV and PrimoTV reach the same site, primo-iptv.us. Primo IPTV is an independent IPTV service and is not connected to the Primo TV television network.' },
            { q: 'Do you show reviews or a star rating?', a: 'No. We show no star rating and no review count, because we cannot verify one on this page. Run the trial and judge for yourself.' },
            { q: 'What does the 5-day refund cover?', a: 'Technical problems that stay unresolved after support has tried to fix them. The [refund policy](/refund/) explains the claim.' },
            { q: 'How fast does support answer?', a: 'Support is on WhatsApp 24/7. The [IPTV support symptom table](/support/) shows how to make the first reply the useful one.' },
          ] },
        ],
      },
    ],
    cta: { title: 'Ask the IPTV FAQ question that is missing', text: 'Send it in one message and we add the answer to this IPTV FAQ if others would ask it too.', waText: 'Hello Primo IPTV, I have a question that is not on the FAQ page: ', waLabel: 'Ask a question' },
  },

  about: {
    meta: 'about',
    h1: 'About Primo IPTV: who answers your messages',
    lead: 'Primo IPTV is a small IPTV subscription service for US households. The name means first, in Spanish and Italian, and it describes how we write: first move, then next. A real person answers the WhatsApp chat, and every claim on this site is one we can stand behind.',
    dated: true,
    crumbs: [home, { label: 'About', href: '/about/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'What we do and what we do not claim' },
          { t: 'img', n: 'about-first-night-promise', c: 'The promise in one picture: your first night, planned minute by minute.' },
          { t: 'ul', items: [
            'We sell IPTV subscriptions for 1, 2 or 3 screens, for 3, 6 or 12 months, at the prices on the [plans page](/pricing/).',
            'We state 40,000+ live channels, 200,000+ on-demand titles, 4K and Full HD streams and 99.9% server uptime. We state nothing else about the numbers.',
            'We show no star rating, no review count and no user counter, because we cannot verify them on a page.',
            'Primo IPTV is independent. It has no connection with any TV network or channel that uses a similar name.',
          ] },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'How the name is written' },
          { t: 'p', x: 'The brand is Primo IPTV. People also type it as PrimoIPTV, Primo TV or PrimoTV, and all of them reach primo-iptv.us. Primo IPTV is an independent IPTV service and is not connected to the Primo TV television network.' },
          { t: 'h2', x: 'How to reach us' },
          { t: 'p', x: 'Message us on WhatsApp at any hour from the [contact page](/contact/). For a fault, check the [IPTV support fix table](/support/) first; for a question before you buy, read the [IPTV FAQ answers](/faq/). The [Primo IPTV home page](/) has the plans.' },
        ],
      },
    ],
    cta: { title: 'Say hello before you order', text: 'Ask any question about plans or devices, no payment details needed.', waText: 'Hello Primo IPTV, I have a question before I order: ', waLabel: 'Ask a question', href: '/free-trial/', hrefLabel: 'or try it free' },
  },

  contact: {
    meta: 'contact',
    h1: 'Your device, your screens, your goal: write to Primo IPTV',
    lead: 'The fastest way to reach Primo IPTV is WhatsApp, at any hour of the day. Tell us your device and the number of screens, and say whether you want a trial, a plan, help with a fault or reseller credits. Each button below opens a message that is already half written.',
    dated: true,
    crumbs: [home, { label: 'Contact', href: '/contact/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'Pick the message that matches your reason' },
          { t: 'img', n: 'contact-message-template', c: 'A good first message names the device, the screens and the goal.' },
          { t: 'cards', cols: 2, items: [
            { icon: 'clock', title: 'I want a free trial', body: '[Open the trial message](wa:trial) and add your device. Read the [IPTV free trial checks](/free-trial/) first.' },
            { icon: 'tv', title: 'I need help with a fault', body: '[Open the help message](wa:help) after checking the [IPTV support table](/support/).' },
            { icon: 'film', title: 'I have a question before I order', body: '[Open the question message](wa:general) or read the [IPTV FAQ page](/faq/) first.' },
            { icon: 'globe', title: 'I want to resell', body: '[Open the reseller message](wa:reseller) and see the [IPTV reseller panel credit math](/reseller/).' },
          ] },
          { t: 'p', x: 'We never ask for card details in the chat to start a trial. To see the plans again, return to the [Primo IPTV start page](/).' },
        ],
      },
    ],
    cta: { title: 'Message Primo IPTV now', text: 'Start with your device and what you need.', waText: 'Hello Primo IPTV, I have a question before I order: ', waLabel: 'Message us' },
  },
};
