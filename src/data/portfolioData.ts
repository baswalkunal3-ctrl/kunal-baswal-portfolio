export interface ExperienceItem {
  id: string;
  company: string;
  companyUrl?: string;
  designation: string;
  duration: string;
  location: string;
  employmentType: string;
  isCurrent?: boolean;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
  iconName: 'megaphone' | 'search' | 'link' | 'instagram' | 'shoppingBag' | 'mapPin';
}

export interface VerifiedMetric {
  value: string;
  label: string;
  context: string;
}

export interface CampaignResult {
  id: string;
  platform: string;
  platformType: 'meta' | 'google' | 'instagram' | 'shopify';
  title: string;
  description: string;
  metrics: { value: string; label: string }[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface WebsiteProject {
  id: string;
  name: string;
  category: string;
  liveUrl: string;
  displayDomain: string;
  screenshot: string;
  description: string;
}

export interface SocialDesign {
  id: string;
  title: string;
  client: string;
  format: 'Static Post' | 'Motion Post';
  mediaType: 'image' | 'video';
  src: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institute: string;
  instituteUrl?: string;
  status: string;
}

export const RESUME_PATH = '/resume/Kunal_ATS_Resume.pdf';
export const RESUME_FILENAME = 'Kunal_ATS_Resume.pdf';

export const HERO_DATA = {
  eyebrow: 'Open to Opportunities · New Delhi, India',
  name: 'Kunal Baswal',
  title: 'Digital Marketing Manager',
  specializations: [
    'Meta Ads',
    'Google Ads',
    'SEO',
    'Social Media Marketing',
    'PPC Campaigns',
  ],
  intro:
    'Turning clicks into customers and followers into revenue. Results-oriented Digital Marketing Manager with 1.5+ years of hands-on experience running high-ROI Meta Ads, Google Ads, SEO, social media growth, and Shopify optimization for electronics, agency, and service brands.',
  heroStats: [
    { value: '1.5+', label: 'Years Experience' },
    { value: '288+', label: 'Meta Ads Campaigns' },
    { value: '5.14%', label: 'Best CTR Achieved' },
    { value: '11x', label: 'Instagram Growth' },
    { value: '₹0.29', label: 'Best Cost / Result' },
  ],
};

export const ABOUT_DATA = {
  heading: 'Driving measurable growth across paid ads, search, and brand storefronts.',
  paragraphs: [
    'I am a results-oriented Digital Marketing Manager based in New Delhi, India, specializing in full-funnel performance marketing, organic social media growth, and conversion-focused web experiences.',
    'Currently leading social media and digital marketing at Unigen Lifestyle, I have managed 288+ Meta Ads campaigns—achieving a peak CTR of 5.14% and a best cost per result of ₹0.29—while growing the brand’s Instagram presence 11x from 100 to 1,127 followers in three months and optimizing the Shopify storefront for conversions.',
  ],
  focusAreas: [
    'Digital Marketing',
    'Meta Ads',
    'Google Ads',
    'SEO (On-Page & Off-Page)',
    'Social Media Marketing',
    'Shopify Optimization',
    'Website Development',
    'Campaign Management',
  ],
  credentials: [
    { label: 'Location', value: 'New Delhi, Delhi, India' },
    { label: 'Certification', value: 'Advanced Diploma in Digital Marketing, Unnat College' },
    { label: 'Languages', value: 'Hindi, English' },
    { label: 'Phone', value: '+91 92103 11551' },
  ],
};

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'unigen-lifestyle',
    company: 'Unigen Lifestyle',
    companyUrl: 'https://www.unigenlifestyle.com/',
    designation: 'Social Media and Digital Marketing Manager',
    duration: 'February 2026 – Present',
    location: 'New Delhi, Delhi, India',
    employmentType: 'Full-time · On-site',
    isCurrent: true,
    highlights: [
      'Grew Instagram @unigen_lifestyle from 100 to 1,127 followers in 3 months (11x organic growth).',
      'Managed 288+ Meta Ads campaigns achieving a best CTR of 5.14% and best Cost Per Result of ₹0.29.',
      'Delivered 5,84,376 reach and 7,01,453 impressions in 30 days across Meta Ads (2.55% avg CTR).',
      'Ran Google Ads Search campaigns generating 650 clicks and 33K impressions at ₹1.65 average CPC.',
      'Executed Shopify store optimization for site speed, product pages, trust signals, and conversion rate.',
      'Designed product posts, Reels strategy, content calendars, and high-converting ad creatives on Canva.',
    ],
  },
  {
    id: 'go-digital-web-india',
    company: 'Go Digital Web India',
    companyUrl: 'https://godigitalwebindia.com/',
    designation: 'Digital Marketing Executive',
    duration: 'September 2025 – February 2026',
    location: 'Dwarka, Delhi, India',
    employmentType: 'Full-time',
    highlights: [
      'Set up and managed Meta Ads campaigns with structured audience targeting and campaign optimization.',
      'Conducted Google Ads keyword research and supported ongoing PPC campaign management.',
      'Managed social media content creation, posting schedules, and brand engagement across client accounts.',
      'Executed on-page SEO and Google Business Profile (GMB) optimization for local search visibility.',
      'Created graphics, promotional banners, and ad creatives using Canva for multiple brands.',
    ],
  },
  {
    id: 'star-x-ai-technology',
    company: 'Star X AI Technology',
    designation: 'Digital Marketing Intern',
    duration: 'June 2025 – August 2025',
    location: 'Dwarka, Delhi, India',
    employmentType: 'Full-time · On-site',
    highlights: [],
  },
];

