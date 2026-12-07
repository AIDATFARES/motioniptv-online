import Link from 'next/link';
import Icon from '@/components/Icon';

export const metadata = {
  title: { absolute: 'Motion IPTV | Page Not Found (404)' },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="not-found__code" aria-hidden="true">4<span><Icon name="tv" /></span>4</p>
      <h1>We cannot find that page</h1>
      <p className="lead">The link may be old or mistyped. Continue from one of these pages instead.</p>
      <div className="btn-row btn-row--center" style={{ marginTop: 28 }}>
        <Link href="/" className="btn btn--primary">Motion IPTV home <Icon name="arrow" /></Link>
        <Link href="/pricing/" className="btn btn--secondary">Pricing</Link>
        <Link href="/support/" className="btn btn--ghost">Support centre</Link>
      </div>
    </section>
  );
}
