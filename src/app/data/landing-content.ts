export interface PortfolioItem {
  name: string;
  description: string;
  href: string;
  logoUrl: string;
}

export interface LandingContent {
  hero: { eyebrow: string; title: string; lead: string[]; backgroundImageUrl: string };
  portfolio: PortfolioItem[];
  careers: { title: string; body: string; ctaLabel: string; href: string };
}

/** Identity facts taken from the Openstars website brief. */
export const COMPANY = {
  legalName: 'Openstars Private Limited',
  alternateLegalName: 'Openstars Pvt. Ltd.',
  brandColors: {
    crimson: '#a51c30',
    black: '#000000',
    white: '#ffffff',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Careers', href: '#careers' },
] as const;

export const FOOTER_LINKS = [
  {
    title: 'Portfolio',
    links: [{ label: 'Propsell', href: 'https://aqariweb.netlify.app/#/login?returnUrl=%2Fsearch' }],
  },
  {
    title: 'Company',
    links: [
      { label: 'About OpenStars', href: '#' },
      { label: 'Careers', href: '#careers' },
    ],
  },
] as const;

export const LANDING_CONTENT: LandingContent = {
  hero: {
    eyebrow: 'Welcome to',
    title: 'OpenStars',
    backgroundImageUrl:
      'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1600&h=900&fit=crop',
    lead: [
      "Pushing the boundaries of applied artificial intelligence, we strive to offer products and services that best leverage the power of AI to solve our customer's needs.",
    ],
  },
  portfolio: [
    {
      name: 'Propsell',
      description:
        'An AI-powered real estate platform helping buyers and agents discover properties in Pune with intelligent search and personalized recommendations.',
      href: 'https://aqariweb.netlify.app/#/login?returnUrl=%2Fsearch',
      logoUrl: '/images/PropnutlogoBlue.png',
    },
  ],
  careers: {
    title: 'Join our team',
    body: 'A career at OpenStars is an opportunity to work with remarkable people, tackle the most important questions in AI, and learn constantly. We welcome applications from outstanding graduates and experienced professionals.',
    ctaLabel: 'Explore careers',
    href: '#careers',
  },
};
