import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no customer accounts, no tracking cookies,
 * no payments on the site; forms only prepare a WhatsApp message). Bracketed placeholders mark details the
 * operator still has to supply. While `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Motion IPTV”, “we”)` : 'Motion IPTV (“we”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}: to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Motion IPTV | Terms of Service for Orders and Use',
    metaDescription: 'Motion IPTV terms of service in plain English: how orders and activation work, screen limits, household use, refunds, support and what we expect from customers.',
    description: 'The rules that apply when you browse this website or buy a Motion IPTV subscription.',
    sections: [
      { h: '1. Who these terms are for', p: [`These terms apply to everyone who visits ${domain} and to every subscription sold by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service', p: ['Motion IPTV provides access to internet television. After your order is confirmed we send you login details to enter in a compatible player app that a third party makes. We do not build, sell or control those apps.', 'Channels and on-demand titles change over time. If one channel matters a lot to you, ask [the team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and paying', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. This website does not process payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['A plan allows a fixed number of screens to play at the same time. You may install the player on more devices, but only that many can stream together.', 'The login is meant for your own household. Sharing it outside your home, selling it on or posting it online is not allowed, and lines used like that can be suspended. Reselling is only possible through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['Do not use the service for anything unlawful, do not interfere with it, do not record or redistribute streams and do not try to bypass its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests follow our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service running smoothly, but the result also depends on things outside our control: your internet line, your device and third-party apps. We cannot guarantee uninterrupted access.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. The [DMCA & Copyright Policy](/dmca/) explains how to report a concern.'] },
      { h: '9. Liability', p: ['As far as the law permits, Motion IPTV is not responsible for indirect or consequential losses arising from use of the service. Your statutory consumer rights stay intact.'] },
      { h: '10. Changes', p: ['These terms may be revised. The date at the top of the page shows which version is current.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms can go to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Motion IPTV | Privacy Policy: Data We Keep and Why',
    metaDescription: 'Motion IPTV privacy policy: no accounts or tracking cookies, forms that only open WhatsApp, the subscription details we keep and how to use your data rights.',
    description: 'What this website and the Motion IPTV team collect, why, and what you can choose.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the site collects', p: ['The website has no customer accounts and keeps no form entries. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work inside your browser and open WhatsApp with a ready message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data, such as IP address, browser type and requested pages, to deliver the site safely.'] },
      { h: '3. Cookies and storage', p: ['There are no advertising or analytics cookies. The site stores a single session flag in your browser so the WhatsApp tip stays closed after you dismiss it. If this changes, we update this policy and ask for consent where required.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we see your number, profile name and messages, and we use them to answer, handle your order and give support. WhatsApp belongs to Meta, and its own privacy policy governs how messages are processed.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, plan, start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. How long we keep it', p: ['Subscription and support records stay only as long as needed to run the service and meet legal duties, then they are deleted.'] },
      { h: '7. Sharing', p: ['We never sell personal data. We share it only with providers needed to operate the service, or when the law requires it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, write to us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you more rights.`] },
      { h: '9. Updates', p: ['This policy may change. The “last updated” date shows the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Motion IPTV | Refund Policy: 5-Day Technical Window',
    metaDescription: 'Motion IPTV refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, request a refund. Steps and conditions explained.',
    description: 'When a Motion IPTV subscription qualifies for a refund, and how to ask for one.',
    sections: [
      { h: '1. Check before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or specific channels before paying. A [free trial](/free-trial/) is available on request and avoids most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault prevents you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it cannot be fixed in that time, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To request one, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot resolve. They normally do not apply when the cause is an internet speed below the recommended level, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try to fix it first', p: ['Most problems, such as [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are solved quickly. Please give the team a chance to help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds return to the original payment method when possible. Timing depends on that method.'] },
      { h: '6. Your legal rights', p: ['This policy does not limit any rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Motion IPTV | DMCA & Copyright Policy and Notice Process',
    metaDescription: 'Motion IPTV DMCA and copyright policy: how rights holders send a notice, what it must include, how counter-notices work and how repeat cases are handled.',
    description: 'How rights holders can raise a copyright concern with Motion IPTV, and how counter-notices are handled.',
    sections: [
      { h: '1. Our approach', p: ['Motion IPTV respects the rights of content owners and expects customers to do the same. We review each copyright notice and act on valid ones, which may include removing or disabling access to the material concerned.'] },
      { h: '2. How to send a notice', p: [`Send notices on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should include:`], list: ['The signature, physical or electronic, of the rights holder or an authorised representative', 'The copyrighted work you say is infringed', 'The material or channel concerned, described well enough for us to locate it', 'Your full name, postal address, phone number and email', 'A good-faith statement that the use is not authorised by the owner, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or close the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this site belong to their owners and appear only to describe [compatibility](/devices/). Their use does not imply endorsement.'] },
    ],
  },
};
