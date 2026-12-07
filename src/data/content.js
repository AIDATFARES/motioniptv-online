/** Marketing content blocks. Every claim in this file must stay accurate for Motion IPTV. */

/** Channel areas (home explorer + /channels/). Only the confirmed totals are published, never per-area counts. */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, every competition', text: 'League rounds, European cups and international windows, each fixture visible in the programme guide before kick-off.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, NHL and MLB', text: 'National sports networks plus one channel per game, so tonight’s match is easy to spot in a busy schedule.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing, boxing and MMA', text: 'Race weekends, fight cards and UFC-style events gathered in their own groups for the nights they air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Movies of every genre', text: 'Fresh releases and old favourites among 200,000+ VOD titles, each with a poster, a rating and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series, season by season', text: 'Shows are filed by season and episode, so you can begin at the pilot or carry on from where you stopped.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A 4K corner', text: 'Ultra HD channels and titles have their own groups, with Full HD copies beside them for older screens or slower lines.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'National and international channels live all day, from early bulletins to breaking-story coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Big networks and their regional stations listed city by city, each one showing what is on now and next.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Docs, music and lifestyle', text: 'Travel, food, nature, reality and music channels for the evenings without a big game.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Cartoons and kids’ TV', text: 'Children’s channels sit in their own groups, and many player apps let you hide the adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family movie night', text: 'Animated features and family-friendly films in the VOD library, ready for a weekend afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from your home country', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, so bilingual homes can watch in both languages.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 3, 6 or 12 months and 1, 2 or 3 screens on the [pricing page](/pricing/). Want to test first? Request a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Confirm on WhatsApp', text: 'Your choice opens as a ready-made message. Once payment is arranged, the team sends your [Xtream, M3U or MAG details](/blog/choose-iptv-plan/) in the same chat.', href: '/order/', cta: 'Use the order form' },
  { n: 3, title: 'Sign in and watch', text: 'Follow the [guide for your device](/installation/), type in the login and the channel list loads. If you get stuck, someone is online.', href: '/installation/', cta: 'Open the guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'mo-4k-series-wall': [1920, 952], 'mo-anime-shelf': [1920, 951], 'mo-family-series': [1920, 951],
  'mo-gridiron-live': [1920, 951], 'mo-basketball-final': [1920, 946], 'mo-baseball-games': [1920, 946],
  'mo-evening-bulletin': [1920, 947], 'mo-world-news': [1920, 950], 'mo-sports-studio': [1920, 946],
  'mo-paddock-talk': [1920, 946], 'mo-club-football-replay': [1920, 952], 'mo-replay-afternoon': [1920, 950],
  'mo-premium-drama': [1920, 918], 'mo-network-stations': [1920, 980], 'mo-local-feature': [1920, 971],
  'mo-hockey-night': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures (app title bar cropped, upscaled to 1920px). Captions describe only what is visible. */
export const screens = [
  { id: 'hockey', cat: 'sport', tag: 'Hockey', image: S('mo-hockey-night'), title: 'A hockey game with the day’s schedule', text: 'The live game fills the player, a sports channel list runs down the side and the programme timeline sits underneath.' },
  { id: 'series-4k', cat: 'vod', tag: '4K series', image: S('mo-4k-series-wall'), title: 'Rows of 4K series', text: 'An Ultra HD series category with a poster, a year and a score on every tile, next to a long list of series groups.' },
  { id: 'stations', cat: 'live', tag: 'Networks', image: S('mo-network-stations'), title: 'Local stations, city by city', text: 'Regional stations of a national network, a morning show on air and the guide showing the programmes that follow.' },
  { id: 'gridiron', cat: 'sport', tag: 'Football', image: S('mo-gridiron-live'), title: 'College football on a Saturday', text: 'A game at the line of scrimmage on a sports network, with the group beside it listing other matchups and times.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('mo-anime-shelf'), title: 'A shelf of anime series', text: 'An anime section laid out as a poster grid, mixing long-running titles with recent seasons.' },
  { id: 'replay-night', cat: 'sport', tag: 'Soccer', image: S('mo-club-football-replay'), title: 'European club football on replay', text: 'A replay channel for club competition, with the match clock and the score in the corner of the picture.' },
  { id: 'drama', cat: 'live', tag: 'Premium', image: S('mo-premium-drama'), title: 'A premium drama channel', text: 'A premium entertainment group, a period drama playing in the preview and its sister channels listed alongside.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('mo-baseball-games'), title: 'One channel for every ball game', text: 'A baseball package where each game has its own channel, named by teams and first pitch, with a batter at the plate.' },
  { id: 'family-series', cat: 'vod', tag: 'Family', image: S('mo-family-series'), title: 'Family and animated series', text: 'A family category sorted by date added, with artwork for live-action and animated shows across the grid.' },
  { id: 'paddock', cat: 'sport', tag: 'Motorsport', image: S('mo-paddock-talk'), title: 'Race weekend coverage', text: 'A motorsport group with channels in several languages, here showing a paddock interview before the race.' },
  { id: 'bulletin', cat: 'live', tag: 'News', image: S('mo-evening-bulletin'), title: 'Entertainment channels at news time', text: 'A general entertainment group where each channel shows its current programme, with an evening bulletin on screen.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('mo-basketball-final'), title: 'Basketball, game by game', text: 'Separate channels for each game, with the player showing the end screen after a summer-league matchup.' },
  { id: 'world-news', cat: 'live', tag: 'World news', image: S('mo-world-news'), title: 'International rolling news', text: 'A news category of non-stop channels, each with its current programme named next to the live picture.' },
  { id: 'replay-day', cat: 'sport', tag: 'Soccer', image: S('mo-replay-afternoon'), title: 'Full-match football replays', text: 'Another club-football replay channel, an afternoon match in progress and the scoreline across the top.' },
  { id: 'feature', cat: 'live', tag: 'Local TV', image: S('mo-local-feature'), title: 'A weekend feature on a local channel', text: 'A regional station airing a Saturday feature from a craft shop, with the next shows queued in the guide.' },
  { id: 'studio', cat: 'sport', tag: 'Sports TV', image: S('mo-sports-studio'), title: 'Numbered sports channels', text: 'A premium sports package listed channel by channel, with a studio analysis show on air in the player.' },
];

/** Movie & series posters for the marquee strip (artwork from the owner's image pool; titles are not claimed as included). */
export const posters = Array.from({ length: 17 }, (_, i) => `/images/posters/mo-poster-${String(i + 1).padStart(2, '0')}.webp`);

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1–3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'served regions' },
];

export const features = [
  { icon: 'spark', title: 'Crisp 4K and Full HD', text: 'Lots of channels and titles stream in 4K Ultra HD, the rest in Full HD. The result also depends on your device and [your internet speed](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A TV guide that works', text: 'The EPG loads into supported apps, so you see what is on now and next without flicking through channels one by one.' },
  { icon: 'devices', title: 'No extra gear to buy', text: 'Use a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login styles', text: 'Xtream Codes, an M3U link or a MAG portal, whichever your player prefers. [This article](/blog/choose-iptv-plan/) explains the differences.' },
  { icon: 'grid', title: 'Tidy channel groups', text: 'Sport, news, movies, kids and world TV are sorted by type and country, which keeps the [channel list](/channels/) easy to browse.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'Your [plan](/pricing/) sets how many devices stream together. Install the app on as many as you like.' },
  { icon: 'chat', title: 'People, not bots', text: 'Message the [support team](/support/) at any hour. A person looks at your setup and answers with a fix.' },
  { icon: 'gift', title: 'Free trial on request', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and connection before you pay.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Try it first', text: 'A [free trial](/free-trial/) lets you watch Motion IPTV on your own screen before paying.' },
  { icon: 'plans', title: 'Clear prices', text: '[Each plan](/pricing/) shows its total, its length and its screens. No contract, no surprise fees.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault blocks playback and support cannot fix it, the [refund policy](/refund-policy/) covers the first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for viewers in the USA, Canada and Europe, with channels collected from all over the world.' },
];
