import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'Motion IPTV on Firestick and Fire TV: get a player from the Amazon Appstore, enter your login and stream 50,000+ live channels in up to 4K. 24/7 help.',
  'android-tv': 'Motion IPTV on Android TV and Google TV: install a player from Google Play, sign in and watch live TV plus 200,000+ VOD movies and series on the big screen.',
  'samsung-tv': 'Motion IPTV on a Samsung Smart TV, no extra box: choose a player in Samsung Apps, link your playlist and watch in 4K with the full EPG TV guide.',
  'lg-tv': 'Motion IPTV on an LG Smart TV: install a webOS player, connect your playlist and stream live sport, news and movies with no extra hardware. Fixes included.',
  'apple-tv': 'Motion IPTV on Apple TV: download a player from the App Store, sign in with the Siri Remote and enjoy live channels and 4K movies on tvOS in minutes.',
  mag: 'Motion IPTV on a MAG box: send the MAC address, enter the portal URL, restart and the channels load with the TV guide. Error fixes and 24/7 WhatsApp help.',
  iphone: 'Motion IPTV on iPhone and iPad: install a player, sign in and carry live TV and full series anywhere, then AirPlay to the TV at home. Quick setup steps.',
  android: 'Motion IPTV on Android phones and tablets: install a Google Play player, log in and watch live TV and movies on the go, or cast to your TV with one tap.',
  windows: 'Motion IPTV on a Windows PC: watch live TV and 4K movies with a Microsoft Store player or VLC and your M3U link. Step-by-step setup and quick fixes.',
  mac: 'Motion IPTV on a Mac: turn a MacBook or iMac into a TV with a native player or VLC, with 50,000+ live channels and 200,000+ VOD titles. Simple steps inside.',
};

const guideTitle = (name) => {
  const long = `Motion IPTV on ${name}: Setup Guide`;
  return long.length <= 60 ? long : `Motion IPTV on ${name}`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `Motion IPTV install guide for ${g.device.seoName || g.device.name}: add a player, enter your login and start watching, with 24/7 WhatsApp help.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Setup guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Setup guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Jump to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Get live help on WhatsApp
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>What you need first</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Set up Motion IPTV on {g.device.short}</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} problems and fixes</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} FAQ</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Need a hand?</p>
              <p style={{ marginBottom: 16 }}>Message us your device model and a photo of the screen, or search the <Link href="/support/">support centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Open WhatsApp chat
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Related devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Useful pages</p>
              <ul>
                <li><Link href="/devices/">Supported devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/blog/choose-iptv-plan/">Plan and login guide</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Start watching on ${g.device.short} today`}
        text="Pick a [Motion IPTV plan](/pricing/) or [request a free trial](/free-trial/). The login reaches you on WhatsApp once your line is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Write to the team"
      />
    </>
  );
}
