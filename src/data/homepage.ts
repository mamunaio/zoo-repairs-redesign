export interface HomeServiceItem {
  num: string;
  category: string;
  title: string;
  description: string;
  graphic: string;
  href: string;
}

export interface HomeStepItem {
  stepNumber: string;
  icon: string;
  title: string;
  description: string;
}

export interface HomePageData {
  seo: {
    title: string;
    description: string;
    canonical: string;
  };
  brand: {
    logoText: string;
    legalName: string;
    phoneDisplay: string;
    phoneTel: string;
    quoteUrl: string;
    contactUrl: string;
  };
  navLinks: Array<{ label: string; href: string }>;
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    microBold: string;
    microRest: string;
    floatLabel1Title: string;
    floatLabel1Sub: string;
    floatLabel2Title: string;
    floatLabel2Sub: string;
  };
  tickerItems: string[];
  services: {
    kicker: string;
    headingLine1: string;
    headingLine2: string;
    intro: string;
    items: HomeServiceItem[];
  };
  approach: {
    kicker: string;
    headingLine1: string;
    headingEmLine1: string;
    headingEmLine2: string;
    body: string;
    quote: string;
    quoteAuthor: string;
  };
  process: {
    kicker: string;
    headingLine1: string;
    headingLine2: string;
    intro: string;
    steps: HomeStepItem[];
  };
  reviews: {
    kicker: string;
    headingLine1: string;
    headingLine2: string;
    ratingLabel: string;
    summary: string;
    statement: string;
    sourceNotice: string;
  };
  coverage: {
    kicker: string;
    headingLine1: string;
    headingLine2: string;
    body: string;
    ctaLabel: string;
    mapLabel: string;
    suburbExampleLabel: string;
    suburbExampleHref: string;
  };
  finalCta: {
    headingLine1: string;
    headingLine2: string;
    ctaLabel: string;
  };
  footer: {
    summary: string;
    exploreLinks: Array<{ label: string; href: string }>;
    serviceLinks: Array<{ label: string; href: string }>;
    copyright: string;
    disclaimer: string;
  };
}

