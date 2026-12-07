export const faqCategories = [
  {
    id: 'basics',
    title: 'About Motion IPTV',
    items: [
      { q: 'Is it written Motion IPTV or MotionIPTV?', a: 'Both point to the same service. We write it as Motion IPTV, and many people type MotionIPTV, Motion TV IPTV or motioniptv.online into a search box. Whichever way you type it, you land on this site.' },
      { q: 'What is Motion IPTV, in plain words?', a: 'It is a TV subscription that arrives over your internet line instead of a dish or a cable. Live channels and an on-demand shelf of movies and series open inside a player app on your TV, stick, phone or computer. You type one login and the whole list appears. Every common device has its own [setup guide](/installation/).' },
      { q: 'What do I get with every plan?', a: 'Each plan includes 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and an EPG TV guide. The [channels page](/channels/) shows how the list is arranged.' },
      { q: 'Do I need a dish, an aerial or a set-top box?', a: 'No. All you need is broadband, a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Can I test it before paying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can judge the picture on your own TV and line first.' },
      { q: 'Where is Motion IPTV meant to be used?', a: 'It is made for homes in the USA, Canada and Europe, and the line-up carries channels from all over the world. Living elsewhere? [Ask the team](/contact/) and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans, screens and prices',
    items: [
      { q: 'How long can a subscription run?', a: 'You can take 3, 6 or 12 months, with 1, 2 or 3 screens. The [pricing page](/pricing/) lists every total and its cost per month.' },
      { q: 'What counts as a screen?', a: 'One screen is one device playing at a given moment. You may install the app on as many devices as you like; the plan only limits how many play together.' },
      { q: 'Is a two-screen plan cheaper than buying twice?', a: 'Yes. A two-screen plan is 10% cheaper than two single-screen plans of the same length.' },
      { q: 'Can I add a screen or renew later?', a: 'Usually. [Write to us](/contact/) with your current plan and the team explains how to add a screen or renew.' },
      { q: 'Does it renew by itself?', a: 'No. This site keeps no card details, so nothing is charged on its own. You decide when to renew, over WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices work?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. See the [devices page](/devices/).' },
      { q: 'Which player app should I choose?', a: 'It depends on your device. When you order, the team names a player that runs well on your model right now, and our [plan and login guide](/blog/choose-iptv-plan/) explains what each login type needs.' },
      { q: 'Can I use it while travelling?', a: 'Yes. The login works on any internet connection, as long as you stay inside your plan’s screen count.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How do I receive my login?', a: 'After your order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address in the WhatsApp chat. The [plan and login guide](/blog/choose-iptv-plan/) compares them.' },
      { q: 'Is setup hard?', a: 'No. Install a player, paste in your details and wait for the first load. Each [setup guide](/installation/) takes a few minutes, and the team can walk you through it live.' },
      { q: 'Is there a TV guide?', a: 'Yes, the EPG is included. It shows now and next in apps that support it, so you are not flipping through channels to see what is on.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [order form or the pricing page](/order/). The team confirms the payment options and activates your line in the WhatsApp chat. This website never takes a payment.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you from watching and the team cannot fix it, you can ask for a refund within 5 days of purchase. The [refund policy](/refund-policy/) lists the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast must my internet be?', a: 'Around 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A cable to the router beats Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) goes through every check.' },
      { q: 'One channel will not load. What should I do?', a: 'Try two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). The [troubleshooting page](/support/troubleshooting/) has more ideas.' },
      { q: 'When can I reach support?', a: 'At any hour. Real people answer WhatsApp messages 24/7 about installation, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[1],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. You pay nothing and share no card details. The team sends your test access over WhatsApp.' },
  { q: 'What should I test?', a: 'Live channels you watch every week, the TV guide and the picture quality on your own device and line. Write your must-have channels in the form, and read the [plan guide](/blog/choose-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is charged. If you want to continue, choose a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I try it on a MAG box?', a: 'Yes. Choose “MAG portal” in the form and send the MAC address printed under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'How much is one credit?', a: 'One credit is one month of service for one client connection. A 12-month single-screen line takes 12 credits; a 3-month two-screen line takes 6.' },
  { q: 'Who decides what my clients pay?', a: 'You do. Charge what your market accepts. The [profit calculator](/reseller/#calculator) gives a rough idea of your margin.' },
  { q: 'How do I get panel access?', a: 'Choose a credit pack and send the request on WhatsApp. When the payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I look at the panel before I buy?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who helps my clients?', a: 'You are the first contact for your clients. Motion IPTV supports you, the reseller, on WhatsApp 24/7, and your clients can follow the public [setup guides](/installation/).' },
];
