import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Motion IPTV | About the Team Behind the IPTV Service';
const description =
  'Motion IPTV: who we are and how we work. The best IPTV subscription for the USA, Canada and Europe, with 50,000+ channels, 200,000+ VOD and 24/7 help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Open information', text: 'Prices, setup guides and [policies](/terms-of-service/) are all public, so you choose with the full picture in front of you.' },
  { icon: 'devices', title: 'Your own devices', text: 'Motion IPTV plays on the [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) covers a single device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'Answers from people', text: 'Your message reaches a team member who looks at your actual setup. Write through the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="Who is behind Motion IPTV"
        lead="Motion IPTV, also typed MotionIPTV or Motion TV IPTV, is a [4K IPTV service](/features/) for people who want live TV, sport and movies on their own schedule, without a cable contract, a dish or any technical background."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/mo-world-reel.webp" alt="Illustration of a globe connecting the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What the service does</h2>
            <p>
              Live channels and an on-demand library reach you over your home internet, in up to 4K. You add a player to a <Link href="/devices/">device you already own</Link>, enter the login we send, and the full line-up appears, grouped by type and country.
            </p>
            <h2>Why we built it this way</h2>
            <p>
              Hardly any home watches one screen at a time any more. A match runs in the lounge, a drama on a tablet and the news on a phone, often together. Motion IPTV follows that pattern with <Link href="/pricing/">plain, readable plans</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and help that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Motion IPTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four rules we work by" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for the USA, Canada and Europe</h2>
          <p>
            Motion IPTV serves viewers in the USA, Canada and Europe, with national and local channels from those regions plus packages from the rest of the world. Looking for something specific? Open the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>A program for resellers</h2>
          <p>
            Independent sellers can offer Motion IPTV to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs, at prices they decide.
          </p>
          <h2>Respect for content owners</h2>
          <p>
            We publish a <Link href="/dmca/">copyright policy</Link> and act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Questions before you buy?" text="Write to us on WhatsApp. Many answers are also in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
