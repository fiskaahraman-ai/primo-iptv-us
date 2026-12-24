# primo-iptv.us: new project

- Status: **new project**, built by the domain pipeline (see ../../CLAUDE.md).
- Brand (domain without extension): **primo-iptv**. Write it as a readable brand name (for example "exampleiptv" becomes "Example IPTV") and use exactly that spelling everywhere, and as the <Brand> argument of qa-check.
- Domain: **primo-iptv.us**. Canonical URL: **https://www.primo-iptv.us** (always www, playbook §13).
- WhatsApp number: **+212753936672** (wa.me link: https://wa.me/212753936672). Never show the number as visible text (QA rule); use it only in WhatsApp links.
- Number given on 2026-12-22 from numbers.md.
- Movie & series posters section: **NO, this site has no poster section at all** (about 75% of sites have it, so they don't all look alike).
- Images: mix freely from the whole pool (C:\pr\aagent atoumiotn\images and all its subfolders, C:\pr\aagent atoumiotn\design-library, the public/ image folders of the projects in C:\pr\aagent atoumiotn\bases and C:\pr\aagent atoumiotn\finished-sites), a mix no other site has; be creative in the design.
- Channel/player screenshots: a horizontal scrolling strip with smaller images (never a big grid), lightbox on click.
- Training file: C:\pr\aagent atoumiotn\IPTV-SITE-PLAYBOOK.md
- Pipeline folder (<PIPELINE_DIR>): C:\pr\aagent atoumiotn

## Batch of 7 (owner, 2026-12-22): assignment by the main session
- **Focus keyword (home):** primo iptv
- **Brand keyword:** primo iptv
- **Secondary keywords / brand variants:** primary primo iptv, primo iptv 4k; secondary only primo tv, primo tv 4k (owner, Dec 22 2026: H2s, body, FAQ, alts; never titles, H1s or metas; state we are not connected to the Primo TV network); research more variants. Map every variant in keyword-map.md. Variants never in titles, H1s or metas; they go in H2s, body, one FAQ, alt text and schema alternateName, naturally.
- **Country / language / currency:** USA (given by the owner). English (en-US), prices in USD (playbook §3).
- **Site type:** seller. **Page minimum:** 30 indexable pages (rule 12). Blog: exactly 3 articles.
- **Prices:** USD from playbook §3.
- **Search Console owner:** fiskaousama@gmail.com
- **Hero (rule 7, DESIGN-ARCHETYPES row 12):** type **B short background video**; layout: SPLIT: text + 2 buttons left, the video in a rounded framed panel on the right (not full-bleed), one small caption chip on the panel; effect: muted loop, playsinline, under ~1.5 MB, no preload, attached after load; WebP poster is the LCP element; poster only under reduced motion / Save-Data / weak devices. Media from the owner's library first (images\, C:\pr\websits copies), Pexels/Unsplash only if nothing fits; never a hero already in hero-used.md.
- **Theme (reserved in design-used.md):** DARK page: espresso #16100C (alt #1F1712), main copper #D87A3B, cream #F3E6D3 for text accents. Fonts: Playfair Display (headings) + Karla (body).
- **Marketing DNA:** draft it yourself after the competitor research (MARKETING-DNA.md), check the registry so no other site (this batch included: surfi-ptv.ca, primo-iptv.us, ontario-iptv.shop, bossiptv4k.us, voisiptv.vip, fluxiptv.vip, digiwaveiptv.net) shares audience + promise + voice, write it here and append the registry row. Own title pattern (MARKETING-DNA §6), unlike every other site.
- **Images:** never use files whose names carry another brand (e.g. "Primo IPTV ...", "Dream4k", "Trendyscreen", "Genova", "Flash4k"): their source is another seller. One site per image (images-used.md + dHash).

## Build notes (builder, 2026-12-22)
- Domain: primo-iptv.us
- Brand keyword: primo iptv
- Brand (main spelling): **Primo IPTV**. Variants only in alternateName, one FAQ, body, H2s, alt: PrimoIPTV, Primo TV, PrimoTV.
- Page minimum (rule 12): 30 indexable pages; built: 33 (see RESEARCH-SUMMARY.md). Blog: exactly 3.
- Class prefix: `pmo-`. Stack: Next.js 16.5.3, React 19.3.1, JavaScript, static export.
- Pricing buttons: "Get started" (featured solid, others outline), no WhatsApp word or icon; the link still opens WhatsApp with the plan message.
- Signature (rule 4): CSS scroll-driven step line + View Transition on the screens switch (progressive); site element: First-night planner.
- Hero: type B video, split layout, poster WebP is the LCP; video attached after load; Pexels 4231452 (see hero-used.md).

## MARKETING DNA (primo-iptv.us)
A) Who: first-time IPTV buyers in US homes who do not know the first move (device? login? app?) and have read too many sponsored lists. They search "primo iptv" or "iptv subscription" at night after a failed try.
B) Promise: "Your first IPTV night, planned minute by minute." Proof: 10 device guides with menu names, an 8-point free trial test, a 5-day refund window for unresolved technical faults.
C) Enemy: not knowing the first step; guide spam; setup that dies on step 3.
D) Levers: simplicity (one planner, one recommended path), commitment (small first step: the 3-month entry at $35 and a free trial), authority (menu-level guides and fix tables).
E) Framework: jobs-to-be-done ("get my first channel on my own TV tonight") + timeline / BAB secondary.
F) Voice: calm concierge, "first, then, next". Rules: sentences under 18 words; use time words (tonight, first, next, minutes); never hype words (amazing, ultimate, epic). Samples: "First, check what your TV can install. Then pick the plan." "Plan on fifteen minutes for the first channel."
G) Offer framing: entry-first, $35 for the first three months, the 12-month price per month shown beside it.
H) Signature: First-night planner (device + screens -> plan, price, timed checklist, prefilled message).
I) CTA style: "Plan my first night", "Get started", "See my plan"; one CTA per section.
J) Content angle: first-week checklist, internet speed test, how to choose; guides with time-per-step.
K) Mood: evening lamp: espresso, copper, cream, Playfair Display + Karla.
L) Snippet flavour: keyword + plain hook + brand last in parentheses; no colon, no bar.
M) Formats: step lists with minutes, fix matrices, checklists, comparison tables, worksheets, short FAQs. Home order: hero -> First-night planner -> plans -> devices -> channels groups -> first 15 minutes timeline -> primo tv 4k note -> FAQ -> guides -> CTA. Intro style: a clock-time scene or a "first move" sentence.
N) Hero: B video, split, framed panel with caption chip, fireplace corner loop.

## Deploy (2026-12-24)
Deployed by file upload: `node scripts/vercel-deploy.mjs primo-iptv-us --files` (the Vercel GitHub link is missing). For updates: rebuild, run the gates, commit and push here, then `node scripts/vercel-deploy.mjs primo-iptv-us --files --redeploy`. A git push alone does not deploy.
