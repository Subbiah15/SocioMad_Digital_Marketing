// Central content & config for SOCIOMAD.
// Edit brand details, case studies, pricing, and links here.
// Swap public/images/founder-portrait.jpg with your real photo anytime.

export const BRAND = {
  name: 'SOCIOMAD',
  tagline: 'Socially Smart. Creatively Mad.',
  motto: "Let's Build Something Remarkable",
  founder: {
    name: 'VISHNU S',
    firstName: 'Vishnu',
    role: 'Founder & CEO',
    portraitPath: '/images/founder-portrait.jpg',
    hook: 'Sharp strategy. Bold creative. Direct execution — zero agency layers.',
    pillars: [
      { label: 'Strategy First', value: 'Data-backed angles' },
      { label: 'Creative Mad', value: 'Scroll-stopping visuals' },
      { label: 'Direct Access', value: 'Work with Vishnu' },
    ],
  },
  contact: {
    phoneDisplay: '+91 73588 14608',
    phoneHref: 'tel:+917358814608',
    whatsappNumber: '917358814608',
    email: 'sociomadofficial@gmail.com',
    emailHref: 'mailto:sociomadofficial@gmail.com',
    instagramHandle: '@socio.mad',
    instagramUrl: 'https://www.instagram.com/socio.mad/',
    location: 'India · Worldwide',
    availability: '3 spots open this month',
  },
  assets: {
    mark: '/brand/logo-mark.png',
    stacked: '/brand/logo-stacked.png',
    wordmarkDark: '/brand/logo-wordmark-dark.png',
    fullDark: '/brand/logo-full-dark.png',
    favicon: '/brand/favicon.png',
  },
} as const;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const MARQUEE_ROW_1 = [
  'D2C BRANDS',
  'SPECIALTY CAFÉS',
  'LUXURY RETAIL',
  'FITNESS STUDIOS',
  'REAL ESTATE',
  'FINE DINING',
  'CREATOR LABELS',
  'STARTUPS',
] as const;

export const MARQUEE_ROW_2 = [
  'META ADS',
  'INSTAGRAM REELS',
  'PERFORMANCE SEO',
  'BRAND IDENTITY',
  'CONVERSION WEB',
  'YOUTUBE SHORTS',
  'GOOGLE ADS',
  'FULL-STACK APPS',
  'ANALYTICS & CRO',
] as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  hook: string;
  metric: string;
  highlights: string[];
  visual: 'social' | 'branding' | 'ads' | 'reels' | 'web' | 'seo' | 'fullstack';
  span: 'wide' | 'narrow' | 'full';
  tone: 'orange' | 'cream';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'social-media',
    number: '01',
    title: 'Social Media Growth',
    hook: 'Scroll-stopping feeds built for loyal fans.',
    metric: '+312% Reach',
    highlights: ['Content Grid', 'Copywriting', 'Analytics'],
    visual: 'social',
    span: 'wide',
    tone: 'orange',
  },
  {
    id: 'brand-identity',
    number: '02',
    title: 'Brand Identity & Direction',
    hook: 'Visual systems brands remember on sight.',
    metric: 'Unmistakable',
    highlights: ['Visual Kits', 'Art Direction', 'Decks'],
    visual: 'branding',
    span: 'narrow',
    tone: 'cream',
  },
  {
    id: 'paid-ads',
    number: '03',
    title: 'Meta & Google Ads',
    hook: 'ROI-obsessed campaigns that scale revenue.',
    metric: '4.8× ROAS',
    highlights: ['Meta Ads', 'Search Ads', 'Retargeting'],
    visual: 'ads',
    span: 'narrow',
    tone: 'orange',
  },
  {
    id: 'reels-content',
    number: '04',
    title: 'Reels & Short-Form Video',
    hook: 'Hook-first pacing engineered for 3s retention.',
    metric: '1.2M+ Views',
    highlights: ['Hook Scripts', 'Reels Edits', 'Shorts'],
    visual: 'reels',
    span: 'wide',
    tone: 'cream',
  },
  {
    id: 'websites-cro',
    number: '05',
    title: 'Conversion Websites',
    hook: 'Fast, dark-luxury sites built to book calls.',
    metric: '99 Speed',
    highlights: ['Landing Pages', 'Mobile First', 'CRO'],
    visual: 'web',
    span: 'wide',
    tone: 'orange',
  },
  {
    id: 'seo',
    number: '06',
    title: 'SEO & Search Visibility',
    hook: 'Top rankings that compound leads daily.',
    metric: 'Top 3 Rank',
    highlights: ['Local SEO', 'On-Page', 'Maps'],
    visual: 'seo',
    span: 'narrow',
    tone: 'cream',
  },
  {
    id: 'full-stack-apps',
    number: '07',
    title: 'Full-Stack Web & SaaS Apps',
    hook: 'Custom portals, dashboards & booking systems built end-to-end.',
    metric: 'End-to-End',
    highlights: ['React / Next.js', 'APIs & Auth', 'Database & Cloud'],
    visual: 'fullstack',
    span: 'full',
    tone: 'orange',
  },
];

