/**
 * Site navigation. An item with `children` becomes a dropdown on desktop
 * (and a plain list of links inside the mobile menu).
 */
export const mainNav = [
  { href: '/', label: 'Home' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/features/', label: 'Features' },
  { href: '/channels/', label: 'Channels' },
  { href: '/installation/', label: 'Setup Guides' },
  { href: '/reseller/', label: 'Reseller' },
  {
    label: 'Support',
    href: '/support/',
    children: [
      { href: '/support/', label: 'Support centre', text: 'Help with logins, playback and setup' },
      { href: '/faq/', label: 'FAQ', text: 'Quick answers before you order' },
      { href: '/devices/', label: 'Devices', text: 'Screens and boxes that run Motion IPTV' },
      { href: '/blog/', label: 'Blog', text: 'Long IPTV guides' },
      { href: '/contact/', label: 'Contact', text: 'Write to the team any time' },
    ],
  },
];

/** Extra links shown only in the mobile menu. */
export const mobileExtraNav = [
  { href: '/free-trial/', label: 'Free trial' },
  { href: '/about-us/', label: 'About us' },
];

export const footerNav = [
  {
    title: 'Service',
    links: [
      { href: '/pricing/', label: 'Plans & pricing' },
      { href: '/free-trial/', label: 'Free trial' },
      { href: '/features/', label: 'Features' },
      { href: '/channels/', label: 'Channels' },
      { href: '/devices/', label: 'Devices' },
      { href: '/order/', label: 'Order form' },
    ],
  },
  {
    title: 'Set up',
    links: [
      { href: '/installation/firestick/', label: 'Firestick' },
      { href: '/installation/samsung-tv/', label: 'Samsung TV' },
      { href: '/installation/lg-tv/', label: 'LG TV' },
      { href: '/installation/apple-tv/', label: 'Apple TV' },
      { href: '/installation/mag/', label: 'MAG box' },
      { href: '/installation/', label: 'All setup guides' },
    ],
  },
  {
    title: 'Help',
    links: [
      { href: '/support/', label: 'Support centre' },
      { href: '/faq/', label: 'FAQ' },
      { href: '/blog/', label: 'Blog' },
      { href: '/contact/', label: 'Contact' },
      { href: '/reseller/', label: 'Resellers' },
      { href: '/about-us/', label: 'About Motion IPTV' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/terms-of-service/', label: 'Terms of Service' },
      { href: '/privacy-policy/', label: 'Privacy Policy' },
      { href: '/refund-policy/', label: 'Refund Policy' },
      { href: '/dmca/', label: 'DMCA' },
    ],
  },
];
