import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { allFaq, faqCategories } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Motion IPTV | FAQ: Trial, Screens, Devices and Refunds';
const description =
  'Motion IPTV FAQ: answers on the free trial, 50,000+ channels, 200,000+ VOD, 4K, screens, devices, logins, payment and the 5-day refund window.';
const path = '/faq/';

export const metadata = buildMetadata({ title, description, path });

export default function FaqPage() {
  const crumbs = [{ name: 'FAQ', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'FAQPage' }), breadcrumbLd(crumbs), faqLd(allFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="FAQ"
        title="Motion IPTV FAQ: clear answers"
        lead="What customers ask before and after subscribing to Motion IPTV, grouped by topic. Step-by-step fixes live in the [support centre](/support/)."
      >
        <nav aria-label="FAQ topics" className="chip-row">
          {faqCategories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="chip">{c.title}</a>
          ))}
        </nav>
      </PageHero>

      <section className="section">
        <div className="container faq-layout">
          {faqCategories.map((c, i) => (
            <div key={c.id} id={c.id} className="faq-group">
              <h2><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span> {c.title}</h2>
              <FaqAccordion items={c.items} defaultOpen={-1} />
            </div>
          ))}
          <p className="muted">
            Need install steps? Each device has its own <Link href="/installation/">install guide</Link>.
          </p>
        </div>
      </section>

      <CtaBand
        title="Your question is not here?"
        text="A real person replies on WhatsApp at any hour, or use the [contact page](/contact/)."
        primary={{ href: '/free-trial/', label: 'Ask for a free trial' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
