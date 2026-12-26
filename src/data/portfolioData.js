/**
 * Central config for personal info, services, projects, and FAQ.
 * Update GitHub / LinkedIn URLs and live project links here whenever ready.
 */

export const PROFILE = {
  brandName: 'ankit.dev',
  monogram: 'A',
  fullName: 'Ankit',
  roleLine: 'Full-Stack Developer · React, Node.js, Laravel',
  availability: 'Open for freelance work',
  availabilityShort: 'Available',
  location: 'India · Remote',
  responseTime: 'Usually replies same day',

  email: 'helloankitdevloper@gmail.com',
  phoneDisplay: '+91 81125 85846',
  phoneHref: 'tel:+918112585846',
  whatsappNumber: '918112585846',
  whatsappDisplay: '+91 81125 85846',
  whatsappPrefill:
    'Hi Ankit, I checked your portfolio and want to talk about a project.',

  // Add your actual GitHub and LinkedIn URLs here
  socials: {
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
  },
};

export const HERO_METRICS = [
  { value: '5+', label: 'Web Apps & Client Builds' },
  { value: 'React / Node', label: 'Plus Laravel & REST APIs' },
  { value: 'Payments', label: 'Stripe & Razorpay Ready' },
  { value: 'Mobile-First', label: 'Responsive & Fast Load' },
];

export const TECH_STACK = [
  'React',
  'Next.js',
  'JavaScript',
  'TypeScript',
  'Node.js',
  'Express.js',
  'Laravel',
  'PHP',
  'MongoDB',
  'PostgreSQL',
  'Tailwind CSS',
  'Framer Motion',
  'Zustand',
  'React Query',
  'Firebase Auth',
  'Stripe',
  'Razorpay',
  'Git & GitHub',
  'Vercel',
];

