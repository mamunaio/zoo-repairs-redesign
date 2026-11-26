export interface SuburbServiceItem {
  id: string;
  title: string;
  description: string;
  href: string;
}

export interface SuburbFaqItem {
  question: string;
  answer: string;
}

export interface NearbySuburbLink {
  name: string;
  href: string;
}

export interface SuburbPageData {
  slug: string;
  suburbName: string;
  postcode: string;
  region: string;
  state: string;
  seo: {
    title: string;
    description: string;
    canonical: string;
  };
  brand: {
    name: string;
    phoneDisplay: string;
    phoneTel: string;
    quoteUrl: string;
    contactUrl: string;
    hoursSummary: string;
    noCallOutFee: boolean;
  };
  hero: {
    badge: string;
    headlinePrefix: string;
    headlineAccent: string;
    lead: string;
    quickTrust: string[];
    summaryCard: {
      title: string;
      subtitle: string;
      rows: Array<{ label: string; value: string }>;
      badgeTitle: string;
      badgeSub: string;
    };
  };
  trustBar: Array<{
    value: string;
    label: string;
  }>;
  services: {
    kicker: string;
    heading: string;
    intro: string;
    items: SuburbServiceItem[];
  };
  whyChoose: {
    kicker: string;
    heading: string;
    intro: string;
    points: Array<{
      title: string;
      detail: string;
    }>;
    calloutTitle: string;
    calloutText: string;
  };
  howItWorks: {
    kicker: string;
    heading: string;
    intro: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
    deliveryModes: Array<{
      title: string;
      description: string;
      linkText?: string;
      linkHref?: string;
    }>;
  };
  localRelevance: {
    kicker: string;
    heading: string;
    paragraphs: string[];
    highlights: string[];
    nearbySuburbs: NearbySuburbLink[];
    allSuburbsUrl: string;
  };
  reviews: {
    kicker: string;
    heading: string;
    summary: string;
    platforms: Array<{ name: string; href: string }>;
    placeholderNotice: string;
  };
  faqs: SuburbFaqItem[];
}

