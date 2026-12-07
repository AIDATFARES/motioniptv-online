import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Motion IPTV | Supported Devices: Fire TV, Smart TV & More';
const description =
  'Motion IPTV works on Firestick, Samsung and LG TVs, Android TV, Apple TV, MAG, iPhone, Android, Windows and Mac: the best IPTV subscription in 4K.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Supported devices"
        title="Which devices work with Motion IPTV"
        lead="Motion IPTV runs inside player apps, so nearly any recent TV, streaming stick, set-top box, phone, tablet or computer can play it. Find yours below, see which app store it uses and open its [setup guide](/installation/). One plan covers them all; the screen count only limits how many play together."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Not on the list? Anything that runs a player able to read Xtream Codes or an M3U playlist should work. <Link href="/contact/">Ask the team</Link> before you order, or read our{' '}
            <Link href="/blog/choose-iptv-plan/">plan and login guide</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Not sure which device to use?"
        text="Tell the [Motion IPTV team](/contact/) what is connected to your TV and they point you to the smoothest option. The [plan and login guide](/blog/choose-iptv-plan/) compares the choices as well."
        primary={{ href: '/installation/', label: 'Open the setup guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
