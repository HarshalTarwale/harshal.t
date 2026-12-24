import type { Metadata, Viewport } from 'next';
import { siteUrl } from '@/data/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: '/' },
  title: 'Freelance Web Developer & UI/UX Designer in Nagpur | Harshal Tarwale',
  description:
    'Freelance web developer and UI/UX designer in Nagpur. Business websites, e-commerce stores and web apps for clients in India, Dubai and the UK. Free quote.',
  applicationName: 'harshal.t',
  authors: [{ name: 'Harshal Tarwale', url: siteUrl }],
  creator: 'Harshal Tarwale',
  keywords: [
    'freelance web developer Nagpur', 'web developer India', 'UI/UX designer Nagpur', 'website development',
    'e-commerce website development', 'Next.js developer', 'React developer', 'full stack developer freelancer',
    'website design Dubai', 'web developer UAE', 'freelance web developer UK', 'web app development',
  ],
  category: 'technology',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  twitter: {
    card: 'summary_large_image',
    title: 'Harshal Tarwale — Freelance Web Developer & UI/UX Designer',
    description: 'Websites, online stores and web apps for brands in India, Dubai and the UK. One person, zero handoff.',
  },
  openGraph: {
    title: 'Harshal Tarwale — Freelance Web Developer & UI/UX Designer',
    description: 'Websites, online stores and web apps for brands in India, Dubai and the UK. One person, zero handoff — from Figma to a fast, secure, live product.',
    type: 'website',
    url: '/',
    siteName: 'harshal.t',
    locale: 'en_IN',
  },
  icons: { icon: { url: '/assets/favicon.svg', type: 'image/svg+xml' } },
};

export const viewport: Viewport = {
  themeColor: '#080806',
};

// Same as the design's <head> script: runs before first paint, so the preloader and the motion-only
// styles apply immediately. `js` = scripting on, `motion` = no reduced-motion preference,
// `return-visit` = shorter preloader on later visits this session.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('motion');try{if(sessionStorage.getItem('ht-visited'))d.classList.add('return-visit')}catch(e){}try{var c=localStorage.getItem('ht-currency');if(c!=='inr'&&c!=='usd'){c=/^Asia\\/(Calcutta|Kolkata)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone)?'inr':'usd'}d.dataset.currency=c}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // suppressHydrationWarning: the boot script adds classes to <html> before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <link rel="preload" href="/assets/fonts/syne-var.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
