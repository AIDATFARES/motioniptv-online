import { devices } from './devices';

/**
 * Setup guides, one per supported device.
 * The steps stay app-neutral: the Motion IPTV team tells each customer which login type applies
 * (Xtream Codes, M3U link or MAG portal) and which player runs best on their hardware today.
 */

const loginStep = {
  title: 'Type in your Motion IPTV login',
  body: 'Use the [login type](/blog/choose-iptv-plan/) we sent you: Xtream Codes (server address, username, password) or an M3U link. Enter the values slowly, because they are case-sensitive and one extra space after the password is the most common reason for “login failed”.',
};

const firstLoadStep = {
  title: 'Let the list load, then star your favourites',
  body: 'The first sign-in downloads the channel list and the TV guide, which can take a minute or two. When it finishes, open a group, play a channel and star the ones you watch most so they stay at the top.',
};

const sharedRequirements = [
  'An active Motion IPTV plan or free trial, plus the login the team sent on WhatsApp',
  'A stable internet line (on a TV, a network cable is steadier than Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app refuses my login',
    a: 'Type the details by hand instead of pasting. Check capital letters, zero versus the letter O, and that the server address begins with “http://” and ends with its port. Still no luck? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or buffer',
    a: 'Restart the device and the router, use a cable if possible and pause big downloads on the same network. Also confirm you are inside the screen limit of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) walks through each step.',
  },
  {
    q: 'The TV guide is blank',
    a: 'Guide data can show up a few minutes after the first login. If it stays empty, look for “Refresh EPG” or “Update guide” in the app settings, then see the [troubleshooting page](/support/troubleshooting/).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick turns almost any TV with an HDMI port into a Motion IPTV screen. Install one player from the Amazon Appstore, enter your [login](/blog/choose-iptv-plan/) once and the channel list is waiting every time you switch on.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV set signed in to an Amazon account'],
    steps: [
      { title: 'Open Find, then Search', body: 'On the Fire TV home screen, move to Find and choose Search. You can also hold the microphone button on the remote and say the player’s name.' },
      { title: 'Download the player', body: 'Open the app page and press Get or Download until the button changes to Open. Unsure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or closes by itself', a: 'Go to Settings → Applications → Manage Installed Applications, pick the player, then Clear cache and Force stop. Restart via Settings → My Fire TV → Restart. A nearly full stick is the usual cause, so remove apps you no longer use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield all install players from Google Play. Once signed in, Motion IPTV feels like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Open Google Play', body: 'On Google TV, go to the Apps tab and choose Search for apps. On older Android TV models, start the Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team recommended (the [getting started article](/support/getting-started/) names current options), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its logo', a: 'Open Settings → Apps, select the player and clear cache and storage. Restart from Settings → System → Restart, then log in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and have their own app store with several IPTV players. Some let you type the Motion IPTV login on the TV, others show a device code you activate on the player’s website. [LG owners](/installation/lg-tv/) follow almost the same path.',
    requirements: ['A Samsung Smart TV (Tizen) connected to the internet and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the magnifier to look for the player our team named.' },
      { title: 'Install and start it', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login form, write it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or computer, enter the code and add your Motion IPTV M3U link or Xtream details. Other apps accept the login right on the TV. You can also send the code to the [Motion IPTV team](/contact/) to check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is not in the store', a: 'App lists differ by country and model year. Ask us for an alternative that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS with the LG Content Store. Install a player there and Motion IPTV streams directly on the TV with no extra box. The steps are close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models label just Apps.' },
      { title: 'Install the player', body: 'Search for the recommended player, choose Install and start it from the home bar once it finishes.' },
      { title: 'Register the TV or log in', body: 'If the app shows a MAC address or device key, register it on the player’s website together with your Motion IPTV playlist. Otherwise, type the login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks choppy', a: 'Switch off TruMotion (motion smoothing) in the picture settings and use a network cable if you can. The [buffering guide](/blog/fix-iptv-buffering/) explains why wired is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, Motion IPTV runs inside an App Store player controlled with the Siri Remote, one of the tidiest living-room setups. Guides for the other devices are in the [setup hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS version'],
    steps: [
      { title: 'Go to the App Store', body: 'On the home screen open the App Store and choose Search.' },
      { title: 'Get the player', body: 'Find the player we suggested, select Get and open it when the download is done.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and choose Restart, or use Settings → System → Restart. If it still fails, delete and reinstall the app and [tell us](/contact/) if it repeats.' },
    ],
  },
  mag: {
    intro:
      'MAG boxes need no app. They read Motion IPTV from a portal that recognises the box by its MAC address. We link the box to your plan and send a [portal address](/blog/choose-iptv-plan/) for the settings menu.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the sticker under the box (usually beginning 00:1A:79)'],
    steps: [
      { title: 'Send the MAC address', body: 'Message the MAC address from the sticker to Motion IPTV [on WhatsApp](/contact/). We attach it to your plan and reply with the portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Enter the portal', body: 'Name Portal 1 “Motion IPTV”, type the portal URL exactly as sent and press OK.' },
      { title: 'Restart the box', body: 'Choose Restart portal, or unplug the box for ten seconds. The Motion IPTV channel list appears as it boots.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears at start-up', a: 'Compare the MAC address you sent with the sticker character by character, check the portal URL for typos and restart. The [plan and login guide](/blog/choose-iptv-plan/) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With a player from the App Store, Motion IPTV goes everywhere on iPhone and iPad: the kitchen, the garden, a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and pick Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and allow the player to use data. Live TV eats a lot of it, so the [buffering guide](/blog/fix-iptv-buffering/) has tips to keep usage low.' },
    ],
  },
  android: {
    intro: 'Google Play has many IPTV players for Android phones and tablets, so Motion IPTV can go wherever you have a [stable connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the recommended player and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel plays to send it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC, use a dedicated IPTV player from the Microsoft Store or load the playlist into a media player like VLC. The [Mac guide](/installation/mac/) is nearly identical.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](/blog/choose-iptv-plan/) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to open the full playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC shows only one channel', a: 'Open View → Playlist (Ctrl + L) to see every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch Motion IPTV in a native Mac App Store player or open the playlist in VLC, just like on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Choose a player', body: 'Install the recommended player from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your Motion IPTV login. In VLC, choose File → Open Network, paste your [M3U link](/blog/choose-iptv-plan/) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window → Playlist to list every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval in System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player is best on ${d.short}?`,
          a: 'Players change often, so the [Motion IPTV team](/contact/) names one that runs well on your exact model today. Just ask on WhatsApp.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Install the player on every device you have. How many play together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