export const SKILLS_DATA: SkillGroup[] = [
  {
    id: 'meta-ads',
    title: 'Meta Ads & Campaign Management',
    description:
      'Full-funnel Facebook and Instagram ad campaigns from awareness to conversion, covering audience targeting, retargeting, and A/B testing.',
    items: ['Campaign Setup', 'Audience Targeting', 'Retargeting', 'A/B Testing'],
    iconName: 'megaphone',
  },
  {
    id: 'google-ads',
    title: 'Google Ads & PPC Campaigns',
    description:
      'High-intent Search campaigns built with keyword research, Quality Score optimization, conversion tracking, and negative keyword cleanup.',
    items: ['Search Ads', 'Keyword Research', 'Conversion Tracking', 'QS Optimization'],
    iconName: 'search',
  },
  {
    id: 'seo',
    title: 'Search Engine Optimization (SEO)',
    description:
      'Comprehensive On-Page and Off-Page SEO strategies including technical hygiene, backlink building, guest posting, and competitor analysis.',
    items: ['On-Page SEO', 'Off-Page SEO', 'Link Building', 'Competitor Analysis'],
    iconName: 'link',
  },
  {
    id: 'social-media',
    title: 'Social Media Marketing',
    description:
      'Organic Instagram growth through Reels strategy, structured content calendars, and community engagement that scaled @unigen_lifestyle 11x.',
    items: ['Reels Strategy', 'Content Calendar', 'Organic Growth', 'Community Engagement'],
    iconName: 'instagram',
  },
  {
    id: 'web-shopify',
    title: 'Shopify & WordPress Design',
    description:
      'Shopify Store Optimization and WordPress Website Design focused on mobile speed, product page CRO, and clean lead capture.',
    items: ['Shopify Store Optimization', 'WordPress Website Design', 'CRO', 'Speed Optimization'],
    iconName: 'shoppingBag',
  },
  {
    id: 'gbp',
    title: 'Google Business Profile (GMB)',
    description:
      'Local SEO execution, Google Business Profile optimization, citation consistency, review management, and map-pack visibility.',
    items: ['GBP Optimization', 'Local SEO', 'Review Management', 'Map Pack Ranking'],
    iconName: 'mapPin',
  },
];