export const SERVICES = [
  {
    id: 'fullstack',
    index: '01',
    icon: 'Layers',
    serviceValue: 'Full-Stack Web App',
    title: 'Full-Stack Web Apps',
    description:
      'Complete web applications built with React, Next.js, Node.js, or Laravel — from database design to deployment.',
    deliverables: [
      'Dashboards, booking portals & admin panels',
      'User login, roles & protected routes',
      'Hosting setup on Vercel or your own server',
    ],
    timeline: '2–6 weeks',
  },
  {
    id: 'frontend',
    index: '02',
    icon: 'Layout',
    serviceValue: 'Frontend & UI Development',
    title: 'Frontend & UI Development',
    description:
      'Clean, responsive interfaces in React with smooth transitions, dark/light themes, and proper mobile layout.',
    deliverables: [
      'Figma or reference-to-React pages',
      'Reusable components & state setup (Zustand / Query)',
      'Fixes for layout bugs, speed & mobile usability',
    ],
    timeline: '1–3 weeks',
  },
  {
    id: 'landing',
    index: '03',
    icon: 'Globe',
    serviceValue: 'Business Website / Landing Page',
    title: 'Business Sites & Landing Pages',
    description:
      'Fast websites for businesses, startups, and product launches with contact forms, SEO tags, and WhatsApp links.',
    deliverables: [
      'Clear structure focused on leads & inquiries',
      'SEO meta tags, Open Graph & fast assets',
      'Working contact form & Razorpay/Stripe checkout',
    ],
    timeline: '5–10 days',
  },
  {
    id: 'backend',
    index: '04',
    icon: 'Database',
    serviceValue: 'Backend, API & Integrations',
    title: 'Backend, API & Integrations',
    description:
      'REST APIs, database schemas, email notifications, and third-party integrations for web and mobile apps.',
    deliverables: [
      'Node.js / Express or Laravel REST APIs',
      'MongoDB, MySQL & PostgreSQL setup',
      'Razorpay, Stripe, Nodemailer & WhatsApp Cloud API',
    ],
    timeline: '1–4 weeks',
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Full-Stack',
  'Landing Page',
  'UI/UX',
];

export const PROJECTS = [
  {
    id: 'relazion-expo',
    title: 'RelazionExpo Web App',
    category: 'Full-Stack',
    serviceValue: 'Full-Stack Web App',
    year: '2026',
    domain: 'relazionexpo-app',
    accentGradient: 'linear-gradient(135deg, #064e3b 0%, #0f172a 55%, #0c4a6e 100%)',
    kpis: [
      { value: 'Stripe', label: 'Payments' },
      { value: 'Firebase', label: 'Auth' },
      { value: 'i18next', label: 'Multi-Lang' },
    ],
    bars: [42, 58, 52, 74, 68, 86, 92],
    outcome: 'Events, Shop & Wallet',
    summary:
      'Multi-page event and commerce web app with activity reservations, orders, wallet, QR tickets, and checkout.',
    problem:
      'Event attendees needed one web app to browse activities, book tickets, buy items, and manage orders without switching tools.',
    solution:
      'Built separate modules for events, shop, activity reservations, wallet, and profile using React 19, React Router 7, Zustand, TanStack Query, Firebase Auth, and Stripe.',
    results: [
      { value: '9+', label: 'App modules' },
      { value: 'QR', label: 'Digital tickets' },
      { value: 'i18n', label: 'Language switching' },
    ],
    tags: ['React 19', 'Stripe', 'Firebase', 'Zustand', 'React Query'],
    deliverables: ['Auth Flow', 'Stripe Checkout', 'QR Tickets', 'Orders & Wallet'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'hosting-pro',
    title: 'HostingPro Platform',
    category: 'Full-Stack',
    serviceValue: 'Full-Stack Web App',
    year: '2026',
    domain: 'hosting-pro',
    accentGradient: 'linear-gradient(135deg, #1e293b 0%, #09090b 55%, #065f46 100%)',
    kpis: [
      { value: 'Laravel', label: 'Backend' },
      { value: 'WHM', label: 'Auto Setup' },
      { value: 'Razorpay', label: 'Billing' },
    ],
    bars: [36, 54, 64, 70, 78, 88, 90],
    outcome: 'Automated cPanel hosting',
    summary:
      'Web hosting platform with React frontend and Laravel backend supporting dynamic plans, JWT login, Razorpay billing, and admin panel.',
    problem:
      'Managing hosting plans, payments, and cPanel account creation manually takes time and delays customer onboarding.',
    solution:
      'Connected Laravel APIs with WHM/cPanel for automatic account provisioning after Razorpay payment confirmation, plus a React dashboard for users and admins.',
    results: [
      { value: 'JWT', label: 'Protected APIs' },
      { value: 'Auto', label: 'cPanel provisioning' },
      { value: 'Admin', label: 'Plan management' },
    ],
    tags: ['React', 'Laravel', 'WHM/cPanel', 'Razorpay', 'Tailwind'],
    deliverables: ['Frontend UI', 'Laravel API', 'Payment Flow', 'Admin Panel'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'import-export',
    title: 'Import & Export Website',
    category: 'Landing Page',
    serviceValue: 'Business Website / Landing Page',
    year: '2026',
    domain: 'importexport-web',
    accentGradient: 'linear-gradient(135deg, #134e4a 0%, #18181b 58%, #1e3a8a 100%)',
    kpis: [
      { value: 'React 19', label: 'Frontend' },
      { value: 'Motion', label: 'Animations' },
      { value: 'Razorpay', label: 'Checkout' },
    ],
    bars: [34, 48, 60, 56, 72, 82, 94],
    outcome: 'Showcase + live payments',
    summary:
      'Business website for an import/export company with product catalog, services, inquiry section, and Razorpay payment pages.',
    problem:
      'The business needed a clean online presence to present trade products, collect inquiries, and accept payments directly.',
    solution:
      'Created dedicated Home, Products, Services, About, and Contact sections with Framer Motion transitions plus Payment Success/Failed confirmation flows.',
    results: [
      { value: '6+', label: 'Core sections' },
      { value: 'Live', label: 'Razorpay flow' },
      { value: 'Mobile', label: 'Responsive layout' },
    ],
    tags: ['React 19', 'Tailwind CSS', 'Framer Motion', 'Razorpay'],
    deliverables: ['Landing Pages', 'Products Section', 'Payment Service', 'Contact UI'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'evently-ui',
    title: 'Evently Ticket UI',
    category: 'UI/UX',
    serviceValue: 'Frontend & UI Development',
    year: '2026',
    domain: 'evently-app',
    accentGradient: 'linear-gradient(135deg, #0c4a6e 0%, #09090b 60%, #047857 100%)',
    kpis: [
      { value: 'Zustand', label: 'State' },
      { value: 'Ticket', label: 'Barcode UI' },
      { value: 'Mobile', label: 'Bottom Nav' },
    ],
    bars: [46, 56, 70, 66, 80, 84, 90],
    outcome: 'Reusable ticket components',
    summary:
      'Mobile-friendly event app interface featuring custom ticket cards, barcode layout, slide-up drawers, and clean routing.',
    problem:
      'Event ticket screens need clear visual hierarchy so users can quickly scan dates, venue info, and entry barcodes on small screens.',
    solution:
      'Designed reusable components including TicketCard, Barcode, Perforation dividers, BottomNav, Drawer, and custom form inputs with Zustand state.',
    results: [
      { value: 'Custom', label: 'Ticket UI kit' },
      { value: 'Router 7', label: 'Multi-view flow' },
      { value: 'Fast', label: 'Vite build' },
    ],
    tags: ['React 19', 'Tailwind CSS', 'Zustand', 'React Router'],
    deliverables: ['UI Kit', 'Ticket Layout', 'Drawer System', 'Responsive Views'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'fickle-flight',
    title: 'FickleFlight Booking UI',
    category: 'UI/UX',
    serviceValue: 'Frontend & UI Development',
    year: '2025',
    domain: 'fickleflight',
    accentGradient: 'linear-gradient(135deg, #172554 0%, #09090b 54%, #0f766e 100%)',
    kpis: [
      { value: 'TS', label: 'TypeScript' },
      { value: 'MUI', label: 'Date Pickers' },
      { value: 'React 19', label: 'SPA' },
    ],
    bars: [32, 46, 58, 68, 76, 84, 92],
    outcome: 'Flight search frontend',
    summary:
      'Travel and flight search frontend built with TypeScript, Material UI date pickers, routing, and responsive destination layouts.',
    problem:
      'Flight booking forms get cluttered easily without structured inputs, reliable date picking, and clear destination cards.',
    solution:
      'Implemented typed components with MUI date pickers, date-fns formatting, React Router navigation, and clean icon pairing with Lucide.',
    results: [
      { value: 'Typed', label: 'TypeScript codebase' },
      { value: 'MUI', label: 'Date controls' },
      { value: 'Clean', label: 'Search UX' },
    ],
    tags: ['React 19', 'TypeScript', 'MUI', 'React Router'],
    deliverables: ['Search Form', 'Date Pickers', 'Routing', 'Responsive UI'],
    liveUrl: '#',
    repoUrl: '#',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Quick Call or Chat',
    description:
      'You share what you need, reference sites (if any), and deadline. I give you a clear scope, timeline, and price.',
    duration: 'Day 1',
  },
  {
    step: '02',
    title: 'Structure & UI First',
    description:
      'We lock the page layout, sections, and basic flow first so nothing feels off later during coding.',
    duration: 'First 2–4 days',
  },
  {
    step: '03',
    title: 'Build & Preview Links',
    description:
      'I build in small milestones and share live Vercel preview links so you can test on both phone and laptop.',
    duration: 'During build',
  },
  {
    step: '04',
    title: 'Launch & Handover',
    description:
      'Final checks, domain setup on Vercel, clean GitHub source code handover, and post-launch fix support.',
    duration: 'Launch',
  },
];

export const ABOUT_PILLARS = [
  {
    icon: 'Code2',
    title: 'Readable Code',
    description:
      'Structured folders and clean components so future updates stay simple.',
  },
  {
    icon: 'Gauge',
    title: 'Speed & Mobile First',
    description:
      'Every screen is checked on mobile sizes and built to load fast.',
  },
  {
    icon: 'MessageSquare',
    title: 'Direct Updates',
    description:
      'Talk straight with me on WhatsApp or email — no middlemen.',
  },
  {
    icon: 'Wrench',
    title: 'Real Integrations',
    description:
      'Razorpay, Stripe, Firebase, email services, Excel export, and WhatsApp APIs.',
  },
];

export const ENGAGEMENT_MODELS = [
  {
    tag: 'Most common',
    title: 'Fixed-Price Project',
    description:
      'Best for landing pages, business websites, admin panels, or full-stack MVPs with a clear feature list.',
    points: [
      'Upfront quote & milestone split',
      'Live preview links during development',
      'Source code + Vercel deployment included',
    ],
  },
  {
    tag: 'Ongoing',
    title: 'Monthly Support & Features',
    description:
      'Ideal if you already have a React, Node.js, or Laravel site and need regular updates, API work, or UI fixes.',
    points: [
      'Priority WhatsApp & email communication',
      'Bug fixes, speed tuning & new modules',
      'Flexible hours without full-time hiring',
    ],
  },
  {
    tag: 'Fast turnaround',
    title: 'Landing Page or UI Fix',
    description:
      'Need one sharp page live quickly, a Figma layout coded in React, or a payment gateway connected?',
    points: [
      'Usually wrapped up in 3–7 days',
      'Mobile responsive & SEO tags included',
      'Ready to deploy on your domain',
    ],
  },
];

export const FAQS = [
  {
    question: 'What kind of freelance work do you take?',
    answer:
      'I work on full-stack web apps (React, Next.js, Node.js, Laravel), business websites, landing pages, admin dashboards, UI fixes, and backend APIs including Razorpay/Stripe payments.',
  },
  {
    question: 'How do you price projects?',
    answer:
      'Pricing depends on features and timeline. Landing pages and small sites are fixed-price. Larger web apps are broken into clear milestones so you pay step by step as work is delivered.',
  },
  {
    question: 'Will my site work smoothly on mobile and deploy on Vercel?',
    answer:
      'Yes. I test layouts on mobile and desktop before handover, add proper title/SEO meta tags, and help push the site live on Vercel (or your hosting server) with your domain.',
  },
  {
    question: 'How do we stay in touch during the project?',
    answer:
      'WhatsApp or email works best. I share preview links after each milestone so you can check the live progress and share feedback right away.',
  },
  {
    question: 'Do you help with changes after the site goes live?',
    answer:
      'Yes, I include a short bug-fix window after launch for anything related to the delivered scope. For bigger updates later, we can do quick fixed tasks or monthly support.',
  },
];
