import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'Motion IPTV | Best IPTV Subscription from $5.83/Month';
const description =
  'Motion IPTV: the best IPTV subscription and #1 IPTV service, with 50,000+ live channels and 200,000+ VOD movies & series in 4K, free trial and 24/7 support.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: centred copy, framed player screenshot below */}
      <section className="mo-hero" aria-labelledby="hero-title">
        <div className="container mo-hero__inner">
          <div className="mo-hero__copy hero-enter">
            <p className="mo-hero__pill">
              <b>4K</b> {lowestMonthly ? `From ${lowestMonthly} a month` : 'IPTV subscription'}
            </p>
            <h1 id="hero-title">
              <span className="gradient-text">Motion IPTV</span>: the Best IPTV Service in 2027 for the USA, Canada &amp; Europe
            </h1>
            <p className="lead">
              Motion IPTV (sometimes typed MotionIPTV) is a subscription for people who want live TV, sport and movies without a cable bill. You get <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series in 4K and Full HD, on the <Link href="/devices/">screens you already own</Link>, with a <Link href="/free-trial/">free trial</Link> to check it first.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                See plans and prices <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Ask for a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="mo-hero__points">
              <li><Icon name="spark" /> Up to 4K</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> 24/7 WhatsApp support</li>
            </ul>
          </div>

          <div className="mo-hero__stage">
            <div className="hero__screen">
              <Image
                src="/images/player/mo-premium-drama.webp"
                alt="Motion IPTV player with a live HBO Max network channel list and a period drama playing"
                width={1920}
                height={918}
                sizes="(max-width: 1060px) 100vw, 1000px"
                priority
                unoptimized
              />
            </div>
            <span className="mo-hero__float mo-hero__float--a" aria-hidden="true">
              <Icon name="tv" /> {facts.channelCount.toLocaleString('en-US')}+ channels
            </span>
            <span className="mo-hero__float mo-hero__float--b" aria-hidden="true">
              <Icon name="spark" /> {lowestMonthly ? `From ${lowestMonthly}/mo` : '1 to 3 screens'}
            </span>
          </div>
        </div>
      </section>

      {/* Key numbers */}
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

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="Choose how long you want Motion IPTV" id="plans-title">
            Three lengths, one price per plan. Each one includes the full [channel list](/channels/), the VOD library, 4K and Full HD, the TV guide and [24/7 help](/support/). The longer you commit, the lower your monthly cost.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Posters strip */}
      <section className="section section--alt" aria-labelledby="posters-title">
        <div className="container">
          <SectionHead eyebrow="Movies & series" title="200,000+ VOD movies and series, always on demand" id="posters-title">
            Between live matches there is a full on-demand shelf: new releases, box sets, anime and family films, sorted by genre and season. The posters below show the kind of artwork you browse in the app.
          </SectionHead>
        </div>
        <PosterStrip />
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="From order to first channel in three steps" id="how-title">
            No installer, no dish, no rented box. A [supported device](/devices/) and a normal home internet line are all it takes.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="What the Motion IPTV line-up looks like in a player app" id="gallery-title">
            Untouched captures from a player logged in to the service: live sport with its schedule, network stations, premium drama and series. Everything shown comes with a single [Motion IPTV plan](/pricing/); the [channels page](/channels/) explains how it is grouped.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want these channels on your own TV?</p>
              <p>Compare the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link>, or ask us if a channel you follow is included.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Live channels and on demand, grouped so you find things fast" id="cats-title">
            Sport, movies, news, kids and world TV each get their own group, so tonight’s match or the next episode is a couple of taps from the home screen.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Plan builder */}
      <section className="section section--alt" id="build" aria-labelledby="build-title">
        <div className="container">
          <div className="build-intro">
            <Reveal>
              <span className="eyebrow">Plan builder</span>
              <h2 id="build-title">Pick the plan that fits your household</h2>
              <p className="lead">
                With two or three screens, a match can run in the lounge while someone follows a series in the bedroom and the kids watch cartoons on a tablet, all on one Motion IPTV login. Set your choice below and send it to us in one tap.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>A two-screen plan costs 10% less than two single-screen plans</span></li>
                <li><Icon name="check" /> <span>Install the app on as many devices as you like; the plan sets how many play together</span></li>
                <li><Icon name="check" /> <span>Not sure? Our <Link href="/blog/choose-iptv-plan/">guide to choosing an IPTV plan</Link> does the maths</span></li>
              </ul>
            </Reveal>
            <Reveal className="build-intro__media">
              <div className="media-frame">
                <Image
                  src="/images/sections/mo-three-screens.webp"
                  alt="Illustration of one Motion IPTV login playing on a TV, a laptop and a phone at the same time"
                  width={1200}
                  height={800}
                  sizes="(max-width: 900px) 100vw, 540px"
                />
              </div>
            </Reveal>
          </div>
          <PlanFinder />
        </div>
      </section>

      {/* Devices */}
      <section className="section" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Runs on the TV, stick or phone you already have" id="devices-title">
            Motion IPTV works on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers. Each has its own step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All supported devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section section--alt" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Sell Motion IPTV to your own customers</h2>
              <p className="lead">
                Buy credits in bulk, create client lines from your own panel and set your own prices. One credit covers one month on one connection, and packs start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">See the panel first</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to create, renew and follow client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp line</strong> to the Motion IPTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Is it Motion IPTV or MotionIPTV? And other questions" id="faq-title">
              Quick answers to what new customers ask most. The [full FAQ](/faq/) and the [support centre](/support/) go deeper.
            </SectionHead>
            <div className="faq-foot">
              <p>Something else on your mind?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Message the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section section--alt" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two long reads on getting more from your IPTV subscription" id="blog-title">
            Hands-on articles from the Motion IPTV team. Browse the [blog](/blog/) for both.
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Start with a free trial, keep it if you like it"
        text="Pick a plan today, or [request a free trial](/free-trial/) and test the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'See Motion IPTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
