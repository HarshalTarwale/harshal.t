// All repeatable copy for the site, taken verbatim from the design (DESIGN/index.html).
// To add a project: add an entry here and drop two screenshots in public/assets/work/
// (name.jpg 1440×900 and name-m.jpg 390×844).

export const siteUrl = 'https://harshalt.vercel.app';
export const replyPromise = 'Replies within 24 hours';

export const links = {
  email: 'tarwaleh@gmail.com',
  mailto: 'mailto:tarwaleh@gmail.com?subject=Project%20enquiry',
  whatsapp: 'https://wa.me/917028235485',
  whatsappNumber: '917028235485',
  linkedin: 'https://www.linkedin.com/in/harshaltarwale/',
  instagram: 'https://www.instagram.com/harshal.tarwale/',
  github: 'https://github.com/HarshalTarwale',
} as const;

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Connect', href: '#contact' },
] as const;

export const stats = [
  { count: 15, plus: true, label: 'Websites and web apps built' },
  { count: 3, plus: false, label: 'Countries — India, UAE, UK' },
  { count: 2, plus: false, label: 'Disciplines — design and engineering' },
  { count: 1, plus: false, label: 'Point of contact — the person building it' },
] as const;

export const services = [
  {
    num: '01',
    title: 'UI/UX Design',
    desc: 'Clear user journeys, wireframes and polished Figma design systems — designed with the build already in mind.',
    tags: ['Figma', 'Prototyping', 'Design systems', 'Mobile-first'],
  },
  {
    num: '02',
    title: 'Websites',
    desc: 'Fast, responsive brand sites and landing pages with motion that feels expensive and SEO that gets you found.',
    tags: ['Next.js', 'React', 'GSAP', 'SEO'],
  },
  {
    num: '03',
    title: 'E-commerce',
    desc: 'Online stores built around your brand — collections, product pages and carts, ready for Shopify or a custom checkout.',
    tags: ['Storefronts', 'Shopify-ready', 'Headless', 'Catalogues'],
  },
  {
    num: '04',
    title: 'Web apps & dashboards',
    desc: 'Full-stack products — auth, databases, APIs, admin panels and real-time dashboards. Secure, typed and tested.',
    tags: ['TypeScript', 'PostgreSQL', 'APIs', 'Real-time'],
  },
] as const;

export type Case = {
  category: string;
  title: string;
  sup?: string;
  sub: string;
  desc: string;
  tags: string[];
  href: string;
  cta: string;
  tint: string;
  tint2: string;
  /** Screenshot case: browser + phone mockups. Omit for the Glide app illustration. */
  shot?: { domain: string; image: string; alt: string; mobile: string };
};

export const cases: Case[] = [
  {
    category: 'E-commerce',
    title: 'ERAYAH',
    sub: 'Contemporary jadau jewellery · Mumbai',
    desc: 'A heritage jewellery label needed a store that feels like a boutique, not a catalogue. I designed and built the full collection experience — chandbalis to kadas — with dedicated collection and product pages.',
    tags: ['UI/UX design', 'Development', 'Product pages'],
    href: 'https://erayah-design.vercel.app',
    cta: 'Visit live site',
    tint: '#2a1320',
    tint2: '#b08a4e',
    shot: {
      domain: 'erayah-design.vercel.app',
      image: '/assets/work/erayah.jpg',
      alt: 'ERAYAH homepage: “Heirlooms, reimagined” with a model wearing jadau earrings',
      mobile: '/assets/work/erayah-m.jpg',
    },
  },
  {
    category: 'B2B ordering portal',
    title: 'Lumina Trade',
    sub: 'Wholesale blackout blinds',
    desc: 'A trade-only ordering system: businesses apply, get approved and order at their own prices with live stock and PDF invoices. An admin side handles products, clients, orders, credit notes and email alerts.',
    tags: ['Next.js', 'PostgreSQL', 'Admin panel', 'PDF invoices'],
    href: 'https://lumina-b2b-pi.vercel.app',
    cta: 'Visit live site',
    tint: '#12152e',
    tint2: '#5563d8',
    shot: {
      domain: 'lumina-b2b-pi.vercel.app',
      image: '/assets/work/lumina.jpg',
      alt: 'Lumina Trade homepage: \u201cTotal blackout, at trade prices\u201d with a trade catalogue panel',
      mobile: '/assets/work/lumina-m.jpg',
    },
  },
  {
    category: 'Business website',
    title: 'Advenco',
    sub: 'Blinds & shutters · United Kingdom',
    desc: 'A site for a UK blinds and shutters business: a full product catalogue with area pages and a clear path to request a quote, built responsive for phone, tablet and desktop.',
    tags: ['Product catalogue', 'TypeScript', 'Quote requests', 'Responsive'],
    href: 'https://advenco.vercel.app/',
    cta: 'Visit live site',
    tint: '#101a2a',
    tint2: '#c4313c',
    shot: {
      domain: 'advenco.vercel.app',
      image: '/assets/work/advenco.jpg',
      alt: 'Advenco Blinds and Shutters homepage over a warm living room',
      mobile: '/assets/work/advenco-m.jpg',
    },
  },
  {
    category: 'SaaS product',
    title: 'Glide',
    sup: '✦',
    sub: 'Multi-tenant ERP for growing businesses',
    desc: 'Inventory, sales, invoicing, accounting, CRM, HR and manufacturing in one system — with GST, VAT and sales-tax rules built in for India, the US, UK, EU and UAE. Every customer’s data is isolated by Postgres Row-Level Security, with double-entry accounting underneath.',
    tags: ['Full stack', 'PostgreSQL · RLS', 'TypeScript', 'Multi-country tax'],
    href: 'https://glide-6lh8.vercel.app/',
    cta: 'Open the app',
    tint: '#121218',
    tint2: '#ff6a1f',
  },
];

