import { Overlays, Preloader, SocialRail } from '@/components/Chrome';
import { Effects } from '@/components/Effects';
import { Header } from '@/components/Header';
import { About, Hero, Process, Services, Tape, Work } from '@/components/Sections';
import { Contact, Footer, Why } from '@/components/SectionsBottom';
import { links, siteUrl } from '@/data/site';

// Single-page portfolio. Order and ids match the design:
// preloader → header → hero(#top) → tape → About → Services → Work → Process → Why → Contact → footer
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Harshal Tarwale',
  url: siteUrl,
  email: links.email,
  jobTitle: 'Full Stack Developer & UI/UX Designer',
  address: { '@type': 'PostalAddress', addressLocality: 'Nagpur', addressCountry: 'IN' },
  sameAs: [links.linkedin, links.instagram, links.github],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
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
          <Contact />
        </main>

        <Footer />
      </div>

      <Effects />
    </>
  );
}