export const homePageData: HomePageData = {
  seo: {
    title: 'Zoo Repairs — Computer Repair & Local Tech Support | Brisbane',
    description:
      'Practical, honest computer repair and local tech support in Brisbane. Clear advice, no call-out fee*, and straightforward solutions for PCs, laptops, and Macs.',
    canonical: 'https://www.zoorepairs.com.au/',
  },
  brand: {
    logoText: 'zoo repairs',
    legalName: 'Zoo Computer Repairs',
    phoneDisplay: '0477 319 160',
    phoneTel: '+61477319160',
    quoteUrl: 'https://www.zoorepairs.com.au/get-quote/',
    contactUrl: 'https://www.zoorepairs.com.au/contact/',
  },
  navLinks: [
    { label: 'Services', href: '#services' },
    { label: 'Our approach', href: '#approach' },
    { label: 'How it works', href: '#process' },
    { label: 'Areas', href: '#coverage' },
  ],
  hero: {
    eyebrow: 'Independent tech support · Brisbane',
    headlineLine1: 'Tech trouble.',
    headlineLine2: 'No drama.',
    lead: "When your computer stops working, life doesn't. Get practical, honest help from a local repair team that makes tech feel simple again.",
    primaryCta: "TELL US WHAT'S WRONG ↗",
    secondaryCta: 'CALL 0477 319 160',
    microBold: '★ 700+ reviews',
    microRest: '· No call-out fee* · Brisbane local',
    floatLabel1Title: 'FIXED, NOT FRUSTRATING.',
    floatLabel1Sub: 'Clear advice. Real solutions.',
    floatLabel2Title: 'TECH SUPPORT, HUMAN STYLE.',
    floatLabel2Sub: 'Help when you need it.',
  },
  tickerItems: [
    'COMPUTER REPAIR',
    'LOCAL TECH SUPPORT',
    'STRAIGHTFORWARD ADVICE',
    'NO CALL-OUT FEE*',
  ],
  services: {
    kicker: 'What we can help with',
    headingLine1: 'One problem.',
    headingLine2: 'Many ways to fix it.',
    intro:
      'From slow computers to stubborn hardware and everyday tech headaches, find the right kind of help without the jargon.',
    items: [
      {
        num: '01',
        category: 'PERFORMANCE',
        title: 'Slow computer?',
        description: 'Get your PC or laptop running smoothly again.',
        graphic: '◉',
        href: 'https://www.zoorepairs.com.au/get-quote/',
      },
      {
        num: '02',
        category: 'HARDWARE',
        title: 'Repairs & upgrades',
        description: 'Hardware diagnosis, upgrades and repair solutions.',
        graphic: '⌘',
        href: 'https://www.zoorepairs.com.au/get-quote/',
      },
      {
        num: '03',
        category: 'SECURITY',
        title: 'Virus & security',
        description: 'Help with malware, security issues and protection.',
        graphic: '⬡',
        href: 'https://www.zoorepairs.com.au/get-quote/',
      },
      {
        num: '04',
        category: 'DATA',
        title: 'Data & recovery',
        description: 'Support for lost files, backup and recovery needs.',
        graphic: '▤',
        href: 'https://www.zoorepairs.com.au/get-quote/',
      },
      {
        num: '05',
        category: 'NETWORK',
        title: 'Wi-Fi & connectivity',
        description: 'Make your home technology work together.',
        graphic: '⌁',
        href: 'https://www.zoorepairs.com.au/get-quote/',
      },
      {
        num: '06',
        category: 'SETUP',
        title: 'Setup & support',
        description: 'New devices, software, peripherals and everyday help.',
        graphic: '↯',
        href: 'https://www.zoorepairs.com.au/get-quote/',
      },
    ],
  },
  approach: {
    kicker: 'A better repair experience',
    headingLine1: 'Less tech talk.',
    headingEmLine1: 'More getting',
    headingEmLine2: 'things done.',
    body: "Computer repair shouldn't feel like another problem. We focus on clear communication, practical solutions and helping you understand what's happening—without making technology more complicated than it needs to be.",
    quote: '“Good tech support starts by listening. The fix comes next.”',
    quoteAuthor: 'THE ZOO REPAIRS APPROACH',
  },
  process: {
    kicker: 'Simple from start to finish',
    headingLine1: "Here's how",
    headingLine2: 'we make it easy.',
    intro:
      "No mystery process. Just a clear path from the problem you're experiencing to a solution that makes sense.",
    steps: [
      {
        stepNumber: 'STEP 01',
        icon: '↗',
        title: "Tell us what's up",
        description:
          "Describe the issue, call us or request a quote. We'll help you work out the next step.",
      },
      {
        stepNumber: 'STEP 02',
        icon: '⌕',
        title: 'We find the cause',
        description: "We'll assess the issue and explain your options in straightforward language.",
      },
      {
        stepNumber: 'STEP 03',
        icon: '✳',
        title: 'Get back to normal',
        description:
          "With a repair or solution agreed on, we'll help get your technology working again.",
      },
    ],
  },
  reviews: {
    kicker: 'Good people. Good outcomes.',
    headingLine1: 'Trust is earned.',
    headingLine2: 'Every repair.',
    ratingLabel: '★ CUSTOMER REVIEWS & RECOGNITION',
    summary: 'A local business built on customer relationships, experience and a reputation that matters.',
    statement: "700+ reviews and counting. We don't take trust for granted.",
    sourceNotice: 'REVIEW COUNT & AWARDS SUBJECT TO VERIFICATION ↗',
  },
  coverage: {
    kicker: 'Local support',
    headingLine1: "Brisbane, we're",
    headingLine2: 'right here.',
    body: 'Supporting homes and businesses across Brisbane with practical computer repair and technology assistance. Explore the areas we service and find help close to home.',
    ctaLabel: 'CHECK YOUR AREA ↗',
    mapLabel: 'BRISBANE & SURROUNDING AREAS',
    suburbExampleLabel: 'View Calamvale local page prototype ↗',
    suburbExampleHref: '/computer-repairs-calamvale/',
  },
  finalCta: {
    headingLine1: "Let's get your",
    headingLine2: 'tech back on track.',
    ctaLabel: 'START YOUR REPAIR ↗',
  },
  footer: {
    summary:
      'Practical computer repair and technology support for Brisbane. Clear advice, friendly service and solutions that make sense.',
    exploreLinks: [
      { label: 'Services', href: '#services' },
      { label: 'Our approach', href: '#approach' },
      { label: 'How it works', href: '#process' },
      { label: 'Service areas', href: '#coverage' },
    ],
    serviceLinks: [
      { label: 'Computer repairs', href: '#services' },
      { label: 'Laptop support', href: '#services' },
      { label: 'Troubleshooting', href: '#services' },
      { label: 'Home technology', href: '#services' },
    ],
    copyright: '© Zoo Repairs · Homepage prototype',
    disclaimer: 'Claims, review content and service details to be verified before production.',
  },
};
