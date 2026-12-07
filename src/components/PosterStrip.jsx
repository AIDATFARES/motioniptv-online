import Image from 'next/image';
import { posters } from '@/data/content';

/**
 * Small movie and series posters in two sideways-moving rows (opposite directions).
 * Pauses on hover, and under reduced motion the rows stand still and scroll by hand.
 * Artwork only: it does not claim any particular title is in the library.
 */
function Row({ items, reverse = false }) {
  const list = [...items, ...items];
  return (
    <div className="posters__row" data-reverse={reverse || undefined}>
      <ul className="posters__track">
        {list.map((src, i) => (
          <li key={`${src}-${i}`} aria-hidden={i >= items.length || undefined}>
            <Image src={src} alt={i >= items.length ? '' : 'Movie or series poster from the on-demand library'} width={320} height={400} sizes="150px" loading="lazy" unoptimized />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PosterStrip() {
  const a = posters.filter((_, i) => i % 2 === 0);
  const b = posters.filter((_, i) => i % 2 === 1);
  return (
    <div className="posters" role="group" aria-label="Movie and series poster strip">
      <Row items={a} />
      <Row items={b} reverse />
    </div>
  );
}
