import Link from '@/components/Link';
import { rich } from '@/lib/rich';
import { IconArrow, IconBall, IconFilm, IconTv, IconKids, IconNews, IconGlobe, IconClock, IconMusic, IconCheck } from './Icons';
import { Fig } from './Img';

const icons = { ball: IconBall, film: IconFilm, tv: IconTv, kids: IconKids, news: IconNews, globe: IconGlobe, clock: IconClock, music: IconMusic };

export function Faq({ items, open = false }) {
  return (
    <div className="pmo-faq">
      {items.map((it) => (
        <details key={it.q} className="pmo-faq-item" open={open || undefined}>
          <summary><span>{it.q}</span></summary>
          <p>{rich(it.a)}</p>
        </details>
      ))}
    </div>
  );
}

// Steps with a copper line that fills as the reader scrolls (CSS scroll-driven animation, progressive).
export function Steps({ items, minutes = false }) {
  return (
    <ol className="pmo-steps">
      {items.map((s, i) => (
        <li key={s.title} className="pmo-step">
          <span className="pmo-step-n" aria-hidden="true">{i + 1}</span>
          <h3>{s.title}{minutes && s.min ? <span className="pmo-min">{s.min} min</span> : null}</h3>
          <p>{rich(s.body)}</p>
        </li>
      ))}
    </ol>
  );
}

export function Table({ head, rows, caption }) {
  return (
    <div className="pmo-table-wrap" tabIndex={0} role="region" aria-label={caption || 'Table'}>
      <table className="pmo-table">
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (j === 0 ? <th key={j} scope="row">{rich(c)}</th> : <td key={j}>{rich(c)}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Cards({ items, cols = 3 }) {
  return (
    <div className={`pmo-cards pmo-cards--${cols}`}>
      {items.map((c) => {
        const Icon = icons[c.icon];
        return (
          <article key={c.title} className="pmo-card">
            {Icon && <span className="pmo-card-icon"><Icon /></span>}
            <h3>{c.title}</h3>
            <p>{rich(c.body)}</p>
            {c.href && <Link className="pmo-card-link" href={c.href}>{c.linkText} <IconArrow width={16} height={16} /></Link>}
          </article>
        );
      })}
    </div>
  );
}

export function Checklist({ items }) {
  return (
    <ul className="pmo-checklist">
      {items.map((t, i) => (<li key={i}><IconCheck width={20} height={20} /><span>{rich(t)}</span></li>))}
    </ul>
  );
}

export function Blocks({ blocks }) {
  return blocks.map((b, i) => {
    switch (b.t) {
      case 'h2': return <h2 key={i}>{rich(b.x)}</h2>;
      case 'h3': return <h3 key={i}>{rich(b.x)}</h3>;
      case 'p': return <p key={i}>{rich(b.x)}</p>;
      case 'ul': return <ul key={i} className="pmo-list">{b.items.map((t, j) => <li key={j}>{rich(t)}</li>)}</ul>;
      case 'ol': return <ol key={i} className="pmo-list pmo-list--num">{b.items.map((t, j) => <li key={j}>{rich(t)}</li>)}</ol>;
      case 'note': return <aside key={i} className="pmo-note">{rich(b.x)}</aside>;
      case 'table': return <Table key={i} head={b.head} rows={b.rows} caption={b.caption} />;
      case 'cards': return <Cards key={i} items={b.items} cols={b.cols} />;
      case 'steps': return <Steps key={i} items={b.items} minutes={b.minutes} />;
      case 'check': return <Checklist key={i} items={b.items} />;
      case 'faq': return <Faq key={i} items={b.items} open />;
      case 'img': return <Fig key={i} name={b.n} caption={b.c} />;
      default: return null;
    }
  });
}