export type WorkCategory = 'All' | 'Social Media' | 'Paid Ads' | 'Branding' | 'Websites';

export const WORK_CATEGORIES: WorkCategory[] = [
  'All',
  'Social Media',
  'Paid Ads',
  'Branding',
  'Websites',
];

export interface ReelShowcaseItem {
  id: string;
  handle: string;
  format: string;
  title: string;
  code: string;
  url: string;
  videoSrc: string;
  category: Exclude<WorkCategory, 'All'>;
  image: string;
  tilt: string;
}

export const REEL_SHOWCASE: ReelShowcaseItem[] = [
  {
    id: 'reel-1',
    handle: '@socio.mad',
    format: 'Reel 01',
    title: 'Brand Launch Drop',
    code: 'Ddq9pifRwZh',
    url: 'https://www.instagram.com/reel/Ddq9pifRwZh/?cnvx=bnVqeWdsd3hhOG82',
    videoSrc: '/reels/reel-1.mp4',
    category: 'Branding',
    image: '/reels/reel-1.jpg',
    tilt: '-rotate-1 lg:-translate-y-1',
  },
  {
    id: 'reel-2',
    handle: '@socio.mad',
    format: 'Reel 02',
    title: 'Creative Hook Edit',
    code: 'DhQAXGRRJZs',
    url: 'https://www.instagram.com/reel/DhQAXGRRJZs/?hvrq=MXIzZ2ViMm9ydTU4MQ==',
    videoSrc: '/reels/reel-2.mp4',
    category: 'Social Media',
    image: '/reels/reel-2.jpg',
    tilt: 'rotate-1 lg:translate-y-2',
  },
  {
    id: 'reel-3',
    handle: '@socio.mad',
    format: 'Reel 03',
    title: 'Paid Ad Storyline',
    code: 'DfwrZabTL2e',
    url: 'https://www.instagram.com/reel/DfwrZabTL2e/?bqrl=MW5hZXoyZDdveXN3Yw==',
    videoSrc: '/reels/reel-3.mp4',
    category: 'Paid Ads',
    image: '/reels/reel-3.jpg',
    tilt: '-rotate-1 lg:-translate-y-1',
  },
  {
    id: 'reel-4',
    handle: '@socio.mad',
    format: 'Reel 04',
    title: 'Visual Campaign',
    code: 'DfE521MzTXK',
    url: 'https://www.instagram.com/reel/DfE521MzTXK/?bqrl=MjZic3ExZXc4aGY4',
    videoSrc: '/reels/reel-4.mp4',
    category: 'Social Media',
    image: '/reels/reel-4.jpg',
    tilt: 'rotate-1 lg:translate-y-2',
  },
  {
    id: 'reel-5',
    handle: '@socio.mad',
    format: 'Reel 05',
    title: 'Studio Showcase',
    code: 'DgSLy2axP8y',
    url: 'https://www.instagram.com/reel/DgSLy2axP8y/?evlk=bDBkZWl0d2k5cnlo',
    videoSrc: '/reels/reel-5.mp4',
    category: 'Branding',
    image: '/reels/reel-5.jpg',
    tilt: '-rotate-1 lg:translate-y-0',
  },
];

