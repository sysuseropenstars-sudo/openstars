import { PAGES } from '../../data/site-content';

export interface CompanyFact {
  label: string;
  value: string;
  href?: string;
  routerLink?: string;
}

export interface PortfolioCompany {
  slug: string;
  name: string;
  location: string;
  tagline: string;
  website: string;
  websiteLabel: string;
  logo: string;
  tags: string[];
  facts: CompanyFact[];
  paragraphs: string[];
  news: { title: string; routerLink: string }[];
}

const propsellPage = PAGES['companies'];

export const PORTFOLIO: PortfolioCompany[] = [
  {
    slug: 'propsell',
    name: 'Propsell',
    location: 'Pune, India',
    tagline: 'Vertical AI for the real estate industry.',
    website: 'https://propsell.si',
    websiteLabel: 'propsell.si',
    logo: '/images/propsell-logo.png',
    tags: ['Real estate', 'Vertical AI', 'Pune'],
    facts: [
      { label: 'Location', value: 'Pune, India' },
      { label: 'Industry', value: 'Real estate' },
      { label: 'Focus', value: 'Vertical AI' },
      { label: 'Built at', value: 'Openstars', routerLink: '/' },
      { label: 'People', value: 'Rajveer Dafle', routerLink: '/people/rajveer-dafle' },
    ],
    paragraphs: [propsellPage.lede ?? '', ...(propsellPage.blocks[0]?.paragraphs ?? [])].filter(Boolean),
    news: [
      {
        title: 'What Is a Vertical AI Company, and Why We Started With Real Estate',
        routerLink: '/stories/vertical-ai-and-propsell',
      },
    ],
  },
];

export function companyBySlug(slug: string): PortfolioCompany | undefined {
  return PORTFOLIO.find((company) => company.slug === slug);
}
