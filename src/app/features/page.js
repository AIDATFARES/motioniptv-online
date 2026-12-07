import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Motion IPTV | Features: 4K, EPG, VOD and 3 Screens';
const description =
  'Motion IPTV features: the best IPTV subscription with 50,000+ live channels, 200,000+ VOD movies & series, 4K, EPG guide, three login types and 24/7 support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV with a guide you can actually read',
    text: 'Channels are filed by type and country, each with its logo and the programme on air. Jump between sport, news and entertainment from the remote and keep your favourites at the top of the list.',
    points: ['50,000+ live channels', 'Now and next in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/mo-network-stations.webp',
    alt: 'Motion IPTV player with regional stations listed by city, a morning show on air and the guide timeline underneath',
    w: 1920,
    h: 980,
    raw: true,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD movies and series whenever live TV can wait',
    text: 'Movies and series have their own sections with posters and ratings. Episodes follow season order, and most players restart at the minute you left.',
    points: ['Movies and full series', 'Posters, scores and short synopses', 'Resume where you stopped in most apps'],
    image: '/images/player/mo-4k-series-wall.webp',
    alt: 'Motion IPTV 4K series category with rows of posters, years and scores',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login for the TV, the laptop and the phone',
    text: 'Put the player on every device at home. Your plan sets how many play together, so a match, a drama and a cartoon can all run at once.',
    points: ['1, 2 or 3 screens at the same time', 'Smart TVs, sticks, MAG, phones and computers', 'A separate setup guide for each device'],
    image: '/images/sections/mo-device-lineup.webp',
    alt: 'Illustration of a TV, laptop, phone and streaming stick all running Motion IPTV',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What Motion IPTV gives you, feature by feature"
        lead="Motion IPTV packs live TV, a VOD library, a TV guide and three login styles into one subscription. Here is what each part means on a normal evening, so you can weigh it before looking at the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight features that come with every plan" id="all-features-title">
            All eight are part of every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="One subscription, three login styles" id="login-title">
            We send the style that suits your device. The [plan and login guide](/blog/choose-iptv-plan/) compares all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads the groups, the EPG and the VOD library together, so most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that nearly every player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Built for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See every feature on your own TV"
        text="Request a [free trial](/free-trial/) or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
