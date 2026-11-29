export interface BuildServiceStep {
  num: string;
  partId: string;
  partLabel: string;
  title: string;
  description: string;
}

const remoteUrl = 'https://www.zoorepairs.com.au/remote/';

export const cinemaHomepageData = {
  seo: {
    title: 'Zoo Computer Repairs — Brisbane Computer & Laptop Repairs',
    description:
      'Reliable and trustworthy computer repairs in Brisbane, Logan, Ipswich, Moreton Bay and Redland City. No call-out fee, no public holiday charges, one fixed hourly rate. Call 0477 319 160.',
    canonical: 'https://www.zoorepairs.com.au/',
  },
  brand: {
    name: 'ZOO REPAIRS',
    legalName: 'Zoo Computer Repairs',
    phoneDisplay: '0477 319 160',
    phoneTel: '+61477319160',
    quoteUrl: 'https://www.zoorepairs.com.au/get-quote/',
    remoteUrl,
    siteUrl: 'https://www.zoorepairs.com.au/',
    contactUrl: 'https://www.zoorepairs.com.au/contact/',
  },
  navLinks: [
    { label: 'About Us', href: '#about' },
    { label: 'Computer Services', href: '#services' },
    { label: 'Remote', href: remoteUrl },
    { label: 'Reviews', href: '#trust' },
    { label: 'Blog', href: 'https://www.zoorepairs.com.au/blog/' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'Brisbane · Logan · Ipswich · Moreton Bay · Redland City',
    headline: 'Reliable and trustworthy computer repairs.',
    primaryCta: 'Get a laptop or Mac quote',
    secondaryCta: 'Explore services',
  },
  buildSteps: [
    {
      num: '01',
      partId: 'board',
      partLabel: 'Motherboard',
      title: 'Computer Repair',
      description:
        'Bring it in and the fault is found fast, with no week-long wait. Or we come to your home or office.',
    },
    {
      num: '02',
      partId: 'cpu',
      partLabel: 'CPU',
      title: 'New Computer',
      description:
        'Just bought a machine? A technician comes to your home and sets it up onsite.',
    },
    {
      num: '03',
      partId: 'fan',
      partLabel: 'Cooler',
      title: 'Computer Speed Up',
      description:
        'A computer needs a tune-up as regularly as a car does. We clear the clutter and bring the speed back.',
    },
    {
      num: '04',
      partId: 'ram',
      partLabel: 'Memory',
      title: 'Computer Upgrade',
      description:
        'Slow startup, hangs or low disk space? An upgrade is often the answer.',
    },
    {
      num: '05',
      partId: 'ssd',
      partLabel: 'SSD',
      title: 'File Recovery',
      description:
        'Back up your pictures, music and documents, or recover the files you have already lost.',
    },
    {
      num: '06',
      partId: 'gpu',
      partLabel: 'Graphics card',
      title: 'Hardware Installation',
      description:
        'New parts to speed up your PC or upgrade it, fitted for you if you would rather not do it yourself.',
    },
    {
      num: '07',
      partId: 'wifi',
      partLabel: 'Wi-Fi card',
      title: 'Setup Network',
      description:
        'A secure wireless network at home that shares everything between as many computers as you like.',
    },
    {
      num: '08',
      partId: 'shield',
      partLabel: 'Security module',
      title: 'Virus Removal',
      description:
        'Onsite removal of viruses, spyware and adware, plus a security check by certified technicians.',
    },
  ] as BuildServiceStep[],
  powerOn: {
    tag: 'Powered on',
    heading: 'Running again',
    stats: [
      { value: '20', suffix: '', label: 'Years servicing Brisbane' },
      { value: '700', suffix: '+', label: 'Positive reviews' },
      { value: '40', suffix: '+', label: 'Types of service' },
      { value: '7', suffix: '', label: 'Days a week of support' },
    ],
    trust: [
      'Word of Mouth Service Awardee since 2014',
      'Interviewed by Channel 9 about slow internet speeds',
      'Head Technician Robert K., previously on the IBM help desk',
    ],
  },
  coverage: {
    tag: 'Service coverage',
    heading: 'Greater Brisbane, seven days a week.',
    body: 'Supporting homes and offices across Brisbane, Logan, Ipswich, Moreton Bay, and Redland City with practical onsite, drop-off, and remote computer repairs.',
    directoryLabel: 'View the suburbs we service',
    directoryUrl: 'https://www.zoorepairs.com.au/suburbs-that-we-service/',
  },
  contact: {
    eyebrow: 'Greater Brisbane, seven days a week',
    facts: ['No call out fee', 'No public holiday charges', 'One fixed hourly rate'],
    lead: 'Know what is wrong with your laptop or Mac? Send the details first and get a quote.',
    fine: 'Laptops repaired: ASUS, Razer, Toshiba, HP, Acer, Dell, Lenovo and Sony. Laptop battery replacement is one of the most popular services.',
  },
};
