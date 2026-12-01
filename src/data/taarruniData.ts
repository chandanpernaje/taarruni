/**
 * Resolves paths inside `src/assets/` respecting Vite's `BASE_URL` for root and subpath deployments.
 */
export const assetPath = (relativeFromAssets: string): string => {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}src/assets/${relativeFromAssets.replace(/^\/+/, '')}`;
};

const clientLogo = (filename: string): string => assetPath(`images/clients/${filename}`);

export interface SubService {
  title: string;
  summary: string;
  details: string[];
}

export interface ServicePillar {
  id: string;
  index: string;
  title: string;
  tagline: string;
  accent: 'green' | 'red';
  tags: string[];
  description: string;
  subServices: SubService[];
}

export interface MegaMenuColumn {
  title: string;
  accentColor: string;
  links: {
    label: string;
    pillarId: string;
    subTitle?: string;
  }[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Web Design' | 'Print Media' | 'Branding' | 'Interior Designing';
  subtitle: string;
  description: string;
  image: string;
  isWide?: boolean;
}

export interface ClientBrand {
  name: string;
  logo: string;
  featured?: boolean;
}

export interface Testimonial {
  name: string;
  designation: string;
  quote: string;
}

export interface OfficeLocation {
  label: string;
  address: string;
  phones: string[];
  email: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface CareerOpening {
  role: string;
  positions: number;
  summary: string;
  emailSubject: string;
}

export interface BlogArticle {
  title: string;
  category: string;
  summary: string;
  highlights: string[];
}

export const HERO_SPECIALTIES = [
  'Marketing Solutions',
  'IT Solutions',
  'All India Branding',
] as const;

export const MEGA_MENU_COLUMNS: MegaMenuColumn[] = [
  {
    title: 'Marketing Services',
    accentColor: '#1E6B52',
    links: [
      {
        label: 'Digital / Online Marketing',
        pillarId: 'marketing',
        subTitle: 'Digital / Online Marketing & SEO / SEM',
      },
      {
        label: 'Traditional / Offline Marketing',
        pillarId: 'marketing',
        subTitle: 'Traditional / Offline Marketing & Print Media',
      },
      {
        label: 'SEO & SEM Campaigns',
        pillarId: 'marketing',
        subTitle: 'Digital / Online Marketing & SEO / SEM',
      },
      {
        label: 'Print Media & Brochures',
        pillarId: 'marketing',
        subTitle: 'Traditional / Offline Marketing & Print Media',
      },
    ],
  },
  {
    title: 'All India Branding',
    accentColor: '#C4382B',
    links: [
      {
        label: 'Internal Signage',
        pillarId: 'all-india-branding',
        subTitle: 'Internal & External Signage',
      },
      {
        label: 'External Signage',
        pillarId: 'all-india-branding',
        subTitle: 'Internal & External Signage',
      },
      {
        label: 'Hoardings',
        pillarId: 'all-india-branding',
        subTitle: 'Hoardings & Outdoor Branding',
      },
      {
        label: 'Outdoor Branding',
        pillarId: 'all-india-branding',
        subTitle: 'Hoardings & Outdoor Branding',
      },
    ],
  },
  {
    title: 'IT & Architectural',
    accentColor: '#1E6B52',
    links: [
      {
        label: 'CMS Development',
        pillarId: 'it-solutions',
        subTitle: 'CMS Website Development',
      },
      {
        label: 'E-Commerce Development',
        pillarId: 'it-solutions',
        subTitle: 'E-Commerce Website Development',
      },
      {
        label: 'Software Consulting',
        pillarId: 'it-solutions',
        subTitle: 'Software Development & Consulting',
      },
      {
        label: 'Architectural & Civil',
        pillarId: 'architectural-civil',
        subTitle: 'Turnkey Post-Construction & Space Design',
      },
    ],
  },
];

export const TAARRUNI_ABOUT = {
  headline: 'Incorporated in 2005 at Bangalore, India.',
  lead: 'Taarruni Design Solutions (TDS) is a leading Multimedia, web solutions provider and SEM company delivering measurable 360° IT & marketing solutions.',
  paragraphs: [
    'Incorporated way back in 2005, Taarruni presents itself as a prominent brand widely known for delivering an array of services in web designing, multimedia development services (2D/3D animation), web application development, interactive UI engineering, E-Commerce programming services, SEO (Search Engine Optimization), SEM (Search Engine Marketing), and print media.',
    'Our team of dedicated experts has over 50 man years of experience across Web designing, Web programming, Search Engine Optimization, Search Engine Marketing, and Print Media services including logo, business card, catalogue, and brochure design and printing.',
    'Services are provided under the aegis of experts trained from IIM Bangalore, IAMAI, and other premiere institutions. We serve international clients across the USA, UAE, Muscat, Russia, and the UK alongside Bangalore and pan-India locations.',
  ],
  highlights: [
    { value: '2005', label: 'Year Incorporated in Bangalore' },
    { value: '50+', label: 'Man Years of Team Experience' },
    { value: '100+', label: 'Pan-India Turnkey Projects' },
    { value: '20,000 sq ft', label: 'In-House Wood & Metal Setup' },
  ],
  accordions: [
    {
      title: 'Company History',
      body: 'Incorporated in 2005 at Bangalore, India, Taarruni Design Solutions built a strong track record across international and domestic markets. We follow strict conformity with international standards so every deliverable—from web platforms to pan-India signage—is fault-free and on schedule.',
    },
    {
      title: 'Our Team & Leadership',
      body: 'Guided by professionals trained from IIM Bangalore, IAMAI, and premier institutions, our specialists hold 50+ man years of experience serving MNCs, ad agencies, startups, and industrial brands—combining technical architecture with business clarity.',
    },
    {
      title: 'What We Do',
      body: 'We reject cookie-cutter templates. From initial discovery to launch and ongoing SEO/SEM or offline branding maintenance, we partner closely with clients in India, USA, UAE, Muscat, Russia, and the UK to deliver measurable outcomes below industry overhead.',
    },
  ],
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Requirement Audit',
    description:
      'We analyze your business objectives, audience, competitive landscape, and technical or physical site requirements across digital or pan-India branding touchpoints.',
  },
  {
    step: '02',
    title: 'Strategy & Information Architecture',
    description:
      'Our IIM-B & IAMAI-trained strategists structure sitemaps, conversion funnels, SEO keyword maps, or multi-city branding specifications.',
  },
  {
    step: '03',
    title: 'Creative Design & Prototyping',
    description:
      'Custom UI/UX, brand identity, print layouts, or 3D interior & facade concepts crafted without cookie-cutter templates.',
  },
  {
    step: '04',
    title: 'Engineering, Production & Execution',
    description:
      'Full-stack CMS/E-Commerce development, SEO/SEM activation, or precision signage and turnkey woodworking at our 20,000 sq ft facility.',
  },
  {
    step: '05',
    title: 'QA, Launch & Continuous Growth',
    description:
      'Cross-device testing, single-point pan-India handover, analytics tracking, and proactive maintenance to sustain measurable ROI.',
  },
];

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    role: 'UI Developer',
    positions: 1,
    summary:
      'Craft responsive, high-performance web interfaces with modern HTML, CSS, JavaScript/React, and meticulous attention to typography and motion.',
    emailSubject: 'UI Developer Position',
  },
  {
    role: 'PHP / Full-Stack Developer',
    positions: 1,
    summary:
      'Build scalable web applications, CMS workflows, and enterprise portals alongside founders and product engineering teams.',
    emailSubject: 'PHP Developer Position',
  },
  {
    role: 'Sales Executive',
    positions: 2,
    summary:
      'Partner with enterprise and SMB clients across India to scope digital marketing, IT, and pan-India branding engagements.',
    emailSubject: 'Sales Executive Position',
  },
  {
    role: 'Events & Production Management',
    positions: 1,
    summary:
      'Coordinate multi-city branding rollouts, signage fabrication schedules, and turnkey event production logistics.',
    emailSubject: 'Events & Production Management',
  },
  {
    role: 'Marketing Manager — Social Media',
    positions: 1,
    summary:
      'Lead content calendars, paid social acquisition, SEO/SEM reporting, and campaign ROI across B2B and consumer accounts.',
    emailSubject: 'Marketing Manager - Social Media',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    title: 'Digital Marketing Trends You Cannot Ignore',
    category: 'Digital Marketing',
    summary:
      'How integrated SEO, high-intent landing pages, and regional brand consistency turn website traffic into qualified enterprise leads.',
    highlights: [
      'Align organic SEO with measurable SEM conversion funnels',
      'Design mobile-first landing pages with fast load performance',
      'Unify digital touchpoints with offline print and signage',
    ],
  },
  {
    title: 'Bringing Your Business Online Without Costly Mistakes',
    category: 'Web & E-Commerce',
    summary:
      'Why choosing the right CMS architecture, payment gateway setup, and scalable hosting saves maintenance overhead over years.',
    highlights: [
      'Empower non-technical teams with clean CMS publishing',
      'Integrate reliable domestic and international payment gateways',
      'Build structured data and technical SEO from day one',
    ],
  },
  {
    title: 'Single-Vendor Execution for Pan-India Branding',
    category: 'All India Branding',
    summary:
      'How centralized design adaptation and regional fabrication ensure identical brand quality across metros and tier-2 cities.',
    highlights: [
      'Consistent color accuracy across backlit, frontlit & SS signage',
      'Reduced coordination friction with one accountable partner',
      'End-to-end site audit, installation & maintenance',
    ],
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'marketing',
    index: '01',
    title: 'Marketing Solutions',
    tagline: 'Digital/Online Marketing & Traditional/Offline Marketing',
    accent: 'green',
    tags: ['Digital Marketing', 'SEO / SEM', 'Offline & Print'],
    description:
      'These days, entrepreneurs are adopting various ways to enhance their business. Online and offline marketing work together to attract audiences, strengthen brand presence, and generate measurable business outcomes.',
    subServices: [
      {
        title: 'Digital / Online Marketing & SEO / SEM',
        summary:
          'Search Engine Optimization, Search Engine Marketing, social media marketing, email marketing, and landing page design tailored for domestic and international reach.',
        details: [
          'Web Application Development & Responsive Websites',
          'SEO (Search Engine Optimization) & SEM (Search Engine Marketing)',
          'Email Marketing & Landing Page Design',
          'Domain Registration & Hosting',
        ],
      },
      {
        title: 'Traditional / Offline Marketing & Print Media',
        summary:
          'High-aesthetic, functional print media and outdoor brand communication designed to reinforce brand identity across physical touchpoints.',
        details: [
          'Outdoor Advertisement (Billboards, Buses, Transit)',
          'In-Shop Branding & Retail Environment Decor',
          'Brochures, 3-Fold Flyers, Newsletters & Corporate Stationery',
          'Promotional Products, Video Production & V-Effects',
        ],
      },
    ],
  },
  {
    id: 'it-solutions',
    index: '02',
    title: 'IT Solutions',
    tagline: 'CMS Development, E-Commerce & Custom Software',
    accent: 'red',
    tags: ['CMS Development', 'E-Commerce', 'Software Consulting'],
    description:
      'A team of specialized, experienced software architects and developers working together to deliver scalable, standard-compliant IT solutions.',
    subServices: [
      {
        title: 'CMS Website Development',
        summary:
          'Flexible Content Management System workflows (WordPress, Joomla, and custom CMS) that reduce maintenance cost and let teams update news, pricing, and press releases effortlessly.',
        details: [
          'Password-Protected Administrative Control Panels',
          'WordPress & Joomla Customization & Maintenance',
          'No HTML or Programming Knowledge Required to Update Content',
        ],
      },
      {
        title: 'E-Commerce Website Development',
        summary:
          'End-to-end B2B and B2C e-commerce platforms offering 24/7 access, instant product and stock updates, and secure international transaction processing.',
        details: [
          'E-Commerce Revamping & Shopping Cart Customization',
          'PayPal, WorldPay & International Payment Gateway Integration',
          'PHP, ASP.NET, JSP, Perl with Oracle, MSSQL & MySQL Backends',
        ],
      },
      {
        title: 'Software Development & Consulting',
        summary:
          'Online and offline application development from small to medium scale, technical evaluation, and digital transformation consulting.',
        details: [
          'Custom Web & Internet Application Development',
          'Technical Evaluation & Placement Support',
          'Software Consulting for Digital Transformation Goals',
        ],
      },
    ],
  },
  {
    id: 'all-india-branding',
    index: '03',
    title: 'All India Branding',
    tagline: '360° Advertising & Custom Sign Makers with Pan-India Execution',
    accent: 'green',
    tags: ['Internal Signage', 'External Signage', 'Hoardings'],
    description:
      'With 15+ years of branding experience and partner offices across all regions, Taarruni executes uniform, flawless branding and signage solutions across India from one single point of contact.',
    subServices: [
      {
        title: 'Internal & External Signage',
        summary:
          'Custom architectural, directional, and storefront signages engineered to reinforce corporate identity, guide visitors, and convert foot traffic.',
        details: [
          'Backlit Boards & Frontlit Boards',
          'Acrylic Letter-Cut & SS Fabricated Sign Boards',
          'Architectural, Information, Direction & Safety Signs',
          'Acrylic & Metal Point-of-Sale Display Products',
        ],
      },
      {
        title: 'Hoardings & Outdoor Branding',
        summary:
          'Large-format hoardings, trade sign boards, wall branding, and point-of-sale outdoor installations executed nationwide with uniform design adaptation.',
        details: [
          'Pan-India Hoardings & Outdoor Campaigns',
          'Trade Sign Boards & Wall Branding',
          'Single-Vendor Design Adaptation & Nationwide Execution',
        ],
      },
    ],
  },
  {
    id: 'architectural-civil',
    index: '04',
    title: 'Architectural & Civil',
    tagline: 'Turnkey Interior, Exterior, Facade & Specialty Furniture',
    accent: 'red',
    tags: ['Commercial', 'Educational Institutions', 'Residential'],
    description:
      'Started in 2013 when Mr. Jagannath (50+ years of experience with L&T, Brigade, Raheja, Big Bazaar, Ryan International School) joined alongside Senior Interior Designer Mr. Aravind Kothari (15+ years experience).',
    subServices: [
      {
        title: 'Turnkey Post-Construction & Space Design',
        summary:
          'One-stop solution for construction, specialty interiors, facade designing and installation, and custom furniture across commercial, educational, and residential spaces.',
        details: [
          'Dedicated In-House Team of Architects & Interior Designers',
          '20,000 sq ft Automated Woodworking & Metal Manufacturing Setup',
          '12 Years On-Ground Experience with 100+ Projects Executed Across India',
          'Bespoke Campus & Space Design Without Cookie-Cutter Templates',
        ],
      },
    ],
  },
];

export const FEATURED_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'adarsh',
    title: 'Adarsh Foundation',
    category: 'Web Design',
    subtitle: 'adarshfoundation.org',
    description:
      'Custom web design and digital presence built for Adarsh Foundation, balancing clear information hierarchy with accessible user experience.',
    image: assetPath('images/taarruni_web_showcase_1796106280661.jpg'),
    isWide: true,
  },
  {
    id: 'all-india-signage',
    title: 'Pan-India Architectural & Trade Signage',
    category: 'Branding',
    subtitle: 'Internal, External & Backlit Signage Execution',
    description:
      'Custom SS fabricated, acrylic letter-cut, backlit, and directional signage executed across India from a single design and production point.',
    image: assetPath('images/taarruni_branding_signage_1796106280496.jpg'),
  },
  {
    id: 'print-collateral',
    title: 'EMRI, Sevakirana & Ananyaa Print Collateral',
    category: 'Print Media',
    subtitle: 'Newsletters, 3-Fold Flyers, Brochures & Tent Cards',
    description:
      'Print media identity systems including EMRI Newsletter Design, Sevakirana 3-Fold Flyer, Ananyaa International School Brochure, and Lincoln Catalogue.',
    image: assetPath('images/taarruni_print_media_1796106281084.jpg'),
  },
  {
    id: 'turnkey-interiors',
    title: 'Commercial & Educational Campus Interiors',
    category: 'Interior Designing',
    subtitle: 'Turnkey Facade, Space Design & Custom Furniture',
    description:
      'Specialty interiors, facade installation, and custom woodworking and metal furniture manufactured at our 20,000 sq ft facility.',
    image: assetPath('images/taarruni_interior_design_1796106281349.jpg'),
  },
  {
    id: 'digital-sem',
    title: 'Digital Marketing, SEO & SEM Campaigns',
    category: 'Web Design',
    subtitle: 'Amoolya, Maangalya, Manifest, Hamlin Harkins & RNSIT',
    description:
      'Integrated web engineering, CMS deployment, and search marketing campaigns supporting corporate, healthcare, and education clients.',
    image: assetPath('images/taarruni_digital_marketing_1796106284508.jpg'),
  },
];

export const FULL_PORTFOLIO_DIRECTORY: {
  category: 'Web Design' | 'Print Media' | 'Branding' | 'Interior Designing';
  items: { name: string; detail: string; url?: string }[];
}[] = [
  {
    category: 'Web Design',
    items: [
      { name: 'Adarsh', detail: 'adarshfoundation.org', url: 'https://adarshfoundation.org' },
      { name: 'Akka-2014', detail: 'www.akkaonline.org/2014/', url: 'https://www.akkaonline.org/2014/' },
      { name: 'Amartech', detail: 'amartech.org', url: 'https://amartech.org' },
      { name: 'Amoolya', detail: 'amoolyasystems.com', url: 'https://amoolyasystems.com' },
      { name: 'Anen', detail: 'anen.in', url: 'https://anen.in' },
      { name: 'Aarna Clinic', detail: 'aarnaclinic.com', url: 'https://aarnaclinic.com' },
      { name: 'Bhoomika', detail: 'bhoomikahousing.net', url: 'https://bhoomikahousing.net' },
      { name: 'Bluesquareindia', detail: 'bluesquareindia.com', url: 'https://bluesquareindia.com' },
      { name: 'Boardwise', detail: 'boardwise.biz', url: 'https://boardwise.biz' },
      { name: 'Corporate Leisure', detail: 'corporateleisure.co.in', url: 'https://corporateleisure.co.in' },
      { name: 'Datron', detail: 'datron.co.in', url: 'https://datron.co.in' },
      { name: 'Deepthi Printers', detail: 'deepthiprinters.com', url: 'https://deepthiprinters.com' },
      { name: 'Digimaron', detail: 'digimaron.com', url: 'https://digimaron.com' },
      { name: 'Diqutech', detail: 'diqutech.com', url: 'https://diqutech.com' },
      { name: 'Hamlin Harkins', detail: 'hamlinharkins.com', url: 'https://hamlinharkins.com' },
      { name: 'Idagunji', detail: 'idagunji.org', url: 'https://idagunji.org' },
      { name: 'Jana House of Children', detail: 'janahouseofchildren.com', url: 'https://janahouseofchildren.com' },
      { name: 'Justlaw', detail: 'justlaw.co.in', url: 'https://justlaw.co.in' },
      { name: 'Laveena Engg', detail: 'laveenaengg.com', url: 'https://laveenaengg.com' },
      { name: 'Maangalya', detail: 'maangalyadevelopers.com', url: 'https://maangalyadevelopers.com' },
      { name: 'Manifest', detail: 'manifestinvestments.co.in', url: 'https://manifestinvestments.co.in' },
      { name: 'Medhapuc', detail: 'medhapuc.com', url: 'https://medhapuc.com' },
      { name: 'Onam', detail: 'onamfragrances.com', url: 'https://onamfragrances.com' },
      { name: 'Passionfruit', detail: 'passionfruitclinic.com', url: 'https://passionfruitclinic.com' },
      { name: 'Reichenbacher', detail: 'reichenbacher.co.in', url: 'https://reichenbacher.co.in' },
      { name: 'RNSIT', detail: 'rnsitmba.ac.in', url: 'https://rnsitmba.ac.in' },
      { name: 'Robert Weis', detail: 'robertweis.us', url: 'https://robertweis.us' },
      { name: 'RP Aromas', detail: 'rparomas.com', url: 'https://rparomas.com' },
      { name: 'Safetechin', detail: 'safetechin.com', url: 'https://safetechin.com' },
      { name: 'Siddhi Kabel', detail: 'siddhikabel.com', url: 'https://siddhikabel.com' },
      { name: 'Tanoti', detail: 'tanoti.co.in', url: 'https://tanoti.co.in' },
    ],
  },
  {
    category: 'Print Media',
    items: [
      { name: 'Newsletter Design of EMRI', detail: 'Editorial Print Layout' },
      { name: '3-Fold Flyer Design of Sevakirana', detail: 'Corporate Flyer' },
      { name: 'Brochure Design of Ananyaa International School', detail: 'Institutional Brochure' },
      { name: 'Tent Design of Ananyaa International School', detail: 'Display Print' },
      { name: 'Brochure Design of Lincoln', detail: 'Industrial Catalogue' },
      { name: 'Ferns Estates & Resorts', detail: 'Brochure & Outdoor Hoarding' },
      { name: 'Graco & Broadcom', detail: 'Corporate Product Collateral' },
      { name: 'Unilever & Mapei', detail: 'Industrial Print Systems' },
    ],
  },
  {
    category: 'Branding',
    items: [
      { name: 'Internal Signage', detail: 'Wayfinding, Information & Safety Signs' },
      { name: 'External Signage', detail: 'Backlit, Frontlit & Acrylic Letter-Cut Boards' },
      { name: 'Hoardings & Outdoor Branding', detail: 'Pan-India Outdoor & Wall Branding' },
      { name: 'Trade & POS Displays', detail: 'SS Fabricated & Metal Display Products' },
    ],
  },
  {
    category: 'Interior Designing',
    items: [
      { name: 'Commercial Spaces', detail: 'Corporate Interiors & Specialty Facades' },
      { name: 'Educational Institutions', detail: 'Campus Design & Custom Furniture' },
      { name: 'Residential Projects', detail: 'Turnkey Interior & Woodworking Execution' },
    ],
  },
];

export const CLIENT_ROSTER: ClientBrand[] = [
  { name: 'Dell', logo: clientLogo('dell.jpg'), featured: true },
  { name: 'KPMG', logo: clientLogo('kpmg.jpg'), featured: true },
  { name: 'Unilever', logo: clientLogo('uniliver.jpg'), featured: true },
  { name: 'MetLife', logo: clientLogo('metlife.jpg'), featured: true },
  { name: 'Havells', logo: clientLogo('havells.jpg'), featured: true },
  { name: 'Henkel', logo: clientLogo('henkel.jpg'), featured: true },
  { name: 'Indian Bank', logo: clientLogo('indian-bank.jpg'), featured: true },
  { name: 'Vijaya Bank', logo: clientLogo('vijaya-bank.jpg'), featured: true },
  { name: 'Doosan', logo: clientLogo('doosan.jpg'), featured: true },
  { name: 'Graco', logo: clientLogo('graco.jpg'), featured: true },
  { name: 'HiKOKI', logo: clientLogo('hikoki.jpg'), featured: true },
  { name: 'Lapp', logo: clientLogo('lapp.jpg'), featured: true },
  { name: 'Mapei', logo: clientLogo('mapei.jpg'), featured: true },
  { name: 'Nandini', logo: clientLogo('nandini.jpg'), featured: true },
  { name: 'Nexteer', logo: clientLogo('nexteer.jpg'), featured: true },
  { name: 'Sabre Holdings', logo: clientLogo('sabre-holdings.jpg'), featured: true },
  { name: 'TNT', logo: clientLogo('tnt.jpg'), featured: true },
  { name: 'GVK', logo: clientLogo('gvk.jpg'), featured: true },
  { name: 'Adarsh Foundation', logo: clientLogo('adarsh.jpg'), featured: true },
  { name: 'Ferns', logo: clientLogo('ferns.jpg'), featured: true },
  { name: 'Kern-Liebers', logo: clientLogo('kern-liebers.jpg'), featured: true },
  { name: 'Lincoln', logo: clientLogo('lincoln.jpg'), featured: true },
  { name: 'Mann+Hummel', logo: clientLogo('mann.jpg'), featured: true },
  { name: 'Weir', logo: clientLogo('weir.jpg'), featured: true },
  { name: 'Reichenbacher', logo: clientLogo('reichenbacher.jpg') },
  { name: 'UCAM', logo: clientLogo('ucam.jpg') },
  { name: 'Izen Ai', logo: clientLogo('izen.jpg') },
  { name: 'Hamlin Harkins', logo: clientLogo('hamlin-harkins.jpg') },
  { name: 'RNSIT', logo: clientLogo('rns.jpg') },
  { name: 'Acuity Pest Control', logo: clientLogo('acuity.jpg') },
  { name: 'Akka', logo: clientLogo('akka.jpg') },
  { name: 'Amartech', logo: clientLogo('amartech.jpg') },
  { name: 'Aneri Arts', logo: clientLogo('aneri-arts.jpg') },
  { name: 'Ankur', logo: clientLogo('ankur.jpg') },
  { name: 'Anvi', logo: clientLogo('anvi.jpg') },
  { name: 'Artbandhu', logo: clientLogo('artbandhu.jpg') },
  { name: 'Ayurveda Sanctuary', logo: clientLogo('ayurveda-sanctuary.jpg') },
  { name: 'Bhoomika', logo: clientLogo('bhoomika.jpg') },
  { name: 'Blue Square', logo: clientLogo('blue-square.jpg') },
  { name: 'Boardwise', logo: clientLogo('boardwise.jpg') },
  { name: 'BSS', logo: clientLogo('bss.jpg') },
  { name: 'Corporate Leisure', logo: clientLogo('corporate-lieseure.jpg') },
  { name: 'Customkings', logo: clientLogo('customkings.jpg') },
  { name: 'Datron', logo: clientLogo('datron.jpg') },
  { name: 'Dhyaan Foods', logo: clientLogo('dhyaan-foods.jpg') },
  { name: 'Diqutech', logo: clientLogo('diqutech.jpg') },
  { name: 'Disha', logo: clientLogo('disha.jpg') },
  { name: 'Docventures Pharma', logo: clientLogo('docventures-pharma.jpg') },
  { name: 'Foodpath', logo: clientLogo('foodpath.jpg') },
  { name: 'Go-Activ', logo: clientLogo('go-activ.jpg') },
  { name: 'Idagunji', logo: clientLogo('idagunji.jpg') },
  { name: 'Jana', logo: clientLogo('jana.jpg') },
  { name: 'Laveena', logo: clientLogo('laveena.jpg') },
  { name: 'Maangalya', logo: clientLogo('maangalya.jpg') },
  { name: 'Manifest', logo: clientLogo('manifest.jpg') },
  { name: 'Monark IT', logo: clientLogo('monark-it.jpg') },
  { name: 'Nimble Machines', logo: clientLogo('nimble-machines.jpg') },
  { name: 'Onam', logo: clientLogo('onam.jpg') },
  { name: 'Passion Fruit', logo: clientLogo('passion-fruit.jpg') },
  { name: 'Paul', logo: clientLogo('paul.jpg') },
  { name: 'PM Consulting', logo: clientLogo('pm-consulting.jpg') },
  { name: 'RS Sanchike', logo: clientLogo('rs-sanchike.jpg') },
  { name: 'Safetech', logo: clientLogo('safetech.jpg') },
  { name: 'Sannidhi', logo: clientLogo('sannidhi.jpg') },
  { name: 'Sevakirana', logo: clientLogo('sevakirana.jpg') },
  { name: 'Siddhi Kabel', logo: clientLogo('siddhi-kabel.jpg') },
  { name: 'Supertech', logo: clientLogo('supertech.jpg') },
  { name: 'Tanoti', logo: clientLogo('tanoti.jpg') },
  { name: 'Terraform', logo: clientLogo('terraform.jpg') },
  { name: 'Thermet Solutions', logo: clientLogo('thermet-solutions.jpg') },
  { name: 'Vaidyars', logo: clientLogo('vaidyars.jpg') },
  { name: 'VCare Lab', logo: clientLogo('vcare-lab.jpg') },
  { name: 'Venturesoft Global', logo: clientLogo('venturesoft-global.jpg') },
  { name: 'Vinayak Auxi Chem', logo: clientLogo('vinayak-auxi-chem.jpg') },
  { name: 'Vinity Wine', logo: clientLogo('vinity-wine.jpg') },
  { name: 'Wildwood Spa', logo: clientLogo('wildwood-spa.jpg') },
  { name: 'Yestates Global', logo: clientLogo('yestates.jpg') },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Donna Hamlin',
    designation: 'Founder',
    quote:
      'I am a perpetual client and fan of TDS work. They designed and managed two websites for my companies which were well thought out, creative and practical. They offer clever and helpful suggestions for improvements and are timely whenever we have a request for changes. In addition, I am delighted to continuously provide referrals to my clients for TDS because I know their work will be appreciated. Hats off for TDS!!',
  },
  {
    name: 'Tracy Ann Curtis',
    designation: 'Executive Coach',
    quote:
      'TDS was originally referred to me by a colleague who raved about their work. When I met TDS team for the first time I immediately understood why. Vasant comes highly technically qualified and balances this with strong emotional intelligence and ability to build rapport and trust. While building my website, Vasant carefully listened to my requirements and asked all the right questions—enabling him and his team to build my website economically in a short time frame with minimal back and forth. I confidently and strongly recommend Vasant and his team at Taarruni Design Solutions for Website, Digital Marketing & SEO Services.',
  },
  {
    name: 'Wren Solares',
    designation: 'Creative Director',
    quote:
      'TDS is an excellent website designer company with a superb team to ensure that you see results when it matters. They communicate clear and concise actions to achieve your project requirements and are always available to discuss the details no matter what the request. They manage a skilled team—they are accountable, reliable and problem solvers at all levels.',
  },
  {
    name: 'Vasudevan Murthy',
    designation: 'Principal Consultant',
    quote:
      'Vasanth Yaji was a person who always works with a smile on his face, I can never forget the spares offers which he used to design which was perfect and complete in all respects, lovely person to work with, known for his cool & calm posture always. I wish him all the best in his new ventures.',
  },
  {
    name: 'Wilson John',
    designation: 'Head Marketing',
    quote:
      'Highly recommended... as I find the team very professional, creative and co-operative and time bound. All the best TDS team.. Cheers !!',
  },
  {
    name: 'Abhijeet Prahlad',
    designation: 'CEO',
    quote:
      'Excellent services! I have been working with team at Taarruni for several years now and always have had great & friendly experience working with the design and development teams. Detail oriented, professional and somebody whom one can count on for all your business office needs.',
  },
  {
    name: 'Sunil Kumar',
    designation: 'Head Business Strategies',
    quote:
      "One of the best I've come across. I hired them for digital marketing services and honestly I will never look for others henceforth. Keep rocking guys! Got loads of untapped potential in you guys.. Continued Blessings!",
  },
  {
    name: 'Dr. Prashanth Jana',
    designation: 'CEO',
    quote:
      'Top notch service from a thoroughly professional organization. Customer satisfaction seems to be the only motto. Anybody needing any kind of service in the digital world, approach Taarruni and you will not be disappointed.',
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    label: 'Head Office — Bangalore',
    address: 'No. 67/1-1, "PRAVARA", H.B. Samaja Road, Basavanagudi, Bangalore – 560004, India',
    phones: ['+91 80 26561646', '+91 98804 77344'],
    email: 'info@taarruni.com',
  },
  {
    label: 'Regional Office — Kolkata',
    address: '167/H/32, Dr. Suresh Chandra Banerjee Road, Kolkata – 700085, India',
    phones: ['+91 62910 75648'],
    email: 'pal@taarruni.com',
  },
  {
    label: 'USA Office — California',
    address: 'C/o. Izen Ai Inc, 4556 Fernandez Street, Union City, CA 94587, USA',
    phones: [],
    email: 'usa@taarruni.com',
  },
];

export const CONTACT_SERVICE_OPTIONS = [
  'Web Development',
  'Digital Marketing / SEO',
  'Printing',
  'All India Branding',
  'IT Solutions / CMS / E-Commerce',
  'Architectural & Civil',
] as const;
