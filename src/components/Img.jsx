import { images } from '@/data/images';

const byName = Object.fromEntries(images.map((i) => [i.name, i]));
export const altOf = (name) => byName[name]?.alt;

// Static-export image: one WebP per picture, explicit width/height (no CLS), lazy unless it is the hero.
export default function Img({ name, priority = false, className, sizes }) {
  const m = byName[name];
  if (!m) throw new Error(`Unknown image ${name}`);
  return (
    <img
      src={`/img/${name}.webp`}
      width={m.w}
      height={m.h}
      alt={m.alt}
      className={className}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? 'sync' : 'async'}
    />
  );
}

export function Fig({ name, caption, className = '' }) {
  return (
    <figure className={`pmo-fig ${className}`}>
      <Img name={name} sizes="(max-width: 760px) 92vw, 720px" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