export interface CaseStudy {
  id: string;
  index: string;
  clientLabel: string;
  category: Exclude<WorkCategory, 'All'>;
  title: string;
  summary: string;
  image: string;
  metricValue: string;
  metricLabel: string;
  deliverables: string[];
  challenge: string;
  execution: string;
  results: { value: string; label: string }[];
  sampleNote: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'aura-botanicals',
    index: '01',
    clientLabel: 'Personal Care · Sample',
    category: 'Branding',
    title: 'Luxury identity & launch ad funnel',
    summary: 'Minimal cream-and-black creative paired with full-funnel Meta ads.',
    image: '/images/case-branding.jpg',
    metricValue: '4.6×',
    metricLabel: 'Blended ROAS',
    deliverables: ['Visual Identity', 'Launch Reels', 'Meta Ads', 'Landing Page'],
    challenge: 'Lost in a discount-heavy feed with rising ad costs.',
    execution: 'Obsidian + cream direction, problem-first Reels, fast product page.',
    results: [
      { value: '4.6×', label: 'Blended ROAS' },
      { value: '+240%', label: 'Page CVR' },
      { value: '38%', label: 'Lower CPA' },
    ],
    sampleNote: 'Sample showcase — edit live numbers in src/data/sociomad.ts',
  },
  {
    id: 'kora-drop',
    index: '02',
    clientLabel: 'Luxury Drop · Sample',
    category: 'Social Media',
    title: 'High-retention Reels drop engine',
    summary: '30-day teaser calendar engineered for saves, shares, and waitlists.',
    image: '/images/case-social.jpg',
    metricValue: '+312%',
    metricLabel: 'Organic Reach',
    deliverables: ['Content Grid', 'Reels Scripts', 'Community', 'Drop Hype'],
    challenge: 'Flat catalog posts reaching only existing followers.',
    execution: 'Founder story + macro craft shots + rhythmic teaser pacing.',
    results: [
      { value: '+312%', label: 'Organic Reach' },
      { value: '4.2×', label: 'Saves / Post' },
      { value: '1,800+', label: 'Waitlist Leads' },
    ],
    sampleNote: 'Sample showcase — edit live numbers in src/data/sociomad.ts',
  },
  {
    id: 'ember-roasters',
    index: '03',
    clientLabel: 'Specialty Café · Sample',
    category: 'Paid Ads',
    title: 'Moody hospitality ads to booked tables',
    summary: 'Hyper-local Meta WhatsApp ads + Google Maps SEO for weekends.',
    image: '/images/case-hospitality.jpg',
    metricValue: '3.4×',
    metricLabel: 'Bookings',
    deliverables: ['Local SEO', 'Geo Ads', 'Video Direction', 'WhatsApp Funnel'],
    challenge: 'Quiet weekend evening slots despite great product.',
    execution: 'Sensory evening Reels + 5 km radius click-to-WhatsApp ads.',
    results: [
      { value: '3.4×', label: 'Bookings' },
      { value: '620+', label: 'WA Inquiries' },
      { value: 'Top 3', label: 'Map Pack' },
    ],
    sampleNote: 'Sample showcase — edit live numbers in src/data/sociomad.ts',
  },
];

export interface ProcessStage {
  step: string;
  label: string;
  title: string;
  description: string;
  deliverable: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    label: 'Stage 1',
    title: 'Discover & Audit',
    description: 'Find hidden leaks in your brand, feed, and ads first.',
    deliverable: 'Growth Audit Deck',
  },
  {
    step: '02',
    label: 'Stage 2',
    title: 'Strategize & Create',
    description: 'Lock pillars, hook scripts, visuals, and ad creatives.',
    deliverable: '30-Day Creative System',
  },
  {
    step: '03',
    label: 'Stage 3',
    title: 'Launch & Test',
    description: 'Ship with clean tracking and rapid A/B angle tests.',
    deliverable: 'Live Ad & Reel Funnel',
  },
  {
    step: '04',
    label: 'Stage 4',
    title: 'Scale & Optimize',
    description: 'Double down on winners. Cut waste. Report clearly.',
    deliverable: 'Monthly KPI Sprint',
  },
];

