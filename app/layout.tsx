import type { Metadata, Viewport } from 'next';
import { siteUrl } from '@/data/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: '/' },
  twitter: { card: 'summary_large_image' },
  title: 'Harshal Tarwale — Full Stack Developer & UI/UX Designer',
  description:
    'Harshal Tarwale — Full Stack Developer & UI/UX Designer. Websites, online stores and web apps, from the first Figma frame to the final deploy. Based in Nagpur, building for India, Dubai and the UK.',
  openGraph: {
    title: 'Harshal Tarwale — Let’s make your website iconic.',
    description: 'Full Stack Developer & UI/UX Designer. One person, zero handoff — from Figma to a fast, secure, live product.',
    type: 'website',
    url: '/',
    siteName: 'harshal.t',
  },
  icons: { icon: { url: '/assets/favicon.svg', type: 'image/svg+xml' } },
};

export const viewport: Viewport = {
  themeColor: '#080806',
};

// Same as the design's <head> script: runs before first paint, so the preloader and the motion-only
// styles apply immediately. `js` = scripting on, `motion` = no reduced-motion preference,
// `return-visit` = shorter preloader on later visits this session.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('motion');try{if(sessionStorage.getItem('ht-visited'))d.classList.add('return-visit')}catch(e){}})();`;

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