export const calamvaleSuburbData: SuburbPageData = {
  slug: 'computer-repairs-calamvale',
  suburbName: 'Calamvale',
  postcode: '4116',
  region: 'Brisbane Southside',
  state: 'QLD',
  seo: {
    title: 'Computer Repairs Calamvale (4116) | No Call Out Fee — Zoo Computer Repairs',
    description:
      'Computer repairs in Calamvale 4116 for PCs, laptops and Macs. Onsite, drop-off or remote support with no call-out fee and a fixed hourly rate. Call 0477 319 160.',
    canonical: 'https://www.zoorepairs.com.au/computer-repairs-calamvale/',
  },
  brand: {
    name: 'Zoo Computer Repairs',
    phoneDisplay: '0477 319 160',
    phoneTel: '+61477319160',
    quoteUrl: 'https://www.zoorepairs.com.au/get-quote/',
    contactUrl: 'https://www.zoorepairs.com.au/contact/',
    hoursSummary: 'Open 7 days a week — no public holiday surcharges',
    noCallOutFee: true,
  },
  hero: {
    badge: 'Servicing Calamvale (4116) & Brisbane Southside',
    headlinePrefix: 'Computer Repairs in',
    headlineAccent: 'Calamvale',
    lead: 'Reliable onsite, drop-off and remote repairs for Windows PCs, laptops and Apple Macs. One fixed hourly rate with no call-out fee in Calamvale.',
    quickTrust: [
      'No call-out fee',
      'Fixed hourly rate',
      '7 days a week',
    ],
    summaryCard: {
      title: 'Calamvale Local Service Summary',
      subtitle: 'Direct technician support for homes & small businesses',
      rows: [
        { label: 'Service Area', value: 'Calamvale (4116) & Southside' },
        { label: 'Call-Out Fee', value: 'None ($0)' },
        { label: 'Devices', value: 'Windows PC · Laptop · Apple Mac' },
        { label: 'Availability', value: '7 days (incl. weekends)' },
        { label: 'Lead Technician', value: 'Robert K. (ex-IBM help desk)' },
      ],
      badgeTitle: 'No Call-Out Fee',
      badgeSub: '7 days a week · Fixed hourly rate',
    },
  },
  trustBar: [
    { value: '700+', label: 'Positive Customer Reviews' },
    { value: '20 Yrs', label: 'Serving Brisbane Homes & Businesses' },
    { value: '2014+', label: 'Word of Mouth Service Awardee' },
    { value: 'Ex-IBM & MCP', label: 'Certified Technical Expertise' },
    { value: 'Channel 9', label: 'Featured on Channel 9 News' },
  ],
  services: {
    kicker: 'Our Services',
    heading: 'Practical repairs for every everyday computer issue',
    intro: 'We support Windows desktops, laptops, Apple Macs and home/office networks across Calamvale.',
    items: [
      {
        id: 'pc',
        title: 'PC & Desktop Repairs',
        description: 'Hardware diagnostics, startup failures, noisy fans, power supplies and part replacements.',
        href: 'https://www.zoorepairs.com.au/computer-services/computer-repairs/',
      },
      {
        id: 'mac',
        title: 'Laptop & Apple Mac Repairs',
        description: 'Screen replacements, battery swaps, hinge repairs and macOS or Windows troubleshooting.',
        href: 'https://www.zoorepairs.com.au/computer-services/apple-mac-repairs/',
      },
      {
        id: 'virus',
        title: 'Virus & Malware Removal',
        description: 'Onsite removal of viruses, spyware, adware and browser pop-ups with security guidance.',
        href: 'https://www.zoorepairs.com.au/computer-services/expert-computer-virus-removal-service-in-brisbane/',
      },
      {
        id: 'upgrade',
        title: 'Speed Up & SSD Upgrades',
        description: 'Clean up slow systems and upgrade tired hard drives or memory for everyday speed.',
        href: 'https://www.zoorepairs.com.au/computer-services/computer-tune-up/',
      },
      {
        id: 'data',
        title: 'Data Recovery & Backup',
        description: 'Recover lost photos and documents from failing drives and set up dependable backups.',
        href: 'https://www.zoorepairs.com.au/computer-services/data-recovery/',
      },
      {
        id: 'wifi',
        title: 'Wi-Fi, NBN & Network Setup',
        description: 'Fix patchy Wi-Fi, configure routers and mesh systems, and connect printers cleanly.',
        href: 'https://www.zoorepairs.com.au/computer-services/wireless-networks-and-network-setups/',
      },
      {
        id: 'setup',
        title: 'New Computer & Email Setup',
        description: 'Transfer files from your old computer, set up email accounts and configure software.',
        href: 'https://www.zoorepairs.com.au/computer-services/computer-setup/',
      },
      {
        id: 'insurance',
        title: 'Insurance Damage Reports',
        description: 'Formal assessment reports for PCs, laptops and Macs affected by storms or liquid.',
        href: 'https://www.zoorepairs.com.au/computer-services/insurance-reports/',
      },
    ],
  },
  whyChoose: {
    kicker: 'Why Choose Zoo Repairs',
    heading: 'Straightforward local support you can trust',
    intro: 'We focus on clear communication, honest pricing and fixing the root cause without unnecessary upsells.',
    points: [
      {
        title: 'No Call-Out Fee & Fixed Hourly Rate',
        detail: 'You pay one clear hourly rate for the time spent working on your computer — no surprise travel charges in Calamvale.',
      },
      {
        title: 'Experienced Technicians (Ex-IBM & MCP)',
        detail: 'Head technician Robert K. started on the IBM help desk, and our director is a Microsoft Certified Professional.',
      },
      {
        title: '7-Day Availability Without Holiday Surcharges',
        detail: 'Available every day of the week, including weekends and public holidays, so you are not left waiting.',
      },
      {
        title: 'Direct Contact & Upfront Quotes',
        detail: 'Speak directly with a technician on 0477 319 160 or send your laptop/Mac details online for a quote before committing.',
      },
    ],
    calloutTitle: 'Not sure if it is worth repairing?',
    calloutText: 'Call us for honest advice first. If a repair or upgrade does not make sense for your machine, we will tell you plainly.',
  },
  howItWorks: {
    kicker: 'How It Works',
    heading: 'Get your computer sorted in three simple steps',
    intro: 'Whether you prefer an onsite visit in Calamvale, dropping off a laptop, or remote help online, the process is straightforward.',
    steps: [
      {
        number: '01',
        title: 'Contact us',
        description: 'Call 0477 319 160 to speak with a technician directly, or submit your laptop/Mac details via our online quote form.',
      },
      {
        number: '02',
        title: 'Discuss your computer problem',
        description: 'Tell us what is happening and what device you use. We explain likely options and confirm the best way to help.',
      },
      {
        number: '03',
        title: 'Get assistance',
        description: 'We repair your computer onsite at your Calamvale home or office, via drop-off, or securely online through remote support.',
      },
    ],
    deliveryModes: [
      {
        title: 'Onsite Visits in Calamvale',
        description: 'A technician comes to your home or small business with no call-out fee.',
      },
      {
        title: 'Laptop & Mac Drop-Off',
        description: 'Prefer to bring your laptop or Mac in? Book ahead and drop it off for bench repair.',
      },
      {
        title: 'Remote Online Support',
        description: 'Software, email and slow-PC issues can often be resolved online without a visit.',
        linkText: 'Learn about remote support',
        linkHref: 'https://www.zoorepairs.com.au/remote/',
      },
    ],
  },
  localRelevance: {
    kicker: 'Local Coverage',
    heading: 'Serving Calamvale (4116) & neighbouring Southside suburbs',
    paragraphs: [
      'Zoo Computer Repairs looks after households, home offices and small businesses throughout Calamvale and the wider Brisbane Southside.',
      'Instead of unplugging your desktop and leaving it at a shop for days, our mobile technicians come to you with no call-out fee — or can help remotely when a software fix is all you need.',
    ],
    highlights: [
      'Residential homes, students, retirees and home-based businesses in Calamvale 4116',
      'Onsite Wi-Fi, printer, NBN router and multi-device troubleshooting in your actual home environment',
      'Convenient coverage across adjacent Brisbane Southside and Logan suburbs',
    ],
    nearbySuburbs: [
      { name: 'Stretton', href: 'https://www.zoorepairs.com.au/computer-repairs-stretton/' },
      { name: 'Sunnybank Hills', href: 'https://www.zoorepairs.com.au/computer-repairs-sunnybank-hills/' },
      { name: 'Algester', href: 'https://www.zoorepairs.com.au/computer-repairs-algester/' },
      { name: 'Parkinson', href: 'https://www.zoorepairs.com.au/computer-repairs-parkinson/' },
      { name: 'Drewvale', href: 'https://www.zoorepairs.com.au/computer-repairs-drewvale/' },
      { name: 'Runcorn', href: 'https://www.zoorepairs.com.au/computer-repairs-runcorn/' },
      { name: 'Sunnybank', href: 'https://www.zoorepairs.com.au/computer-repairs-sunnybank/' },
      { name: 'Acacia Ridge', href: 'https://www.zoorepairs.com.au/computer-repairs-acacia-ridge/' },
    ],
    allSuburbsUrl: 'https://www.zoorepairs.com.au/suburbs-that-we-service/',
  },
  reviews: {
    kicker: 'Reputation & Reviews',
    heading: 'Trusted by 700+ Brisbane customers',
    summary: 'Zoo Computer Repairs has received Word of Mouth Service Awards every year since 2014 and holds 700+ positive reviews across independent Australian platforms.',
    platforms: [
      { name: 'Word of Mouth Reviews', href: 'https://www.wordofmouth.com.au/reviews/zoo-computer-repairs' },
      { name: 'True Local (Calamvale)', href: 'https://www.truelocal.com.au/business/fix-it-home-computer-repairs-brisbane/calamvale' },
      { name: 'Yellow Pages Listing', href: 'https://www.yellowpages.com.au/qld/calamvale/computer-repairs-brisbane-15171563-listing.html' },
      { name: 'All Customer Reviews', href: 'https://www.zoorepairs.com.au/reviews/' },
    ],
    placeholderNotice:
      'Prototype Placeholder: Verified customer quote, first name and suburb from Word of Mouth or Google Reviews will be added here once approved by Robert.',
  },
  faqs: [
    {
      question: 'Do you charge a call-out fee to come to Calamvale (4116)?',
      answer:
        'No. Zoo Computer Repairs does not charge a call-out fee for Calamvale or surrounding Brisbane Southside suburbs. We work on one fixed hourly rate.',
    },
    {
      question: 'Are you available on weekends or public holidays?',
      answer:
        'Yes. We operate 7 days a week, including weekends and after-hours by arrangement, with no public holiday surcharges.',
    },
    {
      question: 'Do you repair both Windows PCs and Apple Macs?',
      answer:
        'Yes. We service Windows desktops and laptops (Dell, HP, Lenovo, Asus, Acer, Toshiba, Sony, Razer) as well as Apple MacBooks and iMacs.',
    },
    {
      question: 'Can you replace a broken laptop screen or worn-out battery?',
      answer:
        'Yes. Battery and screen replacements are among our most common repairs. Send your laptop or Mac model details via our quote page and we will quote before you commit.',
    },
    {
      question: 'Can some problems be fixed remotely without an onsite visit?',
      answer:
        'Yes. Many software errors, email issues, virus cleanups and slow-computer tune-ups can be fixed securely online via our remote support service.',
    },
  ],
};
