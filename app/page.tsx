import { Overlays, Preloader, SocialRail } from '@/components/Chrome';
import { Effects } from '@/components/Effects';
import { Header } from '@/components/Header';
import { About, Hero, Process, Services, Tape, Work } from '@/components/Sections';
import { Contact, Footer, Why } from '@/components/SectionsBottom';
import { Faq } from '@/components/Faq';
import { StickyCta } from '@/components/StickyCta';
import { faqs, links, services, siteUrl } from '@/data/site';

// Single-page portfolio. Order and ids match the design:
// preloader → header → hero(#top) → tape → About → Services → Work → Process → Why → Contact → footer
const personId = `${siteUrl}/#harshal`;
const inrMin = (s: string) => s.replace(/[^\d]/g, '');

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': personId,
  name: 'Harshal Tarwale',
  url: siteUrl,
  email: links.email,
  image: `${siteUrl}/opengraph-image.jpg`,
  jobTitle: 'Full Stack Developer & UI/UX Designer',
  description: 'Freelance full stack web developer and UI/UX designer in Nagpur, India, building websites, e-commerce stores and web apps for clients in India, the UAE and the UK.',
  address: { '@type': 'PostalAddress', addressLocality: 'Nagpur', addressRegion: 'Maharashtra', addressCountry: 'IN' },
  knowsAbout: ['Web development', 'UI/UX design', 'Next.js', 'React', 'TypeScript', 'PostgreSQL', 'E-commerce', 'Figma'],
  sameAs: [links.linkedin, links.instagram, links.github],
};

// The business as a searchable local/online service: where it works, what it sells, from what price.
const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${siteUrl}/#service`,
  name: 'harshal.t — Freelance Web Development & UI/UX Design',
  url: siteUrl,
  image: `${siteUrl}/opengraph-image.jpg`,
  founder: { '@id': personId },
  email: links.email,
  telephone: '+917028235485',
  address: { '@type': 'PostalAddress', addressLocality: 'Nagpur', addressRegion: 'Maharashtra', addressCountry: 'IN' },
  areaServed: [
    { '@type': 'Country', name: 'India' },
    { '@type': 'Country', name: 'United Arab Emirates' },
    { '@type': 'Country', name: 'United Kingdom' },
  ],
  serviceType: ['Web development', 'UI/UX design', 'E-commerce development', 'Web application development'],
  priceRange: '₹20,000 – ₹1,50,000+',
  sameAs: [links.linkedin, links.instagram, links.github],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: services.map(s => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, description: s.desc },
      priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'INR', minPrice: inrMin(s.from.inr) },
    })),
  },
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'harshal.t',
  alternateName: 'Harshal Tarwale',
  url: siteUrl,
  inLanguage: 'en',
  publisher: { '@id': personId },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <a className="skip-link" href="#main">Skip to content</a>
      <Preloader />
      <Overlays />

      <div className="site-shell">
        <Header />
        <SocialRail />

        <main id="main">
          <Hero />
          <Tape />
          <About />
          <Services />
          <Work />
          <Process />
          <Why />
          <Faq />
          <Contact />
        </main>

        <Footer />
      </div>

      <StickyCta />

      <Effects />
    </>
  );
}
