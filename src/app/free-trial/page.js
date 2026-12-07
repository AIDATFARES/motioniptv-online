import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Motion IPTV | Free IPTV Trial on Your Own TV';
const description =
  'Motion IPTV free trial: test 50,000+ live channels, the EPG guide and 4K picture on your own TV and line before you pay for the best IPTV subscription.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Fill in four fields', text: 'Your device, your player and the channels to check. It takes about a minute.' },
  { icon: 'whatsapp', title: 'Hit send', text: 'WhatsApp opens with your answers already typed. You only press send.' },
  { icon: 'play', title: 'Watch, then choose', text: 'We reply with trial access. Judge the picture on your own screen and connection.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Test Motion IPTV free at home"
        lead="The only test that counts happens in your own lounge, on your TV, your broadband and the channels you really watch. Motion IPTV offers a free trial on request, with no card and no commitment. Choose a [plan](/pricing/) afterwards only if you are happy."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial works">
            <h2 className="heading-style trial-aside__title">Your trial in three steps</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Get more from the test: skim the <Link href="/blog/choose-iptv-plan/">plan guide</Link> and your device’s <Link href="/installation/">setup guide</Link> first.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">About the trial</span>
            <h2 id="tfaq-title">Free trial questions</h2>
            <p>Anything else? <Link href="/contact/">Write to the team</Link> any time.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