export const VERIFIED_KPI_HIGHLIGHTS: VerifiedMetric[] = [
  { value: '288+', label: 'Meta Ads Campaigns', context: 'Managed end-to-end' },
  { value: '5.14%', label: 'Best CTR', context: 'Meta Traffic Campaign' },
  { value: '₹0.29', label: 'Best Cost Per Result', context: '10,355 campaign results' },
  { value: '650', label: 'Google Ads Clicks', context: '33K search impressions' },
  { value: '₹1.65', label: 'Average CPC', context: 'Google Search Campaign' },
  { value: '11x', label: 'Instagram Growth', context: '100 to 1,127 in 3 months' },
];

export const CAMPAIGN_RESULTS_DATA: CampaignResult[] = [
  {
    id: 'giveaway-unigen',
    platform: 'Meta Ads · Traffic Campaign',
    platformType: 'meta',
    title: 'Giveaway Campaign — Unigen',
    description:
      'April Giveaway campaign for Unigen Lifestyle. Highest performing campaign in click-through rate and lowest cost per result achieved.',
    metrics: [
      { value: '5.14%', label: 'CTR' },
      { value: '₹0.29', label: 'Cost/Result' },
      { value: '10,355', label: 'Results' },
    ],
  },
  {
    id: 'gan-charger-unigen',
    platform: 'Meta Ads · Traffic Campaign',
    platformType: 'meta',
    title: '100W GaN Charger — Unigen',
    description:
      'Traffic campaign for Unigen’s 100W GaN Charger product. Strong CTR with efficient cost per result in a competitive electronics category.',
    metrics: [
      { value: '3.42%', label: 'CTR' },
      { value: '₹0.52', label: 'Cost/Result' },
      { value: '92,734', label: 'Reach' },
    ],
  },
  {
    id: 'instagram-growth',
    platform: 'Instagram · Organic Growth',
    platformType: 'instagram',
    title: '@unigen_lifestyle Account Growth',
    description:
      'Organic Instagram growth driven by Reels strategy, consistent content calendars, and active community engagement.',
    metrics: [
      { value: '100', label: 'Starting Base' },
      { value: '1,127', label: 'Followers' },
      { value: '11x', label: '3-Mo Growth' },
    ],
  },
  {
    id: 'google-search-009',
    platform: 'Google Ads · Search Campaign',
    platformType: 'google',
    title: 'New 009 Campaign — Unigen',
    description:
      'Google Search campaign for Unigen audio products. Efficient CPC with 33K impressions and 650 qualified search clicks.',
    metrics: [
      { value: '650', label: 'Clicks' },
      { value: '33K', label: 'Impressions' },
      { value: '₹1.65', label: 'Avg CPC' },
    ],
  },
  {
    id: 'meta-30-day',
    platform: 'Meta Ads · 30-Day Summary',
    platformType: 'meta',
    title: 'Overall Meta Performance — Apr–May 2026',
    description:
      'Total Meta Ads account performance across all active campaigns for Unigen over a 30-day window, managed independently.',
    metrics: [
      { value: '5.8L+', label: 'Total Reach' },
      { value: '7L+', label: 'Impressions' },
      { value: '2.55%', label: 'Avg CTR' },
    ],
  },
  {
    id: 'shopify-cro',
    platform: 'Shopify · CRO & Optimization',
    platformType: 'shopify',
    title: 'Unigen Lifestyle Store Optimization',
    description:
      'Complete Shopify storefront optimization for unigenlifestyle.com covering product pages, site speed, trust elements, and checkout flow.',
    metrics: [
      { value: 'Speed', label: 'Core Vitals' },
      { value: 'CRO', label: 'Product Pages' },
      { value: 'SEO', label: 'On-Page Setup' },
    ],
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'svc-web',
    number: '01.',
    title: 'Website & Landing Pages',
    description:
      'Fast, mobile-first websites on Shopify, WordPress, or custom code designed to convert traffic into qualified enquiries.',
  },
  {
    id: 'svc-meta',
    number: '02.',
    title: 'Meta Ads Management',
    description:
      'End-to-end Facebook and Instagram advertising: campaign architecture, ad creatives, audience testing, retargeting, and weekly scaling.',
  },
  {
    id: 'svc-google',
    number: '03.',
    title: 'Google Ads (PPC)',
    description:
      'High-intent search campaigns built around profitable keywords, conversion tracking, and continuous negative keyword refinement.',
  },
  {
    id: 'svc-smm',
    number: '04.',
    title: 'Social Media Management',
    description:
      'Monthly content calendars, Canva creatives, Reels strategy, and community management for steady organic audience growth.',
  },
];

