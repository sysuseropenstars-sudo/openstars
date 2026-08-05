export interface ArticleCard {
  category: string;
  title: string;
  href: string;
  imageUrl: string;
}

export interface LandingContent {
  hero: { eyebrow: string; title: string; lead: string[]; backgroundImageUrl: string };
  researchCards: ArticleCard[];
  featuredArticle: { title: string; excerpt: string; href: string; imageUrl: string };
  impact: { eyebrow: string; title: string; body: string; href: string };
  careers: { title: string; body: string; ctaLabel: string; href: string };
  locations: string[];
  connect: { title: string; socialLinks: { label: string; href: string }[] };
}

export const NAV_LINKS = [
  { label: 'Research', href: '#research' },
  { label: 'Models', href: '#models' },
  { label: 'Safety', href: '#safety' },
  { label: 'Publications', href: '#publications' },
  { label: 'About', href: '#about' },
  { label: 'Careers', href: '#careers' },
] as const;

export const FOOTER_LINKS = [
  {
    title: 'Research',
    links: [
      { label: 'Frontier Models', href: '#' },
      { label: 'Alignment', href: '#' },
      { label: 'Benchmarks', href: '#' },
      { label: 'Publications', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About OpenStars', href: '#' },
      { label: 'Our Labs', href: '#' },
      { label: 'Careers', href: '#careers' },
      { label: 'Contact', href: '#connect' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Open Datasets', href: '#' },
      { label: 'Model Cards', href: '#' },
      { label: 'Safety Reports', href: '#' },
      { label: 'Blog', href: '#' },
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
      'For over a decade, we have advanced the frontier of artificial intelligence — building models, benchmarks, and safety frameworks that shape how the world understands and deploys AI.',
      'We work with leading research institutions, enterprises, and policymakers to solve the most complex challenges in machine learning — from scalable training to alignment and responsible deployment.',
      'Our insights are shaped by world-class researchers, cutting-edge compute infrastructure, and a commitment to open science that benefits everyone.',
    ],
  },
  researchCards: [
    {
      category: 'Frontier Models',
      title: 'Scaling laws and the next generation of reasoning systems',
      href: '#',
      imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=450&fit=crop',
    },
    {
      category: 'Alignment',
      title: 'New approaches to scalable oversight for large language models',
      href: '#',
      imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=450&fit=crop',
    },
    {
      category: 'Benchmarks',
      title: 'OpenStars Eval Suite: measuring real-world AI capability and safety',
      href: '#',
      imageUrl: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=450&fit=crop',
    },
  ],
  featuredArticle: {
    title: 'What lies ahead for artificial general intelligence',
    excerpt:
      'Three OpenStars researchers discuss the challenges and opportunities for building AI systems that are capable, aligned, and beneficial — and why open research is essential to getting there.',
    href: '#',
    imageUrl:
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&h=600&q=80',
  },
  impact: {
    eyebrow: 'Open Research',
    title: 'Advancing AI for the public good',
    body: 'We are committed to sharing our research openly — publishing papers, releasing benchmarks, and partnering with universities and nonprofits to expand access to AI education and tools. Our open-weight models and safety evaluations are used by researchers in over 80 countries.',
    href: '#',
  },
  careers: {
    title: 'Join our research team',
    body: 'A career at OpenStars is an opportunity to work with remarkable people, tackle the most important questions in AI, and learn constantly. We welcome applications from outstanding graduates and experienced researchers.',
    ctaLabel: 'Explore careers',
    href: '#careers',
  },
  locations: ['San Francisco', 'London', 'Singapore', 'Tokyo', 'Zurich'],
  connect: {
    title: 'Connect with OpenStars',
    socialLinks: [
      { label: 'Twitter / X', href: '#' },
      { label: 'LinkedIn', href: '#' },
      { label: 'GitHub', href: '#' },
      { label: 'Hugging Face', href: '#' },
    ],
  },
};
