'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: blue tile, white play triangle, three amber speed lines (same drawing as public/brand/motioniptv-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mo-logo__mark">
      <rect width="64" height="64" rx="14" fill="#4a2152" />
      <rect x="8" y="23" width="14" height="4" rx="2" fill="#ffffff" />
      <rect x="4" y="30" width="20" height="4" rx="2" fill="#ffffff" fillOpacity="0.8" />
      <rect x="8" y="37" width="14" height="4" rx="2" fill="#ffffff" fillOpacity="0.5" />
      <path d="M27 15v34l27-17z" fill="#ffffff" />
    </svg>
  );
}

/** Motion IPTV logo, links to the homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mo-logo" aria-label="Motion IPTV home" onClick={onClick}>
      <LogoMark />
      <span className="mo-logo__text">
        <span className="mo-logo__name">Motion</span>
        <span className="mo-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