export const WEBSITE_PROJECTS_DATA: WebsiteProject[] = [
  {
    id: 'gigital-drift',
    name: 'Gigital Drift',
    category: 'Digital Marketing Agency Website',
    liveUrl: 'https://digital-drift-j4ky.vercel.app/',
    displayDomain: 'digital-drift-j4ky.vercel.app',
    screenshot: '/images/landing-pages/digital-drift.png',
    description:
      'A modern digital marketing agency website designed to showcase digital marketing services, business growth strategies and lead generation solutions.',
  },
  {
    id: 'aurevia-interiors',
    name: 'Aurevia Interiors',
    category: 'Interior Design & Decorators Website',
    liveUrl: 'https://aurevia-interiors-15df.vercel.app/',
    displayDomain: 'aurevia-interiors-15df.vercel.app',
    screenshot: '/images/landing-pages/aurevia-interiors.png',
    description:
      'A premium interior design and decorators website showcasing elegant interior spaces, design services and project galleries.',
  },
  {
    id: 'unigen-lifestyle',
    name: 'Unigen Lifestyle',
    category: 'E-commerce / Electronics Website',
    liveUrl: 'https://www.unigenlifestyle.com/',
    displayDomain: 'unigenlifestyle.com',
    screenshot: '/images/landing-pages/unigen-lifestyle.png',
    description:
      'An electronics e-commerce website showcasing wireless chargers, charging accessories and other lifestyle technology products.',
  },
];

