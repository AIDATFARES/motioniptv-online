'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { screens, screenSize } from '@/data/content';

const SPEED = 38; // px per second

/**
 * Horizontal strip of real player screenshots: a slowly scrolling
 * row of small cards (pauses on hover, touch, focus, off-screen and when the
 * visitor presses pause), arrows, and a lightbox with arrows and Esc.
 */
export default function ScreenGallery() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const dialogRef = useRef(null);
  const trackRef = useRef(null);
  const holdRef = useRef(false);
  const visibleRef = useRef(true);

  const items = screens;
  const count = items.length;
  const current = items[index] || items[0];
  const loop = count > 3;
  const cards = loop ? [...items, ...items] : items;

  const go = useCallback((dir) => setIndex((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || !loop) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(([e]) => { visibleRef.current = e.isIntersecting; });
    io.observe(el);
    let raf;
    let last = performance.now();
    let pos = el.scrollLeft;
    const tick = (now) => {
      const dt = Math.min(now - last, 80) / 1000;
      last = now;
      const half = el.scrollWidth / 2;
      if (playing && !reduce && !holdRef.current && !open && visibleRef.current) {
        const slow = el.dataset.hover === '1' ? 0.3 : 1;
        pos = el.scrollLeft + SPEED * slow * dt;
        if (pos >= half) pos -= half;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [playing, loop, open]);

  const nudge = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  const show = (i) => {
    setIndex(i % count);
    setOpen(true);
  };

  return (
    <div className="strip">
      <div className="strip__bar">
        <p className="strip__hint strip__hint--top">Scroll sideways or let it drift. Click a card to open it.</p>
        <div className="strip__ctrl">
          <button type="button" className="round-btn" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause the scrolling' : 'Play the scrolling'}>
            <Icon name={playing ? 'pause' : 'play'} />
          </button>
          <button type="button" className="round-btn" onClick={() => nudge(-1)} aria-label="Scroll back"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
          <button type="button" className="round-btn" onClick={() => nudge(1)} aria-label="Scroll forward"><Icon name="arrow" /></button>
        </div>
      </div>

      <ul
        className="strip__track"
        ref={trackRef}
        onMouseEnter={(e) => { e.currentTarget.dataset.hover = '1'; }}
        onMouseLeave={(e) => { e.currentTarget.dataset.hover = '0'; }}
        onTouchStart={() => { holdRef.current = true; }}
        onTouchEnd={() => { setTimeout(() => { holdRef.current = false; }, 2500); }}
        onFocus={() => { holdRef.current = true; }}
        onBlur={() => { holdRef.current = false; }}
      >
        {cards.map((s, i) => {
          const [w, h] = screenSize(s.image);
          const dup = loop && i >= count;
          return (
            <li key={`${s.id}-${i}`} className="strip__card" aria-hidden={dup || undefined}>
              <button type="button" onClick={() => show(i)} tabIndex={dup ? -1 : 0} aria-label={`Preview screenshot: ${s.title}`}>
                <span className="strip__media">
                  <Image
                    src={s.image}
                    alt={dup ? '' : `Motion IPTV player screenshot: ${s.title}`}
                    width={w}
                    height={h}
                    sizes="320px"
                    loading={i < 4 ? 'eager' : 'lazy'}
                    unoptimized
                  />
                  <span className="strip__tag">{s.tag}</span>
                </span>
                <span className="strip__title">{s.title}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="strip__hint">Real player screenshots. Click one to open it full size.</p>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? current.title : 'Screenshot preview'}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === dialogRef.current) setOpen(false); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
      >
        {open && current && (
          <figure className="lightbox__inner">
            <Image src={current.image} alt={`Motion IPTV player screenshot: ${current.title}`} width={screenSize(current.image)[0]} height={screenSize(current.image)[1]} unoptimized />
            <figcaption><strong>{current.title}</strong>. {current.text} <span className="lightbox__count">{index + 1} / {count}</span></figcaption>
            <button type="button" className="lightbox__close" onClick={() => setOpen(false)} aria-label="Close preview"><Icon name="close" /></button>
            {count > 1 && (
              <>
                <button type="button" className="lightbox__arrow lightbox__arrow--prev" onClick={() => go(-1)} aria-label="Previous screenshot"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
                <button type="button" className="lightbox__arrow lightbox__arrow--next" onClick={() => go(1)} aria-label="Next screenshot"><Icon name="arrow" /></button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </div>
  );
}
