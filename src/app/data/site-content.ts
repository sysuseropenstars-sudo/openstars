export const COMPANY = {
  legalName: 'Openstars Private Limited',
  alternateLegalName: 'Openstars Pvt. Ltd.',
  brandColors: {
    crimson: '#a51c30',
    black: '#000000',
    white: '#ffffff',
  },
} as const;

export interface TextLink {
  label: string;
  routerLink?: string;
  href?: string;
}

export interface ContentBlock {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
  links?: TextLink[];
}

export interface SitePage {
  title: string;
  kicker?: string;
  lede?: string;
  image?: string;
  blocks: ContentBlock[];
  cta?: TextLink;
}

export interface Story {
  slug: string;
  kind: 'Idea' | 'Impact' | 'Insight';
  title: string;
  imageLine: string;
  image: string;
  blocks: ContentBlock[];
}

export interface Person {
  slug: string;
  name: string;
  role: string;
  title: string;
  bio: string[];
  links?: TextLink[];
  companies?: string[];
}

export interface NavItem {
  label: string;
  routerLink: string;
  children?: TextLink[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', routerLink: '/' },
  {
    label: 'About',
    routerLink: '/about',
    children: [
      { label: 'Our Charter', routerLink: '/about/charter' },
      { label: 'What Happens at Openstars', routerLink: '/about/what-happens' },
      { label: 'FAQ', routerLink: '/about/faq' },
    ],
  },
  {
    label: 'Programs',
    routerLink: '/programs',
    children: [
      { label: 'Venture Studio', routerLink: '/programs/venture-studio' },
      { label: 'Si for Organizations', routerLink: '/programs/organisations' },
      { label: 'Si for High Schools', routerLink: '/programs/high-schools' },
    ],
  },
  { label: 'Companies', routerLink: '/companies' },
  { label: 'People', routerLink: '/people' },
  {
    label: 'Resources',
    routerLink: '/resources',
    children: [
      { label: 'Project Circle', routerLink: '/resources/project-circle' },
      { label: 'Newsletter', routerLink: '/resources/newsletter' },
      { label: 'For Investors', routerLink: '/resources/investors' },
      { label: 'Launch News', routerLink: '/resources/launch-news' },
    ],
  },
  { label: 'Careers', routerLink: '/careers' },
];

export const HOME = {
  hero: [
    "From 2025, Openstars started working toward Super Intelligence. That's a long journey, and nobody gets there alone, so our goal in the meantime is simple: help the people and organizations we work with be in dramatically better shape than when they arrived.",
    'For a company, that means working systems and a team that knows how to use them. For a student, it means being able to think and build with Ai, not just read about it. For a founder, it means a product and first customers.',
  ],
  newsletter: {
    eyebrow: 'Featured Newsletter',
    title: "Insights to navigate what's next",
    body: 'Sharper decisions start with The CEO Shortlist, a bimonthly newsletter of our best ideas for the C-suite.',
  },
  careers: {
    eyebrow: 'Careers',
    title: 'Looking for your next move?',
    body: 'We look for people who are energized by the same things as our clients: bold thinking, real impact, and the courage to move first.',
    cta: 'Explore Careers',
  },
  impact: {
    eyebrow: 'Societal impact',
    title: 'Sharing our best to help more people succeed',
    program: 'Ai for High Schools',
    line: "The world moves fast. Don't just keep pace. Stay ahead.",
  },
};

export const STORIES: Story[] = [
  {
    slug: 'from-artificial-to-super-intelligence',
    kind: 'Idea',
    title: 'From Artificial to Super Intelligence',
    imageLine: "AI helps us do tasks. Si will do the work. Here's what changes in between.",
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&q=80',
    blocks: [
      {
        paragraphs: [
          'A few years ago, AI meant a chatbot that could finish your sentences. Today it writes code, reads contracts, plans trips and runs small businesses\' back offices. Most of us barely blinked.',
          "That's the thing about this shift: it doesn't arrive with a headline. It arrives as a feature you start using on a Tuesday.",
        ],
      },
      {
        heading: 'What AI is, and what Si is',
        paragraphs: [
          "Today's Artificial Intelligence is mostly narrow. It's very good at specific jobs when you point it at them: summarise this, translate that, draft this email. You ask, it answers, and you stay in charge of everything around it.",
          "Super Intelligence is something different. It's the point where machine intelligence matches and then goes beyond human ability across almost every field, not just one task at a time. It doesn't just answer the question you asked. It works out which question to ask.",
          "Nobody can tell you the date. We're not going to pretend we can either.",
        ],
      },
      {
        heading: 'The shift is already underway',
        paragraphs: [
          "Look at how the tools themselves have changed. They used to wait for one prompt and give one reply. Now they take a goal, break it into steps, use other software, check their own work and come back when they're done. That's a very different relationship. It's closer to delegating to a colleague than operating a tool.",
        ],
      },
      {
        heading: 'What changes when intelligence gets cheap',
        paragraphs: [
          'For most of history, intelligence has been the scarce thing. Good analysts, good engineers, good doctors: all hard to find and expensive to hire. When intelligence becomes abundant, a lot of assumptions break at once:',
        ],
        list: [
          'A small team can do what a large company did.',
          'The advantage moves from having answers to asking better questions.',
          'Judgment, taste and responsibility become valuable skills.',
          'Organizations that learn to work alongside Si will pull ahead of those that just buy it.',
        ],
      },
      {
        heading: 'Why this matters',
        paragraphs: [
          "It would be easy to treat all this as someone else's story, something happening in a few labs far away. We don't see it that way. The outcomes will reach every school, every factory and every shop. So the people living with those outcomes should help shape them.",
          "That's why Openstars exists. We build companies that apply AI to industries, we help organizations get ready, and we teach youngsters and founders to think with these tools instead of around them.",
        ],
      },
      {
        heading: "What we'd suggest you do now",
        paragraphs: ["You don't need to predict the future. You need to get comfortable with it:"],
        list: [
          'Use the tools every day, on real work, not toy examples.',
          "Notice where you're still doing steps a machine could handle, and hand them over.",
          'Spend the time you save on the parts only you can do: deciding, caring, being accountable.',
        ],
      },
      {
        paragraphs: [
          "The road from AI to Si will be long and uneven. The people who walk it with their eyes open will be the ones who benefit most. We'd like you to be one of them.",
        ],
      },
    ],
  },
  {
    slug: 'we-stopped-reading',
    kind: 'Idea',
    title: 'We Stopped Reading. What Comes Next?',
    imageLine: "People now upload a one-page document to an AI just to understand it. It's useful. It's also a signal.",
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1600&q=80',
    blocks: [
      {
        paragraphs: [
          'Here\'s something you\'ve probably seen, or done yourself. A person gets a two-page document, a tenancy agreement, a bank letter, a circular. They don\'t read it. They upload it to an AI model and ask, "What does this say?"',
          'It works. The summary is good. It saves ten minutes. And almost nobody feels bad about it.',
          "We don't either. But we think it tells us something important about where we're headed.",
        ],
      },
      {
        heading: 'How it happened so fast',
        paragraphs: [
          "We've always handed off thinking to tools. Calculators took arithmetic. Maps took navigation. Search took memory. Each time, we lost a small skill and gained a lot of time.",
          "AI is the first tool that handles understanding. Reading, comparing, summarising, deciding what matters. That's the part we used to think was ours.",
          "And the habit builds quietly. First you ask AI to explain the hard document. Then the medium one. Then you notice you're doing it with simple ones too, because it's easier and it's right there.",
        ],
      },
      {
        heading: "What's good about it",
        paragraphs: ["Let's be fair. This is a huge gain for a lot of people:"],
        list: [
          "Someone who's never understood legal language can finally follow a contract.",
          'Someone reading in their second or third language gets help instantly.',
          'Busy people get their time back.',
        ],
      },
      {
        paragraphs: ['Access to understanding has never been this widely shared. That matters.'],
      },
      {
        heading: "What's quietly at risk",
        paragraphs: [
          "The danger isn't that AI gets it wrong sometimes, though it does. It's what happens to us if we stop doing the work:",
        ],
        list: [
          'We lose the habit of attention. Reading closely is how you notice the one odd clause or the missing number.',
          'We lose the ability to check. If you never read the original, you can\'t tell when the summary is off.',
          'We start trusting by default. A confident answer feels like a correct one.',
          "Skills we don't use fade. That's not a moral point, just how brains work.",
        ],
      },
      {
        heading: "What's next",
        paragraphs: [
          'The step after "AI explains it to me" is already here: "AI handles it for me." It reads the document, replies to the email, books the meeting, files the form. We\'ll be asked to approve a lot of things we haven\'t looked at.',
          "That's fine for low-stakes work. For the big decisions, it raises a real question: who is actually deciding?",
        ],
      },
      {
        heading: 'A simple rule we use ourselves',
        paragraphs: [
          'Read first, then ask. Spend two minutes with the document yourself, form your own view, then use AI to check it, deepen it or catch what you missed. You still get most of the speed, and you keep the muscle.',
          "We teach this in our programs, to students and to teams. In a world with Si, the most valuable people won't be those who can get answers fastest. They'll be those who still know what to ask, and can tell when the answer is wrong.",
          "Use AI. Use it a lot. Just don't let it take the part of you that thinks.",
        ],
      },
    ],
  },
  {
    slug: 'sixteen-year-olds-built-apps',
    kind: 'Impact',
    title: 'Sixteen-Year-Olds Built Apps in One Lunch',
    imageLine: "We ran a live no-code building sprint with high school students. Here's what happened.",
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1600&q=80',
    blocks: [
      {
        paragraphs: [
          'We wanted to test a simple idea: if you hand high school students tools and a problem, how far can they get in a single session?',
          "So we ran a workshop, with 75+ students from a school, in Pune. We opened with one sentence: by the end of today, you'll have built something that works.",
        ],
      },
      {
        heading: 'The sprint',
        paragraphs: [
          'We split the students into teams and gave each team a problem from their own world, such as a canteen queue, a lost-and-found board, a study planner and more. Then we walked them through building an application, live, with no-code tools and AI, with no programming required.',
          'Within the first 3 minutes we had working screens. By the end, teams had a running application and showed it to the room.',
          'What surprised us wasn\'t the speed. It was how quickly the students moved from "I can\'t do this" to "what if we added...?" That shift is the whole point.',
        ],
      },
      {
        heading: 'What we noticed',
        list: [
          "Students don't lack ideas. They lack permission. Once they saw that building was within reach, ideas came fast.",
          "Good questions beat technical skill. The strongest teams weren't the most technical. They were the ones who defined the problem clearly.",
          "Mistakes became part of the process. A broken screen wasn't a failure, just the next thing to fix.",
          'They built for people they knew. Real users made the work feel real.',
        ],
      },
      {
        heading: 'Thinking big and doing big',
        paragraphs: [
          'We talked with the students about two habits that we think matter more than any single tool.',
          'Think big. Not because every idea will be huge, but because the size of your thinking sets the ceiling on your doing. A student who thinks "I could fix this for my whole school" behaves very differently from one who thinks "I could finish this assignment."',
          'Do big. Thinking big without doing is just daydreaming. The only way to know if an idea works is to build a version of it, today, however rough.',
          'We asked them to hold both. Aim high, and start small enough to start now.',
        ],
      },
      {
        heading: 'Why we do this',
        paragraphs: [
          "The students in that room will be adults in a world shaped by Super Intelligence. They'll work with it, build it and decide how it's used. The earlier they learn that these tools are theirs to use, the better the future looks.",
          'This workshop is a small version of our Ai for Highschools. We run this program as part of our societal impact.',
        ],
        links: [{ label: 'Ai for Highschools', routerLink: '/programs/high-schools' }],
      },
      {
        heading: 'Want this at your school?',
        paragraphs: [
          "If you teach, run a school or lead a student community and want us to run a session, get in touch. We'd love to bring it to your students.",
        ],
        links: [{ label: 'Get in touch', routerLink: '/contact' }],
      },
    ],
  },
  {
    slug: 'vertical-ai-and-propsell',
    kind: 'Insight',
    title: 'What Is a Vertical AI Company, and Why We Started With Real Estate',
    imageLine: "General AI is for everyone. Vertical AI is for someone in particular. Here's how it works, and how Propsell is doing it.",
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80',
    blocks: [
      {
        paragraphs: [
          "Most of the AI conversation is about general-purpose models: one system that can do a bit of everything. That's powerful. But most businesses don't want a bit of everything. They want one specific job done really well.",
          "That's the gap vertical AI fills.",
        ],
      },
      {
        heading: 'What is a vertical AI company?',
        paragraphs: [
          "A vertical AI company builds AI for one industry, not for everyone. It's trained on that industry's data, built around that industry's workflows and speaks that industry's language.",
          'Think of the difference between a general-purpose assistant and a specialist who has worked in your field for ten years. Both are smart. Only one already knows how your business runs.',
        ],
      },
      {
        heading: 'How a vertical AI company works',
        list: [
          'Pick an industry and go deep. Learn how work really happens, where time is lost and where decisions get stuck.',
          "Find the repeating work. Look for tasks done hundreds of times a week by people who'd rather be doing something else.",
          'Build AI into the workflow, not beside it. The tool lives where the work already happens, so nobody has to change their habits.',
          'Learn from every customer. Each deployment makes the product sharper for the next one.',
          'Stay accountable to the outcome. Success isn\'t "people used the AI." It\'s "deals closed faster" or "hours saved."',
        ],
      },
      {
        heading: "Why we're doing it",
        paragraphs: [
          "Si won't arrive as one thing. It will show up inside industries, one workflow at a time. Building vertical AI companies is one of the most practical ways we know to move toward it, while being useful today.",
        ],
      },
      {
        heading: 'Our first: Propsell',
        paragraphs: [
          'Propsell is the first vertical AI company built at OpenStars, and it works with the real estate industry.',
          "Real estate runs on conversations, follow-ups, site visits and paperwork. A huge share of that is repetitive, and a lot of leads go cold simply because nobody got back in time. That's exactly the kind of problem vertical AI is good at.",
        ],
        links: [{ label: 'Propsell', routerLink: '/companies' }],
      },
      {
        heading: "What's next",
        paragraphs: [
          'Over time we want Propsell to be the system real estate teams run their sales on, not just a tool they try.',
        ],
      },
      {
        heading: 'More verticals will follow',
        paragraphs: [
          "Propsell is the first, not the last. We'll keep choosing industries where deep focus and good AI can make a real difference, and building companies around them.",
          'If you work in real estate and want to see Propsell in action, or you run a business in another industry and think it needs a vertical AI of its own, get in touch.',
        ],
        links: [{ label: 'Get in touch', routerLink: '/contact' }],
      },
    ],
  },
  {
    slug: 'salesforce-partner',
    kind: 'Insight',
    title: 'Helping a Salesforce Partner Sell the Next Generation of Salesforce',
    imageLine: "How we automated a Salesforce implementation partner's delivery workflows, and turned them into an agentic-AI-ready team.",
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80',
    blocks: [
      {
        heading: 'The client',
        paragraphs: [
          'A company with a 200+ employee size that implements Salesforce for other companies. They set up systems, configure them, migrate data and train teams, work that takes time and a lot of careful steps.',
        ],
      },
      {
        heading: 'The problem',
        paragraphs: ['Their delivery process was strong, but heavily manual:'],
        list: [
          'Configuration steps were repeated by hand across clients.',
          "Testing and handover relied on checklists and people's memory.",
          'Senior consultants spent too much time on routine work.',
        ],
      },
      {
        paragraphs: [
          "At the same time, clients had started asking: can you build us Salesforce with AI agents in it? The firm wanted to say yes, but didn't yet have the tools or the people to deliver it confidently.",
        ],
      },
      {
        heading: 'What we did',
        paragraphs: ['We worked with their team in three stages.'],
        list: [
          'Map the work. We sat with their consultants and documented how an implementation actually runs, from first call to handover, and marked every repeatable step.',
          'Automate the delivery. We built AI-assisted workflows for the repeatable parts: requirement capture and documentation, configuration steps, test case generation, and handover notes. Consultants stayed in control. The AI did the first pass, and they reviewed and refined.',
          'Make them agentic-ready. We trained their team on how agentic AI works inside Salesforce, how to scope it for clients, and how to deliver it safely. We also helped them shape a clear offering they could take to market.',
        ],
      },
      {
        heading: 'What changed for them',
        paragraphs: [
          "They went from a firm that implements Salesforce to a firm that implements intelligent Salesforce, with faster delivery, a new offering and a team confident to sell it. And the process we built isn't tied to one project. It carries into every client they take on.",
        ],
      },
      {
        heading: 'The lesson',
        paragraphs: [
          "Most organizations don't need a giant AI transformation. They need to take one real workflow, automate it properly and train the people around it. Do that once and the second one is much easier.",
          "That's what our Si for Organisations program is for. If your team does work that follows a pattern, get in touch.",
        ],
        links: [
          { label: 'Si for Organisations', routerLink: '/programs/organisations' },
          { label: 'Get in touch', routerLink: '/contact' },
        ],
      },
    ],
  },
];

export const PEOPLE: Person[] = [
  {
    slug: 'rajveer-dafle',
    name: 'Rajveer Dafle',
    role: 'Chairperson',
    title: 'Managing Director & CEO',
    bio: [
      'Rajveer Dafle is MD and CEO at Openstars Pvt. Ltd. He is also a co-founder & partner at Pratiroop LLP, a firm that provides architecture planning and engineering, and he is a RERA-registered broker working in the residential markets of Pune and Dubai. Prior to that, his first company, Warden Startup School, has helped more than 100 aspiring founders build their companies. He also hosts AI workshops for high school students and corporates. Rajveer holds an IB in Business Administration from Pune University.',
    ],
    links: [
      { label: 'rajveerdafle.com', href: 'https://rajveerdafle.com' },
      { label: 'Linkedin' },
      { label: 'Instagram' },
    ],
    companies: ['Openstars', 'Propsell', 'Pratiroop', 'Warden Startup School'],
  },
  {
    slug: 'abdul-shaikh',
    name: 'Abdul Qadir Shaikh',
    role: 'Co-founder',
    title: 'Chief Technology Officer',
    bio: [
      "Abdul Shaikh is Co-founder and CTO at Openstars Pvt. Ltd. He has spent more than five years working in tech, and what drives him is building technology that is human-centred. Abdul's curiosity runs toward robotics and has contributed over years. Abdul holds a BE in Mechanical Engineering from Pune University.",
    ],
  },
];

export const PAGES: Record<string, SitePage> = {
  about: {
    kicker: 'About',
    title: 'About Openstars',
    lede: 'Our charter, how the work actually happens, and answers to the questions people ask first.',
    blocks: [
      {
        links: [
          { label: 'Our Charter', routerLink: '/about/charter' },
          { label: 'What Happens at Openstars', routerLink: '/about/what-happens' },
          { label: 'FAQ', routerLink: '/about/faq' },
        ],
      },
    ],
  },
  charter: {
    kicker: 'About',
    title: 'Our Charter',
    lede: 'We are building toward Super Intelligence, and we intend to get there by being useful along the way.',
    blocks: [
      {
        paragraphs: [
          'Super Intelligence (Si) is the point where machine intelligence matches and then surpasses what humans can do across almost every field. We believe it’s coming, and that it will be one of the biggest shifts our world has ever seen.',
          'We also believe it shouldn’t be built only in a few labs in a few countries. It needs builders, companies, schools and leaders from places like Pune, from India, and from everywhere else that will live with the outcome. Openstars exists to be one of those hands on the wheel.',
        ],
      },
      {
        heading: 'What we believe',
      },
      {
        heading: 'Si is a direction, not a product launch.',
        paragraphs: [
          'Nobody will wake up one morning to a finished Si. It will be built step by step, by thousands of teams, one real problem at a time. We choose to be among the teams doing that work.',
        ],
      },
      {
        heading: 'Real use comes before big claims.',
        paragraphs: [
          'We don’t talk about the future without shipping something today. Every company we build and every program we run has to work for an impact on humanity.',
        ],
      },
      {
        heading: 'People matter more than models.',
        paragraphs: [
          'Intelligence is only useful when people know how to use it. That’s why we train, mentor and coach as seriously as we build. An organization that understands Si will always beat one that just buys it.',
        ],
      },
      {
        heading: 'Start young, start early.',
        paragraphs: [
          'The people who will shape Si are in school right now. We’d rather meet them in Class 9 than in their first job.',
        ],
        links: [{ label: 'Ai for Highschools', routerLink: '/programs/high-schools' }],
      },
      {
        heading: 'Build with care.',
        paragraphs: [
          'Power without responsibility is how good technology goes bad. We commit to being honest about what our systems can and can’t do, and to saying no to work that harms people.',
        ],
      },
      {
        heading: 'How we work',
        paragraphs: ['We work in three ways, and each one feeds the others:'],
        list: [
          'We help organizations get ready for a world with Si, and put it to work.',
          'We build companies that apply AI to industries, starting with the problems we know well.',
          'We teach, from high school classrooms to founders just getting started.',
        ],
      },
      {
        heading: 'Our promise',
        paragraphs: [
          'We’ll be direct about what we’re doing, patient about how long it takes, and generous with what we learn. We won’t pretend to have all the answers. We’ll keep building, keep teaching, and keep moving toward Si.',
          'If that sounds like the kind of work you want to be part of, we’d like to hear from you.',
        ],
        links: [{ label: 'Get in touch', routerLink: '/contact' }],
      },
    ],
  },
  'what-happens': {
    kicker: 'About',
    title: 'What Happens at OpenStars?',
    lede: 'People often ask us what we actually do all day. Here’s the honest overview: how we work, what each program looks like, and what you get from being part of OpenStars.',
    blocks: [
      {
        heading: 'Three Ways In',
        paragraphs: [
          'Venture Studio. We build Vertical Ai companies from scratch. We pick a problem, build the first product, find the first customers and grow it into a business of its own. Propsell came out of this process. Founders can join as co-founders, be backed, or apply with their own idea.',
          'Si for Organisations. We work inside your team, learn how your work actually runs, and build and train around it. It runs over a couple of months, and you finish with working Si systems and people who can run them without us.',
          'Si for Highschools. A hands-on program for students in 6th-10th, run as weekend cohorts. Students build projects, we run this program under our societal impact.',
        ],
        links: [
          { label: 'Venture Studio', routerLink: '/programs/venture-studio' },
          { label: 'Si for Organisations', routerLink: '/programs/organisations' },
          { label: 'Si for Highschools', routerLink: '/programs/high-schools' },
        ],
      },
      {
        heading: 'Build Sprints',
        paragraphs: [
          'Everything at OpenStars runs in short, focused sprints. Every two weeks, each team sets a clear goal, builds toward it and shows what they have. We’d rather you ship something small this week than plan something big for next quarter.',
          'The effect is simple: you can’t hide behind plans. By the end, you have something that works.',
        ],
      },
      {
        heading: 'Mentorship',
        paragraphs: [
          'A lot of the real work happens in one-on-one sessions. Our founders and mentors sit down with each team every two weeks and with individuals whenever they need it. What you talk about depends on where you are. Early on it’s usually “what’s the real problem?” Later it’s “how do we get this in front of customers?”',
          'We’re hands-on. We build alongside you, not above you.',
        ],
      },
      {
        heading: 'Real Problems, Real Customers',
        paragraphs: [
          'We don’t believe in learning Si on made-up case studies. Organizations work on their own live challenges. Students solve problems from their own school, city or family. Studio companies are built around real customers from the start.',
          'When we can, we also open our own network and help our teams land their first pilots. Early customers are the best source of honest feedback.',
        ],
      },
      {
        heading: 'Showcase Days',
        paragraphs: [
          'At the end of each program, teams present what they built. It’s the finish line, and it’s also a very good reason to get things done.',
        ],
      },
      {
        heading: 'Community',
        paragraphs: ['Once you’ve worked with OpenStars, you stay part of it.'],
        list: [
          'Peers. The people in your cohort are often the most useful connections you’ll make.',
          'Guest talks. We regularly invite founders, builders and researchers to speak candidly about what actually worked and what didn’t.',
          'Open door. Come back with questions anytime. Our mentorship doesn’t end when the program does.',
          'Alumni network. Students, founders and organizations from past programs help each other with introductions, ideas and honest feedback.',
        ],
      },
      {
        heading: 'Companies',
        paragraphs: [
          'The companies we build become part of the OpenStars family, sharing talent, tools and lessons. You can see them on our Companies page. Right now that’s Propsell, and more are on the way.',
        ],
        links: [{ label: 'Companies', routerLink: '/companies' }],
      },
      {
        heading: 'Resources',
        list: [
          'Startup School: free learning for people starting up.',
          'Newsletter: what we’re learning.',
          'Launch News: what’s shipping from OpenStars and our companies.',
          'For Investors: an open look at what we’re building and why.',
        ],
        links: [
          { label: 'Newsletter', routerLink: '/resources/newsletter' },
          { label: 'Launch News', routerLink: '/resources/launch-news' },
          { label: 'For Investors', routerLink: '/resources/investors' },
        ],
      },
      {
        heading: 'Want in?',
        paragraphs: ['Whether you’re running an organization, building a company, teaching a class or in one.'],
        links: [{ label: 'Get in touch', routerLink: '/contact' }],
      },
    ],
  },
  faq: {
    kicker: 'About',
    title: 'Frequently Asked Questions',
    blocks: [
      { heading: 'About OpenStars' },
      {
        heading: 'What is OpenStars?',
        paragraphs: ['This.'],
        links: [{ label: 'What happens at Openstars', routerLink: '/about/what-happens' }],
      },
      {
        heading: 'What does “Si” mean?',
        paragraphs: ['Si is short for Super Intelligence. You’ll find the longer story on our charter page.'],
        links: [{ label: 'Our Charter', routerLink: '/about/charter' }],
      },
      {
        heading: 'Are you building Si yourselves?',
        paragraphs: [
          'Not on our own, and we won’t pretend otherwise. Si will be built by many teams over many years. We’re one of them, focused on the part we’re best placed to do: applying Si to real problems, training people to use it well, and building companies around it.',
        ],
      },
      {
        heading: 'Who’s behind OpenStars?',
        paragraphs: ['Our founders are Rajveer Dafle and Abdul Shaikh. You can read more about them on our People page.'],
        links: [{ label: 'People', routerLink: '/people' }],
      },
      { heading: 'Programs' },
      {
        heading: 'Who is Si for Organisations meant for?',
        paragraphs: [
          'Companies, institutions and teams that want to use Si but aren’t sure where to start, or have started and aren’t getting results.',
        ],
      },
      {
        heading: 'Do we need technical people on our team?',
        paragraphs: [
          'No. We work with whatever team you have and train them along the way. Part of the goal is that you can run things without us when we’re done.',
        ],
      },
      {
        heading: 'What does the Venture Studio actually do?',
        paragraphs: [
          'We pick real problems, build products for them and turn those products into companies. Propsell is our first portfolio company. Founders can join as co-founders, get backed by us, or apply with their own idea.',
        ],
        links: [{ label: 'Venture Studio', routerLink: '/programs/venture-studio' }],
      },
      {
        heading: 'Can my school or child join Si for Highschools?',
        paragraphs: [
          'Yes. The program is for students in 6th-10th grade, and it’s run as school partnerships on weekend cohorts. Schools can invite us in or apply as a partner, and parents can register interest.',
        ],
        links: [{ label: 'Si for Highschools', routerLink: '/programs/high-schools' }],
      },
      {
        heading: 'Do students need to know coding?',
        paragraphs: ['No. Curiosity matters more than experience. We start from the basics and build up through projects.'],
      },
      { heading: 'Working with us' },
      {
        heading: 'How much do your programs cost?',
        paragraphs: [
          'It depends on the program and the size of your team. For Si for Organisations, pricing is scoped to your needs after an initial conversation. For Si for Highschools, contact us. The Startup School resources are free.',
        ],
        links: [{ label: 'Get in touch', routerLink: '/contact' }],
      },
      {
        heading: 'How do I get started?',
        paragraphs: [
          'Send us a message through Get in touch. Tell us who you are and what you’re trying to do, and we’ll reply within 48hrs.',
        ],
        links: [{ label: 'Get in touch', routerLink: '/contact' }],
      },
      { heading: 'Investors and careers' },
      {
        heading: 'Are you raising funds?',
        paragraphs: ['Our For Investors page has the latest. If you’d like to talk, reach out through Get in touch.'],
        links: [
          { label: 'For Investors', routerLink: '/resources/investors' },
          { label: 'Get in touch', routerLink: '/contact' },
        ],
      },
      {
        heading: 'Are you hiring?',
        paragraphs: ['We’re always interested in good people. See Careers for open roles and how we work.'],
        links: [{ label: 'Careers', routerLink: '/careers' }],
      },
    ],
  },
  programs: {
    kicker: 'Programs',
    title: 'Programs',
    lede: 'Three ways to work with Openstars. Each one feeds the others.',
    blocks: [
      {
        links: [
          { label: 'Venture Studio', routerLink: '/programs/venture-studio' },
          { label: 'Si for Organizations', routerLink: '/programs/organisations' },
          { label: 'Si for High Schools', routerLink: '/programs/high-schools' },
        ],
      },
    ],
  },
  'venture-studio': {
    kicker: 'Programs',
    title: 'Venture Studio',
    lede: 'We build Vertical Ai companies from scratch. We pick a problem, build the first product, find the first customers and grow it into a business of its own.',
    blocks: [
      {
        paragraphs: [
          'Propsell came out of this process. Founders can join as co-founders, be backed, or apply with their own idea.',
          'We pick real problems, build products for them and turn those products into companies. Propsell is our first portfolio company.',
        ],
        links: [
          { label: 'Propsell', routerLink: '/companies' },
          { label: 'How we work', routerLink: '/about/what-happens' },
          { label: 'Get in touch', routerLink: '/contact' },
        ],
      },
    ],
  },
  organisations: {
    kicker: 'Programs',
    title: 'Si for Organizations',
    lede: 'We work inside your team, learn how your work actually runs, and build and train around it. It runs over a couple of months, and you finish with working Si systems and people who can run them without us.',
    blocks: [
      {
        paragraphs: [
          'Companies, institutions and teams that want to use Si but aren’t sure where to start, or have started and aren’t getting results.',
          'No. We work with whatever team you have and train them along the way. Part of the goal is that you can run things without us when we’re done.',
          'Pricing is scoped to your needs after an initial conversation.',
          'Most organizations don’t need a giant AI transformation. They need to take one real workflow, automate it properly and train the people around it. Do that once and the second one is much easier.',
          'That’s what our Si for Organisations program is for. If your team does work that follows a pattern, get in touch.',
        ],
        links: [
          { label: 'Salesforce partner case study', routerLink: '/stories/salesforce-partner' },
          { label: 'Get in touch', routerLink: '/contact' },
        ],
      },
    ],
  },
  'high-schools': {
    kicker: 'Programs',
    title: 'Si for High Schools',
    lede: 'A hands-on program for students in 6th-10th, run as weekend cohorts. Students build projects. We run this program under our societal impact.',
    blocks: [
      {
        paragraphs: [
          'The world moves fast. Don’t just keep pace. Stay ahead.',
          'Sharing our best to help more people succeed.',
          'Yes. The program is for students in 6th-10th grade, and it’s run as school partnerships on weekend cohorts. Schools can invite us in or apply as a partner, and parents can register interest.',
          'No. Curiosity matters more than experience. We start from the basics and build up through projects.',
          'The people who will shape Si are in school right now. We’d rather meet them in Class 9 than in their first job.',
        ],
        links: [
          { label: 'Sixteen-year-olds built apps in one lunch', routerLink: '/stories/sixteen-year-olds-built-apps' },
          { label: 'Get in touch', routerLink: '/contact' },
        ],
      },
    ],
  },
  companies: {
    kicker: 'Companies',
    title: 'Propsell',
    lede: 'Propsell is the first vertical AI company built at OpenStars, and it works with the real estate industry.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80',
    blocks: [
      {
        paragraphs: [
          'Real estate runs on conversations, follow-ups, site visits and paperwork. A huge share of that is repetitive, and a lot of leads go cold simply because nobody got back in time. That’s exactly the kind of problem vertical AI is good at.',
          'Over time we want Propsell to be the system real estate teams run their sales on, not just a tool they try.',
          'Propsell is the first, not the last. We’ll keep choosing industries where deep focus and good AI can make a real difference, and building companies around them.',
          'The companies we build become part of the OpenStars family, sharing talent, tools and lessons. Right now that’s Propsell, and more are on the way.',
          'If you work in real estate and want to see Propsell in action, or you run a business in another industry and think it needs a vertical AI of its own, get in touch.',
        ],
        links: [
          { label: 'Read the insight', routerLink: '/stories/vertical-ai-and-propsell' },
          {
            label: 'propsell.si',
            href: 'https://propsell.si',
          },
          { label: 'Get in touch', routerLink: '/contact' },
        ],
      },
    ],
  },
  resources: {
    kicker: 'Resources',
    title: 'Resources',
    blocks: [
      {
        list: [
          'Startup School: free learning for people starting up.',
          'Newsletter: what we’re learning.',
          'Launch News: what’s shipping from OpenStars and our companies.',
          'For Investors: an open look at what we’re building and why.',
        ],
        links: [
          { label: 'Project Circle', routerLink: '/resources/project-circle' },
          { label: 'Newsletter', routerLink: '/resources/newsletter' },
          { label: 'For Investors', routerLink: '/resources/investors' },
          { label: 'Launch News', routerLink: '/resources/launch-news' },
        ],
      },
    ],
  },
  'project-circle': {
    kicker: 'Resources',
    title: 'Project Circle',
    blocks: [],
  },
  'launch-news': {
    kicker: 'Resources',
    title: 'Launch News',
    lede: 'What’s shipping from OpenStars and our companies.',
    blocks: [
      {
        links: [{ label: 'Companies', routerLink: '/companies' }],
      },
    ],
  },
  investors: {
    kicker: 'Resources',
    title: 'Resources for Investors',
    lede: 'For Investors: an open look at what we’re building and why.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80',
    blocks: [
      {
        paragraphs: [
          'To see a portfolio of Openstars companies, visit the Companies page.',
          'Propsell is the first company in that portfolio. It is a vertical AI company for real estate.',
          'If you’d like to talk, reach out through Get in touch.',
        ],
        links: [
          { label: 'Propsell', routerLink: '/companies' },
          { label: 'propsell.si', href: 'https://propsell.si' },
          { label: 'Get in touch', routerLink: '/contact' },
        ],
      },
    ],
  },
  careers: {
    kicker: 'Careers',
    title: 'Si at Openstars',
    lede: 'Big challenges. Bigger growth.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80',
    blocks: [
      {
        paragraphs: [
          'At Openstars, you’ll be in the room when the stakes are highest, working on CEOs’ make-or-break problems.',
          'The pace is demanding and expectations are high, but you’ll learn faster here than anywhere else, supported by teams that are committed to making each other—and our clients—better. Whether you’re with us for two years or 20, the skills you build will make you a leader ahead of your peers and change the trajectory of your career.',
        ],
      },
      {
        heading: 'What does Openstars look for?',
        paragraphs: [
          'We look for people who are energized by the same things as our clients: bold thinking, real impact, and the courage to move first.',
        ],
      },
      {
        heading: 'Get to know us on LinkedIn',
        paragraphs: ['Follow @openstars for a closer look at the people and ideas behind the work.'],
      },
      {
        heading: 'Find Your Ideal Job',
        paragraphs: ['We’re always interested in good people. Tell us who you are and what you’re trying to do, and we’ll reply within 48hrs.'],
        links: [{ label: 'Get in touch', routerLink: '/contact' }],
      },
    ],
    cta: { label: 'Get in Touch', routerLink: '/contact' },
  },
};

export function storyBySlug(slug: string): Story | undefined {
  return STORIES.find((story) => story.slug === slug);
}

export function personBySlug(slug: string): Person | undefined {
  return PEOPLE.find((person) => person.slug === slug);
}