// Selected for what they show a client. Student-style clones and coursework stay on GitHub only.
export const moreBuilds = [
  { n: '05', name: 'Maison Botanique', sector: 'Luxury florist · Dubai', stack: 'Next.js · TypeScript', href: 'https://maisonbotanique.vercel.app/', image: '/assets/work/maison.jpg' },
  { n: '06', name: 'Tech Monkeys', sector: 'Digital studio · Dubai', stack: 'Next.js · TypeScript', href: 'https://tech-monkeys.vercel.app/', image: '/assets/work/techmonkeys.jpg' },
  { n: '07', name: 'Da Realty', sector: 'Luxury real estate · Dubai', stack: 'Next.js · TypeScript', href: 'https://da-reality.vercel.app', image: '/assets/work/dareality.jpg' },
  { n: '08', name: 'PPE Compliance', sector: 'AI safety monitoring · Team project', stack: 'YOLOv8 · FastAPI · React', href: 'https://frontend-flax-chi-52.vercel.app/', image: '/assets/work/ppe.jpg' },
  { n: '09', name: 'Khakhra Republic', sector: 'D2C snacks · UAE', stack: 'Next.js · TypeScript', href: 'https://crunch-two-psi.vercel.app/', image: '/assets/work/crunch.jpg' },
  { n: '10', name: 'BackkBenchers', sector: 'Agency redesign · Nagpur', stack: 'Design · Development', href: 'https://harshaltarwale.github.io/BB--design-v2/', image: '/assets/work/backkbenchers.jpg' },
  { n: '11', name: 'Dimera', sector: 'Beauty atelier', stack: 'Next.js · TypeScript', href: 'https://dimera.vercel.app/', image: '/assets/work/dimera.jpg' },
] as const;

export const processSteps = [
  { n: '01', title: 'Discover', text: 'A quick call to understand your business, goals and audience. You get a clear scope, timeline and quote — no jargon.', out: 'Scope & plan' },
  { n: '02', title: 'Design', text: 'Wireframes, then high-fidelity Figma designs for desktop and mobile. You review, I refine — until it feels unmistakably yours.', out: 'Approved Figma design' },
  { n: '03', title: 'Build', text: 'Clean, fast, accessible code. Responsive on every screen, SEO-ready, and animated where it makes the brand memorable.', out: 'A staging link to test' },
  { n: '04', title: 'Launch', text: 'Domain, hosting, analytics and a clean handover — so the site is yours to run, and easy to grow.', out: 'A live website' },
] as const;

export const toolkit = [
  ['Figma', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Lenis'],
  ['PostgreSQL', 'Node.js', 'FastAPI', 'Python', 'WebSockets', 'Shopify', 'Vite', 'Vercel'],
] as const;

export const checks = ['Typed end to end', 'Row-level data isolation', 'Validated forms & APIs', 'Accessible by default'] as const;

export const zones = [
  { city: 'Nagpur', tz: 'Asia/Kolkata' },
  { city: 'Dubai', tz: 'Asia/Dubai' },
  { city: 'London', tz: 'Europe/London' },
] as const;

export const briefOptions = {
  service: [
    { value: 'Website', label: 'Website', checked: true },
    { value: 'E-commerce store', label: 'E-commerce', checked: false },
    { value: 'Web app', label: 'Web app', checked: false },
    { value: 'UI/UX design', label: 'UI/UX design', checked: false },
  ],
  timeline: [
    { value: 'as soon as possible', label: 'ASAP', checked: false },
    { value: 'in 1–2 months', label: '1–2 months', checked: true },
    { value: 'whenever it’s right', label: 'Flexible', checked: false },
  ],
} as const;
