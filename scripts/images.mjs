// Builds public/img/*.webp from src/data/images.js: own vector graphics (SVG drawn here, no stock, no AI) and the hero poster.
// Also writes public/og/*.png (1200x630 cards with each page title) and src/app/apple-icon.png.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { images } = await import(pathToFileURL(path.join(root, 'src/data/images.js')).href);
const { meta, guideMeta } = await import(pathToFileURL(path.join(root, 'src/data/meta.js')).href);
const { posts } = await import(pathToFileURL(path.join(root, 'src/data/posts.js')).href);
const { guides } = await import(pathToFileURL(path.join(root, 'src/data/guides.js')).href);

const BG = '#1F1712', CARD = '#2B1F17', LINE = '#4A3627', INK = '#F3E6D3', MUTED = '#C2AE97', CU = '#D87A3B', CUHI = '#EBA06A', DARK = '#16100C';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const SERIF = 'Georgia, \'Times New Roman\', serif';
const SANS = '\'Segoe UI\', Arial, sans-serif';
const W = 1200, H = 630;

const wrap = (text, max) => {
  const words = String(text).split(/\s+/); const lines = []; let cur = '';
  for (const w of words) { if ((cur + ' ' + w).trim().length > max) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
  if (cur) lines.push(cur); return lines;
};
const txt = (x, y, s, size, fill, { weight = 400, anchor = 'start', font = SANS } = {}) => `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
const fit = (s, size, maxW) => Math.min(size, Math.floor(maxW / (String(s).length * 0.55)));

const frame = (title, inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2A1D14"/><stop offset="1" stop-color="${BG}"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#g)"/><rect x="14" y="14" width="${W - 28}" height="${H - 28}" rx="26" fill="none" stroke="${LINE}" stroke-width="2"/>
${txt(60, 92, title, fit(title, 46, 1080), INK, { font: SERIF, weight: 700 })}<rect x="60" y="112" width="140" height="5" rx="2.5" fill="${CU}"/>
${inner}${txt(W - 60, H - 36, 'Primo IPTV', 22, MUTED, { anchor: 'end', font: SERIF })}</svg>`;

const T = {
  rows: ({ title, rows }) => {
    const n = rows.length; const rh = Math.min(66, Math.floor(400 / n)); let o = `<rect x="60" y="142" width="1080" height="${rh * n + 20}" rx="20" fill="${CARD}" stroke="${LINE}"/>`;
    rows.forEach(([a, b], i) => { const y = 142 + 10 + rh * i + rh / 2 + 10; if (i) o += `<line x1="90" x2="1110" y1="${142 + 10 + rh * i}" y2="${142 + 10 + rh * i}" stroke="${LINE}"/>`; o += txt(92, y, a, fit(a, 30, 500), INK, { weight: 700 }) + txt(1110, y, b, fit(b, 30, 520), CUHI, { anchor: 'end' }); });
    return frame(title, o);
  },
  steps: ({ title, items }) => {
    const two = items.length > 4; const per = two ? Math.ceil(items.length / 2) : items.length; let o = '';
    items.forEach((s, i) => { const col = two ? Math.floor(i / per) : 0; const r = two ? i % per : i; const x = 70 + col * 560; const y = 170 + r * 100;
      o += `<circle cx="${x + 26}" cy="${y + 26}" r="26" fill="${CU}"/>` + txt(x + 26, y + 36, String(i + 1), 28, DARK, { weight: 800, anchor: 'middle', font: SERIF });
      wrap(s, two ? 30 : 58).slice(0, 2).forEach((l, k) => { o += txt(x + 70, y + 24 + k * 34, l, 28, INK); }); });
    return frame(title, o);
  },
  path: ({ title, items, note }) => {
    let x = 60, y = 190, o = ''; const size = 28;
    items.forEach((s, i) => { const w = s.length * 15.5 + 44; if (x + w > 1140) { x = 60; y += 110; }
      o += `<rect x="${x}" y="${y}" width="${w}" height="64" rx="16" fill="${i === items.length - 1 ? CU : CARD}" stroke="${i === items.length - 1 ? CU : LINE}" stroke-width="2"/>` + txt(x + w / 2, y + 42, s, size, i === items.length - 1 ? DARK : INK, { anchor: 'middle', weight: 600 });
      x += w; if (i < items.length - 1) { o += txt(x + 20, y + 44, '\u203A', 44, CUHI, { anchor: 'middle', weight: 700 }); x += 40; } });
    if (note) o += txt(60, y + 150, note, 26, MUTED);
    return frame(title, o);
  },
  fields: ({ title, fields, button }) => {
    let o = `<rect x="200" y="140" width="800" height="${fields.length * 100 + 150}" rx="24" fill="${CARD}" stroke="${LINE}" stroke-width="2"/>`;
    fields.forEach(([a, b], i) => { const y = 176 + i * 100; o += txt(240, y + 22, a, 22, MUTED, { weight: 600 }) + `<rect x="240" y="${y + 34}" width="720" height="48" rx="12" fill="${DARK}" stroke="${LINE}" stroke-width="2"/>` + txt(262, y + 67, b, 26, INK); });
    const by = 176 + fields.length * 100 + 6; o += `<rect x="240" y="${by}" width="720" height="58" rx="29" fill="${CU}"/>` + txt(600, by + 39, button || 'Sign in', 28, DARK, { anchor: 'middle', weight: 800 });
    return frame(title, o);
  },
  bars: ({ title, bars }) => {
    let o = ''; bars.forEach(([a, v, t], i) => { const y = 160 + i * 84; o += txt(60, y + 38, a, 28, INK, { weight: 600 }) + `<rect x="420" y="${y + 8}" width="620" height="44" rx="22" fill="${CARD}" stroke="${LINE}"/><rect x="420" y="${y + 8}" width="${Math.max(60, 620 * v)}" height="44" rx="22" fill="${CU}"/>` + txt(430 + Math.max(60, 620 * v) - 18 > 900 ? 1030 : 440, y + 40, t, 24, DARK, { weight: 800 }); });
    return frame(title, o);
  },
  grid: ({ title, cells, cols = 4 }) => {
    const n = cells.length; const rows = Math.ceil(n / cols); const gw = 1080, gap = 20; const cw = (gw - gap * (cols - 1)) / cols; const ch = Math.min(150, (410 - gap * (rows - 1)) / rows); let o = '';
    cells.forEach(([a, b], i) => { const x = 60 + (i % cols) * (cw + gap); const y = 150 + Math.floor(i / cols) * (ch + gap);
      o += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="18" fill="${CARD}" stroke="${LINE}" stroke-width="2"/><rect x="${x}" y="${y}" width="${cw}" height="6" rx="3" fill="${CU}"/>` + txt(x + cw / 2, y + ch / 2 + 2, a, fit(a, 32, cw - 24), INK, { anchor: 'middle', weight: 700, font: SERIF }) + (b ? txt(x + cw / 2, y + ch / 2 + 38, b, fit(b, 22, cw - 24), CUHI, { anchor: 'middle' }) : ''); });
    return frame(title, o);
  },
  timeline: ({ title, points }) => {
    const n = points.length; const x0 = 110, x1 = 1090; let o = `<line x1="${x0}" x2="${x1}" y1="330" y2="330" stroke="${CU}" stroke-width="6" stroke-linecap="round"/>`;
    points.forEach(([a, b], i) => { const x = x0 + (x1 - x0) * (n === 1 ? 0 : i / (n - 1)); const up = i % 2 === 0; o += `<circle cx="${x}" cy="330" r="16" fill="${DARK}" stroke="${CUHI}" stroke-width="6"/>` + txt(x, up ? 270 : 400, a, 34, CUHI, { anchor: 'middle', weight: 800, font: SERIF }); wrap(b, 20).slice(0, 3).forEach((l, k) => { o += txt(x, (up ? 230 : 440) + (up ? -k * 0 : 0) + (up ? -k * 34 + 0 : k * 34), l, 24, INK, { anchor: 'middle' }); }); });
    return frame(title, o);
  },
  device: ({ title, kind, lines }) => {
    const draw = {
      tv: `<rect x="90" y="170" width="460" height="270" rx="16" fill="${DARK}" stroke="${CUHI}" stroke-width="6"/><rect x="108" y="188" width="424" height="234" rx="8" fill="#3A2A1E"/><rect x="250" y="440" width="140" height="22" fill="${LINE}"/><rect x="200" y="462" width="240" height="14" rx="7" fill="${LINE}"/><circle cx="320" cy="305" r="34" fill="${CU}"/><path d="M308 288l30 17-30 17z" fill="${DARK}"/>`,
      stick: `<rect x="90" y="190" width="300" height="190" rx="14" fill="${DARK}" stroke="${CUHI}" stroke-width="5"/><rect x="108" y="206" width="264" height="158" rx="6" fill="#3A2A1E"/><rect x="130" y="400" width="190" height="52" rx="26" fill="${CARD}" stroke="${CUHI}" stroke-width="4"/><rect x="320" y="416" width="60" height="20" rx="6" fill="${LINE}"/><rect x="430" y="200" width="76" height="250" rx="34" fill="${CARD}" stroke="${CUHI}" stroke-width="4"/><circle cx="468" cy="250" r="20" fill="${CU}"/><circle cx="468" cy="320" r="9" fill="${LINE}"/><circle cx="468" cy="355" r="9" fill="${LINE}"/>`,
      phone: `<rect x="190" y="150" width="190" height="340" rx="34" fill="${DARK}" stroke="${CUHI}" stroke-width="6"/><rect x="206" y="190" width="158" height="250" rx="10" fill="#3A2A1E"/><circle cx="285" cy="466" r="10" fill="${LINE}"/><circle cx="285" cy="315" r="28" fill="${CU}"/><path d="M276 300l24 15-24 15z" fill="${DARK}"/><rect x="420" y="250" width="120" height="180" rx="22" fill="${DARK}" stroke="${CUHI}" stroke-width="5"/><rect x="434" y="270" width="92" height="124" rx="8" fill="#3A2A1E"/>`,
      laptop: `<rect x="120" y="170" width="400" height="250" rx="16" fill="${DARK}" stroke="${CUHI}" stroke-width="6"/><rect x="138" y="188" width="364" height="214" rx="8" fill="#3A2A1E"/><path d="M80 440h480l-30 34H110z" fill="${CARD}" stroke="${CUHI}" stroke-width="4"/><circle cx="320" cy="295" r="30" fill="${CU}"/><path d="M309 280l26 15-26 15z" fill="${DARK}"/>`,
      box: `<rect x="90" y="300" width="360" height="110" rx="20" fill="${DARK}" stroke="${CUHI}" stroke-width="6"/><circle cx="130" cy="355" r="9" fill="${CU}"/><rect x="170" y="346" width="200" height="18" rx="9" fill="${LINE}"/><rect x="130" y="140" width="300" height="130" rx="12" fill="${DARK}" stroke="${CUHI}" stroke-width="5"/><rect x="144" y="154" width="272" height="102" rx="6" fill="#3A2A1E"/><rect x="480" y="230" width="70" height="210" rx="30" fill="${CARD}" stroke="${CUHI}" stroke-width="4"/><circle cx="515" cy="275" r="16" fill="${CU}"/>`,
    }[kind] || '';
    let o = draw; lines.forEach((l, i) => { wrap(l, 30).slice(0, 2).forEach((ln, k) => { o += txt(640, 190 + i * 100 + k * 34, ln, 29, i === 0 ? CUHI : INK, { weight: i === 0 ? 700 : 400 }); }); o += `<circle cx="612" cy="${183 + i * 100}" r="7" fill="${CU}"/>`; });
    return frame(title, o);
  },
};

const render = async (im) => {
  const out = path.join(root, 'public/img', `${im.name}.webp`);
  if (im.photo) {
    const src = sharp(path.join(root, im.photo));
    if (im.contain) await src.flatten({ background: im.contain }).resize(im.w, im.h, { fit: 'contain', background: im.contain }).webp({ quality: 74, effort: 6 }).toFile(out);
    else await src.resize(im.w, im.h, { fit: 'cover', position: im.pos || 'centre' }).webp({ quality: 74, effort: 6 }).toFile(out);
  } else {
    const svg = T[im.tpl](im.d);
    await sharp(Buffer.from(svg)).resize(im.w, im.h).webp({ quality: 82, effort: 6 }).toFile(out);
  }
  return fs.statSync(out).size;
};

fs.mkdirSync(path.join(root, 'public/img'), { recursive: true });
let big = 0;
for (const im of images) { const s = await render(im); const lim = im.name.includes('hero') ? 150 * 1024 : 100 * 1024; if (s > lim) { big++; console.log('TOO BIG', im.name, s); } }

// OG cards
fs.mkdirSync(path.join(root, 'public/og'), { recursive: true });
const og = [];
for (const m of Object.values(meta)) og.push([m.path, m.title]);
for (const g of guides) og.push([`/setup/iptv-${g.key}/`, guideMeta[g.key].title]);
for (const p of posts) og.push([`/blog/${p.slug}/`, p.title]);
for (const [p, title] of og) {
  const slug = p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '-');
  const lines = wrap(title, 26).slice(0, 3);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="${DARK}"/><rect x="0" y="0" width="1200" height="14" fill="${CU}"/>${lines.map((l, i) => txt(70, 270 + i * 82, l, 66, INK, { font: SERIF, weight: 700 })).join('')}${txt(70, 80, 'Primo IPTV', 34, CUHI, { font: SERIF, weight: 700 })}${txt(70, 570, 'primo-iptv.us', 28, MUTED)}</svg>`;
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(path.join(root, 'public/og', `primo-${slug}.png`));
}
await sharp(fs.readFileSync(path.join(root, 'src/app/icon.svg')), { density: 300 }).resize(180, 180).png().toFile(path.join(root, 'src/app/apple-icon.png'));
console.log(`images: ${images.length}, og: ${og.length}, too big: ${big}`);