export const STATS = [
  { value: 4.8, suffix: '×', decimals: 1, label: 'Target Ad ROAS' },
  { value: 1.2, suffix: 'M+', decimals: 1, label: 'Short-Form Views' },
  { value: 40, suffix: '+', decimals: 0, label: 'Campaigns Shipped' },
  { value: 98, suffix: '%', decimals: 0, label: 'On-Time Delivery' },
] as const;

export const TESTIMONIALS = [
  {
    initials: 'AR',
    name: 'Aravind Raj',
    role: 'Founder · D2C Label',
    quote: 'Every Reel and ad started driving real DMs and orders — zero fluff.',
  },
  {
    initials: 'SN',
    name: 'Shruti Nair',
    role: 'Co-Founder · Artisan Café',
    quote: 'Weekend bookings jumped within weeks. Sharp eye, fast turnaround.',
  },
  {
    initials: 'VK',
    name: 'Vikram Karthik',
    role: 'Director · Fitness Studio',
    quote: 'Bold tone, cleaner landing page, way better Meta lead quality.',
  },
  {
    initials: 'PM',
    name: 'Priya Menon',
    role: 'Lead · Skincare Brand',
    quote: 'Direct WhatsApp craft and honest weekly numbers. Effortless to work with.',
  },
] as const;

export interface PricingPlan {
  id: string;
  name: string;
  badge: string;
  price: string;
  cadence: string;
  description: string;
  featured?: boolean;
  ctaLabel: string;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'growth-retainer',
    name: 'Growth Retainer',
    badge: '3 spots left',
    price: '₹25,000',
    cadence: '/month',
    description: 'Content, Reels & paid ads running as one growth engine.',
    featured: true,
    ctaLabel: 'Claim a Growth Spot',
    features: [
      'Monthly Strategy & Content Calendar',
      '12–16 Posts, Carousels & Hook Reels',
      'Meta Ads Setup & Optimization',
      'Brand Visuals & Copywriting',
      'Direct WhatsApp Access with Vishnu S',
      'Monthly KPI Report & Strategy Call',
    ],
  },
  {
    id: 'launch-sprint',
    name: 'Brand Launch Sprint',
    badge: 'One-Time',
    price: '₹18,000',
    cadence: '/project',
    description: '21-day sprint: positioning, landing page & launch funnel.',
    featured: false,
    ctaLabel: 'Book Launch Sprint',
    features: [
      'Brand & Competitor Audit',
      'Visual Direction & Post Templates',
      '1 High-Converting Landing Page',
      'Launch Ad Creatives & Funnel Map',
      '2 Revision Rounds',
      '14-Day WhatsApp Advisory',
    ],
  },
];

export const FAQS = [
  {
    question: 'Why SOCIOMAD over a big agency?',
    answer: 'Zero account managers. Direct craft and faster execution with Vishnu S.',
  },
  {
    question: 'Do you handle both content and paid ads?',
    answer: 'Yes — organic Reels build trust while Meta & Google Ads scale traffic.',
  },
  {
    question: 'Is ad spend included in the fee?',
    answer: 'No. You pay Meta/Google directly so you keep 100% account ownership.',
  },
  {
    question: 'How fast do results show up?',
    answer: 'Visuals lift in 2 weeks. Paid data clicks inside 30 days. SEO compounds over 60–90 days.',
  },
  {
    question: 'Do you work with remote brands?',
    answer: 'Yes — India & worldwide via WhatsApp, Meet, and shared drives.',
  },
  {
    question: 'How do we kick off?',
    answer: 'Tap WhatsApp (+91 73588 14608) or fill the brief for a free 15-min audit.',
  },
] as const;
