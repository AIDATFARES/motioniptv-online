/**
 * Motion IPTV: central business configuration. Every claim on the site is read from here or from ./pricing.js.
 * null means not confirmed: the UI hides the value.
 */

export const site = {
  name: 'Motion IPTV',
  shortName: 'Motion IPTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['MotionIPTV', 'Motion IPTV Online', 'Motion TV IPTV', 'motioniptv.online'],
  /** Date of the last meaningful content update — used as the sitemap lastmod. */
  contentUpdated: '2026-12-07',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.motioniptv.online',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'The best IPTV subscription for live TV, sport and movies in 4K.',
  description:
    'Motion IPTV is an IPTV subscription for the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series, 4K, EPG, a free trial and 24/7 support.',
  ogImage: '/og/motioniptv-share.png',
  themeColor: '#1a0f1d',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi Motion IPTV, can you tell me more about the subscription plans?',
  header: 'Hi Motion IPTV, I have a quick question before I order.',
  support: 'Hi Motion IPTV, I need a hand with my setup.',
  help: (topic) => `Hi Motion IPTV, I read the help article "${topic}" but I am still stuck.`,
  installation: (device) => `Hi Motion IPTV, please guide me through installing on my ${device}.`,
  plan: (planLabel, devices) =>
    `Hi Motion IPTV, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What happens next?`,
  planPrice: (planLabel, devices, price) =>
    `Hi Motion IPTV, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What happens next?`,
  channels: 'Hi Motion IPTV, can you confirm that the channels I watch are in your line-up?',
  category: (name) => `Hi Motion IPTV, I want to know more about the ${name} section.`,
  freeTrial: 'Hi Motion IPTV, I would like a free trial to test the service first.',
  reseller: (credits, price) =>
    credits
      ? `Hi Motion IPTV, I am interested in the ${credits}-credit reseller pack (${price}).`
      : 'Hi Motion IPTV, I would like to know how your reseller program works.',
  resellerDemo: 'Hi Motion IPTV, can I see the reseller panel before I buy credits?',
  footer: 'Hi Motion IPTV, I have a question for the team.',
};
