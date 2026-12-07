/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Motion IPTV | Getting Started with Your IPTV Subscription',
    metaDescription: 'Motion IPTV getting started: choose a plan, receive your Xtream, M3U or MAG login, install a player and watch 50,000+ live channels in 4K. Help 24/7.',
    intro: 'Everything for day one, from choosing a plan to your first live channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Pick your screens and months on the [pricing page](/pricing/) or in the [order form](/order/). Either one opens WhatsApp with your choice already written, so all you do is press send.',
          'A team member replies in the chat, confirms the price and the payment options, then switches your line on. This website itself never takes money.',
        ],
      },
      {
        slug: 'what-you-receive',
        title: 'Which login you receive',
        body: [
          'You get one of three login types: **Xtream Codes** (server address, username and password), an **M3U playlist link**, or a **MAG portal** address for MAG boxes.',
          'Most current players prefer Xtream Codes because it loads the groups, the TV guide and the VOD library together. Our [plan and login guide](/blog/choose-iptv-plan/) compares all three.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'Motion IPTV plays inside player apps made by other developers. The best one depends on your device, so the team suggests whichever runs well on your model right now.',
          'Once it is installed, open the [setup guide for your device](/installation/). You may install the player on several devices; your plan decides how many play together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Type the details exactly as sent. They are case-sensitive, and a space at the end causes an error. The first sync downloads the channel list and the guide, which can take a minute or two.',
          'Afterwards, star the channels you watch daily so they show up first.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and the channels you want to test. It opens WhatsApp with your answers ready to send.',
          'The team replies with test access. You pay nothing, and you only choose a plan if you are happy. The [plan guide](/blog/choose-iptv-plan/) lists what to look at during a test.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Motion IPTV | Fix Buffering, Login and TV Guide Problems',
    metaDescription: 'Motion IPTV troubleshooting: quick fixes for buffering, a rejected login, an empty TV guide, a dead channel and crashing apps, with 24/7 WhatsApp support.',
    intro: 'Fast fixes for the problems we see most. If none of them works, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, then swap Wi-Fi for a network cable. Pause downloads, game updates and other streams around the house.',
          'Also check the screen limit of your plan: a phone or a second TV left playing counts too. The [buffering guide](/blog/fix-iptv-buffering/) covers each check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player rejects the login',
        body: [
          'Retype the details by hand. Watch for capital letters, zero versus the letter O, and a missing “http://” or port number in the server address.',
          'If the error stays, send a photo of it to the [team](/contact/). We can check your line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is empty',
        body: [
          'Guide data often arrives a few minutes after the first sign-in. Find “Refresh EPG” or “Update guide” in the player settings and run it once.',
          'Some players load the guide only with an Xtream Codes login. If you use an M3U link, ask whether switching login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'A single channel will not play',
        body: [
          'Open two or three other channels. If they work, the problem is limited to that channel, so send us its exact name and group.',
          'If nothing plays, restart the player and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual cause.',
          'If it still crashes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Motion IPTV | Renewals, Extra Screens and Refund Help',
    metaDescription: 'Motion IPTV billing help: how renewals, extra screens and the 5-day refund window work. Plans from $35 for 1 to 3 screens never renew by themselves.',
    intro: 'Renewals, upgrades, refunds and how to keep your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Plans never renew by themselves, because this website stores no card details. Message the team before your plan ends and pick the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Send your current plan details to the [team](/contact/) and we explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault stops you from watching and support cannot solve it within 5 days of purchase, you may ask for a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is for your own household. Do not post it online or hand it to people outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