export const SOCIAL_DESIGNS_DATA: SocialDesign[] = [
  {
    id: 'go-digital-meta-ads',
    title: 'Meta Ads Services Campaign',
    client: 'Go Digital Web India',
    format: 'Motion Post',
    mediaType: 'video',
    src: '/images/social-media-designs/go-digital-meta-ads.mp4',
  },
  {
    id: 'investors-deaal-advice',
    title: 'Maximize Your Money in Real Estate',
    client: 'Investors Deaal',
    format: 'Static Post',
    mediaType: 'image',
    src: '/images/social-media-designs/investors-deaal-real-estate-advice.png',
  },
  {
    id: 'mk-events-royalty',
    title: 'From Dreams to Royalty — Weddings',
    client: 'MK Events',
    format: 'Static Post',
    mediaType: 'image',
    src: '/images/social-media-designs/mk-events-dreams-to-royalty.png',
  },
  {
    id: 'go-digital-website-growth',
    title: 'Website Design & SEO Growth',
    client: 'Go Digital Web India',
    format: 'Motion Post',
    mediaType: 'video',
    src: '/images/social-media-designs/go-digital-website-growth.mp4',
  },
  {
    id: 'award-spotlight-manish',
    title: 'International Award Spotlight 2026',
    client: 'Event Spotlight',
    format: 'Static Post',
    mediaType: 'image',
    src: '/images/social-media-designs/award-spotlight-manish-tiwari.png',
  },
  {
    id: 'mk-events-planning',
    title: 'From Planning to Execution',
    client: 'MK Events',
    format: 'Static Post',
    mediaType: 'image',
    src: '/images/social-media-designs/mk-events-planning-execution.png',
  },
  {
    id: 'royal-packers-movers',
    title: 'Stress Free Packers & Movers Promo',
    client: 'Royal Packers & Movers',
    format: 'Motion Post',
    mediaType: 'video',
    src: '/images/social-media-designs/royal-packers-movers.mp4',
  },
  {
    id: 'investors-deaal-future',
    title: 'Real Estate Is Not Just A Job',
    client: 'Investors Deaal',
    format: 'Static Post',
    mediaType: 'image',
    src: '/images/social-media-designs/investors-deaal-future.png',
  },
  {
    id: 'mk-events-unique',
    title: 'For Events As Unique As You',
    client: 'MK Events',
    format: 'Static Post',
    mediaType: 'image',
    src: '/images/social-media-designs/mk-events-unique-weddings.png',
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'edu-marketing',
    degree: 'Advanced Diploma in Digital Marketing',
    institute: 'Unnat College',
    instituteUrl: 'https://www.unnatcampus.com/',
    status: 'Professional Certification',
  },
  {
    id: 'edu-bba',
    degree: 'BBA — Bachelor of Business Administration',
    institute: 'Swami Vivekanand Subharti University',
    instituteUrl: 'https://subhartidde.com/',
    status: 'Currently Pursuing',
  },
  {
    id: 'edu-management',
    degree: 'Executive Master Diploma in Business Management & Administration',
    institute: 'Unnat College',
    instituteUrl: 'https://www.unnatcampus.com/',
    status: 'Professional Certification',
  },
  {
    id: 'edu-computer',
    degree: 'Advanced Diploma in Computer Application',
    institute: 'Unnat College',
    instituteUrl: 'https://www.unnatcampus.com/',
    status: 'Professional Certification',
  },
  {
    id: 'edu-cbse',
    degree: 'Senior Secondary (Class 12), CBSE',
    institute: 'Sarvodaya Vidyalaya',
    status: '2024 – 2025',
  },
];

export const TOOLS_DATA: { name: string; category: string }[] = [
  { name: 'Meta Ads Manager', category: 'Paid Social' },
  { name: 'Meta Business Suite', category: 'Social Management' },
  { name: 'Google Ads', category: 'Paid Search' },
  { name: 'Google Analytics 4', category: 'Analytics' },
  { name: 'Google Search Console', category: 'Search & SEO' },
  { name: 'Google Tag Manager', category: 'Tracking' },
  { name: 'Google Business Profile', category: 'Local SEO' },
  { name: 'SEMrush', category: 'SEO Research' },
  { name: 'Canva', category: 'Creative Design' },
  { name: 'Shopify', category: 'E-Commerce' },
  { name: 'WordPress', category: 'Web Design' },
  { name: 'Meta Pixel', category: 'Attribution' },
  { name: 'Microsoft Clarity', category: 'UX Analytics' },
  { name: 'Buffer', category: 'Scheduling' },
  { name: 'Instagram Creator Studio', category: 'Content' },
  { name: 'Mailchimp', category: 'Email Marketing' },
  { name: 'ChatGPT', category: 'Workflow' },
  { name: 'Claude', category: 'Workflow' },
  { name: 'WA Sender', category: 'Outreach' },
];

export const CONTACT_DATA = {
  phoneDisplay: '+91 92103 11551',
  phoneHref: 'tel:+919210311551',
  email: 'Kunalbaswal63@gmail.com',
  emailHref: 'mailto:Kunalbaswal63@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/kunal-baswal-06bb00330',
  instagramUrl: 'https://www.instagram.com/unigen_lifestyle/',
  instagramHandle: '@unigen_lifestyle',
  whatsappUrl: 'https://wa.me/919210311551',
  whatsappAuditUrl:
    'https://wa.me/919210311551?text=Hi%20Kunal%2C%20I%20want%20a%20free%20marketing%20audit',
};
